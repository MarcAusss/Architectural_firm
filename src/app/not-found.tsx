import Image from 'next/image';
import Link from 'next/link';
import Mainfooter from './components/footer';
import Navbar from './components/navbar';

export default function NotFound() {
  return (
    <main className='not-found-page'>
      <Navbar />
      <section className='not-found-hero section-shell'>
        <div className='not-found-heading'>
          <p>(Page not found)</p>
          <span aria-hidden='true'>404</span>
        </div>
        <div className='not-found-grid'>
          <div className='not-found-image' data-image-reveal>
            <Image src='/img/image-4.png' alt='GrandArch interior study' fill priority sizes='(max-width: 700px) 100vw, 50vw' />
          </div>
          <div className='not-found-copy'>
            <h1>This space<br />doesn’t exist.</h1>
            <p>The page may have moved, the address may be incomplete, or the project is no longer published.</p>
            <div>
              <Link href='/'>Return home <span>↗</span></Link>
              <Link href='/Projects'>Explore projects <span>↗</span></Link>
            </div>
          </div>
        </div>
      </section>
      <Mainfooter />
    </main>
  );
}
