import React, {useState} from 'react';
import {Check, Link2, MessageCircle, PlayCircle} from 'lucide-react';
import {buildWhatsAppShareUrl, WEDDING} from '../data/wedding';
import {WeddingRingsCrest} from './BotanicalOrnament';

interface FooterProps {
  onReplayIntro?: () => void;
}

export function Footer({onReplayIntro}: FooterProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleCopyLink = async () => {
    const target = typeof window !== 'undefined' ? window.location.href : '';
    try {
      await navigator.clipboard.writeText(target);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const area = document.createElement('textarea');
      area.value = target;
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
    <footer className="bg-[rgba(255,255,255,0.84)] backdrop-blur-[6px] border-t border-rule/85 pt-16 pb-20 sm:pb-16">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <div className="flex justify-center mb-4">
          <WeddingRingsCrest className="w-20 h-9 opacity-90" />
        </div>

        <h2 className="font-serif text-4xl sm:text-5xl font-medium text-ink tracking-tight">
          {WEDDING.groom}
          <span className="font-serif italic font-normal text-gold mx-2.5 text-[0.82em]">
            &amp;
          </span>
          {WEDDING.bride}
        </h2>

        <p className="mt-2.5 text-xs sm:text-[13px] tracking-[0.18em] text-ink-muted">
          {WEDDING.shortDate}
          <span className="mx-2 text-gold-light" aria-hidden="true">
            ·
          </span>
          {WEDDING.venue.name}, Kandy
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={buildWhatsAppShareUrl(shareUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-medium text-ink bg-ivory border border-gold-line hover:border-gold hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] rounded-sm transition-[border-color,transform,background-color] duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <MessageCircle className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
            Share via WhatsApp
          </a>
          <button
            type="button"
            onClick={handleCopyLink}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-medium text-ink hover:text-ink border border-rule hover:border-gold-line hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] bg-ivory/80 hover:bg-ivory rounded-sm transition-[color,border-color,transform,background-color] duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {copied ? (
              <span key="copied" className="inline-flex items-center gap-2 check-settle">
                <Check className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
                Invitation Link Copied
              </span>
            ) : (
              <span key="copy" className="inline-flex items-center gap-2">
                <Link2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                Copy Invitation Link
              </span>
            )}
          </button>
        </div>

        {onReplayIntro && (
          <div className="mt-5">
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 text-xs font-medium tracking-[0.16em] text-gold hover:text-ink transition-colors cursor-pointer underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm"
            >
              <PlayCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Replay Intro</span>
            </button>
          </div>
        )}

        <p className="mt-10 pt-6 border-t border-rule/80 text-xs text-ink-muted">
          With love and gratitude · {WEDDING.coupleDisplay} · 2027
        </p>
      </div>
    </footer>
  );
}
