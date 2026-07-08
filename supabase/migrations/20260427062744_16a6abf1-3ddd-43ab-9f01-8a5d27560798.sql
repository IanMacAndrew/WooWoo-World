-- has_role is used inside RLS policies; policies execute with the table owner's
-- privileges, so revoking EXECUTE from anon/authenticated does not break RLS.
-- This silences the linter warning about SECURITY DEFINER functions being
-- callable by client roles via PostgREST.
REVOKE EXECUTE ON FUNCTION public.has_role(public.app_role) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.has_role(public.app_role) TO service_role;
