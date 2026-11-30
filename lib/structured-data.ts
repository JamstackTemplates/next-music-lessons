import { business, postalAddress } from '../content/business.ts';
import { upcomingConcerts } from '../content/concerts.ts';
import { instruments } from '../content/instruments.ts';
import { zoneOffset } from './format.ts';
import { absoluteUrl } from './paths.ts';

/** MusicSchool derived from content, with upcoming concerts as MusicEvent entries. */
export function businessStructuredData(timeZone: string) {
  const url = absoluteUrl('/');
  const address = postalAddress ? { '@type': 'PostalAddress', ...postalAddress } : undefined;
  const openingHoursSpecification = business.hours.filter(h => h.opens && h.closes).map(h => ({
    '@type': 'OpeningHoursSpecification', dayOfWeek: 'https://schema.org/' + h.day, opens: h.opens, closes: h.closes,
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'MusicSchool',
    name: business.name,
    description: business.description,
    ...(address ? { address } : {}),
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    knowsAbout: instruments.map(i => i.name),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
    event: upcomingConcerts().map(concert => ({
      '@type': 'MusicEvent',
      name: `${concert.title}, ${business.name}`,
      startDate: `${concert.date}T${concert.startTime}:00${timeZone ? zoneOffset(concert.date, concert.startTime, timeZone) : ''}`,
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      isAccessibleForFree: true,
      description: `${concert.performers}. ${concert.entry}.`,
      location: { '@type': 'Place', name: concert.venue, ...(address ? { address } : {}) },
      organizer: { '@type': 'MusicSchool', name: business.name },
    })),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
