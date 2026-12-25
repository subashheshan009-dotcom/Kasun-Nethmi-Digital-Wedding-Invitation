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
    <section id="venue" className="scroll-mt-20 py-20 sm:py-28 bg-paper border-y border-rule">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left column: Venue headline & actions */}
            <div className="lg:col-span-5 text-center lg:text-left">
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
                  className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 bg-sage text-ivory hover:bg-ink transition-colors text-sm font-medium rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Open in Google Maps
                  <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 bg-ivory border border-rule hover:border-gold-line text-ink transition-colors text-sm font-medium rounded-sm cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
                      Address Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
                      Copy Address
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right column: Editorial hairline definition list */}
            <div className="lg:col-span-7">
              <div className="border-t border-rule">
                <dl className="divide-y divide-rule">
                  {VENUE_DETAILS.map((item) => (
                    <div
                      key={item.label}
                      className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4"
                    >
                      <dt className="sm:col-span-4 text-xs font-medium tracking-[0.16em] text-ink-muted self-baseline">
                        {item.label}
                      </dt>
                      <dd className="sm:col-span-8 text-[15px] text-ink leading-relaxed">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
