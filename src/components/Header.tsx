import React, { useState } from 'react';
import {
  ChevronDown,
  Menu,
  MessageCircle,
  Phone,
  User,
  X,
} from 'lucide-react';
import {
  COURSE_NAV_ITEMS,
  OFFICIAL_LINKS,
  PERSONAL_SESSION_NAV_ITEMS,
} from '../data/atmasaadhaanData';
import { PagePath } from '../types';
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

  const isCoursePage =
    currentPath === 'ttc-courses' ||
    COURSE_NAV_ITEMS.some((item) => item.path === currentPath);
  const isSessionPage =
    currentPath === 'personal-sessions' ||
    PERSONAL_SESSION_NAV_ITEMS.some((item) => item.path === currentPath);
  const isAboutPage =
    currentPath === 'about-us' ||
    currentPath === 'introduction-institute' ||
    currentPath === 'about-institute' ||
    currentPath === 'about-founder' ||
    currentPath === 'testimonials';

  const handleNav = (path: PagePath) => {
    onNavigate(path);
    setMobileOpen(false);
    setAboutOpen(false);
    setRegisterOpen(false);
  };

  const navLinkClass = (active: boolean) =>
    active
      ? 'px-2.5 py-2 rounded-lg bg-primary-container text-on-primary font-bold text-xs tracking-wide transition-colors whitespace-nowrap shrink-0'
      : 'px-2.5 py-2 rounded-lg text-on-surface-variant hover:text-on-surface font-semibold text-xs tracking-wide transition-colors whitespace-nowrap shrink-0';

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/90 backdrop-blur-xl border-b border-outline-variant/20 shadow-[0_1px_12px_rgba(0,0,0,0.35)]">
        <div className="h-20 max-w-7xl mx-auto px-4 sm:px-5 lg:px-10 flex items-center justify-between gap-2 sm:gap-3">
          {/* Brand Logo & Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-2 sm:gap-3 text-left shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl p-1"
          >
            <BrandEmblem className="h-9 w-10 sm:h-11 sm:w-12" />
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl font-bold text-primary leading-none whitespace-nowrap">
                AtmaSaadhaan
              </span>
              <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.09em] sm:tracking-[0.16em] text-on-surface-variant uppercase mt-1 whitespace-nowrap">
                From Blockages to Bliss
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-0.5"
            aria-label="Main navigation"
          >
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={navLinkClass(currentPath === 'home')}
            >
              Home
            </button>

            {/* About Us (click opens Overview directly; dropdown links to dedicated pages without Overview) */}
            <div
              className="relative"
              onMouseEnter={() => setAboutOpen(true)}
              onMouseLeave={() => setAboutOpen(false)}
            >
              <button
                type="button"
                onClick={() => handleNav('about-us')}
                aria-expanded={aboutOpen}
                className={`flex items-center gap-1 ${navLinkClass(isAboutPage)}`}
              >
                <span>About Us</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {aboutOpen && (
                <div className="absolute left-0 top-full w-64 pt-2 z-50">
                  <div className="bg-surface-container-high rounded-xl p-2 border border-outline-variant/25 shadow-2xl flex flex-col gap-0.5">
                    <button
                      type="button"
                      onClick={() => handleNav('introduction-institute')}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                        currentPath === 'introduction-institute'
                          ? 'bg-primary-container text-on-primary'
                          : 'text-on-surface-variant hover:bg-surface-variant hover:text-on-surface'
                      }`}
                    >
                      Introduction of the Institute
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav('about-institute')}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                        currentPath === 'about-institute'
                          ? 'bg-primary-container text-on-primary'
                          : 'text-on-surface-variant hover:bg-surface-variant hover:text-on-surface'
                      }`}
                    >
                      About Institute
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav('about-founder')}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                        currentPath === 'about-founder'
                          ? 'bg-primary-container text-on-primary'
                          : 'text-on-surface-variant hover:bg-surface-variant hover:text-on-surface'
                      }`}
                    >
                      About Founder
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav('testimonials')}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                        currentPath === 'testimonials'
                          ? 'bg-primary-container text-on-primary'
                          : 'text-on-surface-variant hover:bg-surface-variant hover:text-on-surface'
                      }`}
                    >
                      Student Stories &amp; Reviews
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNav('ttc-courses')}
              className={navLinkClass(isCoursePage)}
            >
              TTC Courses
            </button>

            <button
              type="button"
              onClick={() => handleNav('personal-sessions')}
              className={navLinkClass(isSessionPage)}
            >
              1-on-1 Sessions
            </button>

            <button
              type="button"
              onClick={() => handleNav('programs-and-sunday-seva')}
              className={navLinkClass(
                currentPath === 'programs-and-sunday-seva' ||
                  currentPath === 'corporate-programs'
              )}
            >
              Programs
            </button>
            <button
              type="button"
              onClick={() => handleNav('blog')}
              className={navLinkClass(
                currentPath === 'blog' || currentPath === 'blogs'
              )}
            >
              Blog
            </button>
            <button
              type="button"
              onClick={() => handleNav('books')}
              className={navLinkClass(currentPath === 'books')}
            >
              Books
            </button>
            <button
              type="button"
              onClick={() => handleNav('donation-seva')}
              className={navLinkClass(currentPath === 'donation-seva')}
            >
              Donation
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact-us')}
              className={navLinkClass(currentPath === 'contact-us')}
            >
              Contact
            </button>
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={`tel:${OFFICIAL_LINKS.phonePrimary.replace(/\s+/g, '')}`}
              aria-label="Call AtmaSaadhaan Helpline"
              title={`Call ${OFFICIAL_LINKS.phonePrimary}`}
              className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary-container hover:text-on-primary transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href={OFFICIAL_LINKS.whatsappPrimary}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Helpline"
              title="WhatsApp AtmaSaadhaan"
              className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-tertiary hover:bg-tertiary-container hover:text-on-tertiary-container transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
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
                <span>Register</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {registerOpen && (
                <div className="absolute right-0 top-full w-60 pt-2 z-50">
                  <div className="bg-surface-container-high rounded-xl p-2 border border-outline-variant/25 shadow-2xl flex flex-col gap-0.5">
                    <button
                      type="button"
                      onClick={() => handleNav('course-registration')}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-on-surface-variant hover:bg-surface-variant hover:text-on-surface transition-colors"
                    >
                      TTC Course Registration
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav('session-booking')}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-on-surface-variant hover:bg-surface-variant hover:text-on-surface transition-colors"
                    >
                      1-on-1 Session Booking
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav('program-registration')}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-on-surface-variant hover:bg-surface-variant hover:text-on-surface transition-colors"
                    >
                      Sunday Meditation &amp; Programs
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav('corporate-programs')}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-on-surface-variant hover:bg-surface-variant hover:text-on-surface transition-colors"
                    >
                      Corporate Wellness (3–21 Days)
                    </button>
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
              <User className="w-4 h-4" />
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
              className="xl:hidden w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex flex-col xl:hidden">
          <div className="h-20 px-5 flex items-center justify-between border-b border-outline-variant/20">
            <div className="flex items-center gap-2.5">
              <BrandEmblem className="h-8 w-8" />
              <span className="font-serif text-xl font-semibold text-primary">
                AtmaSaadhaan
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close Menu"
              className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-on-surface"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`text-left px-4 py-3 rounded-lg text-sm font-semibold ${
                currentPath === 'home'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => handleNav('about-us')}
              className={`text-left px-4 py-3 rounded-lg text-sm font-semibold ${
                isAboutPage
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              About Us
            </button>

            <button
              type="button"
              onClick={() => handleNav('ttc-courses')}
              className={`text-left px-4 py-3 rounded-lg text-sm font-semibold ${
                isCoursePage
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              TTC Courses
            </button>

            <button
              type="button"
              onClick={() => handleNav('personal-sessions')}
              className={`text-left px-4 py-3 rounded-lg text-sm font-semibold ${
                isSessionPage
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              1-on-1 Sessions
            </button>

            <button
              type="button"
              onClick={() => handleNav('programs-and-sunday-seva')}
              className={`text-left px-4 py-3 rounded-lg text-sm font-semibold ${
                currentPath === 'programs-and-sunday-seva'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              Programs &amp; Sunday Meditation
            </button>
            <button
              type="button"
              onClick={() => handleNav('corporate-programs')}
              className={`text-left px-4 py-3 rounded-lg text-sm font-semibold ${
                currentPath === 'corporate-programs'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              Corporate Wellness (3–21 Days)
            </button>
            <button
              type="button"
              onClick={() => handleNav('blog')}
              className={`text-left px-4 py-3 rounded-lg text-sm font-semibold ${
                currentPath === 'blog' || currentPath === 'blogs'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              Blog
            </button>
            <button
              type="button"
              onClick={() => handleNav('books')}
              className={`text-left px-4 py-3 rounded-lg text-sm font-semibold ${
                currentPath === 'books'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              Books
            </button>
            <button
              type="button"
              onClick={() => handleNav('donation-seva')}
              className={`text-left px-4 py-3 rounded-lg text-sm font-semibold ${
                currentPath === 'donation-seva'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              Donation
            </button>
            <button
              type="button"
              onClick={() => handleNav('testimonials')}
              className={`text-left px-4 py-3 rounded-lg text-sm font-semibold ${
                currentPath === 'testimonials'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              Student Stories &amp; Reviews
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact-us')}
              className={`text-left px-4 py-3 rounded-lg text-sm font-semibold ${
                currentPath === 'contact-us'
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              Contact Us
            </button>
          </div>
        </div>
      )}
    </>
  );
};
