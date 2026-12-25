// Panggung peringkat: tiga Box naik podium membawa emblem foto dan piala, lalu merayakan bersama Bot.
// Semuanya digambar di satu kanvas dari potongan 3D (lihat panggung-peta.js), jadi ringan di HP murah dan tetap tajam.
import peta from './panggung-peta';
import { TAU, campur, jepit } from '../pegas';

export const LEBAR = 390, TINGGI = 330, ATAP = 84; // ukuran rancangan. ATAP = ruang di atas panggung supaya konfeti tidak terpotong
const G = 1500, RAD = Math.PI / 180, SE = Math.sin(9 * RAD), CE = Math.cos(9 * RAD), PU = 150, K_BALOK = 378 / 1140, BALOK_Y = TINGGI + 26 - 378 * 820 / 1500;
const halus = t => { const x = jepit(t, 0, 1); return x * x * (3 - 2 * x); }, putaran = a => ((a + 180) % 360 + 360) % 360 - 180;
const ATAS = peta.atas.map(([u, v]) => [6 + 378 * u, BALOK_Y + 378 * 820 / 1500 * v]);

class Pegas { constructor(x, K, C) { this.x = this.ke = x; this.v = 0; this.K = K; this.C = C; } maju(h) { this.v += (this.K * (this.ke - this.x) - this.C * this.v) * h; this.x += this.v * h; } set(x) { this.x = this.ke = x; this.v = 0; } }

// U = piksel per satuan 3D, sisi = tangan yang memegang emblem (1 kanan layar, -1 kiri), arah = hadap saat santai
const TOKOH = [{ k: 'o', U: 52, sisi: 1, arah: -8 }, { k: 't', U: 45, sisi: -1, arah: 13 }, { k: 'm', U: 45, sisi: 1, arah: -13 }];
// Letak tangan dari tengah bawah badan: [samping, tinggi, besar emblem] dan [samping, tinggi] piala
const POSE = { santai: [[.97, .46, 1], [.93, .32]], turun: [[.95, .26, 1], [.90, .16]], angkat: [[.88, 1.30, 1.1], [.96, 1.12]], tinggi: [[.62, 1.62, 1.22], [.98, 1.02]], pamer: [[.20, .04, 1.62], [.93, .26]], sulang: [[.97, .50, 1], [1.16, 1.34]], goyang: [[1.02, 1.0, 1.1], [.93, .32]] };
const WARNA = ['#f5a524', '#0f7c8b', '#e0563c', '#3fb0b8', '#ffd98a', '#2f7fc1'];
const JALUR = { alis: 'M.09 .045h.22M.69 .045h.22', senyum: 'M.37 .575q.13 .07 .26 0', arkus: 'M.12 .31q.08-.13 .16 0M.72 .31q.08-.13 .16 0', lebar: 'M.36 .50q.14 .17 .28 0', mulut: 'M.34 .47Q.5 .50 .66 .47Q.66 .74 .5 .74Q.34 .74 .34 .47Z', botArkus: 'M.25 .40q.07-.10 .14 0M.61 .40q.07-.10 .14 0', botSenyum: 'M.43 .53q.07 .07 .14 0' };
let P2 = null; const jalur = n => { if (!P2) P2 = Object.fromEntries(Object.entries(JALUR).map(([k, d]) => [k, new Path2D(d)])); return P2[n]; };
const kotakTumpul = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };

export class Panggung {
  /** gambar: { o, t, m, alat } (HTMLImageElement). bunyi: { ketuk, letup, naik, getar }. acak: sumber angka acak (untuk uji). */
  constructor(kanvas, gambar, { aku = -1, bunyi = {}, acak = Math.random } = {}) {
    Object.assign(this, { kanvas, c: kanvas.getContext('2d'), gbr: gambar, aku, bunyi, acak, t: 0, antre: [], konfeti: [], debu: [], kilat: [], sisa: 0, k: 1, dpr: 1, ramai: 0 });
    this.balok = [0, 1, 2].map(() => new Pegas(0, 190, 15));
    this.T = TOKOH.map((x, i) => ({ ...x, i, x0: ATAS[i][0], y0: ATAS[i][1], ada: true, x: 0, y: 0, vx: 0, vy: 0, udara: false, psi: new Pegas(x.arah, 120, 17), pusing: null, gepeng: new Pegas(1, 340, 15), miring: new Pegas(0, 200, 16), ex: new Pegas(.97, 230, 19), ez: new Pegas(.46, 210, 17), es: new Pegas(1, 230, 18), px: new Pegas(.93, 230, 19), pz: new Pegas(.32, 210, 17), balik: new Pegas(0, 95, 13), ayunE: { a: 0, v: 0 }, ayunP: { a: 0, v: 0 }, api: new Pegas(1, 170, 11), lx: new Pegas(0, 150, 20), ly: new Pegas(0, 150, 20), raut: i ? 'biasa' : 'senang', kaki: new Pegas(0, 260, 20), foto: null, fase: i * 1.7, lalu: null }));
    this.bot = { ada: true, x: new Pegas(330, 60, 13), y: new Pegas(84, 60, 12), r: new Pegas(0, 120, 12), kiri: new Pegas(0, 200, 15), kanan: new Pegas(0, 200, 15), corong: new Pegas(0, 260, 16), raut: 'senang' };
  }
  // ── waktu ──
  nanti(dt, f) { this.antre.push({ t: this.t + dt, f }); }
  maju(dt) { const n = Math.max(1, Math.ceil(dt / .0045)), h = dt / n; for (let i = 0; i < n; i++) this.langkah(h); }
  langkah(h) {
    this.t += h; for (;;) { let j = -1; this.antre.forEach((a, i) => { if (a.t <= this.t && (j < 0 || a.t < this.antre[j].t)) j = i; }); if (j < 0) break; const [a] = this.antre.splice(j, 1); a.f(); }
    this.balok.forEach(b => b.maju(h)); this.T.forEach(T => this.gerakTokoh(T, h));
    const b = this.bot; [b.x, b.y, b.r, b.kiri, b.kanan, b.corong].forEach(p => p.maju(h));
    const jatuh = (L, g, hambat) => { for (let i = L.length - 1; i >= 0; i--) { const p = L[i]; p.t += h; if (p.t > p.l) { L.splice(i, 1); continue; } p.vy += g * h; p.vx *= 1 - hambat * h; p.vy *= 1 - hambat * h; p.x += (p.vx + (p.kibas ? Math.sin(p.t * p.kibas + p.f) * 26 : 0)) * h; p.y += p.vy * h; p.r += p.vr * h; } };
    jatuh(this.konfeti, 560, 1.55); jatuh(this.debu, -20, 4.5); for (let i = this.kilat.length - 1; i >= 0; i--) if ((this.kilat[i].t += h) > this.kilat[i].l) this.kilat.splice(i, 1);
  }
  gerakTokoh(T, h) {
    if (T.udara) { T.vy -= G * h; T.y += T.vy * h; T.x += T.vx * h; if (T.y <= 0 && T.vy < 0) this.mendarat(T); }
    [T.psi, T.gepeng, T.miring, T.ex, T.ez, T.es, T.px, T.pz, T.balik, T.api, T.lx, T.ly, T.kaki].forEach(p => p.maju(h));
    if (T.pusing && (T.pusing.t += h) >= T.pusing.T) T.pusing = null;
    // Emblem dan piala ikut berayun saat tangannya disentak
    const E = this.letakTangan(T, 1), P = this.letakTangan(T, -1), L = T.lalu; if (L) for (const [z, q, kaku] of [['E', E, 150], ['P', P, 230]]) { const v = (q[0] - L[z][0]) / h, a = L.v ? jepit((v - L.v[z]) / h, -5000, 5000) : 0, s = T['ayun' + z]; s.v += (-kaku * s.a - 8.5 * s.v - a * .55) * h; s.a = jepit(s.a + s.v * h, -48, 48); q.v = v; }
    T.lalu = { E, P, v: { E: E.v || 0, P: P.v || 0 } };
  }
  mendarat(T) {
    const v = -T.vy; T.y = 0; T.vy = T.vx = 0; T.x = 0; T.udara = false; T.gepeng.ke = 1; T.gepeng.v = -jepit(v / 92, 1.6, 5.8); T.kaki.ke = 0; this.balok[T.i].v += v * .34; T.miring.ke = 0;
    for (let i = 0; i < Math.min(12, v / 45); i++) { const a = i % 2 ? 1 : -1; this.debu.push({ x: T.x0 + a * (10 + this.acak() * 22), y: T.y0 - 2, vx: a * (40 + this.acak() * 90), vy: -10 - this.acak() * 34, r: 0, vr: 0, t: 0, l: .42 + this.acak() * .25, u: 3 + this.acak() * 5 }); }
    const f = T.sampai; T.sampai = null; f?.();
  }
  // ── tindakan ──
  pose(T, n) { const [e, p] = POSE[n]; T.ex.ke = e[0]; T.ez.ke = e[1]; T.es.ke = e[2]; T.px.ke = p[0]; T.pz.ke = p[1]; T.pose = n; }
  lompat(T, { h = 40, pusing = 0, raut = 'sorak', pose = 'angkat', sampai } = {}) {
    if (T.udara || T.ancang) return false; T.ancang = true; T.gepeng.ke = .80; this.pose(T, 'turun');
    this.nanti(.13, () => { T.ancang = false; T.gepeng.ke = 1.05; T.gepeng.v = 3.4; T.udara = true; T.vy = Math.sqrt(2 * G * h); T.vx = 0; T.kaki.ke = 1; T.raut = raut; T.api.v += 5; this.pose(T, pose); T.sampai = sampai; if (pusing) T.pusing = { t: 0, T: 2 * T.vy / G * .98, n: pusing }; }); return true;
  }
  melayang(T, x, y, lama, pusing = 0, sampai) { T.ada = true; T.x = x; T.y = y; T.vx = -x / lama; T.vy = G * lama / 2 - y / lama; T.udara = true; T.kaki.ke = 1; T.kaki.x = 1; T.gepeng.set(1.05); T.sampai = sampai; if (pusing) T.pusing = { t: 0, T: lama, n: pusing }; }
  pamer(T) { // emblem dibawa ke depan, dibalik, baru diangkat
    this.pose(T, 'pamer'); T.balik.set(1); this.nanti(.16, () => { T.balik.ke = 0; this.bunyi.letup?.(); }); this.nanti(.42, () => { const [x, y] = this.pusatEmblem(T); this.bintang(x, y, 7, 40); }); this.nanti(.86, () => this.pose(T, 'tinggi'));
  }
  ledak(x, y, n = 60, arah = -100, lebar = 60, kuat = 1) {
    for (let i = 0; i < n && this.konfeti.length < 220; i++) { const a = (arah + (this.acak() - .5) * lebar) * RAD, v = (260 + this.acak() * 420) * kuat; this.konfeti.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: this.acak() * TAU, vr: (this.acak() - .5) * 9, t: 0, l: 2.3 + this.acak() * 1.5, w: WARNA[this.acak() * WARNA.length | 0], u: 3.2 + this.acak() * 3, b: this.acak() * 3 | 0, f: this.acak() * TAU, kibas: 3 + this.acak() * 4, depan: this.acak() > .45 }); }
  }
  bintang(x, y, n = 5, jauh = 26) { for (let i = 0; i < n; i++) { const a = TAU * i / n + this.acak(); this.kilat.push({ x: x + Math.cos(a) * jauh, y: y + Math.sin(a) * jauh, t: -i * .025, l: .5, u: 5 + this.acak() * 5 }); } }
  tembak(n = 70) { const b = this.bot; b.corong.ke = 1; b.kiri.ke = 1; b.raut = 'senang'; this.nanti(.24, () => { const [x, y] = this.ujungCorong(); this.ledak(x, y, n, -128, 58, 1.05); b.corong.v = 10; b.r.v = 190; b.x.v += 170; this.bunyi.letup?.(); }); this.nanti(1.5, () => { b.corong.ke = 0; b.kiri.ke = 0; }); }
  santai() { this.T.forEach(T => { this.pose(T, 'santai'); T.raut = T.i ? 'biasa' : 'senang'; T.psi.ke = T.arah; T.lx.ke = T.ly.ke = 0; T.api.ke = 1; T.miring.ke = 0; }); this.bot.kanan.ke = this.bot.kiri.ke = 0; this.ramai = 0; this.nanti(2.6 + this.acak() * 1.6, () => this.selingan()); }
  pesta(lama = 2.5) {
    const [a, b, c] = this.T; this.ramai = 1; this.T.forEach(T => { T.api.ke = 1.28; this.pose(T, 'angkat'); T.raut = 'sorak'; }); this.bot.kanan.ke = 1;
    this.lompat(a, { h: 46 }); this.nanti(.16, () => this.lompat(c, { h: 34 })); this.nanti(.32, () => this.lompat(b, { h: 34 }));
    this.nanti(.95, () => this.lompat(a, { h: 62, pusing: 1, pose: 'tinggi' })); this.nanti(1.12, () => this.lompat(b, { h: 40 })); this.nanti(1.3, () => this.lompat(c, { h: 40 }));
    if (this.aku > 0) this.nanti(1.95, () => { const T = this.T[this.aku]; this.lompat(T, { h: 56, pusing: T.sisi, pose: 'tinggi' }); this.ledak(T.x0, T.y0 - 90, 26, -90, 120, .7); }); this.nanti(this.aku > 0 ? lama + .5 : lama, () => this.santai());
  }
  // Datang dari luar layar satu per satu, juara satu paling akhir
  datang() {
    const [a, b, c] = this.T, t = this.bot; this.konfeti = []; this.lengkap('santai', 'biasa'); this.ramai = 1; this.T.forEach(T => { T.ada = false; T.balik.set(1); }); this.balok.forEach(x => x.set(210)); t.x.set(-60); t.y.set(120);
    [[2, .03], [1, .13], [0, .23]].forEach(([i, d]) => this.nanti(d, () => { this.balok[i].ke = 0; }));
    this.nanti(.52, () => { c.psi.set(-34); this.melayang(c, 170, 10, .52, 0, () => { c.psi.ke = c.arah; this.bunyi.ketuk?.(); }); }); this.nanti(.74, () => { b.psi.set(34); this.melayang(b, -170, 10, .52, 0, () => { b.psi.ke = b.arah; this.bunyi.ketuk?.(); }); });
    this.nanti(1.0, () => { t.x.ke = 330; t.y.ke = 84; t.r.v = 120; });
    this.nanti(1.42, () => { [b, c].forEach(T => { T.raut = 'kagum'; T.psi.ke = T.i === 1 ? 30 : -30; T.ly.ke = -.07; T.lx.ke = T.i === 1 ? .03 : -.03; }); });
    this.nanti(1.5, () => { a.psi.set(a.arah); a.ada = true; a.x = 0; a.y = 330; a.vx = 0; a.vy = 0; a.udara = true; a.kaki.set(1); a.raut = 'sorak'; a.pusing = { t: 0, T: .66, n: 1 }; a.sampai = () => { this.bunyi.ketuk?.(); this.bunyi.getar?.([12, 40, 8]); [b, c].forEach(T => { T.gepeng.ke = 1; T.udara = true; T.vy = 210; T.kaki.ke = .6; T.sampai = () => { T.raut = 'senang'; T.ly.ke = T.lx.ke = 0; T.psi.ke = T.arah; }; }); this.balok[1].v += 90; this.balok[2].v += 90; a.raut = 'senang'; }; });
    this.nanti(2.52, () => this.pamer(c)); this.nanti(2.82, () => this.pamer(b)); this.nanti(3.14, () => this.pamer(a)); this.nanti(3.86, () => { this.tembak(95); this.bunyi.naik?.(); }); this.nanti(4.12, () => this.pesta(2.9));
  }
  lengkap(pose, raut) {
    const [e, p] = POSE[pose], b = this.bot; this.antre = []; this.debu = []; this.kilat = []; this.balok.forEach(x => x.set(0)); [[b.x, 330], [b.y, 84], [b.r, 0], [b.kanan, 0], [b.kiri, 0], [b.corong, 0]].forEach(([q, x]) => q.set(x));
    this.T.forEach(T => { Object.assign(T, { ada: true, udara: false, ancang: false, x: 0, y: 0, vx: 0, vy: 0, pusing: null, sampai: null, lalu: null, raut: raut || (T.i ? 'biasa' : 'senang') }); [[T.balik, 0], [T.gepeng, 1], [T.miring, 0], [T.kaki, 0], [T.psi, T.arah], [T.api, 1], [T.lx, 0], [T.ly, 0], [T.ex, e[0]], [T.ez, e[1]], [T.es, e[2]], [T.px, p[0]], [T.pz, p[1]]].forEach(([q, x]) => q.set(x)); T.ayunE.a = T.ayunE.v = T.ayunP.a = T.ayunP.v = 0; });
  }
  sapa() { this.lengkap('santai'); this.ramai = 1; this.nanti(.18, () => this.tembak(60)); this.nanti(.3, () => this.pesta(2.3)); }
  diamkan() { this.konfeti = []; this.lengkap('angkat', 'senang'); this.bot.kanan.set(1); this.bot.kiri.set(1); this.gambar(); } // pose akhir tanpa gerak, untuk yang memilih "Kurangi gerak"
  selingan() { // sesekali saja, supaya panggungnya tetap hidup tanpa mengganggu yang sedang membaca
    const [a, b, c] = this.T, pilih = this.acak() * 5 | 0; this.ramai = 1;
    if (pilih === 0) { // bersulang
      b.psi.ke = 32; a.psi.ke = -26; b.raut = a.raut = 'senang'; this.pose(b, 'sulang'); this.pose(a, 'sulang'); a.px.ke = 1.24; a.pz.ke = .78; b.px.ke = .82; b.pz.ke = 1.44; b.miring.ke = 4; a.miring.ke = -3;
      this.nanti(.46, () => { b.px.v += 5; a.px.v += 4; const p = this.letakTangan(b, -1), q = this.letakTangan(a, -1); this.bintang((p[0] + q[0]) / 2, (p[1] + q[1]) / 2 - 16, 6, 15); }); this.nanti(1.5, () => this.santai());
    } else if (pilih === 1) { this.pose(c, 'goyang'); c.raut = 'sorak'; [0, 1, 2, 3].forEach(i => this.nanti(.18 + i * .26, () => { c.ex.ke = i % 2 ? .82 : 1.16; c.miring.ke = i % 2 ? -5 : 5; })); this.nanti(1.35, () => this.lompat(c, { h: 34 })); this.nanti(2.2, () => this.santai()); }
    else if (pilih === 2) { this.lompat(a, { h: 56, pusing: 1, pose: 'tinggi' }); this.nanti(.55, () => { b.raut = c.raut = 'senang'; b.psi.ke = 24; c.psi.ke = -24; }); this.nanti(1.7, () => this.santai()); }
    else if (pilih === 3) { [c, a, b].forEach((T, i) => this.nanti(i * .17, () => this.lompat(T, { h: 30, raut: 'senang' }))); this.nanti(1.8, () => this.santai()); }
    else { this.bot.kanan.ke = 1; [0, 1, 2, 3].forEach(i => this.nanti(.2 + i * .2, () => { this.bot.kanan.ke = i % 2 ? 1 : .72; })); this.T.forEach(T => { T.lx.ke = T.i === 2 ? .02 : .05; T.ly.ke = -.05; T.raut = T.i ? 'biasa' : 'senang'; }); this.nanti(1.6, () => this.santai()); }
  }
  ketuk(i) { const T = this.T[i]; if (T.udara || T.ancang || !T.ada) return false; this.ramai = 1; T.api.v += 6; const t = this.lompat(T, { h: 60, pusing: T.sisi, pose: 'tinggi', sampai: () => { this.ledak(T.x0, T.y0 - 110, 24, -90, 130, .62); this.bunyi.ketuk?.(); this.bunyi.getar?.(14); this.nanti(.7, () => { if (!T.udara && !T.ancang) { this.pose(T, 'santai'); T.raut = T.i ? 'biasa' : 'senang'; } }); } }); if (t) { this.bunyi.letup?.(); this.bunyi.getar?.(8); } return t; }
  // ── hitungan letak ──
  hadap(T) { return T.psi.x + (T.pusing ? 360 * T.pusing.n * halus(T.pusing.t / T.pusing.T) : 0); }
  titik(T, x, y, z, psi = this.hadap(T) * RAD) { const cs = Math.cos(psi), sn = Math.sin(psi), X = x * cs - y * sn, Y = x * sn + y * cs; return [X * T.U, -(Y * SE + z * CE) * T.U, Y]; }
  // Ke titik layar: letak kaki, miring, dan gepeng ikut dihitung
  luar(T, [x, y]) { const s = T.gepeng.x, r = (T.miring.x + T.x * .02) * RAD, X = x * (2 - s), Y = y * s; return [T.x0 + T.x + X * Math.cos(r) - Y * Math.sin(r), T.y0 + this.balok[T.i].x - T.y + X * Math.sin(r) + Y * Math.cos(r)]; }
  tanganLokal(T, z) { const e = z > 0, x = (e ? T.ex.x : -T.px.x) * T.sisi, d = Math.sin(this.t * 2.3 + T.fase + (e ? 0 : 1)) * .018; return this.titik(T, x, -.04 - (e ? jepit((.9 - T.ex.x) * .9, 0, .6) : 0), .42 + (e ? T.ez.x : T.pz.x) + d); }
  letakTangan(T, z) { return this.luar(T, this.tanganLokal(T, z)); }
  pusatEmblem(T) { const [x, y] = this.letakTangan(T, 1); return [x + T.sisi * .1 * T.U, y - .52 * T.U * T.es.x]; }
  ujungCorong() { const b = this.bot, U = 30, r = (b.r.x - 38) * RAD, x = b.x.x - .80 * U, y = b.y.x - campur(.76, 1.62, b.kiri.x) * U; return [x + Math.sin(r) * .7 * U, y - Math.cos(r) * .7 * U]; }
  // ── gambar ──
  ukur(w, h, dpr) { this.k = h / TINGGI; this.w = w; this.dpr = dpr; const W = Math.round(w * dpr), H = Math.round((h + ATAP * this.k) * dpr); if (this.kanvas.width !== W || this.kanvas.height !== H) { this.kanvas.width = W; this.kanvas.height = H; } }
  setFoto(i, foto, ini, warna) { // foto dipotong bulat dengan aturan yang sama seperti lingkaran foto di daftar
    const T = this.T[i], S = 192, k = document.createElement('canvas'); k.width = k.height = S; const g = k.getContext('2d'); g.fillStyle = warna; g.fillRect(0, 0, S, S); g.fillStyle = '#fff'; g.font = `700 ${ini.length > 1 ? 82 : 100}px Gabarito,"Plus Jakarta Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ini, S / 2, S / 2 + 5); T.foto = k; if (!foto) return Promise.resolve();
    return new Promise(ok => { const m = new Image(); m.onload = () => { const s = Math.max(S / m.width, S / m.height), w = m.width * s, h = m.height * s; g.drawImage(m, (S - w) / 2, (S - h) * .25, w, h); ok(); }; m.onerror = ok; m.src = foto; });
  }
  potong(lembar, P, i, x, y, s, lebar = 1) { const [w, h] = P.u; this.c.drawImage(this.gbr[lembar], P.p[i * 2], P.p[i * 2 + 1], w, h, x - P.t[0] * s * lebar, y - P.t[1] * s, w * s * lebar, h * s); }
  alat(n, x, y, s, sx = 1) { const A = peta.alat[n], [a, b, w, h] = A.k; this.c.drawImage(this.gbr.alat, a, b, w, h, x - A.t[0] * s * sx, y - A.t[1] * s, w * s * sx, h * s); }
  gambar() {
    const c = this.c, k = this.k * this.dpr; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.kanvas.width, this.kanvas.height); c.setTransform(k, 0, 0, k, (this.w * this.dpr - LEBAR * k) / 2, ATAP * k); c.imageSmoothingQuality = 'high';
    if (this.bot.ada) this.gambarBot(); this.gambarKonfeti(false);
    [1, 2, 0].forEach(i => { const [a, b, w, h] = peta.alat['balok_' + (i + 1)].k, z = peta.alat['balok_' + (i + 1)].kotak, y = BALOK_Y + z[1] * K_BALOK + this.balok[i].x; if (y < TINGGI + 40) c.drawImage(this.gbr.alat, a, b, w, h, 6 + z[0] * K_BALOK, y, w * K_BALOK, h * K_BALOK); });
    this.debu.forEach(p => { c.globalAlpha = .5 * (1 - p.t / p.l); c.fillStyle = '#b9c9cc'; c.beginPath(); c.arc(p.x, p.y, p.u * (.6 + p.t * 1.6), 0, TAU); c.fill(); }); c.globalAlpha = 1;
    [1, 2, 0].forEach(i => { if (this.T[i].ada) this.gambarTokoh(this.T[i]); });
    this.gambarKonfeti(true);
    this.kilat.forEach(p => { if (p.t < 0) return; const u = p.t / p.l, s = p.u * Math.sin(Math.PI * u); c.fillStyle = '#ffe9b0'; c.strokeStyle = '#f0a11c'; c.lineWidth = .8; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + u, r = i % 2 ? s * .32 : s; c.lineTo(p.x + Math.sin(a) * r, p.y - Math.cos(a) * r); } c.closePath(); c.fill(); c.stroke(); });
  }
  gambarKonfeti(depan) { const c = this.c; for (const p of this.konfeti) { if (p.depan !== depan) continue; const y = Math.cos(p.t * 7 + p.f); c.save(); c.globalAlpha = jepit((p.l - p.t) * 2.4, 0, 1) * jepit((p.y + ATAP) / 20, 0, 1); c.translate(p.x, p.y); c.rotate(p.r); c.scale(1, y); c.fillStyle = p.w; if (p.b === 1) { c.beginPath(); c.arc(0, 0, p.u * .8, 0, TAU); c.fill(); } else c.fillRect(-p.u * .7, -p.u, p.u * 1.4, p.u * (p.b ? 2 : 2.7)); if (y < 0) { c.fillStyle = '#04171c'; c.globalAlpha *= .16; c.fillRect(-p.u * .7, -p.u, p.u * 1.4, p.u * 2); } c.restore(); } }
  gambarTokoh(T) {
    const c = this.c, M = peta[T.k], psi = this.hadap(T), a = putaran(psi), s = T.U / PU, S = M.sudut, lantai = T.y0 + this.balok[T.i].x, tinggi = Math.max(0, T.y); let i = 0, d = 999; S.forEach((x, n) => { const q = Math.abs(putaran(x - a)); if (q < d) { d = q; i = n; } });
    if (Math.abs(T.x) < 60) { const u = jepit(1 - tinggi / 150, .25, 1), g = c.createRadialGradient(0, 0, 2, 0, 0, 40); g.addColorStop(0, `rgba(4,23,28,${.34 * u})`); g.addColorStop(.55, `rgba(4,23,28,${.17 * u})`); g.addColorStop(1, 'rgba(4,23,28,0)'); c.save(); c.translate(T.x0 + T.x, lantai - 1); c.scale(1.12 * (1.25 - u * .25) * T.U / 52, .24); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 40, 0, TAU); c.fill(); c.restore(); }
    const r = psi * RAD, E = this.tanganLokal(T, 1), P = this.tanganLokal(T, -1), belakang = q => q[2] > .5, gE = () => this.gambarEmblem(T, this.luar(T, E), a, i), gP = () => this.gambarPiala(T, this.luar(T, P), i); if (belakang(E)) gE(); if (belakang(P)) gP();
    c.save(); c.translate(T.x0 + T.x, lantai - T.y); c.rotate((T.miring.x + T.x * .02) * RAD); const g = T.gepeng.x * (1 + Math.sin(this.t * 2.3 + T.fase) * .008); c.scale(2 - g, g);
    const kaki = [-1, 1].map(q => [q, this.titik(T, q * .36, 0, .44, r)]).sort((x, y) => y[1][2] - x[1][2]); kaki.forEach(([q, [x, y]]) => { c.save(); c.translate(x, y); c.rotate(-q * T.kaki.x * 24 * RAD * Math.cos(r)); this.potong(T.k, M.kaki, i, 0, 0, s); c.restore(); });
    const w = q => 1.5 * Math.abs(Math.cos(q * RAD)) + Math.abs(Math.sin(q * RAD)); let [x, y] = this.titik(T, 0, 0, .42, r); this.potong(T.k, M.badan, i, x, y, s, w(a) / w(S[i])); this.gambarMuka(T, r);
    [x, y] = this.titik(T, 0, 0, 1.55, r); const n = this.t * 9 + T.fase * 3, api = T.api.x; c.save(); c.translate(x, y); c.rotate(jepit(-T.ayunE.v * .012 - T.vx * .05, -14, 14) * RAD + Math.sin(n * .7) * .02); c.scale(1 + Math.sin(n) * .025, (1 + Math.sin(n * 1.3) * .045) * api * jepit(1 - T.vy / 2600, .8, 1.25)); this.potong(T.k, M.api, i, 0, 0, s); c.restore();
    c.restore(); if (!belakang(P)) gP(); if (!belakang(E)) gE();
  }
  gambarEmblem(T, [x, y], a, i) {
    const c = this.c, U = T.U, z = T.es.x * U, putar = Math.abs(a) > 62 ? Math.cos(a * RAD) : 1, w = Math.cos(T.balik.x * Math.PI) * putar, tebal = Math.max(.05, Math.abs(w)); c.save(); c.translate(x, y); c.rotate((T.ayunE.a + T.sisi * campur(5, 0, jepit(T.es.x - 1, 0, .6) / .6)) * RAD); c.translate(T.sisi * .1 * U, -.52 * z);
    c.scale(tebal * Math.sign(w || 1), 1); if (w >= 0) { if (T.foto) { c.save(); c.beginPath(); c.arc(0, 0, .48 * z, 0, TAU); c.clip(); c.drawImage(T.foto, -.48 * z, -.48 * z, .96 * z, .96 * z); const g = c.createRadialGradient(0, .03 * z, .36 * z, 0, .02 * z, .5 * z); g.addColorStop(0, 'rgba(4,23,28,0)'); g.addColorStop(1, 'rgba(4,23,28,.42)'); c.fillStyle = g; c.fillRect(-z, -z, 2 * z, 2 * z); c.restore(); } this.alat('emblem_' + (T.i + 1), 0, 0, z / PU); } else { c.scale(-1, 1); this.alat('balik_' + (T.i + 1), 0, 0, z / PU); }
    c.restore(); this.potong(T.k, peta[T.k].tangan, i, x, y, U / PU * campur(1, 1.12, jepit(T.es.x - 1, 0, .6) / .6));
  }
  gambarPiala(T, [x, y], i) { const c = this.c, s = T.U / PU; c.save(); c.translate(x, y); c.rotate((T.ayunP.a * .8 - T.sisi * 7) * RAD); this.alat('piala_' + (T.i + 1), 0, -.24 * T.U, s * 1.06); c.restore(); this.potong(T.k, peta[T.k].tangan, i, x, y, s); }
  gambarMuka(T, r) {
    const cs = Math.cos(r); if (cs < .16) return; const c = this.c, U = T.U, sn = Math.sin(r), o = jepit((cs - .16) / .22, 0, 1), y0 = -.502 * cs, X = .502 * sn, u0 = [X - .5 * cs, y0 - .5 * sn]; // sudut kiri atas muka
    c.save(); c.globalAlpha *= o; c.transform(cs * U, -sn * SE * U, 0, CE * U, u0[0] * U, -(u0[1] * SE + 1.42 * CE) * U);
    c.fillStyle = 'rgba(255,107,90,.42)'; for (const x of [.045, .955]) { c.beginPath(); c.arc(x, .52, .07, 0, TAU); c.fill(); }
    c.fillStyle = c.strokeStyle = '#1a0e05'; c.lineCap = 'round'; const tahan = (this.t + T.fase * 1.3) % 3.7, kedip = tahan > 3.56 ? .14 : 1, R = T.raut, garis = (n, w) => { c.lineWidth = w; c.stroke(jalur(n)); };
    if (R === 'senang' || R === 'sorak') { garis('arkus', .052); if (R === 'senang') garis('lebar', .05); else { c.fillStyle = '#3a1206'; c.fill(jalur('mulut')); c.save(); c.clip(jalur('mulut')); c.fillStyle = '#ff8a7a'; c.beginPath(); c.ellipse(.5, .735, .11, .075, 0, 0, TAU); c.fill(); c.restore(); } }
    else { const besar = R === 'kagum' ? 1.12 : 1; for (const x of [.14, .735]) { const w = .125 * besar, h = .235 * besar * kedip; kotakTumpul(c, x + T.lx.x + .0625 - w / 2, .2675 + T.ly.x - h / 2, w, h, Math.min(.045, h / 2)); c.fill(); } c.save(); c.translate(0, T.ly.x * .5 - (R === 'kagum' ? .035 : 0)); garis('alis', .046); c.restore(); if (R === 'kagum') { c.beginPath(); c.ellipse(.5 + T.lx.x, .585, .06, .075, 0, 0, TAU); c.fill(); } else { c.save(); c.translate(T.lx.x, 0); garis('senyum', .05); c.restore(); } }
    c.restore();
  }
  gambarBot() {
    const c = this.c, b = this.bot, A = peta.alat.bot, U = 30, s = U / A.pu, bob = Math.sin(this.t * 1.7) * 3; c.save(); c.translate(b.x.x, b.y.x + bob); c.rotate((b.r.x + b.x.v * .03 + Math.sin(this.t * 1.1) * 1.5) * RAD);
    const lengan = (z, naik) => { const x = z * campur(.62, .86, naik) * U, y = -campur(.76, 1.66, naik) * U; this.alat('bot_tangan', x, y, U / PU); return [x, y]; };
    lengan(1, b.kanan.x); this.alat('bot', 0, 0, s); const [p, q, z] = A.layar.map(([u, v]) => [(u * A.asli[0] - A.asal[0]) * s, (v * A.asli[1] - A.asal[1]) * s]), v = 1 / .75;
    c.save(); c.transform(q[0] - p[0], q[1] - p[1], (z[0] - p[0]) * v, (z[1] - p[1]) * v, p[0], p[1]); c.strokeStyle = c.fillStyle = '#7ff0e6'; c.lineCap = 'round'; c.lineWidth = .04; c.stroke(jalur('botArkus')); c.lineWidth = .03; c.stroke(jalur('botSenyum')); c.restore();
    if (b.corong.x > .03) { const x = -campur(.62, .86, b.kiri.x) * U, y = -campur(.76, 1.66, b.kiri.x) * U; c.save(); c.translate(x, y); c.rotate(-38 * RAD); c.scale(jepit(b.corong.x, 0, 1.3), jepit(b.corong.x, 0, 1.3)); this.alat('corong', 0, 5, U * 1.25 / PU); c.restore(); } lengan(-1, b.kiri.x); c.restore();
  }
}
export const siapkanGambar = (aset, nama = ['o', 't', 'm', 'alat']) => Promise.all(nama.map(n => new Promise((ok, gagal) => { const m = new Image(); m.onload = () => ok([n, m]); m.onerror = () => gagal(new Error('gambar panggung ' + n)); m.src = aset('pg_' + n); }))).then(L => Object.fromEntries(L));
