import {site} from '@/data/site';
export const metadata={title:'Contact'};
export default function Page(){return(<article className="mx-auto max-w-3xl px-5 py-14">
<h1 className="font-serif text-4xl leading-tight md:text-5xl">Contact</h1>
<p className="mt-5 leading-[1.85] text-ink/90">Questions about a guide, a correction, or a product link that no longer works: we would like to hear about it.</p>
{site.email&&<p className="mt-5 leading-[1.85] text-ink/90">Email: <a className="underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a></p>}
<p className="mt-5 leading-[1.85] text-ink/90">You can also message us through our Pinterest profile, StyleMuse.</p>
<h2 className="mt-10 font-serif text-2xl">Orders and returns</h2>
<p className="mt-5 leading-[1.85] text-ink/90">Style Muse does not sell or ship anything. For an order, delivery, refund or return, please contact the retailer you bought from. We cannot see or change your order.</p>
<h2 className="mt-10 font-serif text-2xl">Corrections</h2>
<p className="mt-5 leading-[1.85] text-ink/90">If a price, description or detail is wrong, send us the page address and what needs fixing.</p></article>)}
