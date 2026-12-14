import crypto from 'node:crypto';
import { verifyToken } from './_lib/auth.js';
import { ensureSchema, getSql } from './_lib/db.js';

async function destroyCloudinaryAsset(publicId, mediaType) {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret || !publicId) return;

  const timestamp = Math.floor(Date.now() / 1000);
  const resourceType = mediaType === 'video' ? 'video' : 'image';
  const toSign = `public_id=${publicId}&timestamp=${timestamp}${apiSecret}`;
  const signature = crypto.createHash('sha1').update(toSign).digest('hex');

  const form = new URLSearchParams({
    public_id: publicId,
    timestamp: String(timestamp),
    api_key: apiKey,
    signature,
  });

  await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/destroy`, {
    method: 'POST',
    body: form,
  }).catch(() => {});
}

export default async function handler(req, res) {
  const sql = getSql();

  if (req.method === 'GET') {
    if (!sql) {
      return res.status(200).json({
        configured: false,
        cloudinaryConfigured: Boolean(
          process.env.CLOUDINARY_CLOUD_NAME &&
            process.env.CLOUDINARY_API_KEY &&
            process.env.CLOUDINARY_API_SECRET
        ),
        items: [],
      });
    }

    try {
      await ensureSchema(sql);
      const rows = await sql`
        SELECT id, title, description, category, location, media_type, url, public_id, thumbnail_url, created_at
        FROM media_items
        ORDER BY created_at DESC, id DESC
      `;
      return res.status(200).json({
        configured: true,
        cloudinaryConfigured: Boolean(
          process.env.CLOUDINARY_CLOUD_NAME &&
            process.env.CLOUDINARY_API_KEY &&
            process.env.CLOUDINARY_API_SECRET
        ),
        items: rows,
      });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Error leyendo galería' });
    }
  }

  if (!verifyToken(req)) {
    return res.status(401).json({ error: 'No autorizado' });
  }

  if (!sql) {
    return res.status(503).json({
      error: 'Falta configurar DATABASE_URL (Neon) en las variables de entorno de Vercel.',
    });
  }

  if (req.method === 'POST') {
    try {
      await ensureSchema(sql);
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
      const title = String(body.title || '').trim();
      const url = String(body.url || '').trim();

      if (!title || !url) {
        return res.status(400).json({ error: 'Título y URL del archivo son obligatorios.' });
      }

      const category = String(body.category || 'Hormigón').trim();
      const location = String(body.location || 'Wilde, Buenos Aires').trim();
      const description = String(body.description || '').trim();
      const mediaType = body.mediaType === 'video' ? 'video' : 'image';
      const publicId = String(body.publicId || '').trim();
      const thumbnailUrl = String(body.thumbnailUrl || '').trim();

      const [inserted] = await sql`
        INSERT INTO media_items (title, description, category, location, media_type, url, public_id, thumbnail_url)
        VALUES (${title}, ${description}, ${category}, ${location}, ${mediaType}, ${url}, ${publicId}, ${thumbnailUrl})
        RETURNING id, title, description, category, location, media_type, url, public_id, thumbnail_url, created_at
      `;

      return res.status(201).json({ item: inserted });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Error guardando publicación' });
    }
  }

  if (req.method === 'DELETE') {
    try {
      await ensureSchema(sql);
      const id = Number(req.query?.id);
      if (!Number.isFinite(id) || id <= 0) {
        return res.status(400).json({ error: 'ID inválido' });
      }

      const [deleted] = await sql`
        DELETE FROM media_items
        WHERE id = ${id}
        RETURNING id, public_id, media_type
      `;

      if (!deleted) {
        return res.status(404).json({ error: 'Elemento no encontrado' });
      }

      if (deleted.public_id) {
        await destroyCloudinaryAsset(deleted.public_id, deleted.media_type);
      }

      return res.status(200).json({ ok: true, id: deleted.id });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Error eliminando publicación' });
    }
  }

  return res.status(405).json({ error: 'Método no permitido' });
}
