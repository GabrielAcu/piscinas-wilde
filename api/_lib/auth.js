import crypto from 'node:crypto';
import { ensureAdminSettingsSchema, getSql } from './db.js';

const DEFAULT_ALLOWED_EMAILS = [
  'cabebedlam.10gb@gmail.com',
  'jygsoluciones24@gmail.com',
  'piscinaswilde@gmail.com',
];

function getSecret() {
  return process.env.ADMIN_PASSWORD || 'piscinaswilde2026';
}

export function getGoogleClientId() {
  return (process.env.GOOGLE_CLIENT_ID || process.env.VITE_GOOGLE_CLIENT_ID || '').trim();
}

export function getAllowedAdminEmails() {
  const raw = (process.env.ADMIN_ALLOWED_EMAILS || '').trim();
  if (!raw) return DEFAULT_ALLOWED_EMAILS;
  return raw
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function createToken(extra = {}) {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 días
  const payload = Buffer.from(JSON.stringify({ role: 'admin', exp, ...extra })).toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyToken(req) {
  const header = req.headers?.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!token || !token.includes('.')) return false;

  const [payload, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export function verifyPassword(password) {
  const expected = getSecret();
  if (typeof password !== 'string') return false;
  const a = Buffer.from(password);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function hashPassword(plain) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(plain, salt, 64).toString('hex');
  return `scrypt:${salt}:${derived}`;
}

export function verifyHashedPassword(plain, stored) {
  if (typeof plain !== 'string' || typeof stored !== 'string') return false;
  const parts = stored.split(':');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, hex] = parts;
  const derived = crypto.scryptSync(plain, salt, 64);
  const expected = Buffer.from(hex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export async function getStoredPasswordHash() {
  const sql = getSql();
  if (!sql) return null;
  try {
    await ensureAdminSettingsSchema(sql);
    const rows = await sql`SELECT value FROM admin_settings WHERE key = 'admin_password_hash' LIMIT 1`;
    return rows?.[0]?.value || null;
  } catch {
    return null;
  }
}

export async function saveAdminPasswordHash(newPassword) {
  const sql = getSql();
  if (!sql) {
    throw new Error('Neon DB no está conectado. Cambiá ADMIN_PASSWORD desde Vercel.');
  }
  await ensureAdminSettingsSchema(sql);
  const hash = hashPassword(newPassword);
  await sql`
    INSERT INTO admin_settings (key, value, updated_at)
    VALUES ('admin_password_hash', ${hash}, NOW())
    ON CONFLICT (key)
    DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
  `;
}

export async function verifyAdminPassword(password) {
  if (typeof password !== 'string' || !password) return false;
  const storedHash = await getStoredPasswordHash();
  if (storedHash) {
    return verifyHashedPassword(password, storedHash);
  }
  return verifyPassword(password);
}

export async function verifyGoogleIdToken(credential) {
  const expectedClientId = getGoogleClientId();
  if (!expectedClientId) {
    return { ok: false, error: 'Inicio con Google no configurado (falta GOOGLE_CLIENT_ID en Vercel).' };
  }
  if (typeof credential !== 'string' || !credential.trim()) {
    return { ok: false, error: 'Token de Google inválido.' };
  }

  const res = await fetch(
    `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential.trim())}`
  );
  if (!res.ok) {
    return { ok: false, error: 'No se pudo validar tu sesión con Google.' };
  }
  const info = await res.json();
  if (info.aud !== expectedClientId) {
    return { ok: false, error: 'El token de Google no corresponde a esta aplicación.' };
  }
  if (info.email_verified !== 'true' || !info.email) {
    return { ok: false, error: 'Tu correo de Google no está verificado.' };
  }

  const email = String(info.email).toLowerCase();
  const allowed = getAllowedAdminEmails();
  if (!allowed.includes(email)) {
    return { ok: false, error: `El correo ${email} no tiene permisos de administrador.` };
  }

  return { ok: true, email };
}
