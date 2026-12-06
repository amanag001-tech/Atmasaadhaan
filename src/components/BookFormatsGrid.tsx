import React from 'react';
import { BookFormatOption } from '../types';
import { convertUsdToInr, formatInr } from '../utils/pricing';

interface BookFormatsGridProps {
  formats?: BookFormatOption[];
  exchangeRate: number;
  selectedType?: BookFormatOption['type'];
  onSelectType?: (type: BookFormatOption['type']) => void;
  compact?: boolean;
}

export const BookFormatsGrid: React.FC<BookFormatsGridProps> = ({
  formats,
  exchangeRate,
  selectedType,
  onSelectType,
  compact = false,
}) => {
  if (!formats || formats.length === 0) return null;

  return (
    <div className={`grid grid-cols-2 gap-1.5 ${compact ? '' : 'sm:grid-cols-4 gap-2.5'}`}>
      {formats.map((fmt) => {
        const isSelected = selectedType === fmt.type;
        const computedInr =
          fmt.priceUsd > 0 ? convertUsdToInr(fmt.priceUsd, exchangeRate) : 0;

        const priceLine =
          fmt.type === 'kindle-plus'
            ? fmt.available
              ? '$0.00 (Kindle+)'
              : fmt.usdDisplay
            : fmt.available
            ? `$${fmt.priceUsd.toFixed(2)}`
            : fmt.usdDisplay;

        const subLine =
          fmt.type === 'kindle-plus'
            ? fmt.note || 'Included'
            : fmt.available && computedInr > 0
            ? fmt.note
              ? `~${formatInr(computedInr)} · ${fmt.note}`
              : `~${formatInr(computedInr)}`
            : fmt.note || 'Scheduled Release';

        return (
          <button
            key={fmt.type}
            type="button"
            onClick={() => onSelectType?.(fmt.type)}
            className={`text-left rounded-lg border px-2.5 py-2 transition-colors ${
              isSelected
                ? 'border-primary/60 bg-primary/10'
                : 'border-outline-variant/20 bg-surface-container-low hover:border-primary/35'
            } ${!fmt.available ? 'opacity-80' : ''}`}
          >
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant block">
              {fmt.label}
            </span>
            <span className="text-xs font-semibold text-primary tabular-nums block mt-0.5">
              {priceLine}
            </span>
            <span className="text-[10px] font-semibold text-secondary tabular-nums block">
              {subLine}
            </span>
          </button>
        );
      })}
    </div>
  );
};
