import React from 'react';
import {WEDDING} from '../data/wedding';
import {FloralDivider} from './BotanicalOrnament';
import {Reveal} from './Reveal';

export function StorySection() {
  return (
    <section id="story" className="scroll-mt-20 py-14 sm:py-22 bg-transparent">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="card-gold-accent bg-[rgba(255,255,255,0.88)] backdrop-blur-[6px] border border-rule rounded-sm px-6 py-10 sm:px-12 sm:py-14 shadow-[0_18px_48px_-34px_rgba(35,34,31,0.14)]">
          <Reveal>
            <div className="text-center mb-10 sm:mb-12">
              <p className="text-xs font-medium tracking-[0.2em] text-sage mb-2.5">
                With Blessings of Our Families
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-ink [text-wrap:balance]">
                A Celebration of Love &amp; Tradition
              </h2>
            </div>
          </Reveal>

          {/* Parents' quiet blessing lockup */}
          <Reveal delayMs={100}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 max-w-2xl mx-auto text-center pb-10 border-b border-rule">
              <div>
                <p className="text-xs tracking-[0.16em] text-ink-muted mb-1">
                  Son of
                </p>
                <p className="font-serif text-2xl text-ink">
                  {WEDDING.parents.groomParents}
                </p>
              </div>
              <div className="sm:border-l sm:border-rule sm:pl-6">
                <p className="text-xs tracking-[0.16em] text-ink-muted mb-1">
                  Daughter of
                </p>
                <p className="font-serif text-2xl text-ink">
                  {WEDDING.parents.brideParents}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Editorial welcome note with refined drop cap */}
          <Reveal delayMs={180}>
            <div className="max-w-2xl mx-auto pt-10 text-left sm:text-center space-y-5 text-[15px] sm:text-base leading-[1.8] text-ink-muted">
              <p className="first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:text-gold first-letter:float-left first-letter:mr-3 first-letter:leading-[0.85] sm:first-letter:float-none sm:first-letter:text-base sm:first-letter:font-sans sm:first-letter:text-ink-muted sm:first-letter:mr-0">
                Every cherished journey begins quietly—a warm conversation over Ceylon
                tea, a shared laugh beneath the misty hills of Kandy, and the simple
                certainty of finding home in one another.
              </p>
              <p>
                With joyful hearts and the blessings of our parents, we warmly invite you
                to gather with us at the Grand Kandyan Hotel as we honor timeless Sri
                Lankan traditions on the Poruwa and celebrate the beginning of our new
                chapter together.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={260} variant="scale">
            <blockquote className="max-w-xl mx-auto mt-10 pt-8 border-t border-rule text-center">
              <p className="font-serif italic text-2xl sm:text-[26px] leading-snug text-ink [text-wrap:balance]">
                “Your presence, prayers, and blessings are the finest gifts we could ask
                for on our wedding day.”
              </p>
              <footer className="mt-4 text-xs tracking-[0.2em] text-gold">
                — {WEDDING.coupleDisplay}
              </footer>
            </blockquote>
          </Reveal>
        </div>

        <Reveal delayMs={320} variant="fade">
          <FloralDivider className="mt-14" />
        </Reveal>
      </div>
    </section>
  );
}
