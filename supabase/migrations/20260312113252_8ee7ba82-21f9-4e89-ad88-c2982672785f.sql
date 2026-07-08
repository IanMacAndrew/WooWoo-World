
ALTER TABLE public.enquiries
  ADD COLUMN budget_range text,
  ADD COLUMN company_name text,
  ADD COLUMN is_multinational boolean NOT NULL DEFAULT false,
  ADD COLUMN is_priority boolean NOT NULL DEFAULT false;
