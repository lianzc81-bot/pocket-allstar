// Collectible Streetwear / Comic NBA Gear Card SVG Artwork Renderer
import { GEAR_QUALITIES } from './data.js';

let gUid = 0;

const SERIES_PALETTES = {
  plain:   { primary: '#334155', secondary: '#cbd5e1', glow: '#64748b', accent: '#f1f5f9', emblem: '⚙️' },
  mamba:   { primary: '#18181b', secondary: '#fbbf24', glow: '#f59e0b', accent: '#fef08a', emblem: '🐍' },
  splash:  { primary: '#0c4a6e', secondary: '#38bdf8', glow: '#0ea5e9', accent: '#e0f2fe', emblem: '💦' },
  dynasty: { primary: '#7f1d1d', secondary: '#f472b6', glow: '#e11d48', accent: '#fecdd3', emblem: '🛡️' },
};

export function renderGearSVG(seriesId, slotId, tier = 0) {
  gUid += 1;
  const uid = `g_${seriesId}_${slotId}_${tier}_${gUid}`;
  const pal = SERIES_PALETTES[seriesId] || SERIES_PALETTES.plain;
  const q = GEAR_QUALITIES[tier] || GEAR_QUALITIES[0];
  const frameTier = q.frame || 'c';

  // Dynamic rarity backdrop (C-/C/C+ -> steel, B-/B/B+ -> blue, A-/A/A+ -> purple, S -> finals gold)
  let bgLayer = '';
  if (frameTier === 's') {
    bgLayer = `
      <radialGradient id="bg_${uid}" cx="50%" cy="45%" r="65%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="45%" stop-color="#d97706"/>
        <stop offset="100%" stop-color="#271203"/>
      </radialGradient>
      <rect width="140" height="140" fill="url(#bg_${uid})"/>
      <polygon points="70,70 0,0 38,0" fill="#fffbeb" opacity="0.24"/>
      <polygon points="70,70 140,0 102,0" fill="#fffbeb" opacity="0.24"/>
      <polygon points="70,70 140,140 102,140" fill="#fffbeb" opacity="0.16"/>
      <polygon points="70,70 0,140 38,140" fill="#fffbeb" opacity="0.16"/>
      <path d="M22 25 L25 32 L32 35 L25 38 L22 45 L19 38 L12 35 L19 32 Z" fill="#fffbeb" opacity="0.9"/>
      <path d="M116 24 L118 29 L123 31 L118 33 L116 38 L114 33 L109 31 L114 29 Z" fill="#fef08a" opacity="0.9"/>
    `;
  } else if (frameTier === 'a') {
    bgLayer = `
      <radialGradient id="bg_${uid}" cx="50%" cy="45%" r="65%">
        <stop offset="0%" stop-color="#e9d5ff"/>
        <stop offset="45%" stop-color="#7c3aed"/>
        <stop offset="100%" stop-color="#170b2b"/>
      </radialGradient>
      <rect width="140" height="140" fill="url(#bg_${uid})"/>
      <polygon points="70,70 0,20 0,55" fill="#f3e8ff" opacity="0.15"/>
      <polygon points="70,70 140,20 140,55" fill="#f3e8ff" opacity="0.15"/>
    `;
  } else if (frameTier === 'b') {
    bgLayer = `
      <radialGradient id="bg_${uid}" cx="50%" cy="45%" r="65%">
        <stop offset="0%" stop-color="#7dd3fc"/>
        <stop offset="48%" stop-color="#0369a1"/>
        <stop offset="100%" stop-color="#081c30"/>
      </radialGradient>
      <rect width="140" height="140" fill="url(#bg_${uid})"/>
      <path d="M0 112 L140 30 L140 55 L0 137 Z" fill="#e0f2fe" opacity="0.12"/>
    `;
  } else {
    bgLayer = `
      <radialGradient id="bg_${uid}" cx="50%" cy="45%" r="65%">
        <stop offset="0%" stop-color="#64748b"/>
        <stop offset="50%" stop-color="#334155"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </radialGradient>
      <rect width="140" height="140" fill="url(#bg_${uid})"/>
    `;
  }

  // Series energy pattern behind item
  let energyRing = `
    <circle cx="70" cy="70" r="46" fill="none" stroke="${pal.secondary}" stroke-width="2.5" stroke-dasharray="10 6" opacity="0.55"/>
    <circle cx="70" cy="70" r="36" fill="${pal.primary}" opacity="0.35"/>
  `;

  let itemArt = '';
  if (slotId === 'shoes') {
    // High-top Signature Basketball Sneaker
    itemArt = `
      <g transform="translate(0, 6) rotate(-10 70 70)">
        <!-- Drop shadow -->
        <ellipse cx="70" cy="108" rx="46" ry="8" fill="rgba(0,0,0,0.45)"/>
        <!-- Midsole / Air Cushion -->
        <path d="M22 92 C24 103 114 104 120 92 L118 82 L24 84 Z" fill="#f8fafc" stroke="#080b14" stroke-width="3.2" stroke-linejoin="round"/>
        <rect x="34" y="88" width="22" height="7" rx="3.5" fill="${pal.secondary}" stroke="#080b14" stroke-width="1.8"/>
        <rect x="86" y="88" width="18" height="6" rx="3" fill="${pal.glow}" stroke="#080b14" stroke-width="1.6"/>
        <!-- Upper Sneaker Body -->
        <path d="M26 84 L32 42 C38 38 56 38 64 46 L78 60 C92 63 112 69 118 83 Z" fill="url(#main_${uid})" stroke="#080b14" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Collar Accent -->
        <path d="M31 44 C41 37 56 39 64 47 L59 55 C51 50 40 49 30 53 Z" fill="${pal.secondary}" stroke="#080b14" stroke-width="2.5"/>
        <!-- Side Speed Wings / Signature Graphic -->
        <path d="M38 76 L72 64 L96 74 L68 78 Z" fill="${pal.secondary}" stroke="#080b14" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M44 74 L70 67 L84 73" fill="none" stroke="${pal.accent}" stroke-width="2" stroke-linecap="round"/>
        <!-- Laces -->
        <path d="M62 50 L70 46 M67 56 L75 52 M73 62 L81 58" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>
        <!-- Toe cap highlight -->
        <path d="M98 73 Q109 75 113 80" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>
      </g>
    `;
  } else if (slotId === 'sleeve') {
    // Pro Compression Shooter Arm Sleeve + Power Band
    itemArt = `
      <g transform="rotate(14 70 70)">
        <ellipse cx="70" cy="112" rx="34" ry="7" fill="rgba(0,0,0,0.4)"/>
        <!-- Sleeve Tube -->
        <path d="M46 24 C56 20 84 20 94 24 L86 112 C76 116 64 116 54 112 Z" fill="url(#main_${uid})" stroke="#080b14" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Top & Bottom Grip Bands -->
        <path d="M47 26 C57 22 83 22 93 26 L92 35 C82 31 58 31 48 35 Z" fill="${pal.secondary}" stroke="#080b14" stroke-width="2.4"/>
        <path d="M55 103 C65 107 75 107 85 103 L86 112 C76 116 64 116 54 112 Z" fill="${pal.secondary}" stroke="#080b14" stroke-width="2.4"/>
        <!-- Hex Elbow Armor Pad -->
        <polygon points="70,46 86,56 84,78 70,88 56,78 54,56" fill="#0f172a" stroke="${pal.secondary}" stroke-width="3"/>
        <polygon points="70,53 79,59 78,74 70,80 62,74 61,59" fill="${pal.glow}" opacity="0.85"/>
        <!-- Comic Lightning / Highlight -->
        <path d="M72 56 L66 67 L73 67 L68 78" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M53 42 L57 96" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.28"/>
      </g>
    `;
  } else {
    // Armored Pro Knee Pad / Headband Shield
    itemArt = `
      <g>
        <ellipse cx="70" cy="114" rx="38" ry="7" fill="rgba(0,0,0,0.42)"/>
        <!-- Compression Wrap Base -->
        <path d="M38 30 C52 24 88 24 102 30 L96 108 C82 114 58 114 44 108 Z" fill="url(#main_${uid})" stroke="#080b14" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Straps -->
        <rect x="38" y="34" width="64" height="10" rx="4" fill="${pal.secondary}" stroke="#080b14" stroke-width="2.4"/>
        <rect x="43" y="94" width="54" height="10" rx="4" fill="${pal.secondary}" stroke="#080b14" stroke-width="2.4"/>
        <!-- Central Sculpted Shield Pad -->
        <path d="M46 50 C58 44 82 44 94 50 L90 84 C78 93 62 93 50 84 Z" fill="#111827" stroke="${pal.secondary}" stroke-width="3.2" stroke-linejoin="round"/>
        <!-- Inner Hex Armor Plates -->
        <path d="M54 56 L70 50 L86 56 L83 78 L70 85 L57 78 Z" fill="${pal.glow}" stroke="#080b14" stroke-width="2"/>
        <path d="M60 61 L70 57 L80 61" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.75"/>
        <circle cx="70" cy="70" r="6" fill="${pal.accent}" stroke="#080b14" stroke-width="2"/>
      </g>
    `;
  }

  return `
    <svg viewBox="0 0 140 140" class="avatar-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="main_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${pal.glow}"/>
          <stop offset="45%" stop-color="${pal.primary}"/>
          <stop offset="100%" stop-color="#090c18"/>
        </linearGradient>
      </defs>
      ${bgLayer}
      ${energyRing}
      ${itemArt}
      <!-- Corner Quality Glow Frame -->
      <rect width="140" height="140" fill="none" stroke="${q.color}" stroke-width="4" opacity="0.55"/>
    </svg>
  `;
}
