import React from 'react';
import {CalendarPlus, Download} from 'lucide-react';
import {
  buildGoogleCalendarUrl,
  downloadIcsCalendarFile,
  SCHEDULE_EVENTS,
  WEDDING,
} from '../data/wedding';
import {CornerSprig, FloralDivider} from './BotanicalOrnament';
import {Reveal} from './Reveal';

export function ScheduleSection() {
  const calendarUrl = buildGoogleCalendarUrl();

  return (
    <section id="schedule" className="scroll-mt-20 py-16 sm:py-24 bg-transparent">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14 bg-[rgba(255,255,255,0.86)] backdrop-blur-[6px] border border-rule/80 rounded-sm px-6 py-6 sm:px-10 sm:py-7 shadow-[0_14px_36px_-28px_rgba(35,34,31,0.12)]">
            <p className="text-xs font-medium tracking-[0.2em] text-sage mb-2.5">
              Order of the Day
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-ink [text-wrap:balance]">
              Wedding Schedule
            </h2>
            <p className="text-sm sm:text-[15px] text-ink-muted mt-3">
              {WEDDING.dateLabel}
              <span className="mx-2 text-gold-light" aria-hidden="true">
                ·
              </span>
              {WEDDING.venue.name}
            </p>
          </div>
        </Reveal>

        {/* Clean editorial timeline grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SCHEDULE_EVENTS.map((event, idx) => (
            <Reveal key={event.id} delayMs={idx * 140} variant="scale">
              <article className="card-gold-accent group relative h-full bg-[rgba(255,255,255,0.9)] backdrop-blur-[6px] border border-rule rounded-sm p-7 sm:p-9 flex flex-col justify-between transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-gold-line hover:shadow-[0_22px_48px_-30px_rgba(154,118,56,0.22)]">
                <CornerSprig className="w-10 h-10 absolute top-2 left-2 pointer-events-none opacity-75 transition-opacity duration-300 group-hover:opacity-100" />

                <div>
                  {/* Quiet editorial index + unboxed time metadata */}
                  <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-rule">
                    <span className="text-xs font-medium tracking-[0.2em] text-gold">
                      {event.index}. Ceremony Detail
                    </span>
                    <span className="font-serif text-2xl sm:text-3xl font-medium text-ink tabular-nums whitespace-nowrap">
                      {event.time}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-[34px] font-medium text-ink mt-6 leading-tight">
                    {event.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-[13px] text-sage font-medium tracking-wide">
                    {event.duration}
                    <span className="mx-2 text-gold-light" aria-hidden="true">
                      ·
                    </span>
                    {event.location}
                  </p>

                  <p className="mt-5 text-[15px] leading-relaxed text-ink-muted">
                    {event.description}
                  </p>

                  <ul className="mt-6 pt-5 border-t border-rule/80 space-y-2.5">
                    {event.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-3 text-sm text-ink"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-gold-light shrink-0 translate-y-[-1px] transition-transform duration-300 group-hover:scale-125"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-rule/70 text-xs text-ink-muted">
                  <span className="text-ink font-medium">Attire:</span> {event.attire}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Quiet utility bar to save the wedding date */}
        <Reveal delayMs={200}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href={calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-medium text-ink bg-paper border border-gold-line hover:border-gold hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] rounded-sm transition-[border-color,transform,box-shadow] duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <CalendarPlus className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
              Add to Google Calendar
            </a>
            <button
              type="button"
              onClick={downloadIcsCalendarFile}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-medium text-ink border border-rule hover:border-gold-line hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] bg-[rgba(255,255,255,0.86)] backdrop-blur-[4px] hover:bg-paper rounded-sm transition-[color,border-color,transform,background-color] duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              Download Calendar File
            </button>
          </div>

          <FloralDivider variant="compact" className="mt-16" />
        </Reveal>
      </div>
    </section>
  );
}
