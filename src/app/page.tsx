import type { Metadata } from 'next';
import Link from 'next/link';
import BinaryPortraits from '../components/illustrations/BinaryPortraits';
import Morph3DGlyphs from '../components/illustrations/Morph3DGlyphs';
import CapabilityArtwork from '../components/illustrations/CapabilityArtwork';
import Marquee from '../components/sections/Marquee';
import ExpertiseAccordion from '../components/sections/ExpertiseAccordion';
import ContactSection from '../components/sections/ContactSection';
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  serializeJsonLd,
} from '../lib/site';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: {
    absolute: DEFAULT_TITLE,
  },
  description: DEFAULT_DESCRIPTION,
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

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${absoluteUrl('/')}/#webpage`,
  url: SITE_URL,
  name: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  inLanguage: 'en-IN',
  isPartOf: { '@id': `${SITE_URL}/#website` },
  about: { '@id': `${SITE_URL}/#person` },
};

export default function HomePage() {
  return (
    <main className="page-transition">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }}
      />
      {/* 1. Asymmetric Hero */}
      <section className={`surface-dark ${styles.hero}`} id="home" data-obsidian-surface="section">
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroText}>
              <div className={`editorial-label ${styles.identityLabel}`}>
                <span>HARSHIT DWIVEDI</span>
                <span>INDEPENDENT DEVELOPER</span>
                <span>INDIA</span>
              </div>

              <h1 className="h1-hero">
                Thoughtful
                <br />
                software,{' '}
                <span className="font-serif-italic" style={{ color: 'var(--accent-lime)' }}>
                  by design.
                </span>
              </h1>

              <p className={styles.heroSub}>
                Building digital experiences with curiosity, creativity and code.
              </p>

              <Link href="/work" className="btn-primary">
                Explore my work ↗
              </Link>

              <div className={styles.heroRule} data-obsidian-surface="divider" />
            </div>

            <div className={styles.heroArt}>
              <BinaryPortraits mode="layered" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Angled Editorial Marquee */}
      <Marquee />

      {/* 3. Selected Work & Capabilities */}
      <section
        className={`surface-light ${styles.sectionLight}`}
        id="capabilities"
        data-obsidian-surface="section"
      >
        <div className="container">
          <div className={styles.sectionHeader} data-reveal="visible">
            <div className={styles.sectionHeaderMain}>
              <span className="editorial-label">02 / Selected Capabilities</span>
              <h2 className="h2-section" style={{ marginTop: '16px' }}>
                Ideas into <span className="font-serif-italic">experiences.</span>
              </h2>
            </div>
            <p className={styles.sectionHeaderAside}>
              Interactive studies showing how I approach interface layout and
              system structure. Completed repository work lives on the{' '}
              <Link href="/work" style={{ fontWeight: 600 }}>Work page</Link>.
            </p>
          </div>

          <CapabilityArtwork />
        </div>
      </section>

      {/* 4. Expertise Accordion */}
      <section
        className={`surface-dark ${styles.sectionDark}`}
        id="expertise"
        data-obsidian-surface="section"
      >
        <div className="container">
          <div className={styles.sectionHeader} data-reveal="visible">
            <div className={styles.sectionHeaderMain}>
              <span className="editorial-label" style={{ color: 'var(--accent-lime)' }}>
                03 / Disciplines
              </span>
              <h2 className="h2-section" style={{ marginTop: '16px' }}>
                Good ideas.
                <br />
                <span className="font-serif-italic">Better execution.</span>
              </h2>
            </div>
            <p className={`${styles.sectionHeaderAside} ${styles.sectionHeaderAsideDark}`}>
              Four areas I focus on: frontend structure, application logic,
              practical automation, and keeping deployments simple to run.
            </p>
          </div>

          <ExpertiseAccordion />
        </div>
      </section>

      {/* 5. About Section */}
      <section
        className={`surface-light ${styles.sectionLight}`}
        id="about"
        data-obsidian-surface="section"
      >
        <div className="container">
          <div className={styles.aboutGrid} data-reveal="visible">
            <div className={styles.aboutContent}>
              <span className="editorial-label">04 / Independent Practice</span>
              <h2 className="h2-section">
                Not an agency.
                <br />
                Just me.{' '}
                <span className="font-serif-italic">And my ideas.</span>
              </h2>
              <p className={styles.aboutLead}>
                I&apos;m Harshit Dwivedi, an independent developer in India.
                DWH is my personal name for the software, interfaces, and
                automation tools I build.
              </p>
              <p className={styles.aboutBody}>
                You work directly with the person writing the code, without
                account layers or agency overhead.
              </p>
              <Link href="/about" className="btn-dark">
                Explore my professional profile ↗
              </Link>
            </div>

            <div className={styles.aboutPortraitFrame} data-obsidian-surface="card">
              <Morph3DGlyphs />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Electric Lime Contact Section */}
      <ContactSection />
    </main>
  );
}
