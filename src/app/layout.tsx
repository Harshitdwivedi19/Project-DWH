import type {Metadata} from "next";
import type {ReactNode} from "react";
import "./globals.css";
export const metadata:Metadata={title:"DWH — Independent by design",description:"Harshit Dwivedi, independent developer."};
export default function Layout({children}:{children:ReactNode}){return <html lang="en"><body><a className="skip" href="#world">Skip to content</a><header><a className="logo" href="/">dwh<span className="lime">.</span></a><nav aria-label="Main navigation"><a href="/">Home</a><a href="/work">Work</a><a href="/about">About me</a><a href="/legal">Legal</a><a href="/#contact">Contact</a></nav></header>{children}</body></html>}
