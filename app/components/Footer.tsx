'use client';

import { FaArrowUp } from 'react-icons/fa';
import type { Intro } from '@/lib/types';

export default function Footer({ intro }: { intro: Pick<Intro, 'name'> }) {
  const logo = (intro?.name?.split(' ')[0] || 'portfolio').toLowerCase();

  return (
    <footer className="border-t border-ink-divider">
      <div className="container-page flex flex-wrap items-center justify-between gap-4 py-8">
        <a href="#home" className="font-display text-lg font-semibold text-fg">
          {logo}
          <span className="text-accent">.</span>
        </a>
        <p className="text-sm text-fg-faint">
          &copy; {new Date().getFullYear()} {intro?.name}. All rights reserved.
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-ink-strong text-fg-soft transition-colors hover:border-accent/60 hover:text-accent"
          aria-label="Scroll to top"
        >
          <FaArrowUp aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
