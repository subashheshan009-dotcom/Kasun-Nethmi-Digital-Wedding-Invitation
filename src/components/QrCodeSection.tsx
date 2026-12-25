import React, {useState} from 'react';
import {ExternalLink, QrCode} from 'lucide-react';
import {QR_CODE_IMAGE_PATH, WEDDING} from '../data/wedding';
import {CornerSprig} from './BotanicalOrnament';
import {Reveal} from './Reveal';

export function QrCodeSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="qr-code"
      aria-labelledby="qr-code-heading"
      className="pb-20 sm:pb-28 bg-transparent"
    >
      <div className="max-w-2xl mx-auto px-5 sm:px-8 text-center">
        <Reveal>
          <div className="bg-[rgba(255,255,255,0.86)] backdrop-blur-[6px] border border-rule/80 rounded-sm px-6 py-5 sm:px-8 sm:py-6 max-w-md mx-auto shadow-[0_14px_36px_-28px_rgba(35,34,31,0.12)]">
            <p className="text-xs font-medium tracking-[0.2em] text-sage mb-2.5">
              Instant Access
            </p>
            <h2
              id="qr-code-heading"
              className="font-serif text-3xl sm:text-4xl font-medium text-ink [text-wrap:balance]"
            >
              Digital Invitation QR Code
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-ink-muted max-w-md mx-auto">
              Scan to open or share this digital invitation
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={140} variant="scale">
          <div className="group relative mt-8 sm:mt-10 w-full max-w-[290px] sm:max-w-[330px] mx-auto">
            {/* Subtle outer offset hairline matching the hero stationery frame */}
            <div
              className="absolute -inset-2 rounded-sm border border-gold-line/80 pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
              aria-hidden="true"
            />

            <div className="card-gold-accent relative bg-paper border border-rule rounded-sm p-3 sm:p-4 shadow-[0_18px_48px_-34px_rgba(35,34,31,0.16)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:border-gold-line group-hover:shadow-[0_24px_56px_-32px_rgba(154,118,56,0.22)]">
              {!imageFailed ? (
                <img
                  src={QR_CODE_IMAGE_PATH}
                  width={858}
                  height={958}
                  alt={`QR code for ${WEDDING.coupleDisplay} digital wedding invitation`}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-auto block rounded-[2px]"
                />
              ) : (
                <div className="aspect-[858/958] w-full flex flex-col items-center justify-center bg-sage-mist/50 border border-rule/80 rounded-[2px] px-6 text-center">
                  <QrCode className="w-10 h-10 text-sage stroke-[1.3] mb-3" aria-hidden="true" />
                  <p className="font-serif text-2xl text-ink">{WEDDING.coupleDisplay}</p>
                  <p className="text-xs text-ink-muted mt-1">{WEDDING.shortDate}</p>
                </div>
              )}
            </div>

            <CornerSprig className="hidden sm:block absolute -top-2.5 -left-2.5 w-8 h-8 pointer-events-none" />
            <CornerSprig className="hidden sm:block absolute -bottom-2.5 -right-2.5 w-8 h-8 rotate-180 pointer-events-none" />
          </div>
        </Reveal>

        <Reveal delayMs={220} variant="fade">
          <a
            href={WEDDING.invitationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 text-xs sm:text-sm text-sage hover:text-ink active:scale-[0.98] bg-[rgba(255,255,255,0.88)] backdrop-blur-[4px] border border-rule/80 underline underline-offset-4 decoration-gold-line hover:decoration-gold transition-[color,transform] duration-200 break-all sm:break-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm"
          >
            <span>{WEDDING.invitationUrl.replace(/^https?:\/\//, '')}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
