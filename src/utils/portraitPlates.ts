export interface PortraitSpec {
  initials: string;
  plateCode: string;
  bgTop: string;
  bgBottom: string;
  coatColor: string;
  accentColor: string;
  skinTone: string;
  hairColor: string;
  hairStyle: 'chignon' | 'short_part' | 'bob' | 'swept_beard' | 'slick' | 'waves' | 'bun' | 'cap';
  glasses?: boolean;
  mustache?: boolean;
  hat?: 'conductor' | 'cloche' | 'none';
  collarStyle: 'diplomat' | 'trench' | 'lapel' | 'turtleneck' | 'cravat';
}

function buildPortraitSvgDataUri(spec: PortraitSpec): string {
  const {
    plateCode,
    bgTop,
    bgBottom,
    coatColor,
    accentColor,
    skinTone,
    hairColor,
    hairStyle,
    glasses,
    mustache,
    hat = 'none',
    collarStyle,
  } = spec;

  const hairBack =
    hairStyle === 'chignon' || hairStyle === 'bun'
      ? `<circle cx="150" cy="108" r="24" fill="${hairColor}" /><ellipse cx="120" cy="126" rx="22" ry="30" fill="${hairColor}" />`
      : hairStyle === 'bob' || hairStyle === 'waves'
        ? `<path d="M 78 135 Q 76 70 120 66 Q 164 70 162 135 L 154 156 L 86 156 Z" fill="${hairColor}" />`
        : `<ellipse cx="120" cy="112" rx="40" ry="42" fill="${hairColor}" />`;

  const hairFront =
    hairStyle === 'short_part' || hairStyle === 'slick'
      ? `<path d="M 86 105 Q 92 72 122 70 Q 150 72 154 102 Q 134 86 102 92 Z" fill="${hairColor}" />`
      : hairStyle === 'swept_beard'
        ? `<path d="M 84 108 Q 92 70 122 68 Q 152 72 156 106 Q 134 82 104 90 Z" fill="${hairColor}" />
           <path d="M 88 136 Q 92 174 120 176 Q 148 174 152 136 Q 136 156 120 156 Q 104 156 88 136 Z" fill="${hairColor}" opacity="0.92" />`
        : hairStyle === 'cap'
          ? `<path d="M 86 104 Q 120 88 154 104 L 152 94 L 88 94 Z" fill="${hairColor}" />`
          : `<path d="M 84 114 Q 90 74 120 72 Q 150 74 156 114 Q 138 92 120 90 Q 102 92 84 114 Z" fill="${hairColor}" />`;

  const hatLayer =
    hat === 'conductor'
      ? `<path d="M 78 90 Q 120 64 162 90 L 156 68 Q 120 56 84 68 Z" fill="#1D222B" stroke="${accentColor}" stroke-width="1.5" />
         <rect x="74" y="88" width="92" height="8" rx="3" fill="#14181F" />
         <circle cx="120" cy="76" r="5" fill="${accentColor}" />`
      : hat === 'cloche'
        ? `<path d="M 78 102 Q 84 62 120 60 Q 156 62 162 102 Q 120 94 78 102 Z" fill="${coatColor}" stroke="${accentColor}" stroke-width="1.2" />`
        : '';

  const glassesLayer = glasses
    ? `<circle cx="106" cy="120" r="10" fill="none" stroke="${accentColor}" stroke-width="1.8" />
       <circle cx="134" cy="120" r="10" fill="none" stroke="${accentColor}" stroke-width="1.8" />
       <line x1="116" y1="120" x2="124" y2="120" stroke="${accentColor}" stroke-width="1.5" />`
    : '';

  const mustacheLayer = mustache
    ? `<path d="M 105 142 Q 114 136 120 140 Q 126 136 135 142 Q 126 144 120 142 Q 114 144 105 142 Z" fill="${hairColor}" />`
    : '';

  const collarLayer =
    collarStyle === 'diplomat'
      ? `<path d="M 100 182 L 120 226 L 140 182 Z" fill="#FAF6ED" />
         <path d="M 116 190 L 120 224 L 124 190 Z" fill="${accentColor}" />`
      : collarStyle === 'cravat'
        ? `<path d="M 98 182 L 120 222 L 142 182 Z" fill="#F3EBDD" />
           <path d="M 110 186 L 130 186 L 125 212 L 115 212 Z" fill="#713B46" />`
        : collarStyle === 'turtleneck'
          ? `<rect x="102" y="176" width="36" height="22" rx="4" fill="${coatColor}" stroke="${accentColor}" stroke-opacity="0.4" />`
          : `<path d="M 96 184 L 120 228 L 144 184 Z" fill="#EFE6D5" />
             <path d="M 76 196 L 106 182 L 120 228 L 70 228 Z" fill="${coatColor}" />
             <path d="M 164 196 L 134 182 L 120 228 L 170 228 Z" fill="${coatColor}" />`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 300">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${bgTop}" />
        <stop offset="100%" stop-color="${bgBottom}" />
      </linearGradient>
      <radialGradient id="spot" cx="50%" cy="40%" r="58%">
        <stop offset="0%" stop-color="#FAF6ED" stop-opacity="0.16" />
        <stop offset="100%" stop-color="#0E0A08" stop-opacity="0.72" />
      </radialGradient>
    </defs>
    <rect width="240" height="300" fill="url(#bg)" />
    <rect width="240" height="300" fill="url(#spot)" />
    <rect x="10" y="10" width="220" height="280" fill="none" stroke="${accentColor}" stroke-opacity="0.32" stroke-width="1" />
    ${hairBack}
    <!-- Neck & Shoulders -->
    <rect x="107" y="156" width="26" height="32" rx="8" fill="${skinTone}" />
    <path d="M 38 300 L 48 214 Q 68 186 104 182 L 136 182 Q 172 186 192 214 L 202 300 Z" fill="${coatColor}" />
    ${collarLayer}
    <!-- Face -->
    <path d="M 88 112 Q 88 80 120 80 Q 152 80 152 112 Q 152 152 120 166 Q 88 152 88 112 Z" fill="${skinTone}" />
    <!-- Subtle facial shading & features -->
    <path d="M 98 112 Q 106 108 114 111" fill="none" stroke="#302622" stroke-width="1.8" stroke-linecap="round" />
    <path d="M 126 111 Q 134 108 142 112" fill="none" stroke="#302622" stroke-width="1.8" stroke-linecap="round" />
    <circle cx="106" cy="120" r="2.6" fill="#241C18" />
    <circle cx="134" cy="120" r="2.6" fill="#241C18" />
    <path d="M 120 119 L 118 134 L 123 135" fill="none" stroke="#302622" stroke-opacity="0.45" stroke-width="1.4" stroke-linecap="round" />
    <path d="M 111 146 Q 120 150 129 146" fill="none" stroke="#5A3336" stroke-width="1.7" stroke-linecap="round" />
    ${hairFront}
    ${mustacheLayer}
    ${glassesLayer}
    ${hatLayer}
    <!-- Archival film border label -->
    <text x="20" y="28" font-family="monospace" font-size="9" fill="${accentColor}" opacity="0.78">${plateCode}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const CASE_PORTRAITS: Record<string, string> = {
  // Case 002 — Alpine Night Express
  eleanor: buildPortraitSvgDataUri({
    initials: 'EW',
    plateCode: 'PLATE 02-A',
    bgTop: '#292228',
    bgBottom: '#151113',
    coatColor: '#3C2730',
    accentColor: '#B49A6A',
    skinTone: '#E8D5C4',
    hairColor: '#3B2B23',
    hairStyle: 'chignon',
    collarStyle: 'diplomat',
  }),
  viktor: buildPortraitSvgDataUri({
    initials: 'VH',
    plateCode: 'PLATE 02-B',
    bgTop: '#1F262C',
    bgBottom: '#121518',
    coatColor: '#24303C',
    accentColor: '#C5A96F',
    skinTone: '#DFC7B3',
    hairColor: '#4A433D',
    hairStyle: 'cap',
    mustache: true,
    hat: 'conductor',
    collarStyle: 'diplomat',
  }),
  amelie: buildPortraitSvgDataUri({
    initials: 'AL',
    plateCode: 'PLATE 02-C',
    bgTop: '#2B241E',
    bgBottom: '#17120F',
    coatColor: '#5B4638',
    accentColor: '#C99D9B',
    skinTone: '#ECCFC0',
    hairColor: '#2B1F1B',
    hairStyle: 'bob',
    hat: 'cloche',
    collarStyle: 'lapel',
  }),
  nikolai: buildPortraitSvgDataUri({
    initials: 'NW',
    plateCode: 'PLATE 02-D',
    bgTop: '#24231F',
    bgBottom: '#141310',
    coatColor: '#3A3531',
    accentColor: '#B49A6A',
    skinTone: '#E0CCB9',
    hairColor: '#7A7269',
    hairStyle: 'swept_beard',
    glasses: true,
    collarStyle: 'turtleneck',
  }),
  sebastian: buildPortraitSvgDataUri({
    initials: 'SC',
    plateCode: 'PLATE 02-E',
    bgTop: '#261D1C',
    bgBottom: '#14100F',
    coatColor: '#2B2320',
    accentColor: '#D4B982',
    skinTone: '#D9BEA9',
    hairColor: '#221C18',
    hairStyle: 'slick',
    mustache: true,
    collarStyle: 'cravat',
  }),

  // Case 003 — Kaisergarten Conservatory
  helena: buildPortraitSvgDataUri({
    initials: 'HW',
    plateCode: 'PLATE 03-A',
    bgTop: '#1E2B26',
    bgBottom: '#111815',
    coatColor: '#34473E',
    accentColor: '#A6AC91',
    skinTone: '#E6D4C3',
    hairColor: '#5B4A3F',
    hairStyle: 'bun',
    glasses: true,
    collarStyle: 'lapel',
  }),
  matthias: buildPortraitSvgDataUri({
    initials: 'MV',
    plateCode: 'PLATE 03-B',
    bgTop: '#262420',
    bgBottom: '#151310',
    coatColor: '#3D322C',
    accentColor: '#B49A6A',
    skinTone: '#DEC5B0',
    hairColor: '#3D332B',
    hairStyle: 'short_part',
    mustache: true,
    collarStyle: 'cravat',
  }),
  clara: buildPortraitSvgDataUri({
    initials: 'CB',
    plateCode: 'PLATE 03-C',
    bgTop: '#2B2225',
    bgBottom: '#161113',
    coatColor: '#663B44',
    accentColor: '#E1C59B',
    skinTone: '#EBD7C8',
    hairColor: '#5C2C25',
    hairStyle: 'waves',
    collarStyle: 'lapel',
  }),
  otto: buildPortraitSvgDataUri({
    initials: 'OR',
    plateCode: 'PLATE 03-D',
    bgTop: '#222422',
    bgBottom: '#121312',
    coatColor: '#48443C',
    accentColor: '#A6AC91',
    skinTone: '#D5B9A4',
    hairColor: '#5A554F',
    hairStyle: 'swept_beard',
    collarStyle: 'turtleneck',
  }),
  isabella_falk: buildPortraitSvgDataUri({
    initials: 'IF',
    plateCode: 'PLATE 03-E',
    bgTop: '#281F24',
    bgBottom: '#141013',
    coatColor: '#2B2129',
    accentColor: '#C99D9B',
    skinTone: '#EAD8CB',
    hairColor: '#1E1818',
    hairStyle: 'chignon',
    collarStyle: 'diplomat',
  }),

  // Case 004 — Banque Mercier
  margot: buildPortraitSvgDataUri({
    initials: 'MM',
    plateCode: 'PLATE 04-A',
    bgTop: '#212624',
    bgBottom: '#111413',
    coatColor: '#25322E',
    accentColor: '#C8B07D',
    skinTone: '#E7D4C3',
    hairColor: '#2A2320',
    hairStyle: 'chignon',
    glasses: true,
    collarStyle: 'diplomat',
  }),
  lucien: buildPortraitSvgDataUri({
    initials: 'LM',
    plateCode: 'PLATE 04-B',
    bgTop: '#27221E',
    bgBottom: '#14110F',
    coatColor: '#4B3E34',
    accentColor: '#B49A6A',
    skinTone: '#E2C9B6',
    hairColor: '#36281E',
    hairStyle: 'short_part',
    collarStyle: 'turtleneck',
  }),
  vivienne_roche: buildPortraitSvgDataUri({
    initials: 'VR',
    plateCode: 'PLATE 04-C',
    bgTop: '#252126',
    bgBottom: '#131115',
    coatColor: '#3A2E3B',
    accentColor: '#B49A6A',
    skinTone: '#E9D6C6',
    hairColor: '#69605A',
    hairStyle: 'bun',
    glasses: true,
    collarStyle: 'lapel',
  }),
  august: buildPortraitSvgDataUri({
    initials: 'AK',
    plateCode: 'PLATE 04-D',
    bgTop: '#26211B',
    bgBottom: '#14110D',
    coatColor: '#524033',
    accentColor: '#D4B982',
    skinTone: '#DCC2AE',
    hairColor: '#8B8177',
    hairStyle: 'swept_beard',
    glasses: true,
    collarStyle: 'cravat',
  }),
  isabelle_laurent: buildPortraitSvgDataUri({
    initials: 'IL',
    plateCode: 'PLATE 04-E',
    bgTop: '#291E21',
    bgBottom: '#151011',
    coatColor: '#5C313A',
    accentColor: '#C99D9B',
    skinTone: '#EBD7C9',
    hairColor: '#3D2322',
    hairStyle: 'waves',
    collarStyle: 'lapel',
  }),
};
