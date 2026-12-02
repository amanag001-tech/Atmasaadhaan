import React, { useState } from 'react';
import {
  CheckCircle2,
  Compass,
  FileDown,
  Flame,
  Globe,
  Loader2,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  BirthChartData,
  formatDegMin,
  norm360,
  PlanetaryPosition,
  ZODIAC_SIGNS,
} from '../utils/astrologyChart';
import { generateAndDownloadBirthChartPdf } from '../utils/birthChartPdf';
import { BIRTH_CHART_LANGUAGE_OPTIONS } from '../utils/birthChartTranslations';

interface BirthChartPreviewProps {
  chart: BirthChartData | null;
  seekerName?: string;
  seekerGender?: string;
}

type ChartTab = 'vedic' | 'lalkitab' | 'western';

/**
 * Coordinates (x, y) inside a 400x400 North Indian diamond Kundali SVG
 * for houses 1..12 counter-clockwise starting from top center diamond.
 */
const DIAMOND_HOUSE_CENTERS: Record<
  number,
  { x: number; y: number; signX: number; signY: number }
> = {
  1: { x: 200, y: 112, signX: 200, signY: 72 },
  2: { x: 100, y: 54, signX: 100, signY: 28 },
  3: { x: 46, y: 102, signX: 24, signY: 102 },
  4: { x: 105, y: 202, signX: 62, signY: 202 },
  5: { x: 46, y: 300, signX: 24, signY: 300 },
  6: { x: 100, y: 350, signX: 100, signY: 378 },
  7: { x: 200, y: 294, signX: 200, signY: 334 },
  8: { x: 300, y: 350, signX: 300, signY: 378 },
  9: { x: 354, y: 300, signX: 376, signY: 300 },
  10: { x: 295, y: 202, signX: 338, signY: 202 },
  11: { x: 354, y: 102, signX: 376, signY: 102 },
  12: { x: 300, y: 54, signX: 300, signY: 28 },
};

const NorthIndianDiamondSvg: React.FC<{
  houses: {
    house: number;
    signNumber: number;
    planets: PlanetaryPosition[];
  }[];
  centerBadge: string;
}> = ({ houses, centerBadge }) => {
  return (
    <svg
      viewBox="0 0 400 400"
      className="w-full max-w-[360px] mx-auto rounded-2xl bg-[#16110c] border border-amber-500/35 shadow-inner"
      role="img"
      aria-label={`${centerBadge} 12-house chart`}
    >
      {/* Outer square */}
      <rect
        x="10"
        y="10"
        width="380"
        height="380"
        fill="#19130d"
        stroke="#d6a84a"
        strokeWidth="1.6"
        rx="8"
      />
      {/* Diagonal cross lines */}
      <line x1="10" y1="10" x2="390" y2="390" stroke="#d6a84a" strokeOpacity="0.55" strokeWidth="1.2" />
      <line x1="390" y1="10" x2="10" y2="390" stroke="#d6a84a" strokeOpacity="0.55" strokeWidth="1.2" />
      {/* Inner diamond */}
      <polygon
        points="200,10 390,200 200,390 10,200"
        fill="none"
        stroke="#d6a84a"
        strokeWidth="1.4"
      />

      {houses.map((h) => {
        const pos = DIAMOND_HOUSE_CENTERS[h.house];
        const planetText = h.planets.map((p) => p.abbr).join(' ');
        return (
          <g key={h.house}>
            <text
              x={pos.signX}
              y={pos.signY}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#a38d67"
              fontSize="11"
              fontFamily="monospace"
            >
              {h.house === 1 ? `Lg·${h.signNumber}` : h.signNumber}
            </text>
            {planetText && (
              <text
                x={pos.x}
                y={pos.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#f6cf78"
                fontSize="12.5"
                fontWeight="700"
                fontFamily="system-ui, sans-serif"
              >
                {planetText}
              </text>
            )}
          </g>
        );
      })}

      {/* Subtle top badge */}
      <text
        x="200"
        y="200"
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#d6a84a"
        fillOpacity="0.28"
        fontSize="10"
        fontWeight="700"
        letterSpacing="1.6"
      >
        {centerBadge}
      </text>
    </svg>
  );
};

const WesternNatalWheelSvg: React.FC<{
  chart: BirthChartData;
}> = ({ chart }) => {
  const cx = 200;
  const cy = 200;
  const outerR = 178;
  const signRingR = 142;
  const innerR = 72;
  const ascTropical =
    chart.western.risingSign.index * 30 + chart.western.risingDegree;

  /** Maps tropical ecliptic degree so Ascendant is on left horizon (180 deg SVG angle) and zodiac goes counter-clockwise visually downward->right->top */
  const degToSvgRad = (lonDeg: number) => {
    const rel = norm360(lonDeg - ascTropical);
    // 180 deg is 9 o'clock; subtracting rel moves counter-clockwise around wheel in screen coords (Wait: in SVG +y is down, so 180 - rel moves clockwise upward -> MC at top? Wait: 9 o'clock is 180°, 6 o'clock is 90°, 3 o'clock is 0°, 12 o'clock is 270°. Counter-clockwise from 9 o'clock (180°) goes to 6 o'clock (90°) -> angle = 180 - rel!)
    return ((180 - rel) * Math.PI) / 180;
  };

  return (
    <svg
      viewBox="0 0 400 400"
      className="w-full max-w-[360px] mx-auto rounded-full bg-[#15110d] border border-amber-500/35 shadow-inner"
      role="img"
      aria-label="Western Tropical Natal Birth Chart Wheel"
    >
      <circle cx={cx} cy={cy} r={outerR} fill="#18130e" stroke="#d6a84a" strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r={signRingR} fill="none" stroke="#d6a84a" strokeOpacity="0.55" strokeWidth="1.2" />
      <circle cx={cx} cy={cy} r={innerR} fill="#120e0a" stroke="#d6a84a" strokeOpacity="0.4" strokeWidth="1" />

      {/* 12 Tropical Zodiac Sign Cusps */}
      {ZODIAC_SIGNS.map((sign) => {
        const startLon = sign.index * 30;
        const midLon = startLon + 15;
        const a1 = degToSvgRad(startLon);
        const aMid = degToSvgRad(midLon);
        const x1 = cx + signRingR * Math.cos(a1);
        const y1 = cy + signRingR * Math.sin(a1);
        const x2 = cx + outerR * Math.cos(a1);
        const y2 = cy + outerR * Math.sin(a1);
        const lx = cx + ((signRingR + outerR) / 2) * Math.cos(aMid);
        const ly = cy + ((signRingR + outerR) / 2) * Math.sin(aMid);

        // House lines from inner ring to sign ring
        const hx1 = cx + innerR * Math.cos(a1);
        const hy1 = cy + innerR * Math.sin(a1);

        return (
          <g key={sign.index}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#d6a84a" strokeOpacity="0.45" strokeWidth="1" />
            <line x1={hx1} y1={hy1} x2={x1} y2={y1} stroke="#d6a84a" strokeOpacity="0.16" strokeWidth="0.9" />
            <text
              x={lx}
              y={ly}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#e2c483"
              fontSize="10"
              fontWeight="700"
              fontFamily="monospace"
            >
              {sign.shortWestern.toUpperCase()}
            </text>
          </g>
        );
      })}

      {/* Horizon ASC-DSC line */}
      <line x1={cx - outerR} y1={cy} x2={cx - innerR} y2={cy} stroke="#6fd3a7" strokeWidth="1.8" />
      <text x={cx - signRingR + 18} y={cy - 10} fill="#6fd3a7" fontSize="9.5" fontWeight="700">
        ASC
      </text>

      {/* Planets plotted along wheel */}
      {chart.western.planets.map((p, idx) => {
        const rad = degToSvgRad(p.tropicalLongitude);
        const radius = idx % 2 === 0 ? 116 : 95;
        const px = cx + radius * Math.cos(rad);
        const py = cy + radius * Math.sin(rad);
        return (
          <g key={p.planet}>
            <circle cx={px} cy={py} r="10.5" fill="#2a2015" stroke="#f6cf78" strokeWidth="1" />
            <text
              x={px}
              y={py + 0.5}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#f6cf78"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="monospace"
            >
              {p.abbr}
            </text>
          </g>
        );
      })}

      {/* Inner Big-Three Emblem */}
      <text
        x={cx}
        y={cy - 14}
        textAnchor="middle"
        fill="#f6cf78"
        fontSize="10"
        fontWeight="700"
      >
        ☉ {chart.western.sunSign.shortWestern} · ☽ {chart.western.moonSign.shortWestern}
      </text>
      <text
        x={cx}
        y={cy + 4}
        textAnchor="middle"
        fill="#6fd3a7"
        fontSize="10"
        fontWeight="700"
      >
        ASC {chart.western.risingSign.western}
      </text>
      <text
        x={cx}
        y={cy + 20}
        textAnchor="middle"
        fill="#a38d67"
        fontSize="8.5"
      >
        TROPICAL WHEEL
      </text>
    </svg>
  );
};

export const BirthChartPreview: React.FC<BirthChartPreviewProps> = ({
  chart,
  seekerName,
  seekerGender,
}) => {
  const [activeTab, setActiveTab] = useState<ChartTab>('vedic');
  const [pdfLang, setPdfLang] = useState<string>('en');
  const [customLanguage, setCustomLanguage] = useState<string>('');
  const [pdfGenerating, setPdfGenerating] = useState<boolean>(false);
  const [pdfFeedback, setPdfFeedback] = useState<string>('');
  const [pdfError, setPdfError] = useState<string>('');

  const handleDownloadPdf = async () => {
    if (!chart) return;
    setPdfError('');
    setPdfFeedback('');
    if (pdfLang === 'custom' && !customLanguage.trim()) {
      setPdfError('Please enter your preferred language name before downloading the PDF.');
      return;
    }

    setPdfGenerating(true);
    try {
      const result = await generateAndDownloadBirthChartPdf({
        chart,
        langCode: pdfLang,
        customLanguageName: customLanguage.trim() || undefined,
        seekerName,
        seekerGender,
      });
      setPdfFeedback(`PDF downloaded (${result.languageLabel}): ${result.filename}`);
    } catch {
      setPdfError('Could not generate the Birth Chart PDF. Please try again.');
    } finally {
      setPdfGenerating(false);
    }
  };

  if (!chart) {
    return (
      <div
        data-testid="astrology-chart-placeholder"
        className="rounded-2xl bg-surface-container-low border border-dashed border-primary/35 p-6 text-center flex flex-col items-center gap-2"
      >
        <Compass className="w-7 h-7 text-primary/70" />
        <h3 className="font-serif text-lg font-semibold text-on-surface">
          Live Birth Chart Generator (Vedic · Lal-Kitab · Western)
        </h3>
        <p className="text-xs text-on-surface-variant max-w-lg leading-relaxed">
          Enter your <strong className="text-on-surface">Date of Birth</strong>,{' '}
          <strong className="text-on-surface">Exact Time of Birth</strong>, and{' '}
          <strong className="text-on-surface">Place of Birth</strong> above to immediately generate your live{' '}
          <strong className="text-primary">Lal-Kitab</strong>,{' '}
          <strong className="text-primary">Vedic Kundali</strong>, and{' '}
          <strong className="text-primary">Western Birth Chart</strong> right here.
        </p>
      </div>
    );
  }

  return (
    <div
      data-testid="astrology-birth-chart-preview"
      className="rounded-2xl bg-surface-container-low border border-primary/35 p-5 sm:p-6 flex flex-col gap-5 shadow-lg"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-outline-variant/20 pb-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-secondary inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Live Multi-Tradition Birth Chart Preview
          </span>
          <h3 className="font-serif text-2xl font-semibold text-on-surface mt-0.5">
            Vedic, Lal-Kitab &amp; Western Birth Chart
          </h3>
          <p className="text-[11px] text-on-surface-variant mt-1">
            {chart.inputSummary.dateOfBirth} · {chart.inputSummary.timeOfBirth} ·{' '}
            {chart.inputSummary.placeOfBirth} (Lat {chart.inputSummary.latitude.toFixed(2)}°, Lon{' '}
            {chart.inputSummary.longitude.toFixed(2)}° · UTC
            {chart.inputSummary.utcOffsetHours >= 0 ? '+' : ''}
            {chart.inputSummary.utcOffsetHours}) · Lahiri Ayanamsa {chart.ayanamsaDeg}°
          </p>
        </div>

        {/* Chart Tradition Tabs */}
        <div className="flex items-center gap-1 p-1 bg-surface-container rounded-xl border border-outline-variant/25">
          <button
            type="button"
            data-testid="chart-tab-vedic"
            onClick={() => setActiveTab('vedic')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              activeTab === 'vedic'
                ? 'bg-primary-container text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Vedic Kundali
          </button>
          <button
            type="button"
            data-testid="chart-tab-lalkitab"
            onClick={() => setActiveTab('lalkitab')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              activeTab === 'lalkitab'
                ? 'bg-primary-container text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Lal-Kitab Chart
          </button>
          <button
            type="button"
            data-testid="chart-tab-western"
            onClick={() => setActiveTab('western')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              activeTab === 'western'
                ? 'bg-primary-container text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Western Chart
          </button>
        </div>
      </div>

      {/* Download Birth Chart PDF in Any Language */}
      <div
        data-testid="chart-pdf-toolbar"
        className="rounded-xl bg-surface-container border border-outline-variant/25 px-3.5 py-3 flex flex-col gap-2.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface">
            <Globe className="w-4 h-4 text-primary shrink-0" />
            <span>Download Full Birth Chart (PDF) in Any Language</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <select
              aria-label="Chart PDF Language"
              data-testid="chart-pdf-language-select"
              value={pdfLang}
              onChange={(e) => {
                setPdfLang(e.target.value);
                setPdfFeedback('');
                setPdfError('');
              }}
              className="px-3 py-1.5 rounded-lg bg-surface-container-low border border-outline-variant/30 text-xs text-on-surface focus:outline-none focus:border-primary"
            >
              <optgroup label="Global Languages">
                {BIRTH_CHART_LANGUAGE_OPTIONS.filter((l) => l.group === 'Global Languages').map(
                  (lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.nativeName === lang.englishName
                        ? lang.englishName
                        : `${lang.nativeName} (${lang.englishName})`}
                    </option>
                  )
                )}
              </optgroup>
              <optgroup label="Indian Languages">
                {BIRTH_CHART_LANGUAGE_OPTIONS.filter((l) => l.group === 'Indian Languages').map(
                  (lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.nativeName} ({lang.englishName})
                    </option>
                  )
                )}
              </optgroup>
              <optgroup label="Custom">
                <option value="custom">Other / Any Language...</option>
              </optgroup>
            </select>

            {pdfLang === 'custom' && (
              <input
                type="text"
                data-testid="chart-pdf-custom-language"
                aria-label="Enter any language name"
                value={customLanguage}
                onChange={(e) => {
                  setCustomLanguage(e.target.value);
                  setPdfError('');
                }}
                placeholder="Type any language (e.g., Italian, Thai, Swahili)..."
                className="px-3 py-1.5 rounded-lg bg-surface-container-low border border-outline-variant/30 text-xs text-on-surface focus:outline-none focus:border-primary min-w-[210px]"
              />
            )}

            <button
              type="button"
              data-testid="chart-pdf-download-btn"
              disabled={pdfGenerating}
              onClick={handleDownloadPdf}
              className="px-3.5 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-bold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-1.5 disabled:opacity-60"
            >
              {pdfGenerating ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Preparing PDF...</span>
                </>
              ) : (
                <>
                  <FileDown className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </>
              )}
            </button>
          </div>
        </div>

        {pdfFeedback && (
          <p
            data-testid="chart-pdf-status"
            className="text-[11px] text-tertiary font-semibold inline-flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>{pdfFeedback}</span>
          </p>
        )}
        {pdfError && (
          <p
            role="alert"
            data-testid="chart-pdf-error"
            className="text-[11px] text-error font-semibold"
          >
            {pdfError}
          </p>
        )}
      </div>

      {activeTab === 'vedic' && (
        <div
          data-testid="chart-panel-vedic"
          className="flex flex-col gap-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            <div className="sm:col-span-6 flex justify-center">
              <NorthIndianDiamondSvg
                centerBadge="VEDIC JANMA KUNDALI"
                houses={chart.vedic.houses.map((h) => ({
                  house: h.house,
                  signNumber: h.sign.index + 1,
                  planets: h.planets,
                }))}
              />
            </div>

            <div className="sm:col-span-6 flex flex-col gap-2.5 text-xs">
              <div className="rounded-xl bg-surface-container p-3 border border-outline-variant/20 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-on-surface-variant block">
                    Lagna (Ascendant)
                  </span>
                  <strong className="text-sm text-primary block mt-0.5">
                    {chart.vedic.ascendantSign.vedic}
                  </strong>
                </div>
                <span className="text-xs font-mono text-on-surface-variant tabular-nums">
                  {formatDegMin(chart.vedic.ascendantDegree)}
                </span>
              </div>

              <div className="rounded-xl bg-surface-container p-3 border border-outline-variant/20 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-on-surface-variant block">
                    Moon Rashi &amp; Nakshatra
                  </span>
                  <strong className="text-sm text-secondary block mt-0.5">
                    {chart.vedic.moonSign.vedic}
                  </strong>
                </div>
                <span className="text-[11px] text-on-surface-variant text-right">
                  {chart.vedic.moonNakshatra} · P{chart.vedic.moonPada}
                </span>
              </div>

              <div className="rounded-xl bg-surface-container p-3 border border-outline-variant/20 flex items-center justify-between gap-2">
                <span className="text-[11px] text-on-surface-variant">
                  Birth Balance Mahadasha
                </span>
                <strong className="text-tertiary tabular-nums">
                  {chart.vedic.birthMahadashaLord} ·{' '}
                  {chart.vedic.birthMahadashaRemainingYears} yrs
                </strong>
              </div>
            </div>
          </div>

          <div className="w-full overflow-x-auto rounded-xl bg-surface-container/60 border border-outline-variant/15 p-3">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-outline-variant/25 text-[10px] uppercase tracking-wider text-on-surface-variant">
                  <th className="py-2 pr-3">Graha</th>
                  <th className="py-2 px-2">H</th>
                  <th className="py-2 px-2">Rashi / Sign</th>
                  <th className="py-2 px-2">Deg</th>
                  <th className="py-2 px-2">Nakshatra</th>
                  <th className="py-2 pl-2 text-right">Dignity</th>
                </tr>
              </thead>
              <tbody>
                {chart.vedic.planets.map((p) => (
                  <tr
                    key={p.planet}
                    className="border-b border-outline-variant/10 last:border-b-0 text-on-surface"
                  >
                    <td className="py-2 pr-3 font-semibold text-primary whitespace-nowrap">
                      {p.planet}
                    </td>
                    <td className="py-2 px-2 tabular-nums whitespace-nowrap">H{p.vedicHouse}</td>
                    <td className="py-2 px-2 whitespace-nowrap">{p.vedicSign.western}</td>
                    <td className="py-2 px-2 tabular-nums font-mono text-[11px] whitespace-nowrap">
                      {formatDegMin(p.vedicDegreeInSign)}
                    </td>
                    <td className="py-2 px-2 text-on-surface-variant whitespace-nowrap">
                      {p.nakshatra} · P{p.pada}
                    </td>
                    <td className="py-2 pl-2 text-right whitespace-nowrap">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded inline-block ${
                          p.vedicDignity === 'Exalted' ||
                          p.vedicDignity === 'Own Sign'
                            ? 'bg-tertiary/15 text-tertiary'
                            : p.vedicDignity === 'Debilitated'
                            ? 'bg-error/15 text-error'
                            : 'bg-surface-container text-on-surface-variant'
                        }`}
                      >
                        {p.vedicDignity}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'lalkitab' && (
        <div
          data-testid="chart-panel-lalkitab"
          className="flex flex-col gap-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            <div className="sm:col-span-6 flex justify-center">
              <NorthIndianDiamondSvg
                centerBadge="LAL-KITAB BHAV CHALIT"
                houses={chart.lalKitab.houses.map((h) => ({
                  house: h.house,
                  signNumber: h.house,
                  planets: h.planets,
                }))}
              />
            </div>
            <div className="sm:col-span-6 rounded-xl bg-surface-container p-4 border border-outline-variant/20 text-xs flex flex-col gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-secondary inline-flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5" />
                Lal-Kitab Karmic Focus Houses
              </span>
              <p className="text-sm text-on-surface font-semibold">
                {chart.lalKitab.karmicFocusHouses.length > 0
                  ? chart.lalKitab.karmicFocusHouses
                      .map((h) => `House ${h}`)
                      .join(' · ')
                  : 'Balanced Pakka Ghar Alignment'}
              </p>
              <span className="text-xs text-on-surface-variant leading-relaxed">
                Lal-Kitab evaluates planets by fixed House 1–12 Pakka Ghar &amp; Karmic Rin indicators. Full customized Upay remedies are prescribed live in your session.
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {chart.lalKitab.planets.map((p) => (
              <div
                key={p.planet}
                className="rounded-xl bg-surface-container p-3 border border-outline-variant/15 flex flex-col gap-1 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-on-surface">
                    <span className="text-primary">{p.planet}</span> in House{' '}
                    {p.lalKitabHouse}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded shrink-0 ${
                      p.lalKitabStatus === 'Pakka Ghar' ||
                      p.lalKitabStatus === 'Exalted House'
                        ? 'bg-tertiary/15 text-tertiary'
                        : p.lalKitabStatus === 'Debilitated House'
                        ? 'bg-error/15 text-error'
                        : 'bg-primary/15 text-primary'
                    }`}
                  >
                    {p.lalKitabStatus}
                  </span>
                </div>
                <p className="text-[11px] text-on-surface-variant leading-relaxed">
                  {p.lalKitabNote}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'western' && (
        <div
          data-testid="chart-panel-western"
          className="flex flex-col gap-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            <div className="sm:col-span-6 flex justify-center">
              <WesternNatalWheelSvg chart={chart} />
            </div>

            <div className="sm:col-span-6 flex flex-col gap-2.5 text-xs">
              <div className="grid grid-cols-1 gap-2">
                <div className="rounded-xl bg-surface-container px-3.5 py-2.5 border border-outline-variant/20 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-on-surface-variant inline-flex items-center gap-1.5">
                    <Sun className="w-3.5 h-3.5 text-primary" /> Sun Sign
                  </span>
                  <strong className="text-sm text-primary">
                    {chart.western.sunSign.western}
                  </strong>
                </div>
                <div className="rounded-xl bg-surface-container px-3.5 py-2.5 border border-outline-variant/20 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-on-surface-variant inline-flex items-center gap-1.5">
                    <Moon className="w-3.5 h-3.5 text-secondary" /> Moon Sign
                  </span>
                  <strong className="text-sm text-secondary">
                    {chart.western.moonSign.western}
                  </strong>
                </div>
                <div className="rounded-xl bg-surface-container px-3.5 py-2.5 border border-outline-variant/20 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-on-surface-variant">
                    Rising (ASC)
                  </span>
                  <strong className="text-sm text-tertiary">
                    {chart.western.risingSign.western}
                  </strong>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {(['Fire', 'Earth', 'Air', 'Water'] as const).map((el) => (
                  <div
                    key={el}
                    className="rounded-lg bg-surface-container px-3 py-2 border border-outline-variant/15 flex items-center justify-between"
                  >
                    <span className="text-[10px] uppercase tracking-wider text-on-surface-variant">
                      {el}
                    </span>
                    <strong className="text-on-surface tabular-nums">
                      {chart.western.elements[el]}
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full overflow-x-auto rounded-xl bg-surface-container/60 border border-outline-variant/15 p-3">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-outline-variant/25 text-[10px] uppercase tracking-wider text-on-surface-variant">
                  <th className="py-2 pr-3">Planet</th>
                  <th className="py-2 px-2">Tropical Sign</th>
                  <th className="py-2 px-2">Degree</th>
                  <th className="py-2 px-2">Element</th>
                  <th className="py-2 pl-2 text-right">Modality</th>
                </tr>
              </thead>
              <tbody>
                {chart.western.planets.map((p) => (
                  <tr
                    key={p.planet}
                    className="border-b border-outline-variant/10 last:border-b-0 text-on-surface"
                  >
                    <td className="py-2 pr-3 font-semibold text-primary whitespace-nowrap">
                      {p.planet}
                    </td>
                    <td className="py-2 px-2 whitespace-nowrap">{p.tropicalSign.western}</td>
                    <td className="py-2 px-2 font-mono text-[11px] tabular-nums whitespace-nowrap">
                      {formatDegMin(p.tropicalDegreeInSign)}
                    </td>
                    <td className="py-2 px-2 text-on-surface-variant whitespace-nowrap">
                      {p.tropicalSign.element}
                    </td>
                    <td className="py-2 pl-2 text-right text-on-surface-variant whitespace-nowrap">
                      {p.tropicalSign.modality}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <p className="text-[11px] text-on-surface-variant border-t border-outline-variant/15 pt-3">
        Your complete Vedic, Lal-Kitab &amp; Western birth chart summary is automatically attached to your booking and sent to{' '}
        <strong className="text-on-surface">atmasaadhaan@gmail.com</strong> upon submission so Chandra Prakash Kediya can prepare personalized karmic remedies prior to your consultation.
      </p>
    </div>
  );
};
