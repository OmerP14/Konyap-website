-- Migration 007: Security hardening — admin allow-list
-- ─────────────────────────────────────────────────────────────────────────────
-- SORUN: Önceki politikalar "authenticated" rolüne (giriş yapmış HERKES) tam yetki
-- veriyordu. Supabase'de herkese açık kayıt (signup) açık olduğu için, sitedeki
-- public anahtarla herkes hesap açıp:
--   • tüm iletişim mesajlarını ve Dreams taleplerini (ad, telefon, e-posta) okuyabilir,
--   • projeleri / firma bilgilerini değiştirip silebilir,
--   • project-assets deposuna dosya yükleyebilirdi.
--
-- ÇÖZÜM: Yalnızca admin_users tablosundaki kullanıcılar admin sayılır. Mevcut
-- politikalara dokunmadan, "authenticated" rolü için RESTRICTIVE politikalar eklenir
-- (restrictive politikalar mevcut izinlerle VE'lenir). Ziyaretçi (anon) davranışı
-- değişmez: formlar çalışmaya, yayınlanmış projeler görünmeye devam eder.
--
-- ÇALIŞTIRMADAN ÖNCE: Aşağıdaki 'ADMIN_EMAIL_BURAYA' değerini panelde giriş
-- yaptığınız e-posta ile değiştirin. Admin bulunamazsa migration hata verip
-- hiçbir şey değiştirmez (kendinizi kilitlemezsiniz).
--
-- Supabase Dashboard → SQL Editor → yapıştır → Run
-- ─────────────────────────────────────────────────────────────────────────────

BEGIN;

-- 1) Admin listesi ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id    uuid        PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- RLS açık ve hiç politika yok: tabloya API üzerinden kimse erişemez
-- (yalnızca SQL Editor / service role ile yönetilir).
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.admin_users FROM anon, authenticated;

INSERT INTO public.admin_users (user_id)
SELECT id FROM auth.users WHERE lower(email) = lower('ADMIN_EMAIL_BURAYA')
ON CONFLICT DO NOTHING;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.admin_users) THEN
    RAISE EXCEPTION 'admin_users boş: ADMIN_EMAIL_BURAYA değerini kendi admin e-postanızla değiştirin.';
  END IF;
END $$;

-- 2) is_admin() yardımcı fonksiyonu --------------------------------------------
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users WHERE user_id = (SELECT auth.uid())
  );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- 3) projects: giriş yapmış ama admin olmayan kullanıcı yalnızca yayınlanmışı okur
DROP POLICY IF EXISTS "restrict_projects_select" ON public.projects;
DROP POLICY IF EXISTS "restrict_projects_insert" ON public.projects;
DROP POLICY IF EXISTS "restrict_projects_update" ON public.projects;
DROP POLICY IF EXISTS "restrict_projects_delete" ON public.projects;

CREATE POLICY "restrict_projects_select" ON public.projects AS RESTRICTIVE
  FOR SELECT TO authenticated USING (is_published OR public.is_admin());
CREATE POLICY "restrict_projects_insert" ON public.projects AS RESTRICTIVE
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());
CREATE POLICY "restrict_projects_update" ON public.projects AS RESTRICTIVE
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "restrict_projects_delete" ON public.projects AS RESTRICTIVE
  FOR DELETE TO authenticated USING (public.is_admin());

-- 4) contact_messages & dream_requests: okuma/güncelleme/silme yalnızca admin.
--    (INSERT serbest kalır: giriş yapmış biri de formu gönderebilsin.)
DROP POLICY IF EXISTS "restrict_contact_select" ON public.contact_messages;
DROP POLICY IF EXISTS "restrict_contact_update" ON public.contact_messages;
DROP POLICY IF EXISTS "restrict_contact_delete" ON public.contact_messages;

CREATE POLICY "restrict_contact_select" ON public.contact_messages AS RESTRICTIVE
  FOR SELECT TO authenticated USING (public.is_admin());
CREATE POLICY "restrict_contact_update" ON public.contact_messages AS RESTRICTIVE
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "restrict_contact_delete" ON public.contact_messages AS RESTRICTIVE
  FOR DELETE TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "restrict_dreams_select" ON public.dream_requests;
DROP POLICY IF EXISTS "restrict_dreams_update" ON public.dream_requests;
DROP POLICY IF EXISTS "restrict_dreams_delete" ON public.dream_requests;

CREATE POLICY "restrict_dreams_select" ON public.dream_requests AS RESTRICTIVE
  FOR SELECT TO authenticated USING (public.is_admin());
CREATE POLICY "restrict_dreams_update" ON public.dream_requests AS RESTRICTIVE
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "restrict_dreams_delete" ON public.dream_requests AS RESTRICTIVE
  FOR DELETE TO authenticated USING (public.is_admin());

-- Form gönderen kişi (anon) okundu/arşiv/not alanlarını dolduramasın.
DROP POLICY IF EXISTS "restrict_contact_insert_anon" ON public.contact_messages;
CREATE POLICY "restrict_contact_insert_anon" ON public.contact_messages AS RESTRICTIVE
  FOR INSERT TO anon
  WITH CHECK (coalesce(is_read, false) = false AND coalesce(is_archived, false) = false);

DROP POLICY IF EXISTS "restrict_dreams_insert_anon" ON public.dream_requests;
CREATE POLICY "restrict_dreams_insert_anon" ON public.dream_requests AS RESTRICTIVE
  FOR INSERT TO anon
  WITH CHECK (coalesce(is_read, false) = false AND coalesce(is_archived, false) = false AND notes IS NULL);

-- 5) company_settings: değişiklik yalnızca admin ------------------------------------
DROP POLICY IF EXISTS "restrict_company_insert" ON public.company_settings;
DROP POLICY IF EXISTS "restrict_company_update" ON public.company_settings;
DROP POLICY IF EXISTS "restrict_company_delete" ON public.company_settings;

CREATE POLICY "restrict_company_insert" ON public.company_settings AS RESTRICTIVE
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());
CREATE POLICY "restrict_company_update" ON public.company_settings AS RESTRICTIVE
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "restrict_company_delete" ON public.company_settings AS RESTRICTIVE
  FOR DELETE TO authenticated USING (public.is_admin());

-- 6) Form alanlarına uzunluk sınırı (spam / aşırı büyük kayıt önlemi) -------------
--    NOT VALID: mevcut kayıtlar kontrol edilmez, yalnızca yeni kayıtlar.
ALTER TABLE public.contact_messages DROP CONSTRAINT IF EXISTS contact_messages_length_chk;
ALTER TABLE public.contact_messages ADD CONSTRAINT contact_messages_length_chk CHECK (
  char_length(coalesce(name, ''))    <= 100 AND
  char_length(coalesce(email, ''))   <= 254 AND
  char_length(coalesce(phone, ''))   <= 20  AND
  char_length(coalesce(message, '')) <= 2000
) NOT VALID;

ALTER TABLE public.dream_requests DROP CONSTRAINT IF EXISTS dream_requests_length_chk;
ALTER TABLE public.dream_requests ADD CONSTRAINT dream_requests_length_chk CHECK (
  char_length(coalesce(name, ''))         <= 100 AND
  char_length(coalesce(email, ''))        <= 254 AND
  char_length(coalesce(phone, ''))        <= 20  AND
  char_length(coalesce(project_type, '')) <= 50  AND
  char_length(coalesce(budget, ''))       <= 50  AND
  char_length(coalesce(location, ''))     <= 150 AND
  char_length(coalesce(description, ''))  <= 2000
) NOT VALID;

-- 7) Storage (project-assets): yükleme / değiştirme / silme yalnızca admin -------
DROP POLICY IF EXISTS "restrict_project_assets_insert" ON storage.objects;
DROP POLICY IF EXISTS "restrict_project_assets_update" ON storage.objects;
DROP POLICY IF EXISTS "restrict_project_assets_delete" ON storage.objects;

CREATE POLICY "restrict_project_assets_insert" ON storage.objects AS RESTRICTIVE
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id <> 'project-assets' OR public.is_admin());
CREATE POLICY "restrict_project_assets_update" ON storage.objects AS RESTRICTIVE
  FOR UPDATE TO authenticated
  USING (bucket_id <> 'project-assets' OR public.is_admin())
  WITH CHECK (bucket_id <> 'project-assets' OR public.is_admin());
CREATE POLICY "restrict_project_assets_delete" ON storage.objects AS RESTRICTIVE
  FOR DELETE TO authenticated
  USING (bucket_id <> 'project-assets' OR public.is_admin());

-- Depoya yalnızca görsel/video türleri yüklenebilsin (HTML vb. yüklenemez).
UPDATE storage.buckets
SET allowed_mime_types = ARRAY[
  'image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif', 'image/svg+xml',
  'video/mp4', 'video/webm'
]
WHERE id = 'project-assets';

COMMIT;

-- ─────────────────────────────────────────────────────────────────────────────
-- Kontrol (isteğe bağlı): Bilinmeyen hesap var mı?
--   SELECT id, email, created_at, last_sign_in_at FROM auth.users ORDER BY created_at;
-- Tanımadığınız hesapları Dashboard → Authentication → Users'dan silin.
-- ─────────────────────────────────────────────────────────────────────────────
