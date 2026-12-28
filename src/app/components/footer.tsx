import Link from 'next/link';
import ManilaTime from './ManilaTime';
import { siteConfig } from '../data/site';

const studioLinks = [['Studio','/About'],['Projects','/Projects'],['Services','/Services'],['Journal','/Blog']];
const legalLinks = [['Contact','/Contact'],['Privacy','/Privacy'],['Terms','/Terms']];

export default function Mainfooter() {
  return (
    <footer className='site-footer refined-footer' id='contact'>
      <div className='footer-top'>
        <div>
          <p className='eyebrow'>Have a project in mind?</p>
          <Link href='/Contact' className='footer-cta'>Start a project <span>↗</span></Link>
        </div>
        <address>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <span>{siteConfig.location}</span>
          <ManilaTime />
        </address>
      </div>
      <div className='footer-directory'>
        <p>Architecture and interiors grounded in light, place, and the way people live.</p>
        <div><span>Studio</span>{studioLinks.map(([label,href]) => <Link key={label} href={href}>{label}</Link>)}</div>
        <div><span>Information</span>{legalLinks.map(([label,href]) => <Link key={label} href={href}>{label}</Link>)}</div>
        <a className='back-top' href='#top'>Back to top ↑</a>
      </div>
      <div className='footer-wordmark' aria-hidden='true'>GrandArch</div>
      <div className='footer-bottom'><p>© {new Date().getFullYear()} GrandArch Design Studio</p><p>Manila · Philippines</p></div>
    </footer>
  );
}
