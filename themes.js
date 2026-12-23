// egg UI — 50 curated themes
export const THEME_GROUPS = [
  'Warm & Earthy',
  'Botanical',
  'Soft & Floral',
  'Cool & Futuristic',
  'Neutral & Dark',
];

export const TOP_10_IDS = [
  'chai',
  'saffron',
  'terracotta',
  'matcha',
  'forest',
  'rose',
  'lavender',
  'ocean',
  'electric',
  'midnight',
];

const BASE_LIGHT = {
  '--destructive': '#dc2626',
  '--destructive-foreground': '#fafafa',
  '--success': '#15803d',
  '--success-foreground': '#fafafa',
  '--warning': '#b45309',
  '--warning-foreground': '#fafafa',
};

const BASE_DARK = {
  '--destructive': '#ef4444',
  '--destructive-foreground': '#fafafa',
  '--success': '#4ade80',
  '--success-foreground': '#052e16',
  '--warning': '#fbbf24',
  '--warning-foreground': '#451a03',
};

function lum(hex) {
  const c = hex.replace('#', '');
  const r = parseInt(c.slice(0, 2), 16) / 255;
  const g = parseInt(c.slice(2, 4), 16) / 255;
  const b = parseInt(c.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function fgOn(hex) {
  return lum(hex) > 0.56 ? '#141210' : '#fafafa';
}

// Compact theme builder: ensures crisp, high-contrast light & dark pairs for every theme
function t(id, name, mood, group, swatch, cfg = {}) {
  const [lp, dp, lbg = '#faf9f7', dbg = '#0d0c0b', lsec = '#efebe6', dsec = '#1f1d1b', lbd = '#e2dcd4', dbd = '#2b2825'] = cfg.c;
  const lcard = cfg.lcard || (lbg === '#ffffff' ? '#ffffff' : lbg);
  const dcard = cfg.dcard || '#131211';
  const lfg = fgOn(lbg) === '#141210' ? (cfg.lfg || '#1c1917') : '#fafafa';
  const dfg = cfg.dfg || '#f5f5f4';
  const lmfg = cfg.lmfg || '#6b655e';
  const dmfg = cfg.dmfg || '#a1a1aa';

  return {
    id,
    name,
    mood,
    group,
    swatch,
    radius: cfg.radius ?? 0.5,
    font: cfg.font || 'sans',
    light: {
      ...BASE_LIGHT,
      '--background': lbg,
      '--foreground': lfg,
      '--card': lcard,
      '--card-foreground': lfg,
      '--popover': lcard,
      '--popover-foreground': lfg,
      '--primary': lp,
      '--primary-foreground': fgOn(lp),
      '--secondary': lsec,
      '--secondary-foreground': fgOn(lsec),
      '--muted': lsec,
      '--muted-foreground': lmfg,
      '--accent': lsec,
      '--accent-foreground': fgOn(lsec),
      '--border': lbd,
      '--input': lbd,
      '--ring': lp,
    },
    dark: {
      ...BASE_DARK,
      '--background': dbg,
      '--foreground': dfg,
      '--card': dcard,
      '--card-foreground': dfg,
      '--popover': dcard,
      '--popover-foreground': dfg,
      '--primary': dp,
      '--primary-foreground': fgOn(dp),
      '--secondary': dsec,
      '--secondary-foreground': fgOn(dsec),
      '--muted': dsec,
      '--muted-foreground': dmfg,
      '--accent': dsec,
      '--accent-foreground': fgOn(dsec),
      '--border': dbd,
      '--input': dbd,
      '--ring': dp,
    },
  };
}

export const THEMES = {
  chai: t('chai', 'Chai', 'Warm, earthy, cozy', 'Warm & Earthy', ['#f5ede2', '#7c4d2b', '#c68b59'], {
    c: ['#7c4d2b', '#d49a6a', '#fbf6ef', '#120e0a', '#efe3d2', '#261c14', '#e3d3bd', '#36281c'],
  }),
  saffron: t('saffron', 'Saffron', 'Bold, energetic, vibrant', 'Warm & Earthy', ['#eab308', '#d97706', '#fffbeb'], {
    c: ['#c97a00', '#f5b82e', '#fffdf5', '#120f08', '#f9efd2', '#2a210d', '#ead9ab', '#3a2e13'],
  }),
  terracotta: t('terracotta', 'Terracotta', 'Artistic, rustic, warm', 'Warm & Earthy', ['#b4533c', '#9a3412', '#f3e7db'], {
    c: ['#b4533c', '#e07a5f', '#fbf5ef', '#140d0b', '#f0e0d3', '#291914', '#e2c9b8', '#3d251d'],
  }),
  sandstone: t('sandstone', 'Sandstone', 'Natural, elegant, balanced', 'Warm & Earthy', ['#d6c5b3', '#8b7765', '#f5f0ea'], {
    c: ['#786552', '#c8b6a3', '#f8f4ef', '#110f0d', '#ece3d9', '#24201c', '#ddd0c2', '#352f29'],
  }),
  caramel: t('caramel', 'Caramel', 'Rich, inviting, comforting', 'Warm & Earthy', ['#b86f2c', '#9c5a1f', '#fdf5e9'], {
    c: ['#a85d1a', '#e0964c', '#fdf7ef', '#120e09', '#f2e3cd', '#271c12', '#e4cfb1', '#3b2919'],
  }),
  mocha: t('mocha', 'Mocha', 'Sophisticated, warm, refined', 'Warm & Earthy', ['#5c3d2e', '#b08968', '#f4ece6'], {
    c: ['#5c3d2e', '#c6a082', '#f8f3ef', '#110c0a', '#ebe0d8', '#231a15', '#dacac0', '#33261f'],
  }),
  cinnamon: t('cinnamon', 'Cinnamon', 'Spicy, warm, distinctive', 'Warm & Earthy', ['#9a3b26', '#b85c38', '#f8ede5'], {
    c: ['#9a3b26', '#d97855', '#fbf4ef', '#130c0a', '#f2dfd4', '#2a1813', '#e4c8b8', '#3d231b'],
  }),
  honey: t('honey', 'Honey', 'Bright, cheerful, sunny', 'Warm & Earthy', ['#d49b00', '#c27c0e', '#fffdf2'], {
    c: ['#b87e00', '#f4c542', '#fffef7', '#121007', '#f7edd0', '#28210d', '#e8d7a6', '#3a3014'],
  }),
  almond: t('almond', 'Almond', 'Soft, organic, understated', 'Warm & Earthy', ['#d8c1a8', '#e8ddd0', '#fcf9f5'], {
    c: ['#876f57', '#d9c2a9', '#fcf9f5', '#110f0d', '#f0e7dc', '#241f1a', '#e2d5c6', '#362e26'],
  }),
  cocoa: t('cocoa', 'Cocoa', 'Deep, rich, grounded', 'Warm & Earthy', ['#4a2e23', '#6b4232', '#f5eee8'], {
    c: ['#4a2e23', '#c89b82', '#f7f2ee', '#0e0a08', '#eae0d8', '#211814', '#d8cac0', '#32251f'],
  }),

  // ===== 2. Botanical (11–20) =====
  matcha: t('matcha', 'Matcha', 'Natural, calm, minimal', 'Botanical', ['#6f8f54', '#9ab87a', '#f6f8f3'], {
    c: ['#53733a', '#95ba74', '#f7f9f4', '#0d110a', '#e7ede0', '#1d2616', '#d5e0ca', '#2b3821'],
  }),
  forest: t('forest', 'Forest', 'Premium, grounded, organic', 'Botanical', ['#1b5e43', '#4e7a5b', '#f6f5ef'], {
    c: ['#1b5e43', '#46b385', '#f6f7f3', '#09100c', '#e3ece6', '#14241c', '#ceddd3', '#20362a'],
  }),
  sage: t('sage', 'Sage', 'Soft, peaceful, balanced', 'Botanical', ['#7e9680', '#94a398', '#f2f5f2'], {
    c: ['#526b55', '#96b399', '#f4f7f4', '#0c100d', '#e3eae4', '#1a231b', '#d1dcd2', '#28352a'],
  }),
  moss: t('moss', 'Moss', 'Earthy, organic, subtle', 'Botanical', ['#586b3a', '#7c8252', '#f3f1e7'], {
    c: ['#4d5e31', '#9ab06b', '#f6f6f0', '#0e1009', '#e7e8da', '#1f2314', '#d6d8c3', '#2e341e'],
  }),
  fern: t('fern', 'Fern', 'Fresh, vibrant, botanical', 'Botanical', ['#2f7d4d', '#86c9a2', '#f7fbf8'], {
    c: ['#2b7548', '#5cc486', '#f7fbf8', '#09110c', '#e1f0e6', '#13261b', '#c9e2d2', '#1f3b2a'],
  }),
  meadow: t('meadow', 'Meadow', 'Fresh, cheerful, natural', 'Botanical', ['#4f9a46', '#a7d79a', '#fcfdf6'], {
    c: ['#3f8536', '#7ec972', '#fbfdf7', '#0b1109', '#e6f2e1', '#182614', '#d1e4c9', '#253920'],
  }),
  olive: t('olive', 'Olive', 'Classic, muted, sophisticated', 'Botanical', ['#606c38', '#a39f72', '#f7f4ea'], {
    c: ['#556130', '#a9b86c', '#f8f6ef', '#0f1009', '#ebe8d9', '#222416', '#dad6c2', '#323522'],
  }),
  clover: t('clover', 'Clover', 'Playful, refreshing, lively', 'Botanical', ['#16a34a', '#6ee7b7', '#ffffff'], {
    c: ['#15803d', '#4ade80', '#f9fdfa', '#08110b', '#e0f5e7', '#112618', '#c8ebd4', '#1d3b27'],
  }),
  willow: t('willow', 'Willow', 'Gentle, elegant, peaceful', 'Botanical', ['#7a9176', '#a3a8a0', '#f8f8f2'], {
    c: ['#5c7359', '#9cb598', '#f8f9f5', '#0d100c', '#e6eae3', '#1c231b', '#d4dbd0', '#2b3429'],
  }),
  basil: t('basil', 'Basil', 'Fresh, modern, botanical', 'Botanical', ['#157f4b', '#10b981', '#f6faf7'], {
    c: ['#166534', '#34d399', '#f6faf7', '#07100b', '#dff2e7', '#102419', '#c7e5d4', '#1b3828'],
  }),

  // ===== 3. Soft & Floral (21–30) =====
  rose: t('rose', 'Rose', 'Soft, elegant, feminine', 'Soft & Floral', ['#e11d48', '#f4a6b8', '#7f1d38'], {
    c: ['#be123c', '#fb7185', '#fff8f9', '#120a0d', '#fae4e9', '#2a131a', '#f0ced6', '#3d1d26'],
  }),
  lavender: t('lavender', 'Lavender', 'Creative, soft, sophisticated', 'Soft & Floral', ['#a78bfa', '#7c3aed', '#f3efff'], {
    c: ['#6d28d9', '#a78bfa', '#f9f7ff', '#0d0a14', '#ece6fb', '#211936', '#dbd0f5', '#30254c'],
  }),
  blush: t('blush', 'Blush', 'Gentle, romantic, delicate', 'Soft & Floral', ['#f472b6', '#fbcfe8', '#ffffff'], {
    c: ['#db2777', '#f472b6', '#fff8fb', '#13090e', '#fbe5ef', '#2b141f', '#f1d0df', '#3f1e2e'],
  }),
  peony: t('peony', 'Peony', 'Elegant, expressive, graceful', 'Soft & Floral', ['#c02667', '#ec4899', '#fdf6f0'], {
    c: ['#a21caf', '#e879f9', '#fdf8fb', '#130912', '#f7e4f5', '#2a1328', '#eaccf0', '#3d1d3a'],
  }),
  lilac: t('lilac', 'Lilac', 'Dreamy, delicate, modern', 'Soft & Floral', ['#c084fc', '#9333ea', '#f5f0ff'], {
    c: ['#7e22ce', '#c084fc', '#faf7ff', '#0e0a14', '#efe6fc', '#221734', '#dfd1f6', '#32234b'],
  }),
  peach: t('peach', 'Peach', 'Friendly, bright, welcoming', 'Soft & Floral', ['#fb923c', '#f87171', '#fff8f1'], {
    c: ['#ea580c', '#fb923c', '#fff9f3', '#140c08', '#fce9d7', '#2b1a10', '#f0d4bc', '#3f2617'],
  }),
  sakura: t('sakura', 'Sakura', 'Elegant, airy, delicate', 'Soft & Floral', ['#f9a8d4', '#e879a8', '#ffffff'], {
    c: ['#d1477f', '#f9a8d4', '#fff9fc', '#120a0f', '#fae7f0', '#291520', '#efd3e1', '#3b1f2e'],
  }),
  cotton: t('cotton', 'Cotton', 'Clean, soft, lightweight', 'Soft & Floral', ['#7dd3fc', '#e2e8f0', '#ffffff'], {
    c: ['#0284c7', '#7dd3fc', '#f7fbff', '#090e13', '#e4eff7', '#14202b', '#cee0ee', '#203140'],
  }),
  vanilla: t('vanilla', 'Vanilla', 'Warm, simple, timeless', 'Soft & Floral', ['#f5e6a3', '#d4b46a', '#fffdf5'], {
    c: ['#8a6d2b', '#edd284', '#fffdf6', '#110f09', '#f6efd8', '#252012', '#e7dcc0', '#362e1b'],
  }),
  petal: t('petal', 'Petal', 'Fresh, playful, gentle', 'Soft & Floral', ['#f4a7b9', '#9f6b8a', '#fcf7f8'], {
    c: ['#9f4a6f', '#e7a4be', '#fcf8f9', '#120b0e', '#f4e5ea', '#27171f', '#e7ced7', '#3a222d'],
  }),

  // ===== 4. Cool & Futuristic (31–40) =====
  ocean: t('ocean', 'Ocean', 'Clean, trustworthy, modern', 'Cool & Futuristic', ['#0284c7', '#0f2d4a', '#f0f9ff'], {
    c: ['#0369a1', '#38bdf8', '#f5fbff', '#071018', '#e0f0fb', '#112233', '#c8e1f4', '#1b354d'],
  }),
  cobalt: t('cobalt', 'Cobalt', 'Confident, bold, professional', 'Cool & Futuristic', ['#1d4ed8', '#2563eb', '#ffffff'], {
    c: ['#1d4ed8', '#60a5fa', '#f8fbff', '#070b14', '#e2ecfc', '#121d36', '#cad9f6', '#1d2d52'],
  }),
  indigo: t('indigo', 'Indigo', 'Creative, deep, sophisticated', 'Cool & Futuristic', ['#4338ca', '#6366f1', '#eef2ff'], {
    c: ['#4338ca', '#818cf8', '#f8f9ff', '#080914', '#e5e8fb', '#161936', '#cfd4f5', '#22264f'],
  }),
  electric: t('electric', 'Electric', 'Energetic, futuristic, striking', 'Cool & Futuristic', ['#7c3aed', '#3b82f6', '#050509'], {
    c: ['#6d28d9', '#8b5cf6', '#f7f7ff', '#05050a', '#e6e4fc', '#15142b', '#d1cefa', '#232045'],
  }),
  aurora: t('aurora', 'Aurora', 'Magical, vibrant, futuristic', 'Cool & Futuristic', ['#0d9488', '#8b5cf6', '#a7f3d0'], {
    c: ['#0f766e', '#2dd4bf', '#f5fcfb', '#061012', '#def3f0', '#10262a', '#c3e6e0', '#1b3b40'],
  }),
  glacier: t('glacier', 'Glacier', 'Cool, crisp, refreshing', 'Cool & Futuristic', ['#06b6d4', '#cffafe', '#ffffff'], {
    c: ['#0891b2', '#22d3ee', '#f6fdff', '#071114', '#dff4f9', '#11252c', '#c7e7ee', '#1c3a44'],
  }),
  turquoise: t('turquoise', 'Turquoise', 'Tropical, refreshing, vibrant', 'Cool & Futuristic', ['#14b8a6', '#2dd4bf', '#134e4a'], {
    c: ['#0d9488', '#2dd4bf', '#f4fcfb', '#061211', '#ddf3f0', '#0f2927', '#c1e7e2', '#1a3f3c'],
  }),
  neon: t('neon', 'Neon', 'Futuristic, expressive, energetic', 'Cool & Futuristic', ['#65a30d', '#a3e635', '#171717'], {
    c: ['#4d7c0f', '#a3e635', '#fafdf4', '#090b08', '#e9f4d3', '#1a2410', '#d5e6b6', '#293819'],
  }),
  cosmos: t('cosmos', 'Cosmos', 'Mysterious, creative, celestial', 'Cool & Futuristic', ['#6d28d9', '#a855f7', '#0b0618'], {
    c: ['#7e22ce', '#c084fc', '#f9f6ff', '#080412', '#ece2fb', '#1a1033', '#dac8f5', '#2a1a4e'],
  }),
  horizon: t('horizon', 'Horizon', 'Open, optimistic, modern', 'Cool & Futuristic', ['#0284c7', '#7dd3fc', '#f1f5f9'], {
    c: ['#0369a1', '#38bdf8', '#f8fafc', '#080e14', '#e2edf5', '#142230', '#cbdce9', '#21354a'],
  }),

  // ===== 5. Neutral & Dark (41–50) =====
  midnight: t('midnight', 'Midnight', 'Dark, sleek, professional', 'Neutral & Dark', ['#1e293b', '#64748b', '#cbd5e1'], {
    c: ['#0f172a', '#e2e8f0', '#f8fafc', '#020617', '#e2e8f0', '#1e293b', '#cbd5e1', '#334155'],
  }),
  monochrome: t('monochrome', 'Monochrome', 'Timeless, neutral, minimal', 'Neutral & Dark', ['#18181b', '#fafafa', '#71717a'], {
    c: ['#18181b', '#fafafa', '#ffffff', '#09090b', '#f4f4f5', '#27272a', '#e4e4e7', '#27272a'],
  }),
  obsidian: t('obsidian', 'Obsidian', 'Luxurious, dramatic, powerful', 'Neutral & Dark', ['#111113', '#3f3f46', '#a1a1aa'], {
    c: ['#111113', '#f4f4f5', '#f7f7f8', '#050506', '#e7e7ea', '#1b1b1e', '#d6d6dc', '#2a2a2f'],
  }),
  graphite: t('graphite', 'Graphite', 'Industrial, clean, understated', 'Neutral & Dark', ['#374151', '#6b7280', '#e5e7eb'], {
    c: ['#374151', '#d1d5db', '#f9fafb', '#0d1014', '#ebedf0', '#1f242c', '#d7dce2', '#303742'],
  }),
  platinum: t('platinum', 'Platinum', 'Premium, polished, elegant', 'Neutral & Dark', ['#94a3b8', '#cbd5e1', '#f8fafc'], {
    c: ['#475569', '#e2e8f0', '#fafbfc', '#0b0e12', '#edf0f4', '#1d232b', '#dbe1e8', '#2e3742'],
  }),
  onyx: t('onyx', 'Onyx', 'Bold, mysterious, sophisticated', 'Neutral & Dark', ['#0c0c0c', '#404040', '#ffffff'], {
    c: ['#0a0a0a', '#ffffff', '#ffffff', '#000000', '#f1f1f1', '#1a1a1a', '#e0e0e0', '#2b2b2b'],
  }),
  pearl: t('pearl', 'Pearl', 'Soft, luxurious, timeless', 'Neutral & Dark', ['#e7e5e4', '#a8a29e', '#fafaf9'], {
    c: ['#57534e', '#e7e5e4', '#fbfbfa', '#0f0e0d', '#efeeeb', '#211f1d', '#dfddd8', '#33302d'],
  }),
  ivory: t('ivory', 'Ivory', 'Classic, warm, elegant', 'Neutral & Dark', ['#e9dfc8', '#a6936c', '#fdfbf5'], {
    c: ['#6e5e41', '#dfd0b0', '#fdfbf5', '#100e0a', '#f2ece0', '#231f18', '#e3dac8', '#352f24'],
  }),
  titanium: t('titanium', 'Titanium', 'Modern, technical, refined', 'Neutral & Dark', ['#52525b', '#71717a', '#d4d4d8'], {
    c: ['#3f3f46', '#d4d4d8', '#f6f6f7', '#0b0b0d', '#e8e8eb', '#1e1e22', '#d6d6dc', '#2f2f35'],
  }),
  eclipse: t('eclipse', 'Eclipse', 'Mysterious, cinematic, dramatic', 'Neutral & Dark', ['#3b0764', '#7e22ce', '#09090b'], {
    c: ['#4c1d95', '#a855f7', '#f7f5fa', '#06040a', '#e9e3f2', '#171024', '#d8cde8', '#271c3a'],
  }),
};

export function applyThemeTokens(theme, target = document.documentElement) {
  if (!theme) return;
  for (const key of Object.keys(theme.light)) {
    target.style.setProperty(key, `light-dark(${theme.light[key]}, ${theme.dark[key]})`);
  }
  target.style.setProperty('--radius', `${theme.radius}rem`);
}

export function clearThemeTokens(target = document.documentElement) {
  const sample = THEMES.monochrome.light;
  for (const key of Object.keys(sample)) {
    target.style.removeProperty(key);
  }
  target.style.removeProperty('--radius');
}
