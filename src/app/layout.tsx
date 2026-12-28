import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Space_Grotesk, Instrument_Serif, Inter } from 'next/font/google';
import Header from '../components/navigation/Header';
import Footer from '../components/layout/Footer';
import RevealObserver from '../components/transitions/RevealObserver';
import PageTransition from '../components/transitions/PageTransition';
import ObsidianLoader from '../components/obsidian/ObsidianLoader';
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  PERSON_EMAIL,
  PERSON_GITHUB,
  PERSON_LINKEDIN,
  PERSON_NAME,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  serializeJsonLd,
} from '../lib/site';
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME} — ${PERSON_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    'Harshit Dwivedi',
    'DWH',
    'Independent Developer',
    'Software Developer India',
    'Data Scientist',
    'Artificial Intelligence',
    'Machine Learning',
    'Natural Language Processing',
    'Computer Vision',
    'Web Development',
    'Intelligent Automation',
  ],
  authors: [{ name: PERSON_NAME, url: SITE_URL }],
  creator: PERSON_NAME,
  publisher: PERSON_NAME,
  formatDetection: {
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: '#111318',
  width: 'device-width',
  initialScale: 1,
};

const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: `${PERSON_NAME} — Portfolio`,
      description: DEFAULT_DESCRIPTION,
      inLanguage: 'en-IN',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: PERSON_NAME,
      alternateName: SITE_NAME,
      jobTitle: 'Independent Developer',
      description: DEFAULT_DESCRIPTION,
      url: SITE_URL,
      image: absoluteUrl('/me1-binary.png'),
      email: `mailto:${PERSON_EMAIL}`,
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'IN',
      },
      alumniOf: [
        {
          '@type': 'CollegeOrUniversity',
          name: 'Chandigarh University',
        },
        {
          '@type': 'CollegeOrUniversity',
          name: 'Panipat Institute of Engineering and Technology',
        },
      ],
      knowsLanguage: ['English', 'Hindi'],
      knowsAbout: [
        'Python',
        'Scikit-Learn',
        'NumPy',
        'SQL',
        'MySQL',
        'Power BI',
        'C++',
        'Machine Learning',
        'Natural Language Processing',
        'Computer Vision',
        'Explainable AI',
        'Web Development',
        'Intelligent Automation',
      ],
      sameAs: [PERSON_GITHUB, PERSON_LINKEDIN],
    },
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
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteJsonLd) }}
        />
        <Header />
        <RevealObserver />
        <PageTransition />
        <div id="world">
          {children}
        </div>
        <Footer />
        <ObsidianLoader />
      </body>
    </html>
  );
}
