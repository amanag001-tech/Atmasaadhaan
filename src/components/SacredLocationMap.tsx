import React, { useCallback, useEffect, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ArrowUpRight, Globe, Loader2, MapPin, Navigation, Star } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/atmasaadhaanData';
import {
  DEFAULT_ATMA_PLACE_ID,
  GooglePlaceReviewRaw,
} from '../utils/testimonials';

export interface ClientGooglePlaceSnapshot {
  placeId?: string;
  displayName?: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsURI?: string;
  reviews?: GooglePlaceReviewRaw[];
}

interface ResolvedPlaceInfo {
  id: string;
  displayName: string;
  formattedAddress?: string;
  location: { lat: number; lng: number };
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

const KOLKATA_DEFAULT_CENTER = { lat: 22.5726, lng: 88.3639 };
// Use the verified Google Place ID so the keyless fallback points to the
// actual AtmaSaadhaan listing rather than a broad Kolkata text search.
const INTERACTIVE_EMBED_URL =
  'https://maps.google.com/maps?q=place_id%3AChIJEUKUoSKb-DkRryPlAos-GPw&z=15&output=embed&iwloc=near';

const sanitizeMapsApiKey = (raw?: string | null): string => {
  const trimmed = (raw || '').trim();
  if (
    !trimmed ||
    trimmed.startsWith('MY_') ||
    trimmed === 'undefined' ||
    trimmed === 'null'
  ) {
    return '';
  }
  return trimmed;
};

const ENV_MAPS_KEY = sanitizeMapsApiKey(
  import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined
);

function normalizeJsSdkReviews(rawReviews: unknown): GooglePlaceReviewRaw[] {
  if (!Array.isArray(rawReviews)) return [];
  const normalized: GooglePlaceReviewRaw[] = [];
  for (let i = 0; i < rawReviews.length; i += 1) {
    const rev = rawReviews[i] as {
      rating?: number | null;
      text?: string | { text?: string } | null;
      relativePublishTimeDescription?: string | null;
      publishTime?: Date | string | null;
      authorAttribution?: {
        displayName?: string | null;
        uri?: string | null;
        photoURI?: string | null;
        photoUri?: string | null;
      } | null;
      googleMapsURI?: string | null;
      googleMapsUri?: string | null;
    };
    if (!rev || typeof rev !== 'object') continue;
    const textStr =
      typeof rev.text === 'string'
        ? rev.text
        : rev.text && typeof rev.text === 'object'
        ? String(rev.text.text || '')
        : '';
    const publishIso =
      rev.publishTime instanceof Date
        ? rev.publishTime.toISOString()
        : typeof rev.publishTime === 'string'
        ? rev.publishTime
        : undefined;
    normalized.push({
      name: `js-sdk-${i}-${(rev.authorAttribution?.displayName || 'reviewer')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')}`,
      rating: typeof rev.rating === 'number' ? rev.rating : 5,
      relativePublishTimeDescription:
        rev.relativePublishTimeDescription || undefined,
      publishTime: publishIso,
      text: textStr ? { text: textStr } : undefined,
      authorAttribution: rev.authorAttribution
        ? {
            displayName: rev.authorAttribution.displayName || undefined,
            uri: rev.authorAttribution.uri || undefined,
            photoUri:
              rev.authorAttribution.photoURI ||
              rev.authorAttribution.photoUri ||
              undefined,
          }
        : undefined,
      googleMapsUri: rev.googleMapsURI || rev.googleMapsUri || undefined,
    });
  }
  return normalized;
}

const MapPlaceController: React.FC<{
  onPlaceResolved: (place: ResolvedPlaceInfo) => void;
  onStatusError: (msg: string, isFatalLoadError?: boolean) => void;
}> = ({ onPlaceResolved, onStatusError }) => {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [placeInfo, setPlaceInfo] = useState<ResolvedPlaceInfo | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);

  useEffect(() => {
    if (
      loadingStatus === APILoadingStatus.AUTH_FAILURE ||
      loadingStatus === APILoadingStatus.FAILED
    ) {
      onStatusError(
        'Showing interactive Google Maps view for this domain.',
        true
      );
    }
  }, [loadingStatus, onStatusError]);

  useEffect(() => {
    if (!placesLib || !map) return;

    let cancelled = false;

    const resolveSanctuary = async () => {
      try {
        let candidate: InstanceType<typeof placesLib.Place> | undefined;

        try {
          const directPlace = new placesLib.Place({
            id: DEFAULT_ATMA_PLACE_ID,
            requestedLanguage: 'en',
          });
          const directResp = await directPlace.fetchFields({
            fields: [
              'id',
              'displayName',
              'location',
              'formattedAddress',
              'rating',
              'userRatingCount',
              'googleMapsURI',
              'reviews',
            ],
          });
          candidate = directResp.place;
        } catch {
          // Fall back to Places Text Search below if direct Place ID fetch is blocked
        }

        if (!candidate || !candidate.location) {
          const primaryResp = await placesLib.Place.searchByText({
            textQuery: 'AtmaSaadhaan Kolkata West Bengal India',
            fields: [
              'id',
              'displayName',
              'location',
              'formattedAddress',
              'rating',
              'userRatingCount',
              'googleMapsURI',
              'reviews',
            ],
            maxResultCount: 3,
            language: 'en',
            region: 'IN',
          });
          candidate = primaryResp.places?.[0];
        }

        if (!candidate || !candidate.location) {
          const fallbackResp = await placesLib.Place.searchByText({
            textQuery: 'Kolkata, West Bengal, India',
            fields: [
              'id',
              'displayName',
              'location',
              'formattedAddress',
              'googleMapsURI',
            ],
            maxResultCount: 1,
            language: 'en',
            region: 'IN',
          });
          candidate = fallbackResp.places?.[0];
        }

        if (cancelled || !candidate?.location) return;

        const loc = candidate.location;
        const normalizedReviews = normalizeJsSdkReviews(candidate.reviews);
        const resolved: ResolvedPlaceInfo = {
          id: candidate.id || DEFAULT_ATMA_PLACE_ID,
          displayName: candidate.displayName || 'AtmaSaadhaan — Kolkata',
          formattedAddress: candidate.formattedAddress || undefined,
          location: { lat: loc.lat(), lng: loc.lng() },
          rating: typeof candidate.rating === 'number' ? candidate.rating : undefined,
          userRatingCount:
            typeof candidate.userRatingCount === 'number'
              ? candidate.userRatingCount
              : undefined,
          googleMapsURI: candidate.googleMapsURI || OFFICIAL_LINKS.googleListing,
          reviews: normalizedReviews.length > 0 ? normalizedReviews : undefined,
        };

        setPlaceInfo(resolved);
        onPlaceResolved(resolved);
        map.panTo(resolved.location);
        map.setZoom(13);
      } catch (err) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('429') ||
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        // Keep base interactive map + default pin visible; do not hide working map
        onStatusError('Places enrichment unavailable; showing Kolkata sanctuary map.', false);
      }
    };

    resolveSanctuary();

    return () => {
      cancelled = true;
    };
  }, [placesLib, map, onPlaceResolved, onStatusError]);

  const activeMarkerPosition = placeInfo?.location || KOLKATA_DEFAULT_CENTER;
  const activeMarkerTitle = placeInfo?.displayName || 'AtmaSaadhaan — Kolkata';

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={activeMarkerPosition}
        title={activeMarkerTitle}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#ffb77c"
          borderColor="#723a00"
          glyphColor="#462200"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={270}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-slate-900 flex flex-col gap-1.5">
            <div className="font-semibold text-sm leading-tight">
              {activeMarkerTitle}
            </div>
            <p className="text-xs text-slate-600 leading-snug">
              {placeInfo?.formattedAddress || 'Kolkata, West Bengal, India'}
            </p>
            {typeof placeInfo?.rating === 'number' && (
              <div className="flex items-center gap-1 text-xs font-medium text-amber-700">
                <span>★ {placeInfo.rating.toFixed(1)}</span>
                {typeof placeInfo.userRatingCount === 'number' && (
                  <span className="text-slate-500">
                    ({placeInfo.userRatingCount} Google reviews)
                  </span>
                )}
              </div>
            )}
            <a
              href={placeInfo?.googleMapsURI || OFFICIAL_LINKS.googleListing}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-amber-700 hover:underline mt-0.5 inline-block"
            >
              Open Verified Google Listing →
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export const SacredLocationMap: React.FC<SacredLocationMapProps> = ({
  compact = false,
  title = 'Kolkata Sanctuary & Worldwide Online Guidance',
  onPlaceDetailsSynced,
}) => {
  const [apiKey, setApiKey] = useState<string>(ENV_MAPS_KEY);
  const [keyLoading, setKeyLoading] = useState<boolean>(!ENV_MAPS_KEY);
  const [runtimeChecked, setRuntimeChecked] = useState<boolean>(false);
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlaceInfo | null>(null);
  const [mapUnavailable, setMapUnavailable] = useState<boolean>(false);

  const fetchRuntimeConfigKey = useCallback(async (): Promise<string> => {
    try {
      const res = await fetch('/api/maps/config', { cache: 'no-store' });
      if (!res.ok) return '';
      const data = await res.json();
      return sanitizeMapsApiKey(data && typeof data.apiKey === 'string' ? data.apiKey : '');
    } catch {
      return '';
    }
  }, []);

  useEffect(() => {
    if (ENV_MAPS_KEY) return;
    let active = true;

    fetchRuntimeConfigKey()
      .then((runtimeKey) => {
        if (!active) return;
        setRuntimeChecked(true);
        if (runtimeKey) {
          setApiKey(runtimeKey);
        }
      })
      .finally(() => {
        if (active) setKeyLoading(false);
      });

    return () => {
      active = false;
    };
  }, [fetchRuntimeConfigKey]);

  useEffect(() => {
    const onDomainAuthError = () => {
      setMapUnavailable(true);
    };
    window.addEventListener('gmp-domain-auth-error', onDomainAuthError);
    return () =>
      window.removeEventListener('gmp-domain-auth-error', onDomainAuthError);
  }, []);

  const handlePlaceResolved = useCallback(
    (place: ResolvedPlaceInfo) => {
      setResolvedPlace(place);
      setMapUnavailable(false);
      if (
        onPlaceDetailsSynced &&
        (typeof place.rating === 'number' ||
          typeof place.userRatingCount === 'number' ||
          (Array.isArray(place.reviews) && place.reviews.length > 0))
      ) {
        onPlaceDetailsSynced({
          placeId: place.id,
          displayName: place.displayName,
          rating: place.rating,
          userRatingCount: place.userRatingCount,
          googleMapsURI: place.googleMapsURI,
          reviews: place.reviews,
        });
      }
    },
    [onPlaceDetailsSynced]
  );

  const handleStatusError = useCallback(
    async (_msg: string, isFatalLoadError = false) => {
      if (isFatalLoadError && !runtimeChecked) {
        setRuntimeChecked(true);
        const runtimeKey = await fetchRuntimeConfigKey();
        if (runtimeKey && runtimeKey !== apiKey) {
          setApiKey(runtimeKey);
          setMapUnavailable(false);
          return;
        }
      }
      if (isFatalLoadError) {
        setMapUnavailable(true);
      }
    },
    [apiKey, fetchRuntimeConfigKey, runtimeChecked]
  );

  const useInteractiveEmbedFallback = !keyLoading && (!apiKey || mapUnavailable);

  return (
    <div
      className="bg-surface-container rounded-3xl border border-outline-variant/25 overflow-hidden shadow-xl flex flex-col"
      data-testid="sacred-location-map"
    >
      <div className="p-5 sm:p-6 border-b border-outline-variant/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-[11px] font-bold uppercase tracking-widest text-secondary inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            <span>Interactive Sanctuary Map</span>
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-on-surface">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-on-surface-variant">
            {resolvedPlace?.formattedAddress ||
              'AtmaSaadhaan — Kolkata, West Bengal, India · Live Online Worldwide'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={OFFICIAL_LINKS.googleListing}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-1.5"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>View on Google Maps</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Explicit non-zero height wrapper per CF2 */}
      <div
        className={`relative w-full ${
          compact ? 'h-[320px] sm:h-[360px]' : 'h-[360px] lg:h-[430px]'
        } bg-surface-container-low`}
      >
        {keyLoading ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-on-surface-variant text-sm">
            <Loader2 className="w-5 h-5 animate-spin text-primary" />
            <span>Loading Google Maps...</span>
          </div>
        ) : useInteractiveEmbedFallback ? (
          <iframe
            title="AtmaSaadhaan — Kolkata Interactive Google Map"
            src={INTERACTIVE_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="w-full h-full border-0"
          />
        ) : (
          <APIProvider
            key={apiKey}
            apiKey={apiKey}
            language="en"
            region="IN"
            libraries={['places', 'marker']}
          >
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={KOLKATA_DEFAULT_CENTER}
              defaultZoom={12}
              gestureHandling="greedy"
              streetViewControl={false}
              mapTypeControl={false}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{ width: '100%', height: '100%' }}
            >
              <MapPlaceController
                onPlaceResolved={handlePlaceResolved}
                onStatusError={handleStatusError}
              />
            </GoogleMap>
          </APIProvider>
        )}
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
          <span>
            {resolvedPlace?.rating
              ? `${resolvedPlace.rating.toFixed(1)} on Google`
              : 'Open Verified Google Sanctuary Listing'}
          </span>
        </a>
      </div>
    </div>
  );
};
