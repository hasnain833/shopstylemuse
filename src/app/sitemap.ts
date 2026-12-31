import type {MetadataRoute} from 'next';import {categories,products,isIndexable} from '@/data/products';import {guides} from '@/data/guides';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{const base='https://shopstylemuse.me';
const urls=['/','/guides/','/about/','/contact/','/terms/','/privacy/','/disclosure/',
...categories.map(c=>`/category/${c.slug}/`),...products.filter(isIndexable).map(p=>`/shop/${p.slug}/`),...guides.map(g=>`/guides/${g.slug}/`)];
return urls.map(u=>({url:base+u,changeFrequency:'weekly' as const,priority:u==='/'?1:0.7}))}
