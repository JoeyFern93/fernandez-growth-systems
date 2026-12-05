const headers = {'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer','X-Robots-Tag':'noindex, nofollow'};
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
  const bot = /bot|crawler|spider|slack-imgproxy|facebookexternalhit|discordbot|whatsapp|preview/i.test(request.headers.get('User-Agent') || '');
  if (request.method === 'GET' && !bot && !/prefetch|preview|prerender/.test(intent)) {
    const day = new Date().toISOString().slice(0,10);
    waitUntil(env.QR_DB.prepare(
      'INSERT INTO qr_daily(code, day, opens) VALUES (?, ?, 1) ON CONFLICT(code,day) DO UPDATE SET opens=opens+1'
    ).bind(code,day).run().catch(() => {}));
  }
  return new Response(null,{status:302,headers:{...headers,Location:target.href}});
}
