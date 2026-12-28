import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Mainfooter from '../../components/footer';
import Navbar from '../../components/navbar';
import Reveal from '../../components/Reveal';
import { projects } from '../../data/site';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary, images: [project.image] },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main>
      <Navbar />
      <header className='project-detail-hero'>
        <Image src={project.image} alt={project.title} fill priority sizes='100vw' />
        <div className='project-detail-shade' />
        <div className='project-detail-title'>
          <p>{project.category} · {project.year}</p>
          <h1>{project.title}</h1>
        </div>
      </header>

      <section className='project-case-intro section-shell'>
        <div>
          <p className='eyebrow'>Project overview</p>
          <h2>{project.summary}</h2>
        </div>
        <dl>
          <div><dt>Location</dt><dd>{project.location}</dd></div>
          <div><dt>Scope</dt><dd>{project.scope}</dd></div>
          <div><dt>Status</dt><dd>{project.status}</dd></div>
          <div><dt>Year</dt><dd>{project.year}</dd></div>
        </dl>
      </section>

      <Reveal className='project-narrative section-shell'>
        <p className='eyebrow'>Design approach</p>
        <p>{project.description}</p>
      </Reveal>

      <section className='project-gallery section-shell' aria-label={project.title + ' gallery'}>
        {project.gallery.map((image, index) => (
          <Reveal key={image} className={index === 0 ? 'wide' : ''}>
            <figure>
              <Image
                src={image}
                alt={project.title + ': ' + project.captions[index]}
                width={1600}
                height={1100}
                sizes={index === 0 ? '92vw' : '(max-width: 700px) 92vw, 46vw'}
              />
              <figcaption>{String(index + 1).padStart(2, '0')} — {project.captions[index]}</figcaption>
            </figure>
          </Reveal>
        ))}
      </section>

      <section className='next-project-feature'>
        <Link href={'/Projects/' + nextProject.slug}>
          <Image src={nextProject.image} alt='' fill sizes='100vw' />
          <span className='project-detail-shade' />
          <span className='next-project-copy'><small>Next project</small>{nextProject.title} ↗</span>
        </Link>
      </section>
      <Mainfooter />
    </main>
  );
}
