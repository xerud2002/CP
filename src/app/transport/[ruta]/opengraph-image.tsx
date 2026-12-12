import { ImageResponse } from 'next/og';

export const alt = 'Transport România - Europa | Curierul Perfect';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({
  params,
}: {
  params: Promise<{ ruta: string }>;
}) {
  const { ruta } = await params;
  const destination = ruta
    .replace(/^romania-/, '')
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px',
        background: '#0f172a',
        color: 'white',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ color: '#fb923c', fontSize: 32, fontWeight: 700 }}>CURIERUL PERFECT</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ color: '#cbd5e1', fontSize: 30 }}>Transport România - {destination}</div>
        <div style={{ color: '#f97316', fontSize: 64, fontWeight: 700 }}>Găsește transportatori</div>
      </div>
      <div style={{ color: '#94a3b8', fontSize: 26 }}>Colete · Mobilă · Persoane · Transport special</div>
    </div>,
    size,
  );
}
