import {
  createToken,
  getGoogleClientId,
  getStoredPasswordHash,
  saveAdminPasswordHash,
  verifyAdminPassword,
  verifyGoogleIdToken,
  verifyToken,
} from './_lib/auth.js';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const googleClientId = getGoogleClientId();
    const storedHash = await getStoredPasswordHash();
    return res.status(200).json({
      googleEnabled: Boolean(googleClientId),
      googleClientId,
      hasCustomPassword: Boolean(storedHash),
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};

    // 1. Login con Google (Google Identity Services)
    if (body.action === 'google') {
      const check = await verifyGoogleIdToken(body.credential);
      if (!check.ok) {
        return res.status(401).json({ error: check.error });
      }
      return res.status(200).json({ token: createToken({ email: check.email }), email: check.email });
    }

    // 2. Cambiar contraseña estando logueado (guarda hash scrypt en Neon Postgres)
    if (body.action === 'change_password') {
      if (!verifyToken(req)) {
        return res.status(401).json({ error: 'Sesión expirada. Volvé a iniciar sesión.' });
      }
      const newPassword = String(body.newPassword || '').trim();
      if (newPassword.length < 6) {
        return res.status(400).json({ error: 'La nueva contraseña debe tener al menos 6 caracteres.' });
      }
      await saveAdminPasswordHash(newPassword);
      return res.status(200).json({ ok: true });
    }

    // 3. Login clásico con contraseña
    const valid = await verifyAdminPassword(body.password || '');
    if (!valid) {
      return res.status(401).json({ error: 'Contraseña incorrecta' });
    }
    return res.status(200).json({ token: createToken() });
  } catch (err) {
    return res.status(400).json({ error: err?.message || 'Solicitud inválida' });
  }
}
