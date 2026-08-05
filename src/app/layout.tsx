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
  title: "DWH Tech Solutions",
  description: "Technical Solutions & Software Development",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} bg-background text-foreground transition-colors duration-300`}>
  <ThemeProvider
  attribute="class"
  defaultTheme="light"
  enableSystem={false} >

    <Navbar />

    {children}

    <Footer />

  </ThemeProvider>
</body>
    </html>
  );
}