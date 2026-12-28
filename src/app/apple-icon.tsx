import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#111318',
          color: '#FFFFFF',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          fontSize: 64,
          fontWeight: 700,
          letterSpacing: '-0.05em',
          borderRadius: 34,
        }}
      >
        <span>dwh</span>
        <span style={{ color: '#C8F36B' }}>.</span>
      </div>
    ),
    {
      ...size,
    }
  );
}
