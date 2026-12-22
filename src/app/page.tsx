import Link from 'next/link';import ProductCard from '@/components/ProductCard';import {SectionTitle} from '@/components/Chrome';
import {categories,products} from '@/data/products';
export default function Home(){
 const featured=products.filter(p=>p.featured);const look=products.filter(p=>p.look);const nye=products.filter(p=>p.nye);
 return(<>
 <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-12 md:grid-cols-[5fr_6fr] md:pt-16">
  <div>
   <p className="text-sm text-golddeep">Chic style · Beauty · Cozy home</p>
   <h1 className="mt-4 max-w-[12ch] font-serif text-[44px] leading-[1.04] tracking-[-0.02em] md:text-[64px] md:tracking-[-0.03em]">Finds worth saving, looks worth shopping</h1>
   <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">Style Muse curates outfits, beauty gifts and warm home details — the pieces behind the Pins, gathered in one place so you can shop the whole look.</p>
   <div className="mt-8 flex flex-wrap gap-3">
    <a href="#shop" className="focus-ring inline-flex h-12 items-center rounded-lg bg-ink px-6 text-sm font-medium text-cream transition-colors duration-150 hover:bg-golddeep">Shop featured finds</a>
    <Link href="/guides/" className="focus-ring inline-flex h-12 items-center rounded-lg border border-line bg-[#FDFBF7] px-6 text-sm font-medium transition-colors duration-150 hover:border-gold">Read the guides</Link>
   </div>
   <p className="mt-8 text-xs text-muted">Affiliate link — I may earn a commission from qualifying purchases.</p>
  </div>
  <figure>
   <img src="/images/table-runner.webp" alt="Ivory cheesecloth runner on a Christmas dinner table with burgundy bows, candles and pine greenery" className="aspect-[4/5] w-full rounded-2xl object-cover md:aspect-auto md:h-[600px]"/>
   <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-sm text-muted"><span>The Christmas table our readers saved most</span><Link className="focus-ring text-golddeep underline underline-offset-4" href="#shop-the-look">Shop the look</Link></figcaption>
  </figure>
 </section>

 <section id="categories" className="border-y border-line bg-sand/50"><div className="mx-auto max-w-6xl px-5 py-20">
  <SectionTitle eyebrow="Browse" title="Seven little worlds">The same seven collections as our boards — start with the mood you are shopping for.</SectionTitle>
  <ul className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
   {categories.map((c,i)=>(<li key={c.slug} className="border-b border-r border-line"><Link href={`/category/${c.slug}/`} className="focus-ring group flex h-full flex-col bg-cream p-6 transition-colors duration-150 hover:bg-[#FDFBF7]">
    <span className="text-xs tabular-nums text-muted">{String(i+1).padStart(2,'0')}</span>
    <h3 className="mt-6 font-serif text-2xl leading-tight group-hover:text-golddeep">{c.name}</h3>
    <p className="mt-2 text-sm leading-relaxed text-muted">{c.blurb}</p></Link></li>))}
   <li className="border-b border-r border-line"><Link href="/guides/" className="focus-ring group flex h-full flex-col bg-ink p-6 text-cream">
    <span className="text-xs text-beige">Guides</span>
    <h3 className="mt-6 font-serif text-2xl leading-tight group-hover:underline group-hover:underline-offset-4">Not sure where to start?</h3>
    <p className="mt-2 text-sm leading-relaxed text-beige">New Year party essentials and gifts for her, edited down to what matters.</p></Link></li>
  </ul></div></section>

 <section id="shop" className="mx-auto max-w-6xl px-5 py-20">
  <SectionTitle eyebrow="Featured" title="This season’s edit">A short list, on purpose. Every piece here earned its place.</SectionTitle>
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{featured.map(p=><ProductCard key={p.slug} p={p}/>)}</div>
 </section>

 <section id="shop-the-look" className="border-y border-line bg-sand/30"><div className="mx-auto max-w-6xl px-5 py-20">
  <SectionTitle eyebrow="Shop the look" title="The Christmas table, piece by piece">People save the whole table, not one product. Here is everything in the photo — runner, chargers, napkins, garland and candlelight — so you can rebuild it at home.</SectionTitle>
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{look.map(p=><ProductCard key={p.slug} p={p}/>)}</div>
 </div></section>

 <section className="mx-auto max-w-6xl px-5 py-20">
  <SectionTitle eyebrow="Guide" title="New Year’s Eve, sorted">A sequin dress, a fragrance worth gifting and enough gold-rim glasses for the toast.</SectionTitle>
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{nye.map(p=><ProductCard key={p.slug} p={p}/>)}</div>
  <p className="mt-10"><Link href="/guides/new-years-eve-party-essentials/" className="focus-ring font-medium text-golddeep underline underline-offset-4">Read the full New Year’s Eve guide</Link></p>
 </section>
 </>)}
