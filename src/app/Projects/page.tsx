import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Mainfooter from '../components/footer';
import Navbar from '../components/navbar';
import Reveal from '../components/Reveal';
import { projects } from '../data/site';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Selected architecture and interior design work by GrandArch Design Studio.',
};

export default function ProjectsPage() {
  return (
    <main>
      <Navbar />
      <header className='inner-hero projects-hero'>
        <p className='eyebrow'>Selected portfolio</p>
        <h1>Projects shaped by<br /><em>place and purpose.</em></h1>
      </header>
      <section className='projects-collage-index section-shell' id='project-grid'>
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 90} className={`index-project index-project-${index + 1}`}>
            <Link href={`/Projects/${project.slug}`} className='project-card'>
              <span className='project-image'>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes={index === 0 ? '(max-width: 700px) 100vw, 65vw' : '(max-width: 700px) 100vw, 42vw'}
                />
                <span className='project-index'>0{index + 1}</span>
              </span>
              <div className='project-meta'>
                <h2>{project.title} <span>↗</span></h2>
                <p>{project.category} · {project.location}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </section>
      <Mainfooter />
    </main>
  );
}
