const out=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}});
const codeOK=s=>typeof s==='string'&&/^[a-f0-9]{16}$/.test(s);
const hash=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),x=>x.toString(16).padStart(2,'0')).join('');
export async function onRequest({env,request}){
  const url=new URL(request.url), db=env.QR_DB, expected=env.FGS_TOOLS_OWNER_ID||'';
  if(env.FGS_TOOLS_OWNER_ENABLED!=='true'||env.QR_DASHBOARD_ENABLED!=='true'||!db||!/^([a-f0-9]{64})$/.test(expected)||url.protocol!=='https:'||url.origin!==env.QR_DASHBOARD_ORIGIN)
    return out({error:'Owner access is not configured.'},503);
  if(!['GET','POST'].includes(request.method))return out({error:'Method not allowed.'},405);
  if(request.headers.get('Sec-Fetch-Site')==='cross-site'||(request.method==='POST'&&request.headers.get('Origin')!==url.origin))return out({error:'Request not allowed.'},403);
  const raw=request.headers.get('Cookie')?.match(/(?:^|;\s*)__Host-fgsqr=([a-f0-9]{64})(?:;|$)/)?.[1];
  if(!raw)return out({error:'Sign in with the approved owner email.'},401);
  const q=(sql,...args)=>db.prepare(sql).bind(...args);
  try{
    const owner=await q("SELECT owner FROM qr_dashboard_tokens WHERE digest=? AND kind='session' AND expires>=?",await hash(raw),Math.floor(Date.now()/1000)).first('owner');
    if(!owner)return out({error:'Your session expired. Sign in again.'},401);
    if(owner!==expected)return out({error:'This dashboard is owner-only.'},403);
    if(request.method==='GET'){
      const {results}=await db.prepare(`SELECT l.code,l.label,l.destination,l.active,l.created_at,
        COALESCE(SUM(d.opens),0) AS opens, COALESCE(SUM(CASE WHEN d.day>=date('now','-29 days') THEN d.opens ELSE 0 END),0) AS opens_30d
        FROM qr_links l LEFT JOIN qr_daily d ON d.code=l.code GROUP BY l.code ORDER BY l.created_at DESC,l.code LIMIT 500`).all();
      return out({links:results});
    }
    if(request.headers.get('Content-Type')?.split(';')[0].trim()!=='application/json')return out({error:'JSON required.'},415);
    const reader=request.body?.getReader(), decoder=new TextDecoder();let size=0, body='';
    if(!reader)return out({error:'Body required.'},400);
    while(true){const {done,value}=await reader.read();if(done)break;if((size+=value.length)>1024){await reader.cancel();return out({error:'Request too large.'},413)}body+=decoder.decode(value,{stream:true})}
    let data;
    try{data=JSON.parse(body+decoder.decode());}catch{return out({error:'Invalid request.'},400)}
    const {code,action,confirm}=data||{};
    if(!codeOK(code)||!['disable','restore','delete'].includes(action))return out({error:'Choose a known link action.'},400);
    if(action==='delete'){
      if(confirm!==code)return out({error:'Type the exact link code to confirm.'},400);
      const inactive='EXISTS(SELECT 1 FROM qr_links WHERE code=? AND active=0)';
      const batch=await db.batch([
        q("INSERT INTO fgs_owner_audit(code,action) SELECT ?,'delete' WHERE "+inactive,code,code),
        ...['qr_detail_daily','qr_daily','qr_dashboard_owners'].map(table=>q('DELETE FROM '+table+' WHERE code=? AND '+inactive,code,code)),
        q('DELETE FROM qr_links WHERE code=? AND active=0',code)
      ]);
      if(!batch[4].meta.changes)return out({error:'Disable the link first, or it has already been removed.'},409);
    }else{
      const active=action==='restore'?1:0;
      const batch=await db.batch([
        q('INSERT INTO fgs_owner_audit(code,action) SELECT ?,? WHERE EXISTS(SELECT 1 FROM qr_links WHERE code=? AND active<>?)',code,action,code,active),
        q('UPDATE qr_links SET active=? WHERE code=? AND active<>?',active,code,active)
      ]);
      if(!batch[1].meta.changes)return out({error:'No change. Refresh to see its current state.'},409);
    }
    return out({ok:true,code,action});
  }catch{return out({error:'Owner dashboard is temporarily unavailable.'},503)}
}