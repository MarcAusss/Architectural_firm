import Image from 'next/image';
import Link from 'next/link';
import Reveal from '../Reveal';

export default function HomeAbout() {
  return (
    <section className='studio section-shell' id='studio'>
      <Reveal className='studio-image'>
        <Image
          src='/img/image 16.png'
          alt='GrandArch architectural studio model'
          fill
          sizes='(max-width: 900px) 100vw, 60vw'
        />
      </Reveal>
      <Reveal className='studio-copy'>
        <p className='eyebrow'>The studio</p>
        <h2>
          We design for the<br />
          way people live,<br />
          and the places they<br />
          call <em>home.</em>
        </h2>
        <Link className='text-link' href='/About'>About us <span>↗</span></Link>
      </Reveal>
    </section>
  );
}
