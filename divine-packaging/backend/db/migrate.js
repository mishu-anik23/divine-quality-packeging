/**
 * Database Migration
 * Creates all tables for Divine Quality Packaging
 * Run: node db/migrate.js
 */
require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  host:     process.env.DB_HOST     || 'localhost',
  port:     parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME     || 'divine_packaging',
  user:     process.env.DB_USER     || 'postgres',
  password: process.env.DB_PASSWORD || '',
  ssl:      process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
});

const MIGRATIONS = [
  // ── Extensions ──────────────────────────────────────────────────────────────
  `CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`,
  `CREATE EXTENSION IF NOT EXISTS "pgcrypto"`,

  // ── Users ────────────────────────────────────────────────────────────────────
  `CREATE TABLE IF NOT EXISTS users (
    id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email         VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    full_name     VARCHAR(255),
    company       VARCHAR(255),
    phone         VARCHAR(50),
    country       VARCHAR(100),
    role          VARCHAR(20) DEFAULT 'customer'  CHECK (role IN ('customer','admin','sales')),
    is_verified   BOOLEAN DEFAULT FALSE,
    created_at    TIMESTAMPTZ DEFAULT NOW(),
    updated_at    TIMESTAMPTZ DEFAULT NOW()
  )`,

  // ── Products ─────────────────────────────────────────────────────────────────
  `CREATE TABLE IF NOT EXISTS products (
    id                  SERIAL PRIMARY KEY,
    name                VARCHAR(255) NOT NULL,
    slug                VARCHAR(255) UNIQUE NOT NULL,
    category            VARCHAR(50)  NOT NULL,
    material_type       VARCHAR(50),
    material            VARCHAR(255),
    base_price_per_unit NUMERIC(10,4) NOT NULL,
    moq                 INTEGER DEFAULT 100,
    eco_certified       BOOLEAN DEFAULT FALSE,
    thermal_printing    BOOLEAN DEFAULT FALSE,
    tags                TEXT[],
    description         TEXT,
    specs               JSONB,
    images              TEXT[],
    is_active           BOOLEAN DEFAULT TRUE,
    created_at          TIMESTAMPTZ DEFAULT NOW(),
    updated_at          TIMESTAMPTZ DEFAULT NOW()
  )`,

  // ── Quote Requests ────────────────────────────────────────────────────────────
  `CREATE TABLE IF NOT EXISTS quote_requests (
    id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    quote_ref        VARCHAR(30) UNIQUE NOT NULL,
    user_id          UUID REFERENCES users(id) ON DELETE SET NULL,
    product_id       INTEGER REFERENCES products(id) ON DELETE SET NULL,
    product_snapshot JSONB,
    dimensions       JSONB NOT NULL,
    quantity         INTEGER NOT NULL,
    printing         VARCHAR(20) DEFAULT 'none',
    extras           TEXT[],
    artwork_url      TEXT,
    contact_name     VARCHAR(255) NOT NULL,
    contact_company  VARCHAR(255),
    contact_email    VARCHAR(255) NOT NULL,
    contact_phone    VARCHAR(50),
    contact_country  VARCHAR(100) NOT NULL,
    inquiry_type     VARCHAR(50) DEFAULT 'quote',
    estimate_unit    NUMERIC(10,4),
    estimate_min     NUMERIC(12,2),
    estimate_max     NUMERIC(12,2),
    estimate_lead    VARCHAR(20),
    currency         VARCHAR(5) DEFAULT 'USD',
    shipping_cost    NUMERIC(10,2),
    duties_estimate  NUMERIC(10,2),
    special_notes    TEXT,
    status           VARCHAR(20) DEFAULT 'pending'
                     CHECK (status IN ('pending','reviewed','quoted','accepted','rejected','archived')),
    sales_note       TEXT,
    responded_at     TIMESTAMPTZ,
    created_at       TIMESTAMPTZ DEFAULT NOW(),
    updated_at       TIMESTAMPTZ DEFAULT NOW()
  )`,

  // ── Contact Messages ──────────────────────────────────────────────────────────
  `CREATE TABLE IF NOT EXISTS contact_messages (
    id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name         VARCHAR(255) NOT NULL,
    company      VARCHAR(255),
    email        VARCHAR(255) NOT NULL,
    phone        VARCHAR(50),
    subject      VARCHAR(500),
    message      TEXT NOT NULL,
    inquiry_type VARCHAR(50) DEFAULT 'general',
    status       VARCHAR(20) DEFAULT 'new' CHECK (status IN ('new','read','replied','archived')),
    created_at   TIMESTAMPTZ DEFAULT NOW()
  )`,

  // ── Uploaded Artworks ─────────────────────────────────────────────────────────
  `CREATE TABLE IF NOT EXISTS artworks (
    id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    quote_request_id UUID REFERENCES quote_requests(id) ON DELETE CASCADE,
    original_name    VARCHAR(255),
    stored_path      TEXT NOT NULL,
    mime_type        VARCHAR(100),
    size_bytes       INTEGER,
    uploaded_at      TIMESTAMPTZ DEFAULT NOW()
  )`,

  // ── Exchange Rate Cache ────────────────────────────────────────────────────────
  `CREATE TABLE IF NOT EXISTS exchange_rate_cache (
    id          SERIAL PRIMARY KEY,
    base        VARCHAR(5) DEFAULT 'USD',
    rates       JSONB NOT NULL,
    fetched_at  TIMESTAMPTZ DEFAULT NOW()
  )`,

  // ── Shipping Rate Cache ────────────────────────────────────────────────────────
  `CREATE TABLE IF NOT EXISTS shipping_rate_cache (
    id          SERIAL PRIMARY KEY,
    country     VARCHAR(5) NOT NULL,
    weight_kg   NUMERIC(8,2),
    rate_usd    NUMERIC(10,2),
    carrier     VARCHAR(50),
    fetched_at  TIMESTAMPTZ DEFAULT NOW()
  )`,

  // ── Indexes ───────────────────────────────────────────────────────────────────
  `CREATE INDEX IF NOT EXISTS idx_products_category    ON products (category)`,
  `CREATE INDEX IF NOT EXISTS idx_products_active      ON products (is_active)`,
  `CREATE INDEX IF NOT EXISTS idx_quote_status         ON quote_requests (status)`,
  `CREATE INDEX IF NOT EXISTS idx_quote_email          ON quote_requests (contact_email)`,
  `CREATE INDEX IF NOT EXISTS idx_quote_created        ON quote_requests (created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS idx_contact_status       ON contact_messages (status)`,

  // ── updated_at trigger ────────────────────────────────────────────────────────
  `CREATE OR REPLACE FUNCTION set_updated_at()
   RETURNS TRIGGER AS $$
   BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
   $$ LANGUAGE plpgsql`,

  `DO $$ DECLARE t TEXT; BEGIN
     FOR t IN SELECT unnest(ARRAY['users','products','quote_requests'])
     LOOP
       EXECUTE format('DROP TRIGGER IF EXISTS trg_updated_at ON %I', t);
       EXECUTE format(
         'CREATE TRIGGER trg_updated_at BEFORE UPDATE ON %I
          FOR EACH ROW EXECUTE FUNCTION set_updated_at()', t);
     END LOOP;
   END $$`,
];

async function migrate() {
  const client = await pool.connect();
  console.log('🟢  Connected to PostgreSQL');
  try {
    for (const sql of MIGRATIONS) {
      await client.query(sql);
    }
    console.log(`✅  All ${MIGRATIONS.length} migrations applied successfully.`);
  } catch (err) {
    console.error('❌  Migration error:', err.message);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

migrate();
