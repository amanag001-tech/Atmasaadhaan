import React from 'react';
import { ArrowUpRight, Globe, MapPin, Navigation, Star } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/atmasaadhaanData';
import { GooglePlaceReviewRaw } from '../utils/testimonials';

export interface ClientGooglePlaceSnapshot {
  placeId?: string;
  displayName?: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsURI?: string;
  reviews?: GooglePlaceReviewRaw[];
}

interface SacredLocationMapProps {
  compact?: boolean;
  title?: string;
  onPlaceDetailsSynced?: (snapshot: ClientGooglePlaceSnapshot) => void;
}

const ATMA_PLACE_ID = 'ChIJEUKUoSKb-DkRryPlAos-GPw';
const MAPS_EMBED_API_KEY = (
  import.meta.env.VITE_GOOGLE_MAPS_EMBED_API_KEY as string | undefined
)?.trim();

// Maps Embed API place mode uses the verified Place ID and explicitly renders
// the place marker. The key must be a dedicated, website-restricted Embed API
// key; never commit a key to source control.
const GOOGLE_MAPS_EMBED_URL = MAPS_EMBED_API_KEY
  ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(MAPS_EMBED_API_KEY)}&q=place_id%3A${ATMA_PLACE_ID}&zoom=16&language=en&region=IN`
  : `https://maps.google.com/maps?q=place_id%3A${ATMA_PLACE_ID}&z=16&output=embed&iwloc=near`;

export const SacredLocationMap: React.FC<SacredLocationMapProps> = ({
  compact = false,
  title = 'Kolkata Sanctuary & Worldwide Online Guidance',
}) => {
  return (
    <div
      className="bg-surface-container rounded-3xl border border-outline-variant/25 overflow-hidden shadow-xl flex flex-col"
      data-testid="sacred-location-map"
    >
      <div className="p-5 sm:p-6 border-b border-outline-variant/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-[11px] font-bold uppercase tracking-widest text-secondary inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            <span>AtmaSaadhaan Location</span>
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-on-surface">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-on-surface-variant">
            AtmaSaadhaan verified Google Business location · Kolkata, West Bengal, India
          </p>
        </div>
        <a
          href={OFFICIAL_LINKS.googleListing}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-1.5 shrink-0"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>View on Google Maps</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      <div
        className={`relative w-full ${compact ? 'h-[320px] sm:h-[360px]' : 'h-[360px] lg:h-[430px]'} bg-surface-container-low`}
      >
        <iframe
          title="AtmaSaadhaan exact Google Business location"
          src={GOOGLE_MAPS_EMBED_URL}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="w-full h-full border-0"
        />
      </div>

      <div className="px-5 py-3.5 bg-surface-container-low border-t border-outline-variant/15 flex flex-wrap items-center justify-between gap-3 text-xs text-on-surface-variant">
        <div className="flex items-center gap-2">
          <Globe className="w-3.5 h-3.5 text-tertiary shrink-0" />
          <span>In-Person in Kolkata &amp; Live Zoom Worldwide</span>
        </div>
        <a
          href={OFFICIAL_LINKS.googleListing}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-secondary hover:text-primary transition-colors"
        >
          <Star className="w-3.5 h-3.5 fill-secondary text-secondary" />
          <span>Open Verified Google Sanctuary Listing</span>
        </a>
      </div>
    </div>
  );
};
