
-- 1. Drop existing RLS policies that depend on old has_role(uuid, app_role)
DROP POLICY IF EXISTS "Admins can read enquiries" ON public.enquiries;
DROP POLICY IF EXISTS "Admins can update enquiries" ON public.enquiries;

-- 2. Drop the old two-argument version
DROP FUNCTION IF EXISTS public.has_role(uuid, app_role);

-- 3. Create new single-argument has_role() that uses auth.uid() internally
CREATE OR REPLACE FUNCTION public.has_role(_role app_role)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = auth.uid()
      AND role = _role
  )
$$;

-- 4. Recreate RLS policies using new single-argument has_role()
CREATE POLICY "Admins can read enquiries"
  ON public.enquiries
  FOR SELECT
  TO authenticated
  USING (has_role('admin'::app_role));

CREATE POLICY "Admins can update enquiries"
  ON public.enquiries
  FOR UPDATE
  TO authenticated
  USING (has_role('admin'::app_role))
  WITH CHECK (has_role('admin'::app_role));
