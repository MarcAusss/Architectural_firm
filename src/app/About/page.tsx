import type { Metadata } from 'next';
import StudioExperience from '../components/studio/StudioExperience';

export const metadata: Metadata = {
  title: 'Studio',
  description: 'Discover the collaborative, climate-aware design approach of GrandArch Design Studio in Manila.',
  openGraph: { title: 'The Studio | GrandArch', description: 'Architecture grounded in light, place, and everyday life.', images: ['/img/image-3.png'] },
};

export default function AboutPage() { return <StudioExperience />; }
