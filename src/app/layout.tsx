import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"DWH Tech Solutions — Digital engineering studio",description:"Custom websites, software and intelligent automation for businesses."};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body style={{margin:0}}>{children}</body></html>}