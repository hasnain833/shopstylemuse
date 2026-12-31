import Link from 'next/link';import ProductCard from '@/components/ProductCard';import {SectionTitle} from '@/components/Chrome';
import {categories,products,byCategory} from '@/data/products';import {guides,guideCover} from '@/data/guides';
const no=(n:number)=>`No. ${String(n).padStart(2,'0')}`;
export default function Home(){
 const featured=products.filter(p=>p.featured);const look=products.filter(p=>p.look);
 const [lead,...rest]=guides;const leadCover=lead&&guideCover(lead);
 return(<>
 <section className="relative">
  <img src="/images/table-runner.webp" alt="Ivory cheesecloth runner on a Christmas dinner table with burgundy bows, candles and pine greenery" className="h-[56vh] min-h-[360px] w-full object-cover md:h-[78vh] md:max-h-[760px]"/>
  <div className="relative mx-5 -mt-16 max-w-md border border-white/50 bg-paper/75 p-7 shadow-[0_8px_32px_rgba(21,20,18,0.18)] backdrop-blur-xl backdrop-saturate-150 md:absolute md:bottom-12 md:left-12 md:m-0 md:p-9">
   <p className="text-sm text-wine">The Christmas issue</p>
   <h1 className="mt-3 font-serif text-[34px] leading-[1.06] md:text-[44px]">The table our readers saved most, piece by piece</h1>
   <p className="mt-4 leading-relaxed text-muted">Runner, chargers, napkins, garland and candlelight: everything in the photo, so you can set it at home.</p>
   <a href="#shop-the-look" className="focus-ring mt-6 inline-flex h-12 items-center bg-ink px-6 text-sm font-medium text-paper transition-colors duration-150 hover:bg-wine">Shop the table</a>
  </div>
 </section>

 {lead&&<section className="mx-auto max-w-6xl px-5 pt-20">
  <SectionTitle eyebrow="Guides" title="Stories worth saving" more={['All guides','/guides/']}/>
  <div className="grid gap-12 md:grid-cols-[2fr_1fr]">
   <Link href={`/guides/${lead.slug}/`} className="focus-ring group block">
    {leadCover&&<img src={leadCover.image} alt={leadCover.alt} className="aspect-[4/3] w-full object-cover"/>}
    <p className="mt-5 text-sm text-wine">{no(1)}</p>
    <h3 className="mt-2 font-serif text-[30px] leading-[1.12] group-hover:underline group-hover:underline-offset-4 md:text-[38px]">{lead.title}</h3>
    <p className="mt-3 max-w-xl leading-relaxed text-muted">{lead.dek}</p>
   </Link>
   <ol className="flex flex-col">
    {rest.slice(0,4).map((g,i)=>{const c=guideCover(g);return(<li key={g.slug} className="border-b border-line py-6 first:pt-0">
     <Link href={`/guides/${g.slug}/`} className="focus-ring group grid grid-cols-[104px_1fr] gap-5">
      {c?<img src={c.image} alt={c.alt} className="aspect-[4/5] w-full object-cover"/>:<span className="aspect-[4/5] bg-sand"/>}
      <span><span className="text-sm text-wine">{no(i+2)}</span>
      <span className="mt-1 block font-serif text-[22px] leading-snug group-hover:underline group-hover:underline-offset-4">{g.title}</span>
      <span className="mt-2 line-clamp-2 block text-sm leading-relaxed text-muted">{g.dek}</span></span>
     </Link></li>)})}
    <li className="pt-6"><Link href="/guides/" className="focus-ring text-sm font-medium underline underline-offset-4 hover:text-wine">Read every guide</Link></li>
   </ol>
  </div>
 </section>}

 <section id="shop-the-look" className="mx-auto max-w-6xl px-5 pt-20">
  <SectionTitle eyebrow="Shop the story" title="The Christmas table, piece by piece">People save the whole table, not one product. Here is everything in the photo — runner, chargers, napkins, garland and candlelight — so you can rebuild it at home.</SectionTitle>
  <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">{look.map(p=><ProductCard key={p.slug} p={p}/>)}</div>
 </section>

 <section id="shop" className="mx-auto max-w-6xl px-5 pt-20">
  <SectionTitle eyebrow="Featured" title="This season’s edit">A short list, on purpose. Every piece here earned its place.</SectionTitle>
  <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">{featured.map(p=><ProductCard key={p.slug} p={p}/>)}</div>
 </section>

 <section id="categories" className="mx-auto max-w-6xl px-5 pt-20">
  <SectionTitle eyebrow="Contents" title="Seven collections">The same seven collections as our boards — start with the mood you are shopping for.</SectionTitle>
  <ol className="border-t border-line">
   {categories.map((c,i)=>(<li key={c.slug} className="border-b border-line"><Link href={`/category/${c.slug}/`} className="focus-ring group grid grid-cols-[64px_1fr] items-baseline gap-4 py-5 md:grid-cols-[80px_1fr_1.3fr_auto] md:gap-8">
    <span className="text-sm text-wine">{no(i+1)}</span>
    <span className="font-serif text-2xl leading-tight transition-colors duration-150 group-hover:text-wine md:text-[28px]">{c.name}</span>
    <span className="col-start-2 text-sm leading-relaxed text-muted md:col-start-auto">{c.blurb}</span>
    <span className="hidden text-sm tabular-nums text-muted md:block">{byCategory(c.slug).length} finds</span></Link></li>))}
  </ol>
 </section>
 </>)}
