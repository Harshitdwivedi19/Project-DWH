import type { Metadata } from 'next';
import BinaryPortraits from '../../components/illustrations/BinaryPortraits';
import AboutProfile from '../../components/sections/AboutProfile';
import ContactSection from '../../components/sections/ContactSection';
import styles from './about.module.css';

export const metadata: Metadata = {
  title: 'About me',
  description:
    'Professional profile of Harshit Dwivedi (DWH), an independent developer based in India.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <main className="page-transition">
      <section className={`surface-dark ${styles.hero}`} data-obsidian-surface="section">
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroText}>
              <span className="editorial-label" style={{ color: 'var(--accent-lime)' }}>
                Professional Profile
              </span>
              <h1 className="h1-hero" style={{ marginTop: '16px' }}>
                Harshit
                <br />
                Dwivedi.
              </h1>
              <p className={styles.subtitle}>Independent Developer</p>
            </div>
            <div className={styles.heroPortrait}>
              <BinaryPortraits mode="front" />
            </div>
          </div>
        </div>
      </section>

      <section className={`surface-light ${styles.profileBody}`} data-obsidian-surface="section">
        <div className="container">
          <AboutProfile />
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
