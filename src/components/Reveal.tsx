import React, {useEffect, useRef, useState} from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Lightweight compositor-only scroll reveal that respects prefers-reduced-motion
 * and never hides content permanently if IntersectionObserver is unavailable.
 */
export function Reveal({children, className = '', delayMs = 0}: RevealProps) {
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

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {threshold: 0.12, rootMargin: '0px 0px -36px 0px'}
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const delayClass =
    delayMs >= 300
      ? 'delay-300'
      : delayMs >= 200
        ? 'delay-200'
        : delayMs >= 100
          ? 'delay-100'
          : 'delay-0';

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-700 ease-out ${delayClass} ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
}
