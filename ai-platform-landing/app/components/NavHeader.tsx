'use client';

import { useEffect, useRef, useState } from 'react';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
] as const;

export default function NavHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      if (!headerRef.current) return;
      if (window.scrollY > 50) {
        headerRef.current.classList.add('nav-scrolled');
      } else {
        headerRef.current.classList.remove('nav-scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -80% 0px' }
    );

    NAV_LINKS.forEach((link) => {
      if (link.href.startsWith('#')) {
        const id = link.href.replace('#', '');
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('');
  };

  return (
    <header
      ref={headerRef}
      id="site-header"
      className="nav-header sticky top-0 z-50 px-6"
    >
      <nav
        className="max-w-6xl mx-auto flex items-center justify-between h-16"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a 
          href="#" 
          onClick={scrollToTop}
          className="font-mono text-xl font-bold text-forsythia"
        >
          NexusAI
        </a>

        {/* Nav links — desktop only */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`nav-link text-sm font-medium transition-colors duration-150 ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-forsythia'
                    : 'text-arctic-powder/80 hover:text-forsythia'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#pricing"
          className="
            hidden sm:inline-flex items-center
            px-5 py-2 rounded-full text-sm font-bold
            text-oceanic-noir bg-gradient-to-r from-forsythia to-deep-saffron
            hover:shadow-lg hover:shadow-forsythia/20
            hover:scale-105 transition-all duration-150
          "
        >
          Get Started
        </a>
      </nav>
    </header>
  );
}
