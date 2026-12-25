import React, {useEffect, useState} from 'react';
import {Check, MessageCircle, Minus, Plus, RotateCcw} from 'lucide-react';
import {buildWhatsAppRsvpUrl, RsvpRecord, WEDDING} from '../data/wedding';
import {FloralDivider} from './BotanicalOrnament';
import {Reveal} from './Reveal';

const STORAGE_KEY = 'kasun_nethmi_rsvp_v1';

export function RsvpSection() {
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState(2);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<RsvpRecord | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as RsvpRecord;
        if (parsed?.guestName && (parsed.attending === 'yes' || parsed.attending === 'no')) {
          setSubmitted(parsed);
          setGuestName(parsed.guestName);
          setAttending(parsed.attending);
          setGuestCount(parsed.guestCount || 1);
          setNote(parsed.note || '');
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const persistRsvp = (record: RsvpRecord) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage write errors
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleanedName = guestName.trim();
    if (cleanedName.length < 2) {
      setError('Please enter your full name so we can reserve your invitation.');
      return;
    }

    setError('');
    const record: RsvpRecord = {
      guestName: cleanedName,
      attending,
      guestCount: attending === 'yes' ? guestCount : 0,
      note: note.trim(),
      submittedAt: new Date().toISOString(),
    };

    persistRsvp(record);
    setSubmitted(record);
  };

  const handleEditRsvp = () => {
    setSubmitted(null);
  };

  const previewRecord: RsvpRecord = {
    guestName: guestName.trim() || 'Guest',
    attending,
    guestCount: attending === 'yes' ? guestCount : 0,
    note: note.trim(),
    submittedAt: new Date().toISOString(),
  };

  return (
    <section id="rsvp" className="scroll-mt-20 py-20 sm:py-28 bg-transparent">
      <div className="max-w-2xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="text-center mb-8 sm:mb-10 bg-[rgba(255,255,255,0.86)] backdrop-blur-[6px] border border-rule/80 rounded-sm px-6 py-6 sm:px-8 sm:py-7 shadow-[0_14px_36px_-28px_rgba(35,34,31,0.12)]">
            <p className="text-xs font-medium tracking-[0.2em] text-sage mb-2.5">
              Kindly Respond
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-ink [text-wrap:balance]">
              RSVP
            </h2>
            <p className="text-sm sm:text-[15px] text-ink-muted mt-3 max-w-md mx-auto">
              Please share your response by{' '}
              <span className="text-ink font-medium">{WEDDING.rsvpDeadline}</span> so
              we may warmly prepare for your arrival.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={140} variant="scale">
          <div className="card-gold-accent bg-[rgba(255,255,255,0.92)] backdrop-blur-[6px] border border-rule rounded-sm p-6 sm:p-10 shadow-[0_18px_48px_-34px_rgba(35,34,31,0.16)] transition-shadow duration-500 hover:shadow-[0_24px_56px_-34px_rgba(154,118,56,0.2)]">
            {submitted ? (
              <div key="rsvp-confirmed" className="text-center py-4 state-swap-enter">
                <div className="w-12 h-12 rounded-full bg-sage-mist border border-sage/20 text-sage mx-auto flex items-center justify-center mb-5 check-settle">
                  <Check className="w-6 h-6" aria-hidden="true" />
                </div>

                <p className="text-xs font-medium tracking-[0.2em] text-gold mb-2">
                  Response Saved
                </p>

                <h3 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
                  {submitted.attending === 'yes'
                    ? `We Look Forward to Seeing You, ${submitted.guestName}`
                    : `Thank You for Letting Us Know, ${submitted.guestName}`}
                </h3>

                <p className="mt-3 text-[15px] text-ink-muted leading-relaxed max-w-md mx-auto">
                  {submitted.attending === 'yes'
                    ? `Your seat${submitted.guestCount > 1 ? 's' : ''} (${submitted.guestCount} ${
                        submitted.guestCount === 1 ? 'guest' : 'guests'
                      }) for ${WEDDING.shortDate} at ${WEDDING.venue.name} are noted. You may also send your confirmation directly via WhatsApp below.`
                    : `We will sincerely miss celebrating with you in Kandy, and we thank you for your warm thoughts and blessings.`}
                </p>

                <div className="mt-7 pt-6 border-t border-rule text-left max-w-sm mx-auto space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-ink-muted">Guest</span>
                    <span className="font-medium text-ink text-right">{submitted.guestName}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-ink-muted">Attendance</span>
                    <span className="font-medium text-ink">
                      {submitted.attending === 'yes' ? 'Joyfully Attending' : 'Unable to Attend'}
                    </span>
                  </div>
                  {submitted.attending === 'yes' && (
                    <div className="flex justify-between gap-4">
                      <span className="text-ink-muted">Number of Guests</span>
                      <span className="font-medium text-ink tabular-nums">
                        {submitted.guestCount}
                      </span>
                    </div>
                  )}
                  {submitted.note && (
                    <div className="pt-2 border-t border-rule/70">
                      <span className="text-ink-muted block text-xs mb-1">Note / Wishes</span>
                      <span className="text-ink italic">“{submitted.note}”</span>
                    </div>
                  )}
                </div>

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={buildWhatsAppRsvpUrl(submitted)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 bg-sage hover:bg-ink hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] text-ivory text-sm font-medium rounded-sm transition-[background-color,transform,box-shadow] duration-200 hover:shadow-[0_10px_24px_-12px_rgba(74,94,80,0.5)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Send Confirmation on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleEditRsvp}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 bg-ivory border border-rule hover:border-gold-line hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] text-ink text-sm font-medium rounded-sm transition-[border-color,transform,background-color] duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <RotateCcw className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
                    Update RSVP
                  </button>
                </div>
              </div>
            ) : (
              <form
                key="rsvp-form"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6 state-swap-enter"
              >
                {/* Guest Name */}
                <div>
                  <label
                    htmlFor="guest-name"
                    className="block text-xs font-medium tracking-[0.16em] text-ink-muted mb-2"
                  >
                    Guest Name
                  </label>
                  <input
                    id="guest-name"
                    name="guestName"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="e.g., Dilshan Perera & Family"
                    className="w-full min-h-[48px] px-4 py-3 text-[15px] bg-ivory/70 border border-rule rounded-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-gold focus:bg-paper transition-[border-color,background-color] duration-200"
                  />
                  {error && (
                    <p role="alert" className="mt-2 text-xs text-red-700 state-swap-enter">
                      {error}
                    </p>
                  )}
                </div>

                {/* Attending Yes/No Segmented Toggle */}
                <fieldset>
                  <legend className="block text-xs font-medium tracking-[0.16em] text-ink-muted mb-2">
                    Will You Attend?
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setAttending('yes')}
                      aria-pressed={attending === 'yes'}
                      className={`min-h-[48px] px-4 py-3 rounded-sm border text-sm font-medium flex items-center justify-center gap-2 transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                        attending === 'yes'
                          ? 'bg-sage border-sage text-ivory'
                          : 'bg-ivory/60 border-rule text-ink hover:border-gold-line'
                      }`}
                    >
                      {attending === 'yes' && (
                        <Check className="w-4 h-4 shrink-0 check-settle" aria-hidden="true" />
                      )}
                      Yes, Joyfully Attending
                    </button>

                    <button
                      type="button"
                      onClick={() => setAttending('no')}
                      aria-pressed={attending === 'no'}
                      className={`min-h-[48px] px-4 py-3 rounded-sm border text-sm font-medium flex items-center justify-center gap-2 transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                        attending === 'no'
                          ? 'bg-ink border-ink text-ivory'
                          : 'bg-ivory/60 border-rule text-ink hover:border-gold-line'
                      }`}
                    >
                      {attending === 'no' && (
                        <Check className="w-4 h-4 shrink-0 check-settle" aria-hidden="true" />
                      )}
                      Regretfully Unable
                    </button>
                  </div>
                </fieldset>

                {/* Number of Guests Stepper */}
                {attending === 'yes' && (
                  <div className="state-swap-enter flex items-center justify-between gap-4 py-4 px-4 bg-ivory/60 border border-rule rounded-sm">
                    <div>
                      <p className="text-sm font-medium text-ink">Number of Guests</p>
                      <p className="text-xs text-ink-muted">Including yourself</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setGuestCount((prev) => Math.max(1, prev - 1))}
                        disabled={guestCount <= 1}
                        aria-label="Decrease number of guests"
                        className="w-11 h-11 rounded-sm border border-rule bg-paper text-ink flex items-center justify-center hover:border-gold-line active:scale-[0.94] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-[border-color,transform,opacity] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                      >
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <span
                        key={guestCount}
                        className="w-7 text-center font-serif text-2xl font-medium text-ink tabular-nums count-pop"
                        aria-live="polite"
                      >
                        {guestCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => setGuestCount((prev) => Math.min(6, prev + 1))}
                        disabled={guestCount >= 6}
                        aria-label="Increase number of guests"
                        className="w-11 h-11 rounded-sm border border-rule bg-paper text-ink flex items-center justify-center hover:border-gold-line active:scale-[0.94] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-[border-color,transform,opacity] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Optional Message / Dietary Wishes */}
                <div>
                  <label
                    htmlFor="guest-note"
                    className="block text-xs font-medium tracking-[0.16em] text-ink-muted mb-2"
                  >
                    Wishes or Dietary Note <span className="font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="guest-note"
                    name="note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Vegetarian meal preference or warm wishes for the couple..."
                    className="w-full px-4 py-3 text-[15px] bg-ivory/70 border border-rule rounded-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-gold focus:bg-paper transition-[border-color,background-color] duration-200 resize-none"
                  />
                </div>

                {/* Action buttons */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="btn-gold-sheen flex-1 min-h-[48px] px-7 py-3 bg-ink hover:bg-sage hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] text-ivory text-sm font-medium tracking-wide rounded-sm transition-[background-color,transform,box-shadow] duration-200 hover:shadow-[0_10px_24px_-12px_rgba(74,94,80,0.5)] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                  >
                    Confirm RSVP
                  </button>
                  <a
                    href={buildWhatsAppRsvpUrl(previewRecord)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (guestName.trim().length < 2) {
                        e.preventDefault();
                        setError('Please enter your name before opening WhatsApp.');
                        return;
                      }
                      persistRsvp(previewRecord);
                      setSubmitted(previewRecord);
                    }}
                    className="btn-gold-sheen inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 bg-paper border border-gold-line hover:border-gold hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] text-ink text-sm font-medium rounded-sm transition-[border-color,transform,background-color] duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <MessageCircle className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
                    WhatsApp RSVP
                  </a>
                </div>
              </form>
            )}
          </div>
        </Reveal>

        <Reveal delayMs={240} variant="fade">
          <FloralDivider className="mt-16" />
        </Reveal>
      </div>
    </section>
  );
}
