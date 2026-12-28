'use client';

import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => setReady(true), 1590);
    const fallback = window.setTimeout(() => setReady(true), 3200);
    return () => { clearTimeout(timer); clearTimeout(fallback); document.body.style.overflow = previous; };
  }, []);

  useEffect(() => {
    if (ready) document.body.style.overflow = '';
  }, [ready]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 0.8, smoothWheel: true });
    const update = (time: number) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(update); lenis.destroy(); };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.fromTo(element, { yPercent: 18, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: element, start: 'top 84%', once: true } });
      });
      gsap.utils.toArray<HTMLElement>('[data-image-reveal]').forEach((element) => {
        const image = element.querySelector('img');
        if (!image) return;
        gsap.fromTo(image, { scale: 1.06 }, { scale: 1, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: element, start: 'top 90%', once: true } });
      });
      ScrollTrigger.refresh();
    });
    return () => context.revert();
  }, [pathname, ready]);

  return (
    <>
      <div className={`global-loader ${ready ? 'is-complete' : ''}`} aria-hidden='true'>
        <div><span>GrandArch</span><span>GrandArch</span></div><i />
      </div>
      {children}
    </>
  );
}
