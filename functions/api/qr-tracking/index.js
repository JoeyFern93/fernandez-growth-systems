const json = (x, status=200) => Response.json(x,{status,headers:{'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow'}});
function equalSecret(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || b.length < 32 || a.length !== b.length) return false;
  let diff = 0;
  for (let i=0;i<a.length;i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
export async function onRequest({env, request}) {
  if (!equalSecret(request.headers.get('Authorization'), env.QR_ADMIN_TOKEN && 'Bearer '+env.QR_ADMIN_TOKEN)) return json({error:'Not authorized.'},401);
  if (!env.QR_DB) return json({error:'Tracking is unavailable.'},503);
  const url = new URL(request.url);
  const project = 'fernandez-growth-systems.pages.dev';
  const isPreview = url.protocol === 'https:' && !url.port && (url.hostname === project || url.hostname.endsWith('.' + project));
  const linkBase = (isPreview ? url.origin : 'https://www.fernandezgrowthsystems.com') + '/r/';
  if (request.method==='GET' && url.searchParams.has('code')) {
    const code = url.searchParams.get('code');
    const days = Number(url.searchParams.get('days') || 30);
    if (!/^[a-f0-9]{16}$/.test(code) || ![7,30].includes(days)) return json({error:'Choose a valid link and a 7- or 30-day report.'},400);
    if (!(await env.QR_DB.prepare('SELECT 1 AS found FROM qr_links WHERE code = ?').bind(code).first('found'))) {
      return json({error:'Tracked link not found.'},404);
    }
    if (env.QR_DETAIL_ENABLED !== 'true') return json({enabled:false,days,buckets:[]});
    try {
      const [, {results}] = await env.QR_DB.batch([
        env.QR_DB.prepare("DELETE FROM qr_detail_daily WHERE day < date('now','-29 days')"),
        env.QR_DB.prepare(`
          SELECT dimension,bucket,SUM(opens) AS opens
          FROM qr_detail_daily WHERE code = ? AND day >= date('now', ?)
          GROUP BY dimension,bucket ORDER BY dimension,opens DESC,bucket ASC
        `).bind(code, '-' + (days - 1) + ' days')
      ]);
      return json({enabled:true,days,buckets:results});
    } catch {
      return json({error:'Visit details are temporarily unavailable. Basic visit counting is unchanged.'},503);
    }
  }
  if (request.method==='GET') {
    const {results} = await env.QR_DB.prepare(`
      SELECT l.code, l.label, l.destination, l.active, l.created_at,
        COALESCE(SUM(d.opens),0) AS opens,
        COALESCE(SUM(CASE WHEN d.day >= date('now','-29 days') THEN d.opens ELSE 0 END),0) AS opens_30d
      FROM qr_links l LEFT JOIN qr_daily d ON d.code=l.code
      GROUP BY l.code ORDER BY l.created_at DESC LIMIT 500
    `).all();
    return json({is_preview:isPreview,links:results.map(r=>({...r, short_url:linkBase+r.code}))});
  }
  if (request.method !== 'POST') return json({error:'Method not allowed.'},405);
  if (!(request.headers.get('content-type') || '').startsWith('application/json')) return json({error:'JSON required.'},415);
  const reader=request.body?.getReader();
  if (!reader) return json({error:'Missing body.'},400);
  let input='';
  const decoder = new TextDecoder();
  for (;;) {
    const {value,done}=await reader.read();
    if (done) break;
    if (input.length+value.length>4096) { await reader.cancel(); return json({error:'Request too large.'},413); }
    input+=decoder.decode(value,{stream:true});
  }
  let payload;
  try { payload=JSON.parse(input+decoder.decode()); } catch { return json({error:'Invalid JSON.'},400); }
  const label=typeof payload?.label==='string'?payload.label.trim():'';
  let destination;
  try { destination=new URL(typeof payload?.destination==='string'?payload.destination:''); } catch { return json({error:'Enter an HTTPS destination.'},400); }
  const allowed = (env.QR_ALLOWED_HOSTS||'www.fernandezgrowthsystems.com,fernandezgrowthsystems.com').split(',').map(h=>h.trim().toLowerCase());
  if (!label || label.length>120 || destination.href.length>2048 || destination.protocol!=='https:' ||
      destination.username || destination.password || destination.port || !allowed.includes(destination.hostname) ||
      /^\/(?:r|api)(?:\/|$)/i.test(destination.pathname)) return json({error:'Enter a label and an approved HTTPS destination, not a tracking or API link.'},400);
  if (await env.QR_DB.prepare('SELECT count(*) AS n FROM qr_links').first('n')>=500) return json({error:'The launch link limit has been reached.'},409);
  const code=crypto.randomUUID().replaceAll('-','').slice(0,16);
  await env.QR_DB.prepare('INSERT INTO qr_links(code,label,destination) VALUES (?,?,?)').bind(code,label,destination.href).run();
  return json({code,label,destination:destination.href,short_url:linkBase+code},201);
}
