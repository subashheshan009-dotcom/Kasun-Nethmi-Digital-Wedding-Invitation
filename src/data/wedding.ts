export interface WeddingEvent {
  id: string;
  index: string;
  title: string;
  time: string;
  duration: string;
  location: string;
  attire: string;
  description: string;
  highlights: string[];
}

export interface RsvpRecord {
  guestName: string;
  attending: 'yes' | 'no';
  guestCount: number;
  note: string;
  submittedAt: string;
}

export const COUPLE_IMAGE_PATH = '/assets/aistudio/image_c54f8a4b.png';
export const QR_CODE_IMAGE_PATH = '/assets/aistudio/kasun_nethmi_wedding_qr_fb4ddf68.png';
export const INTRO_VIDEO_PATH =
  '/assets/aistudio/Blue_Floral_Aesthetic_Muslim_Wedding_Video_Invitation_9556b21f.mp4';
export const AMBIENT_BG_VIDEO_PATH =
  '/assets/aistudio/Unbreakable_Bonds__Bride___Her_Tribe___Gayan___Poojani___Wedding_Day__Danushka_Senadeera_Production__1080p60_dc408df6.mp4';

export const WEDDING = {
  groom: 'Kasun',
  bride: 'Nethmi',
  coupleDisplay: 'Kasun & Nethmi',
  monogram: 'K & N',
  invitationUrl: 'https://kasun-nethmi-digital-wedding-invitation.vercel.app',
  tagline: 'Together with their families, invite you to celebrate their wedding',
  dateLabel: 'Sunday, August 15, 2027',
  shortDate: 'August 15, 2027',
  // August 15, 2027 at 09:30 AM Sri Lanka Standard Time (UTC+05:30)
  targetIso: '2027-08-15T09:30:00+05:30',
  rsvpDeadline: 'July 20, 2027',
  venue: {
    name: 'Grand Kandyan Hotel',
    street: 'No. 89/10, Lady Gordon’s Drive',
    city: 'Kandy 20000, Sri Lanka',
    fullAddress: 'Grand Kandyan Hotel, No. 89/10, Lady Gordon’s Drive, Kandy 20000, Sri Lanka',
    hall: 'The Royal Pavilion & Grand Ballroom',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Grand+Kandyan+Hotel+Kandy+Sri+Lanka',
    parking: 'Complimentary valet and private courtyard parking on arrival',
    distance: 'Approx. 10 minutes from Kandy City Centre & Sri Dalada Maligawa',
  },
  parents: {
    groomParents: 'Mr. & Mrs. Wijeratne',
    brideParents: 'Mr. & Mrs. Jayasinghe',
  },
  whatsappNumber: '', // Leave empty so guests can choose any recipient/contact in WhatsApp on this starter template
};

export const SCHEDULE_EVENTS: WeddingEvent[] = [
  {
    id: 'poruwa',
    index: '01',
    title: 'Poruwa Ceremony',
    time: '9:30 AM',
    duration: '9:30 AM – 11:30 AM',
    location: 'The Royal Pavilion · Level 2',
    attire: 'Traditional Kandyan / Formal Pastel',
    description:
      'Join us for the sacred Sri Lankan Poruwa rituals, blessed with Ashtaka chants, the lighting of the ceremonial oil lamp, and traditional Jayamangala Gatha as Kasun and Nethmi begin their life together.',
    highlights: [
      'Auspicious arrival & welcome',
      'Traditional Poruwa & exchange of rings',
      'Kiribath table & family blessings',
    ],
  },
  {
    id: 'reception',
    index: '02',
    title: 'Wedding Reception',
    time: '12:30 PM',
    duration: '12:30 PM – 4:30 PM',
    location: 'The Grand Ballroom · Ground Floor',
    attire: 'Formal Lounge / Saree / Osariya',
    description:
      'Following the morning rituals, celebrate with us over a curated Sri Lankan and international banquet, heartfelt toasts, the cutting of the wedding cake, and live music overlooking the hills of Kandy.',
    highlights: [
      'Welcome refreshments & group portraits',
      'Ceremonial cake cutting & toasts',
      'Curated luncheon & live acoustic ensemble',
    ],
  },
];

export const VENUE_DETAILS = [
  {
    label: 'Venue',
    value: WEDDING.venue.name,
  },
  {
    label: 'Address',
    value: `${WEDDING.venue.street}, ${WEDDING.venue.city}`,
  },
  {
    label: 'Setting',
    value: WEDDING.venue.hall,
  },
  {
    label: 'Dress Code',
    value: 'Traditional Kandyan, Osariya, Saree, or Ivory & Sage Formal',
  },
  {
    label: 'Arrival & Parking',
    value: WEDDING.venue.parking,
  },
  {
    label: 'Proximity',
    value: WEDDING.venue.distance,
  },
];

export function buildGoogleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${WEDDING.coupleDisplay} Wedding Ceremony & Reception`,
    dates: '20270815T040000Z/20270815T110000Z',
    details: `${WEDDING.tagline}\n\nPoruwa Ceremony: 9:30 AM\nWedding Reception: 12:30 PM\n\nVenue: ${WEDDING.venue.fullAddress}`,
    location: WEDDING.venue.fullAddress,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsCalendarFile(): void {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kasun and Nethmi//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:kasun-nethmi-wedding-2027@wedding.local',
    'DTSTAMP:20261225T000000Z',
    'DTSTART:20270815T040000Z',
    'DTEND:20270815T110000Z',
    `SUMMARY:${WEDDING.coupleDisplay} — Wedding Celebration`,
    `DESCRIPTION:Poruwa Ceremony at 9:30 AM | Reception at 12:30 PM\\n${WEDDING.venue.fullAddress}`,
    `LOCATION:${WEDDING.venue.fullAddress}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], {type: 'text/calendar;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'kasun-nethmi-wedding-2027.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function buildWhatsAppRsvpUrl(record: RsvpRecord): string {
  const attendanceLine =
    record.attending === 'yes'
      ? `Joyfully Attending (${record.guestCount} ${record.guestCount === 1 ? 'guest' : 'guests'})`
      : 'Regretfully Unable to Attend';

  const parts = [
    `Hello ${WEDDING.coupleDisplay},`,
    '',
    `RSVP for your wedding on ${WEDDING.shortDate}:`,
    `Name: ${record.guestName}`,
    `Status: ${attendanceLine}`,
  ];

  if (record.note.trim()) {
    parts.push(`Message / Dietary Note: ${record.note.trim()}`);
  }

  parts.push('', 'Warmest wishes!');
  const text = encodeURIComponent(parts.join('\n'));
  return WEDDING.whatsappNumber
    ? `https://wa.me/${WEDDING.whatsappNumber}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

export function buildWhatsAppShareUrl(pageUrl: string): string {
  const message = encodeURIComponent(
    `You are warmly invited to the wedding of ${WEDDING.coupleDisplay}\n${WEDDING.dateLabel}\nPoruwa Ceremony at 9:30 AM · Reception at 12:30 PM\n${WEDDING.venue.name}, Kandy, Sri Lanka\n\nOpen Invitation: ${pageUrl}`
  );
  return `https://wa.me/?text=${message}`;
}
