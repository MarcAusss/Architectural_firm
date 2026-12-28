import Image from 'next/image';
import Link from 'next/link';
import Reveal from '../Reveal';
import { projects } from '../../data/site';

export default function ProjectLanding() {
  return (
    <section className='selected-work section-shell' id='projects'>
      <Reveal className='section-heading-row'>
        <div>
          <p className='eyebrow'>A selection of spaces</p>
          <h2>Selected work</h2>
        </div>
        <Link className='text-link' href='/Projects'>View all projects <span>↗</span></Link>
      </Reveal>
      <div className='home-project-collage'>
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 100} className={`collage-project collage-project-${index + 1}`}>
            <Link className='project-card' href={`/Projects/${project.slug}`}>
              <span className='project-image'>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes={index === 0 ? '(max-width: 700px) 100vw, 60vw' : '(max-width: 700px) 100vw, 40vw'}
                />
                <span className='project-index'>0{index + 1}</span>
              </span>
              <div className='project-meta'>
                <h3>{project.title} <span>↗</span></h3>
                <p>{project.category} · {project.location}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
