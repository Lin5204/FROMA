# FORMA Supabase Setup

This project can run in two modes:

- No Supabase env vars: local mock data plus browser `localStorage`.
- Supabase env vars configured: reads and writes `products`, `site_content`, `newsletters`, and `contacts` in Supabase.

## 1. Import Database And Storage Setup

Open Supabase SQL Editor and run:

```text
supabase/forma-demo.sql
```

The SQL creates:

- Storage buckets: `hero`, `products`, `collections`, `brand`
- Tables: `products`, `site_content`, `newsletters`, `contacts`
- Demo RLS policies
- Initial FORMA seed content and products

The demo policies are intentionally public so the current `/admin` page works without a real auth system. Tighten them before using this as a production CMS.

## 2. Upload Your Own Images

Upload images into the matching Storage buckets:

- `hero`: homepage hero images
- `brand`: brand story / about images
- `collections`: collection tiles
- `products`: product photos

After uploading, copy the public URL from Supabase Storage and paste it into the matching row:

- `site_content.content.hero.image`
- `site_content.content.brandStory.image`
- `site_content.content.collections[].image`
- `site_content.content.lifestyleBanner.image`
- `products.images`

The database stores image URLs. Supabase Storage stores the actual image files.

## 3. Configure Vercel

In Vercel Project Settings, add:

```text
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
```

Redeploy after saving the variables.
