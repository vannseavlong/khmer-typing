import type { Metadata } from 'next';
import './globals.css';

const SITE_URL = 'https://khmer-typing-lime.vercel.app';
const TITLE = 'Khmer Typing Practice';
const DESCRIPTION =
  'Learn to type Khmer Unicode with confidence. Real-time character feedback, a visual finger-guided keyboard, coeng cluster breakdowns, and live WPM/accuracy tracking for Windows and Mac layouts.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s · ${TITLE}`,
  },
  description: DESCRIPTION,
  keywords: [
    'Khmer typing',
    'Khmer Unicode keyboard',
    'type Khmer',
    'Khmer typing practice',
    'coeng cluster',
    'WPM trainer',
    'Cambodian keyboard layout',
  ],
  authors: [{ name: 'Vann Seavlong' }],
  creator: 'Vann Seavlong',
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: TITLE,
    title: TITLE,
    description: DESCRIPTION,
    locale: 'en_US',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/opengraph-image'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="km" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Khmer:wght@400;500;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
