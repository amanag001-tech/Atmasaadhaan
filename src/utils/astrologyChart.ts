import { searchLocalBirthPlaces } from './birthPlaceSearch';

export interface BirthCityPreset {
  name: string;
  country: string;
  lat: number;
  lon: number;
  utcOffsetHours: number;
  tzLabel: string;
}

export const BIRTH_CITY_PRESETS: BirthCityPreset[] = [
  { name: 'Kolkata, India', country: 'India', lat: 22.5726, lon: 88.3639, utcOffsetHours: 5.5, tzLabel: 'IST (UTC+05:30)' },
  { name: 'New Delhi, India', country: 'India', lat: 28.6139, lon: 77.209, utcOffsetHours: 5.5, tzLabel: 'IST (UTC+05:30)' },
  { name: 'Mumbai, India', country: 'India', lat: 19.076, lon: 72.8777, utcOffsetHours: 5.5, tzLabel: 'IST (UTC+05:30)' },
  { name: 'Bengaluru, India', country: 'India', lat: 12.9716, lon: 77.5946, utcOffsetHours: 5.5, tzLabel: 'IST (UTC+05:30)' },
  { name: 'Chennai, India', country: 'India', lat: 13.0827, lon: 80.2707, utcOffsetHours: 5.5, tzLabel: 'IST (UTC+05:30)' },
  { name: 'Hyderabad, India', country: 'India', lat: 17.385, lon: 78.4867, utcOffsetHours: 5.5, tzLabel: 'IST (UTC+05:30)' },
  { name: 'Pune, India', country: 'India', lat: 18.5204, lon: 73.8567, utcOffsetHours: 5.5, tzLabel: 'IST (UTC+05:30)' },
  { name: 'Ahmedabad, India', country: 'India', lat: 23.0225, lon: 72.5714, utcOffsetHours: 5.5, tzLabel: 'IST (UTC+05:30)' },
  { name: 'Jaipur, India', country: 'India', lat: 26.9124, lon: 75.7873, utcOffsetHours: 5.5, tzLabel: 'IST (UTC+05:30)' },
  { name: 'Varanasi, India', country: 'India', lat: 25.3176, lon: 82.9739, utcOffsetHours: 5.5, tzLabel: 'IST (UTC+05:30)' },
  { name: 'Rishikesh, India', country: 'India', lat: 30.0869, lon: 78.2676, utcOffsetHours: 5.5, tzLabel: 'IST (UTC+05:30)' },
  { name: 'Lucknow, India', country: 'India', lat: 26.8467, lon: 80.9462, utcOffsetHours: 5.5, tzLabel: 'IST (UTC+05:30)' },
  { name: 'Surat, India', country: 'India', lat: 21.1702, lon: 72.8311, utcOffsetHours: 5.5, tzLabel: 'IST (UTC+05:30)' },
  { name: 'Patna, India', country: 'India', lat: 25.5941, lon: 85.1376, utcOffsetHours: 5.5, tzLabel: 'IST (UTC+05:30)' },
  { name: 'Guwahati, India', country: 'India', lat: 26.1445, lon: 91.7362, utcOffsetHours: 5.5, tzLabel: 'IST (UTC+05:30)' },
  { name: 'Chandigarh, India', country: 'India', lat: 30.7333, lon: 76.7794, utcOffsetHours: 5.5, tzLabel: 'IST (UTC+05:30)' },
  { name: 'Kathmandu, Nepal', country: 'Nepal', lat: 27.7172, lon: 85.324, utcOffsetHours: 5.75, tzLabel: 'NPT (UTC+05:45)' },
  { name: 'Dubai, UAE', country: 'UAE', lat: 25.2048, lon: 55.2708, utcOffsetHours: 4, tzLabel: 'GST (UTC+04:00)' },
  { name: 'Singapore', country: 'Singapore', lat: 1.3521, lon: 103.8198, utcOffsetHours: 8, tzLabel: 'SGT (UTC+08:00)' },
  { name: 'London, UK', country: 'UK', lat: 51.5072, lon: -0.1276, utcOffsetHours: 0, tzLabel: 'GMT (UTC+00:00)' },
  { name: 'New York, USA', country: 'USA', lat: 40.7128, lon: -74.006, utcOffsetHours: -5, tzLabel: 'EST (UTC-05:00)' },
  { name: 'Los Angeles, USA', country: 'USA', lat: 34.0522, lon: -118.2437, utcOffsetHours: -8, tzLabel: 'PST (UTC-08:00)' },
  { name: 'Toronto, Canada', country: 'Canada', lat: 43.6532, lon: -79.3832, utcOffsetHours: -5, tzLabel: 'EST (UTC-05:00)' },
  { name: 'Sydney, Australia', country: 'Australia', lat: -33.8688, lon: 151.2093, utcOffsetHours: 10, tzLabel: 'AEST (UTC+10:00)' },
  { name: 'Berlin, Germany', country: 'Germany', lat: 52.52, lon: 13.405, utcOffsetHours: 1, tzLabel: 'CET (UTC+01:00)' },
  { name: 'Tokyo, Japan', country: 'Japan', lat: 35.6762, lon: 139.6503, utcOffsetHours: 9, tzLabel: 'JST (UTC+09:00)' },
];

export const UTC_OFFSET_OPTIONS: { label: string; value: number }[] = [
  { label: 'UTC-11:00 · Samoa / Niue', value: -11 },
  { label: 'UTC-10:00 · Hawaii (HST)', value: -10 },
  { label: 'UTC-09:00 · Alaska (AKST)', value: -9 },
  { label: 'UTC-08:00 · US West / Vancouver (PST)', value: -8 },
  { label: 'UTC-07:00 · US Mountain / Denver (MST)', value: -7 },
  { label: 'UTC-06:00 · US Central / Mexico (CST)', value: -6 },
  { label: 'UTC-05:00 · US East / Toronto (EST)', value: -5 },
  { label: 'UTC-04:00 · US Daylight / Atlantic (EDT/AST)', value: -4 },
  { label: 'UTC-03:00 · Brazil / Argentina', value: -3 },
  { label: 'UTC+00:00 · London / GMT / UTC', value: 0 },
  { label: 'UTC+01:00 · UK Summer / Europe (BST/CET)', value: 1 },
  { label: 'UTC+02:00 · Europe Summer / Cairo / South Africa', value: 2 },
  { label: 'UTC+03:00 · Riyadh / Nairobi / Istanbul / Moscow', value: 3 },
  { label: 'UTC+03:30 · Iran (IRST)', value: 3.5 },
  { label: 'UTC+04:00 · Dubai / Abu Dhabi (GST)', value: 4 },
  { label: 'UTC+05:00 · Pakistan / Central Asia (PKT)', value: 5 },
  { label: 'UTC+05:30 · India / Sri Lanka (IST)', value: 5.5 },
  { label: 'UTC+05:45 · Nepal (NPT)', value: 5.75 },
  { label: 'UTC+06:00 · Bangladesh / Bhutan (BST)', value: 6 },
  { label: 'UTC+06:30 · Myanmar (MMT)', value: 6.5 },
  { label: 'UTC+07:00 · Thailand / Indonesia West (ICT/WIB)', value: 7 },
  { label: 'UTC+08:00 · Singapore / Malaysia / Perth / HK', value: 8 },
  { label: 'UTC+09:00 · Japan / South Korea (JST/KST)', value: 9 },
  { label: 'UTC+09:30 · Australia Central (ACST)', value: 9.5 },
  { label: 'UTC+10:00 · Sydney / Melbourne (AEST)', value: 10 },
  { label: 'UTC+11:00 · Sydney Summer (AEDT)', value: 11 },
  { label: 'UTC+12:00 · New Zealand (NZST)', value: 12 },
  { label: 'UTC+13:00 · New Zealand Summer (NZDT)', value: 13 },
];

export interface ZodiacSignMeta {
  index: number;
  western: string;
  vedic: string;
  shortWestern: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  modality: 'Cardinal' | 'Fixed' | 'Mutable';
  lord: string;
}

export const ZODIAC_SIGNS: ZodiacSignMeta[] = [
  { index: 0, western: 'Aries', vedic: 'Mesha (Aries)', shortWestern: 'Ari', element: 'Fire', modality: 'Cardinal', lord: 'Mars' },
  { index: 1, western: 'Taurus', vedic: 'Vrishabha (Taurus)', shortWestern: 'Tau', element: 'Earth', modality: 'Fixed', lord: 'Venus' },
  { index: 2, western: 'Gemini', vedic: 'Mithuna (Gemini)', shortWestern: 'Gem', element: 'Air', modality: 'Mutable', lord: 'Mercury' },
  { index: 3, western: 'Cancer', vedic: 'Karka (Cancer)', shortWestern: 'Can', element: 'Water', modality: 'Cardinal', lord: 'Moon' },
  { index: 4, western: 'Leo', vedic: 'Simha (Leo)', shortWestern: 'Leo', element: 'Fire', modality: 'Fixed', lord: 'Sun' },
  { index: 5, western: 'Virgo', vedic: 'Kanya (Virgo)', shortWestern: 'Vir', element: 'Earth', modality: 'Mutable', lord: 'Mercury' },
  { index: 6, western: 'Libra', vedic: 'Tula (Libra)', shortWestern: 'Lib', element: 'Air', modality: 'Cardinal', lord: 'Venus' },
  { index: 7, western: 'Scorpio', vedic: 'Vrishchika (Scorpio)', shortWestern: 'Sco', element: 'Water', modality: 'Fixed', lord: 'Mars' },
  { index: 8, western: 'Sagittarius', vedic: 'Dhanu (Sagittarius)', shortWestern: 'Sag', element: 'Fire', modality: 'Mutable', lord: 'Jupiter' },
  { index: 9, western: 'Capricorn', vedic: 'Makara (Capricorn)', shortWestern: 'Cap', element: 'Earth', modality: 'Cardinal', lord: 'Saturn' },
  { index: 10, western: 'Aquarius', vedic: 'Kumbha (Aquarius)', shortWestern: 'Aqu', element: 'Air', modality: 'Fixed', lord: 'Saturn' },
  { index: 11, western: 'Pisces', vedic: 'Meena (Pisces)', shortWestern: 'Pis', element: 'Water', modality: 'Mutable', lord: 'Jupiter' },
];

export const NAKSHATRA_NAMES = [
  'Ashwini',
  'Bharani',
  'Krittika',
  'Rohini',
  'Mrigashira',
  'Ardra',
  'Punarvasu',
  'Pushya',
  'Ashlesha',
  'Magha',
  'Purva Phalguni',
  'Uttara Phalguni',
  'Hasta',
  'Chitra',
  'Swati',
  'Vishakha',
  'Anuradha',
  'Jyeshtha',
  'Mula',
  'Purva Ashadha',
  'Uttara Ashadha',
  'Shravana',
  'Dhanishta',
  'Shatabhisha',
  'Purva Bhadrapada',
  'Uttara Bhadrapada',
  'Revati',
] as const;

const VIMSHOTTARI_SEQUENCE: { lord: string; years: number }[] = [
  { lord: 'Ketu', years: 7 },
  { lord: 'Venus', years: 20 },
  { lord: 'Sun', years: 6 },
  { lord: 'Moon', years: 10 },
  { lord: 'Mars', years: 7 },
  { lord: 'Rahu', years: 18 },
  { lord: 'Jupiter', years: 16 },
  { lord: 'Saturn', years: 19 },
  { lord: 'Mercury', years: 17 },
];

const VEDIC_DIGNITY_SIGNS: Record<
  string,
  { exalted: number; debilitated: number; own: number[] }
> = {
  Sun: { exalted: 0, debilitated: 6, own: [4] },
  Moon: { exalted: 1, debilitated: 7, own: [3] },
  Mars: { exalted: 9, debilitated: 3, own: [0, 7] },
  Mercury: { exalted: 5, debilitated: 11, own: [2, 5] },
  Jupiter: { exalted: 3, debilitated: 9, own: [8, 11] },
  Venus: { exalted: 11, debilitated: 5, own: [1, 6] },
  Saturn: { exalted: 6, debilitated: 0, own: [9, 10] },
  Rahu: { exalted: 1, debilitated: 7, own: [10] },
  Ketu: { exalted: 7, debilitated: 1, own: [7] },
};

const LAL_KITAB_HOUSE_META: Record<
  number,
  { karaka: string; pakkaGharPlanet: string; theme: string }
> = {
  1: { karaka: 'Sun', pakkaGharPlanet: 'Sun', theme: 'Self, Willpower & Soul Blueprint' },
  2: { karaka: 'Jupiter', pakkaGharPlanet: 'Jupiter', theme: 'Dharma, Wealth & Family Roots' },
  3: { karaka: 'Mars', pakkaGharPlanet: 'Mars', theme: 'Courage, Siblings & Effort' },
  4: { karaka: 'Moon', pakkaGharPlanet: 'Moon', theme: 'Mother, Heart Peace & Home' },
  5: { karaka: 'Jupiter', pakkaGharPlanet: 'Jupiter', theme: 'Intellect, Creativity & Poorva Punya' },
  6: { karaka: 'Mercury / Ketu', pakkaGharPlanet: 'Mercury', theme: 'Service, Obstacles & Immunity' },
  7: { karaka: 'Venus / Mercury', pakkaGharPlanet: 'Venus', theme: 'Marriage, Partnership & Social Ties' },
  8: { karaka: 'Saturn / Mars', pakkaGharPlanet: 'Saturn / Mars', theme: 'Transformation, Longevity & Occult' },
  9: { karaka: 'Jupiter', pakkaGharPlanet: 'Jupiter', theme: 'Bhagya (Fortune), Guru & Wisdom' },
  10: { karaka: 'Saturn', pakkaGharPlanet: 'Saturn', theme: 'Karma, Profession & Honor' },
  11: { karaka: 'Jupiter / Saturn', pakkaGharPlanet: 'Jupiter', theme: 'Income, Gains & Fulfillment' },
  12: { karaka: 'Rahu / Ketu', pakkaGharPlanet: 'Rahu / Ketu', theme: 'Moksha, Rest, Expenses & Foreign Lands' },
};

const LAL_KITAB_PLANET_RULES: Record<
  string,
  { pakkaHouse: number; exaltedHouses: number[]; debilitatedHouses: number[]; upayHint: string }
> = {
  Sun: {
    pakkaHouse: 1,
    exaltedHouses: [1],
    debilitatedHouses: [7],
    upayHint: 'Morning Surya Arghya & respecting father/elders harmonizes solar vitality.',
  },
  Moon: {
    pakkaHouse: 4,
    exaltedHouses: [2],
    debilitatedHouses: [8],
    upayHint: 'Receiving mother’s blessings & cool water mindfulness steadies emotional tides.',
  },
  Mars: {
    pakkaHouse: 3,
    exaltedHouses: [10],
    debilitatedHouses: [4],
    upayHint: 'Constructive discipline, humble speech & feeding sweet bread builds positive Mangal.',
  },
  Mercury: {
    pakkaHouse: 7,
    exaltedHouses: [6],
    debilitatedHouses: [12],
    upayHint: 'Clear truthful speech, green plants & sister/daughter goodwill refine Budh.',
  },
  Jupiter: {
    pakkaHouse: 2,
    exaltedHouses: [4],
    debilitatedHouses: [10],
    upayHint: 'Respecting teachers/scriptures & saffron tilak awakens Guru wisdom.',
  },
  Venus: {
    pakkaHouse: 7,
    exaltedHouses: [12],
    debilitatedHouses: [6],
    upayHint: 'Honoring spouse/partners & selfless cleanliness uplifts Shukra harmony.',
  },
  Saturn: {
    pakkaHouse: 8,
    exaltedHouses: [7],
    debilitatedHouses: [1],
    upayHint: 'Service to workers, ethical patience & moderation stabilize Shani.',
  },
  Rahu: {
    pakkaHouse: 12,
    exaltedHouses: [2],
    debilitatedHouses: [8],
    upayHint: 'Mental clarity, avoiding deception & steady Pranic breath calm Rahu.',
  },
  Ketu: {
    pakkaHouse: 6,
    exaltedHouses: [8],
    debilitatedHouses: [2],
    upayHint: 'Compassion toward dogs/strays & meditative surrender elevate Ketu.',
  },
};

export interface PlanetaryPosition {
  planet: string;
  abbr: string;
  tropicalLongitude: number;
  tropicalSign: ZodiacSignMeta;
  tropicalDegreeInSign: number;
  siderealLongitude: number;
  vedicSign: ZodiacSignMeta;
  vedicDegreeInSign: number;
  vedicHouse: number;
  nakshatra: string;
  pada: number;
  vedicDignity: 'Exalted' | 'Own Sign' | 'Debilitated' | 'Neutral';
  lalKitabHouse: number;
  lalKitabStatus: 'Pakka Ghar' | 'Exalted House' | 'Debilitated House' | 'Active House';
  lalKitabNote: string;
}

export interface BirthChartData {
  inputSummary: {
    dateOfBirth: string;
    timeOfBirth: string;
    placeOfBirth: string;
    latitude: number;
    longitude: number;
    utcOffsetHours: number;
  };
  ayanamsaDeg: number;
  julianDay: number;
  vedic: {
    ascendantSign: ZodiacSignMeta;
    ascendantDegree: number;
    moonSign: ZodiacSignMeta;
    moonNakshatra: string;
    moonPada: number;
    birthMahadashaLord: string;
    birthMahadashaRemainingYears: number;
    planets: PlanetaryPosition[];
    houses: { house: number; sign: ZodiacSignMeta; planets: PlanetaryPosition[] }[];
  };
  lalKitab: {
    lagnaSign: ZodiacSignMeta;
    karmicFocusHouses: number[];
    planets: PlanetaryPosition[];
    houses: {
      house: number;
      karaka: string;
      theme: string;
      planets: PlanetaryPosition[];
    }[];
  };
  western: {
    sunSign: ZodiacSignMeta;
    moonSign: ZodiacSignMeta;
    risingSign: ZodiacSignMeta;
    risingDegree: number;
    mcSign: ZodiacSignMeta;
    mcDegree: number;
    elements: Record<'Fire' | 'Earth' | 'Air' | 'Water', number>;
    modalities: Record<'Cardinal' | 'Fixed' | 'Mutable', number>;
    planets: PlanetaryPosition[];
  };
}

const RAD = Math.PI / 180;

export function norm360(deg: number): number {
  const x = deg % 360;
  return x < 0 ? x + 360 : x;
}

export function formatDegMin(degInSign: number): string {
  const d = Math.floor(degInSign);
  const m = Math.round((degInSign - d) * 60);
  if (m === 60) {
    return `${String(d + 1).padStart(2, '0')}°00'`;
  }
  return `${String(d).padStart(2, '0')}°${String(m).padStart(2, '0')}'`;
}

export function resolveBirthPlacePreset(
  query: string
): BirthCityPreset | null {
  const clean = query.trim().toLowerCase();
  if (!clean) return null;
  const exact = BIRTH_CITY_PRESETS.find(
    (c) => c.name.toLowerCase() === clean || c.name.split(',')[0].toLowerCase() === clean
  );
  if (exact) return exact;

  const localHits = searchLocalBirthPlaces(clean, undefined, undefined, 1);
  if (localHits.length > 0) {
    const first = localHits[0];
    return {
      name: first.name,
      country: first.country,
      lat: first.lat,
      lon: first.lon,
      utcOffsetHours: first.utcOffsetHours,
      tzLabel: first.tzLabel,
    };
  }

  return (
    BIRTH_CITY_PRESETS.find(
      (c) =>
        c.name.toLowerCase().includes(clean) ||
        clean.includes(c.name.split(',')[0].toLowerCase())
    ) || null
  );
}

function solveKepler(meanAnomalyDeg: number, e: number): number {
  const mRad = norm360(meanAnomalyDeg) * RAD;
  let E = mRad + e * Math.sin(mRad) * (1 + e * Math.cos(mRad));
  for (let i = 0; i < 4; i += 1) {
    const dE = (E - e * Math.sin(E) - mRad) / (1 - e * Math.cos(E));
    E -= dE;
  }
  return E;
}

interface OrbitalElements {
  N0: number;
  N1: number;
  i0: number;
  i1: number;
  w0: number;
  w1: number;
  a: number;
  e0: number;
  e1: number;
  M0: number;
  M1: number;
}

const PLANET_ELEMENTS: Record<string, OrbitalElements> = {
  Mercury: { N0: 48.3313, N1: 3.24587e-5, i0: 7.0047, i1: 5e-8, w0: 29.1241, w1: 1.01444e-5, a: 0.387098, e0: 0.205635, e1: 5.59e-10, M0: 168.6562, M1: 4.0923344368 },
  Venus: { N0: 76.6799, N1: 2.4659e-5, i0: 3.3946, i1: 2.75e-8, w0: 54.891, w1: 1.38374e-5, a: 0.72333, e0: 0.006773, e1: -1.302e-9, M0: 48.0052, M1: 1.6021302244 },
  Mars: { N0: 49.5574, N1: 2.11081e-5, i0: 1.8497, i1: -1.78e-8, w0: 286.5016, w1: 2.92961e-5, a: 1.523688, e0: 0.093405, e1: 2.516e-9, M0: 18.6021, M1: 0.5240207766 },
  Jupiter: { N0: 100.4542, N1: 2.76854e-5, i0: 1.303, i1: -1.557e-7, w0: 273.8777, w1: 1.64505e-5, a: 5.20256, e0: 0.048498, e1: 4.469e-9, M0: 19.895, M1: 0.0830853001 },
  Saturn: { N0: 113.6634, N1: 2.3898e-5, i0: 2.4886, i1: -1.081e-7, w0: 339.3939, w1: 2.97661e-5, a: 9.55475, e0: 0.055546, e1: -9.499e-9, M0: 316.967, M1: 0.0334442282 },
};

function heliocentricEclipticRect(el: OrbitalElements, d: number) {
  const N = (el.N0 + el.N1 * d) * RAD;
  const i = (el.i0 + el.i1 * d) * RAD;
  const w = (el.w0 + el.w1 * d) * RAD;
  const e = el.e0 + el.e1 * d;
  const M = el.M0 + el.M1 * d;
  const E = solveKepler(M, e);

  const xv = el.a * (Math.cos(E) - e);
  const yv = el.a * (Math.sqrt(1 - e * e) * Math.sin(E));
  const v = Math.atan2(yv, xv);
  const r = Math.sqrt(xv * xv + yv * yv);

  const vw = v + w;
  const xh = r * (Math.cos(N) * Math.cos(vw) - Math.sin(N) * Math.sin(vw) * Math.cos(i));
  const yh = r * (Math.sin(N) * Math.cos(vw) + Math.cos(N) * Math.sin(vw) * Math.cos(i));
  const zh = r * (Math.sin(vw) * Math.sin(i));
  return { xh, yh, zh };
}

export function generateBirthChart(params: {
  dateOfBirth: string;
  timeOfBirth: string;
  placeOfBirth: string;
  latitude: number;
  longitude: number;
  utcOffsetHours: number;
}): BirthChartData | null {
  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(params.dateOfBirth.trim());
  const timeMatch = /^(\d{2}):(\d{2})$/.exec(params.timeOfBirth.trim());
  if (!dateMatch || !timeMatch) return null;

  const year = Number(dateMatch[1]);
  const month = Number(dateMatch[2]);
  const day = Number(dateMatch[3]);
  const hour = Number(timeMatch[1]);
  const minute = Number(timeMatch[2]);
  if (
    !Number.isFinite(year) ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31 ||
    hour < 0 ||
    hour > 23 ||
    minute < 0 ||
    minute > 59
  ) {
    return null;
  }

  const utcHours = hour + minute / 60 - params.utcOffsetHours;
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  const julianDay =
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day +
    utcHours / 24 +
    b -
    1524.5;

  const d = julianDay - 2451545.0;
  const T = d / 36525.0;
  const ayanamsaDeg = 23.85708 + (50.290966 / 3600) * (T * 100);

  const eps = 23.4392911 - 0.0130042 * T;
  const gmst = norm360(
    280.46061837 + 360.98564736629 * d + 0.000387933 * T * T
  );
  const lst = norm360(gmst + params.longitude);
  const thetaR = lst * RAD;
  const epsR = eps * RAD;
  const latR = Math.max(-65, Math.min(65, params.latitude)) * RAD;

  const ascTropical = norm360(
    Math.atan2(
      Math.cos(thetaR),
      -(Math.sin(thetaR) * Math.cos(epsR) + Math.tan(latR) * Math.sin(epsR))
    ) / RAD
  );
  const mcTropical = norm360(
    Math.atan2(Math.sin(thetaR), Math.cos(thetaR) * Math.cos(epsR)) / RAD
  );

  // Sun geocentric ecliptic longitude
  const mSun = norm360(357.52911 + 0.98560028 * d);
  const l0Sun = norm360(280.46646 + 0.98564736 * d);
  const cSun =
    (1.914602 - 0.004817 * T) * Math.sin(mSun * RAD) +
    0.019993 * Math.sin(2 * mSun * RAD);
  const sunTropical = norm360(l0Sun + cSun);
  const rEarth =
    1.00014 -
    0.01671 * Math.cos(mSun * RAD) -
    0.00014 * Math.cos(2 * mSun * RAD);
  const earthLon = norm360(sunTropical + 180);
  const xE = rEarth * Math.cos(earthLon * RAD);
  const yE = rEarth * Math.sin(earthLon * RAD);

  // Moon geocentric ecliptic longitude
  const lp = norm360(218.3164477 + 13.17639648 * d);
  const dMoon = norm360(297.8501921 + 12.19074912 * d);
  const mp = norm360(134.9633964 + 13.06499295 * d);
  const fMoon = norm360(93.272095 + 13.22935024 * d);
  const moonTropical = norm360(
    lp +
      6.289 * Math.sin(mp * RAD) +
      1.274 * Math.sin((2 * dMoon - mp) * RAD) +
      0.658 * Math.sin(2 * dMoon * RAD) +
      0.214 * Math.sin(2 * mp * RAD) -
      0.186 * Math.sin(mSun * RAD) -
      0.114 * Math.sin(2 * fMoon * RAD)
  );

  const geocentricPlanetLon = (planetName: string) => {
    const rect = heliocentricEclipticRect(PLANET_ELEMENTS[planetName], d);
    return norm360(Math.atan2(rect.yh - yE, rect.xh - xE) / RAD);
  };

  const rahuTropical = norm360(125.04452 - 0.0529537648 * d);
  const ketuTropical = norm360(rahuTropical + 180);

  const ascSidereal = norm360(ascTropical - ayanamsaDeg);
  const ascSignIdx = Math.floor(ascSidereal / 30);
  const ascSign = ZODIAC_SIGNS[ascSignIdx];
  const risingSign = ZODIAC_SIGNS[Math.floor(ascTropical / 30)];
  const mcSign = ZODIAC_SIGNS[Math.floor(mcTropical / 30)];

  const rawPlanets: { planet: string; abbr: string; tropicalLongitude: number }[] = [
    { planet: 'Sun', abbr: 'Su', tropicalLongitude: sunTropical },
    { planet: 'Moon', abbr: 'Mo', tropicalLongitude: moonTropical },
    { planet: 'Mars', abbr: 'Ma', tropicalLongitude: geocentricPlanetLon('Mars') },
    { planet: 'Mercury', abbr: 'Me', tropicalLongitude: geocentricPlanetLon('Mercury') },
    { planet: 'Jupiter', abbr: 'Ju', tropicalLongitude: geocentricPlanetLon('Jupiter') },
    { planet: 'Venus', abbr: 'Ve', tropicalLongitude: geocentricPlanetLon('Venus') },
    { planet: 'Saturn', abbr: 'Sa', tropicalLongitude: geocentricPlanetLon('Saturn') },
    { planet: 'Rahu', abbr: 'Ra', tropicalLongitude: rahuTropical },
    { planet: 'Ketu', abbr: 'Ke', tropicalLongitude: ketuTropical },
  ];

  const nakshatraSpan = 360 / 27;

  const planets: PlanetaryPosition[] = rawPlanets.map((item) => {
    const tropSignIdx = Math.floor(item.tropicalLongitude / 30);
    const siderealLongitude = norm360(item.tropicalLongitude - ayanamsaDeg);
    const vedicSignIdx = Math.floor(siderealLongitude / 30);
    const vedicHouse = ((vedicSignIdx - ascSignIdx + 12) % 12) + 1;

    const nakIdx = Math.floor(siderealLongitude / nakshatraSpan) % 27;
    const degInNak = siderealLongitude % nakshatraSpan;
    const pada = Math.min(4, Math.floor(degInNak / (nakshatraSpan / 4)) + 1);

    const dig = VEDIC_DIGNITY_SIGNS[item.planet];
    let vedicDignity: PlanetaryPosition['vedicDignity'] = 'Neutral';
    if (dig.exalted === vedicSignIdx) vedicDignity = 'Exalted';
    else if (dig.debilitated === vedicSignIdx) vedicDignity = 'Debilitated';
    else if (dig.own.includes(vedicSignIdx)) vedicDignity = 'Own Sign';

    const lkRule = LAL_KITAB_PLANET_RULES[item.planet];
    let lalKitabStatus: PlanetaryPosition['lalKitabStatus'] = 'Active House';
    if (lkRule.pakkaHouse === vedicHouse) lalKitabStatus = 'Pakka Ghar';
    else if (lkRule.exaltedHouses.includes(vedicHouse)) lalKitabStatus = 'Exalted House';
    else if (lkRule.debilitatedHouses.includes(vedicHouse)) lalKitabStatus = 'Debilitated House';

    return {
      planet: item.planet,
      abbr: item.abbr,
      tropicalLongitude: item.tropicalLongitude,
      tropicalSign: ZODIAC_SIGNS[tropSignIdx],
      tropicalDegreeInSign: item.tropicalLongitude % 30,
      siderealLongitude,
      vedicSign: ZODIAC_SIGNS[vedicSignIdx],
      vedicDegreeInSign: siderealLongitude % 30,
      vedicHouse,
      nakshatra: NAKSHATRA_NAMES[nakIdx],
      pada,
      vedicDignity,
      lalKitabHouse: vedicHouse,
      lalKitabStatus,
      lalKitabNote: lkRule.upayHint,
    };
  });

  const moonPlanet = planets.find((p) => p.planet === 'Moon')!;
  const sunPlanet = planets.find((p) => p.planet === 'Sun')!;
  const moonNakIdx = Math.floor(moonPlanet.siderealLongitude / nakshatraSpan) % 27;
  const dashaEntry = VIMSHOTTARI_SEQUENCE[moonNakIdx % 9];
  const fracUsed = (moonPlanet.siderealLongitude % nakshatraSpan) / nakshatraSpan;
  const remainingYears = Number(((1 - fracUsed) * dashaEntry.years).toFixed(1));

  const vedicHouses = Array.from({ length: 12 }, (_, idx) => {
    const house = idx + 1;
    const sign = ZODIAC_SIGNS[(ascSignIdx + idx) % 12];
    return {
      house,
      sign,
      planets: planets.filter((p) => p.vedicHouse === house),
    };
  });

  const lalKitabHouses = Array.from({ length: 12 }, (_, idx) => {
    const house = idx + 1;
    const meta = LAL_KITAB_HOUSE_META[house];
    return {
      house,
      karaka: meta.karaka,
      theme: meta.theme,
      planets: planets.filter((p) => p.lalKitabHouse === house),
    };
  });

  const karmicFocusHouses = Array.from(
    new Set(
      planets
        .filter((p) => p.lalKitabStatus === 'Debilitated House' || p.planet === 'Rahu' || p.planet === 'Ketu')
        .map((p) => p.lalKitabHouse)
    )
  ).sort((a, b) => a - b);

  const elements: Record<'Fire' | 'Earth' | 'Air' | 'Water', number> = {
    Fire: 0,
    Earth: 0,
    Air: 0,
    Water: 0,
  };
  const modalities: Record<'Cardinal' | 'Fixed' | 'Mutable', number> = {
    Cardinal: 0,
    Fixed: 0,
    Mutable: 0,
  };

  for (const p of planets.slice(0, 7)) {
    elements[p.tropicalSign.element] += 1;
    modalities[p.tropicalSign.modality] += 1;
  }

  return {
    inputSummary: {
      dateOfBirth: params.dateOfBirth,
      timeOfBirth: params.timeOfBirth,
      placeOfBirth: params.placeOfBirth || 'Custom Coordinates',
      latitude: params.latitude,
      longitude: params.longitude,
      utcOffsetHours: params.utcOffsetHours,
    },
    ayanamsaDeg: Number(ayanamsaDeg.toFixed(2)),
    julianDay: Number(julianDay.toFixed(4)),
    vedic: {
      ascendantSign: ascSign,
      ascendantDegree: ascSidereal % 30,
      moonSign: moonPlanet.vedicSign,
      moonNakshatra: moonPlanet.nakshatra,
      moonPada: moonPlanet.pada,
      birthMahadashaLord: dashaEntry.lord,
      birthMahadashaRemainingYears: remainingYears,
      planets,
      houses: vedicHouses,
    },
    lalKitab: {
      lagnaSign: ascSign,
      karmicFocusHouses,
      planets,
      houses: lalKitabHouses,
    },
    western: {
      sunSign: sunPlanet.tropicalSign,
      moonSign: moonPlanet.tropicalSign,
      risingSign,
      risingDegree: ascTropical % 30,
      mcSign,
      mcDegree: mcTropical % 30,
      elements,
      modalities,
      planets,
    },
  };
}

export function formatBirthChartForEmail(chart: BirthChartData): string {
  const vedicRows = chart.vedic.planets.map(
    (p) =>
      `  • ${p.planet.padEnd(7)} | H${String(p.vedicHouse).padStart(2, '0')} | ${p.vedicSign.vedic.padEnd(22)} | ${formatDegMin(p.vedicDegreeInSign)} | ${p.nakshatra} (P${p.pada}) [${p.vedicDignity}]`
  );

  const lalKitabRows = chart.lalKitab.planets.map(
    (p) =>
      `  • ${p.planet.padEnd(7)} -> House ${String(p.lalKitabHouse).padStart(2, '0')} (${p.lalKitabStatus}) — ${p.lalKitabNote}`
  );

  const westernRows = chart.western.planets.map(
    (p) =>
      `  • ${p.planet.padEnd(7)} | ${p.tropicalSign.western.padEnd(11)} ${formatDegMin(p.tropicalDegreeInSign)} (${p.tropicalSign.element}/${p.tropicalSign.modality})`
  );

  return [
    '====================================================',
    'GENERATED BIRTH CHART SUMMARY (VEDIC · LAL-KITAB · WESTERN)',
    '====================================================',
    `Birth Data: ${chart.inputSummary.dateOfBirth} at ${chart.inputSummary.timeOfBirth} | Place: ${chart.inputSummary.placeOfBirth} (Lat ${chart.inputSummary.latitude.toFixed(2)}, Lon ${chart.inputSummary.longitude.toFixed(2)}, UTC${chart.inputSummary.utcOffsetHours >= 0 ? '+' : ''}${chart.inputSummary.utcOffsetHours})`,
    `Ayanamsa: Lahiri Chitra Paksha (${chart.ayanamsaDeg} deg)`,
    '',
    '1) VEDIC JANMA KUNDALI (SIDEREAL):',
    `Lagna (Ascendant): ${chart.vedic.ascendantSign.vedic} (${formatDegMin(chart.vedic.ascendantDegree)})`,
    `Janma Rashi (Moon): ${chart.vedic.moonSign.vedic} | Nakshatra: ${chart.vedic.moonNakshatra} Pada ${chart.vedic.moonPada}`,
    `Birth Balance Dasha: ${chart.vedic.birthMahadashaLord} Mahadasha (${chart.vedic.birthMahadashaRemainingYears} yrs balance)`,
    ...vedicRows,
    '',
    '2) LAL-KITAB BHAV CHALIT CHART (HOUSES 1–12):',
    `Karmic Attention Houses: ${chart.lalKitab.karmicFocusHouses.length > 0 ? chart.lalKitab.karmicFocusHouses.map((h) => `House ${h}`).join(', ') : 'Balanced'}`,
    ...lalKitabRows,
    '',
    '3) WESTERN NATAL CHART (TROPICAL):',
    `Sun: ${chart.western.sunSign.western} | Moon: ${chart.western.moonSign.western} | Rising (ASC): ${chart.western.risingSign.western} (${formatDegMin(chart.western.risingDegree)}) | MC: ${chart.western.mcSign.western}`,
    `Elements: Fire ${chart.western.elements.Fire}, Earth ${chart.western.elements.Earth}, Air ${chart.western.elements.Air}, Water ${chart.western.elements.Water}`,
    ...westernRows,
  ].join('\n');
}
