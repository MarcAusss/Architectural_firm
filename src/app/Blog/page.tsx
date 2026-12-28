import type { Metadata } from 'next';
import Blog from '../components/blogpage/blog';

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Studio notes on architecture, materials, daylight, and the design process.',
  openGraph: {
    title: 'GrandArch Journal',
    description: 'Notes on architecture, materials, and process.',
    images: ['/img/image-4.png'],
  },
};

export default function BlogPage() {
  return <Blog />;
}
