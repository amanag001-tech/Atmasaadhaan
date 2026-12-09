import React, { useState } from 'react';
import { ASSETS } from '../data/atmasaadhaanData';
import { BookItem } from '../types';
import { BrandEmblem } from './BrandEmblem';

interface BookCoverArtProps {
  book: Pick<
    BookItem,
    'id' | 'title' | 'subtitle' | 'tagColor' | 'statusBadge' | 'publishedMonth' | 'coverImage'
  >;
  className?: string;
}

export const BookCoverArt: React.FC<BookCoverArtProps> = ({
  book,
  className = '',
}) => {
  const [failedCover, setFailedCover] = useState<string | undefined>();

  const hasCustomCover =
    Boolean(book.coverImage) &&
    book.coverImage !== ASSETS.logo &&
    failedCover !== book.coverImage;

  if (hasCustomCover) {
    return (
      <div
        className={`relative h-full max-w-full aspect-[3/4] rounded-xl border border-primary/40 shadow-2xl overflow-hidden bg-[#0f0c14] flex items-center justify-center select-none ${className}`}
      >
        <img
          src={book.coverImage}
          alt={`${book.title} book cover by Chandra Prakash Kediya — AtmaSaadhaan`}
          loading="lazy"
          decoding="async"
          onError={() => setFailedCover(book.coverImage)}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  const borderTone =
    book.tagColor === 'primary'
      ? 'border-primary/40 from-[#231914] via-[#171219] to-[#0f0c14]'
      : book.tagColor === 'tertiary'
      ? 'border-tertiary/40 from-[#14231d] via-[#12161d] to-[#0d1016]'
      : 'border-secondary/40 from-[#231e13] via-[#16131c] to-[#0e0c14]';

  const titleText = book.title;
  const parts = titleText.split('—');
  const mainTitle = parts[0].trim();
  const volumePart = parts[1] ? parts[1].trim() : '';

  return (
    <div
      className={`relative aspect-[2/3] h-full rounded-xl bg-gradient-to-b ${borderTone} border shadow-2xl px-3.5 py-3.5 flex flex-col justify-between text-center select-none overflow-hidden ${className}`}
    >
      <div
        className="absolute inset-2 rounded-lg border border-primary/15 pointer-events-none"
        aria-hidden="true"
      />
      <div className="flex flex-col items-center gap-0.5 pt-0.5 shrink-0">
        <span className="text-[8.5px] font-bold uppercase tracking-[0.18em] text-secondary/90">
          AtmaSaadhaan Press
        </span>
        {volumePart && (
          <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-tertiary">
            {volumePart}
          </span>
        )}
      </div>

      <div className="flex flex-col items-center gap-2 my-auto px-1 py-1">
        <BrandEmblem className="h-8 w-9 opacity-90 shrink-0" />
        <h4 className="font-serif text-[13px] sm:text-sm font-semibold text-on-surface leading-snug line-clamp-4">
          {mainTitle}
        </h4>
      </div>

      <div className="flex flex-col items-center gap-0.5 pb-0.5 border-t border-outline-variant/20 pt-1.5 shrink-0">
        <span className="text-[10px] font-semibold text-primary tracking-wide leading-tight">
          Chandra Prakash Kediya
        </span>
        <span className="text-[9px] text-on-surface-variant leading-tight">
          {book.statusBadge || book.publishedMonth || 'Amazon Edition'}
        </span>
      </div>
    </div>
  );
};
