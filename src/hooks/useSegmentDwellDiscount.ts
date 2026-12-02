import { useCallback, useEffect, useState } from 'react';
import { PagePath } from '../types';
import {
  isCourseOrSessionPage,
  SEGMENT_DWELL_MS,
} from '../utils/pricing';

interface UseSegmentDwellDiscountOptions {
  currentPath: PagePath;
  dwellMs?: number;
}

export function useSegmentDwellDiscount({
  currentPath,
  dwellMs = SEGMENT_DWELL_MS,
}: UseSegmentDwellDiscountOptions) {
  const [popupVisible, setPopupVisible] = useState(false);
  const [claimed, setClaimed] = useState(false);

  const isEligiblePage = isCourseOrSessionPage(currentPath);

  useEffect(() => {
    setPopupVisible(false);
    if (claimed || !isEligiblePage) {
      return;
    }

    const timer = window.setTimeout(() => {
      setPopupVisible(true);
    }, dwellMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [currentPath, dwellMs, claimed, isEligiblePage]);

  const dismissPopup = useCallback(() => {
    setPopupVisible(false);
  }, []);

  const availDiscount = useCallback(() => {
    setClaimed(true);
    setPopupVisible(false);
  }, []);

  return {
    popupVisible: popupVisible && isEligiblePage && !claimed,
    claimed,
    isEligiblePage,
    dismissPopup,
    availDiscount,
  };
}
