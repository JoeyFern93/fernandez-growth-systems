const headers = {'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer','X-Robots-Tag':'noindex, nofollow'};
const DETAIL_DAYS = 30;
function category(request, ua) {
  const os = /iPhone|iPad|iPod|\bCPU (?:iPhone )?OS\b|Macintosh.*Mobile\//i.test(ua) ? 'iOS/iPadOS'
    : /Android/i.test(ua) ? 'Android' : /Windows/i.test(ua) ? 'Windows'
    : /CrOS/i.test(ua) ? 'ChromeOS' : /Macintosh|Mac OS X/i.test(ua) ? 'macOS'
    : /Linux/i.test(ua) ? 'Linux' : ua ? 'Other' : 'Unknown';
  const mobileHint = request.headers.get('Sec-CH-UA-Mobile');
  const device = /\biPad\b|\bTablet\b|Macintosh.*Mobile\//i.test(ua) || (os === 'Android' && !/Mobile/i.test(ua) && mobileHint !== '?1')
    ? 'Tablet' : mobileHint === '?1' || /iPhone|iPod|Mobile|Windows Phone/i.test(ua)
      ? 'Phone' : ['Windows', 'ChromeOS', 'macOS', 'Linux'].includes(os) ? 'Desktop' : 'Unknown';
  const browser = /; wv\)|\bFBAN\b|\bFBAV\b|Instagram|\bGSA\b/i.test(ua) ? 'In-app browser'
    : /Edg(?:A|iOS)?\//i.test(ua) ? 'Edge' : /OPR\/|Opera|OPiOS/i.test(ua) ? 'Opera'
    : /SamsungBrowser\//i.test(ua) ? 'Samsung Internet'
    : /Firefox\/|FxiOS\//i.test(ua) ? 'Firefox' : /Chrome\/|CriOS\//i.test(ua) ? 'Chrome'
    : /Safari\//i.test(ua) ? 'Safari' : ua ? 'Other' : 'Unknown';

  const country = typeof request.cf?.country === 'string' ? request.cf.country.toUpperCase() : '';
  const region = typeof request.cf?.regionCode === 'string' ? request.cf.regionCode.toUpperCase() : '';
  const location = /^[A-Z]{2}$/.test(country) && !['XX', 'T1'].includes(country)
    ? country + (/^[A-Z0-9]{1,3}$/.test(region) ? '-' + region : '') : 'Unknown';
  let source = 'No referrer';
  const referer = request.headers.get('Referer');
  if (referer) {
    source = 'Other website';
    try {
      const host = new URL(referer).hostname.toLowerCase();
      const linked = (...known) => known.some(value => host === value || host.endsWith('.' + value));
      if (host === new URL(request.url).hostname || linked('fernandezgrowthsystems.com')) source = 'FGS website';
      else if (linked('google.com','bing.com','yahoo.com','duckduckgo.com','ecosia.org','brave.com')) source = 'Search';
      else if (linked('facebook.com','instagram.com','linkedin.com','tiktok.com','t.co','x.com','reddit.com','pinterest.com','youtube.com','snapchat.com')) source = 'Social';
    } catch { source = 'No referrer'; }
  }
  return {device,os,browser,location,source};
}

async function recordDetails(db, code, iso, request, ua) {
  const day = iso.slice(0,10);
  const dimensions = {hour: iso.slice(0,13), ...category(request, ua)};
  // Each dimension is stored separately. There are no per-open records or cross-dimension visitor rows.
  const values = Object.entries(dimensions);
  await db.batch([
    db.prepare("DELETE FROM qr_detail_daily WHERE day < date('now', ?)").bind('-' + (DETAIL_DAYS - 1) + ' days'),
    db.prepare(
      'INSERT INTO qr_detail_daily(code,day,dimension,bucket,opens) VALUES ' +
      values.map(() => '(?, ?, ?, ?, 1)').join(', ') +
      ' ON CONFLICT(code,day,dimension,bucket) DO UPDATE SET opens=opens+1'
    ).bind(...values.flatMap(([dimension,bucket]) => [code,day,dimension,bucket]))
  ]);
}

export async function onRequest({request, env, params, waitUntil}) {
  const failure = (code, body) => new Response(body,{status:code,headers});
  if (!['GET','HEAD'].includes(request.method)) return failure(405,'Method not allowed.');
  const {code} = params;
  if (typeof code !== 'string' || !/^[a-f0-9]{16}$/.test(code)) return failure(404,'QR link not found.');
  if (!env.QR_DB) return failure(503,'Tracked links are temporarily unavailable.');
  let link;
  try { link = await env.QR_DB.prepare('SELECT destination FROM qr_links WHERE code = ? AND active = 1').bind(code).first(); }
  catch { return failure(503,'Tracked links are temporarily unavailable.'); }
  if (!link) return failure(404,'QR link not found.');
  let target;
  try { target = new URL(link.destination); } catch { return failure(404,'QR link not found.'); }
  if (target.protocol !== 'https:' || target.username || target.password) return failure(404,'QR link not found.');
  const intent = (request.headers.get('Sec-Purpose') || request.headers.get('Purpose') || '').toLowerCase();
  const ua = (request.headers.get('User-Agent') || '').slice(0,1024);
  const bot = /bot|crawler|spider|slack-imgproxy|facebookexternalhit|discordbot|whatsapp|preview/i.test(ua);
  if (request.method === 'GET' && !bot && !/prefetch|preview|prerender/.test(intent)) {
    const iso = new Date().toISOString();
    const day = iso.slice(0,10);
    const count = env.QR_DB.prepare(
      'INSERT INTO qr_daily(code, day, opens) VALUES (?, ?, 1) ON CONFLICT(code,day) DO UPDATE SET opens=opens+1'
    ).bind(code,day).run();
    waitUntil(count.then(() => {
      if (env.QR_DETAIL_ENABLED === 'true' && request.headers.get('Sec-GPC') !== '1' && request.headers.get('DNT') !== '1') {
        return recordDetails(env.QR_DB,code,iso,request,ua);
      }
    }).catch(() => {}));
  }
  return new Response(null,{status:302,headers:{...headers,Location:target.href}});
}
