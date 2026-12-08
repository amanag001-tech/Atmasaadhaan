import type { BookFormatOption, BookItem } from '../types';

/** An edition is live when it is marked available and its release date (if any) has arrived. */
export function isFormatLive(fmt: BookFormatOption, now: Date = new Date()): boolean {
  if (!fmt.available) return false;
  if (!fmt.releaseDate) return true;
  const release = new Date(`${fmt.releaseDate}T00:00:00`);
  return Number.isNaN(release.getTime()) || release.getTime() <= now.getTime();
}

export function getLiveFormats(book: BookItem, now: Date = new Date()): BookFormatOption[] {
  return (book.formats ?? []).filter((fmt) => isFormatLive(fmt, now));
}

/** A book is live once at least one edition is live. Books with no edition list are live unless flagged upcoming. */
export function isBookLive(book: BookItem, now: Date = new Date()): boolean {
  if (isMudrashastraPart9(book) && now < new Date('2027-02-01T00:00:00+05:30')) return false;
  if (book.formats && book.formats.length > 0) {
    return getLiveFormats(book, now).length > 0;
  }
  return !book.upcoming && book.statusBadge !== 'Going Live in Dec';
}

export function getFormatUrl(book: BookItem, fmt: BookFormatOption): string {
  return fmt.url || book.amazonUrl;
}

/** Released books first (in their original release order), upcoming books at the end. */
export function splitBooks(books: BookItem[], now: Date = new Date()) {
  const live: BookItem[] = [];
  const upcoming: BookItem[] = [];
  let part9Seen = false;
  for (const original of books) {
    if (isMudrashastraPart9(original) && part9Seen) continue;
    if (isMudrashastraPart9(original)) part9Seen = true;
    const book = isMudrashastraPart9(original) ? enrichPart9(original, now) : original;
    (isBookLive(book, now) ? live : upcoming).push(book);
  }
  return { live, upcoming };
}

function isMudrashastraPart9(book: BookItem): boolean {
  return /mudrashastra/i.test(book.title) && /(?:part|book|vol(?:ume)?\.?)\s*9\b/i.test(book.title.normalize('NFKC'));
}
function enrichPart9(book: BookItem, now: Date): BookItem {
  const upcoming = now < new Date('2027-02-01T00:00:00+05:30');
  return {...book, title:'Mudrashastra: The Science of Sacred Gestures (Part 9)', description:'The ninth volume of Mudrashastra by Chandra Prakash Kediya explores the Tantric path and the movement from meditation toward union. Discover the traditional Shiva–Shakti concept, the relationship between consciousness and energy, and the integration of Mudra, Mantra and ritual (Kriya). Detailed practice guidance for sacred gestures such as Sumukha and Surabhi Mudra includes traditional references, symbolism, preparation, technique, duration, awareness, precautions and contraindications. Designed for yoga practitioners, teachers and spiritual seekers, this manual emphasizes gradual development, responsible practice and the integration of awareness into daily life.', subtitle:'Mudrashastra Series · Authored by Chandra Prakash Kediya', rating:'Chandra Prakash Kediya', reviewsCount:'Mudrashastra Vol. 9 · February 2027', language:'English', chapters:['Integration, Continuity & Path Awareness','From Meditation to Union','The Tantric Path','Shiva–Shakti Concept','Ritual & Mantra Integration','Tantric Mudras','Sumukha Mudra','Surabhi Mudra'], excerpt:['Awareness transforms technique into experience.'], ...(upcoming ? {upcoming:true,tag:'Upcoming',statusBadge:'Upcoming',publishedMonth:'February 2027',formatLabel:'Coming February 2027',priceDisplay:'Coming February 2027',usdDisplay:'Coming February 2027',formats:(book.formats || []).map(f=>({...f,available:false}))} : {})};
}
