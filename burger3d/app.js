import * as THREE from './three.module.min.js';

/* ------------------------------------------------------------------ */
/*  content                                                            */
/* ------------------------------------------------------------------ */

const WA_NUMBER = '201223352462';

const L = {
  ar: {
    dir: 'rtl', lang: 'ar', brand: 'برجر لاب', hint: 'اسحب البرجر بصباعك',
    total: 'الإجمالي', cur: 'ج.م', cta: 'اطلب على واتساب',
    demo: 'نموذج تجريبي من ريمون عصام — عايز موقع زيّه؟',
    wa: 'واتساب', items: (n) => `${n} مكوّن`, itemOne: 'مكوّن واحد',
    waHead: 'طلب برجر لاب:', waTotal: 'الإجمالي', waFoot: 'من صفحة برجر لاب — remoon.is-a.dev/burger3d',
    add: (n) => `+ ${n}`, rem: (n) => `− ${n}`, reset: 'مسح', resetDone: 'رجّعنا البرجر الأساسي',
    cats: { bun: 'الخبز', patty: 'البرجر', cheese: 'الجبنة', sauce: 'الصوص', extras: 'إضافات' },
    switchLabel: 'English',
  },
  en: {
    dir: 'ltr', lang: 'en', brand: 'BURGER LAB', hint: 'Drag the burger to spin it',
    total: 'Total', cur: 'EGP', cta: 'Order on WhatsApp',
    demo: 'Demo by Remoon Esam — want one like it?',
    wa: 'WhatsApp', items: (n) => `${n} items`, itemOne: '1 item',
    waHead: 'Burger Lab order:', waTotal: 'Total', waFoot: 'From the Burger Lab demo — remoon.is-a.dev/burger3d',
    add: (n) => `+ ${n}`, rem: (n) => `− ${n}`, reset: 'Clear', resetDone: 'Back to the classic build',
    cats: { bun: 'Buns', patty: 'Patties', cheese: 'Cheese', sauce: 'Sauces', extras: 'Extras' },
    switchLabel: 'العربية',
  },
};

/* stack slots: 0 bun base … 9 top bun */
const MENU = [
  { id: 'bun-brioche', cat: 'bun', ar: 'خبز بريوش بالسمسم', en: 'Sesame brioche bun', price: 20, max: 1, kind: 'bun', tone: 0xc98a45 },
  { id: 'bun-brown', cat: 'bun', ar: 'خبز أسمر', en: 'Wholegrain bun', price: 18, max: 1, kind: 'bun', tone: 0x9c6a34 },
  { id: 'patty-beef', cat: 'patty', ar: 'برجر لحم بقري', en: 'Beef patty', price: 45, max: 2, kind: 'patty', tone: 0x6d4429 },
  { id: 'patty-chicken', cat: 'patty', ar: 'دجاج مقرمش', en: 'Crispy chicken', price: 42, max: 2, kind: 'patty', tone: 0xc58a34 },
  { id: 'cheese-cheddar', cat: 'cheese', ar: 'جبنة شيدر', en: 'Cheddar', price: 15, max: 3, kind: 'cheese', tone: 0xffb020 },
  { id: 'cheese-swiss', cat: 'cheese', ar: 'جبنة سويسري', en: 'Swiss cheese', price: 17, max: 3, kind: 'cheese', tone: 0xffd873 },
  { id: 'sauce-lab', cat: 'sauce', ar: 'صوص برجر لاب', en: 'House sauce', price: 10, max: 2, kind: 'sauce', tone: 0xe8541f },
  { id: 'sauce-hot', cat: 'sauce', ar: 'صوص شطة', en: 'Hot sauce', price: 10, max: 2, kind: 'sauce', tone: 0xc21f12 },
  { id: 'sauce-bbq', cat: 'sauce', ar: 'باربكيو', en: 'BBQ sauce', price: 12, max: 2, kind: 'sauce', tone: 0x6b2a12 },
  { id: 'sauce-garlic', cat: 'sauce', ar: 'ثومية', en: 'Garlic sauce', price: 10, max: 2, kind: 'sauce', tone: 0xf2e2bb },
  { id: 'lettuce', cat: 'extras', ar: 'خس', en: 'Lettuce', price: 8, max: 2, kind: 'lettuce', tone: 0x4faf3c },
  { id: 'tomato', cat: 'extras', ar: 'طماطم', en: 'Tomato', price: 8, max: 2, kind: 'tomato', tone: 0xd8321f },
  { id: 'pickle', cat: 'extras', ar: 'مخلل', en: 'Pickles', price: 7, max: 2, kind: 'pickle', tone: 0x6f9b32 },
  { id: 'onion', cat: 'extras', ar: 'بصل مكرمل', en: 'Caramelised onion', price: 12, max: 2, kind: 'onion', tone: 0xb0702e },
  { id: 'mushroom', cat: 'extras', ar: 'مشروم', en: 'Mushrooms', price: 14, max: 2, kind: 'mushroom', tone: 0xcaa27a },
];
const BY_ID = Object.fromEntries(MENU.map((m) => [m.id, m]));
const CATS = ['bun', 'patty', 'cheese', 'sauce', 'extras'];
const CLASSIC = { 'bun-brioche': 1, 'patty-beef': 1, 'cheese-cheddar': 1 };

/* ------------------------------------------------------------------ */
/*  state + ui helpers                                                 */
/* ------------------------------------------------------------------ */

let lang = (() => {
  try {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'ar' || q === 'en') return q;
    const saved = localStorage.getItem('bl_lang');
    if (saved === 'ar' || saved === 'en') return saved;
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (/Cairo|Alexandria/i.test(tz)) return 'ar';
    if (tz) return 'en';
  } catch (e) { /* private mode */ }
  return 'ar';
})();
let T = L[lang];
const state = { cat: 'patty', sel: { ...CLASSIC } };

const $ = (id) => document.getElementById(id);
const el = { tabs: $('tabs'), grid: $('grid'), total: $('total'), cur: $('cur'), count: $('count'), brk: $('break'),
  order: $('order'), ctaLabel: $('ctaLabel'), tLabel: $('tLabel'), brand: $('brandName'),
  hint: $('hint'), toast: $('toast'), langBtn: $('langBtn'), demo: $('demoNote'), footWa: $('footWa') };

function total() { return Object.entries(state.sel).reduce((s, [id, n]) => s + BY_ID[id].price * n, 0); }
function itemCount() { return Object.values(state.sel).reduce((s, n) => s + n, 0); }

/* ------------------------------------------------------------------ */
/*  three.js scene                                                     */
/* ------------------------------------------------------------------ */

const canvas = $('gl');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) {
  /* no usable WebGL: show the same fallback card the gate shows, and stop here */
  if (window.__glFallback) window.__glFallback();
  throw e;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.34;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 120);
const rig = new THREE.Group();      // user rotation
const burger = new THREE.Group();   // stack
rig.add(burger);
scene.add(rig);

scene.add(new THREE.AmbientLight(0xffe9d2, 0.5));
const key = new THREE.DirectionalLight(0xfff2e0, 2.8); key.position.set(3.2, 6.4, 4.4); scene.add(key);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
key.shadow.camera.left = -2.6; key.shadow.camera.right = 2.6;
key.shadow.camera.top = 3.2; key.shadow.camera.bottom = -2.2;
key.shadow.camera.near = 0.5; key.shadow.camera.far = 18;
key.shadow.bias = -0.0016; key.shadow.radius = 3; key.shadow.normalBias = 0.02;
const rim = new THREE.DirectionalLight(0xff8a3a, 2.6); rim.position.set(-4.2, 2.4, -4.6); scene.add(rim);
const fill = new THREE.DirectionalLight(0x9fc0ff, 0.75); fill.position.set(-3.4, -0.6, 3.6); scene.add(fill);
const under = new THREE.DirectionalLight(0xffd9b4, 1.15); under.position.set(1.2, -3.2, 3.4); scene.add(under);
const topLight = new THREE.DirectionalLight(0xffffff, 0.9); topLight.position.set(0, 9, 1.2); scene.add(topLight);

/* studio environment (procedural, no download) */
try {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0d0809);
  const panel = (w, h, col, inten, pos, rot) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(inten), side: THREE.DoubleSide }));
    m.position.set(pos[0], pos[1], pos[2]);
    if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
    envScene.add(m);
  };
  panel(7, 7, 0xfff4e4, 5.5, [0, 7, 1.5], [-Math.PI / 2, 0, 0]);
  panel(5, 9, 0xff9a4a, 2.4, [-7, 2.5, -2.5], [0, Math.PI / 2, 0]);
  panel(4, 7, 0xa8c8ff, 1.1, [7, 2, 2.5], [0, -Math.PI / 2, 0]);
  panel(9, 3, 0xffc98a, 0.7, [0, 1.2, -8], [0, 0, 0]);
  scene.environment = pmrem.fromScene(envScene, 0.08).texture;
  pmrem.dispose();
} catch (e) { /* keep lights only */ }

/* soft contact shadow */
const shadowTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 4, 64, 64, 62);
  grd.addColorStop(0, 'rgba(0,0,0,.75)'); grd.addColorStop(.55, 'rgba(0,0,0,.32)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4),
  new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.02; scene.add(shadow);

/* glowing stage ring */
const ring = new THREE.Mesh(new THREE.RingGeometry(1.16, 1.22, 64),
  new THREE.MeshBasicMaterial({ color: 0xff8a2b, transparent: true, opacity: .42, side: THREE.DoubleSide }));
ring.rotation.x = -Math.PI / 2; ring.position.y = 0.015; scene.add(ring);

/* ------------------------------------------------------------------ */
/*  geometry + materials (built once, reused)                          */
/* ------------------------------------------------------------------ */

const geo = {
  bunBottom: new THREE.CylinderGeometry(1.0, 0.92, 0.34, 40, 1),
  bunTop: new THREE.SphereGeometry(0.99, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.53),
  patty: new THREE.CylinderGeometry(1.03, 1.03, 0.3, 40, 1),
  cheese: new THREE.BoxGeometry(1.52, 0.06, 1.52),
  sauce: new THREE.TorusGeometry(0.66, 0.1, 8, 30),
  tomato: new THREE.CylinderGeometry(0.5, 0.5, 0.09, 24),
  pickle: new THREE.CylinderGeometry(0.21, 0.21, 0.075, 16),
  onion: new THREE.TorusGeometry(0.44, 0.055, 6, 22),
  mushroom: new THREE.SphereGeometry(0.26, 14, 10),
  seed: new THREE.SphereGeometry(0.042, 6, 6),
};
geo.bunTop.scale(1, 0.72, 1);

/* wavy lettuce ring */
geo.lettuce = (() => {
  const g = new THREE.CylinderGeometry(1.0, 1.0, 0.085, 48, 1, false);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    const r = Math.hypot(x, z);
    if (r < 0.2) continue;
    const a = Math.atan2(z, x);
    const w = 1 + 0.13 * Math.sin(a * 7) + 0.06 * Math.cos(a * 11);
    p.setX(i, x * w); p.setZ(i, z * w);
    p.setY(i, p.getY(i) + 0.03 * Math.sin(a * 9));
  }
  g.computeVertexNormals();
  return g;
})();

/* ---------- procedural PBR textures: zero downloads ---------- */
function paint(size, fn) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'); fn(g, size); return c;
}
function seeded(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function colorTex(canvas) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  return t;
}
function dataTex(canvas) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  return t;
}
function normalFrom(canvas, strength) {
  const s = canvas.width, g = canvas.getContext('2d');
  const src = g.getImageData(0, 0, s, s).data;
  const out = new Uint8Array(s * s * 4);
  const lum = (x, y) => {
    const i = (((y + s) % s) * s + ((x + s) % s)) * 4;
    return (src[i] * 0.299 + src[i + 1] * 0.587 + src[i + 2] * 0.114) / 255;
  };
  for (let y = 0; y < s; y++) {
    for (let x = 0; x < s; x++) {
      const dx = (lum(x - 1, y) - lum(x + 1, y)) * strength;
      const dy = (lum(x, y - 1) - lum(x, y + 1)) * strength;
      const l = Math.hypot(dx, dy, 1), i = (y * s + x) * 4;
      out[i] = (dx / l * 0.5 + 0.5) * 255;
      out[i + 1] = (dy / l * 0.5 + 0.5) * 255;
      out[i + 2] = (1 / l * 0.5 + 0.5) * 255;
      out[i + 3] = 255;
    }
  }
  const t = new THREE.DataTexture(out, s, s, THREE.RGBAFormat);
  t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  return t;
}
function roughFrom(canvas, lo, hi) {
  const s = canvas.width, g = canvas.getContext('2d');
  const img = g.getImageData(0, 0, s, s), d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const l = (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114) / 255;
    const v = Math.round((lo + (hi - lo) * l) * 255);
    d[i] = d[i + 1] = d[i + 2] = v;
  }
  g.putImageData(img, 0, 0);
  return dataTex(canvas);
}

const TEX = {};
function buildTextures() {
  /* bun crust: baked mottling, pores, sesame speckles */
  TEX.bunCanvas = paint(256, (g, s) => {
    g.fillStyle = '#b8762e'; g.fillRect(0, 0, s, s);
    const r = seeded(11);
    for (let i = 0; i < 900; i++) {
      const v = r(), rad = 2 + r() * 18;
      g.fillStyle = v > 0.62 ? `rgba(216,152,74,${0.04 + r() * 0.16})`
        : v > 0.3 ? `rgba(146,86,32,${0.04 + r() * 0.16})`
          : `rgba(92,52,18,${0.03 + r() * 0.12})`;
      g.beginPath(); g.arc(r() * s, r() * s, rad, 0, 6.284); g.fill();
    }
    for (let i = 0; i < 140; i++) {
      g.fillStyle = `rgba(58,30,10,${0.1 + r() * 0.3})`;
      g.beginPath(); g.arc(r() * s, r() * s, 0.6 + r() * 2.4, 0, 6.284); g.fill();
    }
  });
  TEX.bun = colorTex(TEX.bunCanvas);
  TEX.bun.repeat.set(2, 2);
  TEX.bunN = normalFrom(TEX.bunCanvas, 2.6);
  TEX.bunN.repeat.set(2, 2);

  /* patty: char, fat marbling, grill marks */
  TEX.pattyCanvas = paint(256, (g, s) => {
    g.fillStyle = '#7a4a2c'; g.fillRect(0, 0, s, s);
    const r = seeded(29);
    for (let i = 0; i < 420; i++) {
      const v = r(), rad = 3 + r() * 22;
      g.fillStyle = v > 0.72 ? `rgba(150,98,62,${0.05 + r() * 0.18})`
        : v > 0.4 ? `rgba(92,52,30,${0.05 + r() * 0.2})`
          : `rgba(78,38,20,${0.05 + r() * 0.2})`;
      g.beginPath(); g.arc(r() * s, r() * s, rad, 0, 6.284); g.fill();
    }
    for (let i = 0; i < 60; i++) { // fat flecks (these stay glossy)
      g.fillStyle = `rgba(196,150,104,${0.12 + r() * 0.28})`;
      g.beginPath(); g.arc(r() * s, r() * s, 1 + r() * 5, 0, 6.284); g.fill();
    }
    g.globalAlpha = 0.42; g.strokeStyle = '#40200e'; g.lineWidth = 9;
    for (let i = 0; i < 4; i++) { // grill marks
      g.beginPath(); g.moveTo(-20, 40 + i * 62); g.lineTo(s + 20, 60 + i * 62); g.stroke();
    }
    g.globalAlpha = 1;
  });
  TEX.patty = colorTex(TEX.pattyCanvas);
  TEX.pattyN = normalFrom(TEX.pattyCanvas, 3.2);
  TEX.pattyR = roughFrom(TEX.pattyCanvas, 0.35, 0.95);

  /* cheese: soft mottling, low roughness so it catches the softbox */
  TEX.cheeseCanvas = paint(128, (g, s) => {
    g.fillStyle = '#eda42a'; g.fillRect(0, 0, s, s);
    const r = seeded(53);
    for (let i = 0; i < 220; i++) {
      g.fillStyle = r() > 0.5 ? `rgba(255,206,96,${0.05 + r() * 0.2})` : `rgba(196,124,22,${0.05 + r() * 0.18})`;
      g.beginPath(); g.arc(r() * s, r() * s, 2 + r() * 12, 0, 6.284); g.fill();
    }
  });
  TEX.cheese = colorTex(TEX.cheeseCanvas);
  TEX.cheeseN = normalFrom(TEX.cheeseCanvas, 1.2);

  /* lettuce: veined leaf */
  TEX.lettuceCanvas = paint(128, (g, s) => {
    g.fillStyle = '#4f9c33'; g.fillRect(0, 0, s, s);
    const r = seeded(71);
    for (let i = 0; i < 260; i++) {
      g.fillStyle = r() > 0.45 ? `rgba(122,182,64,${0.06 + r() * 0.22})` : `rgba(38,88,26,${0.06 + r() * 0.2})`;
      g.beginPath(); g.arc(r() * s, r() * s, 3 + r() * 16, 0, 6.284); g.fill();
    }
    g.strokeStyle = 'rgba(180,220,130,0.35)'; g.lineWidth = 1.2;
    for (let i = 0; i < 16; i++) {
      g.beginPath(); g.moveTo(r() * s, 0);
      g.bezierCurveTo(r() * s, s * 0.35, r() * s, s * 0.7, r() * s, s); g.stroke();
    }
  });
  TEX.lettuce = colorTex(TEX.lettuceCanvas);
  TEX.lettuceN = normalFrom(TEX.lettuceCanvas, 1.8);

  /* tomato */
  TEX.tomatoCanvas = paint(128, (g, s) => {
    g.fillStyle = '#c22c1b'; g.fillRect(0, 0, s, s);
    const r = seeded(97);
    for (let i = 0; i < 200; i++) {
      g.fillStyle = r() > 0.5 ? `rgba(226,86,58,${0.06 + r() * 0.2})` : `rgba(120,22,14,${0.06 + r() * 0.2})`;
      g.beginPath(); g.arc(r() * s, r() * s, 2 + r() * 10, 0, 6.284); g.fill();
    }
    g.strokeStyle = 'rgba(255,160,120,0.25)'; g.lineWidth = 1;
    for (let i = 0; i < 10; i++) { g.beginPath(); g.moveTo(s / 2, s / 2); g.lineTo(r() * s, r() * s); g.stroke(); }
  });
  TEX.tomato = colorTex(TEX.tomatoCanvas);
}

/* photographic crust: Poly Haven "Hamburger Buns" scan (CC0), pre-blended seamless */
function loadPhotoBun() {
  try {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      try {
        const c = document.createElement('canvas'); c.width = c.height = 256;
        const g = c.getContext('2d'); g.drawImage(img, 0, 0, 256, 256);
        const map = colorTex(c); map.repeat.set(2, 2);
        const nrm = normalFrom(c, 2.4); nrm.repeat.set(2, 2);
        const oldBun = TEX.bun;
        TEX.bun = map; TEX.bunN = nrm;
        for (const set of matCache.values()) {
          if (set.body && set.body.map === oldBun) {
            set.body.map = map;
            set.body.normalMap = nrm;
            set.body.needsUpdate = true;
          }
        }
      } catch (e) {}
    };
    img.src = './bun.jpg';
  } catch (e) {}
}

const matCache = new Map();
function std(o) { return new THREE.MeshStandardMaterial(o); }
function phys(o) { return new THREE.MeshPhysicalMaterial(o); }

function mats(id, tone) {
  if (matCache.has(id)) return matCache.get(id);
  const kind = BY_ID[id].kind;
  const set = (() => {
    switch (kind) {
      case 'bun': return {
        body: phys({ color: tone, map: TEX.bun, normalMap: TEX.bunN, normalScale: new THREE.Vector2(0.55, 0.55), roughness: 0.72, metalness: 0, clearcoat: 0.18, clearcoatRoughness: 0.6 }),
        crumb: std({ color: 0xe8c48c, roughness: 0.92 }),
        seed: std({ color: 0xfff0d2, roughness: 0.55 }),
      };
      case 'patty': return {
        body: phys({ color: tone, map: TEX.patty, normalMap: TEX.pattyN, normalScale: new THREE.Vector2(1.1, 1.1), roughnessMap: TEX.pattyR, roughness: 0.72, metalness: 0, clearcoat: 0.45, clearcoatRoughness: 0.45 }),
        crumb: std({ color: tone, roughness: 0.9 }),
      };
      case 'cheese': return {
        body: phys({ color: tone, map: TEX.cheese, normalMap: TEX.cheeseN, normalScale: new THREE.Vector2(0.5, 0.5), roughness: 0.32, metalness: 0, clearcoat: 0.55, clearcoatRoughness: 0.25 }),
      };
      case 'sauce': return { body: phys({ color: tone, roughness: 0.18, clearcoat: 0.9, clearcoatRoughness: 0.12 }) };
      case 'lettuce': return {
        body: std({ color: tone, map: TEX.lettuce, normalMap: TEX.lettuceN, normalScale: new THREE.Vector2(0.8, 0.8), roughness: 0.55 }),
      };
      case 'tomato': return {
        body: phys({ color: tone, map: TEX.tomato, roughness: 0.38, clearcoat: 0.5, clearcoatRoughness: 0.3 }),
      };
      case 'pickle': return { body: phys({ color: tone, roughness: 0.45, clearcoat: 0.4, clearcoatRoughness: 0.35 }) };
      case 'onion': return { body: phys({ color: tone, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.3 }) };
      case 'mushroom': return { body: std({ color: tone, roughness: 0.78 }) };
      default: return { body: std({ color: tone, roughness: 0.7 }) };
    }
  })();
  matCache.set(id, set);
  return set;
}

/* heights contributed to the stack */
const H = { bun: 0.34, patty: 0.3, cheese: 0.09, sauce: 0.1, lettuce: 0.12, tomato: 0.1, pickle: 0.09, onion: 0.1, mushroom: 0.16 };

function layerMesh(id, inst) {
  const item = BY_ID[id];
  const m = mats(id, item.tone);
  const g = new THREE.Group();
  switch (item.kind) {
    case 'bun': {
      g.add(new THREE.Mesh(geo.bunBottom, m.body));
      break;
    }
    case 'patty': {
      const p = new THREE.Mesh(geo.patty, m.body);
      p.rotation.y = inst * 0.4;
      g.add(p);
      break;
    }
    case 'cheese': {
      const c = new THREE.Mesh(geo.cheese, m.body);
      c.rotation.y = Math.PI / 4 + inst * 0.25;
      c.position.y = 0.03;
      g.add(c);
      break;
    }
    case 'sauce': {
      const s = new THREE.Mesh(geo.sauce, m.body);
      s.rotation.x = -Math.PI / 2;
      s.scale.set(1, 1, 0.5);
      s.position.y = 0.05;
      g.add(s);
      break;
    }
    case 'lettuce': {
      const l = new THREE.Mesh(geo.lettuce, m.body);
      l.rotation.y = inst * 0.6;
      g.add(l);
      break;
    }
    case 'tomato': {
      for (let i = 0; i < 3; i++) {
        const t = new THREE.Mesh(geo.tomato, m.body);
        const a = (i / 3) * Math.PI * 2 + inst * 0.5;
        t.position.set(Math.cos(a) * 0.46, 0.05, Math.sin(a) * 0.46);
        g.add(t);
      }
      break;
    }
    case 'pickle': {
      for (let i = 0; i < 3; i++) {
        const p = new THREE.Mesh(geo.pickle, m.body);
        const a = (i / 3) * Math.PI * 2 + 0.6 + inst * 0.4;
        p.position.set(Math.cos(a) * 0.5, 0.04, Math.sin(a) * 0.5);
        g.add(p);
      }
      break;
    }
    case 'onion': {
      for (let i = 0; i < 2; i++) {
        const o = new THREE.Mesh(geo.onion, m.body);
        o.rotation.x = -Math.PI / 2;
        o.scale.set(1, 1, 0.55);
        o.position.set(0, 0.05 + i * 0.025, 0);
        o.rotation.z = i * 0.8 + inst * 0.4;
        g.add(o);
      }
      break;
    }
    case 'mushroom': {
      for (let i = 0; i < 4; i++) {
        const s = new THREE.Mesh(geo.mushroom, m.body);
        const a = (i / 4) * Math.PI * 2 + inst * 0.5;
        s.position.set(Math.cos(a) * 0.5, 0.08, Math.sin(a) * 0.5);
        s.scale.set(1, 0.62, 1);
        g.add(s);
      }
      break;
    }
  }
  return g;
}

function topBun(id) {
  const item = BY_ID[id];
  const m = mats(id, item.tone);
  const g = new THREE.Group();
  const dome = new THREE.Mesh(geo.bunTop, m.body);
  dome.position.y = 0.02;
  g.add(dome);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 0.96, 0.12, 40), m.body);
  base.position.y = 0.06;
  g.add(base);
  const N = 30;
  const seeds = new THREE.InstancedMesh(geo.seed, m.seed, N);
  const d = new THREE.Object3D();
  const r = 0.985;
  for (let i = 0; i < N; i++) {
    const phi = 0.06 + 0.95 * Math.sqrt((i + 0.5) / N);
    const th = i * 2.399963;
    d.position.set(Math.sin(phi) * Math.cos(th) * r, 0.02 + Math.cos(phi) * 0.72 * r, Math.sin(phi) * Math.sin(th) * r);
    d.scale.set(0.62, 0.42, 1);
    d.rotation.set(phi * 0.9, th, 0);
    d.updateMatrix();
    seeds.setMatrixAt(i, d.matrix);
  }
  seeds.instanceMatrix.needsUpdate = true;
  g.add(seeds);
  return g;
}

/* ------------------------------------------------------------------ */
/*  stack builder                                                      */
/* ------------------------------------------------------------------ */

const slots = new Map(); // key -> { mesh, y, v, target, h }
let stackH = 1;

function desired() {
  const out = [];
  const sel = state.sel;
  const bunId = CATS.includes('bun') ? Object.keys(sel).find((k) => BY_ID[k].cat === 'bun' && sel[k] > 0) : null;
  if (bunId) out.push({ key: bunId + '#0', id: bunId, inst: 0, top: false });
  for (const cat of ['patty', 'cheese', 'sauce', 'extras']) {
    for (const item of MENU.filter((m) => m.cat === cat)) {
      const n = sel[item.id] || 0;
      for (let i = 0; i < n; i++) out.push({ key: item.id + '#' + i, id: item.id, inst: i, top: false });
    }
  }
  if (bunId) out.push({ key: bunId + '#top', id: bunId, inst: 0, top: true });
  return out;
}

function rebuild() {
  const want = desired();
  const keep = new Set(want.map((w) => w.key));

  for (const [key, s] of slots) {
    if (!keep.has(key)) {
      s.dead = true;
      s.target = s.mesh.position.y - 2.4;
      s.mesh.scale.set(0.6, 0.6, 0.6);
    }
  }

  let y = 0;
  for (const w of want) {
    const item = BY_ID[w.id];
    const h = w.top ? 0.8 : H[item.kind];
    let s = slots.get(w.key);
    if (!s) {
      const mesh = w.top ? topBun(w.id) : layerMesh(w.id, w.inst);
      mesh.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      mesh.position.y = y + h + 2.6;
      mesh.scale.set(0.82, 0.82, 0.82);
      burger.add(mesh);
      s = { mesh, y: mesh.position.y, v: 0, target: y, h, dead: false };
      slots.set(w.key, s);
    }
    s.target = y;
    s.h = h;
    y += h;
  }
  stackH = Math.max(y, 0.6);

  for (const [key, s] of slots) if (s.dead) s.target = s.mesh.position.y - 2.4;

  updateUi();
}

/* ------------------------------------------------------------------ */
/*  ui                                                                 */
/* ------------------------------------------------------------------ */

function renderTabs() {
  el.tabs.innerHTML = '';
  for (const c of CATS) {
    const b = document.createElement('button');
    b.className = 'tab'; b.type = 'button'; b.role = 'tab';
    b.textContent = T.cats[c];
    b.setAttribute('aria-selected', String(state.cat === c));
    b.addEventListener('click', () => { state.cat = c; renderTabs(); renderGrid(); });
    el.tabs.appendChild(b);
  }
  const active = el.tabs.querySelector('.tab[aria-selected="true"]');
  if (active && active.scrollIntoView) active.scrollIntoView({ inline: 'center', block: 'nearest' });
}

function renderGrid() {
  el.grid.innerHTML = '';
  for (const item of MENU.filter((m) => m.cat === state.cat)) {
    const n = state.sel[item.id] || 0;
    const chip = document.createElement('div');
    chip.className = 'chip'; chip.dataset.on = n > 0 ? '1' : '0';
    chip.setAttribute('role', 'button');
    chip.tabIndex = 0;
    chip.setAttribute('aria-label', `${item[lang]} — ${item.price} ${T.cur}`);
    chip.innerHTML = `<span class="nm">${item[lang]}</span><span class="pr">${item.price} ${T.cur}</span>`
      + `<span class="bdg">${n}</span>`;
    if (n > 0) {
      const minus = document.createElement('button');
      minus.className = 'minus'; minus.type = 'button'; minus.textContent = '−';
      minus.setAttribute('aria-label', `remove ${item[lang]}`);
      minus.addEventListener('click', (ev) => { ev.stopPropagation(); remove(item); });
      chip.appendChild(minus);
    }
    chip.addEventListener('click', () => add(item));
    chip.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); add(item); }
    });
    el.grid.appendChild(chip);
  }
}

function toast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.toast.classList.remove('show'), 1100);
}

function add(item) {
  const cur = state.sel[item.id] || 0;
  if (item.cat === 'bun') {
    for (const k of Object.keys(state.sel)) if (BY_ID[k].cat === 'bun') delete state.sel[k];
    state.sel[item.id] = 1;
    toast(T.add(item[lang]));
  } else if (cur >= item.max) {
    state.sel[item.id] = 0;
    delete state.sel[item.id];
    toast(T.rem(item[lang]));
  } else {
    state.sel[item.id] = cur + 1;
    toast(T.add(item[lang]));
  }
  el.hint.classList.add('hide');
  renderGrid();
  rebuild();
}

function remove(item) {
  const cur = state.sel[item.id] || 0;
  if (cur <= 1) delete state.sel[item.id]; else state.sel[item.id] = cur - 1;
  toast(T.rem(item[lang]));
  renderGrid();
  rebuild();
}

let shownTotal = 0;
function updateUi() {
  const tot = total();
  const n = itemCount();
  el.total.textContent = tot;
  el.cur.textContent = T.cur;
  el.count.textContent = n === 1 ? T.itemOne : T.items(n);
  if (el.brk) el.brk.textContent = Object.entries(state.sel).map(([id, c]) => `${BY_ID[id][lang]} ${BY_ID[id].price * c}`).join(' · ');
  el.tLabel.textContent = T.total;
  el.ctaLabel.textContent = T.cta;

  const lines = [];
  for (const cat of CATS) {
    for (const item of MENU.filter((m) => m.cat === cat)) {
      const c = state.sel[item.id] || 0;
      if (c > 0) lines.push(`• ${item[lang]} ×${c}`);
    }
  }
  const msg = `${T.waHead}\n${lines.join('\n')}\n${T.waTotal}: ${tot} ${T.cur}\n${T.waFoot}`;
  el.order.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  shownTotal = tot;
}

function applyLang() {
  T = L[lang];
  document.documentElement.lang = T.lang;
  document.documentElement.dir = T.dir;
  el.brand.textContent = T.brand;
  el.hint.textContent = T.hint;
  el.demo.textContent = T.demo;
  el.footWa.textContent = T.wa;
  el.langBtn.textContent = lang === 'ar' ? 'EN' : 'العربية';
  el.langBtn.setAttribute('aria-label', T.switchLabel);
  document.title = lang === 'ar' ? 'برجر لاب — ابنِ برجرك بلمسة | ريمون عصام' : 'Burger Lab — build your burger in 3D | Remoon Esam';
  renderTabs(); renderGrid(); updateUi();
}

$('langBtn').addEventListener('click', () => {
  lang = lang === 'ar' ? 'en' : 'ar';
  try { localStorage.setItem('bl_lang', lang); } catch (e) {}
  applyLang();
});

/* ------------------------------------------------------------------ */
/*  interaction + loop                                                 */
/* ------------------------------------------------------------------ */

let dragging = false, lastX = 0, lastY = 0, spinVel = 0, idle = 0;
let rotY = -0.5, rotX = 0.16, tiltTarget = 0.16;

canvas.addEventListener('pointerdown', (e) => {
  dragging = true; lastX = e.clientX; lastY = e.clientY; idle = 0;
  canvas.setPointerCapture(e.pointerId);
  el.hint.classList.add('hide');
});
canvas.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - lastX, dy = e.clientY - lastY;
  lastX = e.clientX; lastY = e.clientY;
  rotY += dx * 0.0085;
  spinVel = dx * 0.0085;
  tiltTarget = Math.max(-0.25, Math.min(0.6, tiltTarget + dy * 0.004));
  idle = 0;
});
const endDrag = () => { dragging = false; };
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('lostpointercapture', endDrag);

function resize() {
  const w = canvas.clientWidth || window.innerWidth;
  const h = canvas.clientHeight || 400;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
if (window.ResizeObserver) new ResizeObserver(() => resize()).observe(canvas);

let last = performance.now();
let firstFrame = true;

function tick(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;

  if (!dragging) {
    idle += dt;
    spinVel *= 0.94;
    rotY += spinVel;
    if (idle > 2.2) rotY += dt * 0.32;
    tiltTarget += (0.16 - tiltTarget) * Math.min(1, dt * 0.6);
  }
  rig.rotation.y += (rotY - rig.rotation.y) * Math.min(1, dt * 12);
  rig.rotation.x += (tiltTarget - rig.rotation.x) * Math.min(1, dt * 8);

  /* spring each layer to its slot */
  for (const [key, s] of slots) {
    const k = s.dead ? 34 : 120, c = s.dead ? 13 : 15;
    s.v += (s.target - s.mesh.position.y) * k * dt - s.v * c * dt;
    s.mesh.position.y += s.v * dt;
    if (s.dead) {
      const sc = Math.max(0, s.mesh.scale.x - dt * 2.4);
      s.mesh.scale.set(sc, sc, sc);
      if (sc <= 0.01 && Math.abs(s.mesh.position.y - s.target) < 0.2) {
        burger.remove(s.mesh);
        slots.delete(key);
      }
    } else if (s.mesh.scale.x < 1) {
      const sc = Math.min(1, s.mesh.scale.x + dt * 3.4);
      s.mesh.scale.set(sc, sc, sc);
    }
  }

  /* frame the stack */
  const cy = stackH * 0.5;
  const halfH = Math.tan((camera.fov * Math.PI) / 360);
  const aspect = camera.aspect || 1;
  const needV = (stackH * 0.66 + 0.55) / halfH;
  const needW = 1.52 / (halfH * aspect);
  const dist = Math.max(needV, needW) + 0.5;
  const ang = 0.3;
  const camY = cy + Math.sin(ang) * dist;
  const camZ = Math.cos(ang) * dist;
  camera.position.x += (0 - camera.position.x) * Math.min(1, dt * 5);
  camera.position.y += (camY - camera.position.y) * Math.min(1, dt * 5);
  camera.position.z += (camZ - camera.position.z) * Math.min(1, dt * 5);
  camera.lookAt(0, cy, 0);

  burger.position.y += (0 - burger.position.y) * Math.min(1, dt * 6);
  burger.position.y = -0.02 + Math.sin(now * 0.0011) * 0.022;
  shadow.position.y = -0.06;
  shadow.scale.setScalar(0.55 + stackH * 0.2);

  renderer.render(scene, camera);
  if (firstFrame) { firstFrame = false; canvas.classList.add('on'); }
  requestAnimationFrame(tick);
}

document.addEventListener('visibilitychange', () => { last = performance.now(); });

/* ------------------------------------------------------------------ */
/*  boot                                                               */
/* ------------------------------------------------------------------ */

try { buildTextures(); } catch (e) {}
loadPhotoBun();
applyLang();
resize();
rebuild();
requestAnimationFrame(tick);
setTimeout(() => el.hint.classList.add('hide'), 5200);
