// v3.0.0 Collectible Streetwear / Comic NBA 10-Slot Gear SVG Artwork Renderer
import { GEAR_QUALITIES } from './data.js';

let gUid = 0;

export const SERIES_PALETTES = {
  plain:   { primary: '#334155', secondary: '#cbd5e1', glow: '#64748b', accent: '#f1f5f9', emblem: '⚙️' },
  mamba:   { primary: '#18181b', secondary: '#fbbf24', glow: '#f59e0b', accent: '#fef08a', emblem: '🐍' },
  splash:  { primary: '#0c4a6e', secondary: '#38bdf8', glow: '#0ea5e9', accent: '#e0f2fe', emblem: '💦' },
  dynasty: { primary: '#7f1d1d', secondary: '#f472b6', glow: '#e11d48', accent: '#fecdd3', emblem: '🛡️' },
  air:     { primary: '#7c2d12', secondary: '#fb923c', glow: '#f97316', accent: '#ffedd5', emblem: '⚡' },
};

export function renderGearSVG(seriesId, slotId, tier = 0) {
  gUid += 1;
  const uid = `g_${seriesId}_${slotId}_${tier}_${gUid}`;
  const pal = SERIES_PALETTES[seriesId] || SERIES_PALETTES.plain;
  const q = GEAR_QUALITIES[tier] || GEAR_QUALITIES[0];
  const frameTier = q.frame || 'c';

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
    `;
  } else if (frameTier === 'a') {
    bgLayer = `
      <radialGradient id="bg_${uid}" cx="50%" cy="45%" r="65%">
        <stop offset="0%" stop-color="#e9d5ff"/>
        <stop offset="45%" stop-color="#7c3aed"/>
        <stop offset="100%" stop-color="#170b2b"/>
      </radialGradient>
      <rect width="140" height="140" fill="url(#bg_${uid})"/>
    `;
  } else if (frameTier === 'b') {
    bgLayer = `
      <radialGradient id="bg_${uid}" cx="50%" cy="45%" r="65%">
        <stop offset="0%" stop-color="#7dd3fc"/>
        <stop offset="48%" stop-color="#0369a1"/>
        <stop offset="100%" stop-color="#081c30"/>
      </radialGradient>
      <rect width="140" height="140" fill="url(#bg_${uid})"/>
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

  const energyRing = `
    <circle cx="70" cy="70" r="46" fill="none" stroke="${pal.secondary}" stroke-width="2.4" stroke-dasharray="10 6" opacity="0.55"/>
    <circle cx="70" cy="70" r="36" fill="${pal.primary}" opacity="0.32"/>
  `;

  let itemArt = '';
  if (slotId === 'shoes') {
    itemArt = `
      <g transform="translate(0, 6) rotate(-10 70 70)">
        <ellipse cx="70" cy="108" rx="46" ry="8" fill="rgba(0,0,0,0.45)"/>
        <path d="M22 92 C24 103 114 104 120 92 L118 82 L24 84 Z" fill="#f8fafc" stroke="#080b14" stroke-width="3.2" stroke-linejoin="round"/>
        <rect x="34" y="88" width="22" height="7" rx="3.5" fill="${pal.secondary}" stroke="#080b14" stroke-width="1.8"/>
        <path d="M26 84 L32 42 C38 38 56 38 64 46 L78 60 C92 63 112 69 118 83 Z" fill="url(#main_${uid})" stroke="#080b14" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M31 44 C41 37 56 39 64 47 L59 55 C51 50 40 49 30 53 Z" fill="${pal.secondary}" stroke="#080b14" stroke-width="2.5"/>
        <path d="M38 76 L72 64 L96 74 L68 78 Z" fill="${pal.secondary}" stroke="#080b14" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M62 50 L70 46 M67 56 L75 52 M73 62 L81 58" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>
      </g>
    `;
  } else if (slotId === 'sleeve') {
    itemArt = `
      <g transform="rotate(14 70 70)">
        <ellipse cx="70" cy="112" rx="34" ry="7" fill="rgba(0,0,0,0.4)"/>
        <path d="M46 24 C56 20 84 20 94 24 L86 112 C76 116 64 116 54 112 Z" fill="url(#main_${uid})" stroke="#080b14" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M47 26 C57 22 83 22 93 26 L92 35 C82 31 58 31 48 35 Z" fill="${pal.secondary}" stroke="#080b14" stroke-width="2.4"/>
        <path d="M55 103 C65 107 75 107 85 103 L86 112 C76 116 64 116 54 112 Z" fill="${pal.secondary}" stroke="#080b14" stroke-width="2.4"/>
        <polygon points="70,46 86,56 84,78 70,88 56,78 54,56" fill="#0f172a" stroke="${pal.secondary}" stroke-width="3"/>
        <path d="M72 56 L66 67 L73 67 L68 78" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    `;
  } else if (slotId === 'headband') {
    itemArt = `
      <g>
        <ellipse cx="70" cy="108" rx="44" ry="7" fill="rgba(0,0,0,0.4)"/>
        <path d="M22 60 C34 42 106 42 118 60 L114 88 C98 76 42 76 26 88 Z" fill="url(#main_${uid})" stroke="#080b14" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M24 68 C42 54 98 54 116 68" fill="none" stroke="${pal.secondary}" stroke-width="5"/>
        <circle cx="70" cy="63" r="11" fill="#0f172a" stroke="${pal.secondary}" stroke-width="2.8"/>
        <polygon points="70,56 73,62 79,63 74,67 76,73 70,70 64,73 66,67 61,63 67,62" fill="${pal.accent}"/>
      </g>
    `;
  } else if (slotId === 'goggles') {
    itemArt = `
      <g>
        <ellipse cx="70" cy="108" rx="44" ry="7" fill="rgba(0,0,0,0.4)"/>
        <path d="M18 64 C24 52 116 52 122 64 L118 82 C110 88 90 88 78 78 L70 72 L62 78 C50 88 30 88 22 82 Z" fill="url(#main_${uid})" stroke="#080b14" stroke-width="3.4" stroke-linejoin="round"/>
        <rect x="26" y="59" width="36" height="20" rx="8" fill="${pal.secondary}" stroke="#080b14" stroke-width="2.5"/>
        <rect x="78" y="59" width="36" height="20" rx="8" fill="${pal.secondary}" stroke="#080b14" stroke-width="2.5"/>
        <path d="M32 64 L44 64 M84 64 L96 64" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
      </g>
    `;
  } else if (slotId === 'shirt') {
    itemArt = `
      <g>
        <ellipse cx="70" cy="116" rx="40" ry="7" fill="rgba(0,0,0,0.4)"/>
        <path d="M44 26 L20 44 L32 62 L44 54 L44 110 L96 110 L96 54 L108 62 L120 44 L96 26 L82 32 C76 37 64 37 58 32 Z" fill="url(#main_${uid})" stroke="#080b14" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M56 30 C64 40 76 40 84 30" fill="none" stroke="${pal.secondary}" stroke-width="3.5"/>
        <path d="M48 56 L70 72 L92 56 M48 76 L70 92 L92 76" fill="none" stroke="${pal.secondary}" stroke-width="3" opacity="0.85"/>
      </g>
    `;
  } else if (slotId === 'elbow') {
    itemArt = `
      <g transform="rotate(-18 70 70)">
        <ellipse cx="70" cy="112" rx="34" ry="7" fill="rgba(0,0,0,0.4)"/>
        <path d="M40 38 C56 30 84 30 100 38 L94 102 C80 110 60 110 46 102 Z" fill="url(#main_${uid})" stroke="#080b14" stroke-width="3.4"/>
        <ellipse cx="70" cy="70" rx="22" ry="18" fill="#0f172a" stroke="${pal.secondary}" stroke-width="3.2"/>
        <ellipse cx="70" cy="70" rx="12" ry="10" fill="${pal.glow}" stroke="${pal.accent}" stroke-width="2"/>
      </g>
    `;
  } else if (slotId === 'wrist') {
    itemArt = `
      <g>
        <ellipse cx="70" cy="110" rx="38" ry="7" fill="rgba(0,0,0,0.4)"/>
        <rect x="34" y="42" width="72" height="56" rx="18" fill="url(#main_${uid})" stroke="#080b14" stroke-width="3.4"/>
        <rect x="36" y="54" width="68" height="10" fill="${pal.secondary}"/>
        <rect x="36" y="76" width="68" height="10" fill="${pal.secondary}"/>
        <circle cx="70" cy="70" r="10" fill="#0f172a" stroke="${pal.accent}" stroke-width="2.4"/>
      </g>
    `;
  } else if (slotId === 'waist') {
    itemArt = `
      <g>
        <ellipse cx="70" cy="110" rx="46" ry="7" fill="rgba(0,0,0,0.4)"/>
        <path d="M20 52 C44 44 96 44 120 52 L116 92 C94 98 46 98 24 92 Z" fill="url(#main_${uid})" stroke="#080b14" stroke-width="3.4" stroke-linejoin="round"/>
        <rect x="52" y="50" width="36" height="40" rx="6" fill="#0f172a" stroke="${pal.secondary}" stroke-width="3"/>
        <polygon points="70,58 80,70 70,82 60,70" fill="${pal.glow}" stroke="${pal.accent}" stroke-width="2"/>
      </g>
    `;
  } else if (slotId === 'tights') {
    itemArt = `
      <g>
        <ellipse cx="70" cy="118" rx="38" ry="6" fill="rgba(0,0,0,0.4)"/>
        <path d="M36 24 L104 24 L100 114 L78 114 L70 64 L62 114 L40 114 Z" fill="url(#main_${uid})" stroke="#080b14" stroke-width="3.4" stroke-linejoin="round"/>
        <rect x="36" y="24" width="68" height="11" fill="${pal.secondary}" stroke="#080b14" stroke-width="2.2"/>
        <path d="M46 48 L48 104 M94 48 L92 104" stroke="${pal.secondary}" stroke-width="3.2" stroke-linecap="round"/>
      </g>
    `;
  } else {
    // Knee Pad ('pad')
    itemArt = `
      <g>
        <ellipse cx="70" cy="114" rx="38" ry="7" fill="rgba(0,0,0,0.42)"/>
        <path d="M38 30 C52 24 88 24 102 30 L96 108 C82 114 58 114 44 108 Z" fill="url(#main_${uid})" stroke="#080b14" stroke-width="3.4" stroke-linejoin="round"/>
        <rect x="38" y="34" width="64" height="10" rx="4" fill="${pal.secondary}" stroke="#080b14" stroke-width="2.4"/>
        <rect x="43" y="94" width="54" height="10" rx="4" fill="${pal.secondary}" stroke="#080b14" stroke-width="2.4"/>
        <path d="M46 50 C58 44 82 44 94 50 L90 84 C78 93 62 93 50 84 Z" fill="#111827" stroke="${pal.secondary}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M54 56 L70 50 L86 56 L83 78 L70 85 L57 78 Z" fill="${pal.glow}" stroke="#080b14" stroke-width="2"/>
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
      <rect width="140" height="140" fill="none" stroke="${q.color}" stroke-width="4" opacity="0.55"/>
    </svg>
  `;
}
