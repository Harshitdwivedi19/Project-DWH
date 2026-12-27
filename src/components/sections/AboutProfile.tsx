'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from '../../app/about/about.module.css';

const SECTIONS = [
  { id: 'intro', label: '01 / Introduction' },
  { id: 'experience', label: '02 / Experience' },
  { id: 'education', label: '03 / Education' },
  { id: 'certifications', label: '04 / Certifications' },
  { id: 'projects', label: '05 / Projects' },
  { id: 'languages', label: '06 / Languages & Links' },
];

const EXPERIENCE = [
  {
    id: 'imbibe',
    period: 'Jul 2024 – Sep 2024 · 3 months',
    role: 'Data Science Intern',
    org: 'Imbibe Technologies Private Limited · Karnal, Haryana, India',
    summary:
      'Applied statistical analysis and machine learning workflows to practical datasets during an on-site internship.',
  },
  {
    id: 'imarticus',
    period: 'Jul 2023 – Aug 2023 · 2 months',
    role: 'Data Scientist & Data Science Specialist',
    org: 'Imarticus Learning',
    summary:
      'Built predictive modeling pipelines in Python, analyzed structured datasets, created visualizations in Microsoft Power BI, and evaluated models using statistical methods.',
  },
  {
    id: 'trainity',
    period: 'May 2023 – Jul 2023 · 3 months',
    role: 'Data Analyst (Virtual Internship)',
    org: 'Trainity · India',
    summary:
      'Analyzed datasets and extracted structured insights using Python, SQL, Excel, PowerPoint, and statistical methods.',
  },
];

const CERTIFICATIONS = [
  'Data Science Essentials With Python (Cisco)',
  'Certified Data Scientist',
  'Python Master Class',
  'Programming in C++',
  'Certified Programming',
];

export default function AboutProfile() {
  const [activeExp, setActiveExp] = useState<string>('imbibe');

  return (
    <div className={styles.profileGrid}>
      <nav className={styles.stickyIndex} aria-label="Profile sections">
        {SECTIONS.map((s) => (
          <a key={s.id} href={`#${s.id}`} className={styles.indexLink}>
            {s.label}
          </a>
        ))}
      </nav>

      <div className={styles.sections}>
        <section id="intro" className={styles.docSection}>
          <span className="editorial-label">01 / Professional Introduction</span>
          <h2>Independent developer, grounded in AI.</h2>
          <p>
            I&apos;m Harshit Dwivedi, a developer and data scientist based in
            India. After completing my BTech in Computer Science Engineering with
            a focus on AI and data science, I am pursuing a Master of
            Engineering in Artificial Intelligence at Chandigarh University.
          </p>
          <p>
            I work independently under the name DWH, building web applications,
            machine learning models, and automation tools from start to finish.
          </p>
        </section>

        <section id="experience" className={styles.docSection}>
          <span className="editorial-label">02 / Experience</span>
          <h2>Career timeline.</h2>
          <div className={styles.timeline} role="list" aria-label="Experience timeline">
            {EXPERIENCE.map((item) => {
              const isActive = activeExp === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.timelineItem} ${isActive ? styles.timelineItemActive : ''}`}
                  onClick={() => setActiveExp(item.id)}
                  aria-expanded={isActive}
                >
                  <div className={styles.timelineTop}>
                    <span>{item.role}</span>
                    <span className="editorial-label">{item.period}</span>
                  </div>
                  <div style={{ fontSize: '14px', marginTop: '4px', color: 'var(--text-light-section-secondary)' }}>
                    {item.org}
                  </div>
                  {isActive && <p className={styles.timelineDetail}>{item.summary}</p>}
                </button>
              );
            })}
          </div>
        </section>

        <section id="education" className={styles.docSection}>
          <span className="editorial-label">03 / Education</span>
          <h2>Academic background.</h2>
          <div className={styles.eduList}>
            <div className={styles.eduItem}>
              <div className={styles.timelineTop}>
                <span>Chandigarh University</span>
                <span className="editorial-label">Jul 2025 – Jun 2027</span>
              </div>
              <p>Master of Engineering, Artificial Intelligence</p>
            </div>
            <div className={styles.eduItem}>
              <div className={styles.timelineTop}>
                <span>Panipat Institute of Engineering and Technology (Kurukshetra University)</span>
                <span className="editorial-label">Oct 2021 – Jun 2025</span>
              </div>
              <p>
                Bachelor of Technology (BTech), Computer Science Engineering
                (Artificial Intelligence &amp; Data Science)
              </p>
            </div>
            <div className={styles.eduItem}>
              <div className={styles.timelineTop}>
                <span>Central Board of Secondary Education</span>
                <span className="editorial-label">High School</span>
              </div>
              <p>High School Diploma, Science</p>
            </div>
          </div>
        </section>

        <section id="certifications" className={styles.docSection}>
          <span className="editorial-label">04 / Certifications &amp; Core Tools</span>
          <h2>Verified credentials.</h2>
          <div className={styles.skillGroups}>
            <div className={styles.skillGroup}>
              <h3>Certifications</h3>
              <ul className={styles.skillList}>
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </div>
            <div className={styles.skillGroup}>
              <h3>Core Tools &amp; Focus</h3>
              <p>
                Python, Scikit-Learn, NumPy, MySQL, SQL, Power BI, C++, and
                applied machine learning—paired with the web architecture best
                suited to each product.
              </p>
            </div>
          </div>
        </section>

        <section id="projects" className={styles.docSection}>
          <span className="editorial-label">05 / Projects</span>
          <h2>Selected GitHub work.</h2>
          <p>
            Alongside this portfolio and the Obsidian runtime, my public
            repositories include <strong>Scenesmith</strong> (deterministic 3D
            video generation), <strong>sentient-A</strong> (on-device English,
            Hindi, and Hinglish sentiment analysis), <strong>XAI-IDS</strong>{' '}
            (explainable IoT intrusion detection), and{' '}
            <strong>FoodVision 1.0</strong> (computer vision with local LLM
            dietary summaries).
          </p>
          <p>
            There is much more that I have worked on, and I want to work on
            more—across web systems, applied AI, and automation. See the{' '}
            <Link href="/work" style={{ fontWeight: 600 }}>Work page</Link> or
            my{' '}
            <a
              href="https://github.com/Harshitdwivedi19"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontWeight: 600 }}
            >
              GitHub profile ↗
            </a>{' '}
            for more.
          </p>
        </section>

        <section id="languages" className={styles.docSection}>
          <span className="editorial-label">06 / Languages &amp; Links</span>
          <h2>Connect directly.</h2>
          <p>
            <strong>Languages:</strong> English (Native or Bilingual), Hindi
            (Native or Bilingual)
          </p>
          <p>
            <strong>GitHub:</strong>{' '}
            <a
              href="https://github.com/Harshitdwivedi19"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontWeight: 600 }}
            >
              github.com/Harshitdwivedi19 ↗
            </a>
          </p>
          <p>
            <strong>LinkedIn:</strong>{' '}
            <a
              href="https://www.linkedin.com/in/harshitdwivedi095/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontWeight: 600 }}
            >
              linkedin.com/in/harshitdwivedi095 ↗
            </a>
          </p>
          <p>
            <strong>Email:</strong>{' '}
            <a href="mailto:dharshit1909@gmail.com" style={{ fontWeight: 600 }}>
              dharshit1909@gmail.com
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
