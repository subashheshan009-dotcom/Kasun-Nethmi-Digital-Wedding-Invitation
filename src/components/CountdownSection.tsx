import React, {useEffect, useState} from 'react';
import {WEDDING} from '../data/wedding';
import {Reveal} from './Reveal';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(WEDDING.targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return {days: 0, hours: 0, minutes: 0, seconds: 0, passed: true};
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    passed: false,
  };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    {label: 'Days', value: String(timeLeft.days)},
    {label: 'Hours', value: padTwo(timeLeft.hours)},
    {label: 'Minutes', value: padTwo(timeLeft.minutes)},
    {label: 'Seconds', value: padTwo(timeLeft.seconds)},
  ];

  return (
    <section
      aria-label="Countdown to the wedding"
      className="relative bg-transparent py-10 sm:py-16"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="card-gold-accent bg-[rgba(255,255,255,0.88)] backdrop-blur-[6px] border border-rule rounded-sm px-5 py-10 sm:px-10 sm:py-12 shadow-[0_18px_48px_-34px_rgba(35,34,31,0.14)]">
          <Reveal>
            <div className="text-center mb-10 sm:mb-12">
              <p className="text-xs font-medium tracking-[0.2em] text-gold mb-2">
                Save the Date
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink [text-wrap:balance]">
                {timeLeft.passed
                  ? 'Today We Celebrate Forever'
                  : 'Counting Down to Our Poruwa Ceremony'}
              </h2>
              <p className="text-sm text-ink-muted mt-2.5">
                {WEDDING.dateLabel}
                <span className="mx-2 text-gold-light" aria-hidden="true">
                  ·
                </span>
                9:30 AM Sri Lanka Time
              </p>
            </div>
          </Reveal>

          <div
            className="grid grid-cols-2 sm:grid-cols-4 border-t border-b border-rule"
            aria-live="off"
          >
            {units.map((unit, index) => (
              <Reveal
                key={unit.label}
                delayMs={index * 80}
                className={`border-rule ${
                  index % 2 === 1 ? 'border-l' : ''
                } ${index >= 2 ? 'border-t sm:border-t-0' : ''} ${
                  index === 2 ? 'sm:border-l' : ''
                }`}
              >
                <div className="py-7 sm:py-9 px-4 text-center transition-colors duration-300 hover:bg-ivory/45">
                  <div className="font-serif text-5xl sm:text-6xl font-medium leading-none text-ink tabular-nums tracking-tight">
                    {unit.value}
                  </div>
                  <div className="mt-2.5 text-xs tracking-[0.18em] text-ink-muted">
                    {unit.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
