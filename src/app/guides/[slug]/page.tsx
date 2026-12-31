import {notFound} from 'next/navigation';import ProductCard from '@/components/ProductCard';import {SectionTitle} from '@/components/Chrome';
import {guides,guideProducts,guideCover} from '@/data/guides';import {paragraphs} from '@/data/products';import {site} from '@/data/site';
export function generateStaticParams(){return guides.map(g=>({slug:g.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const g=guides.find(x=>x.slug===slug);return{title:g?.title,description:g?.dek}}
export default async function GuidePage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;
 const g=guides.find(x=>x.slug===slug);if(!g)notFound();
 const items=guideProducts(g);const cover=guideCover(g);
 return(<article className="pb-4 pt-14">
 <header className="mx-auto max-w-3xl px-5 text-center">
  <p className="text-sm text-wine">Guide</p>
  <h1 className="mt-4 font-serif text-[40px] leading-[1.05] md:text-[64px]">{g.title}</h1>
  <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">{g.dek}</p>
  {site.editor&&<p className="mt-4 text-sm text-muted">By {site.editor}</p>}
 </header>
 {cover&&<figure className="mx-auto mt-12 max-w-6xl px-5"><img src={cover.image} alt={cover.alt} className="aspect-[16/9] w-full object-cover"/></figure>}
 <div className="mx-auto mt-12 max-w-2xl px-5">
  {g.intro.map((para,i)=><p key={i} className={`mt-6 text-[17px] leading-[1.85] first:mt-0 ${i===0?'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[68px] first-letter:leading-[0.8] first-letter:text-wine':''}`}>{para}</p>)}
  {g.sections?.map(s=><section key={s.heading} className="mt-12"><h2 className="font-serif text-[32px] leading-[1.1]">{s.heading}</h2>{paragraphs(s.body).map((t,i)=><p key={i} className="mt-5 text-[17px] leading-[1.85]">{t}</p>)}</section>)}
  <p className="mt-8 text-xs text-muted">Affiliate link — I may earn a commission from qualifying purchases.</p>
 </div>
 <section className="mx-auto mt-20 max-w-6xl px-5">
  <SectionTitle eyebrow="Shop the story" title="Everything in this guide"/>
  <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">{items.map(p=><ProductCard key={p.slug} p={p}/>)}</div>
 </section>
 <p className="mx-auto mt-16 max-w-2xl border-t border-ink px-5 pt-8 font-serif text-2xl leading-snug">{g.closing}</p>
 </article>)}
