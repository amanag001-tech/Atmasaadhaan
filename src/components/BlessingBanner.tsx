import React from 'react';
import { ArrowRight, Sparkles, Tag, X } from 'lucide-react';
import { useSegmentDwellDiscount } from '../hooks/useSegmentDwellDiscount';
import { PagePath } from '../types';
import {
  getSegmentDiscountCode,
  getSegmentDiscountPercent,
  getSegmentKindLabel,
} from '../utils/pricing';

interface BlessingBannerProps {
  currentPath: PagePath;
  onClaimBlessing: () => void;
}

export const BlessingBanner: React.FC<BlessingBannerProps> = ({
  currentPath,
  onClaimBlessing,
}) => {
  const { popupVisible, dismissPopup, availDiscount } = useSegmentDwellDiscount({
    currentPath,
  });

  if (!popupVisible) return null;

  const segmentLabel = getSegmentKindLabel(currentPath);
  const discountPercent = getSegmentDiscountPercent(currentPath) || 20;
  const activePromoCode = getSegmentDiscountCode(currentPath) || 'BLISS90';

  const handleAvailNow = () => {
    availDiscount();
    onClaimBlessing();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bliss90-modal-title"
    >
      <div className="relative w-full max-w-md rounded-3xl bg-surface-container-high border border-primary/35 p-6 sm:p-8 shadow-2xl flex flex-col gap-5">
        <button
          type="button"
          onClick={dismissPopup}
          aria-label="Close blessing discount popup"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2.5 text-primary">
          <span className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </span>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-secondary block">
              90-Second Seeker Blessing
            </span>
            <h2
              id="bliss90-modal-title"
              className="font-serif text-2xl font-semibold text-on-surface leading-tight"
            >
              {discountPercent}% Discount on Registration
            </h2>
          </div>
        </div>

        <p className="text-sm text-on-surface-variant leading-relaxed">
          Your sincere interest in <strong className="text-on-surface">{segmentLabel}</strong> unlocks a{' '}
          <strong className="text-primary font-semibold">{discountPercent}% Discount on Registration</strong>{' '}
          with code <strong className="font-mono text-secondary">{activePromoCode}</strong>{' '}
          (20% off TTC Courses via <span className="font-mono">BLISS90</span>; 10% off 1-on-1 Sessions via <span className="font-mono">SHANTI10</span>; donations carry no discount).
        </p>

        <div className="rounded-2xl bg-surface-container-low border border-outline-variant/25 p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-on-surface-variant">
            <Tag className="w-4 h-4 text-secondary shrink-0" />
            <span>{discountPercent}% Promo Code</span>
          </div>
          <span className="font-mono text-base font-bold text-secondary tracking-wider">
            {activePromoCode}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <button
            type="button"
            onClick={handleAvailNow}
            className="flex-1 py-3 px-5 rounded-full bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center justify-center gap-1.5"
          >
            <span>Avail {discountPercent}% Discount Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={dismissPopup}
            className="py-3 px-4 rounded-full bg-surface-container text-on-surface-variant text-xs font-semibold hover:text-on-surface transition-colors"
          >
            Continue Reading
          </button>
        </div>
      </div>
    </div>
  );
};
