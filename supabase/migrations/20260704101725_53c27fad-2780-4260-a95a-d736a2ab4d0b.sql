CREATE TABLE public.property_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id text NOT NULL,
  property_title text NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.property_inquiries TO anon, authenticated;
GRANT ALL ON public.property_inquiries TO service_role;

ALTER TABLE public.property_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit an inquiry"
  ON public.property_inquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(name) BETWEEN 2 AND 120
    AND length(email) BETWEEN 5 AND 200
    AND length(phone) BETWEEN 6 AND 40
    AND length(message) BETWEEN 5 AND 2000
    AND length(property_id) BETWEEN 1 AND 80
    AND length(property_title) BETWEEN 1 AND 200
  );