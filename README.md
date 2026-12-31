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

## Adding products and guides (admin panel)
Open https://shopstylemuse.me/admin/ (Sveltia CMS, config in `public/admin/config.yml`).

First time only: click **Sign In Using Access Token**, follow its link to GitHub, create a
fine-grained token for the `shopstylemuse` repo with **Contents: Read and write**, paste it.

Then: Products → New Product, fill the form, upload a photo, **Save**. Each save is a commit to
`main`; Cloudflare Pages rebuilds the site in 1–2 minutes. Photos are converted to WebP in the
browser and stored in `public/images/`. Without a photo, a typographic tile is shown.

Content lives in `content/products/*.json` and `content/guides/*.json`.
Collections (categories) are still in `src/data/products.ts`; adding one means updating that
list and the `category` options in `public/admin/config.yml`.

## Affiliate links
Every product links straight to `https://www.amazon.com/dp/ASIN?tag=stylemuse0b-20`.
The link is built from the product's ASIN; the tag is `AMAZON_TAG` in `src/data/products.ts`.
Do not use short links: Pinterest may block sites for redirect chains.

## Prices
`priceNote` is only set where a dated price was recorded during research
(e.g. "$55.99 when checked 21 Dec 2026"). Everything else shows "Check current price".
Update or remove stale price notes when you re-check listings.
