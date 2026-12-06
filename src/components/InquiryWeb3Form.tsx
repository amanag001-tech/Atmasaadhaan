import React, { useId, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/atmasaadhaanData';
import { NotificationEvent } from '../types';
import { buildMailtoNotificationUrl } from '../utils/emailNotifications';
import {
  validateEmailAddressStrict,
  validateUserEmailWithServer,
} from '../utils/emailValidation';
import { getGmailAuthState } from '../utils/gmailAuth';
import { submitNotificationEvent } from '../utils/notificationClient';
import {
  COUNTRY_TIMEZONE_SUGGESTIONS,
  COURSE_OF_INTEREST_OPTIONS,
  submitToWeb3Forms,
  validateInquiryFormInput,
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_ENDPOINT,
  Web3FormsSubmissionResult,
} from '../utils/web3forms';
import { ValidatedEmailFields } from './ValidatedEmailFields';

interface InquiryWeb3FormProps {
  idPrefix?: string;
  sourceLabel?: string;
  heading?: string;
  subheading?: string;
  onEnquiryLogged?: () => void;
}

export const InquiryWeb3Form: React.FC<InquiryWeb3FormProps> = ({
  idPrefix = 'contact',
  sourceLabel = 'Website Contact & Guidance Inquiry',
  heading,
  subheading,
  onEnquiryLogged,
}) => {
  const reactUid = useId();
  const timezoneDatalistId = `${idPrefix}-timezone-options-${reactUid}`;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [confirmEmail, setConfirmEmail] = useState('');
  const [countryTimeZone, setCountryTimeZone] = useState('');
  const [courseOfInterest, setCourseOfInterest] = useState(
    COURSE_OF_INTEREST_OPTIONS[0]
  );
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<{
    web3: Web3FormsSubmissionResult;
    event: NotificationEvent | null;
    submittedSnapshot: {
      fullName: string;
      email: string;
      countryTimeZone: string;
      courseOfInterest: string;
      message: string;
    };
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const validatedFields = validateInquiryFormInput({
      fullName,
      email,
      countryTimeZone,
      courseOfInterest,
      phone,
      message,
      sourceLabel,
    });

    if (!validatedFields.ok) {
      setError(validatedFields.error);
      return;
    }

    const syncEmailCheck = validateEmailAddressStrict(email, confirmEmail);
    if (!syncEmailCheck.valid) {
      setError(
        syncEmailCheck.error ||
          'Please check your email address — the email entered looks invalid.'
      );
      return;
    }

    setSubmitting(true);

    const serverEmailCheck = await validateUserEmailWithServer(
      email,
      confirmEmail
    );
    if (!serverEmailCheck.valid) {
      setSubmitting(false);
      setError(
        serverEmailCheck.error ||
          'Please check your email address — we could not verify its mail server.'
      );
      return;
    }

    const web3Result = await submitToWeb3Forms(validatedFields.data);

    if (!web3Result.ok) {
      setSubmitting(false);
      setError(
        web3Result.error ||
          'Could not submit your inquiry right now. Please try WhatsApp or email directly.'
      );
      return;
    }

    const notificationResult = await submitNotificationEvent(
      {
        category: 'enquiry',
        fullName: validatedFields.data.fullName,
        email: validatedFields.data.email,
        phone: validatedFields.data.phone,
        countryCity: validatedFields.data.countryTimeZone,
        subjectTopic: validatedFields.data.courseOfInterest,
        itemTitle: validatedFields.data.courseOfInterest,
        notes: `Country / Time Zone: ${validatedFields.data.countryTimeZone}\nCourse of Interest: ${validatedFields.data.courseOfInterest}\n\nMessage:\n${validatedFields.data.message}`,
      },
      getGmailAuthState().accessToken
    ).catch(() => ({ ok: false, event: undefined }));

    setSubmitting(false);

    setConfirmation({
      web3: web3Result,
      event: notificationResult.event || null,
      submittedSnapshot: {
        fullName: validatedFields.data.fullName,
        email: validatedFields.data.email,
        countryTimeZone: validatedFields.data.countryTimeZone,
        courseOfInterest: validatedFields.data.courseOfInterest,
        message: validatedFields.data.message,
      },
    });
    onEnquiryLogged?.();
  };

  if (confirmation) {
    const snap = confirmation.submittedSnapshot;
    const whatsappHref = `${OFFICIAL_LINKS.whatsappPrimary}?text=${encodeURIComponent(
      `Namaste AtmaSaadhaan! My name is ${snap.fullName} (${snap.countryTimeZone}). I just submitted an inquiry (${confirmation.web3.referenceId}) regarding ${snap.courseOfInterest}.`
    )}`;

    return (
      <div
        role="status"
        aria-live="polite"
        data-testid={`${idPrefix}-submitted-card`}
        className="flex flex-col gap-5 py-4"
      >
        <div className="flex items-start gap-3">
          {!confirmation.web3.ok ? (
            <AlertCircle className="w-7 h-7 text-error shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-7 h-7 text-tertiary shrink-0 mt-0.5" />
          )}
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary">
              Inquiry Confirmed · Ref {confirmation.web3.referenceId}
            </span>
            <h3 className="font-serif text-2xl font-semibold text-on-surface">
              Thank You, {snap.fullName} — Inquiry Received
            </h3>
          </div>
        </div>

        <p className="text-sm text-on-surface-variant leading-relaxed">
          {confirmation.web3.confirmationMessage ||
            `Your inquiry for ${snap.courseOfInterest} (${snap.countryTimeZone}) has been received. Chandra Prakash Kediya’s team will respond to ${snap.email} shortly.`}
        </p>

        <div className="rounded-2xl bg-surface-container-low border border-outline-variant/20 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div>
            <span className="text-on-surface-variant block">Full Name</span>
            <span className="font-semibold text-on-surface">
              {snap.fullName}
            </span>
          </div>
          <div>
            <span className="text-on-surface-variant block">
              Country / Time Zone
            </span>
            <span className="font-semibold text-primary">
              {snap.countryTimeZone}
            </span>
          </div>
          <div className="sm:col-span-2">
            <span className="text-on-surface-variant block">
              Course of Interest
            </span>
            <span className="font-semibold text-secondary">
              {snap.courseOfInterest}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 pt-1">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Continue on WhatsApp</span>
          </a>

          {confirmation.event &&
            !confirmation.web3.deliveredViaWeb3Forms &&
            confirmation.event.deliveryStatus !== 'sent_server_email' &&
            confirmation.event.deliveryStatus !== 'sent_gmail_oauth' && (
              <a
                href={buildMailtoNotificationUrl(confirmation.event)}
                className="px-5 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container transition-colors inline-flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Copy via Email App</span>
              </a>
            )}

          <button
            type="button"
            onClick={() => {
              setConfirmation(null);
              setMessage('');
            }}
            className="px-5 py-2.5 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      action={WEB3FORMS_ENDPOINT}
      method="POST"
      onSubmit={handleSubmit}
      className="flex flex-col gap-5"
    >
      {/* Replace YOUR_ACCESS_KEY in src/utils/web3forms.ts or VITE_WEB3FORMS_ACCESS_KEY */}
      <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
      <input type="hidden" name="source" value={sourceLabel} />
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
        style={{ display: 'none' }}
      />

      {(heading || subheading) && (
        <div className="flex flex-col gap-1.5 pb-2 border-b border-outline-variant/20">
          {heading && (
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-on-surface">
              {heading}
            </h3>
          )}
          {subheading && (
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {subheading}
            </p>
          )}
        </div>
      )}

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${idPrefix}-fullname`}
            className="text-xs font-semibold text-on-surface"
          >
            Full Name *
          </label>
          <input
            id={`${idPrefix}-fullname`}
            name="name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
          />
        </div>

        <ValidatedEmailFields
          email={email}
          onEmailChange={(next) => {
            setEmail(next);
            if (error) setError('');
          }}
          confirmEmail={confirmEmail}
          onConfirmEmailChange={(next) => {
            setConfirmEmail(next);
            if (error) setError('');
          }}
          emailId={`${idPrefix}-email`}
          confirmEmailId={`${idPrefix}-confirm-email`}
          placeholder="yourname@gmail.com"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${idPrefix}-country-timezone`}
            className="text-xs font-semibold text-on-surface"
          >
            Country / Time Zone *
          </label>
          <input
            id={`${idPrefix}-country-timezone`}
            name="country_timezone"
            type="text"
            list={timezoneDatalistId}
            required
            value={countryTimeZone}
            onChange={(e) => setCountryTimeZone(e.target.value)}
            placeholder="e.g., Austin, USA (EST) or London (GMT)"
            className="px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
          />
          <datalist id={timezoneDatalistId}>
            {COUNTRY_TIMEZONE_SUGGESTIONS.map((tz) => (
              <option key={tz} value={tz} />
            ))}
          </datalist>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${idPrefix}-course-interest`}
            className="text-xs font-semibold text-on-surface"
          >
            Course of Interest *
          </label>
          <select
            id={`${idPrefix}-course-interest`}
            name="course_of_interest"
            required
            value={courseOfInterest}
            onChange={(e) => setCourseOfInterest(e.target.value)}
            className="px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
          >
            {COURSE_OF_INTEREST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={`${idPrefix}-phone`}
          className="text-xs font-semibold text-on-surface"
        >
          WhatsApp / Phone with Country Code (Optional)
        </label>
        <input
          id={`${idPrefix}-phone`}
          name="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="e.g., +1 512 555 0199 or +44 7700 900123"
          className="px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={`${idPrefix}-message`}
          className="text-xs font-semibold text-on-surface"
        >
          Message *
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your goals, preferred class time zone, experience level, or questions..."
          className="px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary resize-y"
        />
      </div>

      {error && (
        <p
          role="alert"
          data-testid={`${idPrefix}-form-error`}
          className="text-xs font-semibold text-error bg-error/10 border border-error/25 rounded-xl px-4 py-2.5"
        >
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="px-7 py-3.5 rounded-full bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-secondary-container hover:text-on-secondary-container disabled:opacity-60 transition-colors inline-flex items-center gap-2 whitespace-nowrap"
        >
          <Send className="w-3.5 h-3.5" />
          <span>{submitting ? 'Sending Inquiry...' : 'Send Inquiry'}</span>
        </button>
        <span className="text-xs text-on-surface-variant">
          Direct reply within 12–24 hours · EST · GMT · CET · AEST · IST
        </span>
      </div>
    </form>
  );
};
