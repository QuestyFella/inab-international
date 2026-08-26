import type { Metadata } from 'next';
import '@fontsource/barlow-condensed/500.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource-variable/manrope';
import '@fontsource/ibm-plex-mono/400.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.inabdenim.com'),
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: '/icon.svg',
  },
  title: 'INAB Denims — Global textile sourcing',
  description:
    'Canada-based textile sourcing for denim, suiting, and shirting, with documented quality control across a trusted six-country mill network.',
  openGraph: {
    title: 'INAB Denims — Global textile sourcing',
    description:
      'Denim, suiting, and shirting sourced across six countries with documented pre-shipment quality control.',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1536,
        height: 1024,
        alt: 'INAB Denims — Global textile sourcing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'INAB Denims — Global textile sourcing',
    description:
      'Global textile sourcing with documented quality control before shipment.',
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
