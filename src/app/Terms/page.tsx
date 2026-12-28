import type { Metadata } from 'next';
import Mainfooter from '../components/footer';
import Navbar from '../components/navbar';

export const metadata: Metadata = {
  title: 'Terms',
  description: 'Website terms and project enquiry information for GrandArch Design Studio.',
};

export default function TermsPage() {
  return (
    <main>
      <Navbar />
      <header className='inner-hero compact'>
        <p className='eyebrow'>Legal</p>
        <h1>Terms and conditions</h1>
      </header>
      <article className='legal-page section-shell'>
        <p><strong>Last updated:</strong> December 22, 2026</p>
        <h2>Website use</h2>
        <p>This portfolio is provided for general information. Project imagery and written material remain the property of their respective owners and may not be reproduced without permission.</p>
        <h2>Project enquiries</h2>
        <p>Submitting an enquiry does not create a professional engagement. Scope, fees, timing, and responsibilities must be agreed in a separate written appointment.</p>
        <h2>Accuracy</h2>
        <p>GrandArch Design Studio may update portfolio information, services, and availability without notice.</p>
        <h2>Privacy</h2>
        <p>Information submitted through the project enquiry form is handled as described in the <a href='/Privacy'>privacy notice</a>.</p>
        <h2>External services</h2>
        <p>This website may rely on hosting and form-delivery providers. GrandArch is not responsible for interruptions or changes to third-party services outside its reasonable control.</p>
      </article>
      <Mainfooter />
    </main>
  );
}
