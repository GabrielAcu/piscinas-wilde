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
