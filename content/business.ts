// Shared school details reviewed by the Jamstacks setup form.
import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours } from '../lib/hours.ts';

export const headline: string = "Every great musician started with one note.";
export const introduction = "Weekly one-to-one lessons in piano, strings, guitar, drums, woodwind and voice for ages 5 to adult, a five-minute walk from the Arts Centre.";
export const publicEmail = "hello@next-music-lessons.jamstacks.net";
export const publicPhone: string = "+61 3 7010 4632";
export const foundingYear: string = "2009";

// Street or landmark, town or suburb, region, postcode and country, one per line.
export const studioAddress: string = "Melbourne Recital Centre\nSouthbank\nVIC\n3006\nAU";
export const openingSchedule = "Mo-Th 14:30–20:00; Fr 14:30–18:00; Sa 08:30–16:00";
const studioDirections: string = "Studio 2, opposite the";
const travelNotes: readonly string[] = [
  'Five minutes’ walk from the Arts Centre tram stop (routes 1, 3, 5, 6, 16, 64, 67 and 72).',
  'Bike racks on Sturt Street, right outside the door.',
];
const termNote = "Lessons run in four 10-week terms that follow the Victorian school calendar. We close on public holidays and during school holidays, except for holiday workshops.";

const [streetAddress = '', addressLocality = '', addressRegion = '', postalCode = '', addressCountry = ''] =
  studioAddress.split('\n');
const address = streetAddress ? { streetAddress, addressLocality, addressRegion, postalCode, addressCountry } : null;
const wordmark = /^(.+)\s+(Music (?:School|Studio|Academy))$/i.exec(config.name);

export const business = {
  name: config.name,
  description: config.description,
  wordmark: wordmark?.[1] ?? config.name,
  wordmarkLine: [wordmark?.[2], address?.addressLocality].filter(Boolean).join(', '),
  introduction,
  email: publicEmail,
  phone: publicPhone,
  phoneHref: publicPhone ? 'tel:' + publicPhone.replace(/[^\d+]/g, '') : '',
  address,
  mapQuery: address ? [streetAddress, addressLocality, addressRegion, postalCode, addressCountry].filter(Boolean).join(', ') : '',
  directions: travelNotes,
  hours: parseOpeningHours(openingSchedule),
  termNote,
  enquiries: {
    introduction:
      'Ask about a trial lesson, a waitlist or group-class place, changing teacher or lesson length, or anything about our concerts.',
    usefulToInclude: [
      'The student’s name and age',
      'Which instrument (or two you can’t choose between)',
      'Any previous experience or grade',
      'Preferred days and times',
      'Preferred lesson length: 30, 45 or 60 minutes',
      'Whether you’d like to hire an instrument',
    ],
    reply: 'We’ll reply within two school days to suggest a teacher and a time. Nothing is set until we’ve agreed it with you.',
  },
};

/** Single-line studio address for display. */
export function formattedAddress(): string {
  if (!address) return '';
  const location = [address.addressLocality, address.addressRegion, address.postalCode].filter(Boolean).join(' ');
  return [[studioDirections, address.streetAddress].filter(Boolean).join(' '), location].filter(Boolean).join(', ');
}

/** Landmark directions describe the studio vicinity but do not assert a postal street address. */
export const postalAddress = address && {
  ...(studioDirections ? {} : { streetAddress }),
  addressLocality,
  ...(addressRegion ? { addressRegion } : {}),
  ...(postalCode ? { postalCode } : {}),
  addressCountry,
};
