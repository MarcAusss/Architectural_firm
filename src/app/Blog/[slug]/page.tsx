import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Mainfooter from '../../components/footer';
import Navbar from '../../components/navbar';
import { journalPosts } from '../../data/site';

export function generateStaticParams() { return journalPosts.map((post) => ({ slug: post.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = journalPosts.find((entry) => entry.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt, openGraph: { title: post.title, description: post.excerpt, images: [post.image], type: 'article' } };
}

export default async function JournalArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = journalPosts.find((entry) => entry.slug === slug);
  if (!post) notFound();
  const index = journalPosts.findIndex((entry) => entry.slug === slug);
  const next = journalPosts[(index + 1) % journalPosts.length];
  return (
    <main>
      <Navbar />
      <article className='journal-article'>
        <header className='journal-article-head section-shell'>
          <p>{post.category} · {post.date}</p><h1>{post.title}</h1><p>{post.excerpt}</p>
        </header>
        <div className='journal-article-image' data-image-reveal><Image src={post.image} alt={`Architectural study accompanying ${post.title}`} fill priority sizes='100vw' /></div>
        <div className='journal-article-body section-shell'><p className='studio-label'>(Studio journal)</p><div>{post.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></div>
      </article>
      <Link className='journal-next section-shell' href={`/Blog/${next.slug}`}><small>Next article</small><span>{next.title}</span><b>↗</b></Link>
      <Mainfooter />
    </main>
  );
}
