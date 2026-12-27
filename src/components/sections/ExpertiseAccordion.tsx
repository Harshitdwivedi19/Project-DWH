'use client';

import { useState } from 'react';
import styles from './ExpertiseAccordion.module.css';

interface Discipline {
  id: string;
  title: string;
  summary: string;
}

const DISCIPLINES: Discipline[] = [
  {
    id: 'digital-experiences',
    title: 'Digital experiences',
    summary:
      'Responsive web interfaces built around readable typography, keyboard accessibility, and clear layout structure rather than generic templates.',
  },
  {
    id: 'software-engineering',
    title: 'Software engineering',
    summary:
      'Modular codebases where domain logic, state, and presentation stay separate, using the language and runtime that fit the problem.',
  },
  {
    id: 'intelligent-automation',
    title: 'Intelligent automation',
    summary:
      'Practical workflow automation and small local models, such as Obsidian’s browser-side decision policy.',
  },
  {
    id: 'cloud-infrastructure',
    title: 'Cloud infrastructure',
    summary:
      'Lean deployments, security headers, caching, and runtime isolation sized to what the application actually needs.',
  },
];

export default function ExpertiseAccordion() {
  const [openId, setOpenId] = useState<string | null>('digital-experiences');

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
    // Notify Obsidian environment sensor after CSS grid transition settles
    window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent('dwh:layout-change'));
    }, 320);
  };

  return (
    <div className={styles.list} data-obsidian-surface="accordion">
      {DISCIPLINES.map((item, idx) => {
        const isOpen = openId === item.id;
        const panelId = `expertise-panel-${item.id}`;
        const buttonId = `expertise-btn-${item.id}`;
        return (
          <div key={item.id} className={styles.item}>
            <button
              id={buttonId}
              type="button"
              className={styles.trigger}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(item.id)}
            >
              <span className={styles.index}>0{idx + 1}</span>
              <span className={styles.title}>{item.title}</span>
              <span
                className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`${styles.panelWrapper} ${isOpen ? styles.panelOpen : ''}`}
            >
              <div className={styles.panelInner}>
                <div className={styles.panelContent}>
                  <p>{item.summary}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
