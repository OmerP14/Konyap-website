-- Migration 006: RLS INSERT policy for contact_messages
-- Allows anonymous (public) users to submit contact form messages.
-- Without this policy, RLS blocks all inserts from unauthenticated users.

CREATE POLICY "Public can insert contact messages"
ON contact_messages
FOR INSERT
TO anon
WITH CHECK (true);
