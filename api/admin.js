const { put } = require('@vercel/blob');
const c = require('crypto');
function ok(req) {
  const p = process.env.ADMIN_PASSWORD || '';
  const g = String(req.headers['x-admin-password'] || '');
  const h = s => c.createHash('sha256').update(s).digest();
  return p.length > 0 && c.timingSafeEqual(h(p), h(g));
}
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!ok(req)) return res.status(401).json({ error: 'Wrong password' });
  if (req.method === 'GET') return res.json({ ok: true });
  const d = req.body;
  if (req.method !== 'POST' || !d) return res.status(400).json({ error: 'Bad request' });
  try {
    if (d.image) {
      const m = /^data:image\/(jpeg|png|webp);base64,(.+)$/.exec(d.image);
      if (!m) return res.status(400).json({ error: 'Bad image' });
      const r = await put('gallery/' + Date.now() + '.' + (m[1] === 'jpeg' ? 'jpg' : m[1]), Buffer.from(m[2], 'base64'), { access: 'public', contentType: 'image/' + m[1] });
      return res.json({ url: r.url });
    }
    if (!Array.isArray(d.menu)) return res.status(400).json({ error: 'Bad data' });
    const body = JSON.stringify({ menu: d.menu, hide: d.hide || [], extra: d.extra || [] });
    if (body.length > 1000000) return res.status(400).json({ error: 'Too large' });
    await put('site-data.json', body, { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json' });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: String(e.message || e) });
  }
};
