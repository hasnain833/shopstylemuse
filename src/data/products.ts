import fs from 'node:fs';import path from 'node:path';
export type Category={slug:string;name:string;blurb:string};
export const categories:Category[]=[
 {slug:'chic-outfit-inspo',name:'Chic Outfit Inspo',blurb:'Polished everyday outfits, occasion dresses and the pieces that pull a look together.'},
 {slug:'little-luxuries',name:'Little Luxuries',blurb:'Jewellery, bags and small indulgences that make an ordinary day feel considered.'},
 {slug:'christmas-holiday',name:'Christmas & Holiday Aesthetic',blurb:'Table settings, garlands and warm holiday details for a home that hosts well.'},
 {slug:'beauty-glow-up',name:'Beauty & Glow Up',blurb:'Fragrance and beauty sets worth gifting — or keeping for yourself.'},
 {slug:'dreamy-home',name:'Dreamy Home Aesthetic',blurb:'Soft light, layered textiles and calm corners for slower evenings.'},
 {slug:'soft-life-self-care',name:'Soft Life & Self-Care',blurb:'Sleep, rest and small rituals that make home feel like a reset.'},
 {slug:'kitchen-home-finds',name:'Kitchen & Home Finds',blurb:'Coffee corners, hosting pieces and practical finds with a pretty finish.'},
];
export type Product={slug:string;name:string;asin:string;category:string;image?:string;alt:string;blurb:string;why:string;details?:string;priceNote?:string;featured?:boolean;look?:boolean;nye?:boolean;gift?:boolean;order?:number;
 // TODO(Hasnain): paste your affiliate link here when ready. Until then the plain product URL below is used.
 affiliateUrl?:string};
// Products live in content/products/*.json, edited through the /admin CMS.
// Empty strings from the CMS are dropped so optional fields stay undefined.
export function readJsonDir<T extends {order?:number}>(dir:string):T[]{
 const full=path.join(process.cwd(),dir);
 return fs.readdirSync(full).filter(f=>f.endsWith('.json'))
  .map(f=>JSON.parse(fs.readFileSync(path.join(full,f),'utf8'),(_k,v)=>v===''||v===null?undefined:v) as T)
  .sort((a,b)=>(a.order??999)-(b.order??999));
}
export const products=readJsonDir<Product>('content/products');
export const productUrl=(p:Product)=>p.affiliateUrl??`https://www.amazon.com/dp/${p.asin}`;
// Split CMS text into paragraphs on blank lines
export const paragraphs=(t:string)=>t.split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean);
// Only product pages with a real write-up go to Google; thin ones hurt AdSense review
export const isIndexable=(p:Product)=>(p.details??'').split(/\s+/).filter(Boolean).length>=150;
export const byCategory=(slug:string)=>products.filter(p=>p.category===slug);
export const categoryName=(slug:string)=>categories.find(c=>c.slug===slug)?.name??slug;
