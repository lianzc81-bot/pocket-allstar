// Refined Cel-Shaded Comic NBA Cartoon Avatar SVG Generator

function shadeHex(hex, percent) {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + Math.round(2.55 * percent)));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + Math.round(2.55 * percent)));
  const b = Math.min(255, Math.max(0, (num & 0x0000ff) + Math.round(2.55 * percent)));
  return '#' + (0x1000000 + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

let svgUid = 0;

// Caricature face & body proportions for iconic recognizability
// face: 'rect' (国字长方脸) | 'wide' (宽胖圆脸) | 'long' (修长瘦脸) | 'sharp' (硬朗棱角) | 'default'
// build: 'heavy' (霸王超宽壮) | 'tank' (坦克宽肩) | 'slim' (修长窄肩) | 'default'
const PLAYER_MORPHS = {
  c_yao:      { face: 'rect',  build: 'tank' },   // 姚明：标志性长方形国字脸 + 高大身板
  c_shaq:     { face: 'wide',  build: 'heavy' },  // 大鲨鱼奥尼尔：超宽胖圆脸 + 霸王粗脖满屏宽肩
  c_jokic:    { face: 'wide',  build: 'heavy' },  // 五花肉约基奇：圆润宽脸 + 敦实身板
  pf_zion:    { face: 'wide',  build: 'heavy' },  // 胖虎锡安：圆胖重型坦克
  pg_rookie:  { face: 'wide',  build: 'heavy' },  // 公园小胖：圆润小胖
  pg_luka:    { face: 'wide',  build: 'tank' },   // 胖77东契奇：微胖宽脸
  c_embiid:   { face: 'wide',  build: 'tank' },   // 大帝恩比德：高大壮硕
  c_boban:    { face: 'rect',  build: 'tank' },   // 博班：方正巨人脸
  c_howard:   { face: 'default', build: 'tank' }, // 魔兽霍华德：宽肩健壮体型 + 协调颈部线条
  sf_lebron:  { face: 'sharp', build: 'tank' },   // 小皇帝詹姆斯：棱角硬汉 + 坦克宽肩
  pf_giannis: { face: 'sharp', build: 'tank' },   // 字母哥：硬朗轮廓 + 肌肉宽肩
  pf_rookie:  { face: 'rect',  build: 'tank' },   // 工地大壮：方脸肌肉男
  sg_mj:      { face: 'sharp', build: 'default' },// 飞人乔丹：硬朗精干下颌
  sg_kobe:    { face: 'sharp', build: 'default' },// 黑曼巴科比：锐利棱角脸
  pf_duncan:  { face: 'long',  build: 'tank' },   // 石佛邓肯：沉稳修长脸
  pf_lzc:     { face: 'sharp', build: 'tank' },   // 老刀：硬朗前锋身材
  sf_kd:      { face: 'long',  build: 'slim' },   // 死神杜兰特：标志性瘦高修长脸 + 窄肩
  c_wemby:    { face: 'long',  build: 'slim' },   // 外星人文班：超瘦长脸 + 修长细肩
  pf_chet:    { face: 'long',  build: 'slim' },   // 独角兽切特：瘦高竹竿身型
  sf_ingram:  { face: 'long',  build: 'slim' },   // 莺歌英格拉姆：修长瘦削
  c_rookie:   { face: 'long',  build: 'slim' },   // 社区阿强：两米一电线杆
  pg_curry:   { face: 'default', build: 'slim' }, // 库日天：灵巧后卫身型
  pg_trae:    { face: 'default', build: 'slim' }, // 吹杨：瘦小灵动后卫
};

export function renderAvatarSVG(player, silhouette = false, gradeTier = null) {
  svgUid += 1;
  const uid = `${player.id}_${svgUid}`;
  const a = player.avatar;

  if (silhouette) {
    return `
      <svg viewBox="0 0 140 140" class="avatar-svg silhouette" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="sil_${uid}" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#334155"/>
            <stop offset="100%" stop-color="#090d1a"/>
          </radialGradient>
        </defs>
        <rect width="140" height="140" fill="url(#sil_${uid})"/>
        <circle cx="70" cy="54" r="34" fill="#1e293b" opacity="0.55"/>
        <path d="M22 142 C25 100 115 100 118 142 Z" fill="#172033"/>
        <path d="M43 52 C43 27 97 27 97 52 C97 74 85 88 70 88 C55 88 43 74 43 52 Z" fill="#172033"/>
        <text x="70" y="72" text-anchor="middle" font-size="40" font-weight="900" fill="#475569" font-family="Impact, sans-serif">?</text>
      </svg>
    `;
  }

  const skinBase = a.skin;
  const skinShadow = shadeHex(skinBase, -18);
  const skinLight = shadeHex(skinBase, 14);
  const jerseyDark = shadeHex(a.jersey, -22);
  const jerseyLight = shadeHex(a.jersey, 16);
  const hairLight = shadeHex(a.hairColor, 22);

  // Derive visual tier from gradeTier or player.grade (C-/C/C+ -> c, B-/B/B+ -> b, A-/A/A+ -> a, S -> s, SS -> ss, SSR -> ssr)
  const gStr = (player.grade || 'C').toLowerCase();
  const tier = gradeTier || (gStr === 'ssr' ? 'ssr' : gStr === 'ss' ? 'ss' : gStr === 's' ? 's' : gStr.startsWith('a') ? 'a' : gStr.startsWith('b') ? 'b' : 'c');

  // Rarity / Grade backdrop energy effects
  let rarityBackdrop = '';
  if (tier === 'ssr') {
    // SSR: Rainbow Holographic Starburst Backdrop (炫彩流光星芒背景)
    rarityBackdrop = `
      <linearGradient id="holoBg_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ec4899"/>
        <stop offset="35%" stop-color="#8b5cf6"/>
        <stop offset="70%" stop-color="#06b6d4"/>
        <stop offset="100%" stop-color="#fbbf24"/>
      </linearGradient>
      <rect width="140" height="140" fill="url(#holoBg_${uid})" opacity="0.95"/>
      <polygon points="70,70 0,0 32,0" fill="#fff" opacity="0.22"/>
      <polygon points="70,70 140,0 108,0" fill="#fff" opacity="0.22"/>
      <polygon points="70,70 140,95 140,55" fill="#fff" opacity="0.18"/>
      <polygon points="70,70 0,95 0,55" fill="#fff" opacity="0.18"/>
      <circle cx="24" cy="24" r="3" fill="#fff" opacity="0.92"/>
      <circle cx="116" cy="28" r="2.5" fill="#fef08a" opacity="0.92"/>
      <path d="M114 54 L117 61 L124 64 L117 67 L114 74 L111 67 L104 64 L111 61 Z" fill="#fff" opacity="0.95"/>
      <path d="M22 68 L24 73 L29 75 L24 77 L22 82 L20 77 L15 75 L20 73 Z" fill="#fef08a" opacity="0.95"/>
    `;
  } else if (tier === 'ss') {
    // SS: Former S Radiant Gold Sunburst Backdrop (旋光烈日圣金背景)
    rarityBackdrop = `
      <radialGradient id="legBg_${uid}" cx="50%" cy="38%" r="68%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="45%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#451a03"/>
      </radialGradient>
      <rect width="140" height="140" fill="url(#legBg_${uid})"/>
      <polygon points="70,68 10,0 42,0" fill="#fef9c3" opacity="0.22"/>
      <polygon points="70,68 130,0 98,0" fill="#fef9c3" opacity="0.22"/>
      <polygon points="70,68 140,50 140,86" fill="#fef9c3" opacity="0.16"/>
      <polygon points="70,68 0,50 0,86" fill="#fef9c3" opacity="0.16"/>
      <path d="M24 26 L26.5 32 L32.5 34.5 L26.5 37 L24 43 L21.5 37 L15.5 34.5 L21.5 32 Z" fill="#fffbeb" opacity="0.9"/>
      <path d="M115 22 L117 27 L122 29 L117 31 L115 36 L113 31 L108 29 L113 27 Z" fill="#fffbeb" opacity="0.85"/>
    `;
  } else if (tier === 's') {
    // S: Clean Metallic Gold Gradient Backdrop (典雅纯金渐变背景)
    rarityBackdrop = `
      <radialGradient id="goldBg_${uid}" cx="50%" cy="40%" r="68%">
        <stop offset="0%" stop-color="#fde047"/>
        <stop offset="50%" stop-color="#b45309"/>
        <stop offset="100%" stop-color="#271203"/>
      </radialGradient>
      <rect width="140" height="140" fill="url(#goldBg_${uid})"/>
    `;
  } else if (tier === 'a') {
    rarityBackdrop = `
      <radialGradient id="epBg_${uid}" cx="50%" cy="40%" r="68%">
        <stop offset="0%" stop-color="#d8b4fe"/>
        <stop offset="48%" stop-color="#7c3aed"/>
        <stop offset="100%" stop-color="#1e1038"/>
      </radialGradient>
      <rect width="140" height="140" fill="url(#epBg_${uid})"/>
      <polygon points="70,70 0,18 0,48" fill="#f3e8ff" opacity="0.14"/>
      <polygon points="70,70 140,18 140,48" fill="#f3e8ff" opacity="0.14"/>
      <circle cx="22" cy="30" r="2.2" fill="#e9d5ff" opacity="0.8"/>
      <circle cx="118" cy="36" r="2.5" fill="#e9d5ff" opacity="0.8"/>
    `;
  } else if (tier === 'b') {
    rarityBackdrop = `
      <radialGradient id="raBg_${uid}" cx="50%" cy="42%" r="68%">
        <stop offset="0%" stop-color="#7dd3fc"/>
        <stop offset="52%" stop-color="#0284c7"/>
        <stop offset="100%" stop-color="#082038"/>
      </radialGradient>
      <rect width="140" height="140" fill="url(#raBg_${uid})"/>
      <path d="M0 110 L140 35 L140 58 L0 133 Z" fill="#e0f2fe" opacity="0.12"/>
    `;
  } else {
    rarityBackdrop = `
      <radialGradient id="coBg_${uid}" cx="50%" cy="42%" r="68%">
        <stop offset="0%" stop-color="#64748b"/>
        <stop offset="55%" stop-color="#334155"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </radialGradient>
      <rect width="140" height="140" fill="url(#coBg_${uid})"/>
      <path d="M0 105 L140 45 L140 60 L0 120 Z" fill="#ffffff" opacity="0.06"/>
    `;
  }

  // Hair styles (layered with highlight)
  let backHair = '';
  let frontHair = '';
  switch (a.hair) {
    case 'afro':
      backHair = `
        <path d="M27 56 C22 25 46 8 70 10 C94 8 118 25 113 56 C112 72 98 78 70 76 C42 78 28 72 27 56 Z" fill="${a.hairColor}" stroke="#090c18" stroke-width="3.2"/>
        <path d="M40 24 C50 16 65 15 76 19" fill="none" stroke="${hairLight}" stroke-width="4" stroke-linecap="round" opacity="0.5"/>
      `;
      frontHair = `<path d="M41 44 C52 34 88 34 99 44 C92 31 48 31 41 44 Z" fill="${a.hairColor}"/>`;
      break;
    case 'mohawk':
      frontHair = `
        <path d="M58 34 L54 12 L64 17 L70 5 L76 17 L86 12 L82 34 Z" fill="${a.hairColor}" stroke="#090c18" stroke-width="3" stroke-linejoin="round"/>
        <path d="M64 26 L70 11 L74 26" fill="none" stroke="${hairLight}" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/>
      `;
      break;
    case 'spiky':
      frontHair = `
        <path d="M38 50 L36 30 L48 35 L54 17 L66 28 L76 14 L85 29 L98 22 L102 50 C92 39 48 39 38 50 Z" fill="${a.hairColor}" stroke="#090c18" stroke-width="3" stroke-linejoin="round"/>
        <path d="M55 24 L64 31 M76 21 L82 31" stroke="${hairLight}" stroke-width="2.5" stroke-linecap="round" opacity="0.55"/>
      `;
      break;
    case 'cornrows':
      frontHair = `
        <path d="M39 51 C39 22 101 22 101 51 C91 40 49 40 39 51 Z" fill="${a.hairColor}" stroke="#090c18" stroke-width="3"/>
        <path d="M50 28 C51 35 50 40 49 44 M60 25 C60 33 60 38 60 42 M70 24 L70 41 M80 25 C80 33 80 38 80 42 M90 28 C89 35 90 40 91 44" stroke="${hairLight}" stroke-width="2.2" stroke-linecap="round" opacity="0.55"/>
      `;
      break;
    case 'fade':
      frontHair = `
        <path d="M40 50 L40 30 C40 19 100 19 100 30 L100 50 C90 38 50 38 40 50 Z" fill="${a.hairColor}" stroke="#090c18" stroke-width="3"/>
        <path d="M48 27 Q70 23 92 27" fill="none" stroke="${hairLight}" stroke-width="3.2" stroke-linecap="round" opacity="0.5"/>
      `;
      break;
    case 'short':
      frontHair = `
        <path d="M39 51 C38 22 102 22 101 51 C90 39 50 39 39 51 Z" fill="${a.hairColor}" stroke="#090c18" stroke-width="3"/>
        <path d="M50 30 Q68 24 88 30" fill="none" stroke="${hairLight}" stroke-width="3.2" stroke-linecap="round" opacity="0.48"/>
      `;
      break;
    case 'slick':
      // 背头：光洁后梳高蓬背头 + 亮泽高光
      frontHair = `
        <path d="M38 51 C37 22 54 14 72 15 C92 16 104 26 102 51 C96 36 86 33 70 33 C54 33 44 36 38 51 Z" fill="${a.hairColor}" stroke="#090c18" stroke-width="3" stroke-linejoin="round"/>
        <path d="M48 26 Q70 19 92 25" fill="none" stroke="${hairLight}" stroke-width="3.2" stroke-linecap="round" opacity="0.65"/>
        <path d="M52 32 Q70 26 88 31" fill="none" stroke="${hairLight}" stroke-width="2" stroke-linecap="round" opacity="0.45"/>
      `;
      break;
    case 'flattop':
      // 平头：干净利落方正平顶
      frontHair = `
        <path d="M40 50 L40 24 L100 24 L100 50 C92 38 48 38 40 50 Z" fill="${a.hairColor}" stroke="#090c18" stroke-width="3" stroke-linejoin="round"/>
        <line x1="45" y1="28" x2="95" y2="28" stroke="${hairLight}" stroke-width="2.8" stroke-linecap="round" opacity="0.55"/>
      `;
      break;
    case 'frontspike':
      // 美式前刺：两侧剃短、前额立体前刺尖发
      frontHair = `
        <path d="M40 50 C40 32 45 24 52 24 L58 15 L65 23 L72 13 L79 23 L87 16 L91 26 C97 29 100 36 100 50 C91 37 49 37 40 50 Z" fill="${a.hairColor}" stroke="#090c18" stroke-width="3" stroke-linejoin="round"/>
        <path d="M58 21 L64 29 M72 18 L76 28 M85 21 L88 29" stroke="${hairLight}" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>
      `;
      break;
    case 'buzz':
      frontHair = `
        <path d="M40 48 C42 26 98 26 100 48 C88 39 52 39 40 48 Z" fill="${a.hairColor}" opacity="0.86"/>
      `;
      break;
    case 'bald':
    default:
      frontHair = `
        <ellipse cx="57" cy="36" rx="11" ry="4.5" fill="#ffffff" opacity="0.42" transform="rotate(-20 57 36)"/>
        <circle cx="48" cy="42" r="2.2" fill="#ffffff" opacity="0.35"/>
      `;
      break;
  }

  // Accessories on head
  let headAcc = '';
  if (a.acc === 'headband') {
    headAcc = `
      <path d="M38 42 Q70 37 102 42 L101 52 Q70 47 39 52 Z" fill="${a.accent}" stroke="#090c18" stroke-width="2.6"/>
      <path d="M42 44 Q70 40 98 44" fill="none" stroke="#ffffff" stroke-width="1.5" opacity="0.5"/>
      <rect x="65" y="42" width="10" height="6" rx="2" fill="${a.jersey}" stroke="#090c18" stroke-width="1.5"/>
    `;
  } else if (a.acc === 'crown') {
    headAcc = `
      <path d="M46 31 L49 12 L60 22 L70 7 L80 22 L91 12 L94 31 Z" fill="url(#crownGrad_${uid})" stroke="#090c18" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="70" cy="22" r="3" fill="#ef4444" stroke="#090c18" stroke-width="1.2"/>
      <circle cx="57" cy="24" r="2.2" fill="#38bdf8" stroke="#090c18" stroke-width="1"/>
      <circle cx="83" cy="24" r="2.2" fill="#38bdf8" stroke="#090c18" stroke-width="1"/>
    `;
  } else if (a.acc === 'goggles') {
    headAcc = `
      <rect x="38" y="54" width="64" height="16" rx="8" fill="#1e293b" stroke="#090c18" stroke-width="2.6"/>
      <rect x="43" y="57" width="23" height="10" rx="5" fill="#38bdf8" opacity="0.72" stroke="#090c18" stroke-width="1.6"/>
      <rect x="74" y="57" width="23" height="10" rx="5" fill="#38bdf8" opacity="0.72" stroke="#090c18" stroke-width="1.6"/>
      <path d="M47 59 L54 65 M78 59 L85 65" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
    `;
  } else if (a.acc === 'glasses') {
    headAcc = `
      <rect x="44" y="54" width="22" height="15" rx="4.5" fill="rgba(224,242,254,0.28)" stroke="#0f172a" stroke-width="2.8"/>
      <rect x="74" y="54" width="22" height="15" rx="4.5" fill="rgba(224,242,254,0.28)" stroke="#0f172a" stroke-width="2.8"/>
      <line x1="66" y1="61" x2="74" y2="61" stroke="#0f172a" stroke-width="2.6"/>
      <line x1="39" y1="59" x2="44" y2="60" stroke="#0f172a" stroke-width="2.4"/>
      <line x1="96" y1="60" x2="101" y2="59" stroke="#0f172a" stroke-width="2.4"/>
      <path d="M48 57 L53 62 M78 57 L83 62" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.75"/>
    `;
  }

  // Detailed expressive eyes
  let eyesMarkup = '';
  if (a.expr === 'zen') {
    eyesMarkup = `
      <path d="M49 62 Q56 56 63 62" stroke="#090c18" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <path d="M77 62 Q84 56 91 62" stroke="#090c18" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <path d="M48 53 Q56 50 63 53" stroke="#090c18" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M77 53 Q84 50 92 53" stroke="#090c18" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    `;
  } else {
    const browLeft =
      a.expr === 'fierce'
        ? 'M47 52 L64 57'
        : a.expr === 'smirk'
        ? 'M47 54 Q55 50 63 54'
        : 'M48 53 Q56 49 63 52';
    const browRight =
      a.expr === 'fierce'
        ? 'M93 52 L76 57'
        : a.expr === 'smirk'
        ? 'M77 52 Q85 47 93 52'
        : 'M77 52 Q84 49 92 53';

    eyesMarkup = `
      <!-- Eye whites -->
      <ellipse cx="56" cy="62" rx="7" ry="6.2" fill="#ffffff" stroke="#090c18" stroke-width="2.2"/>
      <ellipse cx="84" cy="62" rx="7" ry="6.2" fill="#ffffff" stroke="#090c18" stroke-width="2.2"/>
      <!-- Irises -->
      <circle cx="57" cy="62.5" r="4" fill="#1e1b18"/>
      <circle cx="83" cy="62.5" r="4" fill="#1e1b18"/>
      <!-- Specular catchlights -->
      <circle cx="58.6" cy="60.6" r="1.6" fill="#ffffff"/>
      <circle cx="84.6" cy="60.6" r="1.6" fill="#ffffff"/>
      <circle cx="55.2" cy="64" r="0.8" fill="#ffffff" opacity="0.8"/>
      <circle cx="81.2" cy="64" r="0.8" fill="#ffffff" opacity="0.8"/>
      <!-- Brows -->
      <path d="${browLeft}" stroke="#090c18" stroke-width="3.6" fill="none" stroke-linecap="round"/>
      <path d="${browRight}" stroke="#090c18" stroke-width="3.6" fill="none" stroke-linecap="round"/>
    `;
  }

  if (a.acc === 'unibrow') {
    eyesMarkup += `<path d="M46 53 Q70 57 94 53" stroke="#090c18" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  }

  // Beard + Mouth
  let lowerFace = '';
  if (a.acc === 'bigbeard') {
    lowerFace += `
      <path d="M41 69 C39 95 54 106 70 106 C86 106 101 95 99 69 C91 77 49 77 41 69 Z" fill="#141416" stroke="#090c18" stroke-width="2.8"/>
      <path d="M52 88 Q70 98 88 88" fill="none" stroke="#3f3f46" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
    `;
  } else if (a.acc === 'beard') {
    lowerFace += `
      <path d="M45 75 C48 93 92 93 95 75 C85 83 55 83 45 75 Z" fill="#1e1e22" stroke="#090c18" stroke-width="1.8"/>
    `;
  }

  if (a.expr === 'grin') {
    lowerFace += `
      <path d="M55 77 Q70 91 85 77 Z" fill="#ffffff" stroke="#090c18" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M58 81 Q70 84 82 81" stroke="#cbd5e1" stroke-width="1.2" fill="none"/>
    `;
  } else if (a.expr === 'fierce') {
    lowerFace += `
      <path d="M57 82 Q70 76 83 82 Q70 86 57 82 Z" fill="#ffffff" stroke="#090c18" stroke-width="2.4" stroke-linejoin="round"/>
    `;
  } else if (a.expr === 'smirk') {
    lowerFace += `
      <path d="M59 80 Q72 85 84 76" stroke="#090c18" stroke-width="3" fill="none" stroke-linecap="round"/>
    `;
  } else {
    lowerFace += `
      <path d="M58 78 Q70 87 82 78" stroke="#090c18" stroke-width="3" fill="none" stroke-linecap="round"/>
    `;
  }

  if (a.acc === 'tongue') {
    lowerFace += `
      <path d="M68 80 C67 93 80 93 79 80 Z" fill="#fb7185" stroke="#090c18" stroke-width="2.2"/>
      <line x1="73.5" y1="81" x2="73.5" y2="88" stroke="#e11d48" stroke-width="1.5" stroke-linecap="round"/>
    `;
  } else if (a.acc === 'mouthguard') {
    lowerFace += `
      <rect x="72" y="77" width="13" height="6.5" rx="3" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" transform="rotate(14 78 80)"/>
    `;
  }

  const morph = PLAYER_MORPHS[player.id] || {};
  const faceShape = a.face || morph.face || 'default';
  const bodyBuild = a.build || morph.build || 'default';

  // Body & Jersey proportions by build ('heavy' | 'tank' | 'slim' | 'default')
  let bodyPath, jerseyPath, collarPath, armTrimPath, neckRect, neckShadow;
  if (bodyBuild === 'heavy') {
    // 霸王超宽壮（奥尼尔/约基奇/胖虎）：宽肩粗壮且脖子自然收于下颌内不凸出
    bodyPath = 'M2 144 C5 95 34 86 70 86 C106 86 135 95 138 144 Z';
    jerseyPath = 'M17 144 L23 98 C38 92 50 89 53 89 L70 110 L87 89 C90 89 102 92 117 98 L123 144 Z';
    collarPath = 'M51 90 L70 113 L89 90';
    armTrimPath = 'M23 99 L27 142 M117 99 L113 142';
    neckRect = '<rect x="57" y="84" width="26" height="18" rx="7" fill="' + skinBase + '" stroke="#090c18" stroke-width="3"/>';
    neckShadow = '<path d="M58 89 Q70 97 82 89 L82 95 Q70 101 58 95 Z" fill="' + skinShadow + '"/>';
  } else if (bodyBuild === 'tank') {
    bodyPath = 'M9 144 C13 97 40 90 70 90 C100 90 127 97 131 144 Z';
    jerseyPath = 'M25 144 L31 100 C43 95 52 93 55 93 L70 111 L85 93 C88 93 97 95 109 100 L115 144 Z';
    collarPath = 'M53 94 L70 114 L87 94';
    armTrimPath = 'M31 101 L34 142 M109 101 L106 142';
    neckRect = '<rect x="59" y="84" width="22" height="18" rx="7" fill="' + skinBase + '" stroke="#090c18" stroke-width="3"/>';
    neckShadow = '<path d="M60 89 Q70 96 80 89 L80 94 Q70 99 60 94 Z" fill="' + skinShadow + '"/>';
  } else if (bodyBuild === 'slim') {
    bodyPath = 'M24 144 C28 104 49 97 70 97 C91 97 112 104 116 144 Z';
    jerseyPath = 'M37 144 L41 104 C50 100 56 98 58 98 L70 113 L82 98 C84 98 90 100 99 104 L103 144 Z';
    collarPath = 'M56 99 L70 115 L84 99';
    armTrimPath = 'M41 105 L43 142 M99 105 L97 142';
    neckRect = '<rect x="62" y="83" width="16" height="21" rx="6" fill="' + skinBase + '" stroke="#090c18" stroke-width="3"/>';
    neckShadow = '<path d="M63 89 Q70 96 77 89 L77 94 Q70 99 63 94 Z" fill="' + skinShadow + '"/>';
  } else {
    bodyPath = 'M16 144 C20 100 44 94 70 94 C96 94 120 100 124 144 Z';
    jerseyPath = 'M31 144 L36 102 C46 98 54 96 56 96 L70 112 L84 96 C86 96 94 98 104 102 L109 144 Z';
    collarPath = 'M54 97 L70 115 L86 97';
    armTrimPath = 'M36 103 L39 142 M104 103 L101 142';
    neckRect = '<rect x="60" y="84" width="20" height="18" rx="7" fill="' + skinBase + '" stroke="#090c18" stroke-width="3"/>';
    neckShadow = '<path d="M61 88 Q70 96 79 88 L79 93 Q70 99 61 93 Z" fill="' + skinShadow + '"/>';
  }

  // Head silhouette & ear offsets by face shape
  let headPath, earL = 38, earR = 102, extraFaceDetail = '';
  if (faceShape === 'rect') {
    // 姚明标志性高耸长方形国字脸 + 方正下颌
    headPath = 'M41 34 Q70 28 99 34 L100 77 Q100 94 84 95 L56 95 Q40 94 40 77 Z';
    extraFaceDetail = '<path d="M46 84 Q70 90 94 84" fill="none" stroke="' + skinShadow + '" stroke-width="2" opacity="0.35"/>';
  } else if (faceShape === 'wide') {
    // 奥尼尔/约基奇/胖虎：饱满宽大圆脸 + 丰厚脸颊与下巴轮廓
    headPath = 'M33 56 C32 27 108 27 107 56 C109 79 96 96 70 97 C44 96 31 79 33 56 Z';
    earL = 31;
    earR = 109;
    extraFaceDetail = '<path d="M55 90 Q70 95 85 90" fill="none" stroke="' + skinShadow + '" stroke-width="2.4" stroke-linecap="round" opacity="0.5"/>';
  } else if (faceShape === 'long') {
    // 文班/杜兰特/切特：修长清瘦瓜子脸
    headPath = 'M44 51 C44 25 96 25 96 51 C96 74 86 95 70 96 C54 95 44 74 44 51 Z';
    earL = 42;
    earR = 98;
  } else if (faceShape === 'sharp') {
    // 乔丹/科比/詹姆斯：硬朗削瘦颧骨 + 棱角下颌
    headPath = 'M40 50 C40 27 100 27 100 50 L97 74 L84 91 Q70 95 56 91 L43 74 Z';
  } else {
    headPath = 'M40 54 C40 27 100 27 100 54 C100 72 92 91 70 92 C48 91 40 72 40 54 Z';
  }

  return `
    <svg viewBox="0 0 140 140" class="avatar-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="skinG_${uid}" x1="25%" y1="15%" x2="85%" y2="95%">
          <stop offset="0%" stop-color="${skinLight}"/>
          <stop offset="55%" stop-color="${skinBase}"/>
          <stop offset="100%" stop-color="${skinShadow}"/>
        </linearGradient>
        <linearGradient id="jerG_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${jerseyLight}"/>
          <stop offset="55%" stop-color="${a.jersey}"/>
          <stop offset="100%" stop-color="${jerseyDark}"/>
        </linearGradient>
        <linearGradient id="crownGrad_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="100%" stop-color="#d97706"/>
        </linearGradient>
      </defs>

      <!-- Rarity Dynamic Backdrop -->
      ${rarityBackdrop}

      <!-- Subtle Comic Vignette -->
      <rect width="140" height="140" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="6"/>

      <!-- Shoulders / Athletic Body -->
      <path d="${bodyPath}" fill="url(#skinG_${uid})" stroke="#090c18" stroke-width="3.4"/>
      <!-- Jersey Tank Top -->
      <path d="${jerseyPath}" fill="url(#jerG_${uid})" stroke="#090c18" stroke-width="3.2" stroke-linejoin="round"/>
      <!-- Jersey Trim Collar & Armholes -->
      <path d="${collarPath}" fill="none" stroke="${a.accent}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${armTrimPath}" stroke="${a.accent}" stroke-width="3" opacity="0.85"/>
      <!-- Jersey Number -->
      <text x="70" y="133" text-anchor="middle" font-size="18" font-weight="900" fill="${a.accent}" stroke="#090c18" stroke-width="1.2" font-family="Impact, sans-serif">#${player.num}</text>

      <!-- Neck + Chin Cast Shadow -->
      ${neckRect}
      ${neckShadow}

      <!-- Back Hair -->
      ${backHair}

      <!-- Ears -->
      <circle cx="${earL}" cy="64" r="7.5" fill="${skinBase}" stroke="#090c18" stroke-width="3"/>
      <path d="M${earL - 2} 62 Q${earL + 1} 64 ${earL - 2} 67" stroke="${skinShadow}" stroke-width="2" fill="none"/>
      <circle cx="${earR}" cy="64" r="7.5" fill="${skinShadow}" stroke="#090c18" stroke-width="3"/>
      <path d="M${earR + 2} 62 Q${earR - 1} 64 ${earR + 2} 67" stroke="#090c18" stroke-width="1.5" fill="none" opacity="0.4"/>

      <!-- Sculpted Comic Head -->
      <path d="${headPath}" fill="url(#skinG_${uid})" stroke="#090c18" stroke-width="3.4" stroke-linejoin="round"/>
      ${extraFaceDetail}

      <!-- Rim Highlight on left cheek -->
      <path d="M45 55 C45 68 50 80 61 85" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity="0.28"/>

      <!-- Cheek Shading -->
      <ellipse cx="49" cy="72" rx="5.5" ry="2.8" fill="#f43f5e" opacity="0.24"/>
      <ellipse cx="91" cy="72" rx="5.5" ry="2.8" fill="#f43f5e" opacity="0.2"/>

      <!-- Sculpted Cartoon Nose -->
      <path d="M68 65 L66 71 Q70 73 74 71" fill="none" stroke="${skinShadow}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M68 65 L67 70" stroke="#090c18" stroke-width="1.5" stroke-linecap="round" opacity="0.45"/>

      <!-- Front Hair -->
      ${frontHair}

      <!-- Eyes -->
      ${eyesMarkup}

      <!-- Accessories (Headband / Crown / Goggles) -->
      ${headAcc}

      <!-- Beard & Mouth -->
      ${lowerFace}
    </svg>
  `;
}

// ================= v3.0.0 FULL-BODY VISUAL WEARABLE GEAR PAPER-DOLL =================
const FB_GEAR_PAL = {
  plain:   { c1: '#475569', c2: '#e2e8f0', glow: '#94a3b8' },
  mamba:   { c1: '#18181b', c2: '#fbbf24', glow: '#f59e0b' },
  splash:  { c1: '#0c4a6e', c2: '#38bdf8', glow: '#0ea5e9' },
  dynasty: { c1: '#7f1d1d', c2: '#f472b6', glow: '#e11d48' },
  air:     { c1: '#7c2d12', c2: '#fb923c', glow: '#f97316' },
};

export function renderFullBodyGearSVG(player, gearObj = {}, zoneSeries = null, setCount = 0) {
  const av = player.avatar || {};
  const skin = av.skin || '#d89b6b';
  const jersey = av.jersey || '#2563eb';
  const accent = av.accent || '#facc15';
  const hairCol = av.hairColor || '#18181b';
  const palOf = slot => {
    const g = gearObj?.[slot];
    return g ? (FB_GEAR_PAL[g.seriesId] || FB_GEAR_PAL.plain) : null;
  };

  const pHeadband = palOf('headband');
  const pGoggles  = palOf('goggles');
  const pShirt    = palOf('shirt');
  const pSleeve   = palOf('sleeve');
  const pElbow    = palOf('elbow');
  const pWrist    = palOf('wrist');
  const pWaist    = palOf('waist');
  const pTights   = palOf('tights');
  const pPad      = palOf('pad');
  const pShoes    = palOf('shoes');

  const auraCol = zoneSeries?.color || '#38bdf8';
  const sid = zoneSeries?.id || '';
  const isUltimate = setCount >= 10;
  const isSix = setCount >= 6;

  // Dynamic, super-flashy Set Energy Aura behind the full-body player!
  let auraLayer = `<ellipse cx="90" cy="212" rx="46" ry="9" fill="rgba(0,0,0,0.45)"/>`;
  if (zoneSeries && setCount >= 2) {
    const beamOpacity = isUltimate ? 0.34 : isSix ? 0.24 : 0.16;
    const themeSparks = sid === 'mamba'
      ? `<path d="M36 90 L48 72 L43 92 L54 78" fill="none" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/>
         <path d="M144 90 L132 72 L137 92 L126 78" fill="none" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/>`
      : sid === 'splash'
      ? `<circle cx="38" cy="76" r="4.5" fill="#7dd3fc" opacity="0.9"/><circle cx="144" cy="84" r="5" fill="#38bdf8" opacity="0.85"/>
         <circle cx="46" cy="148" r="3.5" fill="#e0f2fe" opacity="0.85"/><circle cx="136" cy="140" r="4" fill="#38bdf8" opacity="0.85"/>`
      : sid === 'air'
      ? `<path d="M26 116 Q46 84 62 104 Q44 126 26 116 Z" fill="#fb923c" opacity="0.45"/>
         <path d="M154 116 Q134 84 118 104 Q136 126 154 116 Z" fill="#fb923c" opacity="0.45"/>`
      : `<polygon points="90,26 146,58 146,166 90,198 34,166 34,58" fill="none" stroke="${auraCol}" stroke-width="2.2" stroke-dasharray="10 6" opacity="0.55"/>`;

    const gId = `fbGlow_${sid}_${setCount}`;
    auraLayer = `
      <defs>
        <radialGradient id="${gId}" cx="50%" cy="48%" r="50%">
          <stop offset="0%" stop-color="${auraCol}" stop-opacity="${isUltimate ? 0.36 : isSix ? 0.25 : 0.17}"/>
          <stop offset="60%" stop-color="${auraCol}" stop-opacity="${isUltimate ? 0.12 : 0.06}"/>
          <stop offset="100%" stop-color="${auraCol}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <!-- Soft Blended Radial Spotlight (no hard box edges) -->
      <ellipse cx="90" cy="116" rx="82" ry="102" fill="url(#${gId})"/>
      <!-- Rotating Outer Halo Ring -->
      <g class="fb-aura-spin">
        <circle cx="90" cy="116" r="${isUltimate ? 76 : 66}" fill="none" stroke="${auraCol}" stroke-width="${isUltimate ? 2.8 : 2}" stroke-dasharray="14 9" opacity="0.65"/>
        ${isSix ? `<circle cx="90" cy="116" r="54" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-dasharray="6 10" opacity="0.4"/>` : ''}
      </g>
      ${themeSparks}
      <!-- Ground Energy Magic Circle -->
      <ellipse cx="90" cy="212" rx="60" ry="12" fill="${auraCol}" opacity="0.16"/>
      <ellipse cx="90" cy="212" rx="56" ry="11" fill="none" stroke="${auraCol}" stroke-width="2.4" stroke-dasharray="10 5" opacity="0.82"/>
      ${isUltimate ? `<ellipse cx="90" cy="212" rx="68" ry="15" fill="none" stroke="#fef08a" stroke-width="1.8" stroke-dasharray="5 5" opacity="0.72"/>` : ''}
      ${isUltimate ? `<text x="90" y="229" text-anchor="middle" fill="#fef08a" font-size="10" font-weight="900">👑 ${zoneSeries.name} · 终极神装</text>` : ''}
    `;
  }

  // Hair cap
  let hairSvg = '';
  if (av.hair && av.hair !== 'bald') {
    if (av.hair === 'afro') {
      hairSvg = `<circle cx="90" cy="30" r="26" fill="${hairCol}" stroke="#090c18" stroke-width="2.6"/>`;
    } else {
      hairSvg = `<path d="M68 38 C68 18 112 18 112 38 C104 31 76 31 68 38 Z" fill="${hairCol}" stroke="#090c18" stroke-width="2.4"/>`;
    }
  }

  return `
    <svg viewBox="0 0 180 232" class="fullbody-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- Backdrop glow -->
      ${auraLayer}

      <!-- Legs (Skin) -->
      <rect x="65" y="142" width="17" height="58" rx="7" fill="${skin}" stroke="#090c18" stroke-width="2.6"/>
      <rect x="98" y="142" width="17" height="58" rx="7" fill="${skin}" stroke="#090c18" stroke-width="2.6"/>

      <!-- 8. Compression Tights (护腿) -->
      ${pTights ? `
        <rect x="65" y="144" width="17" height="48" rx="5" fill="${pTights.c1}" stroke="#090c18" stroke-width="2.2"/>
        <rect x="98" y="144" width="17" height="48" rx="5" fill="${pTights.c1}" stroke="#090c18" stroke-width="2.2"/>
        <line x1="68" y1="150" x2="68" y2="188" stroke="${pTights.c2}" stroke-width="2.5"/>
        <line x1="112" y1="150" x2="112" y2="188" stroke="${pTights.c2}" stroke-width="2.5"/>
      ` : ''}

      <!-- 9. Armored Knee Pads (护膝) -->
      ${pPad ? `
        <rect x="62" y="164" width="23" height="19" rx="6" fill="${pPad.c1}" stroke="${pPad.c2}" stroke-width="2.5"/>
        <rect x="95" y="164" width="23" height="19" rx="6" fill="${pPad.c1}" stroke="${pPad.c2}" stroke-width="2.5"/>
        <circle cx="73.5" cy="173.5" r="3.5" fill="${pPad.c2}"/>
        <circle cx="106.5" cy="173.5" r="3.5" fill="${pPad.c2}"/>
      ` : ''}

      <!-- 10. Signature Sneakers (战靴) -->
      ${pShoes ? `
        <path d="M56 208 C56 196 66 193 83 195 L84 212 L56 212 Z" fill="${pShoes.c1}" stroke="#090c18" stroke-width="2.6" stroke-linejoin="round"/>
        <rect x="56" y="208" width="28" height="5" rx="2" fill="${pShoes.c2}" stroke="#090c18" stroke-width="1.5"/>
        <path d="M96 195 C113 193 124 196 124 208 L124 212 L96 212 Z" fill="${pShoes.c1}" stroke="#090c18" stroke-width="2.6" stroke-linejoin="round"/>
        <rect x="96" y="208" width="28" height="5" rx="2" fill="${pShoes.c2}" stroke="#090c18" stroke-width="1.5"/>
      ` : `
        <path d="M59 208 C59 199 67 196 83 197 L84 211 L59 211 Z" fill="#334155" stroke="#090c18" stroke-width="2.4"/>
        <path d="M96 197 C112 196 121 199 121 208 L121 211 L96 211 Z" fill="#334155" stroke="#090c18" stroke-width="2.4"/>
      `}

      <!-- Basketball Shorts -->
      <path d="M60 120 L120 120 L124 156 L95 156 L90 142 L85 156 L56 156 Z" fill="${jersey}" stroke="#090c18" stroke-width="2.8" stroke-linejoin="round"/>
      <line x1="62" y1="126" x2="60" y2="154" stroke="${accent}" stroke-width="3"/>
      <line x1="118" y1="126" x2="120" y2="154" stroke="${accent}" stroke-width="3"/>

      <!-- 7. Power Waist Belt (护腰带) -->
      ${pWaist ? `
        <rect x="58" y="114" width="64" height="12" rx="4" fill="${pWaist.c1}" stroke="${pWaist.c2}" stroke-width="2.4"/>
        <rect x="82" y="113" width="16" height="14" rx="3" fill="${pWaist.c2}" stroke="#090c18" stroke-width="1.8"/>
      ` : ''}

      <!-- Arms (Skin) -->
      <path d="M58 72 L40 124" stroke="${skin}" stroke-width="14" stroke-linecap="round"/>
      <path d="M58 72 L40 124" stroke="#090c18" stroke-width="17" stroke-linecap="round" opacity="0.2"/>
      <path d="M122 72 L140 124" stroke="${skin}" stroke-width="14" stroke-linecap="round"/>

      <!-- 3. Compression Undershirt Sleeves & Collar (压缩内衬) -->
      ${pShirt ? `
        <path d="M60 72 L46 92" stroke="${pShirt.c1}" stroke-width="15" stroke-linecap="round"/>
        <path d="M120 72 L134 92" stroke="${pShirt.c1}" stroke-width="15" stroke-linecap="round"/>
        <path d="M74 62 Q90 73 106 62" fill="none" stroke="${pShirt.c2}" stroke-width="5" stroke-linecap="round"/>
      ` : ''}

      <!-- 4. Compression Shooter Arm Sleeve on Right Arm (护臂) -->
      ${pSleeve ? `
        <path d="M124 79 L138 119" stroke="${pSleeve.c1}" stroke-width="15" stroke-linecap="round"/>
        <path d="M126 85 L136 113" stroke="${pSleeve.c2}" stroke-width="3" stroke-dasharray="6 4" stroke-linecap="round"/>
      ` : ''}

      <!-- 5. Armored Elbow Guard on Left Arm (护肘) -->
      ${pElbow ? `
        <circle cx="49" cy="98" r="10" fill="${pElbow.c1}" stroke="${pElbow.c2}" stroke-width="2.6"/>
        <circle cx="49" cy="98" r="4" fill="${pElbow.c2}"/>
      ` : ''}

      <!-- 6. Athletic Wristbands on Both Wrists (护腕) -->
      ${pWrist ? `
        <rect x="33" y="115" width="15" height="9" rx="3" transform="rotate(18 40 120)" fill="${pWrist.c1}" stroke="${pWrist.c2}" stroke-width="2.2"/>
        <rect x="132" y="115" width="15" height="9" rx="3" transform="rotate(-18 140 120)" fill="${pWrist.c1}" stroke="${pWrist.c2}" stroke-width="2.2"/>
      ` : ''}

      <!-- Jersey Torso -->
      <path d="M62 64 L118 64 L120 120 L60 120 Z" fill="${jersey}" stroke="#090c18" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M76 64 Q90 76 104 64" fill="none" stroke="${accent}" stroke-width="3.5"/>
      <text x="90" y="102" text-anchor="middle" fill="${accent}" stroke="#090c18" stroke-width="1.2" font-family="Impact, sans-serif" font-size="24" font-weight="900">#${player.num}</text>

      <!-- Neck & Head -->
      <rect x="82" y="54" width="16" height="12" fill="${skin}" stroke="#090c18" stroke-width="2"/>
      ${hairSvg}
      <circle cx="90" cy="40" r="21" fill="${skin}" stroke="#090c18" stroke-width="2.8"/>

      <!-- Eyes & Smile -->
      <circle cx="83" cy="41" r="2.6" fill="#090c18"/>
      <circle cx="97" cy="41" r="2.6" fill="#090c18"/>
      <path d="M84 50 Q90 54 96 50" fill="none" stroke="#090c18" stroke-width="2.2" stroke-linecap="round"/>

      <!-- 1. Sports Headband (发带) -->
      ${pHeadband ? `
        <rect x="69" y="25" width="42" height="8" rx="3" fill="${pHeadband.c1}" stroke="${pHeadband.c2}" stroke-width="2.2"/>
        <circle cx="90" cy="29" r="3" fill="${pHeadband.c2}"/>
      ` : ''}

      <!-- 2. Sports Goggles (护目镜) -->
      ${pGoggles ? `
        <rect x="70" y="34" width="40" height="12" rx="5" fill="${pGoggles.c1}" stroke="${pGoggles.c2}" stroke-width="2.2"/>
        <rect x="74" y="36" width="13" height="8" rx="3" fill="${pGoggles.c2}" opacity="0.85"/>
        <rect x="93" y="36" width="13" height="8" rx="3" fill="${pGoggles.c2}" opacity="0.85"/>
      ` : ''}
    </svg>
  `;
}
