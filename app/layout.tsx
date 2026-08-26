import type { Metadata } from 'next';
import '@fontsource/barlow-condensed/500.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource-variable/manrope';
import '@fontsource/ibm-plex-mono/400.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.inabdenim.com'),
  title: 'Inab Denims — Global textile sourcing',
  description:
    'Canada-based textile trading and sourcing partner for denim, suiting, and shirting across a trusted six-country mill network.',
  openGraph: {
    title: 'Inab Denims — Global textile sourcing',
    description:
      'Denim, suiting, and shirting sourced across India, Pakistan, China, Vietnam, Bangladesh, and Cambodia.',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1536,
        height: 1024,
        alt: 'Inab Denims — Global textile sourcing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Inab Denims — Global textile sourcing',
    description:
      'Denim, suiting, and shirting sourced through a trusted six-country mill network.',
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
