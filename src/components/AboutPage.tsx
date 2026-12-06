import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  ExternalLink,
  Flower2,
  HeartHandshake,
  MapPin,
  Sparkles,
  User,
  Users,
} from 'lucide-react';
import {
  ASSETS,
  BOOKS,
  OFFICIAL_LINKS,
  SACRED_CENTERS,
} from '../data/atmasaadhaanData';
import {
  FOUNDER_HEALING_MODALITIES,
  FOUNDER_SACRED_SCIENCES,
  INSTITUTE_SANCTUARY_VALUES,
} from '../data/aboutContent';
import { PagePath } from '../types';
import { AppLink } from './AppLink';
import { BookCoverArt } from './BookCoverArt';
import { Breadcrumbs } from './Breadcrumbs';
import { IntroductionInstituteSection } from './IntroductionInstituteSection';
import { MasterPracticeVisual } from './MasterPracticeVisual';
import { MedicalDisclaimer } from './MedicalDisclaimer';

export type AboutSectionMode =
  | 'overview'
  | 'introduction'
  | 'institute'
  | 'founder';

interface AboutPageProps {
  initialSection?: AboutSectionMode;
  onNavigate: (path: PagePath, preselectId?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  initialSection = 'overview',
  onNavigate,
}) => {
  const [activeSubPage, setActiveSubPage] =
    useState<AboutSectionMode>(initialSection);

  useEffect(() => {
    setActiveSubPage(initialSection);
  }, [initialSection]);

  const institutePillars = [
    {
      num: '01.',
      title: 'Physical Purification & Alignment',
      detail:
        'Through classical Yoga Asanas and traditional Shatkarma cleansing practices, the physical vessel releases chronic stiffness, improves postural alignment, and prepares the nervous system for deeper breathwork.',
    },
    {
      num: '02.',
      title: 'Pranayama, Breathwork & Swar Vigyan',
      detail:
        'By systematically cultivating Puraka, Rechaka, and Kumbhaka alongside lunar-solar nostril awareness (Swar Vigyan), seekers balance Ida and Pingala currents and dissolve stress-induced fatigue.',
    },
    {
      num: '03.',
      title: 'Chakra Awareness & Kundalini Discipline',
      detail:
        'We approach Kundalini and the seven energy centers with deep respect for safety, grounding, and gradual Granthi purification—ensuring energetic awakening supports clarity and emotional balance.',
    },
    {
      num: '04.',
      title: 'Mudras, Mantras, Sound & Reiki',
      detail:
        'Subtle energetic seals (Mudras), sacred sound vibrations (Mantras & Singing Bowls), and Reiki attunements harmonize the bio-field and quiet mental turbulence.',
    },
    {
      num: '05.',
      title: 'Dhyana, Yoga Nidra & Community Seva',
      detail:
        'Meditation and conscious rest (Yoga Nidra) anchor inner stillness, reinforced every week through our donation-based Sunday Community Meditation circles.',
    },
  ];

  const seekerGroups = [
    {
      group: 'Students & Young Seekers (16–25)',
      benefit:
        'Exam focus, emotional steadiness, screen-fatigue relief, and healthy breath habits.',
    },
    {
      group: 'Corporate Professionals & Founders',
      benefit:
        'Dissolving burnout and executive insomnia via Chandra Swar breathing and Yoga Nidra.',
    },
    {
      group: 'Householders & Families',
      benefit:
        'Practical 15-to-30 minute daily routines integrating yoga, mudras, and calm presence at home.',
    },
    {
      group: 'Senior Citizens (60–80+)',
      benefit:
        'Gentle joint-mobility practices, seated Pranayama, and community warmth without strain.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-12 py-12 lg:py-20 flex flex-col gap-12">
      <Breadcrumbs
        items={[
          {
            label:
              activeSubPage === 'introduction'
                ? 'Introduction of the Institute'
                : activeSubPage === 'institute'
                ? 'About Institute'
                : activeSubPage === 'founder'
                ? 'About Founder'
                : 'About AtmaSaadhaan',
          },
        ]}
        onNavigate={(path) => onNavigate(path)}
      />
      {/* Sub-Page Switcher Banner (Overview is intentionally hidden; shown only when clicking About Us directly) */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 border-b border-outline-variant/20 pb-8">
        <div className="flex flex-col gap-2 max-w-xl">
          <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
            Authentic Indian Yoga Lineage · Live Online (USA · UK · Europe · Australia)
          </span>
          <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-on-surface leading-tight">
            {activeSubPage === 'overview'
              ? 'About the Teacher & Authentic Indian Lineage'
              : activeSubPage === 'introduction'
              ? 'Introduction of the Institute'
              : activeSubPage === 'institute'
              ? 'About the Institute — AtmaSaadhaan'
              : 'About the Teacher & Authentic Indian Lineage'}
          </h1>
          <p className="text-base text-on-surface-variant">
            {activeSubPage === 'overview'
              ? 'Explore authentic Indian yoga lineage, institute pillars, sanctuary values, and founder Chandra P Kediya’s Himalayan path—guiding live online students across the USA, UK, Europe, and Australia.'
              : activeSubPage === 'introduction'
              ? 'AtmaSaadhaan — From Blockages to Bliss: sacred etymology, progressive four-level mastery, classical techniques, and the five stages of inner transformation.'
              : activeSubPage === 'institute'
              ? 'A traditional yogic and meditation academy rooted in Kolkata, India—delivering Online Yoga Teacher Training from India, Live Online Pranayama Classes, and Spiritual Energy Healing worldwide.'
              : 'Himalayan meditation guide, yogi, Spiritual Energy Healing practitioner, author, and Vedic astrologer sharing authentic Indian lineage live online from Kolkata.'}
          </p>
        </div>

        {/* Dedicated Sub-page Switcher (No Overview tab displayed) */}
        <div
          className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 p-1.5 bg-surface-container rounded-xl border border-outline-variant/25 self-start shrink-0"
          role="tablist"
          aria-label="About Sub-pages"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeSubPage === 'introduction'}
            onClick={() => {
              setActiveSubPage('introduction');
              onNavigate('introduction-institute');
            }}
            className={`px-4 py-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeSubPage === 'introduction'
                ? 'bg-primary-container text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Flower2 className="w-3.5 h-3.5" />
            <span>Introduction of the Institute</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeSubPage === 'institute'}
            onClick={() => {
              setActiveSubPage('institute');
              onNavigate('about-institute');
            }}
            className={`px-4 py-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeSubPage === 'institute'
                ? 'bg-primary-container text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>About Institute</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeSubPage === 'founder'}
            onClick={() => {
              setActiveSubPage('founder');
              onNavigate('about-founder');
            }}
            className={`px-4 py-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeSubPage === 'founder'
                ? 'bg-primary-container text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>About Founder</span>
          </button>
        </div>
      </div>

      {/* OVERVIEW CONTENT (Shown ONLY when clicking About Us directly) */}
      {activeSubPage === 'overview' && (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {/* Card 1: Introduction of the Institute */}
          <article className="bg-surface-container rounded-3xl overflow-hidden border border-outline-variant/20 shadow-xl flex flex-col justify-between">
            <MasterPracticeVisual
              variant="meditation"
              className="h-64 w-full"
              caption="Atma + Sadhana · Introduction"
            />
            <div className="p-7 flex flex-col flex-1 justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary inline-flex items-center gap-1.5">
                  <Flower2 className="w-3.5 h-3.5" />
                  <span>Sacred Pilgrimage</span>
                </span>
                <h2 className="font-serif text-2xl font-semibold text-on-surface">
                  Introduction of the Institute
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Explore our Sanskrit meaning, Vision, Philosophy, 4-Level Progressive Mastery Path, classical Pranayama &amp; Mantra techniques, and the five-stage transformation journey.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveSubPage('introduction');
                  onNavigate('introduction-institute');
                }}
                className="w-full px-5 py-3 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <span>Learn More: Introduction</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>

          {/* Card 2: About Institute */}
          <article className="bg-surface-container rounded-3xl overflow-hidden border border-outline-variant/20 shadow-xl flex flex-col justify-between">
            <MasterPracticeVisual
              variant="yoga-ttc"
              className="h-64 w-full"
              caption="AtmaSaadhaan · Kolkata Sanctuary"
            />
            <div className="p-7 flex flex-col flex-1 justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-primary inline-flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>The Sanctuary</span>
                </span>
                <h2 className="font-serif text-2xl font-semibold text-on-surface">
                  About AtmaSaadhaan Institute
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Rooted in Kolkata and serving global seekers online—learn our five pillars of transformation, inclusive sangha across ages 16 to 80, and our guiding sanctuary values.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveSubPage('institute');
                  onNavigate('about-institute');
                }}
                className="w-full px-5 py-3 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <span>Learn More About Institute</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>

          {/* Card 3: About Founder (Full Uncropped Image) */}
          <article className="bg-surface-container rounded-3xl overflow-hidden border border-outline-variant/20 shadow-xl flex flex-col justify-between">
            <MasterPracticeVisual
              variant="awakened-kundalini"
              fullImage
              className="h-64 w-full"
              caption="Chandra P Kediya · Awakened Kundalini"
            />
            <div className="p-7 flex flex-col flex-1 justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-secondary inline-flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  <span>Founder &amp; Guide</span>
                </span>
                <h2 className="font-serif text-2xl font-semibold text-on-surface">
                  Chandra P Kediya
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Himalayan meditation practitioner, yogi, Akashic reader, Vedic astrologer, and Kundalini guide uniting Tantra, Vedanta, Ayurveda, Reiki, Sound &amp; Quantum healing under one roof.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveSubPage('founder');
                  onNavigate('about-founder');
                }}
                className="w-full px-5 py-3 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <span>Learn More About Founder</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        </section>
      )}

      {/* SUB-PAGE 0: INTRODUCTION OF THE INSTITUTE */}
      {activeSubPage === 'introduction' && (
        <IntroductionInstituteSection onNavigate={onNavigate} />
      )}

      {/* SUB-PAGE 1: ABOUT THE INSTITUTE */}
      {activeSubPage === 'institute' && (
        <div className="flex flex-col gap-16">
          {/* Mission & Meaning + Full Image */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-lg bg-surface-container-high text-primary text-[11px] font-bold uppercase tracking-widest">
                <Flower2 className="w-3.5 h-3.5" />
                <span>The Heart of AtmaSaadhaan</span>
              </div>
              <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-on-surface leading-tight">
                A Living Sanctuary for Conscious Living, Sincere Sadhana &amp; Inner Freedom
              </h2>
              <p className="text-base text-on-surface-variant leading-relaxed">
                <strong className="text-on-surface font-semibold">AtmaSaadhaan</strong> unites two timeless Sanskrit roots: <em>Atma</em> (the luminous inner Self beyond passing thoughts) and <em>Sadhana</em> (sincere, steady spiritual practice). From our sanctuary in <strong className="text-on-surface font-semibold">Kolkata, India</strong>, we welcome students locally and around the world—offering a grounded bridge out of emotional heaviness, restlessness, and energetic blockage toward natural inner bliss.
              </p>
              <p className="text-base text-on-surface-variant leading-relaxed">
                Rather than reducing yoga to physical exercise alone, AtmaSaadhaan weaves classical Asanas, Shatkarma purification, Pranayama, Breathwork, Mudras, Mantras, Chakra Awareness, Kundalini practices, Sound Healing, Reiki, Crystal &amp; Quantum Healing, Yoga Nidra, Swar Vigyan, Ayurveda, Vedanta, and Tantra into one harmonious learning home. Every course and 1-on-1 mentorship honors classical lineage alongside gentle anatomical care.
              </p>

              <blockquote className="p-5 rounded-xl bg-surface-container-low border border-outline-variant/20 text-primary font-serif text-lg italic leading-relaxed">
                “Explore Within. Awaken Within. Transform Within. Peace is not something distant you must earn—it is what remains natural once inner blockages dissolve.”
              </blockquote>
            </div>

            <div className="lg:col-span-5 bg-surface-container rounded-3xl overflow-hidden border border-outline-variant/20 flex flex-col">
              <MasterPracticeVisual
                variant="yoga-ttc"
                fullImage
                className="h-72 w-full"
                caption="AtmaSaadhaan Kolkata & Global Sanctuary"
              />
              <div className="p-7 flex flex-col gap-5">
                <h3 className="font-serif text-2xl font-semibold text-on-surface">
                  Institute Overview
                </h3>
                <div className="flex flex-col gap-3 text-sm border-b border-outline-variant/20 pb-5">
                  <div className="flex justify-between gap-4">
                    <span className="text-on-surface-variant">Sanctuary</span>
                    <span className="font-semibold text-on-surface text-right">
                      AtmaSaadhaan — From Blockage to Bliss
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-on-surface-variant">Primary Center</span>
                    <span className="font-semibold text-on-surface text-right">
                      Kolkata, West Bengal, India
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-on-surface-variant">Global Reach</span>
                    <span className="font-semibold text-on-surface text-right">
                      Live Interactive Zoom Worldwide
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-on-surface-variant">Community Practice</span>
                    <span className="font-semibold text-tertiary text-right">
                      Sunday Donation-Based Meditation
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-on-surface-variant">Direct Inquiries</span>
                    <span className="font-semibold text-primary text-right">
                      atmasaadhaan@gmail.com
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSubPage('introduction');
                      onNavigate('introduction-institute');
                    }}
                    className="w-full py-3 rounded-full bg-primary-container text-on-primary text-xs font-semibold text-center hover:bg-secondary-container transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <Flower2 className="w-3.5 h-3.5" />
                    <span>Read Introduction of the Institute</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('course-registration')}
                    className="w-full py-3 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold text-center hover:bg-surface-variant transition-colors inline-flex items-center justify-center gap-2 border border-outline-variant/20"
                  >
                    <span>Courses &amp; Training Registration</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSubPage('founder');
                      onNavigate('about-founder');
                    }}
                    className="w-full py-2.5 rounded-full bg-surface-container-low text-secondary text-xs font-semibold hover:text-primary transition-colors"
                  >
                    Read Founder Profile: Chandra P Kediya →
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* 5 Pillars of Practice */}
          <section className="flex flex-col gap-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
                Methodology &amp; Curriculum Architecture
              </span>
              <h2 className="font-serif text-3xl font-medium text-on-surface mt-1">
                Five Pillars of Transformation at AtmaSaadhaan
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {institutePillars.map((pillar) => (
                <article
                  key={pillar.num}
                  className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-3"
                >
                  <span className="font-mono text-sm font-bold text-secondary tabular-nums">
                    {pillar.num}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-on-surface">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {pillar.detail}
                  </p>
                </article>
              ))}
              <article className="bg-surface-container rounded-2xl overflow-hidden border border-primary/25 flex flex-col justify-between">
                <MasterPracticeVisual
                  variant="chakra-healing"
                  className="h-40 w-full"
                  caption="Traditional Lineage & Anatomical Safety"
                />
                <div className="p-5 flex flex-col gap-2">
                  <span className="font-mono text-xs font-bold text-tertiary">
                    PUBLISHED WISDOM
                  </span>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Backed by AtmaSaadhaan’s published books on Swar Vigyan, Kundalini Architecture, and From Blockage to Bliss on Amazon.
                  </p>
                </div>
              </article>
            </div>
          </section>

          {/* Visual Showcase Strip Using User's Published Books & Practice Portraits */}
          <section className="bg-surface-container rounded-3xl p-8 border border-outline-variant/20 flex flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                  Sacred Texts &amp; Living Practice Gallery
                </span>
                <h2 className="font-serif text-2xl lg:text-3xl font-medium text-on-surface mt-1">
                  Publications &amp; Visual Sadhana Archive
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('books')}
                className="text-xs font-semibold text-primary hover:text-secondary inline-flex items-center gap-1"
              >
                <span>Explore Full Books Catalog</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="rounded-2xl overflow-hidden bg-surface-container-lowest border border-outline-variant/20 h-64 p-3 flex items-center justify-center">
                <BookCoverArt book={BOOKS[0]} className="w-full" />
              </div>
              <div className="rounded-2xl overflow-hidden bg-surface-container-lowest border border-outline-variant/20 h-64 p-3 flex items-center justify-center">
                <BookCoverArt book={BOOKS[1]} className="w-full" />
              </div>
              <div className="rounded-2xl overflow-hidden bg-surface-container-lowest border border-outline-variant/20 h-64 p-3 flex items-center justify-center">
                <BookCoverArt book={BOOKS[2]} className="w-full" />
              </div>
              <div className="rounded-2xl overflow-hidden bg-surface-container-lowest border border-outline-variant/20 h-64">
                <MasterPracticeVisual
                  variant="awakened-kundalini"
                  fullImage
                  className="h-full w-full"
                  caption="Chandra P Kediya"
                />
              </div>
            </div>
          </section>

          {/* Who We Serve */}
          <section className="bg-surface-container-low rounded-3xl p-8 lg:p-10 border border-outline-variant/20 flex flex-col gap-8">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" /> Inclusive Sangha
              </span>
              <h2 className="font-serif text-3xl font-medium text-on-surface">
                Designed for Every Stage of Modern Life
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {seekerGroups.map((item) => (
                <div
                  key={item.group}
                  className="bg-surface-container rounded-2xl p-5 border border-outline-variant/20 flex flex-col gap-2"
                >
                  <h3 className="font-serif text-lg font-semibold text-primary">
                    {item.group}
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {item.benefit}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* SANCTUARY ETHOS & GUIDING VALUES */}
          <section
            aria-label="AtmaSaadhaan Sanctuary Ethos and Guiding Values"
            className="bg-surface-container rounded-3xl p-8 lg:p-12 border border-outline-variant/25 shadow-xl flex flex-col gap-8"
          >
            <div className="border-b border-outline-variant/20 pb-6 flex flex-col gap-2 max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-widest text-secondary inline-flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-primary" />
                <span>How We Teach &amp; Hold Space</span>
              </span>
              <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-on-surface">
                Sanctuary Ethos &amp; Guiding Values
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Every class, 1-on-1 session, and Sunday meditation circle at AtmaSaadhaan follows four clear commitments—balancing traditional depth with safety, warmth, and open community access.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {INSTITUTE_SANCTUARY_VALUES.map((val) => (
                <article
                  key={val.title}
                  className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-3"
                >
                  <div className="flex items-center gap-2.5 text-primary">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <h3 className="font-serif text-xl font-semibold text-on-surface">
                      {val.title}
                    </h3>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {val.detail}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Centers */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SACRED_CENTERS.map((center) => (
              <div
                key={center.name}
                className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-3"
              >
                <div className="flex items-center gap-2 text-primary font-serif text-2xl font-semibold">
                  <MapPin className="w-5 h-5 shrink-0" />
                  <h3>{center.name}</h3>
                </div>
                <p className="text-sm text-on-surface">{center.address}</p>
                <p className="text-xs text-on-surface-variant">{center.focus}</p>
                <p className="text-xs font-semibold text-tertiary pt-2 border-t border-outline-variant/15">
                  {center.hours}
                </p>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* SUB-PAGE 2: ABOUT THE FOUNDER (EXPANDED + FULL IMAGE) */}
      {activeSubPage === 'founder' && (
        <div className="flex flex-col gap-16">
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Full Uncropped Image Showcase */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="rounded-3xl overflow-hidden bg-surface-container-lowest border border-primary/30 shadow-2xl">
                <MasterPracticeVisual
                  variant="awakened-kundalini"
                  fullImage
                  className="aspect-[3/4] w-full"
                  caption="Chandra P Kediya — Awakened Kundalini Shakti"
                />
                <div className="p-6 bg-surface-container-high text-center border-t border-outline-variant/20">
                  <h2 className="font-serif text-2xl font-semibold text-primary">
                    Chandra P Kediya (Chandra Prakash Kediya)
                  </h2>
                  <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mt-1">
                    Founder · Himalayan Yogi · Healer · Author · Kolkata
                  </p>
                </div>
              </div>

              <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                  The AtmaSaadhaan Promise
                </span>
                <ul className="flex flex-col gap-2 font-serif text-lg text-primary">
                  <li>• From blockage to bliss</li>
                  <li>• From confusion to clarity</li>
                  <li>• From limitation to liberation</li>
                </ul>
              </div>
            </div>

            {/* Original Authentic Founder Narrative */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="text-[11px] font-bold uppercase tracking-widest text-primary inline-flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" /> Founder of AtmaSaadhaan – From Blockage to Bliss
              </span>
                <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-on-surface leading-tight">
                Authentic Indian Lineage · Live Online Guidance Worldwide
              </h2>

              <p className="text-base text-on-surface-variant leading-relaxed">
                <strong className="text-on-surface font-semibold">Chandra P Kediya</strong> (Chandra Prakash Kediya) founded <strong className="text-on-surface font-semibold">AtmaSaadhaan – From Blockages to Bliss</strong> out of a quiet conviction: authentic Indian yogic wisdom and breath mastery should not remain locked away in distant retreats while modern seekers across the world carry daily burnout and stress.
              </p>

              <p className="text-base text-on-surface-variant leading-relaxed">
                His own sadhana took shape in the quiet solitude of the <strong className="text-on-surface font-semibold">Himalayas</strong>, where sustained meditation, classical pranayama discipline, and contemplative stillness opened direct inward clarity and the awakening of <strong className="text-primary font-semibold">Kundalini Shakti</strong>. Today he passes down that direct <strong className="text-on-surface font-semibold">Indian Yoga Lineage</strong> through our Online Yoga Teacher Training from India, Live Online Pranayama Classes, and Online Kundalini Awakening Course cohorts.
              </p>

              <p className="text-base text-on-surface-variant leading-relaxed">
                Teaching live online from <strong className="text-on-surface font-semibold">Kolkata, India</strong> across time zones in the <strong className="text-on-surface font-semibold">USA (EST), UK (GMT), Europe (CET), and Australia (AEST)</strong>, Chandra P Kediya guides teacher trainees and 1-on-1 clients across <strong className="text-on-surface font-semibold">Spiritual Energy Healing</strong> (Reiki, Sound Healing, Crystal Therapy, Quantum &amp; Pranic Healing) alongside <strong className="text-on-surface font-semibold">Akashic Reading, Lal-Kitab &amp; Vedic Astrology, and Palmistry</strong> with grounded realism.
              </p>

              <p className="text-base text-on-surface-variant leading-relaxed">
                Within AtmaSaadhaan, all branches of traditional inner work sit harmoniously under one roof—<strong className="text-on-surface font-semibold">Yoga, Ayurveda, Advaita Vedanta, Classical Tantra, Chakra Healing, Dus Mahavidya Sadhana, Hatha &amp; Kriya Yoga, Pranayama, Meditation, Yoga Nidra, Swar Vigyan, Aura Reading, Third Eye Awareness, and Shiva–Shakti Healing</strong>. Informed by the <strong className="text-on-surface font-semibold">Upanishads, Patanjali Yoga Sutras, Hatha Yoga Pradipika, Bhagavad Gita, and Classical Tantras</strong>, his voice stays warm, clear, and deeply practical for householders, young learners, and elders alike.
              </p>

              <blockquote className="p-6 rounded-2xl bg-surface-container-low border border-primary/25 text-primary font-serif text-xl italic leading-relaxed">
                “Growth on the spiritual path never asks you to pretend to be someone else—it gently strips away tension until you remember who you have always been.”
              </blockquote>

              <p className="text-base text-on-surface-variant leading-relaxed">
                Whether guiding a beginner’s very first breathing session, mentoring a 500-hour teacher trainee, or holding space during Sunday Community Meditation, Chandra P Kediya remains dedicated to compassionate presence, honest instruction, and a global spiritual family anchored in steadiness and inner light.
              </p>
            </div>
          </section>

          {/* Multi-Modality Healing Mastery Cards */}
          <section className="flex flex-col gap-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                Healing, Intuitive &amp; Energetic Mastery
              </span>
              <h2 className="font-serif text-3xl font-medium text-on-surface mt-1">
                Holistic Modalities &amp; Intuitive Sciences
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {FOUNDER_HEALING_MODALITIES.map((mod) => (
                <article
                  key={mod.title}
                  className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-2.5 shadow-md"
                >
                  <Sparkles className="w-5 h-5 text-primary" />
                  <h3 className="font-serif text-xl font-semibold text-on-surface">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {mod.detail}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Complete 16 Sacred Sciences Under One Roof */}
          <section className="bg-surface-container-low rounded-3xl p-8 lg:p-10 border border-outline-variant/20 flex flex-col gap-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 flex flex-col gap-2">
                <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary">
                  Under One Sacred Roof
                </span>
                <h2 className="font-serif text-3xl font-medium text-on-surface">
                  Spiritual Sciences Unified by Chandra P Kediya
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Bridging the eternal with the everyday and the mystical with the practical—rooted in Upanishads, Yoga Sutras, Hatha Yoga Pradipika, Bhagavad Gita, and Tantric lineages.
                </p>
              </div>
              <div className="lg:col-span-4 rounded-2xl overflow-hidden border border-primary/25 h-44">
                <MasterPracticeVisual
                  variant="kundalini"
                  fullImage
                  className="h-full w-full"
                  caption="Yoga · Tantra · Vedanta · Healing"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {FOUNDER_SACRED_SCIENCES.map((sci) => (
                <div
                  key={sci}
                  className="bg-surface-container p-3.5 rounded-xl border border-outline-variant/20 flex items-center gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0" />
                  <span className="text-xs font-semibold text-on-surface">
                    {sci}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Teaching Ethos, Published Books & Personal Guidance */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <Award className="w-6 h-6 text-primary" />
                <h3 className="font-serif text-xl font-semibold text-on-surface">
                  Teaching Ethos
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Steadiness over force. Safety before intensity. Every practice is adapted to the seeker’s age, nervous resilience, and energetic readiness—never mechanical dogma.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('ttc-courses')}
                className="text-xs font-semibold text-primary hover:text-secondary inline-flex items-center gap-1"
              >
                <span>Explore All 11 Course Syllabi</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <BookOpen className="w-6 h-6 text-secondary" />
                <h3 className="font-serif text-xl font-semibold text-on-surface">
                  Author on Amazon
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Chandra P Kediya’s books and manuals on Yoga, Asanas, Shatkarma, Pranayama, Swar Vigyan, Mudras, Mantras, and Kundalini awakening are published globally on Amazon.
                </p>
              </div>
              <a
                href={OFFICIAL_LINKS.amazonBooks}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-secondary hover:text-primary inline-flex items-center gap-1"
              >
                <span>View Amazon Books (amoz.onl/6E0)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <HeartHandshake className="w-6 h-6 text-tertiary" />
                <h3 className="font-serif text-xl font-semibold text-on-surface">
                  Personal 1-on-1 Guidance
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Seekers navigating energetic awakening, health challenges, or karmic questions can book private 1-on-1 consultations, healing, Akashic, or Astrology sessions directly.
                </p>
              </div>
              <AppLink
                to="personal-sessions"
                onNavigate={onNavigate}
                className="text-xs font-semibold text-tertiary hover:text-tertiary-fixed inline-flex items-center gap-1"
              >
                <span>Explore 1-on-1 Sessions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </AppLink>
            </div>
          </section>

          {/* Explore Other About Pages */}
          <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/20 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-primary shrink-0" />
              <span className="text-sm text-on-surface">
                Explore the Institute Introduction, Four-Level Mastery Path, and Sanctuary Values.
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <AppLink
                to="introduction-institute"
                onNavigate={(p) => {
                  setActiveSubPage('introduction');
                  onNavigate(p);
                }}
                className="px-5 py-2.5 min-h-[44px] rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container transition-colors inline-flex items-center"
              >
                Introduction of the Institute →
              </AppLink>
              <AppLink
                to="about-institute"
                onNavigate={(p) => {
                  setActiveSubPage('institute');
                  onNavigate(p);
                }}
                className="px-5 py-2.5 min-h-[44px] rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors inline-flex items-center"
              >
                About Institute →
              </AppLink>
            </div>
          </div>
        </div>
      )}

      <MedicalDisclaimer />
    </div>
  );
};
