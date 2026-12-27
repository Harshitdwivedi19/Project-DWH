import Link from 'next/link';
import styles from './Footer.module.css';

const SITE_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About me' },
  { href: '/legal', label: 'Legal & Licensing' },
  { href: '/#contact', label: 'Contact' },
];

const EXTERNAL_LINKS = [
  {
    href: 'https://github.com/Harshitdwivedi19',
    label: 'GitHub',
    tag: '@Harshitdwivedi19 ↗',
    external: true,
  },
  {
    href: 'https://www.linkedin.com/in/harshitdwivedi095/',
    label: 'LinkedIn',
    tag: 'Profile ↗',
    external: true,
  },
  {
    href: 'mailto:dharshit1909@gmail.com',
    label: 'Email',
    tag: 'Direct ↗',
    external: false,
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer} data-obsidian-surface="footer">
      <div className="container">
        <div className={styles.topGrid}>
          <div className={styles.identityCol}>
            <div className={styles.wordmarkRow}>
              <Link href="/" className={styles.wordmark}>
                dwh<span className={styles.dot}>.</span>
              </Link>
              <span
                className={styles.toySpark}
                data-obsidian-toy="asterisk"
                aria-hidden="true"
              >
                ✳
              </span>
            </div>

            <p className={styles.tagline}>
              Built with curiosity, code, and one autonomous cat.
            </p>

            <p className={styles.attribution}>
              Harshit Dwivedi — Independent developer in India. Operating under
              the personal identity DWH.
            </p>

            <a href="#world" className={styles.backTop}>
              Back to top ↑
            </a>
          </div>

          <nav className={styles.navCol} aria-label="Footer navigation">
            <h2 className={styles.colTitle}>Explore</h2>
            <ul className={styles.linkList}>
              {SITE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.navItemLink}>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.linksCol}>
            <h2 className={styles.colTitle}>Connect</h2>
            <ul className={styles.linkList}>
              {EXTERNAL_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={styles.navItemLink}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                  >
                    <span>{item.label}</span>
                    <span className={styles.navIndex}>{item.tag}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>
            © {new Date().getFullYear()} Harshit Dwivedi (DWH) · Personal
            portraits &amp; artwork: All Rights Reserved
          </span>
          <div className={styles.bottomLinks}>
            <Link href="/legal#licensing">Licensing &amp; Legal</Link>
            <span aria-hidden="true">·</span>
            <span>No tracking cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
