import React, {useEffect, useRef, useState} from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: 'rise' | 'fade' | 'scale';
}

const DELAY_CLASS_MAP: Record<number, string> = {
  0: 'delay-0',
  60: 'delay-[60ms]',
  80: 'delay-[80ms]',
  100: 'delay-100',
  120: 'delay-[120ms]',
  140: 'delay-[140ms]',
  160: 'delay-[160ms]',
  180: 'delay-[180ms]',
  200: 'delay-200',
  220: 'delay-[220ms]',
  240: 'delay-[240ms]',
  260: 'delay-[260ms]',
  280: 'delay-[280ms]',
  300: 'delay-300',
  320: 'delay-[320ms]',
  360: 'delay-[360ms]',
  400: 'delay-[400ms]',
  420: 'delay-[420ms]',
  480: 'delay-[480ms]',
};

function getDelayClass(delayMs: number): string {
  if (delayMs <= 0) return 'delay-0';
  if (DELAY_CLASS_MAP[delayMs]) return DELAY_CLASS_MAP[delayMs];
  if (delayMs >= 420) return 'delay-[420ms]';
  if (delayMs >= 320) return 'delay-[320ms]';
  if (delayMs >= 240) return 'delay-[240ms]';
  if (delayMs >= 160) return 'delay-[160ms]';
  if (delayMs >= 80) return 'delay-[80ms]';
  return 'delay-0';
}

/**
 * Lightweight compositor-only scroll reveal that animates once on viewport entry,
 * never permanently hides content on mobile, and respects prefers-reduced-motion.
 */
export function Reveal({
  children,
  className = '',
  delayMs = 0,
  variant = 'rise',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    // Never leave already-visible or scrolled-past content hidden on mobile load
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {threshold: 0.08, rootMargin: '0px 0px -28px 0px'}
    );

    observer.observe(node);

    // Gentle safety fallback if a fast jump skips the observer callback
    const fallbackTimer = window.setTimeout(() => {
      const currentRect = node.getBoundingClientRect();
      if (currentRect.top < window.innerHeight * 1.1) {
        setVisible(true);
        observer.disconnect();
      }
    }, 1200);

    return () => {
      window.clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);

  const hiddenTransform =
    variant === 'fade'
      ? 'opacity-0'
      : variant === 'scale'
        ? 'opacity-0 translate-y-4 scale-[0.985]'
        : 'opacity-0 translate-y-5';

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:transform-none ${getDelayClass(
        delayMs
      )} ${visible ? 'opacity-100 translate-y-0 scale-100' : hiddenTransform} ${className}`}
    >
      {children}
    </div>
  );
}
