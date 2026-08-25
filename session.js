const crypto = require('crypto');
function sign(payload, secret) { return crypto.createHmac('sha256', secret).update(payload).digest('base64url'); }
module.exports = (req, res) => {
  const cookies = Object.fromEntries((req.headers.cookie || '').split(';').filter(Boolean).map(x => { const i=x.indexOf('='); return [x.slice(0,i).trim(), decodeURIComponent(x.slice(i+1))]; }));
  const token = cookies.mpk_admin, secret = process.env.ADMIN_SESSION_SECRET;
  if (!token || !secret) return res.status(200).json({ authenticated: false });
  const [payload, sig] = token.split('.');
  if (!payload || !sig || sign(payload, secret) !== sig) return res.status(200).json({ authenticated: false });
  try { const data = JSON.parse(Buffer.from(payload, 'base64url').toString()); return res.status(200).json({ authenticated: data.exp > Date.now() }); } catch { return res.status(200).json({ authenticated: false }); }
};
