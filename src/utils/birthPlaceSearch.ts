import tzlookup from 'tz-lookup';

export interface BirthPlaceResult {
  id: string;
  name: string;
  shortTitle: string;
  hierarchy: string;
  country: string;
  state?: string;
  district?: string;
  lat: number;
  lon: number;
  timeZone: string;
  utcOffsetHours: number;
  tzLabel: string;
  source: 'local' | 'photon' | 'nominatim' | 'open-meteo';
}

interface LocalPlaceSeed {
  shortTitle: string;
  district?: string;
  state?: string;
  country: string;
  lat: number;
  lon: number;
}

const LOCAL_PLACE_SEEDS: LocalPlaceSeed[] = [
  // Kolkata neighborhoods & suburbs (distinct lat/lon)
  { shortTitle: 'Kolkata (Central / Esplanade)', district: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.5726, lon: 88.3639 },
  { shortTitle: 'Salt Lake / Bidhannagar, Kolkata', district: 'North 24 Parganas', state: 'West Bengal', country: 'India', lat: 22.5867, lon: 88.4171 },
  { shortTitle: 'Park Street, Kolkata', district: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.5529, lon: 88.3526 },
  { shortTitle: 'Ballygunge, Kolkata', district: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.528, lon: 88.3659 },
  { shortTitle: 'Alipore, Kolkata', district: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.5339, lon: 88.3328 },
  { shortTitle: 'New Alipore, Kolkata', district: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.5112, lon: 88.334 },
  { shortTitle: 'Behala, Kolkata', district: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.5016, lon: 88.3209 },
  { shortTitle: 'Tollygunge, Kolkata', district: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.4989, lon: 88.3463 },
  { shortTitle: 'Jadavpur, Kolkata', district: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.4955, lon: 88.3709 },
  { shortTitle: 'Garia, Kolkata', district: 'South 24 Parganas', state: 'West Bengal', country: 'India', lat: 22.4633, lon: 88.3935 },
  { shortTitle: 'New Town / Rajarhat, Kolkata', district: 'North 24 Parganas', state: 'West Bengal', country: 'India', lat: 22.5922, lon: 88.4847 },
  { shortTitle: 'Dum Dum, Kolkata', district: 'North 24 Parganas', state: 'West Bengal', country: 'India', lat: 22.642, lon: 88.4312 },
  { shortTitle: 'Shyambazar, North Kolkata', district: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.6015, lon: 88.3736 },
  { shortTitle: 'Lake Town, Kolkata', district: 'North 24 Parganas', state: 'West Bengal', country: 'India', lat: 22.6054, lon: 88.4044 },
  { shortTitle: 'Kasba, Kolkata', district: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.5177, lon: 88.391 },
  { shortTitle: 'Kalighat, Kolkata', district: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.5204, lon: 88.3422 },
  { shortTitle: 'Howrah', district: 'Howrah', state: 'West Bengal', country: 'India', lat: 22.5958, lon: 88.2636 },
  { shortTitle: 'Barasat', district: 'North 24 Parganas', state: 'West Bengal', country: 'India', lat: 22.7228, lon: 88.4806 },
  { shortTitle: 'Serampore', district: 'Hooghly', state: 'West Bengal', country: 'India', lat: 22.7525, lon: 88.3426 },
  { shortTitle: 'Baruipur', district: 'South 24 Parganas', state: 'West Bengal', country: 'India', lat: 22.3596, lon: 88.4319 },
  { shortTitle: 'Siliguri', district: 'Darjeeling', state: 'West Bengal', country: 'India', lat: 26.7271, lon: 88.3953 },
  { shortTitle: 'Darjeeling', district: 'Darjeeling', state: 'West Bengal', country: 'India', lat: 27.041, lon: 88.2663 },
  { shortTitle: 'Durgapur', district: 'Paschim Bardhaman', state: 'West Bengal', country: 'India', lat: 23.5204, lon: 87.3119 },
  { shortTitle: 'Asansol', district: 'Paschim Bardhaman', state: 'West Bengal', country: 'India', lat: 23.6889, lon: 86.9661 },
  { shortTitle: 'Kharagpur', district: 'Paschim Medinipur', state: 'West Bengal', country: 'India', lat: 22.346, lon: 87.232 },
  { shortTitle: 'Bardhaman', district: 'Purba Bardhaman', state: 'West Bengal', country: 'India', lat: 23.2324, lon: 87.8615 },
  { shortTitle: 'Malda', district: 'Malda', state: 'West Bengal', country: 'India', lat: 25.0108, lon: 88.1411 },

  // Major Indian States, Cities, Suburbs & Districts
  { shortTitle: 'New Delhi', district: 'New Delhi', state: 'Delhi', country: 'India', lat: 28.6139, lon: 77.209 },
  { shortTitle: 'South Delhi (Hauz Khas / Saket)', district: 'South Delhi', state: 'Delhi', country: 'India', lat: 28.5494, lon: 77.2001 },
  { shortTitle: 'Rohini, North West Delhi', district: 'North West Delhi', state: 'Delhi', country: 'India', lat: 28.7041, lon: 77.1025 },
  { shortTitle: 'Dwarka, South West Delhi', district: 'South West Delhi', state: 'Delhi', country: 'India', lat: 28.5921, lon: 77.046 },
  { shortTitle: 'Gurugram (Gurgaon)', district: 'Gurugram', state: 'Haryana', country: 'India', lat: 28.4595, lon: 77.0266 },
  { shortTitle: 'Noida', district: 'Gautam Buddha Nagar', state: 'Uttar Pradesh', country: 'India', lat: 28.5355, lon: 77.391 },
  { shortTitle: 'Faridabad', district: 'Faridabad', state: 'Haryana', country: 'India', lat: 28.4089, lon: 77.3178 },
  { shortTitle: 'Ghaziabad', district: 'Ghaziabad', state: 'Uttar Pradesh', country: 'India', lat: 28.6692, lon: 77.4538 },
  { shortTitle: 'Mumbai (South / Colaba)', district: 'Mumbai City', state: 'Maharashtra', country: 'India', lat: 18.922, lon: 72.8347 },
  { shortTitle: 'Andheri, Mumbai', district: 'Mumbai Suburban', state: 'Maharashtra', country: 'India', lat: 19.1136, lon: 72.8697 },
  { shortTitle: 'Bandra, Mumbai', district: 'Mumbai Suburban', state: 'Maharashtra', country: 'India', lat: 19.0596, lon: 72.8295 },
  { shortTitle: 'Borivali, Mumbai', district: 'Mumbai Suburban', state: 'Maharashtra', country: 'India', lat: 19.2307, lon: 72.8567 },
  { shortTitle: 'Navi Mumbai', district: 'Thane', state: 'Maharashtra', country: 'India', lat: 19.033, lon: 73.0297 },
  { shortTitle: 'Thane', district: 'Thane', state: 'Maharashtra', country: 'India', lat: 19.2183, lon: 72.9781 },
  { shortTitle: 'Pune', district: 'Pune', state: 'Maharashtra', country: 'India', lat: 18.5204, lon: 73.8567 },
  { shortTitle: 'Nagpur', district: 'Nagpur', state: 'Maharashtra', country: 'India', lat: 21.1458, lon: 79.0882 },
  { shortTitle: 'Nashik', district: 'Nashik', state: 'Maharashtra', country: 'India', lat: 19.9975, lon: 73.7898 },
  { shortTitle: 'Bengaluru (Central)', district: 'Bengaluru Urban', state: 'Karnataka', country: 'India', lat: 12.9716, lon: 77.5946 },
  { shortTitle: 'Whitefield, Bengaluru', district: 'Bengaluru Urban', state: 'Karnataka', country: 'India', lat: 12.9698, lon: 77.75 },
  { shortTitle: 'Mysuru', district: 'Mysuru', state: 'Karnataka', country: 'India', lat: 12.2958, lon: 76.6394 },
  { shortTitle: 'Mangaluru', district: 'Dakshina Kannada', state: 'Karnataka', country: 'India', lat: 12.9141, lon: 74.856 },
  { shortTitle: 'Chennai', district: 'Chennai', state: 'Tamil Nadu', country: 'India', lat: 13.0827, lon: 80.2707 },
  { shortTitle: 'Coimbatore', district: 'Coimbatore', state: 'Tamil Nadu', country: 'India', lat: 11.0168, lon: 76.9558 },
  { shortTitle: 'Madurai', district: 'Madurai', state: 'Tamil Nadu', country: 'India', lat: 9.9252, lon: 78.1198 },
  { shortTitle: 'Hyderabad', district: 'Hyderabad', state: 'Telangana', country: 'India', lat: 17.385, lon: 78.4867 },
  { shortTitle: 'Visakhapatnam', district: 'Visakhapatnam', state: 'Andhra Pradesh', country: 'India', lat: 17.6868, lon: 83.2185 },
  { shortTitle: 'Vijayawada', district: 'NTR District', state: 'Andhra Pradesh', country: 'India', lat: 16.5062, lon: 80.648 },
  { shortTitle: 'Ahmedabad', district: 'Ahmedabad', state: 'Gujarat', country: 'India', lat: 23.0225, lon: 72.5714 },
  { shortTitle: 'Surat', district: 'Surat', state: 'Gujarat', country: 'India', lat: 21.1702, lon: 72.8311 },
  { shortTitle: 'Vadodara', district: 'Vadodara', state: 'Gujarat', country: 'India', lat: 22.3072, lon: 73.1812 },
  { shortTitle: 'Rajkot', district: 'Rajkot', state: 'Gujarat', country: 'India', lat: 22.3039, lon: 70.8022 },
  { shortTitle: 'Jaipur', district: 'Jaipur', state: 'Rajasthan', country: 'India', lat: 26.9124, lon: 75.7873 },
  { shortTitle: 'Udaipur', district: 'Udaipur', state: 'Rajasthan', country: 'India', lat: 24.5854, lon: 73.7125 },
  { shortTitle: 'Jodhpur', district: 'Jodhpur', state: 'Rajasthan', country: 'India', lat: 26.2389, lon: 73.0243 },
  { shortTitle: 'Lucknow', district: 'Lucknow', state: 'Uttar Pradesh', country: 'India', lat: 26.8467, lon: 80.9462 },
  { shortTitle: 'Varanasi', district: 'Varanasi', state: 'Uttar Pradesh', country: 'India', lat: 25.3176, lon: 82.9739 },
  { shortTitle: 'Prayagraj', district: 'Prayagraj', state: 'Uttar Pradesh', country: 'India', lat: 25.4358, lon: 81.8463 },
  { shortTitle: 'Kanpur', district: 'Kanpur Nagar', state: 'Uttar Pradesh', country: 'India', lat: 26.4499, lon: 80.3319 },
  { shortTitle: 'Agra', district: 'Agra', state: 'Uttar Pradesh', country: 'India', lat: 27.1767, lon: 78.0081 },
  { shortTitle: 'Mathura', district: 'Mathura', state: 'Uttar Pradesh', country: 'India', lat: 27.4924, lon: 77.6737 },
  { shortTitle: 'Rishikesh', district: 'Dehradun', state: 'Uttarakhand', country: 'India', lat: 30.0869, lon: 78.2676 },
  { shortTitle: 'Haridwar', district: 'Haridwar', state: 'Uttarakhand', country: 'India', lat: 29.9457, lon: 78.1642 },
  { shortTitle: 'Dehradun', district: 'Dehradun', state: 'Uttarakhand', country: 'India', lat: 30.3165, lon: 78.0322 },
  { shortTitle: 'Patna', district: 'Patna', state: 'Bihar', country: 'India', lat: 25.5941, lon: 85.1376 },
  { shortTitle: 'Gaya', district: 'Gaya', state: 'Bihar', country: 'India', lat: 24.7914, lon: 85.0002 },
  { shortTitle: 'Ranchi', district: 'Ranchi', state: 'Jharkhand', country: 'India', lat: 23.3441, lon: 85.3096 },
  { shortTitle: 'Jamshedpur', district: 'East Singhbhum', state: 'Jharkhand', country: 'India', lat: 22.8046, lon: 86.2029 },
  { shortTitle: 'Bhubaneswar', district: 'Khordha', state: 'Odisha', country: 'India', lat: 20.2961, lon: 85.8245 },
  { shortTitle: 'Puri', district: 'Puri', state: 'Odisha', country: 'India', lat: 19.8135, lon: 85.8312 },
  { shortTitle: 'Bhopal', district: 'Bhopal', state: 'Madhya Pradesh', country: 'India', lat: 23.2599, lon: 77.4126 },
  { shortTitle: 'Indore', district: 'Indore', state: 'Madhya Pradesh', country: 'India', lat: 22.7196, lon: 75.8577 },
  { shortTitle: 'Ujjain', district: 'Ujjain', state: 'Madhya Pradesh', country: 'India', lat: 23.1765, lon: 75.7885 },
  { shortTitle: 'Raipur', district: 'Raipur', state: 'Chhattisgarh', country: 'India', lat: 21.2514, lon: 81.6296 },
  { shortTitle: 'Chandigarh', district: 'Chandigarh', state: 'Chandigarh', country: 'India', lat: 30.7333, lon: 76.7794 },
  { shortTitle: 'Amritsar', district: 'Amritsar', state: 'Punjab', country: 'India', lat: 31.634, lon: 74.8723 },
  { shortTitle: 'Ludhiana', district: 'Ludhiana', state: 'Punjab', country: 'India', lat: 30.901, lon: 75.8573 },
  { shortTitle: 'Shimla', district: 'Shimla', state: 'Himachal Pradesh', country: 'India', lat: 31.1048, lon: 77.1734 },
  { shortTitle: 'Dharamshala', district: 'Kangra', state: 'Himachal Pradesh', country: 'India', lat: 32.219, lon: 76.3234 },
  { shortTitle: 'Srinagar', district: 'Srinagar', state: 'Jammu and Kashmir', country: 'India', lat: 34.0837, lon: 74.7973 },
  { shortTitle: 'Jammu', district: 'Jammu', state: 'Jammu and Kashmir', country: 'India', lat: 32.7266, lon: 74.857 },
  { shortTitle: 'Guwahati', district: 'Kamrup Metropolitan', state: 'Assam', country: 'India', lat: 26.1445, lon: 91.7362 },
  { shortTitle: 'Shillong', district: 'East Khasi Hills', state: 'Meghalaya', country: 'India', lat: 25.5788, lon: 91.8933 },
  { shortTitle: 'Imphal', district: 'Imphal West', state: 'Manipur', country: 'India', lat: 24.817, lon: 93.9368 },
  { shortTitle: 'Agartala', district: 'West Tripura', state: 'Tripura', country: 'India', lat: 23.8315, lon: 91.2868 },
  { shortTitle: 'Gangtok', district: 'East Sikkim', state: 'Sikkim', country: 'India', lat: 27.3389, lon: 88.6065 },
  { shortTitle: 'Panaji', district: 'North Goa', state: 'Goa', country: 'India', lat: 15.4909, lon: 73.8278 },
  { shortTitle: 'Thiruvananthapuram', district: 'Thiruvananthapuram', state: 'Kerala', country: 'India', lat: 8.5241, lon: 76.9366 },
  { shortTitle: 'Kochi', district: 'Ernakulam', state: 'Kerala', country: 'India', lat: 9.9312, lon: 76.2673 },
  { shortTitle: 'Kozhikode', district: 'Kozhikode', state: 'Kerala', country: 'India', lat: 11.2588, lon: 75.7804 },
  { shortTitle: 'Puducherry', district: 'Puducherry', state: 'Puducherry', country: 'India', lat: 11.9416, lon: 79.8083 },

  // Worldwide Cities & Districts
  { shortTitle: 'Kathmandu', district: 'Kathmandu', state: 'Bagmati', country: 'Nepal', lat: 27.7172, lon: 85.324 },
  { shortTitle: 'Dhaka', district: 'Dhaka', state: 'Dhaka Division', country: 'Bangladesh', lat: 23.8103, lon: 90.4125 },
  { shortTitle: 'Colombo', district: 'Colombo', state: 'Western Province', country: 'Sri Lanka', lat: 6.9271, lon: 79.8612 },
  { shortTitle: 'Dubai', state: 'Dubai', country: 'United Arab Emirates', lat: 25.2048, lon: 55.2708 },
  { shortTitle: 'Abu Dhabi', state: 'Abu Dhabi', country: 'United Arab Emirates', lat: 24.4539, lon: 54.3773 },
  { shortTitle: 'Singapore', country: 'Singapore', lat: 1.3521, lon: 103.8198 },
  { shortTitle: 'Kuala Lumpur', country: 'Malaysia', lat: 3.139, lon: 101.6869 },
  { shortTitle: 'Bangkok', country: 'Thailand', lat: 13.7563, lon: 100.5018 },
  { shortTitle: 'Tokyo', country: 'Japan', lat: 35.6762, lon: 139.6503 },
  { shortTitle: 'London', district: 'Greater London', state: 'England', country: 'United Kingdom', lat: 51.5072, lon: -0.1276 },
  { shortTitle: 'Manchester', district: 'Greater Manchester', state: 'England', country: 'United Kingdom', lat: 53.4808, lon: -2.2426 },
  { shortTitle: 'Birmingham', district: 'West Midlands', state: 'England', country: 'United Kingdom', lat: 52.4862, lon: -1.8904 },
  { shortTitle: 'New York City (Manhattan)', district: 'New York County', state: 'New York', country: 'United States', lat: 40.7831, lon: -73.9712 },
  { shortTitle: 'Brooklyn, New York', district: 'Kings County', state: 'New York', country: 'United States', lat: 40.6782, lon: -73.9442 },
  { shortTitle: 'Los Angeles', district: 'Los Angeles County', state: 'California', country: 'United States', lat: 34.0522, lon: -118.2437 },
  { shortTitle: 'San Francisco', district: 'San Francisco', state: 'California', country: 'United States', lat: 37.7749, lon: -122.4194 },
  { shortTitle: 'Chicago', district: 'Cook County', state: 'Illinois', country: 'United States', lat: 41.8781, lon: -87.6298 },
  { shortTitle: 'Houston', district: 'Harris County', state: 'Texas', country: 'United States', lat: 29.7604, lon: -95.3698 },
  { shortTitle: 'Toronto', state: 'Ontario', country: 'Canada', lat: 43.6532, lon: -79.3832 },
  { shortTitle: 'Vancouver', state: 'British Columbia', country: 'Canada', lat: 49.2827, lon: -123.1207 },
  { shortTitle: 'Sydney', state: 'New South Wales', country: 'Australia', lat: -33.8688, lon: 151.2093 },
  { shortTitle: 'Melbourne', state: 'Victoria', country: 'Australia', lat: -37.8136, lon: 144.9631 },
  { shortTitle: 'Auckland', country: 'New Zealand', lat: -36.8485, lon: 174.7633 },
  { shortTitle: 'Paris', state: 'Île-de-France', country: 'France', lat: 48.8566, lon: 2.3522 },
  { shortTitle: 'Berlin', state: 'Berlin', country: 'Germany', lat: 52.52, lon: 13.405 },
  { shortTitle: 'Munich', state: 'Bavaria', country: 'Germany', lat: 48.1351, lon: 11.582 },
  { shortTitle: 'Zurich', state: 'Zurich', country: 'Switzerland', lat: 47.3769, lon: 8.5417 },
  { shortTitle: 'Amsterdam', state: 'North Holland', country: 'Netherlands', lat: 52.3676, lon: 4.9041 },
  { shortTitle: 'Rome', state: 'Lazio', country: 'Italy', lat: 41.9028, lon: 12.4964 },
  { shortTitle: 'Madrid', state: 'Community of Madrid', country: 'Spain', lat: 40.4168, lon: -3.7038 },
  { shortTitle: 'Johannesburg', state: 'Gauteng', country: 'South Africa', lat: -26.2041, lon: 28.0473 },
  { shortTitle: 'Sao Paulo', state: 'São Paulo', country: 'Brazil', lat: -23.5505, lon: -46.6333 },
];

export function formatUtcOffsetLabel(offsetHours: number): string {
  const sign = offsetHours >= 0 ? '+' : '-';
  const abs = Math.abs(offsetHours);
  const h = Math.floor(abs);
  const m = Math.round((abs - h) * 60);
  return `UTC${sign}${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function resolveUtcOffsetFromIana(
  timeZone: string,
  dateOfBirth?: string,
  timeOfBirth?: string
): number {
  let probeMs = Date.now();
  const dateMatch = dateOfBirth ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateOfBirth.trim()) : null;
  if (dateMatch) {
    const timeMatch = timeOfBirth ? /^(\d{2}):(\d{2})$/.exec(timeOfBirth.trim()) : null;
    const yr = Number(dateMatch[1]);
    const mo = Number(dateMatch[2]) - 1;
    const da = Number(dateMatch[3]);
    const hr = timeMatch ? Number(timeMatch[1]) : 12;
    const mn = timeMatch ? Number(timeMatch[2]) : 0;
    probeMs = Date.UTC(yr, mo, da, hr, mn);
  }

  const readOffsetAt = (ms: number): number => {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone,
        timeZoneName: 'longOffset',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).formatToParts(new Date(ms));
      const tzPart = parts.find((p) => p.type === 'timeZoneName')?.value || '';
      if (tzPart === 'GMT' || tzPart === 'UTC') return 0;
      const m = /GMT([+-])(\d{1,2})(?::(\d{2}))?/.exec(tzPart);
      if (!m) return 0;
      const sign = m[1] === '-' ? -1 : 1;
      const hrs = Number(m[2]) || 0;
      const mins = Number(m[3]) || 0;
      return Number((sign * (hrs + mins / 60)).toFixed(2));
    } catch {
      return 0;
    }
  };

  // Two-pass adjustment accounts for local time vs UTC near DST transition hours
  const pass1 = readOffsetAt(probeMs);
  if (!dateMatch) return pass1;
  return readOffsetAt(probeMs - pass1 * 3600 * 1000);
}

export function lookupTimezoneByCoords(
  lat: number,
  lon: number,
  dateOfBirth?: string,
  timeOfBirth?: string
): { timeZone: string; utcOffsetHours: number; tzLabel: string } {
  let timeZone = 'UTC';
  try {
    const resolved = tzlookup(lat, lon);
    if (resolved && typeof resolved === 'string') {
      timeZone = resolved;
    }
  } catch {
    const approx = Math.round(lon / 15);
    return {
      timeZone: 'UTC',
      utcOffsetHours: approx,
      tzLabel: formatUtcOffsetLabel(approx),
    };
  }

  const utcOffsetHours = resolveUtcOffsetFromIana(timeZone, dateOfBirth, timeOfBirth);
  return {
    timeZone,
    utcOffsetHours,
    tzLabel: `${timeZone} (${formatUtcOffsetLabel(utcOffsetHours)})`,
  };
}

function buildHierarchyParts(parts: (string | undefined)[]): string {
  const unique: string[] = [];
  for (const part of parts) {
    const clean = part?.trim();
    if (clean && !unique.some((u) => u.toLowerCase() === clean.toLowerCase())) {
      unique.push(clean);
    }
  }
  return unique.join(' · ');
}

function seedToResult(
  seed: LocalPlaceSeed,
  dateOfBirth?: string,
  timeOfBirth?: string
): BirthPlaceResult {
  const tz = lookupTimezoneByCoords(seed.lat, seed.lon, dateOfBirth, timeOfBirth);
  const fullName = [seed.shortTitle, seed.state, seed.country]
    .filter(Boolean)
    .filter((v, idx, arr) => arr.findIndex((x) => x?.toLowerCase() === v?.toLowerCase()) === idx)
    .join(', ');
  return {
    id: `local-${seed.shortTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    name: fullName,
    shortTitle: seed.shortTitle,
    hierarchy: buildHierarchyParts([seed.district, seed.state, seed.country]),
    country: seed.country,
    state: seed.state,
    district: seed.district,
    lat: seed.lat,
    lon: seed.lon,
    timeZone: tz.timeZone,
    utcOffsetHours: tz.utcOffsetHours,
    tzLabel: tz.tzLabel,
    source: 'local',
  };
}

export function searchLocalBirthPlaces(
  query: string,
  dateOfBirth?: string,
  timeOfBirth?: string,
  limit = 12
): BirthPlaceResult[] {
  const clean = query.trim().toLowerCase();
  if (!clean) {
    return LOCAL_PLACE_SEEDS.slice(0, limit).map((s) =>
      seedToResult(s, dateOfBirth, timeOfBirth)
    );
  }

  const tokens = clean.split(/[\s,]+/).filter(Boolean);

  const scored: { seed: LocalPlaceSeed; score: number }[] = [];
  for (const seed of LOCAL_PLACE_SEEDS) {
    const haystack = [seed.shortTitle, seed.district, seed.state, seed.country]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    const matchesAll = tokens.every((t) => haystack.includes(t));
    if (!matchesAll) continue;

    let score = 0;
    const titleLow = seed.shortTitle.toLowerCase();
    if (titleLow === clean) score += 100;
    else if (titleLow.startsWith(clean)) score += 60;
    else if (titleLow.includes(tokens[0])) score += 35;
    else score += 15;

    scored.push({ seed, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored
    .slice(0, limit)
    .map((item) => seedToResult(item.seed, dateOfBirth, timeOfBirth));
}

export function normalizePhotonResults(
  data: unknown,
  dateOfBirth?: string,
  timeOfBirth?: string
): BirthPlaceResult[] {
  const features = Array.isArray((data as { features?: unknown[] })?.features)
    ? ((data as { features: Record<string, unknown>[] }).features)
    : [];
  const results: BirthPlaceResult[] = [];

  for (const feat of features) {
    const coords = (feat.geometry as { coordinates?: number[] })?.coordinates;
    const props = (feat.properties || {}) as Record<string, unknown>;
    if (!Array.isArray(coords) || coords.length < 2) continue;

    const lon = Number(coords[0]);
    const lat = Number(coords[1]);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;

    const primaryName = String(
      props.name || props.city || props.town || props.village || props.county || ''
    ).trim();
    const city = String(props.city || props.town || props.village || '').trim();
    const district = String(props.district || props.county || '').trim();
    const state = String(props.state || '').trim();
    const country = String(props.country || '').trim();
    if (!primaryName && !city && !country) continue;

    const shortTitle =
      city && primaryName && primaryName.toLowerCase() !== city.toLowerCase()
        ? `${primaryName}, ${city}`
        : primaryName || city || district || country;

    const fullName = buildHierarchyParts([shortTitle, state, country]).replace(/ · /g, ', ');
    const tz = lookupTimezoneByCoords(lat, lon, dateOfBirth, timeOfBirth);

    results.push({
      id: `photon-${String(props.osm_id || `${lat.toFixed(4)}-${lon.toFixed(4)}`)}`,
      name: fullName,
      shortTitle,
      hierarchy: buildHierarchyParts([district, state, country]),
      country,
      state: state || undefined,
      district: district || undefined,
      lat: Number(lat.toFixed(5)),
      lon: Number(lon.toFixed(5)),
      timeZone: tz.timeZone,
      utcOffsetHours: tz.utcOffsetHours,
      tzLabel: tz.tzLabel,
      source: 'photon',
    });
  }

  return results;
}

export function normalizeNominatimResults(
  data: unknown,
  dateOfBirth?: string,
  timeOfBirth?: string
): BirthPlaceResult[] {
  if (!Array.isArray(data)) return [];
  const results: BirthPlaceResult[] = [];

  for (const row of data as Record<string, unknown>[]) {
    const lat = Number(row.lat);
    const lon = Number(row.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;

    const addr = (row.address || {}) as Record<string, unknown>;
    const locality = String(
      row.name ||
        addr.suburb ||
        addr.neighbourhood ||
        addr.city_district ||
        addr.town ||
        addr.village ||
        addr.city ||
        ''
    ).trim();
    const city = String(
      addr.city || addr.town || addr.village || addr.municipality || ''
    ).trim();
    const district = String(
      addr.state_district || addr.county || ''
    ).trim();
    const state = String(addr.state || '').trim();
    const country = String(addr.country || '').trim();

    const shortTitle =
      city && locality && locality.toLowerCase() !== city.toLowerCase()
        ? `${locality}, ${city}`
        : locality || city || district || country;
    if (!shortTitle) continue;

    const fullName = buildHierarchyParts([shortTitle, state, country]).replace(/ · /g, ', ');
    const tz = lookupTimezoneByCoords(lat, lon, dateOfBirth, timeOfBirth);

    results.push({
      id: `nom-${String(row.place_id || `${lat.toFixed(4)}-${lon.toFixed(4)}`)}`,
      name: fullName,
      shortTitle,
      hierarchy: buildHierarchyParts([district, state, country]),
      country,
      state: state || undefined,
      district: district || undefined,
      lat: Number(lat.toFixed(5)),
      lon: Number(lon.toFixed(5)),
      timeZone: tz.timeZone,
      utcOffsetHours: tz.utcOffsetHours,
      tzLabel: tz.tzLabel,
      source: 'nominatim',
    });
  }

  return results;
}

export function normalizeOpenMeteoResults(
  data: unknown,
  dateOfBirth?: string,
  timeOfBirth?: string
): BirthPlaceResult[] {
  const rows = Array.isArray((data as { results?: unknown[] })?.results)
    ? ((data as { results: Record<string, unknown>[] }).results)
    : [];
  const results: BirthPlaceResult[] = [];

  for (const r of rows) {
    const lat = Number(r.latitude);
    const lon = Number(r.longitude);
    const name = String(r.name || '').trim();
    const state = String(r.admin1 || '').trim();
    const district = String(r.admin2 || '').trim();
    const country = String(r.country || '').trim();
    if (!name || !Number.isFinite(lat) || !Number.isFinite(lon)) continue;

    const iana =
      typeof r.timezone === 'string' && r.timezone.trim()
        ? r.timezone.trim()
        : lookupTimezoneByCoords(lat, lon, dateOfBirth, timeOfBirth).timeZone;
    const utcOffsetHours = resolveUtcOffsetFromIana(iana, dateOfBirth, timeOfBirth);
    const fullName = buildHierarchyParts([name, state, country]).replace(/ · /g, ', ');

    results.push({
      id: `om-${String(r.id || `${lat.toFixed(4)}-${lon.toFixed(4)}`)}`,
      name: fullName,
      shortTitle: name,
      hierarchy: buildHierarchyParts([district, state, country]),
      country,
      state: state || undefined,
      district: district || undefined,
      lat: Number(lat.toFixed(5)),
      lon: Number(lon.toFixed(5)),
      timeZone: iana,
      utcOffsetHours,
      tzLabel: `${iana} (${formatUtcOffsetLabel(utcOffsetHours)})`,
      source: 'open-meteo',
    });
  }

  return results;
}

export function mergeBirthPlaceResults(
  lists: BirthPlaceResult[][],
  maxResults = 14
): BirthPlaceResult[] {
  const merged: BirthPlaceResult[] = [];

  for (const list of lists) {
    for (const candidate of list) {
      const normalizedTitle = candidate.shortTitle.toLowerCase().replace(/[^a-z0-9]/g, '');
      const duplicate = merged.some((existing) => {
        const existingTitle = existing.shortTitle.toLowerCase().replace(/[^a-z0-9]/g, '');
        const closeCoords =
          Math.abs(existing.lat - candidate.lat) < 0.015 &&
          Math.abs(existing.lon - candidate.lon) < 0.015;
        return (
          (existingTitle === normalizedTitle && closeCoords) ||
          (Math.abs(existing.lat - candidate.lat) < 0.002 &&
            Math.abs(existing.lon - candidate.lon) < 0.002)
        );
      });
      if (!duplicate) {
        merged.push(candidate);
      }
      if (merged.length >= maxResults) {
        return merged;
      }
    }
  }

  return merged;
}
