import styles from './Marquee.module.css';

const PHRASES = [
  'DESIGN',
  'CODE',
  'AUTOMATION',
  'INDEPENDENT BY DESIGN',
];

export default function Marquee() {
  return (
    <div className={styles.band} aria-label="Core disciplines" data-obsidian-surface="marquee">
      <div className={styles.track}>
        {[0, 1, 2, 3].map((repeat) => (
          <span key={repeat} className={styles.item} aria-hidden={repeat > 0}>
            {PHRASES.map((phrase, idx) => (
              <span key={`${repeat}-${idx}`} className={styles.item}>
                <span>{phrase}</span>
                <span
                  className={styles.asterisk}
                  data-obsidian-toy={repeat === 0 ? 'asterisk' : undefined}
                  aria-hidden="true"
                >
                  ✳
                </span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
