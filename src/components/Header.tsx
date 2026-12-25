import React, {useEffect, useState} from 'react';
import {WEDDING} from '../data/wedding';

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-ivory/92 backdrop-blur-md border-b border-rule/80 py-3'
          : 'bg-transparent border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
        {/* Zone 1: Single wordmark */}
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm"
        >
          {WEDDING.coupleDisplay}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-normal text-ink-muted"
        >
          <a
            href="#story"
            className="hover:text-ink transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            Our Story
          </a>
          <a
            href="#schedule"
            className="hover:text-ink transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            Schedule
          </a>
          <a
            href="#venue"
            className="hover:text-ink transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            Venue
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <a
            href="#rsvp"
            className="btn-gold-sheen inline-flex items-center justify-center min-h-[40px] px-5 py-2 text-xs sm:text-sm font-medium tracking-wide text-paper bg-sage hover:bg-ink hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] transition-[background-color,transform,box-shadow] duration-200 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
          >
            RSVP
          </a>
        </div>
      </div>
    </header>
  );
}
