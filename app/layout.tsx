import type { Metadata } from 'next';
import '@fontsource/barlow-condensed/500.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource-variable/manrope';
import '@fontsource/ibm-plex-mono/400.css';
import './globals.css';

const deploymentHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(
    deploymentHost ? `https://${deploymentHost}` : 'http://localhost:3000',
  ),
  title: 'Inab Denims — Denim is only the start',
  description:
    'Inab Denims develops character-rich denim from yarn strategy to final hand-feel for fashion labels around the world.',
  openGraph: {
    title: 'Inab Denims — Denim is only the start',
    description:
      'Character-rich denim developed from yarn strategy to final hand-feel.',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1536,
        height: 1024,
        alt: 'Inab Denims — Denim is only the start',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Inab Denims — Denim is only the start',
    description:
      'Character-rich denim developed from yarn strategy to final hand-feel.',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
