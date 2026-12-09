import React, { useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  Plus,
  RefreshCw,
  ShoppingCart,
  Trash2,
  X,
} from 'lucide-react';
import { useExchangeRate } from '../context/ExchangeRateContext';
import { ASSETS, OFFICIAL_LINKS } from '../data/atmasaadhaanData';
import { BookFormatOption, BookItem } from '../types';
import { BookCoverArt } from './BookCoverArt';
import { BookExcerptModal } from './BookExcerptModal';
import { convertUsdToInr, formatInr } from '../utils/pricing';
import { getFormatUrl, getLiveFormats, splitBooks, isMudrashastraPart8, isMudrashastraPart9 } from '../utils/bookStatus';

interface BooksPageProps {
  books: BookItem[];
  bookFeedUrl: string;
  lastBookSyncAt: string;
  onSyncAmazonBooks: (feedUrl?: string) => Promise<{ message: string }>;
  onAddMonthlyBook: (payload: {
    title: string;
    subtitle: string;
    description: string;
    priceInr: number;
    priceUsd: number;
    amazonUrl: string;
    coverImage: string;
    pages: number;
    publishedMonth: string;
  }) => Promise<void>;
  onDeleteBook: (id: string) => Promise<void>;
}

const COVER_CHOICES = [
  { label: 'AtmaSaadhaan Sacred Crest Cover', value: ASSETS.logo },
];

export const BooksPage: React.FC<BooksPageProps> = ({
  books,
  bookFeedUrl,
  lastBookSyncAt,
  onSyncAmazonBooks,
  onAddMonthlyBook,
  onDeleteBook,
}) => {
  const { rate } = useExchangeRate();
  const { live: liveBooks, upcoming: upcomingBooks } = splitBooks(books);
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null);
  const [selectedFormatByBook, setSelectedFormatByBook] = useState<
    Record<string, BookFormatOption['type']>
  >({});
  const [panelMode, setPanelMode] = useState<'closed' | 'sync' | 'add'>(
    'closed'
  );
  const [feedInput, setFeedInput] = useState(bookFeedUrl);
  const [syncMessage, setSyncMessage] = useState('');
  const [busy, setBusy] = useState(false);

  // Add monthly release fields
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState(
    'Yoga, Breathwork & Conscious Living by Chandra Prakash Kediya'
  );
  const [description, setDescription] = useState('');
  const [priceInr, setPriceInr] = useState('499');
  const [priceUsd, setPriceUsd] = useState('6.99');
  const [amazonUrl, setAmazonUrl] = useState(OFFICIAL_LINKS.amazonBooks);
  const [coverImage, setCoverImage] = useState(ASSETS.logo);
  const [pages, setPages] = useState('224');
  const [publishedMonth, setPublishedMonth] = useState('Monthly Release');
  const [formError, setFormError] = useState('');

  const handleSync = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setBusy(true);
    try {
      const res = await onSyncAmazonBooks(feedInput);
      setSyncMessage(res.message);
    } finally {
      setBusy(false);
    }
  };

  const handleAddBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!title.trim() || !description.trim()) {
      setFormError('Please provide the book title and summary description.');
      return;
    }

    setBusy(true);
    try {
      await onAddMonthlyBook({
        title: title.trim(),
        subtitle: subtitle.trim(),
        description: description.trim(),
        priceInr: Number(priceInr) || 499,
        priceUsd: Number(priceUsd) || 6.99,
        amazonUrl: amazonUrl.trim() || OFFICIAL_LINKS.amazonBooks,
        coverImage,
        pages: Number(pages) || 224,
        publishedMonth: publishedMonth.trim() || 'Latest Release',
      });
      setTitle('');
      setDescription('');
      setPanelMode('closed');
      setSyncMessage('New monthly Amazon book added live to your catalog.');
    } finally {
      setBusy(false);
    }
  };

  const formattedSyncDate = lastBookSyncAt
    ? new Date(lastBookSyncAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : 'Recent';

  const renderBookCard = (book: BookItem, isLive: boolean) => {
    const kindlePreorder = !isLive && (isMudrashastraPart8(book) || isMudrashastraPart9(book));
    const liveFormats = getLiveFormats(book);
    const chosen =
      liveFormats.find((f) => f.type === selectedFormatByBook[book.id]) ??
      liveFormats.find((f) => f.type === 'kindle-ebook') ??
      liveFormats[0];
    const usd = chosen?.priceUsd ?? 0;
    const priceText = !chosen
      ? ''
      : chosen.type === 'kindle-plus' || usd === 0
      ? 'Free with Kindle Unlimited'
      : `$${usd.toFixed(2)} · ~${formatInr(convertUsdToInr(usd, rate))}`;

    return (
      <article
        key={book.id}
        className="flex flex-col bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/20 shadow-lg hover:-translate-y-1 transition-transform duration-200 relative"
      >
        <button
          type="button"
          onClick={() => setSelectedBook(book)}
          className="h-72 bg-surface-container-high relative overflow-hidden flex items-center justify-center p-4 w-full group"
        >
          <BookCoverArt book={book} className="group-hover:scale-105 transition-transform duration-300" />
          <span
            className={`absolute top-3 right-3 px-2.5 py-1 rounded text-[11px] font-bold ${
              isLive ? 'bg-surface-container-lowest/90 text-tertiary' : 'bg-primary text-on-primary'
            }`}
          >
            {isLive ? 'Live on Amazon' : 'Pre-Order'}
          </span>
        </button>

        <div className="p-6 flex flex-col flex-1 justify-between gap-4">
          <div className="flex flex-col gap-2">
            {book.id.startsWith('book-') && (
              <div className="flex justify-end">
                <button
                  type="button"
                  aria-label={`Remove '${book.title}'`}
                  onClick={() => onDeleteBook(book.id)}
                  className="p-1 rounded text-on-surface-variant hover:text-error"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
            <h2 className="font-serif text-xl lg:text-2xl font-semibold text-on-surface">
              {book.title}
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {book.description}
            </p>
          </div>

          <div className="pt-4 border-t border-surface-variant/30 flex flex-col gap-3">
            {isLive && chosen ? (
              <>
                <label
                  htmlFor={`edition-${book.id}`}
                  className="text-[10px] font-bold uppercase tracking-wider text-secondary"
                >
                  Buy from Amazon
                </label>
                <select
                  id={`edition-${book.id}`}
                  value={chosen.type}
                  onChange={(e) =>
                    setSelectedFormatByBook((prev) => ({
                      ...prev,
                      [book.id]: e.target.value as BookFormatOption['type'],
                    }))
                  }
                  className="px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                >
                  {liveFormats.map((fmt) => (
                    <option key={fmt.type} value={fmt.type}>
                      {fmt.label}
                      {fmt.priceUsd > 0 ? ` — $${fmt.priceUsd.toFixed(2)}` : ' — Kindle Unlimited'}
                    </option>
                  ))}
                </select>
                <span className="font-serif text-base font-semibold text-primary tabular-nums">
                  {priceText}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedBook(book)}
                    className="px-3 py-2 rounded-lg bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors inline-flex items-center gap-1"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Details</span>
                  </button>
                  <a
                    href={getFormatUrl(book, chosen)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 justify-center px-3.5 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>Buy {chosen.label} on Amazon</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </>
            ) : isLive ? (
              <a
                href={book.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Buy on Amazon</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ) : kindlePreorder ? (
              <>
                <span className="text-xs font-semibold text-secondary">Kindle eBook · Kindle Unlimited</span>
                {isMudrashastraPart8(book) && <span className="text-xs text-on-surface-variant">Release: January 2027</span>}
                {isMudrashastraPart9(book) && <span className="text-xs text-on-surface-variant">Release: February 2027</span>}
                <a href={book.amazonUrl} target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold inline-flex items-center justify-center gap-1.5">
                  <ShoppingCart className="w-4 h-4" /> Pre-Order on Amazon <ExternalLink className="w-3 h-3" />
                </a>
              </>
            ) : (
              <span className="text-xs font-semibold text-secondary">Pre-order details coming soon.</span>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-12 py-12 lg:py-20 flex flex-col gap-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl flex flex-col gap-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
            Authentic Indian Yoga Lineage Texts · Amazon USA · UK · EU · AU · IN
          </span>
          <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-on-surface leading-tight">
            Books by Chandra Prakash Kediya
          </h1>
          <p className="text-base text-on-surface-variant leading-relaxed">
            Practical guides to breath, purification and sacred gestures from the yogic tradition. Choose your edition and buy securely on Amazon, worldwide.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
          <button
            type="button"
            onClick={() =>
              setPanelMode((prev) => (prev === 'sync' ? 'closed' : 'sync'))
            }
            className="px-4 py-2.5 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors inline-flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5 text-tertiary" />
            <span>Auto-Sync Amazon</span>
          </button>
          <button
            type="button"
            onClick={() =>
              setPanelMode((prev) => (prev === 'add' ? 'closed' : 'add'))
            }
            className="px-4 py-2.5 rounded-full bg-surface-container-high border border-primary/30 text-primary text-xs font-semibold hover:bg-surface-variant transition-colors inline-flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Publish Monthly Book</span>
          </button>
          <a
            href={OFFICIAL_LINKS.amazonBooks}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container transition-colors inline-flex items-center gap-2 whitespace-nowrap"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Amazon Store</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {syncMessage && (
        <div className="rounded-xl bg-surface-container-low border border-tertiary/30 px-4 py-3 text-xs text-tertiary flex items-center justify-between gap-2">
          <span>{syncMessage}</span>
          <button
            type="button"
            onClick={() => setSyncMessage('')}
            aria-label="Dismiss catalog notice"
            className="text-on-surface-variant hover:text-on-surface"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Live Amazon Auto-Sync Settings */}
      {panelMode === 'sync' && (
        <form
          onSubmit={handleSync}
          className="bg-surface-container rounded-3xl p-6 lg:p-8 border border-tertiary/30 shadow-xl flex flex-col gap-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-on-surface">
                Live Amazon Books Auto-Sync
              </h2>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Last auto-sync: {formattedSyncDate}. Automatically monitors your Amazon catalog ({OFFICIAL_LINKS.amazonBooks}) and adds newly uploaded titles as soon as they appear—or connect a custom RSS/Atom/JSON author feed URL below.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPanelMode('closed')}
              aria-label="Close auto-sync panel"
              className="p-1.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-on-surface"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="url"
              value={feedInput}
              onChange={(e) => setFeedInput(e.target.value)}
              placeholder={OFFICIAL_LINKS.amazonBooks}
              className="flex-1 px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              disabled={busy}
              className="px-6 py-2.5 rounded-full bg-tertiary text-on-tertiary text-xs font-bold uppercase tracking-wider hover:bg-tertiary-fixed transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Save &amp; Sync Now</span>
            </button>
          </div>
        </form>
      )}

      {/* Add Monthly Published Amazon Book */}
      {panelMode === 'add' && (
        <form
          onSubmit={handleAddBook}
          className="bg-surface-container rounded-3xl p-6 lg:p-8 border border-primary/30 shadow-xl flex flex-col gap-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-semibold text-primary">
              Add Monthly Amazon Release
            </h2>
            <button
              type="button"
              onClick={() => setPanelMode('closed')}
              aria-label="Close add book panel"
              className="p-1.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-on-surface"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="book-title" className="text-xs font-semibold text-on-surface">
                Book Title *
              </label>
              <input
                id="book-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Mudra Vigyan for Daily Healing"
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="book-month" className="text-xs font-semibold text-on-surface">
                Publication Month
              </label>
              <input
                id="book-month"
                type="text"
                value={publishedMonth}
                onChange={(e) => setPublishedMonth(e.target.value)}
                placeholder="e.g., December 2026"
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="book-inr" className="text-xs font-semibold text-on-surface">
                Price INR (₹)
              </label>
              <input
                id="book-inr"
                type="number"
                value={priceInr}
                onChange={(e) => setPriceInr(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="book-usd" className="text-xs font-semibold text-on-surface">
                Price USD ($)
              </label>
              <input
                id="book-usd"
                type="number"
                step="0.01"
                value={priceUsd}
                onChange={(e) => setPriceUsd(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="book-url" className="text-xs font-semibold text-on-surface">
                Amazon Product / Store URL
              </label>
              <input
                id="book-url"
                type="url"
                value={amazonUrl}
                onChange={(e) => setAmazonUrl(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="book-cover" className="text-xs font-semibold text-on-surface">
                Book Cover Image
              </label>
              <select
                id="book-cover"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              >
                {COVER_CHOICES.map((c) => (
                  <option key={c.label} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 flex flex-col gap-1.5">
              <label htmlFor="book-desc" className="text-xs font-semibold text-on-surface">
                Book Description *
              </label>
              <textarea
                id="book-desc"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe yogic practices, mantras, or wisdom covered..."
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="book-pages" className="text-xs font-semibold text-on-surface">
                Pages &amp; Subtitle
              </label>
              <input
                id="book-pages"
                type="number"
                value={pages}
                onChange={(e) => setPages(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                aria-label="Book subtitle"
                className="px-4 py-2 rounded-xl bg-surface-container-low border border-outline-variant/25 text-xs text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          {formError && <p className="text-xs text-error">{formError}</p>}

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={busy}
              className="px-6 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-secondary-container transition-colors"
            >
              Add to Amazon Books Catalog
            </button>
          </div>
        </form>
      )}

      {/* Publication status (updates automatically) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-surface-container rounded-2xl p-5 border border-tertiary/30 flex flex-col gap-1">
          <span className="font-serif text-2xl font-semibold text-tertiary tabular-nums">
            {liveBooks.length} Live now
          </span>
          <span className="text-xs text-on-surface-variant">
            Available on Amazon in Kindle, Paperback &amp; Hardcover
          </span>
        </div>
        <div className="bg-surface-container rounded-2xl p-5 border border-secondary/30 flex flex-col gap-1">
          <span className="font-serif text-2xl font-semibold text-secondary tabular-nums">
            {upcomingBooks.length} Pre-Order
          </span>
          <span className="text-xs text-on-surface-variant">
            Reserve upcoming titles on Amazon
          </span>
        </div>
      </div>

      {/* Released books, oldest first */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {liveBooks.map((book) => renderBookCard(book, true))}
      </div>

      {upcomingBooks.length > 0 && (
        <section className="flex flex-col gap-6" aria-labelledby="upcoming-books-heading">
          <h2
            id="upcoming-books-heading"
            className="font-serif text-3xl font-semibold text-on-surface"
          >
            Pre-Order Books
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingBooks.map((book) => renderBookCard(book, false))}
          </div>
        </section>
      )}

      <div className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/20 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <h3 className="font-serif text-2xl font-semibold text-on-surface">
            Browse every book on Amazon
          </h3>
          <p className="text-sm text-on-surface-variant">
            {liveBooks.length} {liveBooks.length === 1 ? 'title is' : 'titles are'} live now
            {upcomingBooks.length > 0 ? `, with ${upcomingBooks.length} more on the way.` : '.'}
          </p>
        </div>
        <a
          href={OFFICIAL_LINKS.amazonBooks}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container transition-colors inline-flex items-center gap-2 shrink-0 whitespace-nowrap"
        >
          <span>Open Amazon Store</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      <BookExcerptModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </div>
  );
};
