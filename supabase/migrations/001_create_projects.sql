-- Migration 001: Create projects table
-- Run once in Supabase: Dashboard → SQL Editor → paste → Run

CREATE TABLE IF NOT EXISTS projects (
  id                  UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  sort_order          INTEGER     NOT NULL,
  slug                TEXT        NOT NULL,
  seo_title           TEXT,
  seo_description     TEXT,
  title               TEXT        NOT NULL,
  status              TEXT        NOT NULL CHECK (status IN ('completed', 'ongoing', 'planning')),
  location            TEXT,
  year                TEXT,
  units               TEXT,
  area                TEXT,
  type                TEXT,
  address             TEXT,
  lat                 DOUBLE PRECISION,
  lng                 DOUBLE PRECISION,
  short_description   TEXT,
  description         TEXT,
  cover_image         TEXT,
  cover_video         TEXT,
  gallery             JSONB       NOT NULL DEFAULT '[]',
  features            JSONB       NOT NULL DEFAULT '[]',
  technical_details   JSONB       NOT NULL DEFAULT '{}',
  nearby              JSONB       NOT NULL DEFAULT '[]',
  material_highlights JSONB       NOT NULL DEFAULT '[]',
  floor_plans         JSONB       NOT NULL DEFAULT '[]',
  is_published        BOOLEAN     NOT NULL DEFAULT TRUE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT projects_sort_order_unique UNIQUE (sort_order),
  CONSTRAINT projects_slug_unique       UNIQUE (slug)
);

-- Fast reads: ORDER BY sort_order for published projects
CREATE INDEX IF NOT EXISTS projects_sort_order_idx
  ON projects (sort_order ASC)
  WHERE is_published = TRUE;

-- Auto-update updated_at on every change
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_projects_updated_at ON projects;
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Public (anon): read published projects only
CREATE POLICY "Public read published projects"
  ON projects
  FOR SELECT
  TO anon
  USING (is_published = TRUE);

-- Admin (authenticated): full access
CREATE POLICY "Admin full access"
  ON projects
  FOR ALL
  TO authenticated
  USING (TRUE)
  WITH CHECK (TRUE);
