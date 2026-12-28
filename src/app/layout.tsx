import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import MotionProvider from './components/MotionProvider';
import { getSiteUrl } from './lib/site-url';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'GrandArch Design Studio', template: '%s | GrandArch Design Studio' },
  description: 'Architecture and interior design studio based in Manila, Philippines.',
  openGraph: {
    title: 'GrandArch Design Studio',
    description: 'Architecture and interiors grounded in light, place, and the way people live.',
    type: 'website',
    images: ['/img/Group 8.png'],
  },
  twitter: { card: 'summary_large_image' },
  manifest: '/manifest.webmanifest',
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' id='top'>
      <body className={`${geistSans.variable} antialiased`}><MotionProvider>{children}</MotionProvider></body>
    </html>
  );
}
