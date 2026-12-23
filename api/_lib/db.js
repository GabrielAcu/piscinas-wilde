import { neon } from '@neondatabase/serverless';

export function getSql() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) return null;
  return neon(url);
}

export async function ensureSchema(sql) {
  await sql`
    CREATE TABLE IF NOT EXISTS media_items (
      id SERIAL PRIMARY KEY,
      title VARCHAR(180) NOT NULL,
      description TEXT DEFAULT '',
      category VARCHAR(60) NOT NULL DEFAULT 'Hormigón',
      location VARCHAR(120) DEFAULT 'Wilde, Buenos Aires',
      media_type VARCHAR(20) NOT NULL DEFAULT 'image',
      url TEXT NOT NULL,
      public_id VARCHAR(255) DEFAULT '',
      thumbnail_url TEXT DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
}

export async function ensureQuotesSchema(sql) {
  await sql`
    CREATE TABLE IF NOT EXISTS quotes (
      id SERIAL PRIMARY KEY,
      slug VARCHAR(64) UNIQUE NOT NULL,
      quote_number VARCHAR(40) NOT NULL,
      client_name VARCHAR(160) NOT NULL,
      client_phone VARCHAR(40) DEFAULT '',
      client_location VARCHAR(160) DEFAULT '',
      project_title VARCHAR(200) NOT NULL,
      currency VARCHAR(10) NOT NULL DEFAULT 'ARS',
      valid_days INTEGER NOT NULL DEFAULT 15,
      estimated_time VARCHAR(120) DEFAULT '',
      payment_terms TEXT DEFAULT '',
      notes TEXT DEFAULT '',
      discount NUMERIC(12, 2) NOT NULL DEFAULT 0,
      total NUMERIC(12, 2) NOT NULL DEFAULT 0,
      items_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
}

export async function ensureAdminSettingsSchema(sql) {
  await sql`
    CREATE TABLE IF NOT EXISTS admin_settings (
      key VARCHAR(64) PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
}
