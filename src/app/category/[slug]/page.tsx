import {notFound} from 'next/navigation';import ProductCard from '@/components/ProductCard';import {SectionTitle} from '@/components/Chrome';
import {categories,byCategory} from '@/data/products';
export function generateStaticParams(){return categories.map(c=>({slug:c.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const c=categories.find(x=>x.slug===slug);return{title:c?.name??'Category',description:c?.blurb}}
export default async function CategoryPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;
 const c=categories.find(x=>x.slug===slug);if(!c)notFound();const items=byCategory(c.slug);
 return(<section className="mx-auto max-w-6xl px-5 py-14">
 <SectionTitle as="h1" eyebrow={`Collection · ${items.length} finds`} title={c.name}>{c.blurb}</SectionTitle>
 {items.length?<div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">{items.map(p=><ProductCard key={p.slug} p={p}/>)}</div>
 :<p className="text-muted">New finds are on their way to this collection.</p>}
 <p className="mt-12 text-xs text-muted">Affiliate link — I may earn a commission from qualifying purchases.</p>
 </section>)}
