import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/providers/ThemeProvider";
import Navbar from "@/components/layout/navbar/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "DWH Tech Solutions — Enterprise Software & AI Engineering Studio",
  description: "DWH Tech Solutions is a modern software engineering studio specializing in custom web applications, AI automation, 3D WebGL experiences, and cloud architecture.",
  keywords: [
    "DWH Tech Solutions",
    "Software Agency",
    "Next.js Development",
    "React 19 Studio",
    "AI Automation",
    "3D WebGL Development",
    "Cloud Architecture",
  ],
  authors: [{ name: "DWH Tech Solutions Team" }],
  openGraph: {
    title: "DWH Tech Solutions — Enterprise Software & AI Engineering Studio",
    description: "Building modern digital experiences through innovative web architecture, interactive 3D WebGL, and custom AI solutions.",
    siteName: "DWH Tech Solutions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DWH Tech Solutions — Enterprise Software & AI Engineering Studio",
    description: "Building modern digital experiences through innovative web architecture, interactive 3D WebGL, and custom AI solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${outfit.variable} bg-background text-foreground`}
      >
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}