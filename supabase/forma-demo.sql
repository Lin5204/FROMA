-- FORMA Demo Supabase setup
-- Run this file once in Supabase SQL Editor after creating your project.
-- It creates public demo tables, storage buckets, RLS policies, and seed data.

create extension if not exists pgcrypto;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('hero', 'hero', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('products', 'products', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('collections', 'collections', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('brand', 'brand', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "FORMA public storage read" on storage.objects;
create policy "FORMA public storage read"
on storage.objects for select
using (bucket_id in ('hero', 'products', 'collections', 'brand'));

drop policy if exists "FORMA demo storage insert" on storage.objects;
create policy "FORMA demo storage insert"
on storage.objects for insert
with check (bucket_id in ('hero', 'products', 'collections', 'brand'));

drop policy if exists "FORMA demo storage update" on storage.objects;
create policy "FORMA demo storage update"
on storage.objects for update
using (bucket_id in ('hero', 'products', 'collections', 'brand'))
with check (bucket_id in ('hero', 'products', 'collections', 'brand'));

drop policy if exists "FORMA demo storage delete" on storage.objects;
create policy "FORMA demo storage delete"
on storage.objects for delete
using (bucket_id in ('hero', 'products', 'collections', 'brand'));

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  price numeric(10, 2) not null check (price >= 0),
  gender text not null check (gender in ('Men', 'Women')),
  category text not null check (category in ('Running', 'Training', 'Outdoor', 'Accessories')),
  colors text[] not null default '{}',
  sizes text[] not null default '{}',
  images text[] not null default '{}',
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists products_category_idx on public.products (category);
create index if not exists products_gender_idx on public.products (gender);
create index if not exists products_featured_idx on public.products (featured);

create table if not exists public.site_content (
  id text primary key,
  content jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.newsletters (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  created_at timestamptz not null default now()
);

create index if not exists newsletters_created_at_idx on public.newsletters (created_at desc);

create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists contacts_created_at_idx on public.contacts (created_at desc);

alter table public.products enable row level security;
alter table public.site_content enable row level security;
alter table public.newsletters enable row level security;
alter table public.contacts enable row level security;

-- Demo policies: public anon access is intentionally broad so the V1 admin works without auth.
-- Tighten these before using FORMA as a real production CMS.
drop policy if exists "FORMA demo products access" on public.products;
create policy "FORMA demo products access" on public.products
for all using (true) with check (true);

drop policy if exists "FORMA demo site content access" on public.site_content;
create policy "FORMA demo site content access" on public.site_content
for all using (true) with check (true);

drop policy if exists "FORMA demo newsletters access" on public.newsletters;
create policy "FORMA demo newsletters access" on public.newsletters
for all using (true) with check (true);

drop policy if exists "FORMA demo contacts access" on public.contacts;
create policy "FORMA demo contacts access" on public.contacts
for all using (true) with check (true);

insert into public.site_content (id, content)
values (
  'main',
  '{
    "hero": {
      "title": "Move Beyond Limits",
      "subtitle": "Premium performance wear built for everyday athletes.",
      "buttonText": "Shop Collection",
      "image": "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1800&q=85"
    },
    "brandStory": {
      "title": "Built for Movement.",
      "body": "FORMA is designed for athletes who live between training, travel, and the city. Clean silhouettes, technical comfort, and a quiet confidence that moves with you.",
      "image": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=85"
    },
    "collections": [
      {
        "title": "Running",
        "description": "Light layers for long miles.",
        "image": "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=85"
      },
      {
        "title": "Training",
        "description": "Supportive essentials for the studio and gym.",
        "image": "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1200&q=85"
      },
      {
        "title": "Outdoor",
        "description": "Weather-ready pieces for open-air sessions.",
        "image": "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1200&q=85"
      },
      {
        "title": "Accessories",
        "description": "Clean finishing tools for every routine.",
        "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=85"
      }
    ],
    "lifestyleBanner": {
      "title": "Performance Meets Style.",
      "subtitle": "Train hard. Move lightly. Look composed.",
      "image": "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=1800&q=85"
    }
  }'::jsonb
)
on conflict (id) do update
set content = excluded.content,
    updated_at = now();

insert into public.products
  (slug, title, description, price, gender, category, colors, sizes, images, featured, created_at)
values
  (
    'aero-sculpt-legging',
    'Aero Sculpt Legging',
    'A high-rise training legging with smooth compression, soft recovery, and a studio-to-street profile.',
    118,
    'Women',
    'Training',
    array['Black', 'Graphite', 'Stone'],
    array['XS', 'S', 'M', 'L', 'XL'],
    array[
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1518459031867-a89b944bffe4?auto=format&fit=crop&w=1000&q=85'
    ],
    true,
    '2026-01-03T10:00:00.000Z'
  ),
  (
    'form-training-tank',
    'Form Training Tank',
    'A featherweight training tank with a close neckline, relaxed sweep, and quick-dry finish.',
    58,
    'Women',
    'Training',
    array['White', 'Black', 'Mist'],
    array['XS', 'S', 'M', 'L'],
    array[
      'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?auto=format&fit=crop&w=1000&q=85'
    ],
    true,
    '2026-01-04T10:00:00.000Z'
  ),
  (
    'tempo-run-short',
    'Tempo Run Short',
    'A split running short with an airy shell, secure liner, and barely-there waistband.',
    72,
    'Men',
    'Running',
    array['Black', 'Slate'],
    array['S', 'M', 'L', 'XL'],
    array[
      'https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1000&q=85'
    ],
    true,
    '2026-01-05T10:00:00.000Z'
  ),
  (
    'axis-recovery-hoodie',
    'Axis Recovery Hoodie',
    'A structured cotton-blend hoodie made for warm-ups, travel days, and post-session recovery.',
    128,
    'Men',
    'Outdoor',
    array['Black', 'Heather Grey', 'Bone'],
    array['S', 'M', 'L', 'XL'],
    array[
      'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85'
    ],
    true,
    '2026-01-06T10:00:00.000Z'
  ),
  (
    'core-support-bra',
    'Core Support Bra',
    'Medium support with a clean longline fit, brushed touch, and steady hold through intervals.',
    68,
    'Women',
    'Training',
    array['Black', 'Moss'],
    array['XS', 'S', 'M', 'L'],
    array[
      'https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1000&q=85'
    ],
    true,
    '2026-01-07T10:00:00.000Z'
  ),
  (
    'weather-run-vest',
    'Weather Run Vest',
    'A packable, wind-resistant vest with quiet texture and room for cold-weather layering.',
    148,
    'Men',
    'Running',
    array['Black', 'Clay'],
    array['S', 'M', 'L', 'XL'],
    array[
      'https://images.unsplash.com/photo-1486218119243-13883505764c?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=1000&q=85'
    ],
    true,
    '2026-01-08T10:00:00.000Z'
  ),
  (
    'studio-duffel',
    'Studio Duffel',
    'A clean carryall with separate shoe storage, coated base, and just enough structure.',
    98,
    'Women',
    'Accessories',
    array['Black', 'Bone'],
    array['One Size'],
    array[
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=1000&q=85'
    ],
    true,
    '2026-01-09T10:00:00.000Z'
  ),
  (
    'trail-session-cap',
    'Trail Session Cap',
    'A low-profile running cap with breathable panels and an adjustable matte buckle.',
    42,
    'Men',
    'Accessories',
    array['Black', 'White'],
    array['One Size'],
    array[
      'https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85'
    ],
    true,
    '2026-01-10T10:00:00.000Z'
  )
on conflict (slug) do update
set title = excluded.title,
    description = excluded.description,
    price = excluded.price,
    gender = excluded.gender,
    category = excluded.category,
    colors = excluded.colors,
    sizes = excluded.sizes,
    images = excluded.images,
    featured = excluded.featured;
