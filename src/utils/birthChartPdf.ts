import { jsPDF } from 'jspdf';
import {
  BirthChartData,
  formatDegMin,
  norm360,
  PlanetaryPosition,
  ZODIAC_SIGNS,
} from './astrologyChart';
import {
  AstrologyChartTranslationBundle,
  buildBirthChartPdfFilename,
  getBuiltinChartTranslationBundle,
  PlanetKey,
  ZodiacSignKey,
} from './birthChartTranslations';
import { formatUtcOffsetLabel } from './birthPlaceSearch';

const PAGE_W = 1240;
const PAGE_H = 1754;
const MARGIN_X = 74;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

const PALETTE = {
  bg: '#fdfaf3',
  cardBg: '#f6efe0',
  darkPanel: '#1a140f',
  ink: '#1e1610',
  muted: '#5f5244',
  gold: '#b8821d',
  goldLight: '#f3cf7d',
  terracotta: '#8e3b1d',
  sage: '#2d6a4f',
  border: '#d8c8a8',
};

const FONT_STACK =
  '"Noto Sans", "Noto Sans Devanagari", "Noto Sans Bengali", "Noto Sans Tamil", "Noto Sans Telugu", "Noto Sans Gujarati", "Noto Sans Kannada", "Noto Sans Malayalam", "Noto Sans Gurmukhi", "Noto Sans Oriya", "Noto Sans Arabic", "Plus Jakarta Sans", system-ui, sans-serif';

const DIAMOND_HOUSE_POS: Record<
  number,
  { x: number; y: number; signX: number; signY: number }
> = {
  1: { x: 210, y: 118, signX: 210, signY: 72 },
  2: { x: 105, y: 56, signX: 105, signY: 28 },
  3: { x: 48, y: 105, signX: 22, signY: 105 },
  4: { x: 112, y: 210, signX: 64, signY: 210 },
  5: { x: 48, y: 315, signX: 22, signY: 315 },
  6: { x: 105, y: 366, signX: 105, signY: 394 },
  7: { x: 210, y: 304, signX: 210, signY: 350 },
  8: { x: 315, y: 366, signX: 315, signY: 394 },
  9: { x: 372, y: 315, signX: 398, signY: 315 },
  10: { x: 308, y: 210, signX: 356, signY: 210 },
  11: { x: 372, y: 105, signX: 398, signY: 105 },
  12: { x: 315, y: 56, signX: 315, signY: 28 },
};

function createCanvasPage(): {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
} {
  const canvas = document.createElement('canvas');
  canvas.width = PAGE_W;
  canvas.height = PAGE_H;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = PALETTE.bg;
  ctx.fillRect(0, 0, PAGE_W, PAGE_H);
  return { canvas, ctx };
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill?: string,
  stroke?: string,
  lineWidth = 1.5
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  align: CanvasTextAlign = 'left'
): number {
  const words = text.split(/\s+/);
  let line = '';
  let currY = y;
  ctx.textAlign = align;
  for (let i = 0; i < words.length; i += 1) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currY);
      line = words[i];
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currY);
    currY += lineHeight;
  }
  return currY;
}

function drawPageHeaderAndBorder(
  ctx: CanvasRenderingContext2D,
  bundle: AstrologyChartTranslationBundle,
  pageNum: number,
  totalPages: number
): number {
  ctx.direction = bundle.dir;
  // Subtle double sacred page frame
  drawRoundedRect(ctx, 32, 32, PAGE_W - 64, PAGE_H - 64, 18, undefined, PALETTE.gold, 2);
  drawRoundedRect(ctx, 42, 42, PAGE_W - 84, PAGE_H - 84, 14, undefined, PALETTE.border, 1);

  // Header band
  drawRoundedRect(ctx, MARGIN_X, 66, CONTENT_W, 122, 16, PALETTE.darkPanel, PALETTE.gold, 1.5);

  const isRtl = bundle.dir === 'rtl';
  const titleX = isRtl ? MARGIN_X + CONTENT_W - 28 : MARGIN_X + 28;
  const badgeX = isRtl ? MARGIN_X + 28 : MARGIN_X + CONTENT_W - 28;
  const titleAlign: CanvasTextAlign = isRtl ? 'right' : 'left';
  const badgeAlign: CanvasTextAlign = isRtl ? 'left' : 'right';

  ctx.textAlign = titleAlign;
  ctx.fillStyle = PALETTE.goldLight;
  ctx.font = `700 17px ${FONT_STACK}`;
  ctx.fillText(bundle.brandTagline, titleX, 102, CONTENT_W - 240);

  ctx.fillStyle = '#fff9ee';
  ctx.font = `700 28px ${FONT_STACK}`;
  ctx.fillText(bundle.reportTitle, titleX, 140, CONTENT_W - 240);

  ctx.fillStyle = '#d9cbb3';
  ctx.font = `500 15px ${FONT_STACK}`;
  ctx.fillText(bundle.reportSubtitle, titleX, 168, CONTENT_W - 240);

  ctx.textAlign = badgeAlign;
  ctx.fillStyle = PALETTE.goldLight;
  ctx.font = `700 16px ${FONT_STACK}`;
  ctx.fillText(bundle.languageLabel, badgeX, 114, 210);
  ctx.fillStyle = '#d9cbb3';
  ctx.font = `500 14px ${FONT_STACK}`;
  ctx.fillText(`${bundle.pageOfLabel} ${pageNum} / ${totalPages}`, badgeX, 142, 210);

  // Footer
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `500 14px ${FONT_STACK}`;
  ctx.fillText(bundle.footerNote, PAGE_W / 2, PAGE_H - 64, CONTENT_W);

  return 212;
}

function drawBirthMetadataStrip(
  ctx: CanvasRenderingContext2D,
  chart: BirthChartData,
  bundle: AstrologyChartTranslationBundle,
  seekerName: string | undefined,
  seekerGender: string | undefined,
  y: number
): number {
  const boxH = 128;
  drawRoundedRect(ctx, MARGIN_X, y, CONTENT_W, boxH, 14, PALETTE.cardBg, PALETTE.border, 1.4);

  const colW = CONTENT_W / 2 - 28;
  const leftX = bundle.dir === 'rtl' ? MARGIN_X + CONTENT_W - 22 : MARGIN_X + 22;
  const rightX = bundle.dir === 'rtl' ? MARGIN_X + colW + 10 : MARGIN_X + CONTENT_W / 2 + 12;
  const align: CanvasTextAlign = bundle.dir === 'rtl' ? 'right' : 'left';
  ctx.textAlign = align;

  const drawPair = (px: number, py: number, label: string, val: string) => {
    ctx.fillStyle = PALETTE.terracotta;
    ctx.font = `700 14px ${FONT_STACK}`;
    ctx.fillText(`${label}: `, px, py, colW);
    const labelW = Math.min(colW * 0.45, ctx.measureText(`${label}: `).width + 6);
    const valX = bundle.dir === 'rtl' ? px - labelW : px + labelW;
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `600 15px ${FONT_STACK}`;
    ctx.fillText(val, valX, py, colW - labelW);
  };

  drawPair(leftX, y + 32, bundle.seekerLabel, seekerName?.trim() || 'AtmaSaadhaan Seeker');
  drawPair(leftX, y + 64, bundle.dobLabel, `${chart.inputSummary.dateOfBirth} · ${chart.inputSummary.timeOfBirth}`);
  drawPair(leftX, y + 96, bundle.pobLabel, chart.inputSummary.placeOfBirth);

  drawPair(rightX, y + 32, bundle.genderLabel, seekerGender?.trim() || '—');
  drawPair(
    rightX,
    y + 64,
    bundle.coordsLabel,
    `${Math.abs(chart.inputSummary.latitude).toFixed(4)}°${chart.inputSummary.latitude >= 0 ? 'N' : 'S'}, ${Math.abs(chart.inputSummary.longitude).toFixed(4)}°${chart.inputSummary.longitude >= 0 ? 'E' : 'W'}`
  );
  drawPair(
    rightX,
    y + 96,
    bundle.timezoneLabel,
    `${formatUtcOffsetLabel(chart.inputSummary.utcOffsetHours)} · ${bundle.ayanamsaLabel} ${chart.ayanamsaDeg}°`
  );

  return y + boxH + 24;
}

function drawNorthIndianDiamondCanvas(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  houses: { house: number; signNumber: number; planets: PlanetaryPosition[] }[],
  centerBadge: string
) {
  const scale = size / 420;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.direction = 'ltr';

  drawRoundedRect(ctx, 0, 0, 420, 420, 14, PALETTE.darkPanel, PALETTE.gold, 2.2);

  ctx.strokeStyle = 'rgba(214, 168, 74, 0.55)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(10, 10);
  ctx.lineTo(410, 410);
  ctx.moveTo(410, 10);
  ctx.lineTo(10, 410);
  ctx.stroke();

  ctx.strokeStyle = PALETTE.goldLight;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(210, 10);
  ctx.lineTo(410, 210);
  ctx.lineTo(210, 410);
  ctx.lineTo(10, 210);
  ctx.closePath();
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (const h of houses) {
    const pos = DIAMOND_HOUSE_POS[h.house];
    ctx.fillStyle = '#c4ae84';
    ctx.font = `700 12px monospace`;
    ctx.fillText(h.house === 1 ? `Lg·${h.signNumber}` : String(h.signNumber), pos.signX, pos.signY);

    if (h.planets.length > 0) {
      ctx.fillStyle = PALETTE.goldLight;
      ctx.font = `700 14px system-ui, sans-serif`;
      ctx.fillText(h.planets.map((p) => p.abbr).join(' '), pos.x, pos.y);
    }
  }

  ctx.fillStyle = 'rgba(243, 207, 125, 0.35)';
  ctx.font = `700 11px system-ui, sans-serif`;
  ctx.fillText(centerBadge, 210, 210);

  ctx.restore();
  ctx.textBaseline = 'alphabetic';
}

function drawWesternWheelCanvas(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  chart: BirthChartData
) {
  const scale = size / 420;
  const cx = 210;
  const cy = 210;
  const outerR = 186;
  const signRingR = 148;
  const innerR = 76;
  const ascTrop = chart.western.risingSign.index * 30 + chart.western.risingDegree;
  const degToRad = (deg: number) => ((180 - norm360(deg - ascTrop)) * Math.PI) / 180;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.direction = 'ltr';

  drawRoundedRect(ctx, 0, 0, 420, 420, 210, PALETTE.darkPanel, PALETTE.gold, 2.2);

  ctx.strokeStyle = 'rgba(214, 168, 74, 0.55)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(cx, cy, signRingR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
  ctx.fillStyle = '#120e0a';
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (const sign of ZODIAC_SIGNS) {
    const start = sign.index * 30;
    const a1 = degToRad(start);
    const aMid = degToRad(start + 15);
    ctx.strokeStyle = 'rgba(214, 168, 74, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx + innerR * Math.cos(a1), cy + innerR * Math.sin(a1));
    ctx.lineTo(cx + outerR * Math.cos(a1), cy + outerR * Math.sin(a1));
    ctx.stroke();

    ctx.fillStyle = '#e2c483';
    ctx.font = '700 11px monospace';
    ctx.fillText(
      sign.shortWestern.toUpperCase(),
      cx + ((signRingR + outerR) / 2) * Math.cos(aMid),
      cy + ((signRingR + outerR) / 2) * Math.sin(aMid)
    );
  }

  ctx.strokeStyle = '#6fd3a7';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - outerR, cy);
  ctx.lineTo(cx - innerR, cy);
  ctx.stroke();

  chart.western.planets.forEach((p, idx) => {
    const rad = degToRad(p.tropicalLongitude);
    const radius = idx % 2 === 0 ? 122 : 100;
    const px = cx + radius * Math.cos(rad);
    const py = cy + radius * Math.sin(rad);
    ctx.beginPath();
    ctx.arc(px, py, 11.5, 0, Math.PI * 2);
    ctx.fillStyle = '#2a2015';
    ctx.fill();
    ctx.strokeStyle = PALETTE.goldLight;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = PALETTE.goldLight;
    ctx.font = '700 10px monospace';
    ctx.fillText(p.abbr, px, py + 0.5);
  });

  ctx.fillStyle = PALETTE.goldLight;
  ctx.font = '700 11px system-ui, sans-serif';
  ctx.fillText(
    `${chart.western.sunSign.shortWestern} · ${chart.western.moonSign.shortWestern}`,
    cx,
    cy - 12
  );
  ctx.fillStyle = '#6fd3a7';
  ctx.fillText(`ASC ${chart.western.risingSign.western}`, cx, cy + 10);

  ctx.restore();
  ctx.textBaseline = 'alphabetic';
}

function translateSign(
  westernName: string,
  bundle: AstrologyChartTranslationBundle
): string {
  const key = westernName as ZodiacSignKey;
  return bundle.signs[key] || westernName;
}

function translatePlanet(
  planetName: string,
  bundle: AstrologyChartTranslationBundle
): string {
  const key = planetName as PlanetKey;
  return bundle.planets[key] || planetName;
}

function renderPageOneVedic(
  chart: BirthChartData,
  bundle: AstrologyChartTranslationBundle,
  seekerName?: string,
  seekerGender?: string
): HTMLCanvasElement {
  const { canvas, ctx } = createCanvasPage();
  let y = drawPageHeaderAndBorder(ctx, bundle, 1, 3);
  y = drawBirthMetadataStrip(ctx, chart, bundle, seekerName, seekerGender, y);

  // Section heading
  ctx.direction = bundle.dir;
  ctx.textAlign = bundle.dir === 'rtl' ? 'right' : 'left';
  ctx.fillStyle = PALETTE.terracotta;
  ctx.font = `700 24px ${FONT_STACK}`;
  ctx.fillText(bundle.vedicHeading, bundle.dir === 'rtl' ? MARGIN_X + CONTENT_W : MARGIN_X, y);
  y += 22;

  // Diamond + Summary Cards side-by-side
  const diagramSize = 420;
  drawNorthIndianDiamondCanvas(
    ctx,
    MARGIN_X,
    y,
    diagramSize,
    chart.vedic.houses.map((h) => ({
      house: h.house,
      signNumber: h.sign.index + 1,
      planets: h.planets,
    })),
    'VEDIC JANMA KUNDALI'
  );

  const cardsX = MARGIN_X + diagramSize + 28;
  const cardsW = CONTENT_W - diagramSize - 28;
  const cardData = [
    {
      label: bundle.lagnaLabel,
      value: `${translateSign(chart.vedic.ascendantSign.western, bundle)} (${formatDegMin(chart.vedic.ascendantDegree)})`,
    },
    {
      label: bundle.moonRashiLabel,
      value: translateSign(chart.vedic.moonSign.western, bundle),
    },
    {
      label: bundle.nakshatraLabel,
      value: `${chart.vedic.moonNakshatra} · ${bundle.padaLabel} ${chart.vedic.moonPada}`,
    },
    {
      label: bundle.mahadashaLabel,
      value: `${translatePlanet(chart.vedic.birthMahadashaLord, bundle)} (${chart.vedic.birthMahadashaRemainingYears} ${bundle.yearsLabel})`,
    },
  ];

  cardData.forEach((item, idx) => {
    const cy = y + idx * 105;
    drawRoundedRect(ctx, cardsX, cy, cardsW, 90, 12, PALETTE.cardBg, PALETTE.border, 1.3);
    ctx.direction = bundle.dir;
    const tx = bundle.dir === 'rtl' ? cardsX + cardsW - 20 : cardsX + 20;
    ctx.textAlign = bundle.dir === 'rtl' ? 'right' : 'left';
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `700 14px ${FONT_STACK}`;
    ctx.fillText(item.label, tx, cy + 32, cardsW - 40);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 20px ${FONT_STACK}`;
    ctx.fillText(item.value, tx, cy + 68, cardsW - 40);
  });

  y += diagramSize + 36;

  // Vedic Planetary Table
  const rowH = 54;
  const headerH = 48;
  const tableH = headerH + chart.vedic.planets.length * rowH;
  drawRoundedRect(ctx, MARGIN_X, y, CONTENT_W, tableH, 14, '#ffffff', PALETTE.border, 1.4);
  drawRoundedRect(ctx, MARGIN_X, y, CONTENT_W, headerH, 14, PALETTE.darkPanel);

  const cols = [0, 230, 340, 565, 695, 920];
  const colWidths = [215, 95, 210, 115, 210, 155];
  const headers = [
    bundle.planetColLabel,
    bundle.houseWord,
    bundle.signColLabel,
    bundle.degreeLabel,
    bundle.nakshatraLabel,
    bundle.dignityColLabel,
  ];

  ctx.textAlign = 'left';
  ctx.direction = bundle.dir;
  ctx.fillStyle = PALETTE.goldLight;
  ctx.font = `700 15px ${FONT_STACK}`;
  headers.forEach((h, i) => {
    ctx.fillText(h, MARGIN_X + 20 + cols[i], y + 30, colWidths[i]);
  });

  chart.vedic.planets.forEach((p, idx) => {
    const ry = y + headerH + idx * rowH;
    if (idx % 2 === 1) {
      ctx.fillStyle = '#fbf7ee';
      ctx.fillRect(MARGIN_X + 2, ry, CONTENT_W - 4, rowH);
    }
    ctx.strokeStyle = '#ece2cc';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(MARGIN_X, ry);
    ctx.lineTo(MARGIN_X + CONTENT_W, ry);
    ctx.stroke();

    const vals = [
      translatePlanet(p.planet, bundle),
      `H${p.vedicHouse}`,
      translateSign(p.vedicSign.western, bundle),
      formatDegMin(p.vedicDegreeInSign),
      `${p.nakshatra} · P${p.pada}`,
      bundle.dignities[p.vedicDignity] || p.vedicDignity,
    ];

    vals.forEach((val, i) => {
      ctx.fillStyle = i === 0 ? PALETTE.terracotta : PALETTE.ink;
      ctx.font = `${i === 0 ? '700' : '500'} 16px ${FONT_STACK}`;
      ctx.fillText(val, MARGIN_X + 20 + cols[i], ry + 34, colWidths[i]);
    });
  });

  return canvas;
}

function renderPageTwoLalKitab(
  chart: BirthChartData,
  bundle: AstrologyChartTranslationBundle,
  seekerName?: string,
  seekerGender?: string
): HTMLCanvasElement {
  const { canvas, ctx } = createCanvasPage();
  let y = drawPageHeaderAndBorder(ctx, bundle, 2, 3);
  y = drawBirthMetadataStrip(ctx, chart, bundle, seekerName, seekerGender, y);

  ctx.direction = bundle.dir;
  ctx.textAlign = bundle.dir === 'rtl' ? 'right' : 'left';
  ctx.fillStyle = PALETTE.terracotta;
  ctx.font = `700 24px ${FONT_STACK}`;
  ctx.fillText(bundle.lalKitabHeading, bundle.dir === 'rtl' ? MARGIN_X + CONTENT_W : MARGIN_X, y);
  y += 22;

  const diagramSize = 400;
  drawNorthIndianDiamondCanvas(
    ctx,
    MARGIN_X,
    y,
    diagramSize,
    chart.lalKitab.houses.map((h) => ({
      house: h.house,
      signNumber: h.house,
      planets: h.planets,
    })),
    'LAL-KITAB BHAV CHALIT'
  );

  const infoX = MARGIN_X + diagramSize + 28;
  const infoW = CONTENT_W - diagramSize - 28;
  drawRoundedRect(ctx, infoX, y, infoW, 200, 14, PALETTE.cardBg, PALETTE.border, 1.4);
  const tx = bundle.dir === 'rtl' ? infoX + infoW - 22 : infoX + 22;
  ctx.textAlign = bundle.dir === 'rtl' ? 'right' : 'left';
  ctx.fillStyle = PALETTE.terracotta;
  ctx.font = `700 16px ${FONT_STACK}`;
  ctx.fillText(bundle.karmicFocusLabel, tx, y + 38, infoW - 44);

  const focusStr =
    chart.lalKitab.karmicFocusHouses.length > 0
      ? chart.lalKitab.karmicFocusHouses
          .map((h) => `${bundle.houseWord} ${h}`)
          .join(' · ')
      : bundle.balancedLabel;
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 21px ${FONT_STACK}`;
  drawWrappedText(ctx, focusStr, tx, y + 76, infoW - 44, 28, bundle.dir === 'rtl' ? 'right' : 'left');

  ctx.fillStyle = PALETTE.muted;
  ctx.font = `500 15px ${FONT_STACK}`;
  drawWrappedText(
    ctx,
    `${bundle.lagnaLabel}: ${translateSign(chart.lalKitab.lagnaSign.western, bundle)}`,
    tx,
    y + 150,
    infoW - 44,
    24,
    bundle.dir === 'rtl' ? 'right' : 'left'
  );

  y += diagramSize + 32;

  // 9 Lal-Kitab House & Upay Cards (2 columns x 5 rows)
  const cardGap = 18;
  const cardW = (CONTENT_W - cardGap) / 2;
  const cardH = 152;
  chart.lalKitab.planets.forEach((p, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = MARGIN_X + col * (cardW + cardGap);
    const cy = y + row * (cardH + 16);

    drawRoundedRect(ctx, cx, cy, cardW, cardH, 12, '#ffffff', PALETTE.border, 1.2);
    ctx.direction = bundle.dir;
    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.terracotta;
    ctx.font = `700 17px ${FONT_STACK}`;
    ctx.fillText(
      `${translatePlanet(p.planet, bundle)} — ${bundle.houseWord} ${p.lalKitabHouse}`,
      cx + 18,
      cy + 32,
      cardW - 36
    );

    ctx.fillStyle =
      p.lalKitabStatus === 'Debilitated House' ? PALETTE.terracotta : PALETTE.sage;
    ctx.font = `700 14px ${FONT_STACK}`;
    ctx.fillText(
      bundle.lalKitabStatuses[p.lalKitabStatus] || p.lalKitabStatus,
      cx + 18,
      cy + 58,
      cardW - 36
    );

    ctx.fillStyle = PALETTE.muted;
    ctx.font = `500 14px ${FONT_STACK}`;
    drawWrappedText(ctx, p.lalKitabNote, cx + 18, cy + 86, cardW - 36, 20, 'left');
  });

  return canvas;
}

function renderPageThreeWestern(
  chart: BirthChartData,
  bundle: AstrologyChartTranslationBundle,
  seekerName?: string,
  seekerGender?: string
): HTMLCanvasElement {
  const { canvas, ctx } = createCanvasPage();
  let y = drawPageHeaderAndBorder(ctx, bundle, 3, 3);
  y = drawBirthMetadataStrip(ctx, chart, bundle, seekerName, seekerGender, y);

  ctx.direction = bundle.dir;
  ctx.textAlign = bundle.dir === 'rtl' ? 'right' : 'left';
  ctx.fillStyle = PALETTE.terracotta;
  ctx.font = `700 24px ${FONT_STACK}`;
  ctx.fillText(bundle.westernHeading, bundle.dir === 'rtl' ? MARGIN_X + CONTENT_W : MARGIN_X, y);
  y += 22;

  const wheelSize = 420;
  drawWesternWheelCanvas(ctx, MARGIN_X, y, wheelSize, chart);

  const rightX = MARGIN_X + wheelSize + 28;
  const rightW = CONTENT_W - wheelSize - 28;
  const highlights = [
    { label: bundle.sunSignLabel, value: translateSign(chart.western.sunSign.western, bundle) },
    { label: bundle.moonSignLabel, value: translateSign(chart.western.moonSign.western, bundle) },
    {
      label: bundle.risingLabel,
      value: `${translateSign(chart.western.risingSign.western, bundle)} (${formatDegMin(chart.western.risingDegree)})`,
    },
    {
      label: bundle.mcLabel,
      value: `${translateSign(chart.western.mcSign.western, bundle)} (${formatDegMin(chart.western.mcDegree)})`,
    },
  ];

  highlights.forEach((h, idx) => {
    const cy = y + idx * 78;
    drawRoundedRect(ctx, rightX, cy, rightW, 66, 12, PALETTE.cardBg, PALETTE.border, 1.2);
    const tx = bundle.dir === 'rtl' ? rightX + rightW - 18 : rightX + 18;
    ctx.textAlign = bundle.dir === 'rtl' ? 'right' : 'left';
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `700 13px ${FONT_STACK}`;
    ctx.fillText(h.label, tx, cy + 24, rightW - 36);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 18px ${FONT_STACK}`;
    ctx.fillText(h.value, tx, cy + 50, rightW - 36);
  });

  // 4 Element boxes below the 4 highlight cards
  const elKeys: ('Fire' | 'Earth' | 'Air' | 'Water')[] = ['Fire', 'Earth', 'Air', 'Water'];
  const elW = (rightW - 14) / 2;
  elKeys.forEach((el, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const ex = rightX + col * (elW + 14);
    const ey = y + 318 + row * 54;
    drawRoundedRect(ctx, ex, ey, elW, 44, 10, '#ffffff', PALETTE.border, 1.1);
    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `700 14px ${FONT_STACK}`;
    ctx.fillText(bundle.elements[el] || el, ex + 14, ey + 28, elW - 60);
    ctx.textAlign = 'right';
    ctx.fillStyle = PALETTE.terracotta;
    ctx.font = `700 17px ${FONT_STACK}`;
    ctx.fillText(String(chart.western.elements[el]), ex + elW - 14, ey + 28);
  });

  y += wheelSize + 36;

  // Western Planetary Table
  const rowH = 54;
  const headerH = 48;
  const tableH = headerH + chart.western.planets.length * rowH;
  drawRoundedRect(ctx, MARGIN_X, y, CONTENT_W, tableH, 14, '#ffffff', PALETTE.border, 1.4);
  drawRoundedRect(ctx, MARGIN_X, y, CONTENT_W, headerH, 14, PALETTE.darkPanel);

  const cols = [0, 260, 520, 710, 900];
  const colWidths = [245, 245, 175, 175, 175];
  const headers = [
    bundle.planetColLabel,
    bundle.signColLabel,
    bundle.degreeLabel,
    bundle.elementColLabel,
    bundle.modalityColLabel,
  ];

  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.goldLight;
  ctx.font = `700 15px ${FONT_STACK}`;
  headers.forEach((h, i) => {
    ctx.fillText(h, MARGIN_X + 22 + cols[i], y + 30, colWidths[i]);
  });

  chart.western.planets.forEach((p, idx) => {
    const ry = y + headerH + idx * rowH;
    if (idx % 2 === 1) {
      ctx.fillStyle = '#fbf7ee';
      ctx.fillRect(MARGIN_X + 2, ry, CONTENT_W - 4, rowH);
    }
    ctx.strokeStyle = '#ece2cc';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(MARGIN_X, ry);
    ctx.lineTo(MARGIN_X + CONTENT_W, ry);
    ctx.stroke();

    const vals = [
      translatePlanet(p.planet, bundle),
      translateSign(p.tropicalSign.western, bundle),
      formatDegMin(p.tropicalDegreeInSign),
      bundle.elements[p.tropicalSign.element] || p.tropicalSign.element,
      bundle.modalities[p.tropicalSign.modality] || p.tropicalSign.modality,
    ];

    vals.forEach((val, i) => {
      ctx.fillStyle = i === 0 ? PALETTE.terracotta : PALETTE.ink;
      ctx.font = `${i === 0 ? '700' : '500'} 16px ${FONT_STACK}`;
      ctx.fillText(val, MARGIN_X + 22 + cols[i], ry + 34, colWidths[i]);
    });
  });

  return canvas;
}

export async function resolveBirthChartTranslationBundle(
  langCode: string,
  customLanguageName?: string
): Promise<{ bundle: AstrologyChartTranslationBundle; translatedRemotely: boolean }> {
  const cleanCode = langCode.trim().toLowerCase();
  const baseBundle = getBuiltinChartTranslationBundle(cleanCode, customLanguageName);

  if (cleanCode !== 'custom') {
    return { bundle: baseBundle, translatedRemotely: false };
  }

  const targetLanguage = customLanguageName?.trim() || 'English';
  try {
    const resp = await fetch('/api/astrology/translate-chart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetLanguage, baseBundle }),
    });
    if (resp.ok) {
      const data = (await resp.json()) as {
        bundle?: Partial<AstrologyChartTranslationBundle>;
        translated?: boolean;
      };
      if (data.bundle && typeof data.bundle === 'object') {
        return {
          bundle: {
            ...baseBundle,
            ...data.bundle,
            langCode: 'custom',
            languageLabel: data.bundle.languageLabel || targetLanguage,
            signs: { ...baseBundle.signs, ...(data.bundle.signs || {}) },
            planets: { ...baseBundle.planets, ...(data.bundle.planets || {}) },
            dignities: { ...baseBundle.dignities, ...(data.bundle.dignities || {}) },
            lalKitabStatuses: {
              ...baseBundle.lalKitabStatuses,
              ...(data.bundle.lalKitabStatuses || {}),
            },
            elements: { ...baseBundle.elements, ...(data.bundle.elements || {}) },
            modalities: { ...baseBundle.modalities, ...(data.bundle.modalities || {}) },
          },
          translatedRemotely: Boolean(data.translated),
        };
      }
    }
  } catch {
    // Fall back gracefully to structured custom language edition
  }

  return { bundle: baseBundle, translatedRemotely: false };
}

export async function generateAndDownloadBirthChartPdf(params: {
  chart: BirthChartData;
  langCode: string;
  customLanguageName?: string;
  seekerName?: string;
  seekerGender?: string;
}): Promise<{ filename: string; languageLabel: string; translatedRemotely: boolean }> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed cleanly even if fonts.ready rejects
    }
  }

  const { bundle, translatedRemotely } = await resolveBirthChartTranslationBundle(
    params.langCode,
    params.customLanguageName
  );

  const page1 = renderPageOneVedic(params.chart, bundle, params.seekerName, params.seekerGender);
  const page2 = renderPageTwoLalKitab(params.chart, bundle, params.seekerName, params.seekerGender);
  const page3 = renderPageThreeWestern(params.chart, bundle, params.seekerName, params.seekerGender);

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
    compress: true,
  });

  const a4W = pdf.internal.pageSize.getWidth();
  const a4H = pdf.internal.pageSize.getHeight();

  pdf.addImage(page1.toDataURL('image/jpeg', 0.94), 'JPEG', 0, 0, a4W, a4H, undefined, 'FAST');
  pdf.addPage();
  pdf.addImage(page2.toDataURL('image/jpeg', 0.94), 'JPEG', 0, 0, a4W, a4H, undefined, 'FAST');
  pdf.addPage();
  pdf.addImage(page3.toDataURL('image/jpeg', 0.94), 'JPEG', 0, 0, a4W, a4H, undefined, 'FAST');

  const filename = buildBirthChartPdfFilename(
    params.chart.inputSummary.placeOfBirth,
    params.langCode === 'custom'
      ? params.customLanguageName || 'Custom'
      : bundle.languageLabel,
    params.seekerName
  );

  pdf.save(filename);

  return {
    filename,
    languageLabel: bundle.languageLabel,
    translatedRemotely,
  };
}
