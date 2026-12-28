'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const links = [
  { href: '/Projects', label: 'Projects' },
  { href: '/About', label: 'Studio' },
  { href: '/Services', label: 'Services' },
  { href: '/Blog', label: 'Journal' },
  { href: '/Contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 500);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusable = () => Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a,button') ?? []);
    focusable()[0]?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
      if (event.key !== 'Tab') return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', handleKey);
      triggerRef.current?.focus();
    };
  }, [menuOpen]);

  useEffect(() => setMenuOpen(false), [pathname]);

  const openEnquiry = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== '/About') return;
    event.preventDefault();
    setMenuOpen(false);
    window.dispatchEvent(new Event('open-enquiry'));
  };

  return (
    <>
      <nav className={`editorial-nav ${scrolled ? 'is-scrolled' : ''}`} aria-label='Primary navigation'>
        <Link href='/' className='editorial-brand'>
          <Image src='/img/305050137_590605822773619_5303982577630322558_n-removebg-preview 1.png' alt='' width={56} height={56} priority />
          <span><strong>GrandArch</strong><small>Design Studio</small></span>
        </Link>
        <div className='editorial-nav-links'>
          {links.map((link) => <Link key={link.href} href={link.href} aria-current={pathname.startsWith(link.href) ? 'page' : undefined}>{link.label}</Link>)}
        </div>
        <div className='editorial-actions'>
          <span className='nav-mask'><Link href='/Contact' onClick={openEnquiry}>Start a project</Link></span>
          <span className='nav-mask'><button ref={triggerRef} type='button' onClick={() => setMenuOpen(true)} aria-expanded={menuOpen} aria-controls='editorial-menu'>Menu</button></span>
        </div>
      </nav>
      <div ref={menuRef} id='editorial-menu' className={`fullscreen-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className='menu-top'><span>(Navigation)</span><button type='button' onClick={() => setMenuOpen(false)}>Close</button></div>
        <div className='menu-links'>
          {links.map((link, index) => <div className='menu-link-mask' key={link.href}><Link href={link.href} style={{ '--menu-index': index } as React.CSSProperties}><span>0{index + 1}</span>{link.label}</Link></div>)}
        </div>
        <div className='menu-bottom'><p>Architecture and interiors<br />grounded in place.</p><div><a href='mailto:hello@grandarch.studio'>Email</a><span>Manila, Philippines</span></div></div>
      </div>
    </>
  );
}
