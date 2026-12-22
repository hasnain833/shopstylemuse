import {notFound} from 'next/navigation';import ProductCard from '@/components/ProductCard';
import {guides} from '@/data/guides';import {products} from '@/data/products';
export function generateStaticParams(){return guides.map(g=>({slug:g.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const g=guides.find(x=>x.slug===slug);return{title:g?.title,description:g?.dek}}
export default async function GuidePage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;
 const g=guides.find(x=>x.slug===slug);if(!g)notFound();
 const items=g.productSlugs.map(s=>products.find(p=>p.slug===s)).filter(Boolean) as typeof products;
 return(<article className="mx-auto max-w-6xl px-5 py-14">
 <div className="mx-auto max-w-3xl">
  <p className="text-sm text-golddeep">Guide</p>
  <h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">{g.title}</h1>
  <p className="mt-4 text-lg leading-relaxed text-muted">{g.dek}</p>
  {g.intro.map((para,i)=><p key={i} className="mt-5 leading-[1.85] text-ink/90">{para}</p>)}
  <p className="mt-6 text-xs text-muted">Affiliate link — I may earn a commission from qualifying purchases.</p>
 </div>
 <section aria-label="Products in this guide" className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
  {items.map(p=><ProductCard key={p.slug} p={p}/>)}
 </section>
 <p className="mx-auto mt-12 max-w-3xl leading-[1.85] text-ink/90">{g.closing}</p>
 </article>)}
