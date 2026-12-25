import React from 'react';

/**
 * Refined gold intertwined wedding rings emblem rendered as crisp vector linework
 * with delicate breeze-swaying laurel sprigs.
 */
export function WeddingRingsCrest({className = ''}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 88 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left subtle laurel sprig */}
      <g className="botanical-sway-left">
        <path
          d="M22 25C16 24 11 21 8 16"
          stroke="#75877A"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M17 23.2C16.2 19.6 13.8 18 11.8 18.6C12.2 21 14.3 22.9 17 23.2Z"
          stroke="#75877A"
          strokeWidth="0.8"
          fill="#EEF1ED"
        />
        <path
          d="M13.5 21C10.5 21.8 8.8 23.2 9.4 25.2C11.8 24.9 13.1 23.2 13.5 21Z"
          stroke="#75877A"
          strokeWidth="0.8"
          fill="#EEF1ED"
        />
      </g>

      {/* Right subtle laurel sprig */}
      <g className="botanical-sway-right">
        <path
          d="M66 25C72 24 77 21 80 16"
          stroke="#75877A"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M71 23.2C71.8 19.6 74.2 18 76.2 18.6C75.8 21 73.7 22.9 71 23.2Z"
          stroke="#75877A"
          strokeWidth="0.8"
          fill="#EEF1ED"
        />
        <path
          d="M74.5 21C77.5 21.8 79.2 23.2 78.6 25.2C76.2 24.9 74.9 23.2 74.5 21Z"
          stroke="#75877A"
          strokeWidth="0.8"
          fill="#EEF1ED"
        />
      </g>

      {/* Intertwined rings */}
      <circle cx="38" cy="21" r="9.5" stroke="#B08D4F" strokeWidth="1.5" />
      <circle cx="38" cy="21" r="7.5" stroke="#D2B783" strokeWidth="0.6" opacity="0.7" />
      <circle cx="50" cy="21" r="9.5" stroke="#9A7638" strokeWidth="1.5" />
      <circle cx="50" cy="21" r="7.5" stroke="#D2B783" strokeWidth="0.6" opacity="0.7" />
      {/* Top tiny diamond accent */}
      <path d="M44 7.5L46 10L44 12.5L42 10L44 7.5Z" fill="#B08D4F" className="botanical-blossom" />
    </svg>
  );
}

/**
 * Delicate horizontal floral hairline divider matching the invitation's ivory, sage, and gold palette.
 */
export function FloralDivider({
  className = '',
  variant = 'full',
}: {
  className?: string;
  variant?: 'full' | 'compact';
}) {
  if (variant === 'compact') {
    return (
      <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
        <span className="h-px w-10 bg-gold-line" />
        <svg viewBox="0 0 28 16" fill="none" className="w-7 h-4 shrink-0">
          <g className="botanical-sway-left">
            <path
              d="M14 8C11.5 4.2 7.5 3.6 4.5 6.4C7.2 8.8 11.2 9.4 14 8Z"
              fill="#EEF1ED"
              stroke="#75877A"
              strokeWidth="0.85"
            />
          </g>
          <g className="botanical-sway-right">
            <path
              d="M14 8C16.5 4.2 20.5 3.6 23.5 6.4C20.8 8.8 16.8 9.4 14 8Z"
              fill="#EEF1ED"
              stroke="#75877A"
              strokeWidth="0.85"
            />
          </g>
          <circle cx="14" cy="8" r="2" fill="#B08D4F" className="botanical-blossom" />
          <path d="M14 10V14" stroke="#B08D4F" strokeWidth="0.7" strokeLinecap="round" />
        </svg>
        <span className="h-px w-10 bg-gold-line" />
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center gap-4 w-full max-w-md mx-auto ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold-line to-gold-line" />
      <svg viewBox="0 0 76 24" fill="none" className="w-19 h-6 shrink-0">
        {/* Left eucalyptus spray */}
        <g className="botanical-sway-left">
          <path
            d="M38 12C28 12 18 11.5 8 12"
            stroke="#75877A"
            strokeWidth="0.85"
            strokeLinecap="round"
          />
          <path
            d="M27 11.6C24.5 6.5 19.5 5 16.8 6.8C18.5 10.2 22.8 12 27 11.6Z"
            fill="#EEF1ED"
            stroke="#64796B"
            strokeWidth="0.75"
          />
          <path
            d="M22 12.2C19.5 17 14.5 18.6 12 16.8C13.7 13.4 17.8 11.8 22 12.2Z"
            fill="#EEF1ED"
            stroke="#64796B"
            strokeWidth="0.75"
          />
          <path
            d="M15 11.8C12.8 8.8 9.2 8.2 7.2 9.8C9 11.8 12 12.4 15 11.8Z"
            fill="#FAF8F3"
            stroke="#75877A"
            strokeWidth="0.7"
          />
        </g>

        {/* Right eucalyptus spray */}
        <g className="botanical-sway-right">
          <path
            d="M38 12C48 12 58 11.5 68 12"
            stroke="#75877A"
            strokeWidth="0.85"
            strokeLinecap="round"
          />
          <path
            d="M49 11.6C51.5 6.5 56.5 5 59.2 6.8C57.5 10.2 53.2 12 49 11.6Z"
            fill="#EEF1ED"
            stroke="#64796B"
            strokeWidth="0.75"
          />
          <path
            d="M54 12.2C56.5 17 61.5 18.6 64 16.8C62.3 13.4 58.2 11.8 54 12.2Z"
            fill="#EEF1ED"
            stroke="#64796B"
            strokeWidth="0.75"
          />
          <path
            d="M61 11.8C63.2 8.8 66.8 8.2 68.8 9.8C67 11.8 64 12.4 61 11.8Z"
            fill="#FAF8F3"
            stroke="#75877A"
            strokeWidth="0.7"
          />
        </g>

        {/* Center white magnolia blossom with gold heart */}
        <g className="botanical-blossom">
          <path
            d="M38 4.5C40.5 7 40.5 9.5 38 12C35.5 9.5 35.5 7 38 4.5Z"
            fill="#FFFFFF"
            stroke="#B08D4F"
            strokeWidth="0.8"
          />
          <path
            d="M38 19.5C40.5 17 40.5 14.5 38 12C35.5 14.5 35.5 17 38 19.5Z"
            fill="#FFFFFF"
            stroke="#B08D4F"
            strokeWidth="0.8"
          />
          <path
            d="M30.5 12C33 9.5 35.5 9.5 38 12C35.5 14.5 33 14.5 30.5 12Z"
            fill="#FFFFFF"
            stroke="#B08D4F"
            strokeWidth="0.8"
          />
          <path
            d="M45.5 12C43 9.5 40.5 9.5 38 12C40.5 14.5 43 14.5 45.5 12Z"
            fill="#FFFFFF"
            stroke="#B08D4F"
            strokeWidth="0.8"
          />
          <circle cx="38" cy="12" r="2.2" fill="#B08D4F" />
        </g>
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-gold-line to-gold-line" />
    </div>
  );
}

/**
 * Subtle botanical corner flourish for framing editorial cards and stationery panels.
 */
export function CornerSprig({className = ''}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 2H26" stroke="#C4A46A" strokeWidth="0.9" opacity="0.65" />
      <path d="M2 2V26" stroke="#C4A46A" strokeWidth="0.9" opacity="0.65" />
      <g className="botanical-sway-corner">
        <path
          d="M8 8C15 10 21 16 24 24"
          stroke="#75877A"
          strokeWidth="0.8"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M15 11.5C16.5 7 21 5.5 23.5 7.5C21.5 11.5 18 12.5 15 11.5Z"
          fill="#EEF1ED"
          stroke="#75877A"
          strokeWidth="0.65"
          opacity="0.8"
        />
        <path
          d="M12.5 15C7.5 16 6 20.5 8 23C12 21.5 13 18 12.5 15Z"
          fill="#EEF1ED"
          stroke="#75877A"
          strokeWidth="0.65"
          opacity="0.8"
        />
      </g>
      <circle cx="8" cy="8" r="1.6" fill="#B08D4F" opacity="0.85" />
    </svg>
  );
}
