import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  HelpCircle,
  MessageCircle,
  Search,
  X,
} from 'lucide-react';
import { HOME_FAQS, OFFICIAL_LINKS } from '../data/atmasaadhaanData';
import { FaqItem, PagePath } from '../types';
import { AppLink } from './AppLink';
import { Breadcrumbs } from './Breadcrumbs';
import { MedicalDisclaimer } from './MedicalDisclaimer';

interface FaqPageProps {
  onNavigate: (path: PagePath, preselectId?: string) => void;
}

type FaqFilter = 'all' | FaqItem['category'];

const FAQ_TABS: { id: FaqFilter; label: string }[] = [
  { id: 'all', label: 'All Questions' },
  { id: 'international-overseas', label: 'International & Certificates' },
  { id: '51-day-program', label: '51-Day & 7-Day Programs' },
  { id: 'energy-exchange', label: 'USD, Discounts & Energy Exchange' },
  { id: 'session-logistics', label: 'Live Zoom & 1-on-1 Logistics' },
  { id: 'yoga-ttc', label: 'Yoga TTC' },
  { id: 'breath-meditation', label: 'Pranayama, Meditation & Mindfulness' },
  { id: 'kundalini-chakra', label: 'Kundalini, Chakra & KAP' },
  { id: 'reiki-sound', label: 'Reiki & Sound Healing' },
  { id: 'yoga-nidra', label: 'Yoga Nidra' },
  { id: 'personal-sessions', label: '1-on-1 & Astrology' },
  { id: 'enrollment', label: 'Enrollment & Safety' },
];

export const FaqPage: React.FC<FaqPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<FaqFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string>(HOME_FAQS[0]?.id || '');

  const visibleFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HOME_FAQS.filter((item) => {
      if (activeTab !== 'all' && item.category !== activeTab) return false;
      if (!q) return true;
      return `${item.question} ${item.answer} ${item.categoryLabel}`
        .toLowerCase()
        .includes(q);
    });
  }, [activeTab, searchQuery]);

  return (
    <div className="max-w-5xl mx-auto px-5 lg:px-10 py-10 lg:py-16 flex flex-col gap-10">
      <Breadcrumbs
        items={[{ label: 'Frequently Asked Questions' }]}
        onNavigate={(path) => onNavigate(path)}
      />

      <header className="flex flex-col gap-3 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-secondary inline-flex items-center gap-1.5">
          <HelpCircle className="w-4 h-4" />
          <span>Global Student Guide · EST · GMT · CET · AEST · IST</span>
        </span>
        <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-on-surface leading-tight">
          Frequently Asked Questions — Worldwide Online Yoga &amp; Healing
        </h1>
        <p className="text-[18px] text-on-surface-variant leading-relaxed">
          Explore answers by training module, spiritual program, private session, certification, enrollment and safety.
        </p>
      </header>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4">
        <div
          role="tablist"
          aria-label="FAQ categories"
          className="flex flex-wrap gap-2"
        >
          {FAQ_TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 min-h-[44px] rounded-full text-xs font-semibold transition-colors ${
                  selected
                    ? 'bg-primary-container text-on-primary'
                    : 'bg-surface-container border border-outline-variant/25 text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative">
          <label htmlFor="faq-page-search" className="sr-only">
            Search frequently asked questions
          </label>
          <Search className="w-4 h-4 text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="faq-page-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search yoga, Reiki, Kundalini, certificates, fees, private sessions..."
            className="w-full pl-11 pr-10 py-3 rounded-2xl bg-surface-container border border-outline-variant/25 text-base text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear FAQ search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-on-surface-variant hover:text-on-surface"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Accordion Items */}
      <section aria-label="Questions and Answers" className="flex flex-col gap-3">
        {visibleFaqs.length === 0 ? (
          <div className="bg-surface-container rounded-2xl p-8 border border-outline-variant/20 text-center flex flex-col items-center gap-3">
            <p className="font-serif text-xl text-on-surface">
              No questions matched “{searchQuery}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('all');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 min-h-[44px] rounded-full bg-primary-container text-on-primary text-xs font-semibold"
            >
              Reset FAQ Filters
            </button>
          </div>
        ) : (
          visibleFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <article
                key={faq.id}
                className="bg-surface-container rounded-2xl border border-outline-variant/25 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-surface-container-low/60 transition-colors"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                      {faq.categoryLabel}
                    </span>
                    <h2 className="font-serif text-xl font-semibold text-on-surface leading-snug">
                      {faq.question}
                    </h2>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-primary shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-base text-on-surface-variant leading-relaxed border-t border-outline-variant/15">
                    {faq.answer}
                  </div>
                )}
              </article>
            );
          })
        )}
      </section>

      <MedicalDisclaimer />

      {/* Discovery Call Footer Card */}
      <aside className="rounded-3xl bg-surface-container-high border border-primary/30 p-7 lg:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5 max-w-xl">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-primary">
            Still Have Questions Before Enrolling?
          </h2>
          <p className="text-base text-on-surface-variant leading-relaxed">
            Book a free 15-minute discovery call directly with Chandra Prakash Kediya or message us on WhatsApp across any global time zone.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <AppLink
            to="contact-us"
            onNavigate={onNavigate}
            className="px-6 py-3 min-h-[44px] rounded-full bg-primary-container text-on-primary text-xs font-semibold inline-flex items-center gap-2 hover:bg-secondary-container hover:text-on-secondary-container transition-colors"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Book a Free Discovery Call</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </AppLink>
          <a
            href={OFFICIAL_LINKS.whatsappInternationalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 min-h-[44px] rounded-full bg-surface-container-lowest border border-tertiary/35 text-tertiary text-xs font-semibold inline-flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Desk</span>
          </a>
        </div>
      </aside>
    </div>
  );
};
