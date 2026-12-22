import Link from 'next/link';import ProductCard from '@/components/ProductCard';import {SectionTitle} from '@/components/Chrome';
import {categories,products} from '@/data/products';
export default function Home(){
 const featured=products.filter(p=>p.featured);const look=products.filter(p=>p.look);const nye=products.filter(p=>p.nye);
 return(<>
 <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 md:grid-cols-2 md:pt-20">
  <div>
   <p className="text-xs font-semibold uppercase tracking-[.24em] text-golddeep">Chic style · Beauty · Cozy home</p>
   <h1 className="mt-4 font-serif text-5xl leading-[1.05] md:text-6xl">Finds worth<br/><span className="italic text-golddeep">saving,</span> looks<br/>worth shopping.</h1>
   <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">Style Muse curates outfits, beauty gifts and warm home details — the pieces behind the Pins, gathered in one place so you can shop the whole look.</p>
   <div className="mt-7 flex flex-wrap gap-3">
    <a href="#shop" className="focus-ring rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream hover:bg-golddeep">Shop featured finds</a>
    <Link href="/guides/" className="focus-ring rounded-full border border-gold px-6 py-3 text-sm font-medium text-golddeep">Read the guides</Link>
   </div>
   <p className="mt-6 text-xs text-muted">Affiliate link — I may earn a commission from qualifying purchases.</p>
  </div>
  <figure className="overflow-hidden rounded-[2rem] border border-line">
   <img src="/images/table-runner.webp" alt="Ivory cheesecloth runner on a Christmas dinner table with burgundy bows, candles and pine greenery" className="aspect-[4/5] w-full object-cover md:aspect-auto md:h-[560px]"/>
   <figcaption className="bg-white/70 px-5 py-3 text-sm text-muted">The Christmas table our readers saved most — <Link className="focus-ring font-medium text-golddeep underline" href="#shop-the-look">shop the look below</Link>.</figcaption>
  </figure>
 </section>

 <section id="categories" className="border-y border-line bg-sand/50"><div className="mx-auto max-w-6xl px-5 py-14">
  <SectionTitle eyebrow="Browse" title="Seven little worlds">The same seven collections as our boards — start with the mood you are shopping for.</SectionTitle>
  <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
   {categories.map((c,i)=>(<li key={c.slug}><Link href={`/category/${c.slug}/`} className="focus-ring group block h-full rounded-2xl border border-line bg-cream p-6 transition hover:border-gold">
    <span className="font-serif text-sm italic text-golddeep">0{i+1}</span>
    <h3 className="mt-2 font-serif text-2xl group-hover:underline">{c.name}</h3>
    <p className="mt-2 text-sm leading-relaxed text-muted">{c.blurb}</p>
    <span className="mt-4 inline-block text-sm font-medium text-golddeep">Browse finds →</span></Link></li>))}
   <li><Link href="/guides/" className="focus-ring group block h-full rounded-2xl bg-ink p-6 text-cream">
    <span className="font-serif text-sm italic text-beige">Guides</span>
    <h3 className="mt-2 font-serif text-2xl group-hover:underline">Not sure where to start?</h3>
    <p className="mt-2 text-sm leading-relaxed text-beige">New Year party essentials and gifts for her, edited down to what matters.</p>
    <span className="mt-4 inline-block text-sm font-medium">Read guides →</span></Link></li>
  </ul></div></section>

 <section id="shop" className="mx-auto max-w-6xl px-5 py-16">
  <SectionTitle eyebrow="Featured" title="This season’s edit">A short list, on purpose. Every piece here earned its place.</SectionTitle>
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{featured.map(p=><ProductCard key={p.slug} p={p}/>)}</div>
 </section>

 <section id="shop-the-look" className="border-y border-line bg-white/50"><div className="mx-auto max-w-6xl px-5 py-16">
  <SectionTitle eyebrow="Shop the look" title="The Christmas table, piece by piece">People save the whole table, not one product. Here is everything in the photo — runner, chargers, napkins, garland and candlelight — so you can rebuild it at home.</SectionTitle>
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{look.map(p=><ProductCard key={p.slug} p={p}/>)}</div>
 </div></section>

 <section className="mx-auto max-w-6xl px-5 py-16">
  <SectionTitle eyebrow="Guide" title="New Year’s Eve, sorted">A sequin dress, a fragrance worth gifting and enough gold-rim glasses for the toast.</SectionTitle>
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{nye.map(p=><ProductCard key={p.slug} p={p}/>)}</div>
  <p className="mt-8"><Link href="/guides/new-years-eve-party-essentials/" className="focus-ring font-medium text-golddeep underline">Read the full New Year’s Eve guide →</Link></p>
 </section>
 </>)}
