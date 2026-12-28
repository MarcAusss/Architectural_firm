import type { Metadata } from 'next';
import Mainfooter from '../components/footer';
import Navbar from '../components/navbar';
import Reveal from '../components/Reveal';
import { services } from '../data/site';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Architecture, interiors, master planning, design and build, and visualization services.',
};

export default function ServicesPage() {
  return (
    <main>
      <Navbar />
      <header className='inner-hero'>
        <p className='eyebrow'>What we do</p>
        <h1>Design from first idea<br />to <em>finished space.</em></h1>
      </header>
      <section className='services-page section-shell'>
        {services.map((service, index) => (
          <Reveal key={service.title} delay={index * 70}>
            <article>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </article>
          </Reveal>
        ))}
      </section>
      <Mainfooter />
    </main>
  );
}
