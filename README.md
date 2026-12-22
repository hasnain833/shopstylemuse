# Style Muse — shopstylemuse.me

Static Next.js site (TypeScript + Tailwind, `output: 'export'`) for Cloudflare Pages free tier.
No server features, no database — every page is pre-built HTML.

## Local development
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export into ./out
```

## Deploy on Cloudflare Pages
1. Create a GitHub repo named `shopstylemuse` and push this folder to it.
2. In Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**, pick the repo.
3. Build settings:
   - Framework preset: **Next.js (Static HTML Export)** (or None)
   - Build command: `npm run build`
   - Build output directory: `out`
   - Root directory: `/` (leave default)
4. Deploy. Cloudflare gives a `*.pages.dev` URL first — check the site there.
5. Custom domain: project → **Custom domains → Set up a custom domain** → `shopstylemuse.me`
   (and `www.shopstylemuse.me`). Cloudflare shows the DNS records to add.
   - Easiest: add the domain to Cloudflare (free plan) and point Namecheap nameservers to Cloudflare.
   - Or keep DNS at Namecheap and add the CNAME record Cloudflare shows you.
   SSL is automatic once DNS resolves.

## Adding products
Edit `src/data/products.ts` — copy an existing entry, change slug/name/ASIN/category.
Images go in `public/images/` (WebP, ~900px wide). If a product has no image, a typographic tile is shown automatically.

## Affiliate links (TODO)
Product links currently point to plain `https://www.amazon.com/dp/ASIN` URLs.
To earn commission, paste your affiliate link into the `affiliateUrl` field of each
product in `src/data/products.ts`. Nothing else needs to change.

## Prices
`priceNote` is only set where a dated price was recorded during research
(e.g. "$55.99 when checked 21 Dec 2026"). Everything else shows "Check current price".
Update or remove stale price notes when you re-check listings.
