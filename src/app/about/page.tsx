import Link from 'next/link';import {site} from '@/data/site';
export const metadata={title:'About Style Muse'};
export default function Page(){return(<article className="mx-auto max-w-3xl px-5 py-14">
<h1 className="font-serif text-4xl leading-tight md:text-5xl">About Style Muse</h1><p className="mt-5 leading-[1.85] text-ink/90">Style Muse began as a Pinterest board of things worth saving: a Christmas table that stopped the scroll, a burgundy skirt, a lamp that made a corner feel finished. This website is that board, organised — every find gathered with its story and a link to shop it.</p>
<p className="mt-5 leading-[1.85] text-ink/90">We curate across seven collections: chic outfits, little luxuries, holiday tables, beauty, dreamy home, soft-life self-care and kitchen finds. The rule is simple — if it would not earn a save, it does not earn a place here.</p>
{site.editor&&<p className="mt-5 leading-[1.85] text-ink/90">Style Muse is edited by {site.editor}.</p>}
<h2 className="mt-10 font-serif text-2xl">How to read our picks</h2>
<p className="mt-5 leading-[1.85] text-ink/90">Picks are chosen for how they look, how they fit with the rest of a room or outfit, and how useful they are. Unless a page says so, we have not tested the product ourselves. Read recent customer reviews on the listing before you buy.</p>
<p className="mt-5 leading-[1.85] text-ink/90">When we show a price, we show the date we checked it. Found a mistake? <Link className="underline underline-offset-4" href="/contact/">Tell us</Link> and we will look at it.</p>
<h2 className="mt-10 font-serif text-2xl">How the site makes money</h2>
<p className="mt-5 leading-[1.85] text-ink/90">Some links on this site are affiliate links. Affiliate link — I may earn a commission from qualifying purchases, at no extra cost to you. That commission is what keeps the curation going.</p>
<p className="mt-5 leading-[1.85] text-ink/90">Save the Pin, shop the look, and come back next season. There is always another table to set.</p></article>)}
