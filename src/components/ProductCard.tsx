import Link from 'next/link';import {Product,productUrl,categoryName} from '@/data/products';
export default function ProductCard({p}:{p:Product}){return(
<article className="group flex flex-col">
 <Link href={`/shop/${p.slug}/`} className="focus-ring block overflow-hidden bg-sand" aria-label={p.name}>
 {p.image?<img src={p.image} alt={p.alt} loading="lazy" className="aspect-[4/5] w-full object-cover"/>
 :<div className="flex aspect-[4/5] w-full items-end p-6"><span className="font-serif text-3xl leading-tight">{p.name}</span></div>}
 </Link>
 <p className="mt-4 text-xs text-wine">{categoryName(p.category)}</p>
 <h3 className="mt-1 font-serif text-xl leading-snug"><Link className="focus-ring hover:underline hover:underline-offset-4" href={`/shop/${p.slug}/`}>{p.name}</Link></h3>
 <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{p.blurb}</p>
 <p className="mt-auto pt-3 text-xs tabular-nums text-muted">{p.priceNote??'Check current price'}</p>
 <a href={productUrl(p)} target="_blank" rel="nofollow sponsored noopener" className="focus-ring mt-3 inline-flex h-10 items-center justify-center border border-ink text-sm font-medium transition-colors duration-150 hover:bg-ink hover:text-paper">Buy now</a>
</article>)}
