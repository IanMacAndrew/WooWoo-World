
-- Allow authenticated users to read enquiries
CREATE POLICY "Authenticated users can read enquiries"
ON public.enquiries FOR SELECT
TO authenticated
USING (true);

-- Allow authenticated users to update enquiries (spam toggle)
CREATE POLICY "Authenticated users can update enquiries"
ON public.enquiries FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);
