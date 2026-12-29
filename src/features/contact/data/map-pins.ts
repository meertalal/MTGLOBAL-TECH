/**
 * Interactive map pins for the contact-page world map.
 *
 * Positions are percentages of the map image box, derived from an affine
 * fit against the baked pin locations in global-dark-map.webp
 * (x = 47.26 + 0.294*lon, y = 62.6 - 0.608*lat).
 * Names match the canonical country-market names.
 */
type MapPinCountry = {
  name: string;
  lon: number;
  lat: number;
  /** Optional percentage offset applied after the lon/lat fit, used to
      separate pins whose hit targets would otherwise overlap. */
  dx?: number;
  dy?: number;
};

const MAP_PIN_COUNTRIES: readonly MapPinCountry[] = [
  { name: "Canada", lon: -106, lat: 56 },
  { name: "United States (USA)", lon: -98, lat: 39 },
  { name: "Argentina", lon: -64, lat: -34 },
  { name: "Brazil", lon: -52, lat: -10 },
  { name: "Austria", lon: 14, lat: 47.5 },
  { name: "Belgium", lon: 4.5, lat: 50.8 },
  { name: "France", lon: 2.3, lat: 46.6 },
  { name: "Germany", lon: 10.4, lat: 51.2, dx: 1.6, dy: -0.9 },
  { name: "Ireland", lon: -8, lat: 53.3 },
  { name: "Luxembourg", lon: 6.1, lat: 49.8 },
  { name: "Netherlands", lon: 5.3, lat: 52.2, dx: -1.6, dy: 0.9 },
  { name: "Switzerland", lon: 8, lat: 46.8 },
  { name: "United Kingdom (UK)", lon: -1.5, lat: 54 },
  { name: "Denmark", lon: 10, lat: 56 },
  { name: "Finland", lon: 26, lat: 62 },
  { name: "Norway", lon: 8, lat: 61 },
  { name: "Sweden", lon: 15, lat: 60 },
  { name: "Morocco", lon: -7, lat: 31.8 },
  { name: "Bahrain", lon: 50.5, lat: 26 },
  { name: "Jordan", lon: 36, lat: 31 },
  { name: "Kuwait", lon: 47.5, lat: 29.3 },
  { name: "Oman", lon: 57.4, lat: 21 },
  { name: "Qatar", lon: 51.2, lat: 25.3 },
  { name: "Saudi Arabia", lon: 45, lat: 24 },
  { name: "UAE", lon: 54, lat: 24 },
  { name: "Hong Kong", lon: 114.2, lat: 22.3 },
  { name: "Singapore", lon: 103.8, lat: 1.35 },
  { name: "Australia", lon: 134, lat: -25 },
  { name: "New Zealand", lon: 172, lat: -41 },
];

const PIN_X_BASE = 47.26;
const PIN_X_SCALE = 0.294;
const PIN_Y_BASE = 62.6;
const PIN_Y_SCALE = -0.608;

export const mapPins = MAP_PIN_COUNTRIES.map(({ name, lon, lat, dx = 0, dy = 0 }) => ({
  name,
  x: PIN_X_BASE + lon * PIN_X_SCALE + dx,
  y: PIN_Y_BASE + lat * PIN_Y_SCALE + dy,
}));
