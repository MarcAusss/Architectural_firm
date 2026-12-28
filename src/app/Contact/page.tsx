import type { Metadata } from 'next';
import ContactForm from '../components/ContactForm';
import Mainfooter from '../components/footer';
import Navbar from '../components/navbar';
import { siteConfig } from '../data/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Start an architecture or interior design project with GrandArch Design Studio.',
  openGraph: { title: 'Start a project with GrandArch', description: 'Tell us about your site, ambitions, and timeline.', images: ['/img/Group 8.png'] },
};

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <header className='inner-hero contact-hero'>
        <p className='eyebrow'>Begin a conversation</p>
        <h1>Start a<br /><em>project.</em></h1>
      </header>
      <section className='contact-page section-shell'>
        <div>
          <p className='eyebrow'>Contact</p>
          <a className='contact-email' href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <p>{siteConfig.location}</p>
          <p className='contact-aside'>Share your site, intended use, approximate budget, and preferred timeline. The studio will respond with the next useful step.</p>
        </div>
        <ContactForm />
      </section>
      <Mainfooter />
    </main>
  );
}
