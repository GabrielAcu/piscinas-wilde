import { createToken, verifyPassword } from './_lib/auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    if (!verifyPassword(body.password || '')) {
      return res.status(401).json({ error: 'Contraseña incorrecta' });
    }
    return res.status(200).json({ token: createToken() });
  } catch {
    return res.status(400).json({ error: 'Solicitud inválida' });
  }
}
