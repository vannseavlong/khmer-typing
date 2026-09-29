import { ImageResponse } from 'next/og';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const runtime = 'nodejs';
export const alt = 'Khmer Typing Practice — practice the Khmer Unicode keyboard with real-time feedback';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const FEATURES = ['5 Practice Levels', 'Live WPM & Accuracy', 'Coeng Cluster Breakdown', 'Windows & Mac Layouts'];

// Fetch a Google Font as a TrueType/WOFF buffer satori can embed. Requesting with an
// old-Chrome UA makes Google's CSS endpoint respond with legacy formats instead of
// woff2 (which satori can't parse). The response bundles one @font-face block per
// unicode-range subset — only the one after `/* latin */` covers plain ASCII text.
async function loadInter(weight: 400 | 700 | 800) {
  const css = await (
    await fetch(`https://fonts.googleapis.com/css2?family=Inter:wght@${weight}&display=swap`, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/41.0.2228.0 Safari/537.36',
      },
    })
  ).text();
  const latinBlock = css.split('/* latin */')[1] ?? css;
  const match = latinBlock.match(/src: url\(([^)]+)\) format\('(?:truetype|opentype|woff)'\)/);
  if (!match) throw new Error('font source not found');
  const fontRes = await fetch(match[1]);
  return fontRes.arrayBuffer();
}

export default async function Image() {
  const logoBuffer = readFileSync(join(process.cwd(), 'public', 'Me-logo-New.png'));
  const logoSrc = `data:image/png;base64,${logoBuffer.toString('base64')}`;

  let fonts: { name: string; data: ArrayBuffer; weight: 400 | 700 | 800; style: 'normal' }[] = [];
  try {
    const [regular, bold, extrabold] = await Promise.all([loadInter(400), loadInter(700), loadInter(800)]);
    fonts = [
      { name: 'Inter', data: regular, weight: 400, style: 'normal' },
      { name: 'Inter', data: bold, weight: 700, style: 'normal' },
      { name: 'Inter', data: extrabold, weight: 800, style: 'normal' },
    ];
  } catch {
    fonts = [];
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: 'linear-gradient(135deg, #0b1220 0%, #0f172a 60%, #111827 100%)',
          fontFamily: fonts.length ? 'Inter' : undefined,
          position: 'relative',
        }}
      >
        {/* subtle accent glow — single restrained hue per corner, not a rainbow */}
        <div
          style={{
            position: 'absolute',
            top: -140,
            left: -140,
            width: 420,
            height: 420,
            borderRadius: 420,
            background: 'radial-gradient(circle, rgba(79,140,255,0.20) 0%, rgba(79,140,255,0) 70%)',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -160,
            right: -100,
            width: 460,
            height: 460,
            borderRadius: 460,
            background: 'radial-gradient(circle, rgba(245,158,11,0.14) 0%, rgba(245,158,11,0) 70%)',
            display: 'flex',
          }}
        />

        {/* header row: logo + wordmark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <img
            src={logoSrc}
            width={64}
            height={64}
            alt=""
            style={{ borderRadius: 16, objectFit: 'cover' }}
          />
          <span style={{ fontSize: 24, fontWeight: 700, color: '#cbd5e1', letterSpacing: -0.2 }}>
            Vann Seavlong
          </span>
        </div>

        {/* main content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 920 }}>
          <span
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: '#60a5fa',
              letterSpacing: 3,
              textTransform: 'uppercase',
            }}
          >
            Web App · Portfolio Project
          </span>
          <span style={{ fontSize: 68, fontWeight: 800, color: '#f8fafc', lineHeight: 1.08, letterSpacing: -1.5 }}>
            Khmer Typing Practice
          </span>
          <span style={{ fontSize: 26, fontWeight: 400, color: '#94a3b8', lineHeight: 1.5 }}>
            Real-time character feedback, a finger-guided keyboard, and WPM
            tracking for learning the Khmer Unicode layout.
          </span>
        </div>

        {/* feature pills */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {FEATURES.map((f) => (
            <div
              key={f}
              style={{
                display: 'flex',
                padding: '10px 18px',
                borderRadius: 999,
                border: '1px solid rgba(148,163,184,0.35)',
                color: '#cbd5e1',
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              {f}
            </div>
          ))}
        </div>

        {/* footer url */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <span style={{ fontSize: 18, color: '#64748b', fontWeight: 700 }}>khmer-typing-lime.vercel.app</span>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
