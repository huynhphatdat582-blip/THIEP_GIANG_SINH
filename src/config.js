export const CONFIG = {
  tree: {
    particles: 34000,
    height: 6.45,
    baseRadius: 2.92,
    baseY: 0.6,
    assembleDuration: 3.1,
    motionSpeed: 1,
    lights: 320,
  },

  snow: {
    count: 1500,
    speed: 0.8,
  },

  stars: 950,

  fireworks: {
    maxParticles: 3600,
    burst: 280,
  },

  // ========================================
  // HIỆU ỨNG BLOOM - GIẢM CHÁY SÁNG
  // ========================================

  bloom: {
    strength: 0.18,
    radius: 0.25,
    threshold: 0.95,
  },

  // ========================================
  // CẤU HÌNH ÁNH SÁNG
  // ========================================

  lighting: {
    exposure: 0.85,

    hemisphere: 0.9,

    key: 1.5,

    rim: 0.9,

    fill: 5,

    environment: 0.5,
  },

  // ========================================
  // CẤU HÌNH CAMERA
  // ========================================

  autoRotateSpeed: 0.36,

  maxPixelRatio: 1.5,

  gifts: {
    duration: 1.85,
    floatSpeed: 1.35,
  },
};

// ========================================
// BẢNG MÀU CÂY THÔNG
// ========================================

export const PALETTES = [
  {
    name: "Hồng Noel",

    foliage: [0x914e62, 0xc47b8b, 0xe6a6b0, 0xf5c8c5],

    lights: [0xffd39e, 0xffe9cf, 0xffb5bd, 0xfff5e8],
  },

  {
    name: "Băng",

    foliage: [0x164a90, 0x2b8eb2, 0x60cbe4, 0xb6eaff],

    lights: [0xc8f8ff, 0x77aaff, 0xffffff, 0xcbb0ff],
  },

  {
    name: "Hoàng kim",

    foliage: [0x4b531e, 0xa77c29, 0xe1b34c, 0xf9db87],

    lights: [0xffb247, 0xfff2bd, 0xffdf77, 0xffffff],
  },

  {
    name: "Cực quang",

    foliage: [0x3456a2, 0x1eaa86, 0x794ab7, 0x49dcb6],

    lights: [0xff85e4, 0x76ffde, 0xada7ff, 0xffefb7],
  },
];

// ========================================
// CẤU HÌNH HIỆU NĂNG
// ========================================

export const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

export const LOW =
  matchMedia("(max-width: 650px)").matches ||
  (navigator.hardwareConcurrency || 8) <= 4 ||
  (navigator.deviceMemory || 8) <= 4;

export const QUALITY = LOW ? 0.62 : 1;

export const rand = (min, max) => min + Math.random() * (max - min);
