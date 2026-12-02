import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  Flower2,
  Globe,
  Heart,
  Layers,
  Sun,
  Users,
} from 'lucide-react';
import { ASSETS } from '../data/atmasaadhaanData';
import {
  ADVANCED_RARE_TECHNIQUES,
  FOUR_MASTERY_LEVELS,
  STUDENT_FIVE_STAGES,
} from '../data/aboutContent';
import { PagePath } from '../types';
import { MasterPracticeVisual } from './MasterPracticeVisual';

interface IntroductionInstituteSectionProps {
  onNavigate: (path: PagePath, preselectId?: string) => void;
}

export const IntroductionInstituteSection: React.FC<
  IntroductionInstituteSectionProps
> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col gap-16">
      {/* 1. Sacred Opening Hero + Full Founder Portrait */}
      <section className="bg-surface-container rounded-3xl p-8 lg:p-12 border border-outline-variant/20 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-lg bg-surface-container-high text-primary text-[11px] font-bold uppercase tracking-widest border border-primary/25">
            <Flower2 className="w-3.5 h-3.5" />
            <span>Introduction to AtmaSaadhaan — From Blockage to Bliss</span>
          </div>

          <h2 className="font-serif text-3xl lg:text-5xl font-semibold text-on-surface leading-tight">
            A Living Path of Remembering Your True Nature
          </h2>

          <p className="text-base text-on-surface-variant leading-relaxed">
            <strong className="text-on-surface font-semibold">AtmaSaadhaan</strong> is designed as more than a certificate program or a collection of postures—it is a quiet, steady return to yourself. Rooted in authentic Himalayan insight, every class invites you to release physical tension, emotional weight, and mental fog so your natural inner stillness can shine unobstructed.
          </p>

          <p className="text-base text-on-surface-variant leading-relaxed">
            Genuine spiritual practice transforms how we breathe, speak, listen, and meet daily challenges. Each conscious inhalation, each tranquil pause after breath retention, and each moment of self-inquiry becomes a practical bridge from restless limitation toward grounded clarity.
          </p>

          <p className="text-base text-on-surface-variant leading-relaxed">
            Seekers who complete our trainings leave not merely with teaching skills, but with lived familiarity across the subtle continuum connecting{' '}
            <strong className="text-primary font-semibold">Blockage</strong> to{' '}
            <strong className="text-tertiary font-semibold">Bliss</strong>.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('ttc-courses')}
              className="px-6 py-3 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-2"
            >
              <span>Explore All 11 TTC Courses</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about-founder')}
              className="px-5 py-3 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold border border-outline-variant/25 hover:text-primary transition-colors inline-flex items-center gap-2"
            >
              <span>Meet Founder Chandra P Kediya</span>
            </button>
          </div>
        </div>

        {/* Full Image Frame */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-3xl overflow-hidden bg-surface-container-lowest border border-primary/30 shadow-2xl">
            <MasterPracticeVisual
              variant="awakened-kundalini"
              fullImage
              className="aspect-[3/4] w-full"
              caption="Chandra P Kediya · Founder of AtmaSaadhaan"
            />
            <div className="p-4 bg-surface-container-high text-center border-t border-outline-variant/20">
              <span className="font-serif text-lg font-semibold text-primary block">
                Atma (Self) + Sadhana (Inner Practice)
              </span>
              <span className="text-xs text-on-surface-variant">
                Stepping steadily from restless distraction into calm Self-awareness
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are & Meaning */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-surface-container rounded-3xl p-8 border border-outline-variant/20 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-secondary inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" /> Who We Are
            </span>
            <h2 className="font-serif text-3xl font-semibold text-on-surface">
              From Blockage to Bliss · From Confusion to Clarity · From Limitation to Liberation
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Rooted in Kolkata, India and guiding international students live online across the USA (EST), UK (GMT), Europe (CET), and Australia (AEST), AtmaSaadhaan serves beginners, working professionals, Spiritual Energy Healing practitioners, and aspiring yoga teachers through authentic Indian lineage education. Every course honors the whole person—uniting posture, breath, subtle energy, contemplative wisdom, and ethical living.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-surface-container-low rounded-2xl p-5 border border-primary/25 flex flex-col gap-2">
              <span className="font-serif text-2xl font-semibold text-primary">
                Atma (आत्म)
              </span>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Your unchanging inner awareness—the quiet witness beneath fluctuating moods, daily stress, and outward roles.
              </p>
            </div>
            <div className="bg-surface-container-low rounded-2xl p-5 border border-tertiary/25 flex flex-col gap-2">
              <span className="font-serif text-2xl font-semibold text-tertiary">
                Sadhana (साधन)
              </span>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Patient, sincere daily practice that refines the body, steadies the breath, and clarifies the mind.
              </p>
            </div>
          </div>
        </div>

        {/* Visual Companion */}
        <div className="lg:col-span-5 bg-surface-container rounded-3xl overflow-hidden border border-outline-variant/20 flex flex-col justify-between">
          <MasterPracticeVisual
            variant="meditation"
            className="h-64 w-full"
            caption="Conscious Breath · Stillness · Inner Freedom"
          />
          <div className="p-7 flex flex-col gap-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary">
              Our Guiding Purpose
            </span>
            <blockquote className="font-serif text-xl italic text-primary leading-relaxed">
              “To help seekers move gently from restlessness to steadiness, from confusion to discernment, and from inner blockages to effortless joy.”
            </blockquote>
          </div>
        </div>
      </section>

      {/* 3. Vision, Core Philosophy & Mission */}
      <section className="bg-surface-container-low rounded-3xl p-8 lg:p-12 border border-outline-variant/20 flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
              Our Vision &amp; Integrated Sciences
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-on-surface">
              Authentic Yogic Education Grounded for Everyday Life
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              We nurture an inclusive global Sangha where timeless yogic sciences remain accessible, structured, and immediately applicable to modern living:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                {
                  title: 'Pranayama (Breathwork)',
                  desc: 'Systematic cultivation of Prana, lunar-solar balance, and calm nervous resilience.',
                },
                {
                  title: 'Meditation & Mindfulness',
                  desc: 'Developing Pratyahara, Trataka steadiness, and clear, unhurried inner presence.',
                },
                {
                  title: 'Mantra & Sound Healing',
                  desc: 'Resonant Vedic sound and singing bowl frequencies that harmonize subtle tension.',
                },
                {
                  title: 'Yoga Philosophy & Ethics',
                  desc: 'Living insights drawn from the Upanishads, Yoga Sutras, Bhagavad Gita, and Tantras.',
                },
                {
                  title: 'Conscious Daily Living',
                  desc: 'Bringing patience, awareness, and mindful habits into work, family, and service.',
                },
                {
                  title: 'Global Spiritual Sangha',
                  desc: 'Connecting sincere seekers and ethical teachers across Kolkata and every continent.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-surface-container rounded-2xl p-4 border border-outline-variant/20 flex flex-col gap-1"
                >
                  <span className="font-serif text-base font-semibold text-primary">
                    {item.title}
                  </span>
                  <span className="text-xs text-on-surface-variant leading-relaxed">
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-4">
              <span className="text-[11px] font-bold uppercase tracking-widest text-secondary inline-flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5" /> Scriptural &amp; Scientific Roots
              </span>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                True spirituality embraces life fully rather than retreating from responsibility. The breath acts as the natural bridge uniting physical vitality, emotional balance, and contemplative clarity.
              </p>
              <div className="flex flex-col gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/15">
                  <strong className="text-primary block">Shruti &amp; Smriti</strong>
                  <span className="text-on-surface-variant">
                    Vedas, Upanishads, Bhagavad Gita, and Patanjali Yoga Sutras.
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/15">
                  <strong className="text-secondary block">Hatha Yoga &amp; Tantra</strong>
                  <span className="text-on-surface-variant">
                    Hatha Yoga Pradipika, Gheranda Samhita, and authentic energetic lineages.
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/15">
                  <strong className="text-tertiary block">Modern Anatomy &amp; Physiology</strong>
                  <span className="text-on-surface-variant">
                    Respiratory biomechanics, nervous-system awareness, and trauma-sensitive adaptation.
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-surface-container rounded-2xl p-6 border border-primary/25 flex flex-col gap-3">
              <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary inline-flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5" /> Our Core Commitment
              </span>
              <ul className="flex flex-col gap-2 text-xs text-on-surface-variant leading-relaxed">
                <li>
                  <strong className="text-on-surface">1. Preserve Living Lineage:</strong> Share classical yogic, Upanishadic, and Tantric teachings with lucid clarity.
                </li>
                <li>
                  <strong className="text-on-surface">2. Mentor Ethical Teachers:</strong> Train thoughtful educators who prioritize safety, depth, and humility.
                </li>
                <li>
                  <strong className="text-on-surface">3. Serve Seekers Gently:</strong> Help individuals dissolve inner obstacles and cultivate lasting inner peace.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Blockage vs Bliss + AtmaSaadhaan Difference */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 bg-surface-container rounded-3xl p-8 border border-outline-variant/20 flex flex-col gap-5">
          <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
            Our Guiding Motto · From Blockage to Bliss
          </span>
          <h2 className="font-serif text-3xl font-semibold text-on-surface">
            Recognizing What Softens &amp; What Awakens
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-surface-container-low rounded-2xl p-5 border border-outline-variant/20 flex flex-col gap-2.5">
              <h3 className="font-serif text-lg font-semibold text-secondary">
                Where Blockages Gather
              </h3>
              <ul className="flex flex-col gap-1.5 text-xs text-on-surface-variant">
                <li>· Chronic muscular stiffness &amp; posture fatigue</li>
                <li>· Shallow, hurried breathing patterns</li>
                <li>· Restless overthinking &amp; mental noise</li>
                <li>· Unprocessed emotional heaviness</li>
                <li>· Feeling disconnected from inner stillness</li>
              </ul>
            </div>
            <div className="bg-surface-container-low rounded-2xl p-5 border border-tertiary/30 flex flex-col gap-2.5">
              <h3 className="font-serif text-lg font-semibold text-tertiary">
                What Bliss Reveals
              </h3>
              <ul className="flex flex-col gap-1.5 text-xs text-on-surface-variant">
                <li>· Natural ease across body, breath &amp; mind</li>
                <li>· Quiet discernment and calm focus</li>
                <li>· Steady emotional resilience in adversity</li>
                <li>· Restorative meditative silence</li>
                <li>· Direct familiarity with the inner Self (Atma-Jnana)</li>
              </ul>
            </div>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed pt-1">
            <strong className="text-primary">The Essence:</strong> Spiritual growth is not pretending to become someone else—it is clearing away static until your authentic poise is naturally felt.
          </p>
        </div>

        <div className="lg:col-span-6 bg-surface-container rounded-3xl overflow-hidden border border-outline-variant/20 flex flex-col">
          <div className="grid grid-cols-3 gap-2 p-4 bg-surface-container-low border-b border-outline-variant/20">
            <div className="rounded-xl overflow-hidden h-36 bg-surface-container-lowest border border-outline-variant/20">
              <MasterPracticeVisual
                variant="yoga-ttc"
                compact
                className="h-full w-full"
              />
            </div>
            <div className="rounded-xl overflow-hidden h-36 bg-surface-container-lowest border border-outline-variant/20">
              <MasterPracticeVisual
                variant="pranayama"
                compact
                className="h-full w-full"
              />
            </div>
            <div className="rounded-xl overflow-hidden h-36 bg-surface-container-lowest border border-outline-variant/20">
              <MasterPracticeVisual
                variant="meditation"
                compact
                className="h-full w-full"
              />
            </div>
          </div>

          <div className="p-8 flex flex-col gap-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
              The AtmaSaadhaan Difference
            </span>
            <h3 className="font-serif text-2xl font-semibold text-on-surface">
              Why Seekers &amp; Teachers Trust This Sanctuary
            </h3>
            <ul className="flex flex-col gap-2.5 text-xs text-on-surface-variant leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                <span>
                  <strong className="text-on-surface">Authentic Scriptural Lineage:</strong> Grounded directly in the Vedas, Upanishads, Patanjali Yoga Sutras, Hatha Yoga Pradipika, Gheranda Samhita, and Tantras.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                <span>
                  <strong className="text-on-surface">Modern Scientific Clarity:</strong> Respiratory anatomy, biomechanics, physiology, and mindful pacing woven into every sequence.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                <span>
                  <strong className="text-on-surface">Progressive Curriculum:</strong> Step-by-step maturation from foundational awareness to certified spiritual teaching.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                <span>
                  <strong className="text-on-surface">Whole-Being Depth:</strong> Uniting Pranayama, Meditation, Mantra, Philosophy, Sound, and Conscious Lifestyle in one place.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Four-Level Progressive Mastery Path */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-2 max-w-3xl">
          <span className="text-[11px] font-bold uppercase tracking-widest text-primary inline-flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" /> Four-Level Progressive Mastery Path
          </span>
          <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-on-surface">
            Unhurried Growth — Every Stage Is Lived &amp; Embodied
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Rather than rushing delicate energetic work, AtmaSaadhaan guides seekers patiently from beginner foundations to seasoned mastery—ensuring clarity and steadiness at every threshold.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FOUR_MASTERY_LEVELS.map((item) => (
            <article
              key={item.level}
              className="bg-surface-container rounded-2xl p-7 border border-outline-variant/20 flex flex-col gap-4 shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-lg bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider">
                  {item.level}
                </span>
                <span className="text-xs text-tertiary font-semibold">
                  {item.subtitle}
                </span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-on-surface">
                {item.title}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {item.description}
              </p>
              <ul className="flex flex-col gap-1.5 pt-2 border-t border-outline-variant/15">
                {item.focus.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2 text-xs text-on-surface"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-tertiary shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Advanced Techniques Rarely Taught Elsewhere */}
      <section className="bg-surface-container rounded-3xl p-8 lg:p-12 border border-outline-variant/20 flex flex-col gap-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 flex flex-col gap-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
              Rare Classical Lineage &amp; Modern Precision
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-on-surface">
              Advanced Techniques Rarely Taught Elsewhere
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Our advanced modules bridge subtle Hatha-Tantric practices with respiratory biomechanics and sound science—preserved carefully so students practice safely and teach with quiet mastery.
            </p>
          </div>
          <div className="lg:col-span-4 rounded-2xl overflow-hidden border border-primary/25 h-44">
            <MasterPracticeVisual
              variant="swar-vigyan"
              className="h-full w-full"
              caption="Sukshma Breath · Kevala Kumbhaka · Nada"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ADVANCED_RARE_TECHNIQUES.map((tech) => (
            <article
              key={tech.title}
              className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-3"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-tertiary">
                {tech.subtitle}
              </span>
              <h3 className="font-serif text-xl font-semibold text-primary">
                {tech.title}
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {tech.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 7. Student Journey (5 Stages) + Ecosystem & Lifetime Support */}
      <section className="flex flex-col gap-8">
        <div className="flex flex-col gap-2 max-w-3xl">
          <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary">
            Student Journey with AtmaSaadhaan
          </span>
          <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-on-surface">
            Five Stages of Transformation — A Living Spiritual Ecosystem
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {STUDENT_FIVE_STAGES.map((st) => (
            <div
              key={st.stage}
              className="bg-surface-container rounded-2xl p-5 border border-outline-variant/20 flex flex-col gap-2.5"
            >
              <span className="font-mono text-xs font-bold text-primary">
                {st.stage}
              </span>
              <h3 className="font-serif text-lg font-semibold text-on-surface">
                {st.title}
              </h3>
              <span className="text-[11px] font-semibold text-secondary">
                {st.practices}
              </span>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {st.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-3">
            <Award className="w-6 h-6 text-primary" />
            <h3 className="font-serif text-xl font-semibold text-on-surface">
              TTC Highlights &amp; Assessment
            </h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Four-level progression from beginner to Master Teacher combining Asana, Pranayama, Mudra, Bandha, Mantra, Yoga Nidra, Anatomy, Philosophy, and practical assessments after every stage—prioritizing authentic inner growth over mere certificates.
            </p>
          </div>

          <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-3">
            <Users className="w-6 h-6 text-secondary" />
            <h3 className="font-serif text-xl font-semibold text-on-surface">
              Lifetime Mentorship &amp; Sangha
            </h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Graduates receive ongoing access to study resources, weekly satsangs, live Q&amp;A guidance, and senior faculty mentorship—becoming lifelong members of an international spiritual family.
            </p>
          </div>

          <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-3">
            <Globe className="w-6 h-6 text-tertiary" />
            <h3 className="font-serif text-xl font-semibold text-on-surface">
              Carrying Stillness Into Daily Life
            </h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Release physical, mental, and emotional blockages while cultivating steady clarity, balanced energy, and heartfelt compassion—stepping forward as a grounded, globally capable spiritual educator.
            </p>
          </div>
        </div>
      </section>

      {/* 8. Sacred Closing Message to Students */}
      <section className="bg-surface-container-high rounded-3xl p-8 lg:p-12 border border-primary/35 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 flex flex-col gap-4">
          <span className="text-[11px] font-bold uppercase tracking-widest text-primary inline-flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5" /> A Message to Our Seekers
          </span>
          <blockquote className="font-serif text-2xl lg:text-3xl italic text-on-surface leading-snug">
            “AtmaSaadhaan is more than a training center—it is your quiet sanctuary to slow down, breathe deeply, untangle old limitations, and remember your innate wholeness.”
          </blockquote>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Our shared commitment remains steadfast: support every sincere seeker in dissolving inner resistance and awakening the peaceful clarity already present within.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('course-registration')}
              className="px-6 py-3 rounded-full bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-secondary-container transition-colors inline-flex items-center gap-2"
            >
              <span>Begin Your TTC Journey</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('ttc-courses')}
              className="px-5 py-3 rounded-full bg-surface-container text-on-surface text-xs font-semibold border border-outline-variant/25 hover:text-primary transition-colors inline-flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Browse All 11 TTC Courses</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about-institute')}
              className="px-5 py-3 rounded-full bg-surface-container text-secondary text-xs font-semibold border border-outline-variant/25 hover:text-primary transition-colors inline-flex items-center gap-1.5"
            >
              <span>Read About the Institute</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-2xl overflow-hidden border border-outline-variant/25 bg-surface-container-lowest">
          <MasterPracticeVisual
            variant="kundalini"
            fullImage
            className="h-80 w-full"
            caption="From Blockage to Bliss · Remember Who You Are"
          />
        </div>
      </section>
    </div>
  );
};
