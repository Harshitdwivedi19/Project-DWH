'use client';

import { useState } from 'react';
import styles from './ContactSection.module.css';

const EMAIL = 'dharshit1909@gmail.com';
const GMAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`;

export default function ContactSection() {
  const [status, setStatus] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus('Email address copied to clipboard.');
    } catch {
      setStatus('Clipboard unavailable. Please copy dharshit1909@gmail.com directly.');
    }
  };

  return (
    <section
      id="contact"
      className={`surface-lime ${styles.section}`}
      data-obsidian-surface="section"
    >
      <div className="container">
        <span className="editorial-label">05 / Direct Contact</span>
        <div className={styles.layout}>
          <div>
            <h2 className="h2-section" style={{ marginTop: '16px' }}>
              Have an idea?
              <br />
              <span className="font-serif-italic">Let&apos;s talk.</span>
            </h2>
            <a className={styles.emailLink} href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>

            <div className={styles.actions}>
              <a className="btn-dark" href={`mailto:${EMAIL}`}>
                Write an email ↗
              </a>
              <a
                className="btn-outline-dark"
                href={GMAIL_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Compose in Gmail ↗
              </a>
              <button
                type="button"
                className="btn-outline-dark"
                onClick={handleCopy}
              >
                Copy email
              </button>
            </div>
            <p className={styles.status} role="status" aria-live="polite">
              {status}
            </p>
          </div>

          <p className={styles.note}>
            If you have a web project, software problem, or automation idea in
            mind, write to me directly.
          </p>
        </div>
      </div>
    </section>
  );
}
