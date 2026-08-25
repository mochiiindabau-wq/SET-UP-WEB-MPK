const crypto = require('crypto');

function b64url(v) { return Buffer.from(v).toString('base64url'); }
function sign(payload, secret) { return crypto.createHmac('sha256', secret).update(payload).digest('base64url'); }

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const { username, password } = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const expectedUser = process.env.ADMIN_USERNAME;
    const expectedPass = process.env.ADMIN_PASSWORD;
    const secret = process.env.ADMIN_SESSION_SECRET;
    if (!expectedUser || !expectedPass || !secret) return res.status(500).json({ error: 'Admin belum dikonfigurasi di Vercel.' });
    if (username !== expectedUser || password !== expectedPass) return res.status(401).json({ error: 'Username atau password salah.' });
    const payload = b64url(JSON.stringify({ sub: username, exp: Date.now() + 1000 * 60 * 60 * 8 }));
    const token = `${payload}.${sign(payload, secret)}`;
    res.setHeader('Set-Cookie', `mpk_admin=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=28800`);
    return res.status(200).json({ ok: true });
  } catch { return res.status(400).json({ error: 'Permintaan tidak valid.' }); }
};
