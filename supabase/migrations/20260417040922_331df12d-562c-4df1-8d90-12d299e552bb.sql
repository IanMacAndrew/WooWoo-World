-- Blog posts table
CREATE TABLE public.blog_posts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT,
  pdf_path TEXT,
  presentation_mode TEXT NOT NULL DEFAULT 'inline' CHECK (presentation_mode IN ('inline','fullpage','download')),
  cover_color TEXT NOT NULL DEFAULT 'turquoise' CHECK (cover_color IN ('turquoise','yellow','green','purple','blue','orange')),
  published BOOLEAN NOT NULL DEFAULT false,
  published_at TIMESTAMPTZ,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_blog_posts_published ON public.blog_posts (published, published_at DESC);

-- Updated-at trigger
CREATE OR REPLACE FUNCTION public.set_blog_posts_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_blog_posts_updated_at
BEFORE UPDATE ON public.blog_posts
FOR EACH ROW EXECUTE FUNCTION public.set_blog_posts_updated_at();

-- RLS
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view published blog posts"
ON public.blog_posts FOR SELECT
USING (published = true);

CREATE POLICY "Admins can view all blog posts"
ON public.blog_posts FOR SELECT
TO authenticated
USING (public.has_role('admin'));

CREATE POLICY "Admins can insert blog posts"
ON public.blog_posts FOR INSERT
TO authenticated
WITH CHECK (public.has_role('admin'));

CREATE POLICY "Admins can update blog posts"
ON public.blog_posts FOR UPDATE
TO authenticated
USING (public.has_role('admin'))
WITH CHECK (public.has_role('admin'));

CREATE POLICY "Admins can delete blog posts"
ON public.blog_posts FOR DELETE
TO authenticated
USING (public.has_role('admin'));

-- Storage bucket for blog PDFs (public)
INSERT INTO storage.buckets (id, name, public)
VALUES ('blog-pdfs', 'blog-pdfs', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies
CREATE POLICY "Public can read blog PDFs"
ON storage.objects FOR SELECT
USING (bucket_id = 'blog-pdfs');

CREATE POLICY "Admins can upload blog PDFs"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'blog-pdfs' AND public.has_role('admin'));

CREATE POLICY "Admins can update blog PDFs"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'blog-pdfs' AND public.has_role('admin'));

CREATE POLICY "Admins can delete blog PDFs"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'blog-pdfs' AND public.has_role('admin'));