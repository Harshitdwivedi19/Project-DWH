import { ImageResponse } from 'next/og';

export const alt = 'DWH — Harshit Dwivedi, Independent Developer based in India';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

const DOT_ROWS = [
  '101001101010',
  '010110010101',
  '110010110010',
  '001101001101',
  '101100101011',
  '010011010100',
  '101010110101',
  '011001001010',
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#111318',
          color: '#FFFFFF',
          padding: '64px 72px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          position: 'relative',
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              fontSize: 44,
              fontWeight: 700,
              letterSpacing: '-0.04em',
            }}
          >
            <span>dwh</span>
            <span style={{ color: '#C8F36B' }}>.</span>
          </div>
          <div
            style={{
              fontSize: 18,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#C8F36B',
              display: 'flex',
            }}
          >
            Independent Developer · India
          </div>
        </div>

        {/* Center headline + subtle binary motif */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              maxWidth: 740,
            }}
          >
            <div
              style={{
                fontSize: 78,
                fontWeight: 700,
                lineHeight: 1.04,
                letterSpacing: '-0.035em',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <span>Thoughtful software,</span>
              <span style={{ color: '#C8F36B' }}>by design.</span>
            </div>
            <div
              style={{
                marginTop: 28,
                fontSize: 28,
                lineHeight: 1.4,
                color: '#E0E0E0',
                display: 'flex',
              }}
            >
              Harshit Dwivedi — digital experiences, software systems, and intelligent automation.
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              padding: '24px 28px',
              backgroundColor: '#1C2028',
              borderRadius: 16,
              border: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            {DOT_ROWS.map((row, r) => (
              <div
                key={r}
                style={{
                  display: 'flex',
                  gap: 10,
                  fontSize: 18,
                  fontFamily: 'monospace',
                  fontWeight: 700,
                }}
              >
                {row.split('').map((ch, c) => (
                  <span
                    key={c}
                    style={{
                      color:
                        (r + c) % 5 === 0 && ch === '1'
                          ? '#C8F36B'
                          : ch === '1'
                            ? '#FFFFFF'
                            : '#4A505E',
                    }}
                  >
                    {ch}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom accent bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            width: '100%',
          }}
        >
          <div
            style={{
              width: 96,
              height: 4,
              backgroundColor: '#C8F36B',
              display: 'flex',
            }}
          />
          <div
            style={{
              fontSize: 18,
              color: '#E0E0E0',
              letterSpacing: '0.04em',
              display: 'flex',
            }}
          >
            dharshit1909@gmail.com
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
