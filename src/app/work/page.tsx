import type { Metadata } from 'next';
import Link from 'next/link';
import ContactSection from '../../components/sections/ContactSection';
import {
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  serializeJsonLd,
} from '../../lib/site';
import styles from './work.module.css';

const WORK_TITLE = 'Work';
const WORK_DESCRIPTION =
  'Selected experience and engineering projects by Harshit Dwivedi across machine learning, natural language processing, computer vision, data analysis, and web systems.';
const WORK_URL = absoluteUrl('/work');

export const metadata: Metadata = {
  title: WORK_TITLE,
  description: WORK_DESCRIPTION,
  alternates: { canonical: '/work' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: WORK_URL,
    siteName: SITE_NAME,
    title: `${WORK_TITLE} | ${SITE_NAME} — Harshit Dwivedi`,
    description: WORK_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${WORK_TITLE} | ${SITE_NAME} — Harshit Dwivedi`,
    description: WORK_DESCRIPTION,
  },
};

const EXPERIENCE = [
  {
    period: 'Jul 2024 – Sep 2024',
    role: 'Data Science Intern',
    org: 'Imbibe Technologies Private Limited · Karnal, Haryana',
    summary:
      'Worked on statistical analysis and applied machine learning on practical datasets during an on-site internship.',
  },
  {
    period: 'Jul 2023 – Aug 2023',
    role: 'Data Scientist & Data Science Specialist',
    org: 'Imarticus Learning',
    summary:
      'Built predictive modeling workflows in Python, analyzed structured datasets, built Microsoft Power BI visualizations, and evaluated models statistically.',
  },
  {
    period: 'May 2023 – Jul 2023',
    role: 'Data Analyst',
    org: 'Trainity · Virtual Internship',
    summary:
      'Analyzed datasets and extracted actionable insights using Python, SQL, Excel, PowerPoint, and statistics.',
  },
];

const PROJECTS = [
  {
    tag: 'TypeScript · 3D Media Pipeline',
    title: 'Scenesmith',
    summary:
      'Turns a structured JSON script into a vertical 3D video using deterministic Three.js scene templates, a resumable job pipeline, offline TTS alignment, and verified task cleanup.',
    href: 'https://github.com/Harshitdwivedi19/scenesmith',
    linkLabel: 'View repository ↗',
  },
  {
    tag: 'Python · On-Device NLP',
    title: 'sentient-A',
    summary:
      'Context-aware conversation sentiment analysis for English, Hindi, and Hinglish dialogue. Tracks tone shifts over time, flags turning points, and summarizes locally with no external data transfer.',
    href: 'https://github.com/Harshitdwivedi19/sentient-A',
    linkLabel: 'View repository ↗',
  },
  {
    tag: 'Python · Flask · Explainable AI',
    title: 'XAI-IDS',
    summary:
      'Explainable AI intrusion detection system for IoT networks combining machine learning and deep learning models with SHAP and LIME explanations in a real-time Flask interface.',
    href: 'https://github.com/Harshitdwivedi19/xai-ids',
    linkLabel: 'View repository ↗',
  },
  {
    tag: 'Python · Computer Vision · Local LLM',
    title: 'FoodVision 1.0',
    summary:
      'Computer vision and nutritional analysis application for identifying dishes from photos, inspecting caloric and macronutrient breakdowns, and generating dietary notes via a local LLM.',
    href: 'https://github.com/Harshitdwivedi19/FoodVision-1.0',
    linkLabel: 'View repository ↗',
  },
  {
    tag: 'Python · Chatbot',
    title: 'AyushChatbot',
    summary:
      'A domain-focused chatbot built to recommend Ayurvedic home remedies for common conditions.',
    href: 'https://github.com/Harshitdwivedi19/AyushChatbot',
    linkLabel: 'View repository ↗',
  },
  {
    tag: 'Web System · Local Neural Policy',
    title: 'DWH Portfolio & Obsidian',
    summary:
      'Personal independent developer website pairing photo-derived binary portraits, 3D binary morphing, and Obsidian—an autonomous 2D cat driven by local neural inference and physics.',
    href: 'https://dwh-tech-preview.vercel.app',
    linkLabel: 'Live site ↗',
  },
];

const workJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${WORK_URL}#collectionpage`,
      url: WORK_URL,
      name: `${WORK_TITLE} | ${SITE_NAME} — Harshit Dwivedi`,
      description: WORK_DESCRIPTION,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#person` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: PROJECTS.map((proj, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareSourceCode',
            name: proj.title,
            description: proj.summary,
            url: proj.href,
            author: { '@id': `${SITE_URL}/#person` },
          },
        })),
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Work', item: WORK_URL },
      ],
    },
  ],
};

export default function WorkPage() {
  return (
    <main className="page-transition">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(workJsonLd) }}
      />
      <section className={`surface-dark ${styles.hero}`} data-obsidian-surface="section">
        <div className="container">
          <span className="editorial-label" style={{ color: 'var(--accent-lime)' }}>
            Selected Work
          </span>
          <h1 className="h1-hero" style={{ marginTop: '16px' }}>
            Ideas into{' '}
            <span className="font-serif-italic" style={{ color: 'var(--accent-lime)' }}>
              experiences.
            </span>
          </h1>
          <p className={styles.lead}>
            Applied data science internships and public software projects across
            machine learning, natural language processing, computer vision, and
            interactive web systems.
          </p>
        </div>
      </section>

      <section className={`surface-light ${styles.showcase}`} data-obsidian-surface="section">
        <div className="container">
          <span className="editorial-label">Experience</span>
          <h2 className="h2-section" style={{ marginTop: '12px' }}>
            Applied <span className="font-serif-italic">work.</span>
          </h2>

          <div className={styles.expGrid}>
            {EXPERIENCE.map((item) => (
              <article key={item.org} className={styles.expCard} data-obsidian-surface="card">
                <span className="editorial-label">{item.period}</span>
                <h3>{item.role}</h3>
                <div className={styles.expOrg}>{item.org}</div>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`surface-light ${styles.moreProjects}`} data-obsidian-surface="section">
        <div className="container">
          <span className="editorial-label">Projects</span>
          <h2 className="h2-section" style={{ marginTop: '12px' }}>
            Software &amp; <span className="font-serif-italic">AI systems.</span>
          </h2>

          <div className={styles.projectList}>
            {PROJECTS.map((proj) => (
              <article key={proj.title} className={styles.projectCard} data-obsidian-surface="card">
                <div>
                  <span className="editorial-label">{proj.tag}</span>
                  <h3>{proj.title}</h3>
                  <p>{proj.summary}</p>
                </div>
                <a
                  href={proj.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.projectLink}
                >
                  {proj.linkLabel}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`surface-dark ${styles.noteSection}`} data-obsidian-surface="section">
        <div className="container">
          <p style={{ margin: 0, maxWidth: '64ch', color: 'var(--text-dark-section-secondary)' }}>
            There is much more that I have worked on, and I want to work on
            more. You can browse additional repositories on{' '}
            <a
              href="https://github.com/Harshitdwivedi19"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--accent-lime)' }}
            >
              GitHub ↗
            </a>{' '}
            or{' '}
            <Link href="/#contact" style={{ color: 'var(--accent-lime)' }}>
              get in touch directly
            </Link>
            .
          </p>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
