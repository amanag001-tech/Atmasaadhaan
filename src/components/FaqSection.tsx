import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  HelpCircle,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { HOME_FAQS, OFFICIAL_LINKS } from '../data/atmasaadhaanData';
import { FaqCategory, PagePath } from '../types';

interface FaqSectionProps {
  onNavigate: (path: PagePath, preselectId?: string) => void;
}

type FilterTab = 'all' | FaqCategory;

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All Questions' },
  { id: 'international-overseas', label: 'International & Certificates' },
  { id: '51-day-program', label: '51-Day Program' },
  { id: 'energy-exchange', label: 'Energy Exchange' },
  { id: 'session-logistics', label: 'Session Logistics' },
  { id: 'yoga-ttc', label: 'Yoga TTC' },
  { id: 'breath-meditation', label: 'Pranayama, Meditation & Mindfulness' },
  { id: 'kundalini-chakra', label: 'Kundalini, Chakra & KAP' },
  { id: 'reiki-sound', label: 'Reiki & Sound Healing' },
  { id: 'yoga-nidra', label: 'Yoga Nidra' },
  { id: 'personal-sessions', label: '1-on-1 & Astrology' },
  { id: 'enrollment', label: 'Enrollment & Safety' },
];

export const FaqSection: React.FC<FaqSectionProps> = ({ onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [openFaqId, setOpenFaqId] = useState<string>(HOME_FAQS[0]?.id ?? '');

  const visibleFaqs = useMemo(() => {
    if (activeFilter === 'all') {
      return HOME_FAQS.slice(0, 8);
    }
    return HOME_FAQS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const handleSelectFilter = (tabId: FilterTab) => {
    setActiveFilter(tabId);
    const nextList =
      tabId === 'all'
        ? HOME_FAQS
        : HOME_FAQS.filter((item) => item.category === tabId);
    if (nextList.length > 0 && !nextList.some((item) => item.id === openFaqId)) {
      setOpenFaqId(nextList[0].id);
    }
  };

  const handleToggle = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq-section"
      aria-labelledby="faq-section-heading"
      className="max-w-7xl mx-auto px-5 lg:px-12 py-16 lg:py-20"
    >
      <div className="bg-surface-container rounded-3xl p-6 sm:p-10 lg:p-12 border border-outline-variant/25 shadow-xl flex flex-col gap-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="text-[11px] font-bold text-primary uppercase tracking-widest inline-flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>International Student Guide · Certificates, Time Zones &amp; Readiness</span>
            </span>
            <h2
              id="faq-section-heading"
              className="font-serif text-3xl lg:text-[40px] font-medium text-on-surface leading-tight"
            >
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              Detailed answers for international seekers from the USA, UK, Europe, and Australia—covering teaching certificates, EST/GMT/CET/AEST timings and HD replays, beginner readiness, USD ($) tuition, and Sunday 6:30 PM IST energy exchange.
            </p>
          </div>

          {/* Category filter tabs */}
          <div
            role="group"
            aria-label="Filter frequently asked questions"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors border whitespace-nowrap ${
                    isSelected
                      ? 'bg-primary-container text-on-primary border-primary shadow-sm'
                      : 'bg-surface-container-low text-on-surface-variant border-outline-variant/25 hover:text-on-surface hover:border-primary/40'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Accordion List */}
        <div className="flex flex-col gap-3" data-testid="faq-list">
          {visibleFaqs.slice(0, 8).map((faq) => {
            const isOpen = openFaqId === faq.id;
            const panelId = `${faq.id}-panel`;
            const buttonId = `${faq.id}-button`;

            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-surface-container-low border-primary/40 shadow-md'
                    : 'bg-surface-container-low/70 border-outline-variant/20 hover:border-primary/30'
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(faq.id)}
                    className="w-full text-left px-5 py-4 sm:px-6 sm:py-5 flex items-start justify-between gap-4 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-secondary">
                        {faq.categoryLabel}
                      </span>
                      <span className="font-serif text-lg sm:text-xl font-medium text-on-surface leading-snug">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-5 h-5 text-primary shrink-0 mt-1 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1 border-t border-outline-variant/15"
                  >
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Helpful Next Steps Bar */}
        <div className="pt-4 border-t border-outline-variant/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-on-surface-variant inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary shrink-0" />
            <span>
              Still have a question about 51-day updates, TTC enrollment, or 1-on-1 scheduling?
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <button type="button" onClick={() => onNavigate('faq')} className="px-4 py-2 rounded-full bg-primary-container text-on-primary text-xs font-semibold">View All FAQs</button>
            <button
              type="button"
              onClick={() => onNavigate('programs-and-sunday-seva')}
              className="px-4 py-2 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors"
            >
              View Sunday &amp; 51-Day Programs
            </button>
            <button
              type="button"
              onClick={() => onNavigate('donation-seva')}
              className="px-4 py-2 rounded-full bg-primary-container text-on-primary text-xs font-bold hover:bg-secondary-container transition-colors"
            >
              Offer Energy Exchange
            </button>
            <a
              href={OFFICIAL_LINKS.whatsappPrimary}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-tertiary text-on-tertiary text-xs font-semibold hover:bg-tertiary-fixed transition-colors inline-flex items-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
