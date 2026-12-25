// Mesin gerak Astrolab: pegas, gestur, bunyi, getar. Tanpa pustaka luar.
// Semua gerak lahir dari delapan pegas di bawah, jadi rasanya sama di semua layar.
export const TAU = Math.PI * 2, jepit = (x, a, b) => Math.min(b, Math.max(a, x)), campur = (a, b, t) => a + (b - a) * t;
export const $ = (s, a = document) => a.querySelector(s), $$ = (s, a = document) => [...a.querySelectorAll(s)];
export const jeda = ms => new Promise(r => setTimeout(r, ms));

/* [kaku, redam]. Massa selalu 1. Makin kaku makin cepat, makin kecil redam makin memantul. */
export const PEGAS = {
  sentuh: [900, 46],   // tekan dan lepas
  cepat: [560, 45],    // pindah tab, geser pil
  lembut: [320, 33],   // daftar, lembar
  layar: [250, 29],    // pindah layar
  lenting: [430, 21],  // lepas tombol, muncul
  riang: [300, 14],    // hadiah
  berat: [150, 24],    // benda besar
  dial: [190, 23]      // cincin hari
};
const tenangSistem = matchMedia('(prefers-reduced-motion: reduce)');
export const Setelan = { tenang: false, bunyi: false, malam: false, huruf: 0 };
export const tenang = () => Setelan.tenang || tenangSistem.matches;

/* Satu putaran rAF untuk semua benda yang bergerak */
export const Detak = {
  isi: new Set(), jalan: false, t: 0, lalu: 0,
  tambah(f) { this.isi.add(f); if (!this.jalan) { this.jalan = true; this.t = performance.now(); this.lalu = 0; requestAnimationFrame(Detak.putar); } },
  buang(f) { this.isi.delete(f); },
  putar(kini) {
    // Satu gambar yang tersendat tidak membuat benda meloncat. Kalau HP-nya memang lambat terus, geraknya tetap selesai tepat waktu.
    const asli = Math.max(.001, (kini - Detak.t) / 1000), dt = Math.min(asli, .1, Math.max(.034, Detak.lalu * 1.25)); Detak.t = kini; Detak.lalu = asli;
    for (const f of [...Detak.isi]) { let r; try { r = f(dt, kini); } catch (e) { console.error(e); r = false; } if (r === false) Detak.isi.delete(f); }
    if (Detak.isi.size) requestAnimationFrame(Detak.putar); else Detak.jalan = false;
  }
};

/* Nilai tunggal berpegas: untuk angka, sudut, dan bentuk yang digambar sendiri */
export class Nilai {
  constructor(x = 0, tiap) { this.x = x; this.v = 0; this.ke_ = x; this.tiap = tiap; this.selesai = []; this.tik = this.tik.bind(this); this.p = PEGAS.lembut; this.ambang = .001; }
  set(x) { this.x = this.ke_ = x; this.v = 0; Detak.buang(this.tik); this.tiap && this.tiap(x, 0); this.beres(); return this; }
  beres() { const s = this.selesai; this.selesai = []; s.forEach(f => f()); }
  ke(x, pegas = 'lembut', v) {
    this.ke_ = x; this.p = PEGAS[pegas]; if (v !== undefined) this.v = v; if (tenang()) { this.set(x); return Promise.resolve(); }
    Detak.tambah(this.tik); return new Promise(r => this.selesai.push(r));
  }
  tik(dt) {
    const [K, C] = this.p, n = Math.ceil(dt / .004), h = dt / n;
    for (let i = 0; i < n; i++) { this.v += (K * (this.ke_ - this.x) - C * this.v) * h; this.x += this.v * h; }
    const diam = Math.abs(this.ke_ - this.x) < this.ambang && Math.abs(this.v) < this.ambang * 40;
    if (diam) { this.x = this.ke_; this.v = 0; } this.tiap && this.tiap(this.x, this.v); if (diam) { this.beres(); return false; }
  }
}

/* Benda: elemen yang posisinya dipegang pegas, jadi gerakannya bisa dipotong di tengah jalan */
const SIMPAN = new WeakMap(), AMBANG = { x: .15, y: .15, s: .0008, sx: .0008, sy: .0008, r: .04, rx: .05, ry: .05, o: .004 };
export class Benda {
  constructor(el) { this.el = el; this.p = { x: 0, y: 0, s: 1, sx: 1, sy: 1, r: 0, rx: 0, ry: 0, o: 1 }; this.g = {}; this.janji = []; this.pakaiO = false; this.tik = this.tik.bind(this); }
  tulis() {
    const p = this.p, st = this.el.style;
    st.transform = `translate3d(${p.x.toFixed(2)}px,${p.y.toFixed(2)}px,0)` + (p.rx || p.ry ? ` perspective(900px) rotateX(${p.rx.toFixed(2)}deg) rotateY(${p.ry.toFixed(2)}deg)` : '') + (p.r ? ` rotate(${p.r.toFixed(2)}deg)` : '') + (p.s !== 1 || p.sx !== 1 || p.sy !== 1 ? ` scale(${(p.s * p.sx).toFixed(4)},${(p.s * p.sy).toFixed(4)})` : '');
    if (this.pakaiO) st.opacity = jepit(p.o, 0, 1).toFixed(3);
  }
  set(o) { for (const k in o) { this.p[k] = o[k]; delete this.g[k]; if (k === 'o') this.pakaiO = true; } this.tulis(); return this; }
  ke(o, pegas = 'lembut', v = {}) {
    const [K, C] = PEGAS[pegas];
    for (const k in o) { if (k === 'o') this.pakaiO = true; if (tenang() && k !== 'o') { this.p[k] = o[k]; delete this.g[k]; continue; } this.g[k] = { ke: o[k], v: v[k] !== undefined ? v[k] : (this.g[k] ? this.g[k].v : 0), K, C }; }
    this.tulis(); return new Promise(r => { this.janji.push(r); Detak.tambah(this.tik); });
  }
  tik(dt) {
    let hidup = false; const n = Math.ceil(dt / .004), h = dt / n;
    for (const k in this.g) {
      const g = this.g[k]; let x = this.p[k];
      for (let i = 0; i < n; i++) { g.v += (g.K * (g.ke - x) - g.C * g.v) * h; x += g.v * h; }
      if (Math.abs(g.ke - x) < AMBANG[k] && Math.abs(g.v) < AMBANG[k] * 40) { x = g.ke; delete this.g[k]; } else hidup = true; this.p[k] = x;
    }
    this.tulis(); if (!hidup) { const j = this.janji; this.janji = []; j.forEach(f => f()); return false; }
  }
  lupa() { this.g = {}; Detak.buang(this.tik); this.p = { x: 0, y: 0, s: 1, sx: 1, sy: 1, r: 0, rx: 0, ry: 0, o: 1 }; this.el.style.transform = ''; if (this.pakaiO) this.el.style.opacity = ''; return this; }
}
// Elemen yang sudah hilang dari layar diganti elemen kosong, supaya gerak tidak pernah menggagalkan penyimpanan.
const HAMPA = document.createElement('i');
export const B = e => { const el = e || HAMPA; let b = SIMPAN.get(el); if (!b) SIMPAN.set(el, b = new Benda(el)); return b; };
/* Muncul berurutan: tiap elemen telat sedikit dari sebelumnya */
export const muncul = (els, { dari = { y: 18, o: 0 }, pegas = 'lembut', selang = 28, tunda = 0 } = {}) => Promise.all([...els].map(async (el, i) => { const b = B(el).set(dari), ke = {}; for (const k in dari) ke[k] = k === 's' || k === 'o' || k === 'sx' || k === 'sy' ? 1 : 0; await jeda(tunda + Math.min(i, 12) * selang); await b.ke(ke, pegas); }));

/* Kurva pegas untuk transisi CSS: dihitung sekali lalu dipakai lewat variabel */
function kurvaPegas([K, C]) {
  const N = [0]; let x = 0, v = 0, t = 0, akhir = 0; while (t < 1.6) { for (let i = 0; i < 4; i++) { v += (K * (1 - x) - C * v) * .0025; x += v * .0025; } t += .01; N.push(x); if (Math.abs(1 - x) > .004) akhir = N.length; }
  const s = N.slice(0, akhir + 1); s[s.length - 1] = 1; const m = 42, titik = Array.from({ length: m + 1 }, (_, i) => { const q = i / m * (s.length - 1), a = Math.floor(q), b = Math.min(s.length - 1, a + 1); return (s[a] + (s[b] - s[a]) * (q - a)).toFixed(4); }); return { kurva: `linear(${titik.join(',')})`, ms: Math.round((s.length - 1) * 10), titik: titik.map(Number) };
}
export const KURVA = {}; for (const n in PEGAS) KURVA[n] = kurvaPegas(PEGAS[n]);
if (window.CSS && CSS.supports('transition-timing-function', 'linear(0,1)')) for (const n in KURVA) { document.documentElement.style.setProperty('--k-' + n, KURVA[n].kurva); document.documentElement.style.setProperty('--w-' + n, KURVA[n].ms + 'ms'); }

/* Titik jari di dalam satu perangkat, sudah dikoreksi skala bingkainya */
export const titik = (e, el) => { const r = el.getBoundingClientRect(), k = r.width / (el.offsetWidth || r.width) || 1; return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k, k }; };
export const kotakDi = (el, akar) => { const a = el.getBoundingClientRect(), r = akar.getBoundingClientRect(), k = r.width / akar.offsetWidth || 1; return { x: (a.left - r.left) / k, y: (a.top - r.top) / k, w: a.width / k, h: a.height / k }; };

/* Gestur seret. sumbu 'x' | 'y' | 'xy'. mulai() boleh mengembalikan false untuk menolak. */
export function seret(el, { sumbu = 'x', ambang = 7, akar = el, mulai, gerak, lepas, ketuk, saring }) {
  let a = null;
  const turun = e => {
    if (e.button || a || (saring && !saring(e))) return; const p = titik(e, akar);
    a = { id: e.pointerId, x0: p.x, y0: p.y, x: p.x, y: p.y, jejak: [[e.timeStamp, p.x, p.y]], aktif: false, asal: e.target };
    window.addEventListener('pointermove', geser, { passive: false }); window.addEventListener('pointerup', naik); window.addEventListener('pointercancel', naik);
    if (ambang === 0) aktifkan(e);
  };
  const aktifkan = e => { const s = { dx: a.x - a.x0, dy: a.y - a.y0, x: a.x, y: a.y, x0: a.x0, y0: a.y0, asal: a.asal, e }; if (mulai && mulai(s) === false) { habis(); return false; } a.aktif = true; a.gx = a.x; a.gy = a.y; try { el.setPointerCapture(a.id); } catch { /* jari sudah lepas */ } return true; };
  const geser = e => {
    if (!a || e.pointerId !== a.id) return; const p = titik(e, akar); a.x = p.x; a.y = p.y; a.jejak.push([e.timeStamp, p.x, p.y]); while (a.jejak.length > 2 && e.timeStamp - a.jejak[0][0] > 90) a.jejak.shift();
    const dx = a.x - a.x0, dy = a.y - a.y0;
    if (!a.aktif) {
      const jauh = Math.hypot(dx, dy); if (jauh < ambang) return;
      const cocok = sumbu === 'xy' || (sumbu === 'x' ? Math.abs(dx) > Math.abs(dy) * 1.15 : Math.abs(dy) > Math.abs(dx) * 1.15); if (!cocok) { habis(); return; } if (!aktifkan(e)) return;
    }
    if (e.cancelable) e.preventDefault(); gerak && gerak({ dx: a.x - a.gx, dy: a.y - a.gy, x: a.x, y: a.y, x0: a.x0, y0: a.y0, ...laju(), e });
  };
  const laju = () => { const j = a.jejak, p = j[0], q = j[j.length - 1], dt = Math.max(8, q[0] - p[0]) / 1000; return j.length < 2 ? { vx: 0, vy: 0 } : { vx: (q[1] - p[1]) / dt, vy: (q[2] - p[2]) / dt }; };
  const naik = e => {
    if (!a || e.pointerId !== a.id) return; const s = a, l = laju(); if (e.timeStamp - s.jejak[s.jejak.length - 1][0] > 90) l.vx = l.vy = 0; habis();
    if (s.aktif) { lepas && lepas({ dx: s.x - s.gx, dy: s.y - s.gy, x: s.x, y: s.y, ...l, batal: e.type === 'pointercancel', e }); const h = ev => { ev.stopPropagation(); ev.preventDefault(); }; el.addEventListener('click', h, { capture: true, once: true }); setTimeout(() => el.removeEventListener('click', h, true), 60); }
    else if (ketuk && e.type === 'pointerup') ketuk({ x: s.x, y: s.y, asal: s.asal, e });
  };
  const habis = () => { a = null; window.removeEventListener('pointermove', geser); window.removeEventListener('pointerup', naik); window.removeEventListener('pointercancel', naik); };
  el.addEventListener('pointerdown', turun); return () => el.removeEventListener('pointerdown', turun);
}
/* Karet: makin jauh ditarik makin berat */
export const karet = (d, batas) => { const s = Math.sign(d), x = Math.abs(d); return s * batas * (1 - 1 / (x * .55 / batas + 1)); };
/* Perkiraan titik berhenti dari lajunya, untuk memilih tujuan yang dimaksud jari */
export const lempar = (v, r = .994) => v / 1000 * r / (1 - r);

/* Getar: jalan di Android. iPhone belum membuka getar untuk web, jadi di sana cukup gerak dan bunyi. */
export const getar = p => { try { if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) navigator.vibrate(p); } catch { /* perangkat tidak mendukung */ } };

/* Bunyi kecil, dibuat langsung di peramban. Mati sampai dinyalakan di Setelan. */
export const Bunyi = {
  c: null,
  siap() { if (!this.c) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; this.c = new A(); } if (this.c.state === 'suspended') this.c.resume(); return this.c; },
  nada(f, lama = .09, { ke = f, kuat = .06, jenis = 'sine', tunda = 0 } = {}) {
    if (!Setelan.bunyi) return; const c = this.siap(); if (!c) return; const t = c.currentTime + tunda, o = c.createOscillator(), g = c.createGain(); o.type = jenis; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(ke, t + lama);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(kuat, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + lama); o.connect(g).connect(c.destination); o.start(t); o.stop(t + lama + .02);
  },
  tik() { this.nada(2100, .018, { ke: 1500, kuat: .035, jenis: 'triangle' }); }, ketuk() { this.nada(420, .06, { ke: 260, kuat: .05 }); }, letup() { this.nada(300, .12, { ke: 760, kuat: .06 }); }, salah() { this.nada(210, .16, { ke: 150, kuat: .06, jenis: 'triangle' }); },
  petik(f = 330) { this.nada(f, .5, { kuat: .05, jenis: 'triangle' }); }, benar() { [523, 659, 784].forEach((f, i) => this.nada(f, .22, { tunda: i * .06, kuat: .05 })); }, naik() { [392, 523, 659, 784, 1047].forEach((f, i) => this.nada(f, .34, { tunda: i * .085, kuat: .05 })); }
};

export const ribu = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'), koma = (n, d = 1) => Number(n).toFixed(d).replace('.', ',');
/* Angka yang berguling ke nilai barunya */
export function guling(el, ke, { dari = 0, desimal = 0, lama = 900, akhir = '' } = {}) { if (tenang()) { el.textContent = (desimal ? koma(ke, desimal) : ribu(ke)) + akhir; return Promise.resolve(); } return new Promise(r => { const t0 = performance.now(); Detak.tambah((dt, t) => { const u = jepit((t - t0) / lama, 0, 1), e = 1 - Math.pow(1 - u, 4), x = campur(dari, ke, e); el.textContent = (desimal ? koma(x, desimal) : ribu(x)) + akhir; if (u >= 1) { r(); return false; } }); }); }
/* Buka tutup bagian dengan tinggi berpegas */
export function lipat(el, buka) { const n = el._n || (el._n = new Nilai(buka ? 0 : el.scrollHeight, h => { el.style.height = Math.max(0, h) + 'px'; })); n.ambang = .3; if (buka) { el.hidden = false; const t = el.firstElementChild.offsetHeight; return n.ke(t, 'lembut').then(() => { if (n.ke_ > 0) el.style.height = 'auto'; }); } if (el.style.height === 'auto') n.set(el.offsetHeight); return n.ke(0, 'lembut').then(() => { if (n.ke_ === 0) el.hidden = true; }); }

/* Tarik ke bawah dari ujung atas gulungan. Jari memakai touch supaya gulungan bawaan tetap licin. */
export function tarikBawah(sc, { boleh, mulai, gerak, lepas }) {
  let a = null; const k = () => sc.getBoundingClientRect().width / sc.offsetWidth || 1;
  const laju = () => { const j = a.j, p = j[0], q = j[j.length - 1]; return j.length < 2 ? 0 : (q[1] - p[1]) / Math.max(8, q[0] - p[0]) * 1000; };
  sc.addEventListener('touchstart', e => { a = sc.scrollTop <= 0 && e.touches.length === 1 && (!boleh || boleh(e)) ? { y: e.touches[0].clientY, x: e.touches[0].clientX, aktif: false, j: [] } : null; }, { passive: true });
  sc.addEventListener('touchmove', e => {
    if (!a) return; const t = e.touches[0], dy = t.clientY - a.y, dx = t.clientX - a.x;
    if (!a.aktif) { if (Math.abs(dx) > Math.abs(dy) || dy < 0 || sc.scrollTop > 0) { a = null; return; } if (e.cancelable) e.preventDefault(); if (dy < 7) return; a.aktif = true; a.y = t.clientY; if (mulai && mulai() === false) { a = null; return; } }
    if (e.cancelable) e.preventDefault(); a.j.push([e.timeStamp, t.clientY / k()]); if (a.j.length > 5) a.j.shift(); gerak((t.clientY - a.y) / k());
  }, { passive: false });
  const habis = e => { if (a && a.aktif) { const t = e.changedTouches[0]; lepas((t.clientY - a.y) / k(), laju()); } a = null; };
  sc.addEventListener('touchend', habis); sc.addEventListener('touchcancel', habis);
  seret(sc, { sumbu: 'y', saring: e => e.pointerType === 'mouse' && sc.scrollTop <= 0 && (!boleh || boleh(e)), mulai: s => { if (s.dy < 0) return false; return mulai ? mulai() : true; }, gerak: g => gerak(Math.max(0, g.dy)), lepas: g => lepas(Math.max(0, g.dy), g.vy) });
}
