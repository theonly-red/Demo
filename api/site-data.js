const { list } = require('@vercel/blob');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const { blobs } = await list({ prefix: 'site-data.json' });
    const b = blobs.find(x => x.pathname === 'site-data.json');
    if (!b) return res.status(404).end();
    const r = await fetch(b.url + '?t=' + Date.now());
    res.setHeader('Content-Type', 'application/json');
    res.status(200).send(await r.text());
  } catch (e) {
    res.status(404).end();
  }
};
