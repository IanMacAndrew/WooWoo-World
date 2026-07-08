-- 1) Public SELECT policy for cover images of published blog posts.
-- Allows anon + authenticated to read objects in the 'blog-covers' bucket
-- only when a published blog_posts row references that path.
DROP POLICY IF EXISTS "Public can view covers of published posts" ON storage.objects;
CREATE POLICY "Public can view covers of published posts"
ON storage.objects
FOR SELECT
TO anon, authenticated
USING (
  bucket_id = 'blog-covers'
  AND EXISTS (
    SELECT 1 FROM public.blog_posts bp
    WHERE bp.published = true
      AND bp.cover_image_path = storage.objects.name
  )
);

-- 2) Lock down SECURITY DEFINER helper functions in the public schema.
-- These are only meant to be called from edge functions using the
-- service_role key, never from the client via PostgREST.
REVOKE EXECUTE ON FUNCTION public.enqueue_email(text, jsonb) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.read_email_batch(text, integer, integer) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.delete_email(text, bigint) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.move_to_dlq(text, text, bigint, jsonb) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.set_blog_posts_updated_at() FROM PUBLIC, anon, authenticated;

-- Ensure service_role retains EXECUTE (it has it via default grants, but be explicit).
GRANT EXECUTE ON FUNCTION public.enqueue_email(text, jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.read_email_batch(text, integer, integer) TO service_role;
GRANT EXECUTE ON FUNCTION public.delete_email(text, bigint) TO service_role;
GRANT EXECUTE ON FUNCTION public.move_to_dlq(text, text, bigint, jsonb) TO service_role;

-- has_role(app_role) is used by RLS policies and MUST remain callable by
-- authenticated users — leave its grants untouched.
