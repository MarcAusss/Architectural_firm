'use client';

import Image from 'next/image';
import { useState } from 'react';

const testimonials = [
  { id: 1, description: 'GrandArch translated our ideas into a home that feels calm, considered, and entirely our own.', name: 'Residential Client', type: 'Private Residence', image: '/img/image-1.png' },
  { id: 2, description: 'The team brought clarity to every decision and maintained a strong design vision throughout.', name: 'Interior Design Client', type: 'Interior Project', image: '/img/image.png' },
  { id: 3, description: 'Every space was handled with care, from the planning down to the smallest material detail.', name: 'Private Client', type: 'Residential Project', image: '/img/image-3.png' },
  { id: 4, description: 'A thoughtful and collaborative process that gave us confidence from concept to completion.', name: 'Residential Client', type: 'Private Residence', image: '/img/image-4.png' },
  { id: 5, description: 'The finished space is warm, functional, and more distinctive than we had imagined.', name: 'Interior Design Client', type: 'Interior Project', image: '/img/image-5.png' },
  { id: 6, description: 'GrandArch balanced practical requirements with an elegant architectural response.', name: 'Private Client', type: 'Architecture Project', image: '/img/image-2.png' },
];

export default function HomeTestimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = testimonials.length;
  const testimonial = testimonials[currentSlide];
  const move = (direction: number) => {
    setCurrentSlide((value) => (value + direction + totalSlides) % totalSlides);
  };

  return (
    <div className='testimonial-editorial'>
      <div className='testimonial-visual'>
        <Image
          key={testimonial.image}
          src={testimonial.image}
          alt=''
          fill
          sizes='(max-width: 760px) 100vw, 56vw'
        />
        <div className='testimonial-visual-shade' />
        <p>Spaces made personal.</p>
        <span>{String(currentSlide + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}</span>
      </div>
      <div className='testimonial-content' aria-live='polite'>
        <p className='eyebrow'>Client stories</p>
        <span className='testimonial-mark' aria-hidden='true'>&ldquo;</span>
        <blockquote>{testimonial.description}</blockquote>
        <div className='testimonial-person'>
          <span className='testimonial-avatar'>
            <Image src={testimonial.image} alt='' fill sizes='56px' />
          </span>
          <div>
            <strong>{testimonial.name}</strong>
            <small>{testimonial.type}</small>
          </div>
        </div>
        <div className='testimonial-nav'>
          <button type='button' onClick={() => move(-1)} aria-label='Previous testimonial'>←</button>
          <span><i style={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }} /></span>
          <button type='button' onClick={() => move(1)} aria-label='Next testimonial'>→</button>
        </div>
      </div>
    </div>
  );
}
