
DROP POLICY IF EXISTS "Block public direct inserts on enquiries" ON public.enquiries;
CREATE POLICY "Block public direct inserts on enquiries"
ON public.enquiries
AS RESTRICTIVE
FOR INSERT
TO anon, authenticated
WITH CHECK (false);

DROP TABLE IF EXISTS public.blog_posts CASCADE;
DROP FUNCTION IF EXISTS public.set_blog_posts_updated_at() CASCADE;

REVOKE EXECUTE ON FUNCTION public.enqueue_email(text, jsonb) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.read_email_batch(text, integer, integer) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.delete_email(text, bigint) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.move_to_dlq(text, text, bigint, jsonb) FROM PUBLIC, anon, authenticated;

REVOKE EXECUTE ON FUNCTION public.has_role(app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(app_role) TO authenticated;
