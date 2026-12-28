import Image from 'next/image';
import Link from 'next/link';
import Mainfooter from '../footer';
import Navbar from '../navbar';
import Reveal from '../Reveal';
import { journalPosts } from '../../data/site';

export default function Blog() {
  return (
    <main>
      <Navbar />
      <header className='journal-hero section-shell'>
        <p className='eyebrow'>Journal</p>
        <h1>Observations on<br /><em>space and making.</em></h1>
        <p>Ideas, materials, and moments from the studio.</p>
      </header>
      <section className='journal-grid section-shell'>
        {journalPosts.map((post, index) => (
          <Reveal key={post.slug} delay={index * 80} className={`journal-card journal-card-${index + 1}`}>
            <Link href={`/Blog/${post.slug}`}>
            <article>
              <span className='journal-image'>
                <Image
                  src={post.image}
                  alt={`Architectural study accompanying ${post.title}`}
                  fill
                  sizes={index === 0 ? '(max-width: 700px) 100vw, 60vw' : '(max-width: 700px) 100vw, 40vw'}
                />
              </span>
              <div>
                <p>{post.category} · {post.date}</p>
                <h2>{post.title}</h2>
                <span>{post.excerpt}</span>
              </div>
            </article>
            </Link>
          </Reveal>
        ))}
      </section>
      <Mainfooter />
    </main>
  );
}
