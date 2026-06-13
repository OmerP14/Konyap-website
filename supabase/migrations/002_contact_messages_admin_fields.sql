-- Migration 002: Add admin management fields to contact_messages
-- Adds is_read and is_archived columns needed by the admin messages panel.

ALTER TABLE contact_messages
  ADD COLUMN IF NOT EXISTS is_read     boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS is_archived boolean DEFAULT false;
