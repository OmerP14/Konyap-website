-- Migration 003: Create dream_requests table
-- Stores submissions from the /dreams (Hayalim) page form.
-- Previously these were inserted into contact_messages; now separated for
-- independent admin management (budget, project_type, location, notes).

CREATE TABLE IF NOT EXISTS dream_requests (
  id           uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  name         text        NOT NULL,
  phone        text,
  email        text,
  project_type text,
  budget       text,
  location     text,
  description  text,
  is_read      boolean     DEFAULT false,
  is_archived  boolean     DEFAULT false,
  notes        text,
  created_at   timestamptz DEFAULT now()
);

ALTER TABLE dream_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anon_insert_dreams" ON dream_requests
  FOR INSERT TO anon
  WITH CHECK (true);

CREATE POLICY "auth_all_dreams" ON dream_requests
  FOR ALL TO authenticated
  USING (true)
  WITH CHECK (true);
