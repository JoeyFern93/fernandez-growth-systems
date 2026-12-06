const SESSION = '__Host-fgsqr';
const TTL = 30 * 86400;
const DAY = 86400;
const encoder = new TextEncoder();
const hex = bytes => Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2,'0')).join('');
const random = () => hex(crypto.getRandomValues(new Uint8Array(32)));
const digest = async token => hex(await crypto.subtle.digest('SHA-256', encoder.encode(token)));
const sign = async (key, value) => {
  const k = await crypto.subtle.importKey('raw', encoder.encode(key), {name:'HMAC',hash:'SHA-256'}, false,['sign']);
  return hex(await crypto.subtle.sign('HMAC', k, encoder.encode(value)));
};
const json = (data, status=200, extra={}) => Response.json(data,{status,headers:{
  'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow','Referrer-Policy':'no-referrer',
  'X-Content-Type-Options':'nosniff',...extra
}});
const cookie = (id, age) => SESSION+'='+id+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age='+age;
const tokenOkay = v => typeof v==='string' && /^[a-f0-9]{64}$/.test(v);
const generic = {ok:true,message:'If a sign-in link can be sent, check your inbox. The link expires in 15 minutes.'};
async function body(request) {
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') return null;
  const reader=request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let output='', size=0;
  for (;;) {
    const {value,done} = await reader.read();
    if (done) break;
    if ((size += value.byteLength) > 4096) { await reader.cancel(); return null; }
    output += decoder.decode(value,{stream:true});
  }
  try { return JSON.parse(output+decoder.decode()); } catch { return null; }
}
async function rate(db,key,scope,value,limit,window,now) {
  const start = Math.floor(now/window)*window;
  const id=await sign(key,JSON.stringify([scope,value,start]));
  return !!(await db.prepare(
    'INSERT INTO qr_dashboard_rate(bucket,n,expires) VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET n=n+1 WHERE n < ? RETURNING n'
  ).bind(id,start+window,limit).first('n'));
}
async function sendLink(env,email,link) {
  const response=await fetch('https://api.resend.com/emails',{
    method:'POST',redirect:'error',signal:AbortSignal.timeout(5000),
    headers:{Authorization:'Bearer '+env.QR_MAIL_KEY,'Content-Type':'application/json'},
    body:JSON.stringify({
      from:env.QR_MAIL_FROM,to:[email],subject:'Your FGS QR dashboard sign-in link',
      text:'Sign in to your private FGS QR dashboard:\n\n'+link+'\n\nThis one-time link expires in 15 minutes. If you did not request it, ignore this message.'
    })
  });
  await response.body?.cancel();
  return response.ok;
}

export async function onRequest({env, request}) {
  const url=new URL(request.url);
  if (env.QR_DASHBOARD_ENABLED!=='true' || !env.QR_DB || url.protocol!=='https:' ||
      url.origin!==env.QR_DASHBOARD_ORIGIN || !env.QR_DASHBOARD_HASH_KEY || env.QR_DASHBOARD_HASH_KEY.length<32 ||
      !env.QR_MAIL_KEY || !env.QR_MAIL_FROM) return json({error:'Email sign-in is not enabled here.'},503);
  const sameOrigin=request.headers.get('Origin')===url.origin;
  if (request.headers.get('Sec-Fetch-Site')==='cross-site' || (request.method==='POST' && !sameOrigin)) return json({error:'Request not allowed.'},403);
  if (!['GET','POST'].includes(request.method)) return json({error:'Method not allowed.'},405);
  const db=env.QR_DB, key=env.QR_DASHBOARD_HASH_KEY, now=Math.floor(Date.now()/1000);
  const mode=url.searchParams.get('action') || 'list';
  const stmt = (sql,...values) => db.prepare(sql).bind(...values);
  try {
    if (request.method==='POST' && mode==='request') {
      const data=await body(request);
      const email=typeof data?.email==='string'?data.email.trim().toLowerCase():'';
      if (email.length>254 || !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(email)) return json({error:'Enter a valid email address.'},400);
      const network=request.headers.get('CF-Connecting-IP');
      if (!network) return json({error:'Email sign-in is unavailable for this request.'},503);
      await db.batch([
        stmt('DELETE FROM qr_dashboard_rate WHERE expires < ?',now),
        stmt('DELETE FROM qr_dashboard_tokens WHERE expires < ?',now)
      ]);
      for (const [scope,value,limit,seconds] of [
        ['network',network,8,900], ['address',email,3,3600], ['global','all',75,DAY]
      ]) {
        if (!await rate(db,key,scope,value,limit,seconds,now)) return json(generic,202);
      }
      const owner=await sign(key,'owner:'+email);
      const raw=random(), hash=await digest(raw);
      await stmt("INSERT INTO qr_dashboard_tokens(digest,owner,kind,expires) VALUES (?,?,'login',?)",hash,owner,now+900).run();
      const link=url.origin+'/tools/qr-dashboard/#'+raw;
      let sent=false;
      try { sent=await sendLink(env,email,link); } catch { /* no raw email or token in logs */ }
      if (!sent) {
        await stmt("DELETE FROM qr_dashboard_tokens WHERE digest = ? AND kind = 'login'",hash).run();
        return json({error:'Email sign-in is temporarily unavailable. Try again later.'},503);
      }
      return json(generic,202);
    }
    if (request.method==='POST' && mode==='verify') {
      const data=await body(request);
      if (!tokenOkay(data?.token)) return json({error:'Request a fresh sign-in link.'},400);
      const old = request.headers.get('Cookie')?.match(/(?:^|;\s*)__Host-fgsqr=([a-f0-9]{64})(?:;|$)/)?.[1];
      const found=await stmt("DELETE FROM qr_dashboard_tokens WHERE digest = ? AND kind = 'login' AND expires >= ? RETURNING owner",await digest(data.token),now).first('owner');
      if (!found) return json({error:'This sign-in link has expired or already been used.'},401);
      const raw=random();
      const operations=[stmt("INSERT INTO qr_dashboard_tokens(digest,owner,kind,expires) VALUES (?,?,'session',?)",await digest(raw),found,now+TTL)];
      if (old) operations.push(stmt("DELETE FROM qr_dashboard_tokens WHERE digest = ? AND kind = 'session'",await digest(old)));
      await db.batch(operations);
      return json({ok:true},200,{'Set-Cookie':cookie(raw,TTL)});
    }
    const raw = request.headers.get('Cookie')?.match(/(?:^|;\s*)__Host-fgsqr=([a-f0-9]{64})(?:;|$)/)?.[1];
    const session=raw?await digest(raw):null;
    if (request.method==='POST' && mode==='logout') {
      if (session) await stmt("DELETE FROM qr_dashboard_tokens WHERE digest = ? AND kind = 'session'",session).run();
      return json({ok:true},200,{'Set-Cookie':cookie('',0)});
    }
    const owner=session && await stmt("SELECT owner FROM qr_dashboard_tokens WHERE digest = ? AND kind = 'session' AND expires >= ?",session,now).first('owner');
    if (!owner) return json({error:'Sign in to see your QR codes.'},401);
    if (request.method==='GET' && mode==='list') {
      const {results} = await stmt(`
        SELECT l.code,l.label,l.destination,l.active,COALESCE(SUM(d.opens),0) AS opens
        FROM qr_dashboard_owners o JOIN qr_links l ON l.code=o.code LEFT JOIN qr_daily d ON d.code=l.code
        WHERE o.owner=? GROUP BY l.code ORDER BY l.created_at DESC,l.code LIMIT 20`,owner).all();
      return json({links:results.map(r=>({...r,short_url:url.origin+'/r/'+r.code})),preview:url.hostname!=='www.fernandezgrowthsystems.com'});
    }
    if (request.method==='GET' && mode==='report') {
      const code=url.searchParams.get('code'), days=Number(url.searchParams.get('days')||30);
      if (!/^[a-f0-9]{16}$/.test(code||'') || ![7,30].includes(days)) return json({error:'Invalid report.'},400);
      if (!await stmt('SELECT 1 as found FROM qr_dashboard_owners WHERE code=? AND owner=?',code,owner).first('found')) return json({error:'QR code not found.'},404);
      const window='-'+(days-1)+' days';
      const {results:daily}=await stmt("SELECT day,opens FROM qr_daily WHERE code=? AND day>=date('now',?) ORDER BY day",code,window).all();
      const enabled=env.QR_DETAIL_ENABLED==='true';
      let buckets=[], detailAvailable=enabled;
      if (enabled) {
        try {
          ({results:buckets}=await stmt(`SELECT dimension,bucket,SUM(opens) AS opens
            FROM qr_detail_daily WHERE code=? AND day>=date('now',?)
            GROUP BY dimension,bucket ORDER BY dimension,opens DESC,bucket LIMIT 700`,code,window).all());
        } catch { detailAvailable=false; }
      }
      return json({daily,buckets,detailAvailable,days});
    }
    if (request.method==='POST' && mode==='create') {
      const data=await body(request);
      const label=typeof data?.label==='string'?data.label.trim():'';
      let dest;
      try { dest=new URL(typeof data?.destination==='string'?data.destination:''); } catch { return json({error:'Enter an approved HTTPS destination.'},400); }
      const allowed=(env.QR_ALLOWED_HOSTS||'www.fernandezgrowthsystems.com,fernandezgrowthsystems.com').split(',').map(s=>s.trim().toLowerCase());
      if (!label || label.length>120 || dest.href.length>2048 || dest.protocol!=='https:' || dest.port ||
          dest.username || dest.password || !allowed.includes(dest.hostname) || /%|^\/(?:r|api)(?:\/|$)/i.test(dest.pathname))
        return json({error:'Use an approved HTTPS website and a label. You can still make untracked codes for other websites.'},400);
      const code=random().slice(0,16);
      const [created]=await db.batch([
        stmt(`INSERT INTO qr_links(code,label,destination) SELECT ?,?,?
          WHERE (SELECT count(*) FROM qr_dashboard_owners WHERE owner=?)<20 AND (SELECT count(*) FROM qr_links)<500`,code,label,dest.href,owner),
        stmt('INSERT INTO qr_dashboard_owners(code,owner) SELECT code,? FROM qr_links WHERE code=?',owner,code)
      ]);
      if (!created.meta.changes) return json({error:'The tracked link limit has been reached.'},409);
      return json({code,short_url:url.origin+'/r/'+code},201);
    }
    return json({error:'Not found.'},404);
  } catch {
    return json({error:'The dashboard is temporarily unavailable.'},503);
  }
}
