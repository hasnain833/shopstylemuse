import {readJsonDir,products,type Product} from './products';
export type Guide={slug:string;title:string;dek:string;intro:string[];productSlugs:string[];closing:string;sections?:{heading:string;body:string}[];draft?:boolean;order?:number};
export const guides=readJsonDir<Guide>('content/guides')
 // Drafts show in `npm run dev` only, never in the published build
 .filter(g=>!g.draft||process.env.NODE_ENV==='development');
export const guideProducts=(g:Guide)=>g.productSlugs.map(s=>products.find(p=>p.slug===s)).filter((p):p is Product=>!!p);
// Cover = first product in the guide that has a photo
export const guideCover=(g:Guide)=>guideProducts(g).find(p=>p.image);
