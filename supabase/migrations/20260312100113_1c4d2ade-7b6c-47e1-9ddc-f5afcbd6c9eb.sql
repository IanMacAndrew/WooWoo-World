
-- Create enquiries table
CREATE TABLE public.enquiries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  category TEXT NOT NULL CHECK (category IN ('consulting', 'training', 'legal-services', 'funding')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  contact_method TEXT NOT NULL DEFAULT 'email' CHECK (contact_method IN ('email', 'phone')),
  message TEXT NOT NULL,
  is_spam BOOLEAN NOT NULL DEFAULT false,
  spam_score REAL NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts via edge function (service role)
-- No public read access needed
CREATE POLICY "Service role can manage enquiries"
  ON public.enquiries
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);
