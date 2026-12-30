import Link from 'next/link';import {SectionTitle} from '@/components/Chrome';import {guides,guideCover} from '@/data/guides';
export const metadata={title:'Guides',description:'Edited shopping guides: New Year party essentials, gifts for her and Christmas table ideas.'};
export default function Guides(){return(<section className="mx-auto max-w-6xl px-5 py-14">
<SectionTitle as="h1" eyebrow="Guides" title="Edited, not endless">Short guides that make the decision for you — what to buy, why it works, and what to skip.</SectionTitle>
<ul className="grid gap-x-8 gap-y-14 md:grid-cols-3">{guides.map((g,i)=>{const c=guideCover(g);return(<li key={g.slug}>
<Link href={`/guides/${g.slug}/`} className="focus-ring group block">
{c?<img src={c.image} alt={c.alt} loading="lazy" className="aspect-[4/5] w-full object-cover"/>:<span className="block aspect-[4/5] bg-sand"/>}
<p className="mt-5 text-sm text-wine">No. {String(i+1).padStart(2,'0')}</p>
<h2 className="mt-2 font-serif text-[26px] leading-snug group-hover:underline group-hover:underline-offset-4">{g.title}</h2>
<p className="mt-3 text-sm leading-relaxed text-muted">{g.dek}</p></Link></li>)})}</ul>
</section>)}
