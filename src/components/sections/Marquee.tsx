import styles from './Marquee.module.css';

const DEFAULT_PHRASES = [
  'DESIGN',
  'CODE',
  'AUTOMATION',
  'INDEPENDENT BY DESIGN',
];

export default function Marquee({
  phrases = DEFAULT_PHRASES,
  ariaLabel = 'Core disciplines',
}: {
  phrases?: string[];
  ariaLabel?: string;
}) {
  return (
    <div className={styles.band} aria-label={ariaLabel} data-obsidian-surface="marquee">
      <div className={styles.track}>
        {[0, 1, 2, 3].map((repeat) => (
          <span key={repeat} className={styles.item} aria-hidden={repeat > 0}>
            {phrases.map((phrase, idx) => (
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
