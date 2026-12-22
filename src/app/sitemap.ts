import type {MetadataRoute} from 'next';import {categories,products} from '@/data/products';import {guides} from '@/data/guides';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{const base='https://shopstylemuse.me';
const urls=['/','/guides/','/about/','/privacy/','/disclosure/',
...categories.map(c=>`/category/${c.slug}/`),...products.map(p=>`/shop/${p.slug}/`),...guides.map(g=>`/guides/${g.slug}/`)];
return urls.map(u=>({url:base+u,changeFrequency:'weekly' as const,priority:u==='/'?1:0.7}))}
