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
  for (const book of books) {
    (isBookLive(book, now) ? live : upcoming).push(book);
  }
  return { live, upcoming };
}
