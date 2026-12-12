import React, { useState } from 'react';
import {
  ChevronDown,
  Languages,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  Sun,
  User,
  X,
} from 'lucide-react';
import {
  COURSE_NAV_ITEMS,
  OFFICIAL_LINKS,
  PERSONAL_SESSION_NAV_ITEMS,
} from '../data/atmasaadhaanData';
import { UI_LABELS, usePreferences } from '../context/PreferencesContext';
import { PagePath } from '../types';
import { AppLink } from './AppLink';
import { BrandEmblem } from './BrandEmblem';

interface HeaderProps {
  currentPath: PagePath;
  onNavigate: (path: PagePath) => void;
  onOpenSanctuary: () => void;
  registrationsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigate,
  onOpenSanctuary,
  registrationsCount,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const {
    theme,
    toggleTheme,
    textScale,
    stepTextScale,
    language,
    toggleLanguage,
  } = usePreferences();

  const labels = UI_LABELS[language];

  const isCoursePage =
    currentPath === 'ttc-courses' ||
    currentPath === 'online-yoga-teacher-training-in-india' ||
    currentPath === 'live-online-pranayama-classes' ||
    currentPath === 'online-kundalini-awakening-course' ||
    currentPath === 'spiritual-energy-healing' ||
    COURSE_NAV_ITEMS.some((item) => item.path === currentPath);
  const isSessionPage =
    currentPath === 'personal-sessions' ||
    PERSONAL_SESSION_NAV_ITEMS.some((item) => item.path === currentPath);
  const isAboutPage =
    currentPath === 'about-us' ||
    currentPath === 'about' ||
    currentPath === 'introduction-institute' ||
    currentPath === 'about-institute' ||
    currentPath === 'about-founder' ||
    currentPath === 'dream-project' ||
    currentPath === 'testimonials';
  const isProgramsPage =
    currentPath === 'programs-and-sunday-seva' ||
    currentPath === '51-day-sadhana' ||
    currentPath === 'corporate-programs';

  const handleNav = (path: PagePath) => {
    onNavigate(path);
    setMobileOpen(false);
    setAboutOpen(false);
    setRegisterOpen(false);
  };

  const navLinkClass = (active: boolean) =>
    active
      ? 'px-2 py-1.5 rounded-lg bg-primary-container text-on-primary font-bold text-xs tracking-wide transition-colors whitespace-nowrap shrink-0 inline-flex items-center'
      : 'px-2 py-1.5 rounded-lg text-on-surface-variant hover:text-on-surface font-semibold text-xs tracking-wide transition-colors whitespace-nowrap shrink-0 inline-flex items-center';

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-primary-container focus:text-on-primary focus:text-sm focus:font-bold focus:shadow-lg"
      >
        Skip to main content
      </a>

      <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/95 backdrop-blur-xl border-b border-outline-variant/25 shadow-[0_1px_12px_rgba(30,36,51,0.08)] dark:shadow-[0_1px_12px_rgba(0,0,0,0.4)]">
        <div className="h-20 max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-6 flex items-center justify-between gap-2">
          {/* Brand Logo & Wordmark */}
          <AppLink
            to="home"
            onNavigate={handleNav}
            aria-label="AtmaSaadhaan Home"
            className="flex items-center gap-2 text-left shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl p-1"
          >
            <BrandEmblem className="h-9 w-9 sm:h-10 sm:w-11" />
            <div className="flex flex-col justify-center min-w-0">
              <span className="font-serif text-base sm:text-lg font-bold text-primary leading-none whitespace-nowrap">
                AtmaSaadhaan
              </span>
              <span className="text-[8.5px] sm:text-[9px] font-bold tracking-[0.06em] sm:tracking-[0.11em] text-on-surface-variant uppercase mt-0.5 leading-tight whitespace-nowrap">
                From Blockages to Bliss
              </span>
              <span
                lang="hi"
                className="text-[9.5px] sm:text-[10.5px] font-semibold text-secondary leading-tight mt-0.5 whitespace-nowrap"
              >
                आत्मसाधन: अवरोध से आनंद तक
              </span>
            </div>
          </AppLink>

          {/* Desktop Navigation */}
          <nav
            className="hidden min-[1600px]:flex items-center gap-0.5 shrink-0"
            aria-label="Main navigation"
          >
            <AppLink
              to="home"
              onNavigate={handleNav}
              className={navLinkClass(currentPath === 'home')}
            >
              {labels.home}
            </AppLink>

            {/* About Us */}
            <div
              className="relative"
              onMouseEnter={() => setAboutOpen(true)}
              onMouseLeave={() => setAboutOpen(false)}
            >
              <AppLink
                to="about-us"
                onNavigate={handleNav}
                aria-expanded={aboutOpen}
                className={`gap-1 ${navLinkClass(isAboutPage)}`}
              >
                <span>{labels.aboutUs}</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </AppLink>
              {aboutOpen && (
                <div className="absolute left-0 top-full w-64 pt-2 z-50">
                  <div className="bg-surface-container-high rounded-xl p-2 border border-outline-variant/25 shadow-2xl flex flex-col gap-0.5">
                    <AppLink
                      to="introduction-institute"
                      onNavigate={handleNav}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                        currentPath === 'introduction-institute'
                          ? 'bg-primary-container text-on-primary'
                          : 'text-on-surface-variant hover:bg-surface-variant hover:text-on-surface'
                      }`}
                    >
                      Introduction of the Institute
                    </AppLink>
                    <AppLink
                      to="about-institute"
                      onNavigate={handleNav}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                        currentPath === 'about-institute'
                          ? 'bg-primary-container text-on-primary'
                          : 'text-on-surface-variant hover:bg-surface-variant hover:text-on-surface'
                      }`}
                    >
                      About Institute
                    </AppLink>
                    <AppLink
                      to="about-founder"
                      onNavigate={handleNav}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                        currentPath === 'about-founder'
                          ? 'bg-primary-container text-on-primary'
                          : 'text-on-surface-variant hover:bg-surface-variant hover:text-on-surface'
                      }`}
                    >
                      About Founder
                    </AppLink>
                    <AppLink to="dream-project" onNavigate={handleNav} className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-on-surface-variant hover:bg-surface-variant">Dream Project</AppLink>
                    <AppLink
                      to="testimonials"
                      onNavigate={handleNav}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                        currentPath === 'testimonials'
                          ? 'bg-primary-container text-on-primary'
                          : 'text-on-surface-variant hover:bg-surface-variant hover:text-on-surface'
                      }`}
                    >
                      Student Stories &amp; Reviews
                    </AppLink>
                  </div>
                </div>
              )}
            </div>

            <AppLink
              to="ttc-courses"
              onNavigate={handleNav}
              className={navLinkClass(isCoursePage)}
            >
              {labels.ttcCourses}
            </AppLink>

            <AppLink
              to="personal-sessions"
              onNavigate={handleNav}
              className={navLinkClass(isSessionPage)}
            >
              {labels.sessions}
            </AppLink>

            <AppLink
              to="programs-and-sunday-seva"
              onNavigate={handleNav}
              className={navLinkClass(isProgramsPage)}
            >
              {labels.programs}
            </AppLink>

            <AppLink
              to="blog"
              onNavigate={handleNav}
              className={navLinkClass(
                currentPath === 'blog' || currentPath === 'blogs'
              )}
            >
              {labels.blog}
            </AppLink>

            <AppLink
              to="books"
              onNavigate={handleNav}
              className={navLinkClass(currentPath === 'books')}
            >
              {labels.books}
            </AppLink>

            <AppLink
              to="faq"
              onNavigate={handleNav}
              className={navLinkClass(currentPath === 'faq')}
            >
              {labels.faq}
            </AppLink>

            <AppLink
              to="donation-seva"
              onNavigate={handleNav}
              className={navLinkClass(currentPath === 'donation-seva')}
            >
              {labels.donation}
            </AppLink>

            <AppLink
              to="contact-us"
              onNavigate={handleNav}
              className={navLinkClass(
                currentPath === 'contact-us' || currentPath === 'contact'
              )}
            >
              {labels.contact}
            </AppLink>
            <a href="/login" className="px-2.5 py-1.5 rounded-lg bg-primary text-on-primary font-bold text-xs whitespace-nowrap shrink-0 focus-visible:ring-2 focus-visible:ring-secondary" aria-label="Student Portal login">{language === 'en' ? 'Student Portal' : 'विद्यार्थी पोर्टल'}</a>
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a href="/login" className="hidden sm:inline-flex min-[1600px]:hidden items-center px-3 py-2 rounded-lg bg-primary text-on-primary font-bold text-xs whitespace-nowrap shrink-0">{language === 'en' ? 'Student Portal' : 'विद्यार्थी पोर्टल'}</a>
            {/* Senior-friendly Text Size Controls (A- / A+) */}
            <div
              className="hidden min-[1800px]:flex items-center rounded-lg bg-surface-container-high border border-outline-variant/25 overflow-hidden"
              role="group"
              aria-label="Text size"
            >
              <button
                type="button"
                onClick={() => stepTextScale('down')}
                disabled={textScale === 'normal'}
                aria-label="Decrease text size"
                title="Decrease text size"
                className="px-2 py-1.5 text-[11px] font-bold text-on-surface-variant hover:text-on-surface disabled:opacity-40 transition-colors"
              >
                A-
              </button>
              <span className="w-px h-4 bg-outline-variant/30" aria-hidden="true" />
              <button
                type="button"
                onClick={() => stepTextScale('up')}
                disabled={textScale === 'xl'}
                aria-label="Increase text size"
                title="Increase text size"
                className="px-2 py-1.5 text-[11px] font-bold text-on-surface-variant hover:text-on-surface disabled:opacity-40 transition-colors"
              >
                A+
              </button>
            </div>

            {/* Light / Night Sadhana Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'night'
                  ? 'Switch to Warm Spiritual Light Mode'
                  : 'Switch to Night Sadhana Dark Mode'
              }
              title={theme === 'night' ? labels.daySadhana : labels.nightSadhana}
              className="w-9 h-9 rounded-full bg-surface-container-high border border-outline-variant/20 flex items-center justify-center text-secondary hover:text-primary transition-colors"
            >
              {theme === 'night' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            {/* EN / Hindi Language Switcher */}
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={
                language === 'en'
                  ? 'Preview interface in Hindi'
                  : 'Switch interface back to English'
              }
              title={language === 'en' ? 'हिन्दी' : 'English'}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 h-9 rounded-lg bg-surface-container-high border border-outline-variant/20 text-[11px] font-bold text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap"
            >
              <Languages className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              <span>{language === 'en' ? 'EN' : 'हिं'}</span>
            </button>

            <a
              href={`tel:${OFFICIAL_LINKS.phonePrimary.replace(/\s+/g, '')}`}
              aria-label="Call AtmaSaadhaan Helpline"
              title={`Call ${OFFICIAL_LINKS.phonePrimary}`}
              className="hidden min-[1800px]:flex w-9 h-9 rounded-full bg-surface-container-high items-center justify-center text-primary hover:bg-primary-container hover:text-on-primary transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={OFFICIAL_LINKS.whatsappPrimary}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Helpline"
              title="WhatsApp AtmaSaadhaan"
              className="hidden sm:flex w-9 h-9 rounded-full bg-surface-container-high items-center justify-center text-tertiary hover:bg-tertiary-container hover:text-on-tertiary-container transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </a>

            {/* Register Now Dropdown */}
            <div
              className="relative hidden sm:block"
              onMouseEnter={() => setRegisterOpen(true)}
              onMouseLeave={() => setRegisterOpen(false)}
            >
              <button
                type="button"
                onClick={() => setRegisterOpen((prev) => !prev)}
                aria-expanded={registerOpen}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-primary-container text-on-primary font-semibold text-xs tracking-wide hover:bg-secondary-container hover:text-on-secondary-container transition-colors whitespace-nowrap shrink-0"
              >
                <span>{labels.register}</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              {registerOpen && (
                <div className="absolute right-0 top-full w-64 pt-2 z-50">
                  <div className="bg-surface-container-high rounded-xl p-2 border border-outline-variant/25 shadow-2xl flex flex-col gap-0.5">
                    <AppLink
                      to="course-registration"
                      onNavigate={handleNav}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-on-surface-variant hover:bg-surface-variant hover:text-on-surface transition-colors"
                    >
                      TTC Course Registration
                    </AppLink>
                    <AppLink
                      to="session-booking"
                      onNavigate={handleNav}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-on-surface-variant hover:bg-surface-variant hover:text-on-surface transition-colors"
                    >
                      1-on-1 Session Booking
                    </AppLink>
                    <AppLink
                      to="program-registration"
                      onNavigate={handleNav}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-on-surface-variant hover:bg-surface-variant hover:text-on-surface transition-colors"
                    >
                      7-Day Mantra, 51-Day &amp; Sunday Meditation
                    </AppLink>
                    <AppLink
                      to="corporate-programs"
                      onNavigate={handleNav}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-on-surface-variant hover:bg-surface-variant hover:text-on-surface transition-colors"
                    >
                      Corporate Wellness (3–21 Days)
                    </AppLink>
                  </div>
                </div>
              )}
            </div>

            {/* Seeker Sanctuary Drawer Trigger */}
            <button
              type="button"
              onClick={onOpenSanctuary}
              aria-label="Open Seeker Sanctuary & Registrations"
              title="My Seeker Registrations"
              className="relative w-9 h-9 rounded-full bg-primary flex items-center justify-center text-on-primary hover:bg-secondary transition-colors"
            >
              <User className="w-4 h-4" aria-hidden="true" />
              {registrationsCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-tertiary text-on-tertiary text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {registrationsCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open Menu"
              className="min-[1600px]:hidden w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="fixed inset-0 z-50 bg-background/98 backdrop-blur-xl flex flex-col xl:hidden"
        >
          <div className="h-20 px-5 flex items-center justify-between border-b border-outline-variant/20">
            <div className="flex items-center gap-2.5">
              <BrandEmblem className="h-8 w-8" />
              <div className="flex flex-col">
                <span className="font-serif text-lg font-semibold text-primary leading-none">
                  AtmaSaadhaan
                </span>
                <span lang="hi" className="text-[10.5px] font-semibold text-secondary leading-tight mt-0.5">
                  आत्मसाधन: अवरोध से आनंद तक
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close Menu"
              className="w-11 h-11 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-on-surface"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="px-5 py-3 border-b border-outline-variant/20 flex flex-wrap items-center justify-between gap-2 bg-surface-container-low">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepTextScale('down')}
                disabled={textScale === 'normal'}
                className="px-3 min-h-[44px] rounded-lg bg-surface-container border border-outline-variant/25 text-xs font-bold text-on-surface disabled:opacity-40"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => stepTextScale('up')}
                disabled={textScale === 'xl'}
                className="px-3 min-h-[44px] rounded-lg bg-surface-container border border-outline-variant/25 text-xs font-bold text-on-surface disabled:opacity-40"
              >
                A+
              </button>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="px-3 min-h-[44px] rounded-lg bg-surface-container border border-outline-variant/25 text-xs font-semibold text-on-surface inline-flex items-center gap-1.5"
            >
              {theme === 'night' ? (
                <>
                  <Sun className="w-4 h-4 text-secondary" />
                  <span>{labels.daySadhana}</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-secondary" />
                  <span>{labels.nightSadhana}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={toggleLanguage}
              className="px-3 min-h-[44px] rounded-lg bg-surface-container border border-outline-variant/25 text-xs font-bold text-on-surface inline-flex items-center gap-1.5"
            >
              <Languages className="w-4 h-4 text-primary" />
              <span>{language === 'en' ? 'हिन्दी' : 'English'}</span>
            </button>
          </div>

          <nav
            aria-label="Mobile links"
            className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-1"
          >
            <a href="/login" className="flex items-center gap-2 px-4 py-3 rounded-xl bg-primary text-on-primary font-bold"><User className="w-4 h-4" aria-hidden="true" />{language === 'en' ? 'Student Portal' : 'विद्यार्थी पोर्टल'}</a>

            <AppLink
              to="home"
              onNavigate={handleNav}
              className={`text-left px-4 py-3 min-h-[44px] rounded-lg text-sm font-semibold ${
                currentPath === 'home'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              {labels.home}
            </AppLink>

            <AppLink
              to="about-us"
              onNavigate={handleNav}
              className={`text-left px-4 py-3 min-h-[44px] rounded-lg text-sm font-semibold ${
                isAboutPage
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              {labels.aboutUs}
            </AppLink>

            <AppLink to="dream-project" onNavigate={handleNav} className="text-left px-4 py-3 min-h-[44px] rounded-lg text-sm font-semibold text-on-surface-variant">Dream Project</AppLink>
            <AppLink
              to="ttc-courses"
              onNavigate={handleNav}
              className={`text-left px-4 py-3 min-h-[44px] rounded-lg text-sm font-semibold ${
                isCoursePage
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              {labels.ttcCourses}
            </AppLink>

            <AppLink
              to="personal-sessions"
              onNavigate={handleNav}
              className={`text-left px-4 py-3 min-h-[44px] rounded-lg text-sm font-semibold ${
                isSessionPage
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              {labels.sessions}
            </AppLink>

            <AppLink
              to="programs-and-sunday-seva"
              onNavigate={handleNav}
              className={`text-left px-4 py-3 min-h-[44px] rounded-lg text-sm font-semibold ${
                currentPath === 'programs-and-sunday-seva' ||
                currentPath === '51-day-sadhana'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              Programs, 7-Day Mantra &amp; Sunday Meditation
            </AppLink>

            <AppLink
              to="corporate-programs"
              onNavigate={handleNav}
              className={`text-left px-4 py-3 min-h-[44px] rounded-lg text-sm font-semibold ${
                currentPath === 'corporate-programs'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              Corporate Wellness (3–21 Days)
            </AppLink>

            <AppLink
              to="blog"
              onNavigate={handleNav}
              className={`text-left px-4 py-3 min-h-[44px] rounded-lg text-sm font-semibold ${
                currentPath === 'blog' || currentPath === 'blogs'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              {labels.blog}
            </AppLink>

            <AppLink
              to="books"
              onNavigate={handleNav}
              className={`text-left px-4 py-3 min-h-[44px] rounded-lg text-sm font-semibold ${
                currentPath === 'books'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              {labels.books}
            </AppLink>

            <AppLink
              to="faq"
              onNavigate={handleNav}
              className={`text-left px-4 py-3 min-h-[44px] rounded-lg text-sm font-semibold ${
                currentPath === 'faq'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              {labels.faq}
            </AppLink>

            <AppLink
              to="donation-seva"
              onNavigate={handleNav}
              className={`text-left px-4 py-3 min-h-[44px] rounded-lg text-sm font-semibold ${
                currentPath === 'donation-seva'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              {labels.donation}
            </AppLink>

            <AppLink
              to="testimonials"
              onNavigate={handleNav}
              className={`text-left px-4 py-3 min-h-[44px] rounded-lg text-sm font-semibold ${
                currentPath === 'testimonials'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              Student Stories &amp; Reviews
            </AppLink>

            <AppLink
              to="contact-us"
              onNavigate={handleNav}
              className={`text-left px-4 py-3 min-h-[44px] rounded-lg text-sm font-semibold ${
                currentPath === 'contact-us' || currentPath === 'contact'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              Contact Us
            </AppLink>
          </nav>
        </div>
      )}
    </>
  );
};
