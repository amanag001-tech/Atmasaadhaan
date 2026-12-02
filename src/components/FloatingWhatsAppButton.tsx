import React from 'react';
import { OFFICIAL_LINKS } from '../data/atmasaadhaanData';

// =============================================================================
// EASY URL SWAP — INTERNATIONAL WHATSAPP CHAT LINK
// Replace `INTERNATIONAL_WHATSAPP_URL` below (or `whatsappInternationalUrl` in
// `src/data/atmasaadhaanData.ts`) with your preferred https://wa.me/<number> URL.
// =============================================================================
export const INTERNATIONAL_WHATSAPP_URL =
  OFFICIAL_LINKS.whatsappInternationalUrl;

export const FloatingWhatsAppButton: React.FC = () => {
  return (
    <div className="fixed bottom-5 right-5 z-40">
      <a
        href={INTERNATIONAL_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="floating-whatsapp-button"
        aria-label="Chat on WhatsApp with AtmaSaadhaan (International Inquiries)"
        className="min-h-[44px] px-4 py-2.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white border border-white/20 shadow-2xl transition-colors inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 fill-current shrink-0"
          aria-hidden="true"
        >
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969C22 6.453 17.547 2 12.031 2Zm5.813 14.125c-.25.703-1.422 1.344-1.969 1.422-.5.078-1.156.109-1.859-.109-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.391-5.156-4.594-.141-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.047-2.516.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.328.031.531-.094.203-.156.328-.313.5-.156.172-.313.391-.453.516-.156.156-.313.328-.141.641.188.297.813 1.344 1.75 2.172 1.203 1.078 2.219 1.406 2.531 1.563.313.156.484.125.672-.078.188-.219.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1s.516.234.594.359c.078.141.078.797-.172 1.5Z" />
        </svg>
        <span>WhatsApp Chat</span>
      </a>
    </div>
  );
};
