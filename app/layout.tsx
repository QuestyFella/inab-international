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
  title: 'Inab Denims — Global denim sourcing',
  description:
    'International textile trading and sourcing partner connecting buyers with trusted denim mills, quality control, and reliable delivery.',
  openGraph: {
    title: 'Inab Denims — Global denim sourcing',
    description:
      'Premium denim sourced through trusted mills, with quality control and reliable delivery.',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1536,
        height: 1024,
        alt: 'Inab Denims — Global denim sourcing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Inab Denims — Global denim sourcing',
    description:
      'Premium denim sourced through trusted mills, with quality control and reliable delivery.',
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
