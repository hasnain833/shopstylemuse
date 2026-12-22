import Link from 'next/link';import {notFound} from 'next/navigation';import ProductCard from '@/components/ProductCard';
import {products,productUrl,categoryName,byCategory} from '@/data/products';
export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=products.find(x=>x.slug===slug);return{title:p?.name,description:p?.blurb}}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;
 const p=products.find(x=>x.slug===slug);if(!p)notFound();
 const related=byCategory(p.category).filter(x=>x.slug!==p.slug).slice(0,3);
 return(<article className="mx-auto max-w-6xl px-5 py-12">
 <nav aria-label="Breadcrumb" className="text-sm text-muted"><Link className="focus-ring hover:underline" href="/">Home</Link> / <Link className="focus-ring hover:underline" href={`/category/${p.category}/`}>{categoryName(p.category)}</Link> / <span aria-current="page">{p.name}</span></nav>
 <div className="mt-8 grid gap-10 md:grid-cols-2">
  {p.image?<img src={p.image} alt={p.alt} className="aspect-[4/5] w-full rounded-2xl border border-line object-cover"/>
  :<div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-sand md:aspect-[4/5] px-10 text-center"><span className="font-serif text-4xl leading-tight">{p.name}</span></div>}
  <div>
   <p className="text-sm text-golddeep">{categoryName(p.category)}</p>
   <h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">{p.name}</h1>
   <p className="mt-5 text-lg leading-relaxed text-muted">{p.blurb}</p>
   <h2 className="mt-8 font-serif text-2xl">Why we picked it</h2>
   <p className="mt-2 leading-relaxed text-muted">{p.why}</p>
   <p className="mt-8 text-lg font-medium tabular-nums">{p.priceNote??'Check current price'}</p>
   <p className="mt-1 text-sm text-muted">Prices and availability change — the listing has the final word.</p>
   <a href={productUrl(p)} target="_blank" rel="nofollow sponsored noopener" className="focus-ring mt-6 inline-flex h-12 items-center rounded-lg bg-ink px-8 font-medium text-cream transition-colors duration-150 hover:bg-golddeep">Buy now</a>
   <p className="mt-4 text-xs text-muted">Affiliate link — I may earn a commission from qualifying purchases.</p>
  </div>
 </div>
 {related.length>0&&<section className="mt-20"><h2 className="mb-8 font-serif text-3xl">You may also like</h2>
 <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map(r=><ProductCard key={r.slug} p={r}/>)}</div></section>}
 </article>)}
