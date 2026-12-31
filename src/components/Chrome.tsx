import Link from 'next/link';import {categories} from '@/data/products';
const nav=[['Guides','/guides/'],['About','/about/']];
export function Header(){return(<><header className="bg-paper">
<div className="mx-auto flex h-10 max-w-6xl items-center justify-between px-5 text-xs text-muted">
<span>Shopping guides and curated finds</span>
<nav aria-label="Main" className="hidden gap-6 md:flex">{nav.map(([l,h])=><Link key={h} className="focus-ring transition-colors duration-150 hover:text-ink" href={h}>{l}</Link>)}</nav>
{/* ponytail: plain <a> so the native <details> menu closes via full page load, no client JS */}
<details className="relative md:hidden">
<summary className="focus-ring flex h-8 cursor-pointer list-none items-center border border-line px-3 text-xs text-ink">Menu</summary>
<nav aria-label="Mobile" className="absolute right-0 z-40 mt-2 w-64 border border-ink bg-paper p-2 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
{[['Home','/'],...nav].map(([l,h])=><a key={h} href={h} className="focus-ring block px-3 py-2 text-sm text-ink hover:bg-sand">{l}</a>)}
<p className="mt-2 border-t border-line px-3 pb-1 pt-3 text-xs">Collections</p>
{categories.map(c=><a key={c.slug} href={`/category/${c.slug}/`} className="focus-ring block px-3 py-2 text-sm text-ink hover:bg-sand">{c.name}</a>)}
</nav></details>
</div>
<div className="border-t border-line px-5 pb-5 pt-6 text-center md:pt-8">
<Link href="/" className="focus-ring font-serif text-[44px] leading-none tracking-[-0.01em] md:text-[72px]">Style Muse</Link>
</div>
</header>
{/* Glass bar: sticks while scrolling, content blurs behind it */}
<nav aria-label="Collections" className="sticky top-0 z-30 hidden border-y border-ink bg-paper/70 backdrop-blur-xl backdrop-saturate-150 lg:block">
<div className="mx-auto flex max-w-6xl justify-center gap-7 px-5 py-3 text-[13px]">
{categories.map(c=><Link key={c.slug} className="focus-ring whitespace-nowrap transition-colors duration-150 hover:text-wine" href={`/category/${c.slug}/`}>{c.name}</Link>)}
<Link className="focus-ring text-wine" href="/guides/">Guides</Link>
</div></nav>
<div className="border-b border-ink lg:hidden"/></>)}
export function Footer(){return(<footer className="mt-24 border-t border-ink">
<div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:grid-cols-[2fr_1fr_1fr]">
<div><p className="font-serif text-4xl">Style Muse</p>
<p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">Chic style, beauty and cozy home finds, curated one considered pick at a time.</p></div>
<nav aria-label="Footer collections"><p className="text-sm font-medium">Collections</p>
<ul className="mt-4 space-y-2 text-sm text-muted">{categories.map(c=><li key={c.slug}><Link className="focus-ring hover:text-ink" href={`/category/${c.slug}/`}>{c.name}</Link></li>)}</ul></nav>
<nav aria-label="Footer"><p className="text-sm font-medium">Style Muse</p>
<ul className="mt-4 space-y-2 text-sm text-muted">
<li><Link className="focus-ring hover:text-ink" href="/guides/">Guides</Link></li>
<li><Link className="focus-ring hover:text-ink" href="/about/">About</Link></li>
<li><Link className="focus-ring hover:text-ink" href="/contact/">Contact</Link></li>
<li><Link className="focus-ring hover:text-ink" href="/terms/">Terms</Link></li>
<li><Link className="focus-ring hover:text-ink" href="/privacy/">Privacy Policy</Link></li>
<li><Link className="focus-ring hover:text-ink" href="/disclosure/">Affiliate Disclosure</Link></li></ul></nav>
</div>
<div className="border-t border-line"><div className="mx-auto max-w-6xl px-5 py-6 text-xs leading-relaxed text-muted">
<p>Affiliate link — I may earn a commission from qualifying purchases. Prices and availability change; please check the current price before buying.</p>
<p className="mt-2">© {new Date().getFullYear()} Style Muse · shopstylemuse.me</p></div></div></footer>)}
export function SectionTitle({eyebrow,title,children,as:H='h2',more}:{eyebrow:string;title:string;children?:React.ReactNode;as?:'h1'|'h2';more?:[string,string]}){return(
<div className="mb-10 border-t border-ink pt-5"><div className="flex items-baseline justify-between gap-4"><p className="text-sm text-wine">{eyebrow}</p>
{more&&<Link href={more[1]} className="focus-ring text-sm underline underline-offset-4 hover:text-wine">{more[0]}</Link>}</div>
<H className="mt-2 max-w-3xl font-serif text-[32px] leading-[1.1] md:text-[44px]">{title}</H>
{children&&<p className="mt-4 max-w-2xl leading-relaxed text-muted">{children}</p>}</div>)}
