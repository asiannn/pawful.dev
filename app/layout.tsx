import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { BootlegMotion } from './_components/motion';
import { SITE } from '@/lib/site';
import './globals.css';
import './portal.css';
import './bootleg.css';

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const instrument = Instrument_Serif({
  variable: '--font-instrument',
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  variable: '--font-jetbrains',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
  openGraph: {
    type: 'website',
    siteName: `${SITE.domain} (bootleg)`,
    title: `${SITE.person.name} — BOOTLEG EDITION`,
    description: SITE.description,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#07060b',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${instrument.variable} ${jetbrains.variable}`}>
      <body>
        <div className="tg-site">
          <div className="field" aria-hidden="true">
            <div className="blob b1" />
            <div className="blob b2" />
            <div className="blob b3" />
            <div className="grid" />
            <div className="grain" />
            <div className="vignette" />
          </div>
          <div className="bootleg-watermark" aria-hidden="true">
            <span>BOOTLEG</span>
          </div>
          {children}
          <BootlegMotion />
        </div>
      </body>
    </html>
  );
}
