// AUTOSPHERE — Inline SVG Icons, Vehicle Studio Renders & Store Product Visuals

export const ICONS = {
  search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  x: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  arrowLeft: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`,
  heart: (filled = false) =>
    `<svg width="16" height="16" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  compare: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/></svg>`,
  sliders: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/></svg>`,
  reset: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`,
  check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
  checkCircle: `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
  minus: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg>`,
  plus: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
  phone: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  mail: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  mapPin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  shieldCheck: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
  bag: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  trash: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
  imagePlus: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"/><line x1="16" x2="22" y1="5" y2="5"/><line x1="19" x2="19" y1="2" y2="8"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>`,
  star: (filled = true) =>
    `<svg width="14" height="14" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  penLine: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/></svg>`,
  chevronDown: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
  user: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  car: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>`,
  message: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  package: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
  logout: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`,
};

function darkenHex(hex, factor = 0.72) {
  const clean = String(hex || '').replace('#', '');
  if (clean.length !== 6) return '#334155';
  const r = Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(0, 2), 16) * factor)));
  const g = Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(2, 4), 16) * factor)));
  const b = Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(4, 6), 16) * factor)));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

function lightenHex(hex, amount = 0.24) {
  const clean = String(hex || '').replace('#', '');
  if (clean.length !== 6) return '#E2E8F0';
  const r = Math.min(255, Math.round(parseInt(clean.slice(0, 2), 16) + (255 - parseInt(clean.slice(0, 2), 16)) * amount));
  const g = Math.min(255, Math.round(parseInt(clean.slice(2, 4), 16) + (255 - parseInt(clean.slice(2, 4), 16)) * amount));
  const b = Math.min(255, Math.round(parseInt(clean.slice(4, 6), 16) + (255 - parseInt(clean.slice(4, 6), 16)) * amount));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

const SHAPES = {
  sedan: {
    bodyPath: 'M44 152 L44 134 Q46 118 68 112 L134 104 Q168 68 228 65 L312 65 Q352 67 386 104 L436 110 Q456 115 458 134 L458 152 Q458 160 448 160 L54 160 Q44 160 44 152 Z',
    roofHighlight: 'M140 102 Q173 72 228 69 L312 69 Q346 72 378 102',
    glassPath: 'M149 104 Q178 75 228 73 L309 73 Q341 75 367 104 L367 106 L149 106 Z',
    glassDivider: 'M257 73 L252 106',
    creasePath: 'M64 126 Q210 116 440 124',
    headlightPath: 'M46 123 L78 118 L72 130 L45 132 Z',
    taillightPath: 'M456 118 L428 116 L432 128 L457 128 Z',
    doorHandlePath: 'M208 115 H224 M296 115 H312',
    lowerTrimPath: 'M162 153 H342',
    leftWheelX: 126,
    rightWheelX: 374,
    wheelY: 158,
    wheelR: 30,
    archLeft: 'M90 160 A36 36 0 0 1 162 160',
    archRight: 'M338 160 A36 36 0 0 1 410 160',
  },
  hatchback: {
    bodyPath: 'M68 154 L68 134 Q72 117 94 111 L156 104 Q188 64 242 62 L356 62 Q382 64 398 96 L418 114 Q428 126 428 148 L428 154 Q428 161 418 161 L78 161 Q68 161 68 154 Z',
    roofHighlight: 'M164 101 Q194 68 242 66 L354 66 Q375 68 392 98',
    glassPath: 'M168 104 Q198 72 243 70 L351 70 Q371 72 385 104 Z',
    glassDivider: 'M268 70 L264 104',
    creasePath: 'M88 126 Q225 117 410 122',
    headlightPath: 'M70 122 L102 117 L96 129 L69 131 Z',
    taillightPath: 'M424 113 L398 110 L402 126 L427 125 Z',
    doorHandlePath: 'M218 115 H234 M314 114 H329',
    lowerTrimPath: 'M164 154 H322',
    leftWheelX: 136,
    rightWheelX: 356,
    wheelY: 158,
    wheelR: 28,
    archLeft: 'M102 161 A34 34 0 0 1 170 161',
    archRight: 'M322 161 A34 34 0 0 1 390 161',
  },
  suv: {
    bodyPath: 'M40 150 L40 122 Q44 98 68 95 L138 92 Q168 50 218 48 L392 48 Q420 50 434 86 L450 112 Q456 126 456 146 L456 152 Q456 159 446 159 L50 159 Q40 159 40 150 Z',
    roofHighlight: 'M148 89 Q175 54 220 52 L390 52 Q412 54 426 84',
    glassPath: 'M154 92 Q180 58 220 56 L388 56 Q408 58 418 92 Z',
    glassDivider: 'M252 56 L248 92 M340 56 L336 92',
    creasePath: 'M58 114 Q230 107 440 112',
    headlightPath: 'M42 107 L82 103 L76 116 L41 118 Z',
    taillightPath: 'M451 103 L424 101 L428 116 L453 116 Z',
    doorHandlePath: 'M208 104 H225 M302 104 H319',
    lowerTrimPath: 'M158 149 H336',
    leftWheelX: 120,
    rightWheelX: 374,
    wheelY: 155,
    wheelR: 34,
    archLeft: 'M80 159 A40 40 0 0 1 160 159',
    archRight: 'M334 159 A40 40 0 0 1 414 159',
  },
  crossover: {
    bodyPath: 'M44 152 L44 126 Q48 106 72 101 L142 96 Q176 58 228 56 L364 56 Q396 58 418 90 L444 108 Q454 120 454 146 L454 152 Q454 159 444 159 L54 159 Q44 159 44 152 Z',
    roofHighlight: 'M152 94 Q182 62 230 60 L362 60 Q390 62 410 90',
    glassPath: 'M158 96 Q186 66 230 64 L360 64 Q382 66 399 96 Z',
    glassDivider: 'M256 64 L252 96 M336 64 L331 96',
    creasePath: 'M62 119 Q240 109 438 116',
    headlightPath: 'M46 113 L84 109 L76 121 L45 123 Z',
    taillightPath: 'M451 108 L422 106 L427 119 L452 119 Z',
    doorHandlePath: 'M212 108 H228 M304 108 H320',
    lowerTrimPath: 'M160 151 H334',
    leftWheelX: 124,
    rightWheelX: 372,
    wheelY: 156,
    wheelR: 32,
    archLeft: 'M86 159 A38 38 0 0 1 162 159',
    archRight: 'M334 159 A38 38 0 0 1 410 159',
  },
  pickup: {
    bodyPath: 'M34 148 L34 118 Q38 98 62 94 L144 90 Q170 54 214 52 L292 52 Q302 53 306 68 L314 96 L450 96 Q464 98 466 116 L466 148 Q466 155 456 155 L44 155 Q34 155 34 148 Z',
    roofHighlight: 'M152 88 Q176 58 214 56 L290 56',
    glassPath: 'M158 90 Q180 62 214 60 L286 60 Q294 62 298 90 Z',
    glassDivider: 'M228 60 L224 90',
    creasePath: 'M52 112 H452',
    headlightPath: 'M36 106 L74 102 L68 115 L35 117 Z',
    taillightPath: 'M463 103 L446 103 L446 122 L464 122 Z',
    doorHandlePath: 'M198 104 H214 M268 104 H284',
    lowerTrimPath: 'M162 146 H330',
    leftWheelX: 118,
    rightWheelX: 378,
    wheelY: 154,
    wheelR: 35,
    archLeft: 'M76 155 A42 42 0 0 1 160 155',
    archRight: 'M336 155 A42 42 0 0 1 420 155',
  },
  electric: {
    bodyPath: 'M44 152 L44 128 Q48 107 76 101 L144 95 Q182 55 242 54 L358 55 Q396 58 424 94 L446 106 Q456 118 456 146 L456 152 Q456 159 446 159 L54 159 Q44 159 44 152 Z',
    roofHighlight: 'M152 93 Q188 60 242 58 L356 59 Q390 62 414 93',
    glassPath: 'M160 95 Q192 64 242 62 L352 63 Q382 65 404 95 Z',
    glassDivider: 'M256 62 L252 95 M338 63 L334 95',
    creasePath: 'M60 120 Q240 108 442 115',
    headlightPath: 'M46 116 L90 112 L84 119 L45 122 Z',
    taillightPath: 'M454 109 L418 108 L422 115 L455 115 Z',
    doorHandlePath: 'M214 109 H230 M306 109 H322',
    lowerTrimPath: 'M162 152 H334',
    leftWheelX: 124,
    rightWheelX: 372,
    wheelY: 156,
    wheelR: 32,
    archLeft: 'M86 159 A38 38 0 0 1 162 159',
    archRight: 'M334 159 A38 38 0 0 1 410 159',
  },
};

let visualCounter = 0;

export function renderVehicleVisual({
  bodyType = 'sedan',
  colorHex = '#E8ECEF',
  accentHex = '',
  customImage = '',
  label = 'Vehicle illustration',
  darkBg = false,
  angle = 'side',
  extraClass = '',
}) {
  const safeLabel = String(label).replace(/"/g, '&quot;');
  if (customImage) {
    return `<div class="visual-frame ${extraClass}"><img src="${customImage}" alt="${safeLabel}" class="cover-img" referrerpolicy="no-referrer" /></div>`;
  }

  visualCounter += 1;
  const shape = SHAPES[bodyType] || SHAPES.sedan;
  const darkPaint = accentHex || darkenHex(colorHex, 0.72);
  const brightPaint = lightenHex(colorHex, 0.28);
  const uid = `v-${visualCounter}-${bodyType}`;
  const isLightBody = ['#E8ECEF', '#EDF1F5', '#F1F5F9', '#CBD5E1', '#B8C1CC'].includes(
    colorHex.toUpperCase()
  );
  const strokeColor = isLightBody ? '#94A3B8' : darkenHex(colorHex, 0.55);
  const flipAttr = angle === 'rear' ? ' transform="scale(-1, 1) translate(-500, 0)"' : '';
  const svgStyle = angle === 'front' ? ' style="transform:scale(1.06) translateX(-4px)"' : '';

  const wheels = [shape.leftWheelX, shape.rightWheelX]
    .map((cx) => {
      const r = shape.wheelR;
      const rimR = r * 0.64;
      const spokes = [0, 72, 144, 216, 288]
        .map(
          (deg) =>
            `<line x1="0" y1="0" x2="0" y2="${-(rimR - 1)}" stroke="#E2E8F0" stroke-width="3.2" stroke-linecap="round" transform="rotate(${deg})" />`
        )
        .join('');
      return `<g transform="translate(${cx}, ${shape.wheelY})">
        <circle r="${r}" fill="#111827" />
        <circle r="${r - 3}" fill="none" stroke="#1F2937" stroke-width="2.5" />
        <circle r="${rimR}" fill="#CBD5E1" />
        <circle r="${rimR - 2.5}" fill="#1E293B" />
        ${spokes}
        <circle r="${r * 0.2}" fill="#94A3B8" />
        <circle r="${r * 0.09}" fill="#0F172A" />
      </g>`;
    })
    .join('');

  return `<div class="visual-frame ${darkBg ? 'visual-frame-dark' : ''} ${extraClass}" role="img" aria-label="${safeLabel}">
    <div class="horizon-line"></div>
    <div class="floor-glow"></div>
    <svg viewBox="0 0 500 220" class="vehicle-svg"${svgStyle} aria-hidden="true">
      <defs>
        <linearGradient id="body-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${brightPaint}" />
          <stop offset="42%" stop-color="${colorHex}" />
          <stop offset="100%" stop-color="${darkPaint}" />
        </linearGradient>
        <linearGradient id="glass-${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1E293B" />
          <stop offset="50%" stop-color="#0F172A" />
          <stop offset="100%" stop-color="#334155" />
        </linearGradient>
        <radialGradient id="shadow-${uid}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${darkBg ? '#000000' : '#0F172A'}" stop-opacity="${darkBg ? '0.62' : '0.26'}" />
          <stop offset="100%" stop-color="${darkBg ? '#000000' : '#0F172A'}" stop-opacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="250" cy="191" rx="212" ry="15" fill="url(#shadow-${uid})" />
      <g${flipAttr}>
        ${
          bodyType === 'suv' || bodyType === 'crossover'
            ? `<path d="M214 48 L382 48" stroke="${isLightBody ? '#475569' : '#CBD5E1'}" stroke-width="4" stroke-linecap="round"${bodyType === 'crossover' ? ' transform="translate(8,8)"' : ''} />`
            : ''
        }
        ${
          bodyType === 'pickup'
            ? `<path d="M308 96 L326 60 L376 60" fill="none" stroke="#1E293B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />`
            : ''
        }
        <path d="${shape.bodyPath}" fill="url(#body-${uid})" stroke="${strokeColor}" stroke-width="1.4" />
        <path d="${shape.roofHighlight}" fill="none" stroke="#FFFFFF" stroke-opacity="${isLightBody ? '0.75' : '0.32'}" stroke-width="2.5" stroke-linecap="round" />
        <path d="${shape.glassPath}" fill="url(#glass-${uid})" stroke="#0F172A" stroke-width="1" />
        <path d="${shape.glassDivider}" stroke="${isLightBody ? '#1E293B' : '#0B1220'}" stroke-width="4.5" stroke-linecap="square" />
        <path d="M174 82 L214 78" stroke="#FFFFFF" stroke-opacity="0.24" stroke-width="2.5" stroke-linecap="round" />
        <rect x="${bodyType === 'pickup' ? '156' : '150'}" y="${bodyType === 'suv' || bodyType === 'pickup' ? '88' : '98'}" width="15" height="9" rx="4" fill="${darkPaint}" stroke="${strokeColor}" stroke-width="1" />
        <path d="${shape.creasePath}" fill="none" stroke="${isLightBody ? '#94A3B8' : '#FFFFFF'}" stroke-opacity="${isLightBody ? '0.55' : '0.2'}" stroke-width="1.6" />
        <path d="${shape.lowerTrimPath}" stroke="#0F172A" stroke-opacity="0.72" stroke-width="5" stroke-linecap="round" />
        <path d="${shape.doorHandlePath}" stroke="${isLightBody ? '#475569' : '#E2E8F0'}" stroke-width="3.2" stroke-linecap="round" />
        <path d="${shape.headlightPath}" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1" />
        <path d="${shape.headlightPath}" fill="${bodyType === 'electric' ? '#60A5FA' : '#E0F2FE'}" fill-opacity="0.55" />
        <path d="${shape.taillightPath}" fill="#DC2626" stroke="#7F1D1D" stroke-width="1" />
        ${bodyType === 'electric' ? `<rect x="86" y="136" width="22" height="5" rx="2.5" fill="#60A5FA" fill-opacity="0.9" />` : ''}
        <path d="${shape.archLeft}" fill="#0B1120" />
        <path d="${shape.archRight}" fill="#0B1120" />
        ${wheels}
      </g>
    </svg>
  </div>`;
}

export function renderProductVisual(kind, label = 'Auto Store product', extraClass = '') {
  visualCounter += 1;
  const uid = `p-${visualCounter}-${kind}`;
  const safeLabel = String(label).replace(/"/g, '&quot;');

  let inner = '';
  switch (kind) {
    case 'mats':
      inner = `<path d="M58 46 L142 36 L160 128 L66 136 Z" fill="#1E293B" stroke="#0F172A" stroke-width="2" />
        <path d="M68 56 L134 48 L148 119 L74 126 Z" fill="none" stroke="#475569" stroke-width="1.5" stroke-dasharray="6 6" />
        <path d="M98 44 L178 40 L188 122 L106 132 Z" fill="#334155" stroke="#0F172A" stroke-width="2" />
        <path d="M110 58 L168 114 M128 54 L176 102 M108 78 L150 120 M168 54 L112 110 M176 74 L130 120" stroke="#64748B" stroke-width="1.2" opacity="0.6" />
        <rect x="122" y="102" width="44" height="14" rx="3" fill="#C81E2B" />`;
      break;
    case 'covers':
      inner = `<path d="M84 32 Q120 22 156 32 L162 96 L78 96 Z" fill="#1E293B" stroke="#0F172A" stroke-width="2" />
        <rect x="102" y="18" width="36" height="18" rx="8" fill="#334155" stroke="#0F172A" stroke-width="2" />
        <path d="M74 96 L166 96 L176 132 Q120 142 64 132 Z" fill="#273244" stroke="#0F172A" stroke-width="2" />
        <path d="M98 42 L98 90 M142 42 L142 90 M96 102 L92 128 M144 102 L148 128" stroke="#C81E2B" stroke-width="2" stroke-dasharray="4 4" />`;
      break;
    case 'dashcam':
      inner = `<rect x="92" y="34" width="56" height="14" rx="4" fill="#334155" />
        <rect x="64" y="48" width="112" height="68" rx="14" fill="#0F172A" stroke="#334155" stroke-width="2" />
        <circle cx="120" cy="82" r="24" fill="#1E293B" stroke="#64748B" stroke-width="2" />
        <circle cx="120" cy="82" r="14" fill="#0B2545" stroke="#38BDF8" stroke-width="2" />
        <circle cx="115" cy="77" r="4" fill="#E0F2FE" opacity="0.8" />
        <rect x="150" y="60" width="12" height="4" rx="2" fill="#C81E2B" />
        <rect x="76" y="120" width="88" height="10" rx="5" fill="#475569" opacity="0.5" />`;
      break;
    case 'screen':
      inner = `<rect x="40" y="34" width="160" height="98" rx="10" fill="#0F172A" stroke="#334155" stroke-width="3" />
        <rect x="48" y="42" width="144" height="82" rx="5" fill="#0B2545" />
        <path d="M56 108 L92 64 L126 90 L166 56 L184 74" fill="none" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="92" cy="64" r="5" fill="#C81E2B" />
        <rect x="58" y="50" width="52" height="8" rx="4" fill="#FFFFFF" opacity="0.2" />
        <rect x="130" y="102" width="52" height="12" rx="6" fill="#FFFFFF" opacity="0.16" />`;
      break;
    case 'led':
      inner = `<rect x="66" y="62" width="32" height="72" rx="6" fill="#1E293B" />
        <rect x="72" y="36" width="20" height="30" rx="4" fill="#CBD5E1" />
        <ellipse cx="82" cy="40" rx="14" ry="8" fill="#BAE6FD" opacity="0.7" />
        <rect x="142" y="62" width="32" height="72" rx="6" fill="#1E293B" />
        <rect x="148" y="36" width="20" height="30" rx="4" fill="#CBD5E1" />
        <ellipse cx="158" cy="40" rx="14" ry="8" fill="#BAE6FD" opacity="0.7" />
        <path d="M68 82 H96 M68 92 H96 M68 102 H96 M144 82 H172 M144 92 H172 M144 102 H172" stroke="#64748B" stroke-width="2.5" />
        <rect x="76" y="114" width="12" height="12" rx="2" fill="#C81E2B" />
        <rect x="152" y="114" width="12" height="12" rx="2" fill="#C81E2B" />`;
      break;
    case 'charger':
      inner = `<rect x="92" y="34" width="56" height="44" rx="10" fill="#1E293B" stroke="#0F172A" stroke-width="2" />
        <rect x="102" y="78" width="36" height="54" rx="8" fill="#64748B" />
        <rect x="104" y="48" width="14" height="10" rx="3" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5" />
        <rect x="122" y="48" width="14" height="10" rx="3" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5" />
        <circle cx="120" cy="68" r="3" fill="#38BDF8" />`;
      break;
    case 'ceramic':
      inner = `<rect x="92" y="54" width="56" height="82" rx="10" fill="#0B2545" stroke="#071930" stroke-width="2" />
        <rect x="110" y="34" width="20" height="22" rx="3" fill="#1E293B" />
        <path d="M98 28 L142 28 L146 38 L94 38 Z" fill="#C81E2B" />
        <rect x="100" y="74" width="40" height="40" rx="4" fill="#FFFFFF" opacity="0.92" />
        <rect x="106" y="84" width="28" height="6" rx="3" fill="#0B2545" />
        <rect x="106" y="96" width="20" height="5" rx="2.5" fill="#C81E2B" />`;
      break;
    case 'washkit':
      inner = `<rect x="62" y="64" width="42" height="72" rx="8" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2" />
        <rect x="74" y="48" width="18" height="18" rx="3" fill="#0F172A" />
        <rect x="112" y="74" width="38" height="62" rx="8" fill="#0B2545" stroke="#071930" stroke-width="2" />
        <rect x="122" y="58" width="18" height="18" rx="3" fill="#C81E2B" />
        <rect x="156" y="94" width="32" height="42" rx="8" fill="#CBD5E1" stroke="#64748B" stroke-width="2" />
        <rect x="156" y="108" width="32" height="12" fill="#334155" />`;
      break;
    case 'wax':
      inner = `<ellipse cx="120" cy="112" rx="54" ry="20" fill="#1E293B" />
        <rect x="66" y="70" width="108" height="42" fill="#334155" />
        <ellipse cx="120" cy="70" rx="54" ry="20" fill="#0B2545" stroke="#475569" stroke-width="2" />
        <ellipse cx="120" cy="70" rx="38" ry="12" fill="#C81E2B" />
        <ellipse cx="120" cy="68" rx="20" ry="6" fill="#FFFFFF" opacity="0.22" />`;
      break;
    case 'tyre':
      inner = `<g transform="translate(120, 84)">
        <circle r="54" fill="#1E293B" stroke="#0F172A" stroke-width="3" />
        <circle r="44" fill="none" stroke="#334155" stroke-width="3" stroke-dasharray="8 6" />
        <circle r="30" fill="#CBD5E1" stroke="#64748B" stroke-width="2" />
        <circle r="24" fill="#0F172A" />
        ${[0, 60, 120, 180, 240, 300].map((d) => `<line x1="0" y1="0" x2="0" y2="-24" stroke="#E2E8F0" stroke-width="4" transform="rotate(${d})" />`).join('')}
        <circle r="7" fill="#94A3B8" />
      </g>`;
      break;
    case 'alloy':
      inner = `<g transform="translate(120, 84)">
        <circle r="54" fill="#334155" stroke="#0F172A" stroke-width="3" />
        <circle r="46" fill="#1E293B" />
        ${[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((d) => `<line x1="0" y1="0" x2="0" y2="-45" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round" transform="rotate(${d})" />`).join('')}
        <circle r="14" fill="#475569" stroke="#CBD5E1" stroke-width="2" />
        <circle r="6" fill="#C81E2B" />
      </g>`;
      break;
    case 'inflator':
    default:
      inner = `<rect x="64" y="48" width="112" height="82" rx="14" fill="#1E293B" stroke="#0F172A" stroke-width="2" />
        <rect x="82" y="64" width="52" height="32" rx="6" fill="#0B2545" stroke="#38BDF8" stroke-width="2" />
        <path d="M94 84 H122" stroke="#38BDF8" stroke-width="3" stroke-linecap="round" />
        <circle cx="154" cy="80" r="12" fill="#C81E2B" />
        <path d="M176 92 Q198 92 198 62 Q198 34 148 34" fill="none" stroke="#334155" stroke-width="6" stroke-linecap="round" />`;
      break;
  }

  return `<div class="visual-frame visual-frame-product ${extraClass}" role="img" aria-label="${safeLabel}">
    <svg viewBox="0 0 240 170" class="product-svg" aria-hidden="true">
      <defs>
        <radialGradient id="ps-${uid}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#0F172A" stop-opacity="0.18" />
          <stop offset="100%" stop-color="#0F172A" stop-opacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="120" cy="144" rx="76" ry="11" fill="url(#ps-${uid})" />
      ${inner}
    </svg>
  </div>`;
}
