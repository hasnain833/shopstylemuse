import {notFound} from 'next/navigation';import ProductCard from '@/components/ProductCard';import {SectionTitle} from '@/components/Chrome';
import {categories,byCategory} from '@/data/products';
export function generateStaticParams(){return categories.map(c=>({slug:c.slug}))}
export function generateMetadata({params}:{params:{slug:string}}){const c=categories.find(x=>x.slug===params.slug);return{title:c?.name??'Category',description:c?.blurb}}
export default function CategoryPage({params}:{params:{slug:string}}){
 const c=categories.find(x=>x.slug===params.slug);if(!c)notFound();const items=byCategory(c.slug);
 return(<section className="mx-auto max-w-6xl px-5 py-14">
 <SectionTitle eyebrow="Category" title={c.name}>{c.blurb}</SectionTitle>
 {items.length?<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map(p=><ProductCard key={p.slug} p={p}/>)}</div>
 :<p className="text-muted">New finds are on their way to this collection.</p>}
 <p className="mt-10 text-xs text-muted">Affiliate link — I may earn a commission from qualifying purchases.</p>
 </section>)}
