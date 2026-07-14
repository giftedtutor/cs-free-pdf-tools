import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

export const alt = `${site.name} — Free Online PDF Tools`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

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
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 45%, #312e81 100%)',
          padding: '64px 72px',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #6366f1 0%, #14b8a6 100%)',
              color: 'white',
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            CS
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ color: 'white', fontSize: 36, fontWeight: 800 }}>{site.name}</div>
            <div style={{ color: '#94a3b8', fontSize: 20, marginTop: 4 }}>
              Free · Private · Browser-based
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              color: 'white',
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.15,
              maxWidth: 900,
            }}
          >
            Merge, Split, Compress & Convert PDFs Online
          </div>
          <div style={{ color: '#cbd5e1', fontSize: 26, maxWidth: 820, lineHeight: 1.4 }}>
            21 free PDF tools. Files never leave your device. No signup required.
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12 }}>
          {['Merge PDF', 'Split PDF', 'Compress PDF', 'PDF Converter'].map(label => (
            <div
              key={label}
              style={{
                display: 'flex',
                alignItems: 'center',
                borderRadius: 999,
                border: '1px solid rgba(148,163,184,0.35)',
                background: 'rgba(255,255,255,0.08)',
                color: '#e2e8f0',
                fontSize: 18,
                fontWeight: 600,
                padding: '10px 18px',
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
