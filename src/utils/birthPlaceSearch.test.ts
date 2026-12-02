import assert from 'node:assert/strict';
import test from 'node:test';
import {
  lookupTimezoneByCoords,
  mergeBirthPlaceResults,
  normalizeNominatimResults,
  normalizeOpenMeteoResults,
  normalizePhotonResults,
  resolveUtcOffsetFromIana,
  searchLocalBirthPlaces,
} from './birthPlaceSearch';

test('lookupTimezoneByCoords resolves worldwide coordinates to IANA timezone and historical DST offset', () => {
  // Behala, Kolkata -> Asia/Kolkata (+5.5)
  const kolkataTz = lookupTimezoneByCoords(22.5016, 88.3209, '1990-08-15', '14:35');
  assert.equal(kolkataTz.timeZone, 'Asia/Kolkata');
  assert.equal(kolkataTz.utcOffsetHours, 5.5);

  // Kathmandu, Nepal -> Asia/Kathmandu (+5.75)
  const nepalTz = lookupTimezoneByCoords(27.7172, 85.324, '1995-03-10', '09:15');
  assert.equal(nepalTz.timeZone, 'Asia/Kathmandu');
  assert.equal(nepalTz.utcOffsetHours, 5.75);

  // Brooklyn, New York: Winter (EST = -5) vs Summer (EDT = -4)
  const nyWinter = resolveUtcOffsetFromIana('America/New_York', '1992-01-15', '10:00');
  const nySummer = resolveUtcOffsetFromIana('America/New_York', '1992-07-15', '10:00');
  assert.equal(nyWinter, -5);
  assert.equal(nySummer, -4);

  // London, UK: Winter (GMT = 0) vs Summer (BST = +1)
  const lonWinter = resolveUtcOffsetFromIana('Europe/London', '1992-01-15', '10:00');
  const lonSummer = resolveUtcOffsetFromIana('Europe/London', '1992-07-15', '10:00');
  assert.equal(lonWinter, 0);
  assert.equal(lonSummer, 1);
});

test('searchLocalBirthPlaces distinguishes specific neighborhoods in Kolkata with distinct coordinates', () => {
  const kolkataPlaces = searchLocalBirthPlaces('Kolkata', '1990-08-15', '14:35', 20);
  const saltLake = kolkataPlaces.find((p) => p.shortTitle.includes('Salt Lake'));
  const behala = kolkataPlaces.find((p) => p.shortTitle.includes('Behala'));
  assert.ok(saltLake);
  assert.ok(behala);
  assert.notEqual(saltLake.lat, behala.lat);
  assert.notEqual(saltLake.lon, behala.lon);
  assert.equal(saltLake.timeZone, 'Asia/Kolkata');
});

test('normalizers parse Photon, Nominatim, and Open-Meteo responses and merge without losing distinct areas', () => {
  const photon = normalizePhotonResults(
    {
      features: [
        {
          geometry: { coordinates: [88.41692, 22.59042] },
          properties: {
            osm_id: 1,
            name: 'Bidhannagar',
            city: 'Bidhannagar',
            county: 'North 24 Parganas',
            state: 'West Bengal',
            country: 'India',
          },
        },
      ],
    },
    '1990-08-15',
    '14:35'
  );
  assert.equal(photon.length, 1);
  assert.equal(photon[0].timeZone, 'Asia/Kolkata');
  assert.equal(photon[0].utcOffsetHours, 5.5);

  const nominatim = normalizeNominatimResults(
    [
      {
        place_id: 99,
        lat: '22.50157',
        lon: '88.32094',
        name: 'Behala',
        address: {
          suburb: 'Behala',
          city: 'Kolkata',
          state_district: 'Kolkata',
          state: 'West Bengal',
          country: 'India',
        },
      },
    ],
    '1990-08-15',
    '14:35'
  );
  assert.equal(nominatim.length, 1);
  assert.match(nominatim[0].shortTitle, /Behala/);
  assert.equal(nominatim[0].utcOffsetHours, 5.5);

  const openMeteo = normalizeOpenMeteoResults(
    {
      results: [
        {
          id: 5128581,
          name: 'New York',
          latitude: 40.71427,
          longitude: -74.00597,
          admin1: 'New York',
          admin2: 'New York County',
          country: 'United States',
          timezone: 'America/New_York',
        },
      ],
    },
    '1990-07-15',
    '14:35'
  );
  assert.equal(openMeteo.length, 1);
  assert.equal(openMeteo[0].utcOffsetHours, -4);

  const merged = mergeBirthPlaceResults([photon, nominatim, openMeteo]);
  assert.equal(merged.length, 3);
});
