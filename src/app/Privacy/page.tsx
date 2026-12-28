import type { Metadata } from 'next';
import Mainfooter from '../components/footer';
import Navbar from '../components/navbar';
import { siteConfig } from '../data/site';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'How GrandArch Design Studio handles information submitted through this website.',
};

export default function PrivacyPage() {
  return (
    <main>
      <Navbar />
      <header className='inner-hero compact'><p className='eyebrow'>Legal</p><h1>Privacy notice</h1></header>
      <article className='legal-page section-shell'>
        <p><strong>Last updated:</strong> December 22, 2026</p>
        <h2>Information you provide</h2>
        <p>When you submit a project enquiry, GrandArch Design Studio receives the details entered in the form, which may include your name, contact information, project location, budget, timeline, and project brief.</p>
        <h2>How information is used</h2>
        <p>Enquiry information is used to evaluate and respond to your request, communicate about potential services, and maintain appropriate business records. It is not sold.</p>
        <h2>Service providers</h2>
        <p>Information may be processed by the website host and the private form-delivery service configured by GrandArch. Those providers process information only as needed to operate the website and deliver enquiries.</p>
        <h2>Retention and your choices</h2>
        <p>Information is retained only as long as reasonably needed for enquiry follow-up, legal obligations, and business records. To request access, correction, or deletion, email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</p>
        <h2>Security and updates</h2>
        <p>Reasonable technical safeguards are used, but no internet transmission is completely secure. This notice may be updated when website practices change.</p>
      </article>
      <Mainfooter />
    </main>
  );
}
