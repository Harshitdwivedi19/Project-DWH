import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './not-found.module.css';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The requested page could not be found on DWH.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className={`surface-dark page-transition ${styles.wrapper}`} data-obsidian-curious="true">
      <div className="container">
        <div className={styles.inner} data-obsidian-surface="card">
          <span className="editorial-label" style={{ color: 'var(--accent-lime)' }}>
            Page not found
          </span>
          <h1 className={styles.code}>404</h1>
          <h2 className="h2-section">
            Nothing here.{' '}
            <span className="font-serif-italic" style={{ color: 'var(--accent-lime)' }}>
              Obsidian checked too.
            </span>
          </h2>
          <p className={styles.desc}>
            This route does not exist or may have moved. You can return to the
            homepage or go straight to my work.
          </p>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '8px' }}>
            <Link href="/" className="btn-primary">
              Return home ↗
            </Link>
            <Link
              href="/work"
              className="btn-outline-dark"
              style={{ color: 'var(--text-light-primary)', borderColor: 'var(--border-dark)' }}
            >
              View work
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
