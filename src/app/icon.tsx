import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #6366f1 0%, #14b8a6 100%)',
          borderRadius: 8,
        }}
      >
        <div
          style={{
            color: 'white',
            fontSize: 12,
            fontWeight: 800,
            fontFamily: 'system-ui, sans-serif',
          }}
        >
          CS
        </div>
      </div>
    ),
    { ...size },
  );
}
