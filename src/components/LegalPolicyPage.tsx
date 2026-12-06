import React from 'react';
import {
  ArrowLeft,
  FileText,
  Mail,
  Phone,
  RefreshCcw,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/atmasaadhaanData';
import { PagePath } from '../types';
import { AppLink } from './AppLink';
import { Breadcrumbs } from './Breadcrumbs';

export type LegalPolicyType =
  | 'privacy-policy'
  | 'refund-policy'
  | 'terms-and-conditions';

interface LegalPolicyPageProps {
  policy: LegalPolicyType;
  onNavigate: (path: PagePath, preselectId?: string) => void;
}

interface PolicySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface PolicyDocument {
  id: LegalPolicyType;
  kicker: string;
  title: string;
  subtitle: string;
  effectiveDate: string;
  sections: PolicySection[];
}

const POLICY_DOCUMENTS: Record<LegalPolicyType, PolicyDocument> = {
  'privacy-policy': {
    id: 'privacy-policy',
    kicker: 'AtmaSaadhaan Legal & Data Stewardship',
    title: 'Privacy Policy',
    subtitle:
      'How AtmaSaadhaan — From Blockages to Bliss collects, safeguards, and respects your personal, spiritual, and registration information.',
    effectiveDate: 'Last Updated: December 2026',
    sections: [
      {
        heading: '1. Scope & Who We Are',
        paragraphs: [
          'This Privacy Policy applies to AtmaSaadhaan — From Blockages to Bliss (“AtmaSaadhaan”, “School”, “we”, “our”), founded and guided by Chandra Prakash Kediya in Kolkata, West Bengal, India, serving in-person students and global online seekers.',
          'By accessing our website, submitting an inquiry, enrolling in a Yoga Teacher Training Course (TTC), joining the 51-Day Sadhana Program, attending Sunday Community Meditation, or booking a 1-on-1 personal healing or astrology session, you consent to the practices described below.',
        ],
      },
      {
        heading: '2. Information We Collect',
        paragraphs: [
          'We collect only the information voluntarily submitted by you or required to deliver our educational and spiritual services smoothly:',
        ],
        bullets: [
          'Identity & Contact Details: Full name, email address, phone/WhatsApp number, and city/country/time zone for Zoom scheduling.',
          'Enrollment & Practice Context: Selected course tier (100hr–500hr or Level 1–Grand Master), session preference, prior yoga/meditation experience, and optional health or intention notes shared so the teacher can guide safely.',
          'Birth & Consultation Details (Optional): For Lal-Kitab & Vedic Astrology 1-on-1 consultations, date, time, and place of birth submitted voluntarily—held in strict Guru–Shishya confidentiality.',
          'Payment Confirmation References: Transaction IDs, UPI UTR numbers, PayPal/Wise confirmation notes, and currency choices (INR/USD). AtmaSaadhaan does NOT store raw debit/credit card numbers, CVV codes, or bank passwords on its servers.',
          'Technical & Browser Preferences: Local browser storage for your currency preference (INR/USD), active seeker drawer records, and essential functional cookies.',
        ],
      },
      {
        heading: '3. How We Use Your Information',
        paragraphs: [
          'Your personal data is used strictly for educational, administrative, and seeker-support purposes:',
        ],
        bullets: [
          'Responding to contact inquiries and sending official email notifications to our sanctuary desk (atmasaadhaan@gmail.com).',
          'Confirming course seats, sharing Zoom meeting links, distributing digital study manuals, and issuing TTC completion certificates.',
          'Coordinating 1-on-1 session time windows across IST and international time zones and adapting breathwork/posture guidance to noted contraindications.',
          'Verifying voluntary energy-exchange contributions, program fees, and issuing receipts.',
        ],
      },
      {
        heading: '4. Zero Data Selling & Confidential Spiritual Records',
        paragraphs: [
          'AtmaSaadhaan never sells, rents, or trades student lists, contact numbers, astrology charts, or personal healing notes to advertisers or third-party brokers.',
          'Personal revelations shared during Kundalini Activation, Reiki, Chakra Healing, Sound Healing, Yoga Nidra, or Astrology sessions remain strictly confidential within the teacher–student relationship, except where disclosure is required by applicable law.',
        ],
      },
      {
        heading: '5. Third-Party Platforms & Service Providers',
        paragraphs: [
          'To run global classes and commerce smoothly, we rely on trusted external platforms, each governed by its own privacy policy:',
        ],
        bullets: [
          'Live Video & Communication: Zoom, Google Meet, WhatsApp, and email infrastructure (Gmail / SMTP / transactional email delivery).',
          'Payments: UPI apps (India), PayPal, Wise Business, and card/EMI payment networks.',
          'Books & Maps: Amazon (for published books by Chandra Prakash Kediya) and Google Maps (for Kolkata sanctuary location display).',
        ],
      },
      {
        heading: '6. Data Retention, Security & Your Rights',
        paragraphs: [
          'We retain student enrollment and certification records only as long as necessary to verify alumni credentials, fulfill legal/tax accounting requirements in India, and support ongoing study. Reasonably appropriate administrative and technical safeguards protect stored records.',
          `You may request access, correction, or deletion of your personal contact or registration data at any time by writing to ${OFFICIAL_LINKS.email} or messaging ${OFFICIAL_LINKS.phonePrimary}.`,
        ],
      },
      {
        heading: '7. Minors & Children’s Privacy',
        paragraphs: [
          'Our TTC trainings, 51-Day Sadhana, and 1-on-1 spiritual consultations are intended for individuals aged 18 and above. Minors under 18 may participate only with explicit written consent and supervision of a parent or legal guardian.',
        ],
      },
    ],
  },
  'refund-policy': {
    id: 'refund-policy',
    kicker: 'AtmaSaadhaan Enrollment & Energy Exchange',
    title: 'Return & Refund Policy',
    subtitle:
      'Clear, fair school standards governing Teacher Training (TTC) tuition, 51-Day Sadhana, 1-on-1 bookings, Sunday Meditation Seva, and published books.',
    effectiveDate: 'Last Updated: December 2026',
    sections: [
      {
        heading: '1. Philosophy of Transparent Energy Exchange',
        paragraphs: [
          'AtmaSaadhaan keeps cohort sizes intentionally small so every seeker receives personal attention from Chandra Prakash Kediya. Once a seat, healing slot, or digital curriculum package is reserved, that capacity is held exclusively for you. Please review each category below before completing your payment.',
        ],
      },
      {
        heading: '2. Yoga & Healing TTC Courses (100hr–500hr / Level 1–Grand Master)',
        paragraphs: [
          'Standard Yoga & Spiritual School enrollment terms apply to all online and Kolkata in-person Teacher Training Courses:',
        ],
        bullets: [
          'Registration / Seat-Reservation Deposit: Any upfront seat deposit (or 25% of tuition when paid in full) becomes non-refundable once onboarding instructions, Zoom schedule confirmation, or study manuals are issued.',
          'Cancellation 14+ Days Before Cohort Start: Seekers who withdraw in writing at least 14 calendar days prior to the cohort start date may choose either (a) a refund of tuition paid minus the non-refundable registration deposit and payment gateway fees, or (b) a 100% credit transfer to any upcoming cohort within 12 months.',
          'Cancellation Within 14 Days of Start or After Launch: No cash/bank refunds are issued within 14 days of cohort commencement, after live classes begin, or once digital manuals/recordings have been accessed. However, on genuine medical or family emergencies, AtmaSaadhaan gladly allows a one-time deferment to the next batch.',
          'EMI / Installment Plans: Seekers enrolled under installment plans remain responsible for scheduled installments covering attended modules and accessed curriculum.',
        ],
      },
      {
        heading: '3. 51-Day Sadhana & Inner Transformation Program ($249 USD)',
        paragraphs: [
          'Because the 51-Day Sadhana curriculum begins delivering progressive daily Pranayama, Yoga Nidra, and Mudra guidance immediately upon onboarding:',
        ],
        bullets: [
          'Full refund or free transfer is available if requested at least 7 days prior to your scheduled Day-1 start.',
          'Once Day-1 practices or digital materials are shared, the $249 USD (or equivalent INR) program fee is non-refundable. Seekers facing illness or unavoidable travel may request a pause or transfer to a subsequent 51-day cycle.',
        ],
      },
      {
        heading: '4. Personal 1-on-1 Sessions & Lal-Kitab / Vedic Astrology',
        paragraphs: [
          'Private healing, Yoga, Breathwork, Kundalini Awakening, and Astrology sessions involve dedicated preparation (including chart casting prior to the call):',
        ],
        bullets: [
          'Free Rescheduling: Appointments may be rescheduled once at no extra charge with at least 24 hours’ prior notice via WhatsApp (+91 99032 96390) or email (atmasaadhaan@gmail.com).',
          'Cancellations & No-Shows: Cancellations made with at least 48 hours’ notice (before chart preparation begins) are eligible for a full refund minus gateway processing charges. Cancellations under 24 hours or missed sessions without notice are non-refundable.',
        ],
      },
      {
        heading: '5. Sunday Donation-Based Meditation & Voluntary Seva',
        paragraphs: [
          'All voluntary donations, dakshina, and Sunday Community Meditation energy exchanges (which are required contributions and cannot be free) directly support community spiritual guidance and temple/teaching outreach. All voluntary contributions and Seva offerings are final and non-refundable once completed.',
        ],
      },
      {
        heading: '6. Books by Chandra Prakash Kediya (Amazon)',
        paragraphs: [
          'Printed Paperbacks, Hardcovers, Kindle eBooks, and Kindle+ editions of Pranashastra, Shatkarma, and the Mudrashastra series are sold and fulfilled directly by Amazon. All returns, replacements for damaged print copies, or digital eBook refunds are governed exclusively by Amazon’s Return & Refund Policy.',
        ],
      },
      {
        heading: '7. School Cancellations & Refund Processing Timeline',
        paragraphs: [
          'In the rare event AtmaSaadhaan reschedules or cancels a cohort or workshop due to unforeseen circumstances, enrolled students receive a choice of a full 100% refund or full transfer to a new date.',
          'Approved refunds are processed within 7–10 business days back to the original payment method (UPI, PayPal, Wise, or Card). Actual posting times depend on your bank or card issuer, and cross-border currency conversion differences or third-party gateway fees cannot be reimbursed.',
        ],
      },
    ],
  },
  'terms-and-conditions': {
    id: 'terms-and-conditions',
    kicker: 'AtmaSaadhaan Code of Conduct & Agreement',
    title: 'Terms and Conditions',
    subtitle:
      'Standards of participation, health & medical responsibility, intellectual property, and legal terms followed across all AtmaSaadhaan programs.',
    effectiveDate: 'Last Updated: December 2026',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        paragraphs: [
          'By accessing this website, submitting an enquiry, registering for any Yoga Teacher Training Course (TTC), ongoing 51-Day Sadhana, Sunday Community Meditation, or 1-on-1 consultation with AtmaSaadhaan — From Blockages to Bliss (“AtmaSaadhaan”), you agree to be bound by these Terms and Conditions, along with our Privacy Policy and Return & Refund Policy.',
        ],
      },
      {
        heading: '2. Educational Nature & Health / Medical Disclaimer',
        paragraphs: [
          'All teachings offered by AtmaSaadhaan—including Hatha & Ashtanga Yoga, Pranayama, Swar Vigyan, Kundalini Yoga & Activation, Reiki, Chakra Healing, Sound Healing, Yoga Nidra, Mindfulness, and Lal-Kitab & Vedic Astrology—are educational, holistic, and spiritual in nature.',
        ],
        bullets: [
          'Not Medical Advice: AtmaSaadhaan programs do not diagnose, treat, cure, or prevent any medical disease or psychiatric disorder, nor do they replace licensed physicians, therapists, or prescribed clinical care.',
          'Practitioner Responsibility: You affirm that you are physically and mentally fit to participate and agree to consult a qualified doctor before practicing intense breathwork, bandhas, inversions, or kundalini techniques—especially if you are pregnant, have high blood pressure, heart conditions, epilepsy, severe spinal injuries, or recent surgery.',
          'Assumption of Risk: Participation in in-person Kolkata classes or live online Zoom practice is voluntary and at your own pace and risk. You agree to honor bodily boundaries and stop immediately if experiencing dizziness or pain.',
          'Astrology Guidance Disclaimer: Lal-Kitab and Vedic Astrology consultations offer traditional interpretive insight for self-awareness and personal reflection; no specific financial, legal, medical, or life outcome is guaranteed.',
        ],
      },
      {
        heading: '3. Registration, Payments & Promotional Blessings',
        paragraphs: [
          'Admissions are confirmed upon submission of accurate registration details and completion of required tuition or energy exchange via UPI, PayPal, Wise, Card, or approved EMI.',
          'Promotional discounts (such as BLISS90 providing 20% off TTC courses and SHANTI10 providing 10% off 1-on-1 personal sessions) apply only as displayed at registration and do not apply to group meditation programs, voluntary Seva donations, or third-party Amazon book purchases.',
        ],
      },
      {
        heading: '4. Student Conduct, Attendance & Certification Standards',
        paragraphs: [
          'Consistent with classical Yoga schools worldwide, respectful conduct is expected in both Kolkata sanctuary spaces and live Zoom rooms:',
        ],
        bullets: [
          'TTC Certification: Receiving an AtmaSaadhaan TTC or Level 1–Grand Master certificate requires active attendance (typically minimum 85% live presence), completion of guided practicum/assignments, and ethical demonstration of the methodology.',
          'Sattvic & Respectful Environment: Disruptive, abusive, intoxicated, or non-consensual behavior during live classes or community meditations may result in immediate removal from the session or cohort without refund.',
        ],
      },
      {
        heading: '5. Intellectual Property & Prohibition on Unauthorized Recording',
        paragraphs: [
          'All curriculum structures, class recordings, audio meditations, study manuals, brand emblems, and published works by Chandra Prakash Kediya (including Pranashastra, Shatkarma, and Mudrashastra) remain the exclusive intellectual property of AtmaSaadhaan and the author.',
          'Students may use course materials strictly for personal study and authorized teaching practice after certification. Unauthorized screen-recording, commercial redistribution, uploading to public platforms, or reselling manuals is strictly prohibited.',
        ],
      },
      {
        heading: '6. Limitation of Liability & External Links',
        paragraphs: [
          'To the maximum extent permitted under applicable law, AtmaSaadhaan, its founder Chandra Prakash Kediya, and affiliated facilitators shall not be liable for any indirect, incidental, or consequential damages arising from practice injuries, internet/Zoom interruptions, or reliance on spiritual/astrological guidance.',
          'Links to external websites (such as Amazon, YouTube, Instagram, Google Maps, PayPal, or Wise) are provided for convenience; AtmaSaadhaan is not responsible for the uptime or policies of external services. Interactive Google Maps features displayed on this website are subject to the Google Maps/Google Earth Additional Terms of Service and the Google Privacy Policy.',
        ],
      },
      {
        heading: '7. Governing Law, Jurisdiction & Contact',
        paragraphs: [
          'These Terms and Conditions are governed by and construed in accordance with the laws of India. Any disputes arising out of or relating to AtmaSaadhaan courses, sessions, or this website shall be subject to the exclusive jurisdiction of the competent courts in Kolkata, West Bengal, India.',
          `Questions regarding any policy may be addressed to Chandra Prakash Kediya at ${OFFICIAL_LINKS.email} or via WhatsApp at ${OFFICIAL_LINKS.phonePrimary}.`,
        ],
      },
    ],
  },
};

const POLICY_TABS: Array<{
  id: LegalPolicyType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'privacy-policy', label: 'Privacy Policy', icon: ShieldCheck },
  { id: 'refund-policy', label: 'Return & Refund Policy', icon: RefreshCcw },
  { id: 'terms-and-conditions', label: 'Terms & Conditions', icon: Scale },
];

export const LegalPolicyPage: React.FC<LegalPolicyPageProps> = ({
  policy,
  onNavigate,
}) => {
  const doc = POLICY_DOCUMENTS[policy];

  return (
    <article
      className="max-w-5xl mx-auto px-5 lg:px-12 py-12 lg:py-20 flex flex-col gap-10"
      data-testid={`legal-page-${policy}`}
    >
      <Breadcrumbs
        items={[{ label: doc.title }]}
        onNavigate={(path) => onNavigate(path)}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <AppLink
          to="home"
          onNavigate={onNavigate}
          className="inline-flex items-center gap-2 text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors py-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to AtmaSaadhaan Home</span>
        </AppLink>

        <span className="text-xs text-on-surface-variant">{doc.effectiveDate}</span>
      </div>

      {/* Policy Switcher Bar */}
      <nav
        aria-label="Legal policy navigation"
        className="flex flex-wrap gap-2.5"
      >
        {POLICY_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = tab.id === policy;
          return (
            <AppLink
              key={tab.id}
              to={tab.id}
              data-testid={`legal-tab-${tab.id}`}
              onNavigate={onNavigate}
              className={`px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold inline-flex items-center gap-2 border transition-colors ${
                active
                  ? 'bg-primary-container text-on-primary border-primary'
                  : 'bg-surface-container text-on-surface-variant border-outline-variant/20 hover:text-on-surface hover:border-primary/40'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </AppLink>
          );
        })}
      </nav>

      {/* Header */}
      <header className="bg-surface-container rounded-3xl p-6 sm:p-10 border border-outline-variant/25 flex flex-col gap-3">
        <span className="text-[11px] font-bold uppercase tracking-widest text-secondary inline-flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-primary" />
          <span>{doc.kicker}</span>
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-on-surface leading-tight">
          {doc.title}
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-3xl">
          {doc.subtitle}
        </p>
      </header>

      {/* Policy Sections */}
      <div className="flex flex-col gap-6">
        {doc.sections.map((section) => (
          <section
            key={section.heading}
            className="bg-surface-container-low rounded-2xl p-6 sm:p-8 border border-outline-variant/20 flex flex-col gap-3.5"
          >
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-primary">
              {section.heading}
            </h2>
            {section.paragraphs.map((para, i) => (
              <p
                key={i}
                className="text-sm text-on-surface-variant leading-relaxed"
              >
                {para}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="flex flex-col gap-2.5 pt-1">
                {section.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-on-surface-variant leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Contact & Quick Action Card */}
      <footer className="bg-surface-container rounded-2xl p-6 sm:p-8 border border-primary/25 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex flex-col gap-1.5">
          <h3 className="font-serif text-xl font-semibold text-on-surface">
            Questions About Our School Policies?
          </h3>
          <p className="text-xs sm:text-sm text-on-surface-variant">
            Reach AtmaSaadhaan Sanctuary (Kolkata &amp; Global Online) anytime before enrolling.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-on-surface">
            <a
              href={`mailto:${OFFICIAL_LINKS.email}`}
              className="inline-flex items-center gap-1.5 text-secondary hover:text-primary transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{OFFICIAL_LINKS.email}</span>
            </a>
            <span className="inline-flex items-center gap-1.5 tabular-nums text-on-surface-variant">
              <Phone className="w-3.5 h-3.5 text-tertiary" />
              <span>{OFFICIAL_LINKS.phonePrimary}</span>
            </span>
          </div>
        </div>

        <AppLink
          to="contact-us"
          onNavigate={onNavigate}
          className="px-6 py-3 min-h-[44px] rounded-full bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-secondary-container hover:text-on-secondary-container transition-colors shrink-0 inline-flex items-center justify-center"
        >
          Contact AtmaSaadhaan
        </AppLink>
      </footer>
    </article>
  );
};
