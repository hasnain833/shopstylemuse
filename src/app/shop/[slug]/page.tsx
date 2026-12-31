import Link from 'next/link';import {notFound} from 'next/navigation';import ProductCard from '@/components/ProductCard';import {SectionTitle} from '@/components/Chrome';
import {products,productUrl,categoryName,byCategory,isIndexable,paragraphs} from '@/data/products';
export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=products.find(x=>x.slug===slug);return{title:p?.name,description:p?.blurb,robots:{index:!!p&&isIndexable(p),follow:true}}}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;
 const p=products.find(x=>x.slug===slug);if(!p)notFound();
 const related=byCategory(p.category).filter(x=>x.slug!==p.slug).slice(0,4);
 return(<article className="mx-auto max-w-6xl px-5 py-10">
 <nav aria-label="Breadcrumb" className="text-xs text-muted"><Link className="focus-ring hover:text-ink" href="/">Home</Link> / <Link className="focus-ring hover:text-ink" href={`/category/${p.category}/`}>{categoryName(p.category)}</Link> / <span aria-current="page">{p.name}</span></nav>
 <div className="mt-6 grid gap-10 md:grid-cols-[7fr_5fr] md:gap-14">
  {p.image?<img src={p.image} alt={p.alt} className="aspect-[4/5] w-full object-cover"/>
  :<div className="flex aspect-[4/3] w-full items-end bg-sand p-10 md:aspect-[4/5]"><span className="font-serif text-5xl leading-tight">{p.name}</span></div>}
  <div className="md:pt-4">
   <p className="text-sm text-wine">{categoryName(p.category)}</p>
   <h1 className="mt-3 font-serif text-[38px] leading-[1.08] md:text-[52px]">{p.name}</h1>
   <p className="mt-5 text-lg leading-relaxed text-muted">{p.blurb}</p>
   <blockquote className="mt-8 border-l-2 border-wine pl-5"><p className="text-xs text-wine">Why we picked it</p><p className="mt-2 font-serif text-2xl leading-snug">{p.why}</p></blockquote>
   <div className="mt-10 border-t border-ink pt-6">
    <p className="text-lg tabular-nums">{p.priceNote??'Check current price'}</p>
    <p className="mt-1 text-sm text-muted">Prices and availability change — the listing has the final word.</p>
    <a href={productUrl(p)} target="_blank" rel="nofollow sponsored noopener" className="focus-ring mt-6 flex h-12 items-center justify-center bg-ink px-10 font-medium text-paper transition-colors duration-150 hover:bg-wine">Buy now</a>
    <p className="mt-4 text-xs text-muted">Affiliate link — I may earn a commission from qualifying purchases.</p>
   </div>
  </div>
 </div>
 {p.details&&<section className="mt-16 max-w-2xl"><h2 className="font-serif text-[32px] leading-[1.1]">Before you buy</h2>{paragraphs(p.details).map((t,i)=><p key={i} className="mt-5 text-[17px] leading-[1.85]">{t}</p>)}</section>}
 {related.length>0&&<section className="mt-24"><SectionTitle eyebrow={categoryName(p.category)} title="You may also like" more={['See the collection',`/category/${p.category}/`]}/>
 <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">{related.map(r=><ProductCard key={r.slug} p={r}/>)}</div></section>}
 </article>)}
