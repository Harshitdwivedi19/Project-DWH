import type { Metadata } from 'next';
import AboutHeroMorph from '../../components/illustrations/AboutHeroMorph';
import Marquee from '../../components/sections/Marquee';
import AboutProfile from '../../components/sections/AboutProfile';
import ContactSection from '../../components/sections/ContactSection';
import {
  PERSON_NAME,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  serializeJsonLd,
} from '../../lib/site';
import styles from './about.module.css';

const ABOUT_TITLE = 'About me';
const ABOUT_DESCRIPTION =
  'Professional profile of Harshit Dwivedi (DWH), an independent developer and data scientist based in India covering experience, education, certifications, and projects.';
const ABOUT_URL = absoluteUrl('/about');

export const metadata: Metadata = {
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  alternates: { canonical: '/about' },
  openGraph: {
    type: 'profile',
    locale: 'en_IN',
    url: ABOUT_URL,
    siteName: SITE_NAME,
    title: `${ABOUT_TITLE} | ${SITE_NAME} — ${PERSON_NAME}`,
    description: ABOUT_DESCRIPTION,
    firstName: 'Harshit',
    lastName: 'Dwivedi',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${ABOUT_TITLE} | ${SITE_NAME} — ${PERSON_NAME}`,
    description: ABOUT_DESCRIPTION,
  },
};

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${ABOUT_URL}#profilepage`,
      url: ABOUT_URL,
      name: `${ABOUT_TITLE} | ${SITE_NAME} — ${PERSON_NAME}`,
      description: ABOUT_DESCRIPTION,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'About me', item: ABOUT_URL },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <main className="page-transition">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(aboutJsonLd) }}
      />
      <AboutHeroMorph />

      <Marquee
        ariaLabel="Profile highlights"
        phrases={[
          'INDEPENDENT DEVELOPER',
          'AI & DATA SCIENCE',
          'SOFTWARE SYSTEMS',
          'INDIA',
        ]}
      />

      <section className={`surface-light ${styles.profileBody}`} data-obsidian-surface="section">
        <div className="container">
          <AboutProfile />
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
