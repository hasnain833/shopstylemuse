import Link from 'next/link';import {categories} from '@/data/products';
const nav=[['Shop','/#shop'],['Guides','/guides/'],['About','/about/']];
export function Header(){return(<header className="sticky top-0 z-40 border-b border-line bg-cream/95">
<div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
<Link href="/" className="focus-ring font-serif text-2xl">Style Muse</Link>
<nav aria-label="Main" className="hidden items-center gap-8 md:flex">
{nav.map(([l,h])=><Link key={h} className="focus-ring text-ink/80 transition-colors duration-150 hover:text-golddeep" href={h}>{l}</Link>)}
</nav>
{/* ponytail: plain <a> so the native <details> menu closes via full page load, no client JS */}
<details className="relative md:hidden">
<summary className="focus-ring flex h-9 cursor-pointer list-none items-center rounded-lg border border-line px-4 text-sm">Menu</summary>
<nav aria-label="Mobile" className="absolute right-0 mt-2 w-64 rounded-xl border border-line bg-cream p-2 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
{nav.map(([l,h])=><a key={h} href={h} className="focus-ring block rounded-lg px-3 py-2 hover:bg-sand">{l}</a>)}
<p className="mt-2 border-t border-line px-3 pb-1 pt-3 text-xs text-muted">Collections</p>
{categories.map(c=><a key={c.slug} href={`/category/${c.slug}/`} className="focus-ring block rounded-lg px-3 py-2 text-sm hover:bg-sand">{c.name}</a>)}
</nav></details>
</div>
<nav aria-label="Categories" className="mx-auto hidden h-10 max-w-6xl items-center gap-6 overflow-x-auto px-5 text-[13px] text-muted lg:flex">
{categories.map(c=><Link key={c.slug} className="focus-ring whitespace-nowrap transition-colors duration-150 hover:text-golddeep" href={`/category/${c.slug}/`}>{c.name}</Link>)}
</nav></header>)}
export function Footer(){return(<footer className="mt-24 border-t border-line bg-sand/60">
<div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 md:grid-cols-[2fr_1fr_1fr]">
<div><p className="font-serif text-2xl">Style Muse</p>
<p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">Chic style, beauty and cozy home finds, curated one considered pick at a time.</p></div>
<nav aria-label="Footer categories"><p className="text-sm font-medium">Collections</p>
<ul className="mt-4 space-y-2 text-sm text-muted">{categories.map(c=><li key={c.slug}><Link className="focus-ring hover:text-ink" href={`/category/${c.slug}/`}>{c.name}</Link></li>)}</ul></nav>
<nav aria-label="Footer"><p className="text-sm font-medium">Style Muse</p>
<ul className="mt-4 space-y-2 text-sm text-muted">
<li><Link className="focus-ring hover:text-ink" href="/guides/">Guides</Link></li>
<li><Link className="focus-ring hover:text-ink" href="/about/">About</Link></li>
<li><Link className="focus-ring hover:text-ink" href="/privacy/">Privacy Policy</Link></li>
<li><Link className="focus-ring hover:text-ink" href="/disclosure/">Affiliate Disclosure</Link></li></ul></nav>
</div>
<div className="border-t border-line"><div className="mx-auto max-w-6xl px-5 py-6 text-xs leading-relaxed text-muted">
<p>Affiliate link — I may earn a commission from qualifying purchases. Prices and availability change; please check the current price before buying.</p>
<p className="mt-2">© {new Date().getFullYear()} Style Muse · shopstylemuse.me</p></div></div></footer>)}
export function SectionTitle({eyebrow,title,children}:{eyebrow:string;title:string;children?:React.ReactNode}){return(
<div className="mb-10 max-w-2xl"><p className="text-sm text-golddeep">{eyebrow}</p>
<h2 className="mt-2 font-serif text-3xl leading-tight tracking-[-0.01em] md:text-[40px]">{title}</h2>
{children&&<p className="mt-4 leading-relaxed text-muted">{children}</p>}</div>)}
