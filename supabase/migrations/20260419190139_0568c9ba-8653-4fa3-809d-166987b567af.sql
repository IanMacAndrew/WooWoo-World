-- Remove broad SELECT policies that allow listing files in public buckets.
-- Public buckets still serve individual files via the public CDN endpoint
-- without requiring a SELECT policy on storage.objects.
DROP POLICY IF EXISTS "Public can read blog PDFs" ON storage.objects;
DROP POLICY IF EXISTS "Public can view blog covers" ON storage.objects;