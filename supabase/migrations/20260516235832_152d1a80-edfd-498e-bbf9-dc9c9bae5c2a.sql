DROP POLICY IF EXISTS "Admins can read enquiries" ON public.enquiries;
DROP POLICY IF EXISTS "Admins can update enquiries" ON public.enquiries;

DROP POLICY IF EXISTS "Admins can upload blog PDFs" ON storage.objects;
DROP POLICY IF EXISTS "Admins can update blog PDFs" ON storage.objects;
DROP POLICY IF EXISTS "Admins can delete blog PDFs" ON storage.objects;
DROP POLICY IF EXISTS "Admins can read blog PDFs" ON storage.objects;
DROP POLICY IF EXISTS "Admins can upload blog covers" ON storage.objects;
DROP POLICY IF EXISTS "Admins can update blog covers" ON storage.objects;
DROP POLICY IF EXISTS "Admins can delete blog covers" ON storage.objects;
DROP POLICY IF EXISTS "Admins can read blog covers" ON storage.objects;

DROP FUNCTION IF EXISTS public.has_role(app_role);
DROP TABLE IF EXISTS public.user_roles;
DROP TYPE IF EXISTS public.app_role;