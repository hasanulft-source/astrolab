// Astrolab — Bot & Box (maskot), dipakai di film pembuka login (welcomeScene.js).
// Box: kotak oranye bara, sepatu petrol, jambul Api Kristal. Bot: kepala monitor petrol, melayang, cincin amber.
// Semua bentuk low-poly dari geometri dasar three.js, jadi tidak ada file model yang perlu diunduh.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const BLK = 0x1a0e05;
function M(color, o = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: o.r ?? 0.75, metalness: 0, flatShading: o.flat !== false,
    emissive: o.e ?? 0x000000, emissiveIntensity: o.ei ?? 1, transparent: o.op != null, opacity: o.op ?? 1, side: o.ds ? THREE.DoubleSide : THREE.FrontSide });
}
function put(m, parent) { m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; }
function rb(w, h, d, r) { r = Math.max(0.005, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3)); return new RoundedBoxGeometry(w, h, d, 2, r); }
function rrect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

/* ---------------- BOX ---------------- */
function makeBox() {
  const root = new THREE.Group(), piv = new THREE.Group(); root.add(piv); piv.position.y = 0.42;
  const mB = M(0xea580c, { r: 0.7 }), mD = M(0xc2410c, { r: 0.8 }), blk = new THREE.MeshStandardMaterial({ color: BLK, roughness: 0.5 });
  const body = put(new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.15, 1), mB), piv); body.position.y = 0.575;
  const legs = [-0.36, 0.36].map(x => {
    const lg = new THREE.BoxGeometry(0.24, 0.34, 0.24); lg.translate(0, -0.17, 0);
    const l = put(new THREE.Mesh(lg, mD), root); l.position.set(x, 0.42, 0);
    const sh = put(new THREE.Mesh(rb(0.34, 0.14, 0.46, 0.05), M(0x0a525c, { r: 0.6 })), l); sh.position.set(0, -0.36, 0.06);
    const so = put(new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.04, 0.48), M(0xeef6f5, { r: 0.6 })), l); so.position.set(0, -0.43, 0.06);
    return l;
  });
  const armL = put(new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.3, 0.26), mB), piv), armR = put(new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.3, 0.26), mB), piv);
  // stiker logo miring di sisi kiri
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#ffffff'; rrect(g, 14, 14, 228, 228, 46); g.fill(); g.save(); g.translate(128, 138); g.scale(8, 8);
  const poly = (p, col) => { g.beginPath(); g.moveTo(p[0], p[1]); for (let q = 2; q < p.length; q += 2) g.lineTo(p[q], p[q + 1]); g.closePath(); g.fillStyle = col; g.fill(); };
  poly([0, -9.92, 4.62, -3.62, 0, 0.16, -4.62, -3.62], '#0a525c'); poly([-5.7, -2.5, -2.76, 3.38, -7.8, 8, -10.74, 2.12], '#088395'); poly([5.7, -2.5, 10.74, 2.12, 7.8, 8, 2.76, 3.38], '#088395');
  g.fillStyle = '#f59e0b'; rrect(g, -3, 2.2, 6, 2.4, 1.2); g.fill(); g.restore();
  const stk = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(c), transparent: true, roughness: 0.6 }));
  stk.position.set(-0.755, 0.34, 0.18); stk.rotation.set(0, -Math.PI / 2, 0.22); piv.add(stk);
  // wajah
  const face = new THREE.Group(); face.position.z = 0.505; piv.add(face);
  const eyes = [], arcs = [], brows = [], blush = [];
  [-0.3, 0.3].forEach(x => {
    const e = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.23, 0.03), blk); e.position.set(x, 0.74, 0); face.add(e); eyes.push(e);
    const a = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.03, 6, 14, Math.PI), blk); a.position.set(x, 0.7, 0.005); face.add(a); arcs.push(a);
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.05, 0.03), blk); b.position.set(x, 0.97, 0); face.add(b); brows.push(b);
    const bl = new THREE.Mesh(new THREE.CircleGeometry(0.1, 10), new THREE.MeshBasicMaterial({ color: 0xff7f7f, transparent: true, opacity: 0.4 })); bl.position.set(x * 1.5, 0.5, 0.002); face.add(bl); blush.push(bl);
  });
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.06, 0.03), blk); mouth.position.set(0, 0.42, 0); face.add(mouth);
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.028, 6, 14, Math.PI), blk); smile.rotation.z = Math.PI; smile.position.set(0, 0.47, 0.005); face.add(smile);
  const oh = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.03, 6, 16), blk); oh.position.set(0, 0.4, 0.005); face.add(oh);
  const frown = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.028, 6, 14, Math.PI), blk); frown.position.set(0, 0.35, 0.005); face.add(frown);
  // jambul Api Kristal
  const api = new THREE.Group(); api.position.set(-0.05, 1.15, 0); piv.add(api);
  [[0, 0, 0, 0.24, 0xff5a1f], [-0.17, -0.04, 0.02, 0.17, 0xf97316], [0.15, -0.05, -0.02, 0.15, 0xfbbf24]].forEach(([x, y, z, r, col], k) => {
    const o = put(new THREE.Mesh(new THREE.OctahedronGeometry(r, 0), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.35, roughness: 0.55, flatShading: true })), api);
    o.scale.y = 1.7; o.position.set(x, y + r * 1.3, z); o.rotation.z = (k - 1) * -0.35; o.userData.b = o.position.y;
  });
  const dm = new THREE.MeshStandardMaterial({ color: 0x9fdcff, emissive: 0x2a6a9a, emissiveIntensity: 0.6, roughness: 0.2, flatShading: true, transparent: true });
  const drops = [0, 1, 2].map(() => { const o = new THREE.Mesh(new THREE.IcosahedronGeometry(0.045, 0), dm); o.scale.y = 1.5; piv.add(o); return o; });
  return { root, piv, legs, armL, armR, eyes, arcs, brows, blush, mouth, smile, oh, frown, api, drops };
}

/* ---------------- BOT ---------------- */
function makeBot() {
  const root = new THREE.Group(), lean = new THREE.Group(), head = new THREE.Group(); root.add(lean);
  const m1 = M(0x0a525c, { r: 0.8 }), m2 = M(0x0d6b7a, { r: 0.75 });
  const body = put(new THREE.Mesh(new THREE.IcosahedronGeometry(0.46, 1), m2), lean); body.scale.set(1, 0.92, 0.9); body.position.y = 0.72;
  const glow = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.42, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.35, side: THREE.DoubleSide }));
  glow.rotation.x = Math.PI; glow.position.y = 0.15; lean.add(glow);
  const noz = put(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.12, 10), M(0x062f36, { r: 0.5 })), lean); noz.position.y = 0.33;
  const armL = put(new THREE.Mesh(new THREE.IcosahedronGeometry(0.17, 1), m1), lean), armR = put(new THREE.Mesh(new THREE.IcosahedronGeometry(0.17, 1), m1), lean);
  head.position.y = 1.5; lean.add(head);
  put(new THREE.Mesh(rb(1.45, 1.12, 1.0, 0.18), m1), head);
  const back = put(new THREE.Mesh(rb(1.0, 0.8, 0.5, 0.12), m2), head); back.position.z = -0.55;
  const bez = put(new THREE.Mesh(rb(1.14, 0.86, 0.08, 0.035), new THREE.MeshStandardMaterial({ color: 0x041a1e, roughness: 0.35 })), head); bez.position.z = 0.5;
  const sc = document.createElement('canvas'); sc.width = 512; sc.height = 384; const st = new THREE.CanvasTexture(sc); st.colorSpace = THREE.SRGBColorSpace;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.75), new THREE.MeshBasicMaterial({ map: st, toneMapped: false })); scr.position.z = 0.555; head.add(scr);
  const cc = document.createElement('canvas'); cc.width = 256; cc.height = 128; const cg = cc.getContext('2d');
  cg.fillStyle = '#041a1e'; cg.fillRect(0, 0, 256, 128); cg.lineWidth = 12; cg.lineCap = 'round';
  cg.strokeStyle = '#7ff0e6'; cg.beginPath(); cg.moveTo(70, 34); cg.lineTo(110, 64); cg.lineTo(70, 94); cg.stroke();
  cg.strokeStyle = '#fbbf24'; cg.beginPath(); cg.moveTo(130, 94); cg.lineTo(180, 94); cg.stroke();
  const ct = new THREE.CanvasTexture(cc); ct.colorSpace = THREE.SRGBColorSpace;
  const chest = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.2), new THREE.MeshBasicMaterial({ map: ct, toneMapped: false })); chest.position.set(0, 0.74, 0.42); lean.add(chest);
  const ant = put(new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.5, 6), M(0x062f36, { r: 0.5 })), head); ant.position.set(0.36, 0.78, 0); ant.rotation.z = -0.38;
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 0.8 })); tip.position.set(0.46, 1.02, 0); head.add(tip);
  const orbit = new THREE.Group(); orbit.rotation.set(0.35, 0, -0.25); orbit.position.y = -0.05; head.add(orbit);
  const ring = put(new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.03, 8, 72), new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.15, roughness: 0.4, flatShading: true })), orbit); ring.rotation.x = Math.PI / 2;
  const sat = new THREE.Mesh(new THREE.IcosahedronGeometry(0.07, 0), new THREE.MeshStandardMaterial({ color: 0xfde68a, emissive: 0xfbbf24, emissiveIntensity: 0.9, flatShading: true })); orbit.add(sat);
  return { root, lean, head, armL, armR, glow, orbit, sat, sc, st, last: '' };
}

function drawScreen(b, f, blink) {
  const key = f + '|' + blink; if (key === b.last) return; b.last = key;
  const g = b.sc.getContext('2d'), w = 512, h = 384, C = '#7ff0e6';
  g.setTransform(1, 0, 0, 1, 0, 0); g.shadowBlur = 0;
  const gr = g.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w * 0.7); gr.addColorStop(0, '#0a2a30'); gr.addColorStop(1, '#041214'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(127,240,230,.05)'; for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2);
  g.shadowColor = C; g.shadowBlur = 20; g.fillStyle = C; g.strokeStyle = C; g.lineCap = 'round'; g.lineJoin = 'round';
  if (f.startsWith('txt:')) { const tx = f.slice(4); g.font = `800 ${tx.length > 3 ? 120 : 170}px "Plus Jakarta Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(tx, w / 2, h / 2 + 8); }
  else if (f === 'graf') {
    g.lineWidth = 8; g.beginPath(); g.moveTo(90, 300); g.lineTo(430, 300); g.moveTo(90, 300); g.lineTo(90, 70); g.stroke();
    [130, 200, 270, 340].forEach((x, i) => { const hh = (300 - 70) * (0.35 + i * 0.17); g.globalAlpha = 0.85; g.fillRect(x, 300 - hh, 46, hh); });
    g.globalAlpha = 1; g.strokeStyle = '#fbbf24'; g.shadowColor = '#fbbf24'; g.lineWidth = 7; g.beginPath(); g.moveTo(150, 230); g.lineTo(225, 195); g.lineTo(295, 160); g.lineTo(365, 115); g.stroke();
  }
  else if (f === 'senang') { g.lineWidth = 16; [-1, 1].forEach(s => { g.beginPath(); g.arc(w / 2 + s * 92, h / 2 + 14, 36, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }); g.lineWidth = 12; g.beginPath(); g.arc(w / 2, h / 2 + 60, 30, Math.PI * 0.15, Math.PI * 0.85); g.stroke(); }
  else if (f === 'bingung') { g.font = '800 230px "Plus Jakarta Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', w / 2, h / 2 + 10); }
  else {
    const wow = f === 'kaget', eh = (wow ? 92 : 70) * blink, ew = wow ? 60 : 48;
    [-1, 1].forEach(s => { const cx = w / 2 + s * 92, cy = h / 2 - 6, hh = Math.max(eh, 6); rrect(g, cx - ew / 2, cy - hh / 2, ew, hh, Math.min(22, hh / 2)); g.fill(); });
    if (wow) { g.font = '800 64px "Plus Jakarta Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('!', w / 2, h / 2 + 120); }
    else { g.shadowBlur = 14; rrect(g, w / 2 - 30, h / 2 + 80, 60, 10, 5); g.fill(); }
  }
  b.st.needsUpdate = true;
}

/* ---------------- pose & ekspresi ---------------- */
// t = waktu (detik), walk = 0..1 (sedang berjalan), ex = ekspresi
function poseBox(c, t, walk, ex, still) {
  const happy = ex === 'senang', sur = ex === 'kaget', conf = ex === 'bingung', sad = ex === 'sedih';
  const hop = walk * Math.abs(Math.sin(t * 9)) * 0.18 + (happy && !walk ? Math.abs(Math.sin(t * 6)) * 0.32 : 0) + (sur && !walk ? 0.1 : 0);
  c.piv.position.y = 0.42 + (still ? 0 : hop);
  const sq = still ? 1 : walk ? 1 + Math.sin(t * 18) * 0.04 : happy ? 1 + Math.sin(t * 12) * 0.06 : sad ? 0.9 : 1;
  c.piv.scale.set(2 - sq, sq, 1);
  c.piv.rotation.z = still ? -0.05 : conf ? Math.sin(t * 1.6) * 0.12 : happy ? Math.sin(t * 6) * 0.06 : walk ? Math.sin(t * 9) * 0.07 : -0.06 + Math.sin(t * 1.4) * 0.03;
  c.piv.rotation.x = sad ? 0.12 : walk ? 0.08 : 0;
  c.legs.forEach((l, i) => { l.rotation.x = still ? 0 : walk ? Math.sin(t * 9 + i * Math.PI) * 0.6 : 0; l.rotation.z = !still && happy && !walk ? Math.sin(t * 12 + i * Math.PI) * 0.35 : 0; });
  const wave = (happy || sur) && !walk && !still;
  c.armL.position.set(-0.86, wave ? 1.05 + Math.sin(t * 9) * 0.12 : sad ? 0.45 : 0.6, 0); c.armL.rotation.z = wave ? 0.5 : 0;
  c.armR.position.set(conf ? 0.62 : 0.86, sur ? 1.1 : conf ? 1.05 : 0.62, conf ? 0.25 : 0); c.armR.rotation.z = sur ? -0.5 : conf ? -0.9 : 0;
  const blink = (!still && ex === 'biasa' && (t % 3.4) > 3.25) ? 0.12 : 1;
  c.eyes.forEach(e => { e.visible = !happy; e.scale.y = (sur ? 1.35 : sad ? 0.7 : 1) * blink; e.scale.x = sur ? 1.15 : 1; e.position.y = sad ? 0.7 : 0.74; });
  c.arcs.forEach(a => { a.visible = happy; });
  c.brows.forEach((b, i) => { const s = i ? 1 : -1; b.position.y = sur ? 1.06 : sad ? 0.92 : 0.97; b.rotation.z = sad ? s * -0.35 : conf ? (i ? 0.35 : -0.05) : sur ? s * 0.1 : s * -0.05; });
  c.blush.forEach(b => { b.material.opacity = happy ? 0.6 : sad ? 0.15 : 0.4; });
  c.mouth.visible = ex === 'biasa'; c.smile.visible = happy; c.oh.visible = sur || conf; c.frown.visible = sad;
  c.oh.scale.set(conf ? 0.7 : 1.1, conf ? 0.5 : 1.3, 1); c.oh.position.x = conf ? 0.12 : 0;
  c.api.children.forEach((o, k) => { const big = happy ? 1.35 : sur ? 1.2 : sad ? 0.55 : conf ? 0.85 : 1, fl = still ? 1 : 1 + Math.sin(t * (9 + k * 2) + k) * 0.08; o.scale.set(big * fl, 1.7 * big * fl, big * fl); o.position.y = o.userData.b * big; });
  c.api.rotation.z = sad ? 0.35 : still ? 0 : Math.sin(t * 2) * 0.05;
  c.drops.forEach((d, k) => { d.visible = !still && (conf || sur); const p = (t * 0.8 + k / 3) % 1; d.position.set(0.62 + k * 0.08, 1.0 - p * 0.5, 0.3); d.material.opacity = 1 - p; });
}
function poseBot(c, t, walk, ex, still) {
  const happy = ex === 'senang', sur = ex === 'kaget', conf = ex === 'bingung', sad = ex === 'sedih';
  c.root.position.y = still ? 0.18 : 0.18 + Math.sin(t * 1.8) * 0.07;
  c.lean.rotation.z = still ? 0.05 : conf ? Math.sin(t * 1.2) * 0.05 + 0.12 : 0.05; c.lean.rotation.x = walk ? 0.18 : sad ? 0.12 : sur ? -0.1 : 0;
  c.head.rotation.z = conf ? 0.22 : happy && !still ? Math.sin(t * 3) * 0.06 : 0; c.head.rotation.x = sad ? 0.18 : 0;
  c.armL.position.set(-0.55, happy ? 1.0 : 0.75, 0.05); c.armR.position.set(0.55, conf ? 1.2 : sur ? 1.05 : happy ? 1.0 + Math.sin(t * 8) * 0.08 : 0.75, 0.05);
  c.glow.scale.y = 1 + (still ? 0 : Math.sin(t * 14) * 0.12) + walk * 0.5; c.glow.material.opacity = sad ? 0.15 : 0.35 + walk * 0.15;
  c.orbit.rotation.y = still ? 0.6 : t * (happy ? 1.2 : sur ? 1.6 : 0.5);
  const a = still ? 0.8 : t * (happy ? 2 : 1.2); c.sat.position.set(Math.cos(a) * 1.05, 0, Math.sin(a) * 1.05);
  drawScreen(c, ex, (!still && ex === 'biasa' && ((t + 1.3) % 4) > 3.85) ? 0.12 : 1);
}

/* ---------------- gelembung dialog ---------------- */
function bubbleTex(text, kind) {
  // Gelembung netral: kartu putih, teks gelap; nama pembicara cukup ditandai titik warna kecil.
  const c = document.createElement('canvas'), W = 720, PAD = 18, g = c.getContext('2d');
  g.font = '600 36px "Plus Jakarta Sans",sans-serif';
  const words = text.split(' '), lines = []; let cur = '';
  words.forEach(w => { const tst = cur ? cur + ' ' + w : w; if (g.measureText(tst).width > W - 2 * PAD - 64 && cur) { lines.push(cur); cur = w; } else cur = tst; }); if (cur) lines.push(cur);
  const boxH = 74 + lines.length * 46 + 22, H = boxH + PAD * 2 + 22; c.width = W; c.height = H;
  const g2 = c.getContext('2d'), box = kind === 'box', x0 = PAD, y0 = PAD, w0 = W - 2 * PAD;
  g2.shadowColor = 'rgba(6,47,54,.18)'; g2.shadowBlur = 18; g2.shadowOffsetY = 6;
  g2.fillStyle = '#ffffff'; rrect(g2, x0, y0, w0, boxH, 28); g2.fill();
  // ekor gelembung
  const tx = box ? x0 + 70 : x0 + w0 - 90;
  g2.beginPath(); g2.moveTo(tx, y0 + boxH - 2); g2.lineTo(tx + 14, y0 + boxH + 20); g2.lineTo(tx + 34, y0 + boxH - 2); g2.closePath(); g2.fill();
  g2.shadowColor = 'transparent';
  g2.strokeStyle = '#dbe7e9'; g2.lineWidth = 2; rrect(g2, x0, y0, w0, boxH, 28); g2.stroke();
  g2.fillStyle = box ? '#ea580c' : '#0a525c'; g2.beginPath(); g2.arc(x0 + 32, y0 + 40, 8, 0, Math.PI * 2); g2.fill();
  g2.font = '500 24px "DM Mono",monospace'; g2.fillStyle = '#4f6668'; g2.fillText(box ? 'Box' : 'Bot', x0 + 50, y0 + 48);
  g2.font = '600 36px "Plus Jakarta Sans",sans-serif'; g2.fillStyle = '#0f2a2e';
  lines.forEach((l, i) => g2.fillText(l, x0 + 30, y0 + 98 + i * 46));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return { tex: t, aspect: W / H };
}

export function createBotBox(scene, { scale = 0.62 } = {}) {
  const box = makeBox(), bot = makeBot();
  // holder = posisi di dunia; root di dalamnya dipakai untuk animasi pose
  box.holder = new THREE.Group(); box.holder.add(box.root); box.holder.scale.setScalar(scale);
  bot.holder = new THREE.Group(); bot.holder.add(bot.root); bot.holder.scale.setScalar(scale * 0.82);
  scene.add(box.holder, bot.holder);
  const bubbles = new Map();
  function bubble(key, text, kind) {
    if (!bubbles.has(key)) {
      const { tex, aspect } = bubbleTex(text, kind);
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, toneMapped: false, fog: false }));
      s.renderOrder = 25; s.userData.aspect = aspect; s.scale.set(0, 0, 1); scene.add(s); bubbles.set(key, s);
    }
    return bubbles.get(key);
  }
  return { box, bot, bubble, poseBox, poseBot, bubbles };
}
