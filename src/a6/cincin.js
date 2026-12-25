import { amanAtas } from '../utils/layar-ios';
import { TAU, jepit, campur, Nilai, Detak, seret, titik, karet, lempar, getar, Bunyi } from './pegas';
import bulanUrl from './aset/bulan.webp';

/* Astrolabe: cincin yang bisa diputar jari. Dipakai untuk hari (siswa, orang tua) dan jam mengajar (guru). */
const Bln = { gbr: null, siap: null, muat() { return this.siap || (this.siap = new Promise(r => { const i = new Image(); i.onload = () => { this.gbr = i; r(); }; i.onerror = r; i.src = bulanUrl; })); } };
/* Fase Bulan sungguhan. Acuan: bulan baru 7 Januari 2027 pukul 20.24 UTC, satu siklus 29,53 hari. */
export const faseBulan = d => { const f = ((+d - Date.UTC(2027, 0, 7, 20, 24)) / 864e5 / 29.530588853) % 1; return f < 0 ? f + 1 : f; };
export const namaFase = f => f < .03 || f > .97 ? 'Bulan baru' : f < .21 ? 'Sabit muda' : f < .29 ? 'Kuartal pertama' : f < .47 ? 'Cembung awal' : f < .53 ? 'Purnama' : f < .71 ? 'Cembung akhir' : f < .79 ? 'Kuartal akhir' : 'Sabit tua';
export function gambarBulan(c, x, y, r, f, miring = .62) {
  if (!Bln.gbr) return; const u = Math.ceil(r * 2.1 * c.getTransform().a), k = gambarBulan.k || (gambarBulan.k = document.createElement('canvas')); if (k.width !== u) k.width = k.height = u; const g = k.getContext('2d'), R = u / 2.1; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, u, u); g.translate(u / 2, u / 2); g.rotate(miring); const naik = f <= .5, q = Math.cos(f * TAU), n = 7;
  /* tepi gelap-terang dilunakkan dengan menumpuk beberapa batas tipis */
  for (let i = 0; i < n; i++) { const w = jepit(q + (i / (n - 1) - .5) * .2, -1, 1); g.globalAlpha = 1 / (n - i); g.fillStyle = '#fff'; g.beginPath(); for (let a = -90; a <= 90; a += 6) { const t = a * Math.PI / 180, px = Math.cos(t) * R * (naik ? 1 : -1); a === -90 ? g.moveTo(px, Math.sin(t) * R) : g.lineTo(px, Math.sin(t) * R); } for (let a = 90; a >= -90; a -= 6) { const t = a * Math.PI / 180; g.lineTo(Math.cos(t) * R * w * (naik ? 1 : -1), Math.sin(t) * R); } g.closePath(); g.fill(); }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-in'; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(Bln.gbr, u / 2 - R, u / 2 - R, R * 2, R * 2); g.globalCompositeOperation = 'source-over';
  c.save(); const h = c.createRadialGradient(x, y, r * .9, x, y, r * 2.1), t = (1 - Math.cos(f * TAU)) / 2; h.addColorStop(0, `rgba(255,244,214,${(.05 + .20 * t).toFixed(3)})`); h.addColorStop(1, 'rgba(255,244,214,0)'); c.fillStyle = h; c.beginPath(); c.arc(x, y, r * 2.1, 0, TAU); c.fill(); c.globalAlpha = .13; c.drawImage(Bln.gbr, x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; c.drawImage(k, x - r * 1.05, y - r * 1.05, r * 2.1, r * 2.1); c.restore();
}

export class Dial {
  /* o: { langkah (derajat per satuan), dari, sampai, mulai, label(i), tanda: [{p, w, bentuk}], busur: [{a, b, w}], kini, tujuan(n), pilih(i, arah), putar(n), bulan(n) } */
  constructor(kv, o) {
    this.kv = kv; this.o = o; this.rad = o.langkah * Math.PI / 180; this.jari = new Nilai(0, () => this.gambar()); this.jari.ambang = .01; this.jx = 0; this.paku = new Nilai(0, () => this.gambar()); this.paku.ambang = .003; this.lalu = Math.round(o.mulai); this.r = [];
    for (let i = 0; i < 74; i++) { const a = Math.sin(i * 127.1 + 3) * 43758.5453, b = Math.sin(i * 311.7 + 9) * 24634.6345, d = Math.sin(i * 74.7 + 5) * 12578.146; this.r.push([(a - Math.floor(a)) * 1.9 - .95, b - Math.floor(b), d - Math.floor(d)]); }
    this.n = new Nilai(o.mulai, (x, v) => { const b = Math.round(x); if (b !== this.lalu) { const arah = Math.sign(b - this.lalu); this.lalu = b; getar(5); Bunyi.tik(); this.paku.ke(0, 'riang', -arah * 6.5); this.o.lewat && this.o.lewat(b, arah); } this.o.putar && this.o.putar(x, v); this.gambar(); }); this.n.ambang = .0015; this.pilihan = this.tuju(o.mulai);
    this.pasang(); this.tombol(); this.ro = new ResizeObserver(() => this.ukur()); this.ro.observe(kv); this.ukur(); Bln.muat().then(() => this.gambar()); document.fonts && document.fonts.ready.then(() => this.gambar());
  }
  buang() { this.ro.disconnect(); this.batal?.(); for (const n of [this.n, this.jari, this.paku]) { n.tiap = null; Detak.buang(n.tik); } }
  ubah(o) { Object.assign(this.o, o); this.gambar(); }
  tuju(x) { return this.o.tujuan ? this.o.tujuan(x) : jepit(Math.round(x), this.o.dari, this.o.sampai); }
  ukur() { const w = this.kv.clientWidth, h = this.kv.clientHeight, d = Math.min(2.5, devicePixelRatio || 1); if (!w) return; this.W = w; this.Hh = h; this.d = d; this.kv.width = Math.round(w * d); this.kv.height = Math.round(h * d); this.R = this.o.R ? this.o.R(w, h) : w * 1.02; this.tebal = this.o.tebal || 60; this.y1 = this.o.y1 || h - 122; this.aman = this.o.yBulan ? amanAtas() : 0; this.cx = w / 2; this.cy = this.y1 + this.R; this.gambar(); }
  ke(i, pegas = 'dial', v) { const t = this.tuju(i), arah = Math.sign(t - this.pilihan); const ganti = t !== this.pilihan; this.pilihan = t; const p = this.n.ke(t, pegas, v); if (ganti) this.o.pilih && this.o.pilih(t, arah); return p; }
  pasang() {
    const el = this.o.tempat || this.kv; let n0 = 0; const per = () => this.R * this.rad;
    this.batal = seret(el, { sumbu: 'x', akar: this.kv, saring: e => !e.target.closest('button') && titik(e, this.kv).x > 34,
      mulai: s => { n0 = this.n.x; this.n.v = 0; Detak.buang(this.n.tik); this.jx = s.x; this.jari.ke(1, 'cepat'); el.classList.add('diputar'); this.o.pegang && this.o.pegang(); },
      gerak: g => { this.jx = g.x; let n = n0 - g.dx / per(); const { dari, sampai } = this.o; if (n < dari) n = dari - karet((dari - n) * 60, 50) / 60; if (n > sampai) n = sampai + karet((n - sampai) * 60, 50) / 60; this.n.x = n; this.n.tiap(n, -g.vx / per()); },
      lepas: g => { this.jari.ke(0, 'lembut'); el.classList.remove('diputar'); const v = -g.vx / per(); this.ke(jepit(this.n.x + jepit(-lempar(g.vx) / per(), -6, 6), this.o.dari, this.o.sampai), 'dial', v); },
      ketuk: p => { const dx = p.x - this.cx, dy = this.cy - p.y, jauh = Math.hypot(dx, dy); if (jauh > this.R + 34 || jauh < this.R - this.tebal - 6) return; const i = this.n.x + Math.atan2(dx, dy) / this.rad; this.ke(i); } });
  }
  tombol() { const k = this.kv; k.tabIndex = 0; k.setAttribute('role', 'slider'); k.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); if (this.o.busur) { const T = this.o.busur.map(b => b.id), i = jepit(T.indexOf(this.pilihan) + d, 0, T.length - 1); this.ke(T[i]); } else this.ke(this.pilihan + d); }); }
  warna(n) { return getComputedStyle(this.kv).getPropertyValue(n).trim(); }
  gambar() {
    if (!this.W) return; const c = this.kv.getContext('2d'), { W, Hh, R, cx, cy, y1, tebal: T, o, rad, aman } = this, n = this.n.x, yB = (o.yBulan || 122) + aman; /* di HP berponi semuanya turun setinggi bilah status, sama seperti tulisannya */ c.setTransform(this.d, 0, 0, this.d, 0, 0); c.clearRect(0, 0, W, Hh); const di = (a, r) => [cx + Math.sin(a) * r, cy - Math.cos(a) * r];
    /* bintang ikut berputar pelan mengelilingi kutub yang sama */
    c.fillStyle = '#fff'; if (!o.surya) for (const [a, b, u] of this.r) { let q = a - n * rad * .3; q = ((q + .95) % 1.9 + 1.9) % 1.9 - .95; const [x, y] = di(q, R + 16 + b * (y1 + 26)); if (y < -4 || x < -4 || x > W + 4) continue; c.globalAlpha = (.16 + u * .6) * (x < W * .6 && y > 66 + aman && y < 176 + aman ? .22 : 1); c.beginPath(); c.arc(x, y, .5 + u * 1.05, 0, TAU); c.fill(); } c.globalAlpha = 1;
    if (o.surya) { const u = jepit(((o.jamDari ? o.jamDari(n) : n) - 5.5) / 13, 0, 1), x = campur(W * .68, W * .93, u), y = yB + 74 - Math.sin(u * Math.PI) * 92, r = 25, tg = Math.sin(u * Math.PI), h = c.createRadialGradient(x, y, r * .7, x, y, r * 3.6); h.addColorStop(0, `rgba(255,${Math.round(campur(176, 226, tg))},${Math.round(campur(92, 160, tg))},.5)`); h.addColorStop(1, 'rgba(255,210,120,0)'); c.fillStyle = h; c.beginPath(); c.arc(x, y, r * 3.6, 0, TAU); c.fill(); c.fillStyle = `rgb(255,${Math.round(campur(190, 232, tg))},${Math.round(campur(104, 170, tg))})`; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
    if (o.bulan) gambarBulan(c, W - 82, yB, 41, o.bulan(n));
    /* tanah: isi layar mulai dari sini, melengkung mengikuti cincin */
    c.fillStyle = this.warna('--latar'); c.beginPath(); c.arc(cx, cy, R - T, 0, TAU); c.fill();
    /* cincin */
    c.beginPath(); c.arc(cx, cy, R - T / 2, 0, TAU); c.lineWidth = T; c.strokeStyle = 'rgba(255,255,255,.075)'; c.stroke(); c.lineWidth = 1; c.strokeStyle = 'rgba(255,255,255,.26)'; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.stroke();
    /* busur jam mengajar: melayang di orbit tepat di luar cincin */
    for (const s of o.busur || []) { const a0 = (s.a - n) * rad, a1 = (s.b - n) * rad, kini = this.pilihan === s.id; if (a1 < -.75 || a0 > .75) continue; c.lineCap = 'round'; c.beginPath(); c.arc(cx, cy, R + 15, a0 - Math.PI / 2 + .02, a1 - Math.PI / 2 - .02); c.lineWidth = kini ? 13 : 9; c.strokeStyle = s.w; c.globalAlpha = kini ? 1 : .55; c.stroke(); c.globalAlpha = 1; }
    /* garis skala: memanjang di bawah jari */
    const per = o.gigi || 6, w0 = Math.ceil((n - .62 / rad) * per), w1 = Math.floor((n + .62 / rad) * per);
    for (let i = w0; i <= w1; i++) { const p = i / per, a = (p - n) * rad, besar = i % per === 0, [x, y] = di(a, R), dj = (x - this.jx) / 40, g = this.jari.x * Math.exp(-dj * dj), l = (besar ? 11 : 5.5) + g * 11, q = 1 - Math.min(1, Math.abs(a) / .60), [x2, y2] = di(a, R - l); c.globalAlpha = q * (besar ? .85 : .42) + g * .3; c.strokeStyle = g > .3 ? '#ffd07a' : '#fff'; c.lineWidth = besar ? 1.6 : 1; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); } c.globalAlpha = 1;
    /* label */
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let i = Math.max(o.dari, Math.ceil(n - .6 / rad)); i <= Math.min(o.sampai, Math.floor(n + .6 / rad)); i++) { const a = (i - n) * rad, dekat = Math.max(0, 1 - Math.abs(i - n)), L = o.label(i), q = Math.pow(1 - Math.min(1, Math.abs(a) / .62), .8), [x, y] = di(a, R - T / 2 - 4); c.save(); c.translate(x, y); c.rotate(a); c.globalAlpha = q * campur(.62, 1, dekat); c.fillStyle = '#fff'; if (L.atas) { c.font = `600 ${campur(11.5, 12.5, dekat)}px Jakarta, sans-serif`; c.fillStyle = dekat > .5 ? '#ffc55a' : '#fff'; c.fillText(L.atas, 0, -11); c.fillStyle = '#fff'; } c.font = `700 ${campur(L.atas ? 17 : 15, L.atas ? 24 : 15, dekat)}px Gabarito, sans-serif`; c.fillText(L.bawah, 0, L.atas ? 9 : 2); c.restore(); } c.globalAlpha = 1;
    /* tanda tugas dan acara, membesar saat mendekati jarum */
    for (const t of o.tanda || []) { const a = (t.p - n) * rad; if (Math.abs(a) > .62) continue; const dekat = Math.max(0, 1 - Math.abs(t.p - n) * 1.2), [x, y] = di(a + (t.geser || 0), R + 14), u = campur(4, 6.2, dekat), q = 1 - Math.pow(Math.abs(a) / .62, 3); c.globalAlpha = q; if (dekat > 0) { c.globalAlpha = q * dekat * .3; c.fillStyle = t.w; c.beginPath(); c.arc(x, y, u + 6, 0, TAU); c.fill(); c.globalAlpha = q; } c.fillStyle = t.w; c.strokeStyle = t.w; c.lineWidth = 2; c.beginPath(); if (t.bentuk === 'belah') { c.moveTo(x, y - u * 1.25); c.lineTo(x + u * 1.1, y); c.lineTo(x, y + u * 1.25); c.lineTo(x - u * 1.1, y); c.closePath(); c.fill(); } else if (t.bentuk === 'kosong') { c.arc(x, y, u - 1, 0, TAU); c.stroke(); } else { c.arc(x, y, u, 0, TAU); c.fill(); } } c.globalAlpha = 1;
    /* jarum: belah ketupat dari logo, tersentak tiap melewati gigi */
    if (o.kini !== undefined) { const a = (o.kini - n) * rad, [x, y] = di(a, R + 5), [x2, y2] = di(a, R - T); if (Math.abs(a) < .6) { c.strokeStyle = '#ff8a6b'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); c.fillStyle = '#ff8a6b'; c.beginPath(); c.arc(x, y, 4, 0, TAU); c.fill(); } }
    c.save(); c.translate(cx, y1 - 31); c.rotate(this.paku.x); c.fillStyle = '#f5a524'; c.beginPath(); c.moveTo(0, 0); c.lineTo(7.2, 9.5); c.lineTo(0, 24); c.lineTo(-7.2, 9.5); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 24); c.lineTo(-7.2, 9.5); c.closePath(); c.fill(); c.restore();
  }
}

/* Cincin waktu: seret untuk mengatur menit, lalu berjalan mundur */
export class CincinWaktu {
  constructor(kv, o) { this.kv = kv; this.o = o; this.m = new Nilai(o.menit, () => this.gambar()); this.m.ambang = .01; this.lalu = Math.round(o.menit); this.pasang(); this.ro = new ResizeObserver(() => this.gambar()); this.ro.observe(kv); document.fonts.ready.then(() => this.gambar()); }
  buang() { this.ro.disconnect(); this.batal?.(); this.m.tiap = null; Detak.buang(this.m.tik); }
  sudut(p) { const u = this.kv.clientWidth / 2; let a = Math.atan2(p.x - u, u - p.y); return a < 0 ? a + TAU : a; }
  pasang() {
    let a0 = 0, m0 = 0; this.batal = seret(this.kv, { sumbu: 'xy', ambang: 2, akar: this.kv, mulai: s => { if (this.jalan) return false; a0 = this.sudut({ x: s.x0, y: s.y0 }); m0 = this.m.x; }, gerak: g => { const a = this.sudut(g); let d = a - a0; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; a0 = a; m0 = jepit(m0 + d / TAU * 60, 1, 60); const b = Math.round(m0); if (b !== this.lalu) { this.lalu = b; getar(4); Bunyi.tik(); this.o.ubah && this.o.ubah(b); } this.m.ke(b + (m0 - b) * .25, 'sentuh'); }, lepas: () => { this.m.ke(this.lalu, 'lenting'); } });
  }
  gambar() { const u = this.kv.clientWidth; if (!u) return; const d = Math.min(2.5, devicePixelRatio || 1); if (this.kv.width !== Math.round(u * d)) this.kv.width = this.kv.height = Math.round(u * d); const c = this.kv.getContext('2d'), R = u / 2 - 16, m = this.m.x, G = n => getComputedStyle(this.kv).getPropertyValue(n).trim(); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, u, u); c.translate(u / 2, u / 2);
    c.lineCap = 'round'; for (let i = 0; i < 60; i++) { const a = i / 60 * TAU, b = i % 5 === 0, on = i < m; c.strokeStyle = on ? G('--amber') : G('--alur'); c.lineWidth = b ? 3.4 : 2; c.beginPath(); c.moveTo(Math.sin(a) * R, -Math.cos(a) * R); c.lineTo(Math.sin(a) * (R - (b ? 17 : 11)), -Math.cos(a) * (R - (b ? 17 : 11))); c.stroke(); }
    const a = m / 60 * TAU; c.fillStyle = G('--amber'); c.beginPath(); c.arc(Math.sin(a) * (R - 8), -Math.cos(a) * (R - 8), 13, 0, TAU); c.fill(); c.fillStyle = '#3a2300'; c.beginPath(); c.arc(Math.sin(a) * (R - 8), -Math.cos(a) * (R - 8), 4, 0, TAU); c.fill(); }
}
