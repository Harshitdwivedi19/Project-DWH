import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Space_Grotesk, Instrument_Serif, Inter } from 'next/font/google';
import Header from '../components/navigation/Header';
import Footer from '../components/layout/Footer';
import RevealObserver from '../components/transitions/RevealObserver';
import ObsidianLoader from '../components/obsidian/ObsidianLoader';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://dwh-tech-preview.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'DWH — Harshit Dwivedi | Independent Developer',
    template: '%s | DWH — Harshit Dwivedi',
  },
  description:
    'Portfolio of Harshit Dwivedi (DWH), an independent developer based in India building digital experiences, software systems, and intelligent automation.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'DWH',
    title: 'DWH — Harshit Dwivedi | Independent Developer',
    description:
      'Building digital experiences with curiosity, creativity and code. Independent developer based in India.',
    images: [
      {
        url: '/me1-binary.png',
        width: 1600,
        height: 1600,
        alt: 'Binary portrait artwork of Harshit Dwivedi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DWH — Harshit Dwivedi | Independent Developer',
    description:
      'Building digital experiences with curiosity, creativity and code.',
    images: ['/me1-binary.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#111318',
  width: 'device-width',
  initialScale: 1,
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Harshit Dwivedi',
  alternateName: 'DWH',
  jobTitle: 'Independent Developer',
  url: SITE_URL,
  email: 'mailto:dharshit1909@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://github.com/Harshitdwivedi19',
    'https://www.linkedin.com/in/harshitdwivedi095/',
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${inter.variable}`}
    >
      <body>
        <a className="skip-link" href="#world">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Header />
        <RevealObserver />
        <div id="world">
          {children}
        </div>
        <Footer />
        <ObsidianLoader />
      </body>
    </html>
  );
}
