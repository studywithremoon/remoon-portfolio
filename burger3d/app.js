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
  { id: 'patty-beef', cat: 'patty', ar: 'برجر لحم بقري', en: 'Beef patty', price: 45, max: 2, kind: 'patty', tone: 0x4b2b19 },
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
const el = { tabs: $('tabs'), grid: $('grid'), total: $('total'), cur: $('cur'), count: $('count'),
  order: $('order'), ctaLabel: $('ctaLabel'), tLabel: $('tLabel'), brand: $('brandName'),
  hint: $('hint'), toast: $('toast'), langBtn: $('langBtn'), demo: $('demoNote'), footWa: $('footWa') };

function total() { return Object.entries(state.sel).reduce((s, [id, n]) => s + BY_ID[id].price * n, 0); }
function itemCount() { return Object.values(state.sel).reduce((s, n) => s + n, 0); }

/* ------------------------------------------------------------------ */
/*  three.js scene                                                     */
/* ------------------------------------------------------------------ */

const canvas = $('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 120);
const rig = new THREE.Group();      // user rotation
const burger = new THREE.Group();   // stack
rig.add(burger);
scene.add(rig);

scene.add(new THREE.AmbientLight(0xffe9d2, 1.15));
const key = new THREE.DirectionalLight(0xfff3e2, 3.1); key.position.set(3.4, 6.2, 4.2); scene.add(key);
const rim = new THREE.DirectionalLight(0xff7a1a, 3.4); rim.position.set(-4.2, 2.4, -4.6); scene.add(rim);
const fill = new THREE.DirectionalLight(0x8fb4ff, 1.1); fill.position.set(-3.4, -1.4, 3.6); scene.add(fill);
const top = new THREE.DirectionalLight(0xffffff, 1.2); top.position.set(0, 9, 1.2); scene.add(top);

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

const mat = (color, rough = 0.62, metal = 0) =>
  new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });

const matCache = new Map();
function mats(id, tone) {
  if (matCache.has(id)) return matCache.get(id);
  const set = (() => {
    switch (BY_ID[id].kind) {
      case 'bun': return { body: mat(tone, 0.72), crumb: mat(0xe8c48c, 0.9), seed: mat(0xffeccb, 0.6) };
      case 'patty': return { body: mat(tone, 0.88), crumb: mat(tone, 0.9) };
      case 'cheese': return { body: mat(tone, 0.42) };
      case 'sauce': return { body: mat(tone, 0.34) };
      case 'lettuce': return { body: mat(tone, 0.78) };
      case 'tomato': return { body: mat(tone, 0.55) };
      case 'pickle': return { body: mat(tone, 0.7) };
      case 'onion': return { body: mat(tone, 0.55) };
      case 'mushroom': return { body: mat(tone, 0.8) };
      default: return { body: mat(tone, 0.7) };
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

applyLang();
resize();
rebuild();
requestAnimationFrame(tick);
setTimeout(() => el.hint.classList.add('hide'), 5200);
