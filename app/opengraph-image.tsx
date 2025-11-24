import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Desyn Agency - Digital Alchemy';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#050505',
          color: 'white',
        }}
      >
        {/* Background Grain Pattern (Simulated via CSS for OG) */}
        <div style={{
           display: 'flex',
           fontSize: 180,
           fontFamily: 'sans-serif',
           fontWeight: 900,
           letterSpacing: '-10px',
           lineHeight: 0.8,
           textTransform: 'uppercase',
        }}>
          Desyn
        </div>
        <div style={{
           display: 'flex',
           fontSize: 30,
           fontFamily: 'monospace',
           letterSpacing: '10px',
           textTransform: 'uppercase',
           marginTop: 40,
           opacity: 0.5
        }}>
          Digital Alchemy
        </div>
      </div>
    ),
    { ...size }
  );
}