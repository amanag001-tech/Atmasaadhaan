import React, { useState } from 'react';
import { BookOpen, ExternalLink, ShoppingCart, Star, X } from 'lucide-react';
import { useExchangeRate } from '../context/ExchangeRateContext';
import { BookFormatOption, BookItem } from '../types';
import { convertUsdToInr, formatInr } from '../utils/pricing';
import { BookCoverArt } from './BookCoverArt';
import { BookFormatsGrid } from './BookFormatsGrid';

interface BookExcerptModalProps {
  book: BookItem | null;
  onClose: () => void;
}

export const BookExcerptModal: React.FC<BookExcerptModalProps> = ({
  book,
  onClose,
}) => {
  const { rate } = useExchangeRate();
  const [selectedFormat, setSelectedFormat] =
    useState<BookFormatOption['type']>('kindle-ebook');

  if (!book) return null;

  const activeFormat =
    book.formats?.find((f) => f.type === selectedFormat) ||
    book.formats?.find((f) => f.available) ||
    book.formats?.[0];

  const activeInr =
    activeFormat && activeFormat.priceUsd > 0
      ? convertUsdToInr(activeFormat.priceUsd, rate)
      : book.priceUsd > 0
      ? convertUsdToInr(book.priceUsd, rate)
      : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-surface-container border border-outline-variant/25 shadow-2xl p-6 md:p-8 flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="h-32 shrink-0 hidden sm:block">
              <BookCoverArt book={book} />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                {book.statusBadge || book.tag}
                {book.pages > 0 ? ` · ${book.pages} Pages` : ''} · {book.language}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-semibold text-on-surface">
                {book.title}
              </h3>
              <p className="text-sm text-on-surface-variant">{book.subtitle}</p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-secondary pt-1.5">
                <span className="inline-flex items-center gap-1 font-semibold">
                  <Star className="w-3.5 h-3.5 text-secondary" />
                  {book.reviewsCount}
                </span>
                <span className="text-on-surface-variant">By Chandra Prakash Kediya</span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close book preview"
            className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-on-surface shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {book.formats && book.formats.length > 0 && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="font-bold uppercase tracking-wider text-on-surface">
                All Amazon Editions &amp; Exact Prices
              </span>
              <span className="text-secondary font-semibold tabular-nums">
                Auto Exchange Rate: $1 USD = ₹{rate}
              </span>
            </div>
            <BookFormatsGrid
              formats={book.formats}
              exchangeRate={rate}
              selectedType={activeFormat?.type}
              onSelectType={setSelectedFormat}
            />
          </div>
        )}

        <div className="rounded-xl bg-surface-container-low p-5 border border-outline-variant/20 flex flex-col gap-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
            <BookOpen className="w-4 h-4" />
            <span>Book Overview &amp; Reflection</span>
          </div>
          {book.excerpt.map((para, idx) => (
            <p
              key={idx}
              className="text-sm leading-relaxed text-on-surface-variant italic"
            >
              “{para}”
            </p>
          ))}
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface mb-2.5">
            Key Focus Areas
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {book.chapters.map((chapter) => (
              <li
                key={chapter}
                className="text-xs text-on-surface-variant bg-surface-container-high/70 px-3 py-2 rounded-lg"
              >
                {chapter}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-outline-variant/20 flex flex-wrap items-center justify-between gap-4">
          <div>
            {activeFormat ? (
              <>
                <span className="font-serif text-2xl font-semibold text-primary tabular-nums">
                  {activeFormat.type === 'kindle-plus'
                    ? activeFormat.usdDisplay
                    : `$${activeFormat.priceUsd.toFixed(2)} USD`}
                </span>
                {activeInr > 0 && (
                  <span className="text-sm font-semibold text-secondary ml-2 tabular-nums">
                    · ~{formatInr(activeInr)}
                  </span>
                )}
                <span className="text-xs text-on-surface-variant ml-2">
                  ({activeFormat.label}
                  {activeFormat.note ? ` · ${activeFormat.note}` : ''})
                </span>
              </>
            ) : (
              <>
                <span className="font-serif text-2xl font-semibold text-primary tabular-nums">
                  {book.priceDisplay}
                </span>
                <span className="text-sm font-semibold text-secondary ml-2 tabular-nums">
                  · {book.usdDisplay}
                </span>
              </>
            )}
          </div>
          <a
            href={book.amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>View on Amazon</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
