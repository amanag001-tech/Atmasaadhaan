import React, { useEffect, useState } from 'react';
import { Cookie } from 'lucide-react';
import { PagePath } from '../types';
import { AppLink } from './AppLink';

const CONSENT_STORAGE_KEY = 'atmasaadhaan_cookie_consent_v1';
const GTM_CONTAINER_ID = 'GTM-528CTFFF';

type ConsentChoice = 'accepted' | 'essential' | null;

let analyticsInjected = false;

function loadGoogleAnalyticsAndTagManager(): void {
  if (analyticsInjected || typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }
  analyticsInjected = true;

  const w = window as unknown as {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };
  w.dataLayer = w.dataLayer || [];
  w.gtag =
    w.gtag ||
    function gtag(...args: unknown[]) {
      w.dataLayer?.push(args);
    };
  w.gtag('js', new Date());

  const gtmScript = document.createElement('script');
  gtmScript.async = true;
  gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`;
  document.head.appendChild(gtmScript);

  const gaMeasurementId = (
    (import.meta as unknown as { env?: Record<string, string | undefined> }).env
      ?.VITE_GA_MEASUREMENT_ID || ''
  ).trim();

  if (gaMeasurementId) {
    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
      gaMeasurementId
    )}`;
    document.head.appendChild(gaScript);
    w.gtag('config', gaMeasurementId, { anonymize_ip: true });
  }
}

interface CookieConsentBannerProps {
  onNavigate: (path: PagePath) => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  onNavigate,
}) => {
  const [choice, setChoice] = useState<ConsentChoice>('essential');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved === 'accepted') {
        setChoice('accepted');
        loadGoogleAnalyticsAndTagManager();
      } else if (saved === 'essential') {
        setChoice('essential');
      } else {
        setChoice(null);
      }
    } catch {
      setChoice(null);
    }
    setHydrated(true);
  }, []);

  if (!hydrated || choice !== null) {
    return null;
  }

  const handleAcceptAll = () => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, 'accepted');
    } catch {
      // Ignore storage quota errors
    }
    loadGoogleAnalyticsAndTagManager();
    setChoice('accepted');
  };

  const handleEssentialOnly = () => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, 'essential');
    } catch {
      // Ignore storage quota errors
    }
    setChoice('essential');
  };

  return (
    <aside
      role="dialog"
      aria-label="Cookie & Privacy Preferences"
      data-testid="cookie-consent-banner"
      className="fixed bottom-3 left-3 right-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-[calc(100%-3rem)] sm:max-w-3xl z-40 rounded-2xl bg-surface-container/96 backdrop-blur-md border border-outline-variant/35 shadow-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
    >
      <div className="flex items-start sm:items-center gap-2.5 min-w-0">
        <Cookie className="w-4 h-4 text-primary shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
        <p className="text-xs text-on-surface-variant leading-snug">
          <strong className="text-on-surface font-semibold">Privacy &amp; Cookies:</strong>{' '}
          Essential storage keeps your currency, theme &amp; text size. Analytics stay off unless accepted.{' '}
          <AppLink
            to="privacy-policy"
            onNavigate={onNavigate}
            className="text-primary underline underline-offset-2 font-semibold hover:text-secondary whitespace-nowrap"
          >
            Privacy Policy
          </AppLink>
        </p>
      </div>
      <div className="flex items-center justify-end gap-2 shrink-0">
        <button
          type="button"
          onClick={handleEssentialOnly}
          className="px-3.5 py-2 min-h-[40px] rounded-xl bg-surface-container-low border border-outline-variant/30 text-xs font-semibold text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={handleAcceptAll}
          className="px-3.5 py-2 min-h-[40px] rounded-xl bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors whitespace-nowrap"
        >
          Accept Analytics
        </button>
      </div>
    </aside>
  );
};
