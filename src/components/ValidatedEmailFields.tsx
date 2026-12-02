import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import {
  EmailValidationResult,
  KNOWN_VALID_EMAIL_DOMAINS,
  normalizeEmailInput,
  validateEmailAddressStrict,
  validateUserEmailWithServer,
} from '../utils/emailValidation';

interface ValidatedEmailFieldsProps {
  email: string;
  onEmailChange: (next: string) => void;
  confirmEmail?: string;
  onConfirmEmailChange?: (next: string) => void;
  emailId?: string;
  confirmEmailId?: string;
  emailLabel?: string;
  confirmEmailLabel?: string;
  placeholder?: string;
  inputClassName?: string;
  layout?: 'grid' | 'stack';
  forceShowErrors?: boolean;
  onValidationChange?: (result: EmailValidationResult) => void;
}

export const ValidatedEmailFields: React.FC<ValidatedEmailFieldsProps> = ({
  email,
  onEmailChange,
  confirmEmail,
  onConfirmEmailChange,
  emailId = 'validated-email',
  confirmEmailId = 'validated-confirm-email',
  emailLabel = 'Email Address *',
  confirmEmailLabel = 'Confirm Email Address *',
  placeholder = 'yourname@gmail.com',
  inputClassName = 'px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary',
  layout = 'grid',
  forceShowErrors = false,
  onValidationChange,
}) => {
  const [touched, setTouched] = useState(false);
  const [confirmTouched, setConfirmTouched] = useState(false);
  const [checkingMx, setCheckingMx] = useState(false);
  const [status, setStatus] = useState<EmailValidationResult>({ valid: true });

  const hasConfirm =
    typeof confirmEmail === 'string' && typeof onConfirmEmailChange === 'function';

  const runLiveValidation = async (
    candidateEmail: string,
    candidateConfirm?: string,
    forceShow = false
  ) => {
    const clean = normalizeEmailInput(candidateEmail);
    if (!clean) {
      const res: EmailValidationResult = forceShow
        ? validateEmailAddressStrict(candidateEmail)
        : { valid: true };
      setStatus(res);
      onValidationChange?.(res);
      return;
    }

    const syncRes = validateEmailAddressStrict(
      candidateEmail,
      hasConfirm && confirmTouched ? candidateConfirm : undefined
    );
    if (!syncRes.valid) {
      setStatus(syncRes);
      onValidationChange?.(syncRes);
      return;
    }

    const domain = clean.split('@')[1] || '';
    if (KNOWN_VALID_EMAIL_DOMAINS.has(domain)) {
      const okRes: EmailValidationResult = { valid: true };
      setStatus(okRes);
      onValidationChange?.(okRes);
      return;
    }

    setCheckingMx(true);
    const serverRes = await validateUserEmailWithServer(
      candidateEmail,
      hasConfirm && confirmTouched ? candidateConfirm : undefined
    );
    setCheckingMx(false);
    setStatus(serverRes);
    onValidationChange?.(serverRes);
  };

  useEffect(() => {
    if (forceShowErrors) {
      setTouched(true);
      setConfirmTouched(true);
      void runLiveValidation(email, confirmEmail, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [forceShowErrors]);

  useEffect(() => {
    if (!touched && !confirmTouched && !forceShowErrors) return;
    const timer = setTimeout(() => {
      void runLiveValidation(email, confirmEmail, touched || forceShowErrors);
    }, 250);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [email, confirmEmail, touched, confirmTouched, forceShowErrors]);

  const cleanEmail = normalizeEmailInput(email);
  const cleanConfirm = normalizeEmailInput(confirmEmail || '');
  const immediateSyncCheck =
    touched || forceShowErrors ? validateEmailAddressStrict(email) : null;
  const effectiveStatus =
    immediateSyncCheck && !immediateSyncCheck.valid ? immediateSyncCheck : status;

  const confirmMismatch =
    hasConfirm &&
    (confirmTouched || forceShowErrors) &&
    cleanEmail.length > 0 &&
    cleanConfirm !== cleanEmail;

  const showEmailError =
    (touched || forceShowErrors || Boolean(effectiveStatus.suggestion)) &&
    !effectiveStatus.valid &&
    effectiveStatus.reason !== 'mismatch';

  const showEmailVerified =
    (touched || forceShowErrors) &&
    !checkingMx &&
    effectiveStatus.valid &&
    cleanEmail.length > 3 &&
    validateEmailAddressStrict(email).valid;

  const wrapperClass =
    layout === 'grid'
      ? hasConfirm
        ? 'grid grid-cols-1 sm:grid-cols-2 gap-4'
        : 'flex flex-col gap-1.5'
      : 'flex flex-col gap-3';

  return (
    <div className={wrapperClass}>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor={emailId}
            className="text-xs font-semibold text-on-surface"
          >
            {emailLabel}
          </label>
          {checkingMx && (
            <span className="inline-flex items-center gap-1 text-[10px] text-on-surface-variant">
              <Loader2 className="w-3 h-3 animate-spin" />
              <span>Checking domain...</span>
            </span>
          )}
          {showEmailVerified && (
            <span
              data-testid={`${emailId}-verified`}
              className="inline-flex items-center gap-1 text-[10px] font-semibold text-tertiary"
            >
              <CheckCircle2 className="w-3 h-3" />
              <span>Valid email</span>
            </span>
          )}
        </div>
        <input
          id={emailId}
          type="email"
          required
          aria-invalid={showEmailError ? 'true' : 'false'}
          value={email}
          onChange={(e) => {
            onEmailChange(e.target.value);
            if (!touched && e.target.value.includes('@')) {
              setTouched(true);
            }
          }}
          onBlur={() => {
            setTouched(true);
            void runLiveValidation(email, confirmEmail, true);
          }}
          placeholder={placeholder}
          className={`${inputClassName} ${
            showEmailError ? 'border-error/70 focus:border-error' : ''
          }`}
        />
        {showEmailError && effectiveStatus.error && (
          <div
            role="alert"
            data-testid={`${emailId}-error`}
            className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-error"
          >
            <span className="inline-flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{effectiveStatus.error}</span>
            </span>
            {effectiveStatus.suggestion && (
              <button
                type="button"
                data-testid={`${emailId}-apply-suggestion`}
                onClick={() => {
                  const fixed = effectiveStatus.suggestion!;
                  onEmailChange(fixed);
                  if (hasConfirm && onConfirmEmailChange) {
                    onConfirmEmailChange(fixed);
                  }
                  setTouched(true);
                  const okRes: EmailValidationResult = { valid: true };
                  setStatus(okRes);
                  onValidationChange?.(okRes);
                }}
                className="px-2 py-0.5 rounded bg-primary-container text-on-primary text-[10px] font-bold hover:opacity-90"
              >
                Use {effectiveStatus.suggestion}
              </button>
            )}
          </div>
        )}
      </div>

      {hasConfirm && onConfirmEmailChange && (
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor={confirmEmailId}
              className="text-xs font-semibold text-on-surface"
            >
              {confirmEmailLabel}
            </label>
            {confirmTouched &&
              cleanConfirm &&
              !confirmMismatch &&
              effectiveStatus.valid &&
              validateEmailAddressStrict(email).valid && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-tertiary">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Matched</span>
                </span>
              )}
          </div>
          <input
            id={confirmEmailId}
            type="email"
            required
            aria-invalid={confirmMismatch ? 'true' : 'false'}
            value={confirmEmail}
            onChange={(e) => {
              onConfirmEmailChange(e.target.value);
              if (confirmTouched) setConfirmTouched(true);
            }}
            onBlur={() => setConfirmTouched(true)}
            placeholder="Re-enter your email to confirm"
            className={`${inputClassName} ${
              confirmMismatch ? 'border-error/70 focus:border-error' : ''
            }`}
          />
          {confirmMismatch && (
            <p
              role="alert"
              data-testid={`${confirmEmailId}-error`}
              className="text-[11px] font-semibold text-error flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>
                Please check your email address — both email fields do not match.
              </span>
            </p>
          )}
        </div>
      )}
    </div>
  );
};
