-- Add tags array and cover image path to blog_posts
ALTER TABLE public.blog_posts
  ADD COLUMN IF NOT EXISTS tags text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS cover_image_path text;

CREATE INDEX IF NOT EXISTS idx_blog_posts_tags ON public.blog_posts USING GIN (tags);

-- Cover image storage bucket (public)
INSERT INTO storage.buckets (id, name, public)
VALUES ('blog-covers', 'blog-covers', true)
ON CONFLICT (id) DO NOTHING;

-- Public can read covers
DROP POLICY IF EXISTS "Public can view blog covers" ON storage.objects;
CREATE POLICY "Public can view blog covers"
ON storage.objects FOR SELECT
USING (bucket_id = 'blog-covers');

-- Admins can upload covers
DROP POLICY IF EXISTS "Admins can upload blog covers" ON storage.objects;
CREATE POLICY "Admins can upload blog covers"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'blog-covers' AND public.has_role('admin'::public.app_role));

-- Admins can update covers
DROP POLICY IF EXISTS "Admins can update blog covers" ON storage.objects;
CREATE POLICY "Admins can update blog covers"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'blog-covers' AND public.has_role('admin'::public.app_role))
WITH CHECK (bucket_id = 'blog-covers' AND public.has_role('admin'::public.app_role));

-- Admins can delete covers
DROP POLICY IF EXISTS "Admins can delete blog covers" ON storage.objects;
CREATE POLICY "Admins can delete blog covers"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'blog-covers' AND public.has_role('admin'::public.app_role));