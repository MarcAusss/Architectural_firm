'use client';

import Link from 'next/link';
import { useState } from 'react';
import Reveal from '../Reveal';
import { services } from '../../data/site';

export default function HomeServices() {
  const [openItem, setOpenItem] = useState<number | null>(null);

  return (
    <section className='services section-shell' id='services'>
      <Reveal>
        <h2>Services</h2>
        <Link className='text-link services-link' href='/Services'>All services <span>↗</span></Link>
      </Reveal>
      <Reveal className='service-list'>
        {services.map((service, index) => (
          <div key={service.title} className={`service-item ${openItem === index ? 'is-open' : ''}`}>
            <button
              type='button'
              onClick={() => setOpenItem(openItem === index ? null : index)}
              aria-expanded={openItem === index}
              aria-controls={`service-${index}`}
            >
              <span>{service.title}</span><i aria-hidden='true' />
            </button>
            <div className='service-answer' id={`service-${index}`}>
              <p>{service.description}</p>
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
