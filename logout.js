module.exports = (req, res) => {
  res.setHeader('Set-Cookie', 'mpk_admin=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0');
  res.status(200).json({ ok: true });
};
