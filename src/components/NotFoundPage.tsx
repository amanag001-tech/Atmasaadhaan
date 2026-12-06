import React from 'react';
import { ArrowRight, Compass, Home } from 'lucide-react';
import { PagePath } from '../types';
import { AppLink } from './AppLink';
import { Breadcrumbs } from './Breadcrumbs';

interface NotFoundPageProps {
  onNavigate: (path: PagePath) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-5 lg:px-10 py-14 lg:py-24 flex flex-col gap-10">
      <Breadcrumbs
        items={[{ label: 'Page Not Found (404)' }]}
        onNavigate={onNavigate}
      />

      <section className="bg-surface-container rounded-3xl p-8 lg:p-12 border border-outline-variant/25 shadow-xl text-center flex flex-col items-center gap-5">
        <span className="w-14 h-14 rounded-full bg-primary/15 text-primary flex items-center justify-center">
          <Compass className="w-7 h-7" />
        </span>

        <span className="text-xs font-bold uppercase tracking-widest text-secondary">
          Error 404 · Page Moved or Not Found
        </span>

        <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-on-surface leading-tight">
          This Sacred Path Was Not Found
        </h1>

        <p className="text-[18px] text-on-surface-variant max-w-xl leading-relaxed">
          The page address you opened may have moved or been mistyped. Explore AtmaSaadhaan’s live Yoga Teacher Trainings, 1-on-1 Healing Sessions, 7-Day Mantra Meditations, or return to the homepage below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <AppLink
            to="home"
            onNavigate={onNavigate}
            className="px-6 py-3.5 min-h-[44px] rounded-full bg-primary-container text-on-primary text-sm font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </AppLink>
          <AppLink
            to="ttc-courses"
            onNavigate={onNavigate}
            className="px-5 py-3.5 min-h-[44px] rounded-full bg-surface-container-low border border-outline-variant/35 text-on-surface text-sm font-semibold hover:border-primary hover:text-primary transition-colors inline-flex items-center gap-2"
          >
            <span>Explore Courses</span>
            <ArrowRight className="w-4 h-4" />
          </AppLink>
          <AppLink
            to="programs-and-sunday-seva"
            onNavigate={onNavigate}
            className="px-5 py-3.5 min-h-[44px] rounded-full bg-surface-container-low border border-outline-variant/35 text-on-surface text-sm font-semibold hover:border-primary hover:text-primary transition-colors inline-flex items-center gap-2"
          >
            <span>7-Day &amp; 51-Day Programs</span>
          </AppLink>
        </div>
      </section>
    </div>
  );
};
