import React from 'react';
import { ExternalLink } from 'lucide-react';
import {
  OFFICIAL_LINKS,
  SACRED_CENTERS,
  SOCIAL_CHANNELS,
} from '../data/atmasaadhaanData';
import { PagePath } from '../types';
import { AppLink } from './AppLink';
import { BrandEmblem } from './BrandEmblem';

interface FooterProps {
  onNavigate: (path: PagePath, preselectId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const quickLinks: { label: string; path: PagePath; preselectId?: string }[] = [
    { label: 'All TTC Courses (100–500hr · USD)', path: 'ttc-courses' },
    { label: 'Sunday Meditation & 7-Day Programs', path: 'programs-and-sunday-seva' },
    { label: 'Yoga for Beginners & Seniors', path: 'yoga-for-beginners-and-seniors' },
    { label: 'Yoga for Women & Housewives', path: 'yoga-for-women-and-housewives' },
    { label: 'Yoga for Working Professionals', path: 'yoga-for-working-professionals' },
    { label: 'Yoga for Students & Gen Z', path: 'yoga-for-students-and-gen-z' },
    { label: 'Personal 1-on-1 Sessions', path: 'personal-sessions' },
    { label: 'Lal-Kitab & Vedic Astrology (1-on-1)', path: 'personal-astrology' },
    { label: 'Frequently Asked Questions (FAQ)', path: 'faq' },
    { label: 'Yoga, Pranayama & Healing Blog', path: 'blog' },
    { label: 'Books by Chandra Prakash Kediya', path: 'books' },
    { label: 'Student Stories & Testimonials', path: 'testimonials' },
    { label: 'About AtmaSaadhaan', path: 'about-us' },
  ];

  return (
    <footer className="w-full bg-surface-container-lowest text-on-surface-variant border-t border-outline-variant/20">
      <div className="max-w-7xl mx-auto px-5 lg:px-12 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Column 1: Brand & Lineage */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <BrandEmblem className="h-12 w-14" />
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold text-primary leading-none">
                  AtmaSaadhaan
                </span>
                <span className="text-[10px] font-bold tracking-[0.14em] text-on-surface-variant uppercase mt-1">
                  From Blockages to Bliss
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-on-surface-variant">
              Online Yoga Teacher Training from India, Live Online Pranayama Classes, Online Kundalini Awakening Course tracks, and Spiritual Energy Healing guided live from Kolkata for students in the USA, UK, Europe, and Australia.
            </p>
            <p className="text-[11px] font-bold text-secondary uppercase tracking-wider">
              Explore Within · Awaken Within · Transform Within
            </p>
          </div>

          {/* Column 2: Quick Pathways */}
          <div className="flex flex-col gap-3">
            <h4 className="font-serif text-xl font-semibold text-on-surface">
              Quick Pathways
            </h4>
            <ul className="flex flex-col gap-2 text-sm">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <AppLink
                    to={item.path}
                    preselectId={item.preselectId}
                    onNavigate={onNavigate}
                    className="text-left text-on-surface-variant hover:text-primary transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Location & Socials */}
          <div className="flex flex-col gap-3">
            <h4 className="font-serif text-xl font-semibold text-on-surface">
              Location &amp; Community
            </h4>
            <div className="flex flex-col gap-3 text-sm">
              {SACRED_CENTERS.map((center) => (
                <div key={center.name}>
                  <p className="font-semibold text-on-surface">{center.name}</p>
                  <p className="text-on-surface-variant text-xs">{center.address}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {SOCIAL_CHANNELS.map((channel) => (
                <a
                  key={channel.name}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-on-surface-variant hover:text-primary transition-colors inline-flex items-center gap-1"
                >
                  <span>{channel.name}</span>
                  <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Connect & Donation */}
          <div className="flex flex-col gap-3">
            <h4 className="font-serif text-xl font-semibold text-on-surface">
              Connect &amp; Donation
            </h4>
            <div className="flex flex-col gap-2 text-sm">
              <a
                href={OFFICIAL_LINKS.whatsappPrimary}
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-surface-variant hover:text-primary transition-colors tabular-nums"
              >
                WhatsApp: {OFFICIAL_LINKS.phonePrimary}
              </a>
              <a
                href={OFFICIAL_LINKS.whatsappSecondary}
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-surface-variant hover:text-primary transition-colors tabular-nums"
              >
                WhatsApp: {OFFICIAL_LINKS.phoneSecondary}
              </a>
              <a
                href={`mailto:${OFFICIAL_LINKS.email}`}
                className="text-on-surface-variant hover:text-primary transition-colors"
              >
                Email: {OFFICIAL_LINKS.email}
              </a>
              <div className="pt-2 flex flex-col gap-2">
                <AppLink
                  to="course-registration"
                  onNavigate={onNavigate}
                  className="px-4 py-2.5 min-h-[44px] rounded-lg bg-surface-container-high text-on-surface text-xs font-semibold text-center hover:bg-surface-variant transition-colors inline-flex items-center justify-center"
                >
                  Courses &amp; Training Registration
                </AppLink>
                <AppLink
                  to="donation-seva"
                  onNavigate={onNavigate}
                  className="px-4 py-2.5 min-h-[44px] rounded-lg bg-primary-container text-on-primary text-xs font-semibold text-center hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center justify-center"
                >
                  Donation — AtmaSaadhaan (UPI / PayPal / Wise)
                </AppLink>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-surface-container-high/60 flex flex-col lg:flex-row items-center justify-between gap-4 text-center lg:text-left">
          <p className="font-serif text-lg italic text-primary/90">
            “Explore Within. Awaken Within. Transform Within.”
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs">
            <AppLink
              to="privacy-policy"
              data-testid="footer-link-privacy-policy"
              onNavigate={onNavigate}
              className="text-on-surface-variant hover:text-primary transition-colors underline underline-offset-4 py-1"
            >
              Privacy Policy
            </AppLink>
            <AppLink
              to="refund-policy"
              data-testid="footer-link-refund-policy"
              onNavigate={onNavigate}
              className="text-on-surface-variant hover:text-primary transition-colors underline underline-offset-4 py-1"
            >
              Return &amp; Refund Policy
            </AppLink>
            <AppLink
              to="terms-and-conditions"
              data-testid="footer-link-terms-and-conditions"
              onNavigate={onNavigate}
              className="text-on-surface-variant hover:text-primary transition-colors underline underline-offset-4 py-1"
            >
              Terms &amp; Conditions
            </AppLink>
          </div>
          <p className="text-xs text-on-surface-variant">
            © 2026 AtmaSaadhaan — From Blockages to Bliss · Live Online (USA · UK · EU · AU) &amp; Kolkata, India.
          </p>
        </div>
      </div>
    </footer>
  );
};
