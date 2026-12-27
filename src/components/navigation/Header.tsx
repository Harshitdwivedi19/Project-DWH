'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About me' },
  { href: '/legal', label: 'Legal' },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);
    if (pathname === '/') {
      const target = document.getElementById('contact');
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className={styles.header} data-obsidian-surface="header">
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.wordmark} aria-label="DWH — Home">
          dwh<span className={styles.dot}>.</span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/#contact"
            className={styles.contactCta}
            onClick={handleContactClick}
          >
            Contact
          </Link>
        </nav>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      <div
        id="mobile-navigation-drawer"
        className={`${styles.mobileDrawer} ${menuOpen ? styles.mobileDrawerOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className={styles.mobileTop}>
          <Link
            href="/"
            className={styles.wordmark}
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            dwh<span className={styles.dot}>.</span>
          </Link>
          <button
            type="button"
            className={styles.menuButton}
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            Close
          </button>
        </div>

        <nav className={styles.mobileLinks} aria-label="Mobile navigation">
          {NAV_ITEMS.map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.mobileLink}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              <span>{item.label}</span>
              <span className={styles.mobileLinkIndex}>0{idx + 1}</span>
            </Link>
          ))}
          <Link
            href="/#contact"
            className={styles.mobileLink}
            tabIndex={menuOpen ? 0 : -1}
            onClick={handleContactClick}
          >
            <span>Contact</span>
            <span className={styles.mobileLinkIndex}>05</span>
          </Link>
        </nav>

        <div className={styles.mobileMeta}>
          <span className="editorial-label">Harshit Dwivedi · Independent Developer</span>
          <span>dharshit1909@gmail.com</span>
        </div>
      </div>
    </header>
  );
}
