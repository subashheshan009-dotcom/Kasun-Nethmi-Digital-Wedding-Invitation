import React, {useState} from 'react';
import {Check, Copy, ExternalLink, MapPin} from 'lucide-react';
import {VENUE_DETAILS, WEDDING} from '../data/wedding';
import {Reveal} from './Reveal';

export function VenueSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(WEDDING.venue.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback for older browsers / restricted frames
      const area = document.createElement('textarea');
      area.value = WEDDING.venue.fullAddress;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2600);
      } finally {
        document.body.removeChild(area);
      }
    }
  };

  return (
    <section id="venue" className="scroll-mt-20 py-14 sm:py-22 bg-transparent">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="card-gold-accent bg-[rgba(255,255,255,0.88)] backdrop-blur-[6px] border border-rule rounded-sm p-6 sm:p-10 lg:p-12 shadow-[0_18px_48px_-34px_rgba(35,34,31,0.14)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left column: Venue headline & actions */}
            <Reveal className="lg:col-span-5 text-center lg:text-left">
              <p className="text-xs font-medium tracking-[0.2em] text-gold mb-2.5">
                Location &amp; Directions
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-ink leading-[1.08] [text-wrap:balance]">
                {WEDDING.venue.name}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
                Set high amidst the serene hills of Kandy, the Grand Kandyan Hotel
                brings together heritage Sri Lankan hospitality and panoramic valley
                views for both our Poruwa ceremony and reception.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center lg:justify-start">
                <a
                  href={WEDDING.venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-sheen inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 bg-sage text-ivory hover:bg-ink hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-[background-color,transform,box-shadow] duration-200 hover:shadow-[0_10px_24px_-12px_rgba(74,94,80,0.5)] text-sm font-medium rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Open in Google Maps
                  <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 bg-ivory border border-rule hover:border-gold-line hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] text-ink transition-[border-color,transform,background-color] duration-200 text-sm font-medium rounded-sm cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {copied ? (
                    <span key="copied" className="inline-flex items-center gap-2 check-settle">
                      <Check className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
                      Address Copied
                    </span>
                  ) : (
                    <span key="copy" className="inline-flex items-center gap-2">
                      <Copy className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
                      Copy Address
                    </span>
                  )}
                </button>
              </div>
            </Reveal>

            {/* Right column: Editorial hairline definition list */}
            <div className="lg:col-span-7">
              <div className="border-t border-rule">
                <dl className="divide-y divide-rule">
                  {VENUE_DETAILS.map((item, index) => (
                    <Reveal key={item.label} delayMs={index * 60}>
                      <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 transition-colors duration-200 hover:bg-ivory/40 px-2 -mx-2 rounded-xs">
                        <dt className="sm:col-span-4 text-xs font-medium tracking-[0.16em] text-ink-muted self-baseline">
                          {item.label}
                        </dt>
                        <dd className="sm:col-span-8 text-[15px] text-ink leading-relaxed">
                          {item.value}
                        </dd>
                      </div>
                    </Reveal>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
