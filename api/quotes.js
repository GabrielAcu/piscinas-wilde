import crypto from 'node:crypto';
import { verifyToken } from './_lib/auth.js';
import { ensureQuotesSchema, getSql } from './_lib/db.js';

export default async function handler(req, res) {
  const sql = getSql();

  if (req.method === 'GET') {
    const slug = String(req.query?.slug || '').trim();

    if (!sql) {
      return res.status(200).json({ configured: false, quotes: [], quote: null });
    }

    try {
      await ensureQuotesSchema(sql);

      if (slug) {
        const [row] = await sql`
          SELECT * FROM quotes WHERE slug = ${slug} LIMIT 1
        `;
        if (!row) {
          return res.status(404).json({ error: 'Presupuesto no encontrado' });
        }
        return res.status(200).json({ configured: true, quote: row });
      }

      if (!verifyToken(req)) {
        return res.status(401).json({ error: 'No autorizado' });
      }

      const rows = await sql`
        SELECT id, slug, quote_number, client_name, client_phone, client_location, project_title, currency, valid_days, estimated_time, payment_terms, notes, discount, total, items_json, created_at
        FROM quotes
        ORDER BY created_at DESC, id DESC
        LIMIT 50
      `;
      return res.status(200).json({ configured: true, quotes: rows });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Error consultando presupuestos' });
    }
  }

  if (!verifyToken(req)) {
    return res.status(401).json({ error: 'No autorizado' });
  }

  if (!sql) {
    return res.status(503).json({
      error: 'Neon DB no conectada aún.',
    });
  }

  if (req.method === 'POST') {
    try {
      await ensureQuotesSchema(sql);
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
      const clientName = String(body.clientName || '').trim();
      const projectTitle = String(body.projectTitle || '').trim();

      if (!clientName || !projectTitle) {
        return res.status(400).json({ error: 'Nombre del cliente y título del proyecto son obligatorios.' });
      }

      const quoteNumber = String(body.quoteNumber || `PW-${Date.now().toString().slice(-4)}`).trim();
      const slug =
        String(body.slug || '').trim() ||
        `${quoteNumber.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${crypto.randomBytes(2).toString('hex')}`;

      const items = Array.isArray(body.items) ? body.items : [];
      const discount = Number(body.discount) || 0;
      const total = Number(body.total) || 0;

      const [inserted] = await sql`
        INSERT INTO quotes (
          slug, quote_number, client_name, client_phone, client_location,
          project_title, currency, valid_days, estimated_time,
          payment_terms, notes, discount, total, items_json
        )
        VALUES (
          ${slug},
          ${quoteNumber},
          ${clientName},
          ${String(body.clientPhone || '').trim()},
          ${String(body.clientLocation || '').trim()},
          ${projectTitle},
          ${body.currency === 'USD' ? 'USD' : 'ARS'},
          ${Number(body.validDays) || 15},
          ${String(body.estimatedTime || '').trim()},
          ${String(body.paymentTerms || '').trim()},
          ${String(body.notes || '').trim()},
          ${discount},
          ${total},
          ${JSON.stringify(items)}::jsonb
        )
        RETURNING *
      `;

      return res.status(201).json({ quote: inserted });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Error guardando presupuesto' });
    }
  }

  if (req.method === 'DELETE') {
    try {
      await ensureQuotesSchema(sql);
      const id = Number(req.query?.id);
      if (!Number.isFinite(id) || id <= 0) {
        return res.status(400).json({ error: 'ID inválido' });
      }
      await sql`DELETE FROM quotes WHERE id = ${id}`;
      return res.status(200).json({ ok: true });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Error eliminando presupuesto' });
    }
  }

  return res.status(405).json({ error: 'Método no permitido' });
}
