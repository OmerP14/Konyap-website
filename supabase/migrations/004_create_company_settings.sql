-- Migration 004: Create company_settings table
-- Single-row table (enforced via CHECK id = 1) for managing company
-- contact info, social links, logo, and favicon from the admin panel.

CREATE TABLE IF NOT EXISTS company_settings (
  id             integer     PRIMARY KEY DEFAULT 1,
  company_name   text,
  phone          text,
  email          text,
  address        text,
  working_hours  text,
  instagram_url  text,
  facebook_url   text,
  youtube_url    text,
  linkedin_url   text,
  logo_url       text,
  favicon_url    text,
  updated_at     timestamptz DEFAULT now(),
  CONSTRAINT single_row CHECK (id = 1)
);

ALTER TABLE company_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "auth_all_company" ON company_settings
  FOR ALL TO authenticated
  USING (true)
  WITH CHECK (true);

INSERT INTO company_settings (id, company_name, phone, email, address, working_hours)
VALUES (
  1,
  'Konyap Mühendislik',
  '+90 532 065 8519',
  'konyapmuhendislik@gmail.com',
  'Uluırmak Mah. Dr. Ahmet Özcan Cad. 179A Meram/KONYA',
  'Pzt - Cmt: 09:00 - 18:00'
)
ON CONFLICT (id) DO NOTHING;
