import type { Metadata } from 'next';
import ObsidianResetControl from '../../components/sections/ObsidianResetControl';
import {
  PERSON_NAME,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  serializeJsonLd,
} from '../../lib/site';
import styles from './legal.module.css';

const LEGAL_TITLE = 'Legal & Compliance';
const LEGAL_DESCRIPTION =
  'Privacy practices, local storage disclosure, AI transparency, licensing, and website terms for DWH (Harshit Dwivedi).';
const LEGAL_URL = absoluteUrl('/legal');

export const metadata: Metadata = {
  title: LEGAL_TITLE,
  description: LEGAL_DESCRIPTION,
  alternates: { canonical: '/legal' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: LEGAL_URL,
    siteName: SITE_NAME,
    title: `${LEGAL_TITLE} | ${SITE_NAME} — ${PERSON_NAME}`,
    description: LEGAL_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${LEGAL_TITLE} | ${SITE_NAME} — ${PERSON_NAME}`,
    description: LEGAL_DESCRIPTION,
  },
};

const legalJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${LEGAL_URL}#webpage`,
      url: LEGAL_URL,
      name: `${LEGAL_TITLE} | ${SITE_NAME} — ${PERSON_NAME}`,
      description: LEGAL_DESCRIPTION,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Legal & Compliance', item: LEGAL_URL },
      ],
    },
  ],
};

export default function LegalPage() {
  return (
    <main className="page-transition">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(legalJsonLd) }}
      />
      <section className={`surface-dark ${styles.hero}`} data-obsidian-surface="section">
        <div className="container">
          <span className="editorial-label" style={{ color: 'var(--accent-lime)' }}>
            Clear by design
          </span>
          <h1 className="h1-hero" style={{ marginTop: '16px' }}>
            Legal &amp;{' '}
            <span className="font-serif-italic" style={{ color: 'var(--accent-lime)' }}>
              Compliance.
            </span>
          </h1>
          <p style={{ marginTop: '20px', maxWidth: '58ch', color: 'var(--text-dark-section-secondary)' }}>
            Plain-language details on how this website runs, what it stores in
            your browser, and how to contact me.
          </p>
        </div>
      </section>

      <section className={`surface-light ${styles.content}`} data-obsidian-surface="section">
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.colMain}>
              <article className={styles.block}>
                <h2>1. Independent Developer Identity</h2>
                <p>
                  This website is operated by Harshit Dwivedi, an independent
                  developer based in India, under the personal identity DWH. DWH is
                  not an incorporated company, agency, or multi-person studio.
                </p>
              </article>

              <article className={styles.block}>
                <h2>2. Privacy &amp; Data Practices</h2>
                <p>
                  This website does not run third-party advertising trackers,
                  analytics scripts, or visitor profiling. No raw cursor histories,
                  keystrokes, or behavioural telemetry are ever transmitted to a
                  server.
                </p>
                <p>
                  Standard web hosting infrastructure (Vercel) may process
                  transient HTTP request metadata (such as IP address and user
                  agent) to deliver pages reliably and securely. When you choose
                  to email me via mailto or Gmail links, your message is handled
                  by your chosen email provider.
                </p>
              </article>

              <article className={styles.block}>
                <h2>3. Cookies &amp; Local Storage</h2>
                <p>
                  This website sets no tracking cookies. Your browser&apos;s{' '}
                  <code>localStorage</code> is used solely on your device for:
                </p>
                <p>
                  (a) remembering whether Obsidian is shown or hidden (
                  <code>dwh-obsidian-visible</code>), and (b) storing
                  Obsidian&apos;s bounded behavioural weights and surface
                  familiarity (<code>dwh-obsidian-learning-v1</code>,{' '}
                  <code>dwh-obsidian-memory-v1</code>). You can clear this state
                  at any time below.
                </p>
                <ObsidianResetControl />
              </article>

              <article className={styles.block}>
                <h2>4. AI &amp; Machine-Learning Transparency</h2>
                <p>
                  Obsidian&apos;s action selection runs locally in your browser using
                  a compact 10-16-8 neural policy (<code>obsidian-policy-v21.json</code>)
                  paired with deterministic physics and cursor-interaction rules.
                  No external AI APIs are called during browsing, and no cursor
                  or interaction data leaves your device.
                </p>
              </article>

              <article id="licensing" className={styles.block}>
                <h2>5. Licensing &amp; Intellectual Property</h2>
                <p>
                  <strong>Personal Photographs &amp; Portrait Artwork (All Rights Reserved):</strong>{' '}
                  All personal photographs of Harshit Dwivedi, derived binary
                  portrait artwork, and 3D morphing bitmaps displayed on this
                  website are the exclusive property of Harshit Dwivedi. No
                  license is granted to copy, redistribute, modify, republish,
                  train models on, or use these portraits to represent any other
                  person, product, or organization without explicit written
                  permission.
                </p>
                <p>
                  <strong>Editorial Content &amp; Character Design (All Rights Reserved):</strong>{' '}
                  The <code>dwh.</code> wordmark, original written content, and
                  Obsidian&apos;s character design belong to Harshit Dwivedi.
                </p>
                <p>
                  <strong>Source Code &amp; Dependencies:</strong> Custom
                  application code on this website belongs to Harshit Dwivedi;
                  third-party packages and fonts (Space Grotesk, Instrument
                  Serif, Inter) retain their respective open-source licenses.
                </p>
              </article>

              <article className={styles.block}>
                <h2>6. Website Terms &amp; External Links</h2>
                <p>
                  This website is provided &ldquo;as is&rdquo; as a personal
                  portfolio and technical showcase without warranties of
                  uninterrupted availability. External links (such as GitHub,
                  LinkedIn, and email providers) lead to third-party services
                  governed by their own terms and privacy policies.
                </p>
              </article>

              <article className={styles.block}>
                <h2>7. Accessibility &amp; Vulnerability Disclosure</h2>
                <p>
                  This site is designed with WCAG 2.2 AA practices in mind,
                  including keyboard navigation, visible focus states, high text
                  contrast, and <code>prefers-reduced-motion</code> support. No
                  formal third-party accessibility or compliance certification
                  (such as GDPR, ISO, or SOC 2) is claimed. If you discover an
                  accessibility barrier or a security issue, please report it
                  responsibly to{' '}
                  <a href="mailto:dharshit1909@gmail.com" style={{ fontWeight: 600 }}>
                    dharshit1909@gmail.com
                  </a>
                  .
                </p>
              </article>
            </div>

            <aside className={styles.colAside}>
              <div className={styles.asideCard} data-obsidian-surface="card">
                <span className="editorial-label">Contact &amp; Status</span>
                <p style={{ marginTop: '12px', fontSize: '15px', lineHeight: 1.6 }}>
                  <strong>Harshit Dwivedi</strong>
                  <br />
                  Independent Developer · India
                  <br />
                  <a href="mailto:dharshit1909@gmail.com">dharshit1909@gmail.com</a>
                </p>
                <p style={{ margin: '12px 0 0', fontSize: '13px', color: 'var(--text-light-section-secondary)' }}>
                  Last updated: December 27, 2026
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
