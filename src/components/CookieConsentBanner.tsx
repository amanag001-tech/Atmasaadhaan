import React, { useEffect, useState } from 'react';
import { Cookie } from 'lucide-react';
import { PagePath } from '../types';
import { AppLink } from './AppLink';

const CONSENT_STORAGE_KEY = 'atmasaadhaan_cookie_consent_v1';
type ConsentChoice = 'accepted' | 'essential' | null;

function updateAnalyticsConsent(accepted: boolean): void {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  w.gtag?.('consent', 'update', { analytics_storage: accepted ? 'granted' : 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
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
        updateAnalyticsConsent(true);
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

  if (!hydrated) return null;
  if (choice !== null) return <button type="button" onClick={() => setChoice(null)} className="fixed bottom-2 left-2 z-40 rounded-lg bg-surface-container border border-outline-variant/35 px-2 py-1 text-xs text-on-surface-variant">Cookie preferences</button>;

  const handleAcceptAll = () => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, 'accepted');
    } catch {
      // Ignore storage quota errors
    }
    updateAnalyticsConsent(true);
    setChoice('accepted');
  };

  const handleEssentialOnly = () => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, 'essential');
    } catch {
      // Ignore storage quota errors
    }
    updateAnalyticsConsent(false);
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
          Essential storage keeps your currency, theme &amp; text size. Analytics cookies are disabled unless accepted. Google may receive limited cookieless signals.{' '}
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
