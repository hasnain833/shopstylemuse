import Link from 'next/link';import {categories} from '@/data/products';
export function Header(){return(<header className="sticky top-0 z-40 border-b border-line bg-cream/90 backdrop-blur">
<div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
<Link href="/" className="focus-ring font-serif text-2xl tracking-tight">Style <span className="italic text-golddeep">Muse</span></Link>
<nav aria-label="Main" className="hidden items-center gap-6 text-sm md:flex">
<Link className="focus-ring hover:text-golddeep" href="/#shop">Shop</Link>
<Link className="focus-ring hover:text-golddeep" href="/guides/">Guides</Link>
<Link className="focus-ring hover:text-golddeep" href="/about/">About</Link>
</nav>
<a href="#categories" className="focus-ring rounded-full border border-gold px-4 py-2 text-sm font-medium text-golddeep md:hidden">Browse</a>
</div>
<nav aria-label="Categories" className="mx-auto hidden max-w-6xl gap-5 overflow-x-auto px-5 pb-3 text-[13px] text-muted lg:flex">
{categories.map(c=><Link key={c.slug} className="focus-ring whitespace-nowrap hover:text-golddeep" href={`/category/${c.slug}/`}>{c.name}</Link>)}
</nav></header>)}
export function Footer(){return(<footer className="mt-24 border-t border-line bg-sand/60">
<div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-3">
<div><p className="font-serif text-2xl">Style <span className="italic text-golddeep">Muse</span></p>
<p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">Chic style, beauty and cozy home finds, curated one considered pick at a time.</p></div>
<nav aria-label="Footer categories"><p className="text-xs font-semibold uppercase tracking-[.18em] text-golddeep">Categories</p>
<ul className="mt-3 space-y-2 text-sm">{categories.map(c=><li key={c.slug}><Link className="focus-ring hover:underline" href={`/category/${c.slug}/`}>{c.name}</Link></li>)}</ul></nav>
<nav aria-label="Footer"><p className="text-xs font-semibold uppercase tracking-[.18em] text-golddeep">Style Muse</p>
<ul className="mt-3 space-y-2 text-sm">
<li><Link className="focus-ring hover:underline" href="/guides/">Guides</Link></li>
<li><Link className="focus-ring hover:underline" href="/about/">About</Link></li>
<li><Link className="focus-ring hover:underline" href="/privacy/">Privacy Policy</Link></li>
<li><Link className="focus-ring hover:underline" href="/disclosure/">Affiliate Disclosure</Link></li></ul></nav>
</div>
<div className="border-t border-line"><div className="mx-auto max-w-6xl px-5 py-5 text-xs leading-relaxed text-muted">
<p>Affiliate link — I may earn a commission from qualifying purchases. Prices and availability change; please check the current price before buying.</p>
<p className="mt-2">© {new Date().getFullYear()} Style Muse · shopstylemuse.me</p></div></div></footer>)}
export function SectionTitle({eyebrow,title,children}:{eyebrow:string;title:string;children?:React.ReactNode}){return(
<div className="mb-8 max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[.22em] text-golddeep">{eyebrow}</p>
<h2 className="mt-2 font-serif text-3xl leading-tight md:text-4xl">{title}</h2>
{children&&<p className="mt-3 leading-relaxed text-muted">{children}</p>}</div>)}
