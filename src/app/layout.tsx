import type {Metadata} from 'next';import {Newsreader,Instrument_Sans} from 'next/font/google';import './globals.css';import {Header,Footer} from '@/components/Chrome';
const serif=Newsreader({subsets:['latin'],variable:'--font-serif',display:'swap'});
const sans=Instrument_Sans({subsets:['latin'],variable:'--font-sans',display:'swap'});
export const metadata:Metadata={metadataBase:new URL('https://shopstylemuse.me'),
title:{default:'Style Muse — Chic Style, Beauty & Cozy Home Finds',template:'%s · Style Muse'},
description:'Curated chic outfits, beauty gifts, cozy home finds and hosting essentials — shop the look, save the idea.',
openGraph:{title:'Style Muse',description:'Chic style, beauty & cozy home finds.',url:'https://shopstylemuse.me',siteName:'Style Muse',images:['/images/cover.webp'],type:'website'},
robots:{index:true,follow:true}};
export default function RootLayout({children}:{children:React.ReactNode}){return(
<html lang="en" className={`${serif.variable} ${sans.variable}`}><body className="font-sans text-[15px] antialiased"><a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-cream">Skip to content</a>
<Header/><main id="main">{children}</main><Footer/></body></html>)}
