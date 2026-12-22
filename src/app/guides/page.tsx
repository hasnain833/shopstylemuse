import Link from 'next/link';import {SectionTitle} from '@/components/Chrome';import {guides} from '@/data/guides';
export const metadata={title:'Guides',description:'Edited shopping guides: New Year party essentials, gifts for her and Christmas table ideas.'};
export default function Guides(){return(<section className="mx-auto max-w-6xl px-5 py-14">
<SectionTitle eyebrow="Guides" title="Edited, not endless">Short guides that make the decision for you — what to buy, why it works, and what to skip.</SectionTitle>
<ul className="grid gap-6 md:grid-cols-3">{guides.map(g=>(<li key={g.slug}>
<Link href={`/guides/${g.slug}/`} className="focus-ring group block h-full rounded-2xl border border-line bg-white/70 p-7 transition-colors duration-150 hover:border-gold">
<h2 className="font-serif text-2xl leading-snug group-hover:underline">{g.title}</h2>
<p className="mt-3 text-sm leading-relaxed text-muted">{g.dek}</p>
<span className="mt-5 inline-block text-sm font-medium text-golddeep">Read the guide</span></Link></li>))}</ul>
</section>)}
