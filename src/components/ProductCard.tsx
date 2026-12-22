import Link from 'next/link';import {Product,productUrl,categoryName} from '@/data/products';
export default function ProductCard({p}:{p:Product}){return(
<article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white/70 shadow-[0_1px_0_rgba(46,42,36,.04)]">
 <Link href={`/shop/${p.slug}/`} className="focus-ring block" aria-label={p.name}>
 {p.image?<img src={p.image} alt={p.alt} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-[1.03]"/>
 :<div className="flex aspect-[4/5] w-full items-center justify-center bg-sand px-8 text-center"><span className="font-serif text-3xl italic text-golddeep">{p.name}</span></div>}
 </Link>
 <div className="flex flex-1 flex-col gap-2 p-5">
  <p className="text-[11px] font-semibold uppercase tracking-[.18em] text-golddeep">{categoryName(p.category)}</p>
  <h3 className="font-serif text-xl leading-snug"><Link className="focus-ring hover:underline" href={`/shop/${p.slug}/`}>{p.name}</Link></h3>
  <p className="text-sm leading-relaxed text-muted">{p.blurb}</p>
  <p className="mt-auto pt-2 text-sm font-medium">{p.priceNote??'Check current price'}</p>
  <a href={productUrl(p)} target="_blank" rel="nofollow sponsored noopener" className="focus-ring mt-1 inline-flex items-center justify-center rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream transition hover:bg-golddeep">Shop it via the link</a>
 </div>
</article>)}
