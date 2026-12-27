import type { Metadata } from 'next';
import Link from 'next/link';
import Cat from '../components/Cat';
import './globals.css';
export const metadata: Metadata = {title:{default:'DWH — Harshit Dwivedi',template:'%s | DWH'},description:'Independent developer in India. Building digital experiences with curiosity, creativity and code.'};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body><a className="skip" href="#main">Skip to content</a><header><Link className="brand" href="/">dwh<span>.</span></Link><nav aria-label="Main navigation"><Link href="/">Home</Link><Link href="/work">Work</Link><Link href="/about">About me</Link><Link href="/legal">Legal</Link><Link href="/#contact">Contact ↗</Link></nav></header><main id="main">{children}</main><footer><Link className="brand" href="/">dwh<span>.</span></Link><p>Harshit Dwivedi · Independent developer · India</p><Link href="/legal">Legal & privacy</Link><a href="https://github.com/Harshitdwivedi19">GitHub ↗</a></footer><Cat/></body></html>}
