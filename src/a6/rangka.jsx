// Kerangka aplikasi: tumpukan layar, menu bawah (HP), menu samping (laptop), lembar, kabar, dan perayaan.
// Layar dibuat React; geraknya dipegang mesin pegas (pegas.js) supaya bisa dipotong di tengah jalan oleh jari.
import { createContext, memo, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { B, Bunyi, Detak, Nilai, TAU, campur, getar, jepit, karet, kotakDi, lempar, seret, tarikBawah, tenang, titik } from './pegas';
import { IK, Ik, Logo } from './ikon';

// ─── Lebar layar: HP memakai menu bawah, laptop memakai menu samping ───
const mq = typeof matchMedia === 'function' ? matchMedia('(min-width: 1000px)') : { matches: false, addEventListener() {}, removeEventListener() {} };
export const lebarKini = () => mq.matches;
export const useLebar = () => useSyncExternalStore(f => { mq.addEventListener('change', f); return () => mq.removeEventListener('change', f); }, () => mq.matches);

const Ctx = createContext(null);
export const useRangka = () => useContext(Ctx);
const LayarCtx = createContext({ aktif: true, dorong: false });
export const useLayar = () => useContext(LayarCtx);

// ─── Jejak: rute teratas + layar di bawahnya. navigate() lama tetap dipakai semua halaman ───
const sama = (a, b) => { const x = Object.keys(a || {}), y = Object.keys(b || {}); return x.length === y.length && x.every(k => a[k] === b[k]); };
let tekanTerakhir = { el: null, t: 0 }; // kartu yang baru disentuh: layar berikutnya tumbuh dari sana
export function useJejak(awal, adalahTab) {
  const no = useRef(1), tabRef = useRef(adalahTab);
  tabRef.current = adalahTab;
  const [jejak, setJejak] = useState(() => [{ k: 0, route: awal, params: {} }]);
  const navigate = useCallback((r, p = {}, o = {}) => {
    const dari = o.dari !== undefined ? o.dari : performance.now() - tekanTerakhir.t < 700 && tekanTerakhir.el?.isConnected ? tekanTerakhir.el : null;
    const k = ++no.current;
    setJejak(J => {
      const atas = J[J.length - 1];
      if (o.reset) return [{ k: 0, route: r, params: p }];
      if (atas.route === r && sama(atas.params, p)) return J;
      if (tabRef.current(r, p)) return [{ k: 0, route: r, params: p }];
      const i = J.findIndex(x => x.route === r && sama(x.params, p));
      if (i >= 0) return J.slice(0, i + 1);
      const x = { k, route: r, params: p, dari };
      return o.ganti ? [...J.slice(0, -1), ...(J.length === 1 ? [J[0]] : []), { ...x, ganti: true }] : [...J, x];
    });
  }, []);
  const kembali = useCallback((n = 1) => setJejak(J => (J.length > 1 ? J.slice(0, Math.max(1, J.length - n)) : J)), []);
  return { jejak, navigate, kembali, route: jejak[jejak.length - 1].route, params: jejak[jejak.length - 1].params };
}

// Layar yang tidak di depan berhenti menggambar ulang; begitu tampil lagi isinya langsung yang terbaru.
const Beku = memo(function Beku({ children }) { return children; }, (_, baru) => !baru.aktif);

// ─── Kanvas perayaan ───
function buatRayakan(kv, akar) {
  const S = { b: [], nyala: false };
  const mulai = () => { const k = kv.current, W = akar.current.offsetWidth, H = akar.current.offsetHeight, d = Math.min(2, devicePixelRatio || 1); if (k.width !== Math.round(W * d) || k.height !== Math.round(H * d)) { k.width = Math.round(W * d); k.height = Math.round(H * d); } const c = k.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); return [c, W, H]; };
  const butiran = b => {
    if (!kv.current) return; S.b.push(...b); if (S.nyala) return; S.nyala = true; const [c, W, H] = mulai();
    Detak.tambah(dt => { c.clearRect(0, 0, W, H); S.b = S.b.filter(p => p(c, dt) !== false); if (!S.b.length) { S.nyala = false; c.clearRect(0, 0, W, H); return false; } });
  };
  const W5 = ['#f5a524', '#0f7c8b', '#3fb0b8', '#ffd98a', '#e0563c'];
  return {
    serpih(x, y, n = 26, kuat = 1) {
      if (tenang()) return;
      butiran(Array.from({ length: n }, () => {
        const a = -Math.PI / 2 + (Math.random() - .5) * 2.5, v = (260 + Math.random() * 460) * kuat, vr = (Math.random() - .5) * 14, u = 4 + Math.random() * 6, f = Math.random() * TAU, w = W5[Math.random() * W5.length | 0], l = 1.1 + Math.random() * .8;
        let px = x, py = y, vx = Math.cos(a) * v, vy = Math.sin(a) * v, r = Math.random() * TAU, t = 0;
        return (c, dt) => { t += dt; vy += 900 * dt; vx *= 1 - 1.5 * dt; vy *= 1 - 1.1 * dt; px += vx * dt; py += vy * dt; r += vr * dt; if (t > l) return false; c.save(); c.globalAlpha = jepit((l - t) * 3, 0, 1); c.translate(px, py); c.rotate(r); c.scale(Math.cos(t * 9 + f), 1); c.fillStyle = w; c.beginPath(); c.moveTo(0, -u * 1.4); c.lineTo(u, 0); c.lineTo(0, u * 1.4); c.lineTo(-u, 0); c.closePath(); c.fill(); c.restore(); };
      }));
    },
    komet(a, z, n, tiap, w = '#ffc55a') {
      if (tenang()) { for (let i = 0; i < n; i++) tiap?.(i); return Promise.resolve(); }
      return new Promise(ok => {
        let sampai = 0;
        butiran(Array.from({ length: n }, (_, i) => {
          let t = -i * .07; const s = (Math.random() - .5) * 190, l = .62 + Math.random() * .14, x0 = a.x + (Math.random() - .5) * 60, y0 = a.y + (Math.random() - .5) * 26, mx = (x0 + z.x) / 2 + s, my = Math.min(y0, z.y) - 30 - Math.random() * 90, ekor = [];
          return (c, dt) => { t += dt; if (t < 0) return; const u = jepit(t / l, 0, 1), e = u * u * (3 - 2 * u), q = 1 - e, x = q * q * x0 + 2 * q * e * mx + e * e * z.x, y = q * q * y0 + 2 * q * e * my + e * e * z.y; ekor.push([x, y]); if (ekor.length > 11) ekor.shift(); for (let k = 1; k < ekor.length; k++) { c.globalAlpha = k / ekor.length * .75; c.strokeStyle = w; c.lineWidth = k / ekor.length * 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(...ekor[k - 1]); c.lineTo(...ekor[k]); c.stroke(); } c.globalAlpha = 1; c.fillStyle = '#fff6df'; c.beginPath(); c.arc(x, y, 3.4, 0, TAU); c.fill(); if (u >= 1) { tiap?.(sampai); if (++sampai === n) ok(); return false; } };
        }));
        setTimeout(ok, 2600); // kalau tab disembunyikan di tengah jalan, alurnya tetap lanjut
      });
    }
  };
}

// ─── Kabar: tumbuh dari atas, bisa diusap untuk pergi ───
function buatKabar(wadah, akar) {
  const el = (t, c, isi) => { const x = document.createElement(t); if (c) x.className = c; if (isi !== undefined) x.textContent = isi; return x; };
  return (teks, { ikon = 'centang', w = 'petrol', aksi, sub, lama = 3600, saat } = {}) => {
    const k = wadah.current; if (!k) return; [...k.children].forEach(x => x.pergi?.());
    const b = el('div', 'a-butir'), ic = el('span', 'a-ik-kabar'), t = el('span', 'a-teks-kabar'); ic.dataset.w = w;
    ic.innerHTML = `<svg class="a-ik" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IK[ikon] || IK.centang}</svg>`;
    t.append(el('b', '', teks)); if (sub) t.append(el('small', '', sub)); b.append(ic, t);
    let j = 0; b.pergi = () => { b.pergi = null; clearTimeout(j); B(b).ke({ y: -90, s: .7, o: 0 }, 'lembut').then(() => b.remove()); };
    if (aksi) { const a = el('button', '', aksi[0]); a.type = 'button'; a.onclick = () => { b.pergi?.(); aksi[1](); }; b.append(a); }
    if (saat) { b.style.cursor = 'pointer'; b.addEventListener('click', e => { if (!e.target.closest('button')) { b.pergi?.(); saat(); } }); }
    k.append(b); B(b).set({ y: -70, s: .55, o: 0 }).ke({ y: 0, s: 1, o: 1 }, 'lenting'); if (lama) j = setTimeout(() => b.pergi?.(), lama);
    seret(b, { sumbu: 'y', akar: akar.current, ambang: 4, gerak: g => B(b).set({ y: g.dy < 0 ? g.dy : karet(g.dy, 24) }), lepas: g => (g.dy + lempar(g.vy) < -24 ? b.pergi?.() : B(b).ke({ y: 0 }, 'lenting')) });
    return () => b.pergi?.();
  };
}

// ─── Gerak tumpukan ───
function buatTumpukan({ akar, tumpuk, tabEl, tabKini, bilah, minta, habis, kunci }) {
  const P = new Map(); // k → lapis
  const W = () => tumpuk.current.offsetWidth, H = () => tumpuk.current.offsetHeight;
  const urut = () => [...P.values()].filter(T => !T.tutup).sort((a, b) => a.k - b.k);
  const elBawah = k => { const L = urut().filter(T => T.k < k); return L.length ? L[L.length - 1].el : tabEl.current[tabKini.current]; };
  const turunBilah = v => bilah.current && B(bilah.current).ke({ y: v ? 130 : 0 }, 'lembut');
  const geserJauh = () => (lebarKini() ? 60 : W());
  const tulisKartu = T => S => { T.S = S; const e = T.el.style; e.transform = `translate3d(${S.x.toFixed(2)}px,${S.y.toFixed(2)}px,0) scale(${S.s.toFixed(4)})`; e.clipPath = `inset(0 0 ${Math.max(0, H() - S.h).toFixed(1)}px 0 round ${(S.r / S.s).toFixed(1)}px)`; T.isi.style.opacity = S.o.toFixed(3); T.mantel.style.opacity = S.m.toFixed(3); T.tirai.style.opacity = jepit(S.d, 0, 1).toFixed(3); };
  const rapikan = T => { if (T.tutup) return; T.mantel.style.display = 'none'; T.el.style.clipPath = ''; T.el.style.transform = ''; T.isi.style.opacity = ''; };
  function jalan(T, a, z, v = 0) {
    const n = T.n || (T.n = new Nilai(0)), pulang = z.s < 1;
    n.tiap = t => { const u = {}; for (const k of ['x', 'y', 's', 'h', 'r', 'd']) u[k] = campur(a[k], z[k], t); const q = jepit(t, 0, 1); u.m = campur(a.m, z.m, pulang ? jepit((q - .35) / .4, 0, 1) : jepit(q / .42, 0, 1)); u.o = campur(a.o, z.o, pulang ? jepit((q - .3) / .45, 0, 1) : jepit((q - .06) / .4, 0, 1)); T.tulis(u); };
    n.x = 0; n.v = v; n.ke_ = 1; if (tenang()) { n.set(1); return Promise.resolve(); } return n.ke(1, 'layar', v);
  }
  const API = {
    P, W, H,
    masuk(x, el, tirai) {
      const lama = P.get(x.k); if (lama) { lama.el = el; lama.tirai = tirai; return; }
      const T = { k: x.k, el, tirai, isi: el.querySelector('.a-isi-layar'), asal: x.dari?.isConnected ? x.dari : null, jenis: 'geser' }; T.bawah = elBawah(x.k); P.set(x.k, T);
      if (!lebarKini()) turunBilah(true);
      let r = null; if (T.asal) { r = kotakDi(T.asal, tumpuk.current); if (r.w < 4 || r.y > H() || r.y + r.h < 0) r = null; }
      if (r && !tenang()) {
        T.jenis = 'kartu'; const w = W(), s0 = r.w / w, rad = parseFloat(getComputedStyle(T.asal).borderTopLeftRadius) || 0, mantel = document.createElement('div'), kl = T.asal.cloneNode(true);
        mantel.className = 'a-mantel'; mantel.setAttribute('aria-hidden', 'true'); kl.removeAttribute('id'); kl.querySelectorAll('[id]').forEach(e => e.removeAttribute('id')); kl.classList.remove('a-tekan'); kl.style.cssText += `;width:${r.w}px;height:${r.h}px;margin:0;scale:none;transform:none;visibility:visible`;
        const cv = [...T.asal.querySelectorAll('canvas')], cw = [...kl.querySelectorAll('canvas')]; cv.forEach((c, i) => { try { cw[i].getContext('2d').drawImage(c, 0, 0); } catch { /* kanvas 3D tidak bisa disalin */ } });
        mantel.append(kl); mantel.style.transform = `scale(${1 / s0})`; el.append(mantel); T.mantel = mantel; el.style.transformOrigin = '0 0';
        T.A = { x: r.x, y: r.y, s: s0, h: r.h / s0, r: rad, m: 1, o: 0, d: 0 }; T.Z = { x: 0, y: 0, s: 1, h: H(), r: 0, m: 0, o: 1, d: 1 }; T.tulis = tulisKartu(T);
        T.asal.style.visibility = 'hidden'; T.tulis(T.A); jalan(T, T.A, T.Z).then(() => rapikan(T));
      } else {
        const d = geserJauh(); B(el).set(lebarKini() ? { x: d, o: 0 } : { x: d }).ke(lebarKini() ? { x: 0, o: 1 } : { x: 0 }, 'layar').then(() => { if (!T.tutup && !lebarKini()) el.style.transform = ''; });
        if (T.bawah && !x.ganti) B(T.bawah).ke({ x: lebarKini() ? 0 : -d * .22 }, 'layar'); B(tirai).set({ o: 0 }).ke({ o: 1 }, 'lembut');
      }
      API.gestur(T, x);
    },
    gestur(T, x) {
      if (kunci(x.route) || lebarKini()) return; const el = T.el, puncak = () => { const L = urut(); return L[L.length - 1] === T; };
      const batal = [];
      batal.push(seret(el, {
        sumbu: 'x', akar: akar.current, saring: e => titik(e, akar.current).x < 34 && !e.target.closest('[data-tahan]') && puncak(),
        mulai: s => { if (s.dx < 0) return false; if (T.jenis === 'kartu') { T.mantel.style.display = ''; T.S = { ...T.Z }; } },
        gerak: g => { const gx = Math.max(0, g.dx), t = jepit(gx / W(), 0, 1); if (T.jenis === 'kartu') T.tulis({ ...T.Z, x: gx * .75, y: (g.y - g.y0) * .35 + t * 40, s: 1 - t * .22, r: 34, m: 0, d: 1 - t * .7 }); else { B(el).set({ x: gx }); const b = elBawah(T.k); if (b) B(b).set({ x: -W() * .22 * (1 - t) }); B(T.tirai).set({ o: 1 - t }); } },
        lepas: g => { if (!g.batal && g.dx + lempar(g.vx) > W() * .42) { getar(8); T.vx = g.vx; minta(); } else if (T.jenis === 'kartu') jalan(T, { ...T.S, m: 0, o: 1 }, T.Z).then(() => rapikan(T)); else { B(el).ke({ x: 0 }, 'layar', { x: g.vx }); const b = elBawah(T.k); if (b) B(b).ke({ x: -W() * .22 }, 'layar'); B(T.tirai).ke({ o: 1 }, 'layar'); } }
      }));
      const sc = el.querySelector('.a-gulir');
      if (T.jenis === 'kartu' && sc && !sc.closest('[data-tahan-tarik]')) tarikBawah(sc, {
        boleh: e => puncak() && !(e.target.closest && e.target.closest('[data-tahan]')), mulai: () => { T.mantel.style.display = ''; },
        gerak: d => { const t = jepit(d / 420, 0, 1); T.tulis({ ...T.Z, y: d * .55, x: W() * t * .11, s: 1 - t * .22, r: 34, m: 0, d: 1 - t * .7 }); },
        lepas: (d, v) => { if (d + lempar(v) * .5 > 150) { getar(8); minta(); } else jalan(T, { ...T.S, m: 0, o: 1 }, T.Z).then(() => rapikan(T)); }
      });
      T.batal = () => batal.forEach(f => f());
    },
    keluar(k, { cepat = false } = {}) {
      const T = P.get(k); if (!T || T.tutup) return; T.tutup = true; T.batal?.(); T.el.style.pointerEvents = 'none';
      const bawah = elBawah(k); if (bawah) B(bawah).ke({ x: 0 }, 'layar').then(() => { if (!B(bawah).g.x) bawah.style.transform = ''; });
      if (!urut().length) turunBilah(false);
      const beres = () => { P.delete(k); if (T.asal) T.asal.style.visibility = ''; habis(k); };
      if (cepat) return beres();
      if (T.jenis === 'kartu' && T.asal?.isConnected && T.asal.offsetWidth && T.asal.closest('.a-layar') === bawah) {
        const r = kotakDi(T.asal, tumpuk.current), s = r.w / W(), A = { x: r.x, y: r.y, s, h: r.h / s, r: parseFloat(getComputedStyle(T.asal).borderTopLeftRadius) || 0, m: 1, o: 0, d: 0 };
        T.mantel.style.display = ''; T.mantel.style.transform = `scale(${1 / s})`; const dari = T.S && T.S.s < 1 ? { ...T.S, o: T.S.o || 1 } : { ...T.Z };
        return void jalan(T, dari, A).then(() => { T.asal.style.visibility = ''; B(T.asal).set({ s: .985 }).ke({ s: 1 }, 'lenting').then(() => { T.asal.style.transform = ''; }); beres(); });
      }
      if (T.asal) T.asal.style.visibility = ''; if (T.jenis === 'kartu') { T.mantel.style.display = 'none'; T.el.style.transformOrigin = ''; T.el.style.clipPath = ''; T.isi.style.opacity = ''; const S = T.S; B(T.el).lupa(); if (S && S.s < 1) B(T.el).set({ x: S.x }); }
      B(T.tirai).ke({ o: 0 }, 'lembut'); const L = lebarKini(); B(T.el).ke(L ? { x: 50, o: 0 } : { x: W() + 30 }, L ? 'cepat' : 'layar', { x: T.vx || 0 }).then(beres);
    },
    lepas(k) { P.delete(k); }
  };
  return API;
}

function LapisDorong({ x, aktif, pergi, urus, children }) {
  const el = useRef(null), tirai = useRef(null);
  useLayoutEffect(() => { urus.masuk(x, el.current, tirai.current); }, []);
  useLayoutEffect(() => { if (pergi) urus.keluar(x.k, { cepat: pergi === 'cepat' }); }, [pergi]);
  const nilai = useMemo(() => ({ aktif, dorong: true }), [aktif]);
  return <>
    <div className="a-tirai-layar" ref={tirai} style={{ zIndex: 10 + x.k * 2 }} />
    <section className="a-layar a-dorong" ref={el} data-layar={x.route} style={{ zIndex: 11 + x.k * 2 }} inert={!aktif}>
      <div className="a-isi-layar"><LayarCtx.Provider value={nilai}><Beku aktif={aktif}>{children}</Beku></LayarCtx.Provider></div>
    </section>
  </>;
}

function LapisTab({ id, aktif, terlihat, daftar, children }) {
  const el = useRef(null);
  useLayoutEffect(() => { daftar.current[id] = el.current; return () => { delete daftar.current[id]; }; }, []);
  const nilai = useMemo(() => ({ aktif, dorong: false }), [aktif]);
  return <section className="a-layar a-tab" ref={el} data-layar={id} inert={!aktif} style={{ visibility: terlihat ? undefined : 'hidden', zIndex: terlihat ? 2 : 1 }}><LayarCtx.Provider value={nilai}><Beku aktif={aktif}>{children}</Beku></LayarCtx.Provider></section>;
}

// ─── Menu bawah (HP): pil meluncur, bisa digeser jempol ───
function Bilah({ tabs, kini, pilih, elRef }) {
  const pil = useRef(null), gerak = useRef(null), incar = useRef(null);
  const n = tabs.length, i = tabs.findIndex(t => t.id === kini);
  const w = () => ((elRef.current?.clientWidth || 0) - 12) / n;
  useLayoutEffect(() => {
    const x = new Nilai(0, (v, l) => { const m = jepit(Math.abs(l) / 5200, 0, .3); if (pil.current) pil.current.style.transform = `translate3d(${v.toFixed(1)}px,0,0) scale(${(1 + m).toFixed(3)},${(1 - m * .55).toFixed(3)})`; }); x.ambang = .1; gerak.current = x;
    const pas = () => { if (!pil.current) return; pil.current.style.width = w() + 'px'; const j = Math.max(0, tabsRef.current.findIndex(t => t.id === kiniRef.current)); x.set(j * w()); };
    pas(); const ro = new ResizeObserver(pas); ro.observe(elRef.current); return () => ro.disconnect();
  }, [n]);
  const tabsRef = useRef(tabs), kiniRef = useRef(kini), pilihRef = useRef(pilih); tabsRef.current = tabs; kiniRef.current = kini; pilihRef.current = pilih;
  useEffect(() => { if (i >= 0) gerak.current?.ke(i * w(), 'cepat'); }, [i]);
  useEffect(() => seret(elRef.current, {
    sumbu: 'x', akar: elRef.current, mulai: () => { elRef.current.classList.add('a-digeser'); },
    gerak: g => { const N = tabsRef.current.length, W = elRef.current.clientWidth - 12, q = jepit(Math.floor((g.x - 6) / W * N), 0, N - 1); if (incar.current !== q) { incar.current = q; getar(5); Bunyi.tik(); [...elRef.current.querySelectorAll('[data-tab]')].forEach((b, k) => b.classList.toggle('a-incar', k === q)); } gerak.current.ke(jepit(g.x - 6 - W / N / 2, 0, W - W / N), 'cepat'); },
    lepas: () => { elRef.current.classList.remove('a-digeser'); elRef.current.querySelectorAll('.a-incar').forEach(b => b.classList.remove('a-incar')); const q = incar.current; incar.current = null; const t = tabsRef.current[q]; if (!t) return; if (t.id === kiniRef.current) gerak.current.ke(q * w(), 'cepat'); else pilihRef.current(t.id); }
  }), []);
  const tekan = (t, e) => { const b = e.currentTarget; b.classList.remove('a-hidup'); void b.offsetWidth; b.classList.add('a-hidup'); pilih(t.id); };
  return (
    <nav className="a-bilah" aria-label="Menu utama" ref={elRef}>
      <span className="a-pil" ref={pil} style={{ opacity: i < 0 ? 0 : 1 }} />
      {tabs.map(t => (
        <button type="button" key={t.id} data-tab={t.gerak || t.id} className={t.id === kini ? 'a-on' : ''} aria-current={t.id === kini ? 'page' : undefined} onClick={e => tekan(t, e)}>
          {t.muka || <Ik n={t.i} u={23} />}<span>{t.l}</span>
          {t.titik ? <i className="a-titik" aria-label={`${t.titik} baru`}>{t.titik > 9 ? '9+' : t.titik}</i> : null}
        </button>
      ))}
    </nav>
  );
}

// ─── Menu samping (laptop) ───
function Samping({ menu, kini, pilih, kaki }) {
  const nav = useRef(null), pil = useRef(null), y = useRef(null);
  const kunci = menu.flatMap(g => g.isi.map(x => x.id)).join();
  useLayoutEffect(() => {
    const p = pil.current, b = nav.current.querySelector('[aria-current=page]'); if (!b) { p.style.opacity = 0; return; }
    const pertama = !y.current; if (pertama) y.current = new Nilai(0, v => { p.style.transform = `translate3d(0,${v.toFixed(1)}px,0)`; }); y.current.ambang = .1;
    const pas = () => { p.style.height = b.offsetHeight + 'px'; p.style.opacity = 1; }; pas(); if (pertama) y.current.set(b.offsetTop); else y.current.ke(b.offsetTop, 'cepat');
  }, [kini, kunci]);
  return (
    <aside className="a-sisi">
      <div className="a-sisi-logo"><Logo u={30} /><b>Astrolab</b></div>
      <nav ref={nav} aria-label="Menu utama">
        <span className="a-sisi-pil" ref={pil} />
        {menu.map((g, k) => (
          <div key={k} className="a-sisi-grup" role="group" aria-label={g.judul || 'Utama'}>
            {g.judul && <small>{g.judul}</small>}
            {g.isi.map(x => (
              <button type="button" key={x.id} aria-current={x.id === kini ? 'page' : undefined} onClick={() => pilih(x.id)}>
                <Ik n={x.i} u={19} /><span>{x.l}</span>{x.titik ? <i className="a-titik">{x.titik > 9 ? '9+' : x.titik}</i> : null}
              </button>
            ))}
          </div>
        ))}
      </nav>
      {kaki}
    </aside>
  );
}

// Umpan balik sentuh: tombol mengempis di bawah jari lalu membal saat dilepas. Ketukan cepat tetap terlihat.
function pasangTekan(el) {
  let t = null, tunda = 0, p0 = null; const lepas = () => { clearTimeout(tunda); if (t) { t.classList.remove('a-tekan'); t = null; } };
  const turun = e => {
    const kartu = e.target.closest('[data-tumbuh]'); if (kartu) tekanTerakhir = { el: kartu, t: performance.now() }; else tekanTerakhir = { el: null, t: 0 };
    if (e.button) return; const b = e.target.closest('button,a[href],[data-tekan],label.a-saklar'); lepas(); if (!b || b.disabled || !el.contains(b)) return;
    const r = b.getBoundingClientRect(); b.style.setProperty('--tx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); b.style.setProperty('--ty', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    t = b; p0 = [e.clientX, e.clientY]; tunda = setTimeout(() => t && t.classList.add('a-tekan'), e.pointerType === 'touch' ? 42 : 0);
  };
  const geser = e => { if (t && Math.hypot(e.clientX - p0[0], e.clientY - p0[1]) > 12) lepas(); };
  const naik = () => { if (!t) return; clearTimeout(tunda); const b = t; t = null; b.classList.add('a-tekan'); setTimeout(() => b.classList.remove('a-tekan'), 80); };
  const klik = e => { const k = e.target.closest('[data-tumbuh]'); if (k) tekanTerakhir = { el: k, t: performance.now() }; if (e.target.closest('button')) { getar(7); Bunyi.ketuk(); } };
  el.addEventListener('pointerdown', turun); el.addEventListener('pointermove', geser); el.addEventListener('pointerup', naik); el.addEventListener('pointercancel', lepas); el.addEventListener('click', klik, true);
  return () => { el.removeEventListener('pointerdown', turun); el.removeEventListener('pointermove', geser); el.removeEventListener('pointerup', naik); el.removeEventListener('pointercancel', lepas); el.removeEventListener('click', klik, true); };
}

// Tombol kembali Android dan peramban: satu penjaga di riwayat selama ada yang bisa ditutup.
// iPhone tidak memakainya supaya tidak berebut dengan geseran tepi bawaan.
const iOS = typeof navigator !== 'undefined' && (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
const penutup = []; // lembar yang sedang terbuka, paling atas di belakang
const pendengarLembar = new Set();
// Lapisan penuh layar di luar Lembar (lab, cerita rekap) ikut bisa ditutup tombol kembali HP dan Esc
export function usePenutup(f) { const F = useRef(f); useEffect(() => { F.current = f; }); useEffect(() => daftarPenutup(() => F.current?.()), []); }
function daftarPenutup(f) { penutup.push(f); pendengarLembar.forEach(x => x(penutup.length)); return () => { const i = penutup.indexOf(f); if (i >= 0) penutup.splice(i, 1); pendengarLembar.forEach(x => x(penutup.length)); }; }
function useMundur(bisa, mundur) {
  const jaga = useRef(false), abaikan = useRef(false), [nLembar, setN] = useState(0), f = useRef(mundur); f.current = mundur;
  useEffect(() => { pendengarLembar.add(setN); return () => pendengarLembar.delete(setN); }, []);
  const perlu = bisa || nLembar > 0;
  useEffect(() => {
    if (iOS) return; const pop = () => { if (abaikan.current) { abaikan.current = false; return; } jaga.current = false; if (penutup.length) penutup[penutup.length - 1](); else f.current(); setN(n => n); setTick(t => t + 1); };
    window.addEventListener('popstate', pop); return () => window.removeEventListener('popstate', pop);
  }, []);
  const [tick, setTick] = useState(0);
  useEffect(() => { if (iOS) return; if (perlu && !jaga.current) { history.pushState({ a6: 1 }, ''); jaga.current = true; } else if (!perlu && jaga.current) { jaga.current = false; abaikan.current = true; history.back(); } }, [perlu, tick]);
}

// ─── Rangka ───
export function Rangka({ jejak, navigate, kembali, tabs, menu, kakiSamping, tabDari, isiLayar, terkunci = () => false, mundurTab, children }) {
  const lebar = useLebar();
  const akar = useRef(null), belakang = useRef(null), tumpuk = useRef(null), bilah = useRef(null), lapisRef = useRef(null), kv = useRef(null), kabarRef = useRef(null);
  const tabEl = useRef({}), tabKini = useRef(null), jejakRef = useRef(jejak), kunciRef = useRef(terkunci); jejakRef.current = jejak; kunciRef.current = terkunci;
  const dasar = jejak[0]; tabKini.current = dasar.route;
  const [hidup, setHidup] = useState([dasar.route]); // tab yang sudah pernah dibuka tetap terpasang
  const [lalu, setLalu] = useState(jejak), [pergi, setPergi] = useState([]), [wadah, setWadah] = useState(null);
  if (!hidup.includes(dasar.route)) setHidup([...hidup, dasar.route]);
  if (lalu !== jejak) {
    setLalu(jejak); const hilang = lalu.slice(1).filter(x => !jejak.some(y => y.k === x.k)), ganti = jejak[jejak.length - 1]?.ganti;
    if (hilang.length) setPergi(p => [...p, ...hilang.map((x, i) => ({ x, cara: ganti ? 'tunggu' : i < hilang.length - 1 ? 'cepat' : 'gerak' }))]);
  }
  const kembaliRef = useRef(kembali); kembaliRef.current = kembali;
  const urus = useMemo(() => buatTumpukan({ akar, tumpuk, tabEl, tabKini, bilah, kunci: r => kunciRef.current(r), minta: () => kembaliRef.current(1), habis: k => setPergi(p => p.filter(y => y.x.k !== k)) }), []);
  useEffect(() => { const t = pergi.filter(p => p.cara === 'tunggu'); if (!t.length) return; const id = setTimeout(() => setPergi(p => p.map(y => (y.cara === 'tunggu' ? { ...y, cara: 'cepat' } : y))), 420); return () => clearTimeout(id); }, [pergi]);

  // Pindah tab: isi datang dari arah tab yang disentuh
  const tabLalu = useRef(dasar.route), [bayang, setBayang] = useState(null);
  const urutan = lebar ? menu.flatMap(g => g.isi) : tabs;
  useLayoutEffect(() => {
    const a = tabLalu.current, z = dasar.route; if (a === z) return; tabLalu.current = z;
    const i0 = urutan.findIndex(t => t.id === (tabDari?.(a) || a)), i1 = urutan.findIndex(t => t.id === (tabDari?.(z) || z)), arah = Math.sign(i1 - i0) || 1, ea = tabEl.current[a], ez = tabEl.current[z];
    setBayang(a); if (ea) B(ea).ke(lebar ? { o: 0, y: -arah * 10 } : { o: 0, x: -arah * 14 }, 'sentuh').then(() => { setBayang(b => (b === a ? null : b)); });
    if (ez) B(ez).set(lebar ? { y: arah * 18, x: 0, o: 0 } : { x: arah * 26, y: 0, o: 0 }).ke({ x: 0, y: 0, o: 1 }, 'cepat').then(() => { ez.style.transform = ''; });
  }, [dasar.route]);

  useEffect(() => pasangTekan(akar.current), []);
  useEffect(() => { document.documentElement.classList.add('a6'); setWadah(lapisRef.current); return () => document.documentElement.classList.remove('a6'); }, []);
  const mundur = () => { const J = jejakRef.current, atas = J[J.length - 1]; if (kunciRef.current(atas.route)) return; if (J.length > 1) kembaliRef.current(1); else mundurTab?.(); };
  useMundur(jejak.length > 1 || !!mundurTab, mundur);
  // Esc menutup lembar teratas, atau kembali satu layar kalau tidak ada lembar
  useEffect(() => { const f = e => { if (e.key !== 'Escape' || e.defaultPrevented) return; if (penutup.length) { e.preventDefault(); return penutup[penutup.length - 1](); } if (jejakRef.current.length > 1) mundur(); }; window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f); }, []);

  // Papan ketik: aplikasinya menyusut ke atas papan ketik. Di iPhone tinggi halaman tidak ikut berubah, jadi diatur sendiri.
  useEffect(() => {
    const vv = window.visualViewport; if (!vv) return; let tinggi = 0, id = 0;
    const f = () => { id = 0; const k = akar.current; if (!k || vv.scale > 1.02) return; tinggi = Math.max(tinggi, window.innerHeight, vv.height); const e = document.activeElement, buka = !!e && (/^(TEXTAREA|SELECT)$/.test(e.tagName) || (e.tagName === 'INPUT' && !/^(range|checkbox|radio|button|file|color)$/.test(e.type)) || e.isContentEditable) && tinggi - vv.height > 140, dulu = k.hasAttribute('data-ketik'); k.toggleAttribute('data-ketik', buka); const sendiri = buka && window.innerHeight - vv.height > 60; k.style.height = sendiri ? vv.height + 'px' : ''; k.style.top = sendiri ? vv.offsetTop + 'px' : ''; if (buka && !dulu) requestAnimationFrame(() => e.isConnected && e.scrollIntoView({ block: 'nearest' })); }, minta = () => { if (!id) id = requestAnimationFrame(f); }, putar = () => { tinggi = 0; minta(); };
    vv.addEventListener('resize', minta); vv.addEventListener('scroll', minta); window.addEventListener('orientationchange', putar); document.addEventListener('focusout', minta); return () => { cancelAnimationFrame(id); vv.removeEventListener('resize', minta); vv.removeEventListener('scroll', minta); window.removeEventListener('orientationchange', putar); document.removeEventListener('focusout', minta); };
  }, []);

  // Warna bilah status mengikuti layar teratas
  const teratas = jejak[jejak.length - 1];
  useEffect(() => {
    const m = document.querySelector('meta[name="theme-color"]'); if (!m) return;
    const id = requestAnimationFrame(() => { const el = tumpuk.current?.querySelector(`[data-layar="${teratas.route}"]:not([inert])`), g = el?.querySelector('[data-atas=gelap]'); m.setAttribute('content', g ? '#05222a' : document.documentElement.dataset.tema === 'malam' ? '#07191e' : '#ffffff'); });
    return () => cancelAnimationFrame(id);
  }, [teratas.k, teratas.route]);

  const api = useMemo(() => {
    const R = buatRayakan(kv, akar), kabari = buatKabar(kabarRef, akar);
    return { akar, tumpuk, belakang, navigate, kembali: () => kembaliRef.current(1), kabari, ...R, get W() { return akar.current?.offsetWidth || 0; }, get H() { return akar.current?.offsetHeight || 0; }, kotak: el => kotakDi(el, akar.current),
      rayakanDi(el, n = 22, kuat = .8) { if (!el) return; const r = kotakDi(el, akar.current); R.serpih(r.x + r.w / 2, r.y + r.h / 2, n, kuat); } };
  }, []);
  const nilai = useMemo(() => ({ ...api, lapis: wadah, lebar }), [api, wadah, lebar]);
  const semua = [...jejak.slice(1).map(x => ({ x, cara: null })), ...pergi], kunciAtas = terkunci(teratas.route);
  const pilihTab = id => {
    const J = jejakRef.current; if (J[0].route === id && J.length === 1) { const g = tabEl.current[id]?.querySelector('.a-gulir'); if (g && g.scrollTop > 0) g.scrollTo({ top: 0, behavior: tenang() ? 'auto' : 'smooth' }); return; }
    navigate(id, {}, { dari: null });
  };
  return (
    <Ctx.Provider value={nilai}>
      <div className={`a-hp${lebar ? ' a-lebaran' : ''}`} ref={akar}>
        <div className="a-belakang" ref={belakang}>
          {lebar && !kunciAtas && <Samping menu={menu} kini={tabDari?.(teratas.route) || dasar.route} pilih={pilihTab} kaki={kakiSamping} />}
          <div className="a-tumpuk" ref={tumpuk}>
            {hidup.map(id => <LapisTab key={id} id={id} daftar={tabEl} aktif={dasar.route === id && jejak.length === 1} terlihat={dasar.route === id || bayang === id}>{isiLayar(id, dasar.route === id ? dasar.params : {})}</LapisTab>)}
            {semua.map(({ x, cara }) => <LapisDorong key={x.k} x={x} urus={urus} pergi={cara === 'tunggu' ? null : cara} aktif={!cara && x.k === teratas.k}>{isiLayar(x.route, x.params)}</LapisDorong>)}
          </div>
          {!lebar && <Bilah tabs={tabs} kini={tabDari?.(dasar.route) || dasar.route} pilih={pilihTab} elRef={bilah} />}
        </div>
        <div className="a-lapis" ref={lapisRef} />
        <canvas className="a-rayakan" ref={kv} aria-hidden="true" />
        <div className="a-kabar" role="status" ref={kabarRef} />
        {children}
      </div>
    </Ctx.Provider>
  );
}

// ─── Lembar: dari bawah di HP, di tengah di laptop. Isinya boleh fungsi yang menerima { tutup } ───
const lukisLembar = (el, tirai, lebar, latar) => v => {
  if (lebar) { el.style.transform = `translate3d(-50%,calc(-50% + ${(v * 70).toFixed(1)}px),0) scale(${(1 - Math.max(0, v) * .04).toFixed(4)})`; el.style.opacity = jepit(1 - v, 0, 1).toFixed(3); } else el.style.transform = `translate3d(0,${(Math.max(v, -.06) * el.offsetHeight).toFixed(1)}px,0)`;
  if (tirai) tirai.style.opacity = jepit(1 - v, 0, 1); latar(1 - v);
};
// Lembar yang hilang karena datanya berubah (misalnya baru dihapus) tetap pergi dengan halus: salinannya yang turun, lalu dibuang
function sisaLembar(asli, lapis, dari, lebar, latar) {
  const c = asli.cloneNode(true), atas = asli.querySelector('.a-gulir-lembar')?.scrollTop || 0, K = asli.querySelectorAll('canvas');
  c.querySelectorAll('canvas').forEach((k, i) => { try { k.getContext('2d').drawImage(K[i], 0, 0); } catch { /* biarkan kosong */ } });
  c.querySelectorAll('iframe,video,audio').forEach(e => e.remove()); c.querySelectorAll('[id]').forEach(e => e.removeAttribute('id')); c.classList.add('a-pergi', 'a-sisa'); c.inert = true; c.setAttribute('aria-hidden', 'true');
  queueMicrotask(() => {
    if (asli.isConnected || !lapis.isConnected) return latar(0); lapis.appendChild(c); const g = c.querySelector('.a-gulir-lembar'); if (g) g.scrollTop = atas;
    const x = new Nilai(dari, lukisLembar(c.querySelector('.a-lembar'), c.querySelector('.a-tirai'), lebar, o => { if (!penutup.length) latar(o); })); x.ambang = .03; x.set(dari); x.ke(1.04, 'lembut').then(() => { c.remove(); if (!penutup.length) latar(0); });
  });
}
export function Lembar({ onTutup, penuh = false, besar = false, judul, ket, kunci = false, children, kelas = '' }) {
  const R = useRangka(), bungkus = useRef(null), L = useRef(null), tirai = useRef(null), sc = useRef(null), n = useRef(null), mati = useRef(false), lepasDaftar = useRef(null), selesai = useRef(onTutup); selesai.current = onTutup;
  const tutup = useCallback((v = 0) => {
    // Dilepas dari daftar begitu mulai menutup, supaya Esc dan tombol kembali berikutnya mengenai lembar di bawahnya
    if (mati.current) return Promise.resolve(); mati.current = true; lepasDaftar.current?.(); bungkus.current?.classList.add('a-pergi'); const h = L.current?.offsetHeight || 1;
    if (!n.current) { selesai.current?.(); return Promise.resolve(); }
    n.current.ambang = .03; // begitu keluar dari layar, yang di bawahnya langsung bisa disentuh
    return n.current.ke(1.04, 'lembut', (typeof v === 'number' ? v : 0) / h).then(() => { selesai.current?.(); });
  }, []);
  const lapis = R?.lapis;
  useLayoutEffect(() => {
    if (!lapis || !L.current) return; const el = L.current, lebar = lebarKini(), blk = R.belakang.current;
    const latar = o => { if (!penuh || lebar || !blk) return; const t = jepit(o, 0, 1), sudut = t < .02 ? '' : t < .35 ? '12px' : t < .7 ? '22px' : '30px'; blk.style.transform = t ? `translate3d(0,${(t * 12).toFixed(1)}px,0) scale(${(1 - t * .065).toFixed(4)})` : ''; if (blk.style.borderRadius !== sudut) blk.style.borderRadius = sudut; }; // sudutnya berubah bertahap, karena melukis ulang tiap gambar berat di HP lama
    const x = new Nilai(1, lukisLembar(el, tirai.current, lebar, latar)), asli = bungkus.current;
    x.ambang = .0006; n.current = x; x.set(1); x.ke(0, 'lembut').then(() => { if (lebar && !mati.current) el.style.opacity = ''; });
    const h = () => el.offsetHeight || 1, g = { gerak: d => x.set(d > 0 ? d / h() : karet(d, 60) / h()), lepas: (d, v) => { if (d + lempar(v) * .6 > h() * .38 && !kunci) tutup(v); else x.ke(0, 'lembut', v / h()); } };
    if (!lebar) { const gg = el.querySelector('.a-gagang'); if (gg) seret(gg, { sumbu: 'y', akar: R.akar.current, ambang: 3, gerak: e => g.gerak(e.dy), lepas: e => g.lepas(e.dy, e.vy) }); if (sc.current) tarikBawah(sc.current, { boleh: e => !(e.target.closest && e.target.closest('[data-tahan],input[type=range],textarea')), gerak: g.gerak, lepas: g.lepas }); }
    const lepas = lepasDaftar.current = daftarPenutup(() => { if (!kunci) tutup(); }); if (blk) blk.inert = true; const dulu = document.activeElement; el.focus({ preventScroll: true });
    return () => { lepas(); if (mati.current) latar(0); else sisaLembar(asli, lapis, x.x, lebar, latar); if (blk && !penutup.length) blk.inert = false; if (dulu?.isConnected) dulu.focus?.({ preventScroll: true }); };
  }, [lapis]);
  if (!lapis) return null;
  const api = { tutup };
  return createPortal(
    <div className={`a-bungkus-lembar ${kelas}`} ref={bungkus}>
      <div className="a-tirai" ref={tirai} onClick={() => !kunci && tutup()} />
      <div className={`a-lembar${penuh ? ' a-penuh' : ''}${besar ? ' a-besar' : ''}`} role="dialog" aria-modal="true" aria-label={typeof judul === 'string' ? judul : undefined} tabIndex={-1} ref={L}>
        {!kunci && <button type="button" className="a-gagang" aria-label="Tutup" onClick={() => tutup()} tabIndex={-1} />}
        {!kunci && <button type="button" className="a-bulat a-tutup-lembar" aria-label="Tutup" onClick={() => tutup()}><Ik n="tutup" u={20} /></button>}
        <div className="a-gulir-lembar" ref={sc}>
          {judul && <div className="a-kepala-lembar"><h2>{judul}</h2>{ket && <p>{ket}</p>}</div>}
          {typeof children === 'function' ? children(api) : children}
        </div>
      </div>
    </div>, lapis);
}

// Tanya dulu untuk hal yang tidak bisa dibatalkan
export function Tanya({ judul, ket, ya = 'Lanjut', tidak = 'Batal', bahaya = false, onYa, onTutup, children }) {
  const [sibuk, setSibuk] = useState(false);
  return (
    <Lembar judul={judul} ket={ket} onTutup={onTutup}>
      {({ tutup }) => <>
        {children}
        <div className="a-isi-kaki">
          <button type="button" className={`a-tmb a-lebar ${bahaya ? 'a-bahaya' : 'a-utama'}`} disabled={sibuk} onClick={async () => { setSibuk(true); try { await onYa(); tutup(); } finally { setSibuk(false); } }}>{sibuk ? 'Sebentar...' : ya}</button>
          <button type="button" className="a-tmb a-polos a-lebar" onClick={() => tutup()}>{tidak}</button>
        </div>
      </>}
    </Lembar>
  );
}
