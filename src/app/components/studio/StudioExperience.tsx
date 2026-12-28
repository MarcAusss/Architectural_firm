'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Mainfooter from '../footer';
import Navbar from '../navbar';
import Reveal from '../Reveal';
import EnquiryPanel from './EnquiryPanel';

const disciplines = [
  ['01', 'Architecture', 'Site-responsive homes and spaces developed from concept through detailed design.'],
  ['02', 'Interior design', 'Material, light, furniture, and detail considered as one continuous spatial experience.'],
  ['03', 'Planning', 'Clear, resilient frameworks balancing built form, landscape, movement, and future growth.'],
  ['04', 'Visualization', 'Atmospheric imagery that makes proportion, material, and character tangible before construction.'],
];

export default function StudioExperience() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    const open = () => setEnquiryOpen(true);
    window.addEventListener('open-enquiry', open);
    return () => window.removeEventListener('open-enquiry', open);
  }, []);

  return (
    <main className='studio-page'>
      <Navbar />
      <header className='studio-hero section-shell'>
        <div className='studio-wordmark' aria-label='GrandArch'>{'GRANDARCH'.split('').map((letter, index) => <span key={index} style={{ '--letter-index': 8 - index } as React.CSSProperties}>{letter}</span>)}</div>
        <div className='studio-hero-row'>
          <p>(About our studio)</p>
          <div className='studio-hero-image image-reveal' data-image-reveal><Image src='/img/image 15.png' alt='Contemporary tropical residence designed in the Philippines' fill priority sizes='(max-width: 767px) 100vw, 80vw' /></div>
          <p>(Scroll to explore)</p>
        </div>
        <Reveal className='studio-statement'><h1>We create thoughtful spaces shaped by people, place, and the changing qualities of light.</h1></Reveal>
      </header>

      <section className='ethos section-shell'>
        <Reveal className='ethos-portrait image-reveal'><span data-image-reveal><Image src='/img/image-2.png' alt='Material and daylight study' fill sizes='(max-width: 767px) 100vw, 25vw' /></span></Reveal>
        <Reveal className='ethos-landscape image-reveal' delay={100}><span data-image-reveal><Image src='/img/image-5.png' alt='Warm contemporary interior' fill sizes='(max-width: 767px) 100vw, 66vw' /></span></Reveal>
        <div className='ethos-copy'><p className='studio-label'>(Design ethos)</p><Reveal><h2>Our work is grounded in climate, clear planning, and intuitive spatial flow. We resolve the rhythms of daily life through architecture that is purposeful, warm, and quietly enduring.</h2></Reveal></div>
      </section>

      <section className='practice-section section-shell'>
        <p className='studio-label'>(The practice)</p><h2>One studio.<br /><span>Many scales.</span></h2>
        <div className='practice-layout'>
          <div className='practice-image' data-image-reveal><Image src='/img/image (4).png' alt='GrandArch architectural work' fill sizes='(max-width: 767px) 100vw, 42vw' /></div>
          <div className='practice-list'>{disciplines.map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
        </div>
      </section>

      <section className='recognition section-shell'>
        <div><p className='studio-label'>(Recognition)</p><Reveal><p>Good work is measured first by how well it serves the people who inhabit it. Verified awards and publications will appear here when supplied by the studio.</p></Reveal></div>
        <Reveal className='recognition-image image-reveal'><span data-image-reveal><Image src='/img/image-1.png' alt='Layered interior and landscape' fill sizes='(max-width: 767px) 100vw, 66vw' /></span></Reveal>
      </section>

      <section className='studio-cta section-shell'>
        <p>Ready to shape a place of your own?</p><Reveal><h2>Focused on quality.<br />Driven by clarity.</h2></Reveal>
        <button type='button' onClick={() => setEnquiryOpen(true)}>Start a project <span>↗</span></button><Link href='/Contact'>Or visit the contact page</Link>
      </section>
      <Mainfooter />
      <EnquiryPanel open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </main>
  );
}
