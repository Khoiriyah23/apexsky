CREATE TABLE public.blog_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_slug text NOT NULL,
  post_title text NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.blog_comments TO anon;
GRANT SELECT, INSERT ON public.blog_comments TO authenticated;
GRANT ALL ON public.blog_comments TO service_role;

ALTER TABLE public.blog_comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read comments"
  ON public.blog_comments FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can post a comment"
  ON public.blog_comments FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(name) BETWEEN 2 AND 120
    AND length(email) BETWEEN 5 AND 200
    AND length(message) BETWEEN 3 AND 2000
    AND length(post_slug) BETWEEN 1 AND 160
    AND length(post_title) BETWEEN 1 AND 240
  );