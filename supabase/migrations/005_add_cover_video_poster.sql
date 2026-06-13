-- Migration 005: Add cover_video_poster column to projects
-- Stores a poster/thumbnail image URL for the cover video.
-- Used as: fallback when video hasn't loaded, poster attr on <video>, and preview in admin.

ALTER TABLE projects
  ADD COLUMN IF NOT EXISTS cover_video_poster TEXT;
