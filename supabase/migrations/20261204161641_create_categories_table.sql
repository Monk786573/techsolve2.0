/*
# Create categories table and seed the eight tech categories

1. New Tables
- `categories`
  - `id` (serial, primary key)
  - `slug` (text, unique, not null) — stable identifier used by the app
  - `name` (text, not null) — display name, e.g. "Programming"
  - `description` (text, not null) — short card description
  - `icon` (text, not null) — short label shown in the card badge
  - `sort_order` (integer, not null, default 0) — display ordering
  - `created_at` (timestamptz, default now)

2. Security
- Enable RLS on `categories`.
- Grant SELECT to `anon` and `authenticated` — this is public catalog data for a no-sign-in site.
- Add a SELECT policy allowing everyone to read categories (intentionally public).
- No INSERT/UPDATE/DELETE grants: the catalog is managed as schema/migration data, not by site visitors.

3. Data
- Seed the eight categories shown on the landing page (Programming, AI/ML, Hardware, Networking, Cybersecurity, Android, Web Development, Operating Systems).
*/

CREATE TABLE IF NOT EXISTS categories (
  id serial PRIMARY KEY,
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON categories TO anon, authenticated;

DROP POLICY IF EXISTS "Public can read categories" ON categories;

CREATE POLICY "Public can read categories"
ON categories FOR SELECT
TO anon, authenticated
USING (true);

INSERT INTO categories (slug, name, description, icon, sort_order) VALUES
  ('programming', 'Programming', 'Language quirks, build errors and logic that won''t cooperate.', '</>', 1),
  ('ai-ml', 'AI/ML', 'Training runs, inference bugs and data pipelines.', 'AI', 2),
  ('hardware', 'Hardware', 'Boards, sensors, power rails and silicon mysteries.', 'HW', 3),
  ('networking', 'Networking', 'Routing, DNS, VPNs and packets that vanish.', 'NET', 4),
  ('cybersecurity', 'Cybersecurity', 'Hardening, incident response and safe defaults.', 'SEC', 5),
  ('android', 'Android', 'SDK issues, device quirks and Gradle pain.', 'AND', 6),
  ('web-development', 'Web Development', 'Frontend, backend, hosting and everything between.', 'WEB', 7),
  ('operating-systems', 'Operating Systems', 'Kernels, drivers, shells and updates gone sideways.', 'OS', 8)
ON CONFLICT (slug) DO NOTHING;
