'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const slides = [
  { type: 'video', src: '/video/Architectural animation for the residence in New Zealand ｜ 3D Visualization for Lamont&Co and JASMAX.mp4', title: 'Residence in landscape' },
  { type: 'image', src: '/img/Group 8.png', title: 'Manila residence' },
  { type: 'image', src: '/img/image 15.png', title: 'Interiors in light' },
];

export default function HomeLanding() {
  const [active, setActive] = useState(0);
  const [manualPaused, setManualPaused] = useState(false);
  const [systemPaused, setSystemPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const paused = manualPaused || systemPaused || reducedMotion;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(media.matches);
    const syncVisibility = () => setSystemPaused(document.hidden);
    syncMotion();
    syncVisibility();
    media.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      media.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (active === 0 && !paused) video.play().catch(() => undefined);
    else video.pause();
  }, [active, paused]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % slides.length), 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const move = (direction: number) => setActive((value) => (value + direction + slides.length) % slides.length);

  return (
    <section className='hero' aria-label='GrandArch featured work'>
      <div className='hero-media' aria-hidden='true'>
        <video ref={videoRef} className={`hero-slide ${active === 0 ? 'is-active' : ''}`} src={slides[0].src} poster='/img/Group 8.png' autoPlay={!reducedMotion} loop muted playsInline preload='metadata' />
        {slides.slice(1).map((slide, index) => (
          <div key={slide.src} className={`hero-slide ${active === index + 1 ? 'is-active' : ''}`}>
            <Image src={slide.src} alt='' fill sizes='100vw' priority={index === 0} />
          </div>
        ))}
      </div>
      <div className='hero-shade' />
      <div className='hero-copy'>
        <h1>Spaces shaped<br />by <em>light.</em></h1>
        <Link className='text-link light' href='/Projects'>Explore projects <span>↘</span></Link>
      </div>
      <div className='hero-controls refined-hero-controls' aria-label='Hero slider controls'>
        <div className='hero-slide-meta'>
          <span>{String(active + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
          <strong>{slides[active].title}</strong>
        </div>
        <span className='hero-progress'><i style={{ width: `${((active + 1) / slides.length) * 100}%` }} /></span>
        <div className='hero-buttons'>
          <button type='button' onClick={() => move(-1)} aria-label='Previous slide'>←</button>
          <button type='button' onClick={() => move(1)} aria-label='Next slide'>→</button>
          <button type='button' className='pause' onClick={() => setManualPaused((value) => !value)} aria-label={manualPaused ? 'Play slideshow' : 'Pause slideshow'} aria-pressed={manualPaused}>
            {manualPaused ? '▶' : 'Ⅱ'}
          </button>
        </div>
      </div>
    </section>
  );
}
