import React, {useState} from 'react';
import {ChevronDown, Heart} from 'lucide-react';
import {COUPLE_IMAGE_PATH, WEDDING} from '../data/wedding';
import {CornerSprig, WeddingRingsCrest} from './BotanicalOrnament';

interface HeroSectionProps {
  onOpenInvitation: () => void;
}

export function HeroSection({onOpenInvitation}: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden bg-ivory"
    >
      {/* Subtle full-canvas ivory botanical ambient warmth */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(238,241,237,0.88),transparent_55%),radial-gradient(circle_at_15%_80%,rgba(239,232,216,0.58),transparent_50%)] ambient-mist"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Couple Watercolor Artwork — first on mobile for WhatsApp-card impact, right column on desktop */}
          <div className="order-1 lg:order-2 lg:col-span-6 flex justify-center hero-arch-enter">
            <div className="relative w-full max-w-[330px] sm:max-w-[390px] lg:max-w-[440px]">
              {/* Subtle offset gold architectural hairline frame */}
              <div
                className="absolute -inset-2.5 sm:-inset-3.5 rounded-t-[240px] rounded-b-sm border border-gold-line/90 pointer-events-none hero-frame-enter"
                aria-hidden="true"
              />

              {/* Arched stationery portrait canvas */}
              <div className="relative bg-paper rounded-t-[232px] rounded-b-sm p-3 sm:p-4 shadow-[0_24px_60px_-30px_rgba(35,34,31,0.18)] border border-rule transition-shadow duration-700 hover:shadow-[0_28px_70px_-28px_rgba(154,118,56,0.2)]">
                <div className="relative w-full aspect-[100/96] overflow-hidden rounded-t-[216px] rounded-b-[2px] bg-paper">
                  {!imageFailed ? (
                    <>
                      {/* Dedicated Ken Burns layer keeps the precision crop transforms completely untouched */}
                      <div className="absolute inset-0 hero-ken-burns transform-gpu">
                        <img
                          src={COUPLE_IMAGE_PATH}
                          alt={`Watercolor illustration of ${WEDDING.coupleDisplay} framed with eucalyptus leaves and white blooms`}
                          referrerPolicy="no-referrer"
                          onError={() => setImageFailed(true)}
                          className="absolute left-1/2 top-0 h-auto w-[140%] max-w-none -translate-x-1/2 -translate-y-[15.5%] select-none pointer-events-none"
                        />
                      </div>
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-paper to-transparent"
                        aria-hidden="true"
                      />
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center w-full h-full bg-sage-mist/60 text-sage px-6 text-center">
                      <Heart className="w-8 h-8 stroke-[1.3] text-gold mb-3" />
                      <p className="font-serif text-3xl text-ink">{WEDDING.monogram}</p>
                      <p className="text-xs text-ink-muted mt-1">{WEDDING.shortDate}</p>
                    </div>
                  )}
                </div>

                {/* Quiet stationery caption tucked cleanly inside the frame base */}
                <div className="pt-3.5 pb-1 text-center">
                  <p className="text-xs tracking-[0.18em] text-ink-muted">
                    {WEDDING.shortDate}
                    <span className="mx-2 text-gold-light" aria-hidden="true">
                      ·
                    </span>
                    Kandy, Sri Lanka
                  </p>
                </div>
              </div>

              {/* Delicate bottom botanical corner sprigs */}
              <CornerSprig className="hidden sm:block absolute -bottom-3 -left-3 w-12 h-12 -rotate-90 pointer-events-none" />
              <CornerSprig className="hidden sm:block absolute -bottom-3 -right-3 w-12 h-12 rotate-180 pointer-events-none" />
            </div>
          </div>

          {/* Editorial Invitation Typography */}
          <div className="order-2 lg:order-1 lg:col-span-6 text-center lg:text-left">
            <div className="flex justify-center lg:justify-start mb-4 sm:mb-5 hero-rise-1">
              <WeddingRingsCrest className="w-24 h-11" />
            </div>

            <p className="text-xs sm:text-[13px] font-medium tracking-[0.2em] text-sage mb-3 sm:mb-4 hero-rise-2">
              Wedding Invitation
            </p>

            <h1 className="font-serif text-[clamp(3rem,8vw,5.25rem)] font-medium leading-[1.03] tracking-[-0.015em] text-ink [text-wrap:balance] hero-rise-2">
              {WEDDING.groom}
              <span className="block sm:inline font-serif italic font-normal text-gold mx-0 sm:mx-3.5 text-[0.78em]">
                &amp;
              </span>
              {WEDDING.bride}
            </h1>

            <p className="mt-5 sm:mt-6 max-w-md mx-auto lg:mx-0 text-[15px] sm:text-base leading-relaxed text-ink-muted hero-rise-3">
              {WEDDING.tagline}
            </p>

            {/* Unboxed metadata strip with hairline separators */}
            <div className="mt-7 pt-6 border-t border-rule max-w-md mx-auto lg:mx-0 flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1.5 text-sm text-ink hero-rise-3">
              <span className="font-medium">{WEDDING.dateLabel}</span>
              <span className="text-gold-light" aria-hidden="true">
                ·
              </span>
              <span className="text-ink-muted">{WEDDING.venue.name}</span>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 hero-rise-4">
              <div className="w-full sm:w-auto open-cta-breathe">
                <button
                  type="button"
                  onClick={onOpenInvitation}
                  className="btn-gold-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[48px] px-8 py-3 bg-ink text-ivory text-sm font-medium tracking-wide rounded-sm hover:bg-sage hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-[background-color,transform,box-shadow] duration-200 hover:shadow-[0_10px_24px_-12px_rgba(74,94,80,0.55)] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                >
                  <span>Open Invitation</span>
                  <ChevronDown
                    className="w-4 h-4 shrink-0 open-cta-chevron"
                    aria-hidden="true"
                  />
                </button>
              </div>

              <a
                href="#rsvp"
                className="btn-gold-sheen w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-7 py-3 text-sm font-medium text-ink border border-gold-line bg-paper/70 hover:bg-paper hover:border-gold hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-[background-color,border-color,transform,box-shadow] duration-200 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
              >
                Confirm Attendance
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
