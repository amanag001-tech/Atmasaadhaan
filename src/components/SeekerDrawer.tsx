import React from 'react';
import {
  Calendar,
  CheckCircle2,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { PagePath, SeekerRegistration } from '../types';
import { formatCurrencyAmount } from '../utils/currencies';

export type DrawerTab = 'records';

interface SeekerDrawerProps {
  open: boolean;
  onClose: () => void;
  registrations: SeekerRegistration[];
  blessingActive: boolean;
  onClearRegistrations: () => void;
  onNavigate: (path: PagePath) => void;
  refreshTick?: number;
  initialTab?: DrawerTab;
}

export const SeekerDrawer: React.FC<SeekerDrawerProps> = ({
  open,
  onClose,
  registrations,
  blessingActive,
  onClearRegistrations,
  onNavigate,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-md bg-surface-container-low border-l border-outline-variant/25 h-full flex flex-col shadow-2xl z-10">
        <div className="px-6 py-5 border-b border-outline-variant/20 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl font-semibold text-primary">
              My Seeker Registrations
            </h2>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Saved Course, Session &amp; Program Bookings ({registrations.length})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Seeker Sanctuary"
            className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-on-surface"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
          {/* Active Blessing Status */}
          {blessingActive && (
            <div className="rounded-xl bg-surface-container p-4 border border-primary/25 flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">
                    BLISS90 &amp; SHANTI10
                  </span>
                  <span className="text-xs font-semibold text-tertiary">
                    20% TTC · 10% 1-on-1 Active
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant mt-1">
                  Active seeker blessings: <span className="font-mono text-secondary">BLISS90</span> for 20% off TTC Courses and <span className="font-mono text-secondary">SHANTI10</span> for 10% off 1-on-1 Sessions (no discount on donations or group programs).
                </p>
              </div>
            </div>
          )}

          {/* Saved Registrations */}
          {registrations.length === 0 ? (
            <div className="rounded-2xl bg-surface-container p-8 text-center flex flex-col items-center gap-3 border border-outline-variant/15">
              <Calendar className="w-8 h-8 text-primary/70" />
              <h3 className="font-serif text-lg text-on-surface">
                No Active Registrations Yet
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Join Sunday Community Meditation (6:30 PM IST · Energy Exchange Required), enroll in a TTC course, or book a 1-on-1 personal session by appointment.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('program-registration');
                  }}
                  className="px-4 py-2 rounded-lg bg-tertiary text-on-tertiary text-xs font-semibold hover:bg-tertiary-fixed transition-colors"
                >
                  Join Sunday Meditation (6:30 PM IST)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('course-registration');
                  }}
                  className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container transition-colors"
                >
                  Register Course
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  Confirmed Records ({registrations.length})
                </span>
                <button
                  type="button"
                  onClick={onClearRegistrations}
                  className="inline-flex items-center gap-1 text-xs text-on-surface-variant hover:text-error transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear History</span>
                </button>
              </div>

              {registrations.map((reg) => (
                <div
                  key={reg.id}
                  className="rounded-xl bg-surface-container p-4 border border-outline-variant/20 flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0" />
                      <span className="text-sm font-semibold text-on-surface">
                        {reg.itemTitle}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-secondary shrink-0">
                      {reg.referenceCode}
                    </span>
                  </div>
                  <div className="text-xs text-on-surface-variant flex flex-wrap items-center gap-2">
                    <span>{reg.fullName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{reg.preferredMode}</span>
                    {reg.preferredSlot && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{reg.preferredSlot}</span>
                      </>
                    )}
                  </div>
                  {reg.uploadedDocuments && reg.uploadedDocuments.length > 0 && (
                    <div
                      data-testid={`drawer-docs-${reg.id}`}
                      className="flex flex-wrap gap-1.5 pt-1"
                    >
                      {reg.uploadedDocuments.map((doc) => (
                        <a
                          key={doc.id}
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-surface-container-high border border-outline-variant/25 text-[11px] text-primary hover:border-primary/45 transition-colors max-w-full"
                        >
                          {doc.mimeType.startsWith('image/') && (
                            <img
                              src={doc.url}
                              alt={`Uploaded seeker document preview: ${doc.originalName}`}
                              className="w-4 h-4 rounded object-cover shrink-0"
                            />
                          )}
                          <span className="truncate max-w-[160px]">
                            {doc.originalName}
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                  <div className="pt-2 border-t border-outline-variant/15 flex items-center justify-between text-xs">
                    <span className="text-on-surface-variant">{reg.createdAt}</span>
                    <span className="font-semibold text-primary tabular-nums">
                      {reg.amountPaid === 0
                        ? 'Energy Exchange'
                        : `${formatCurrencyAmount(reg.amountPaid, reg.currency)}${
                            reg.discountApplied
                              ? ` (${reg.discountCode || (reg.kind === 'session' ? 'SHANTI10' : 'BLISS90')})`
                              : ''
                          }`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
