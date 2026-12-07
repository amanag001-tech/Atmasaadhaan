import React from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  OFFICIAL_LINKS,
  SACRED_CENTERS,
  SOCIAL_CHANNELS,
} from '../data/atmasaadhaanData';
import { PagePath } from '../types';
import { Breadcrumbs } from './Breadcrumbs';
import { InquiryWeb3Form } from './InquiryWeb3Form';
import { MasterPracticeVisual } from './MasterPracticeVisual';
import { MedicalDisclaimer } from './MedicalDisclaimer';
import {
  ClientGooglePlaceSnapshot,
  SacredLocationMap,
} from './SacredLocationMap';

interface ContactPageProps {
  onEnquiryLogged?: () => void;
  onOpenEmailLogs?: () => void;
  onPlaceDetailsSynced?: (snapshot: ClientGooglePlaceSnapshot) => void;
  onNavigate?: (path: PagePath) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onEnquiryLogged,
  onPlaceDetailsSynced,
  onNavigate,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-12 py-12 lg:py-20 flex flex-col gap-12">
      {onNavigate && (
        <Breadcrumbs
          items={[{ label: 'Contact & Global Inquiry' }]}
          onNavigate={onNavigate}
        />
      )}
      <div className="max-w-2xl flex flex-col gap-2">
        <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
          Connect With AtmaSaadhaan · USA · UK · Europe · Australia · India
        </span>
        <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-on-surface leading-tight">
          Tell Us How We Can Help
        </h1>
        <p className="text-base text-on-surface-variant">
          Whatever brings you here — a calmer mind, better health, a new skill, guidance on a life question, or a programme for your team — we would love to hear from you. Tell us a little about what you need and we will reply personally. Prefer to talk? Message us on WhatsApp or write to {OFFICIAL_LINKS.email}. We are based in Kolkata, India, and guide people of every age and background, live online, around the world.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact & inquiry form */}
        <div className="lg:col-span-7 bg-surface-container rounded-3xl p-6 lg:p-10 border border-outline-variant/20">
          <InquiryWeb3Form
            idPrefix="contact"
            sourceLabel="Contact Page Inquiry"
            onEnquiryLogged={onEnquiryLogged}
          />
        </div>

        {/* Direct Channels & Socials */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="rounded-2xl overflow-hidden border border-primary/25 shadow-xl bg-surface-container">
            <MasterPracticeVisual
              variant="awakened-kundalini"
              className="h-56 w-full"
              caption="Kolkata Sanctuary & Live Worldwide Guidance"
            />
          </div>
          <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-4">
            <h2 className="font-serif text-2xl font-semibold text-on-surface">
              Direct WhatsApp &amp; Email
            </h2>
            <div className="flex flex-col gap-3 text-sm text-on-surface-variant">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span className="tabular-nums">
                  {OFFICIAL_LINKS.phonePrimary} · {OFFICIAL_LINKS.phoneSecondary}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-secondary shrink-0" />
                <a
                  href={`mailto:${OFFICIAL_LINKS.email}`}
                  className="hover:text-primary transition-colors"
                >
                  {OFFICIAL_LINKS.email}
                </a>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <a
                href={OFFICIAL_LINKS.whatsappInternationalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-4 py-3 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{OFFICIAL_LINKS.phonePrimary}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={OFFICIAL_LINKS.whatsappSecondary}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-4 py-3 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-tertiary" />
                <span>{OFFICIAL_LINKS.phoneSecondary}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {SACRED_CENTERS.map((center) => (
            <div
              key={center.name}
              className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-2"
            >
              <div className="flex items-center gap-2 text-primary font-serif text-xl font-semibold">
                <MapPin className="w-4 h-4 shrink-0" />
                <h3>{center.name}</h3>
              </div>
              <p className="text-sm text-on-surface">{center.address}</p>
              <p className="text-xs text-on-surface-variant">{center.focus}</p>
            </div>
          ))}

          {/* Social & Community Links */}
          <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-3">
            <h3 className="font-serif text-xl font-semibold text-on-surface">
              Connect Across Platforms
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {SOCIAL_CHANNELS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-lg bg-surface-container-low hover:bg-surface-container-high border border-outline-variant/15 flex items-center justify-between gap-2 text-xs transition-colors"
                >
                  <span className="font-semibold text-on-surface">{social.name}</span>
                  <ExternalLink className="w-3 h-3 text-secondary shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Google Map Section on Contact Page */}
      <SacredLocationMap
        title="AtmaSaadhaan Kolkata Sanctuary & Global Sangha Map"
        onPlaceDetailsSynced={onPlaceDetailsSynced}
      />

      <MedicalDisclaimer />
    </div>
  );
};
