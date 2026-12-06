import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface MedicalDisclaimerProps {
  className?: string;
}

export const MedicalDisclaimer: React.FC<MedicalDisclaimerProps> = ({
  className = '',
}) => (
  <aside
    aria-label="Holistic Practice & Medical Disclaimer"
    className={`rounded-2xl bg-surface-container-low border border-outline-variant/25 p-5 flex items-start gap-3 text-xs sm:text-sm text-on-surface-variant leading-relaxed ${className}`}
  >
    <ShieldCheck className="w-5 h-5 text-tertiary shrink-0 mt-0.5" aria-hidden="true" />
    <p>
      <strong className="text-on-surface font-semibold">
        Holistic &amp; Medical Disclaimer:
      </strong>{' '}
      All yoga teacher trainings, Pranayama classes, mantra immersions, Spiritual Energy Healing sessions, and Lal-Kitab &amp; Vedic astrology consultations offered at AtmaSaadhaan are spiritual, educational, and complementary wellness practices. They do not diagnose, treat, or replace licensed medical care or psychotherapy. Please consult your healthcare provider before starting physical or breathwork training if you are pregnant, recovering from surgery, or managing a medical condition.
    </p>
  </aside>
);
