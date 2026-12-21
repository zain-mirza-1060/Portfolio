'use client';

import { useEffect, useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import type { Intro } from '@/lib/types';

const navLinks = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Experience', id: 'experience' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
];

export default function Navbar({ intro }: { intro: Intro }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const current = [...navLinks.map((l) => l.id), 'contact'].find((id) => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        return rect ? rect.top <= 120 && rect.bottom >= 120 : false;
      });
      if (current) setActiveSection(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const logo = (intro?.name?.split(' ')[0] || 'portfolio').toLowerCase();

  return (
    <nav
      aria-label="Main"
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || isOpen ? 'border-b border-ink-divider bg-ink/90 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <div className={`container-page flex items-center justify-between gap-4 transition-[padding] duration-300 ${scrolled ? 'py-4' : 'py-6 md:py-[30px]'}`}>
        <a href="#home" className="font-display text-[21px] font-semibold text-fg">
          {logo}
          <span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-[30px] text-[15.5px] font-medium md:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={activeSection === link.id ? 'true' : undefined}
              className={`transition-colors duration-200 ${
                activeSection === link.id ? 'text-accent' : 'text-fg-muted hover:text-fg'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className={`rounded-[10px] border px-[18px] py-[9px] transition-colors duration-200 ${
              activeSection === 'contact' ? 'border-accent/60 text-accent' : 'border-ink-strong text-fg-soft hover:border-accent/60 hover:text-fg'
            }`}
          >
            Get in touch
          </a>
        </div>

        <button
          onClick={() => setIsOpen((o) => !o)}
          className="flex min-h-[44px] min-w-[44px] items-center justify-center text-fg md:hidden"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {isOpen && (
        <ul className="container-page pb-4 md:hidden">
          {[...navLinks, { name: 'Get in touch', id: 'contact' }].map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setIsOpen(false)}
                className={`flex min-h-[44px] items-center text-base font-medium ${
                  activeSection === link.id ? 'text-accent' : 'text-fg-muted hover:text-fg'
                }`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
