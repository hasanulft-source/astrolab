// Semua bentuk soal. Tiap bentuk menerima { q, j, ubah }: soal, jawaban sekarang, dan pengubahnya (undefined = belum dijawab).
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { B, Bunyi, Detak, Nilai, getar, jeda, jepit, kotakDi, koma, lempar, seret, tenang } from '../pegas';
import { Cap, rapat } from '../dasar';
import { Ik } from '../ikon';
import { Lembar } from '../rangka';
import { HURUF, bacaAngka } from '../../utils/kuis-nilai';
import { evalExcelFormula } from '../../utils/rumus-coba';
import { KerjakanTabel } from './tabel';

const rapiAngka = (v, langkah = 1) => { const d = String(langkah).includes('.') ? String(langkah).split('.')[1].length : 0; return koma(v, d); };
export const acakTetap = (n, benih) => { let h = 2166136261; for (const c of String(benih)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; const r = () => ((h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0) / 4294967296), a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const k = Math.floor(r() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } if (n > 1 && a.every((x, i) => x === i)) a.push(a.shift()); return a; };

// ─── Gambar yang bisa dibuka penuh dan dicubit ───
export function Foto({ src, alt = 'Gambar soal', className = 'a-gambar-soal' }) {
  const [buka, setBuka] = useState(false);
  return <><button type="button" className={className} onClick={() => setBuka(true)} aria-label={`Perbesar ${alt.toLowerCase()}`}><img src={src} alt={alt} draggable="false" /><span className="a-bulat"><Ik n="besar" u={19} /></span></button>{buka && <FotoPenuh src={src} alt={alt} onTutup={() => setBuka(false)} />}</>;
}
export function FotoPenuh({ src, alt, onTutup }) {
  const el = useRef(null);
  useEffect(() => {
    const im = el.current, w = im.parentElement, P = new Map(), S = { s: 1, x: 0, y: 0 }; let a = null, tk = 0; const tulis = () => { im.style.transform = `translate3d(${S.x}px,${S.y}px,0) scale(${S.s})`; };
    const jepitS = () => { const mx = Math.max(0, (im.offsetWidth * S.s - w.clientWidth) / 2), my = Math.max(0, (im.offsetHeight * S.s - w.clientHeight) / 2); S.x = jepit(S.x, -mx, mx); S.y = jepit(S.y, -my, my); };
    const mulai = e => { P.set(e.pointerId, [e.clientX, e.clientY]); try { w.setPointerCapture(e.pointerId); } catch { /* jari sudah lepas */ } const q = [...P.values()]; a = { q, ...S, j: q[1] ? Math.hypot(q[0][0] - q[1][0], q[0][1] - q[1][1]) : 0 }; if (P.size === 1) { const n = Date.now(); if (n - tk < 300) { S.s = S.s > 1.1 ? 1 : 2.4; S.x = S.y = 0; im.style.transition = 'transform .25s'; tulis(); setTimeout(() => { im.style.transition = ''; }, 260); } tk = n; } };
    const gerak = e => { if (!P.has(e.pointerId) || !a) return; P.set(e.pointerId, [e.clientX, e.clientY]); const q = [...P.values()]; if (q[1] && a.j) S.s = jepit(a.s * Math.hypot(q[0][0] - q[1][0], q[0][1] - q[1][1]) / a.j, 1, 5); S.x = a.x + q[0][0] - a.q[0][0]; S.y = a.y + q[0][1] - a.q[0][1]; if (S.s <= 1.02) { S.x = 0; S.y = 0; } jepitS(); tulis(); };
    const lepas = e => { P.delete(e.pointerId); const q = [...P.values()]; a = q.length ? { q, ...S, j: 0 } : null; }, roda = e => { e.preventDefault(); S.s = jepit(S.s * (e.deltaY < 0 ? 1.15 : .87), 1, 5); jepitS(); tulis(); };
    w.addEventListener('pointerdown', mulai); w.addEventListener('pointermove', gerak); w.addEventListener('pointerup', lepas); w.addEventListener('pointercancel', lepas); w.addEventListener('wheel', roda, { passive: false });
    return () => { w.removeEventListener('pointerdown', mulai); w.removeEventListener('pointermove', gerak); w.removeEventListener('pointerup', lepas); w.removeEventListener('pointercancel', lepas); w.removeEventListener('wheel', roda); };
  }, []);
  return <Lembar penuh besar onTutup={onTutup} kelas="a-lembar-foto">{() => <div className="a-foto-penuh" data-tahan=""><img ref={el} src={src} alt={alt} draggable="false" /></div>}</Lembar>;
}
export function Tabel({ isi, huruf = true, sorot }) {
  const B_ = (Array.isArray(isi) ? isi : Object.values(isi || {})).map(r => (Array.isArray(r) ? r : Object.values(r || {}))); if (!B_.length) return null;
  const n = Math.max(...B_.map(r => r.length)), angka = v => v !== '' && v !== null && v !== undefined && !Number.isNaN(Number(String(v).replace(',', '.')));
  const kolomAngka = Array.from({ length: n }, (_, k) => B_.length > 1 && B_.slice(1).every(r => angka(r[k])));
  return <div className={'a-tabel-soal' + (huruf ? '' : ' a-polos-tabel')} data-tahan=""><table>{huruf && <thead><tr><th aria-hidden="true" />{Array.from({ length: n }, (_, i) => <th key={i} scope="col">{String.fromCharCode(65 + i)}</th>)}</tr></thead>}<tbody>{B_.map((r, i) => <tr key={i}>{huruf && <th scope="row">{i + 1}</th>}{Array.from({ length: n }, (_, k) => { const v = r[k] ?? '', a = String.fromCharCode(65 + k) + (i + 1); return <td key={k} className={`${i === 0 ? 'a-kepala-tabel' : ''}${(i > 0 ? angka(v) : kolomAngka[k]) ? ' a-angka' : ''}${sorot?.has(a) ? ' a-sorot' : ''}`}>{String(v)}</td>; })}</tr>)}</tbody></table></div>;
}

// ─── Troli yang berjalan dengan percepatan pilihan siswa. Semua pilihan dijalankan apa adanya, jadi jawabannya tidak bocor. ───
function Adegan({ q, pilih }) {
  const s = useRef(null), no = useRef(0), X0 = 62, { massa = 2, gaya = 6, a = [] } = q.adegan, lari = useRef(false);
  const letak = x => { const e = s.current; if (!e) return; e.querySelector('.a-gerobak').setAttribute('transform', `translate(${x.toFixed(1)} 0)`); const r = (x - X0) / 11 * 57.3; e.querySelectorAll('.a-roda').forEach((k, i) => k.setAttribute('transform', `rotate(${r.toFixed(1)} ${i ? 21 : -21} 98)`)); };
  useEffect(() => {
    if (!lari.current) { lari.current = true; return; } if (pilih === undefined) return; const giliran = ++no.current, T = s.current.querySelector('.a-tilas'); T.innerHTML = ''; letak(X0); if (tenang()) return; const v = Number(a[pilih]) || 0, skala = 124 / Math.max(1, ...a.map(Number)); let t = 0, tik = 0;
    Detak.tambah(dt => { if (giliran !== no.current || !s.current?.isConnected) return false; t += dt; tik += dt; const x = X0 + .5 * v * skala * t * t; if (tik >= .2) { tik = 0; if (x < 345) T.insertAdjacentHTML('beforeend', `<circle cx="${x.toFixed(1)}" cy="138" r="3.6"/>`); } letak(x); if (x > 410 || t > 2.8) { const dari = x > 410 ? -60 : x, n = new Nilai(dari, letak); n.ambang = .3; n.set(dari); n.ke(X0, 'lembut'); return false; } });
  }, [pilih]);
  return <svg className="a-adegan" ref={s} viewBox="0 0 350 148" role="img" aria-label={`Troli ${massa} kg ditarik gaya ${gaya} newton ke kanan`}><g stroke="var(--alur)" strokeLinecap="round"><path d="M14 113H336" strokeWidth="8" />{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${25 + i * 30} 122v${i % 5 ? 4 : 8}`} strokeWidth="2.5" />)}</g><g className="a-tilas" fill="var(--petrol-3)" /><g className="a-gerobak" transform="translate(62 0)"><rect x="-38" y="66" width="76" height="28" rx="10" fill="var(--petrol-5)" /><rect x="-22" y="34" width="44" height="34" rx="9" fill="var(--amber)" /><text y="56" textAnchor="middle" style={{ font: '700 14px var(--judul)', fill: '#2c1a00' }}>{koma(massa, 2).replace(/,?0+$/, '')} kg</text>{[-21, 21].map(x => <g key={x} className="a-roda"><circle cx={x} cy="98" r="11" fill="var(--tinta)" /><path d={`M${x} 91v14M${x - 7} 98h14`} stroke="var(--alur)" strokeWidth="2.4" /></g>)}<path d="M46 80h46m-11 -10l11 10l-11 10" fill="none" stroke="var(--karang)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /><text x="68" y="62" textAnchor="middle" style={{ font: '700 15px var(--judul)', fill: 'var(--karang-t)' }}>{gaya} N</text></g></svg>;
}

// ─── Pilihan ganda dan pilih beberapa ───
// kunci = sudah diperiksa (latihan): pilihan yang benar ditandai dan tidak bisa diubah lagi
const tanda = (kunci, benar, pilih) => (!kunci ? (pilih ? ' a-pilih' : '') : benar ? ' a-betul' : pilih ? ' a-luput' : ' a-redup');
function Pilih({ q, j, ubah, kunci }) {
  return <>{q.adegan?.jenis === 'troli' && <Adegan q={q} pilih={j} />}{(q.opsi || []).map((o, i) => <button type="button" key={i} className={'a-opsi' + tanda(kunci, i === q.jawaban, j === i)} aria-pressed={j === i} disabled={kunci} onClick={() => ubah(i)}><span className="a-huruf">{kunci && i === q.jawaban ? <Ik n="cek" u={20} /> : kunci && j === i ? <Ik n="tutup" u={20} /> : HURUF[i]}</span><span>{rapat(o)}</span></button>)}</>;
}
function Beberapa({ q, j, ubah, kunci }) {
  const J = j || [];
  return <><p className="a-petunjuk-soal">Pilih semua yang benar.</p>{(q.opsi || []).map((o, i) => { const y = J.includes(i); return <button type="button" key={i} role="checkbox" aria-checked={y} className={'a-opsi a-banyak' + tanda(kunci, (q.jawaban || []).includes(i), y)} disabled={kunci} onClick={() => { const n = y ? J.filter(x => x !== i) : [...J, i]; ubah(n.length ? n : undefined); }}><span className="a-huruf">{y ? <Ik n="cek" u={20} /> : null}</span><span>{rapat(o)}</span></button>; })}</>;
}

// ─── Benar atau salah: kartunya dilempar ke kanan atau ke kiri ───
function BenarSalah({ q, j, ubah }) {
  const k = useRef(null), J = useRef(j), putusR = useRef(null); J.current = j; const cap = x => { const e = k.current; if (!e) return; e.querySelector('.a-cap-ya').style.opacity = jepit(x / 90, 0, 1); e.querySelector('.a-cap-tidak').style.opacity = jepit(-x / 90, 0, 1); }, dasar = () => (J.current === undefined || J.current === null ? 0 : J.current === 0 ? 99 : -99);
  putusR.current = (benar, vx = 0) => { const b = B(k.current); getar(12); Bunyi.letup(); cap(benar ? 99 : -99); b.ke({ x: (benar ? 1 : -1) * 460, r: (benar ? 1 : -1) * 22 }, 'lembut', { x: vx }); jeda(tenang() ? 0 : 230).then(() => { if (k.current) b.set({ x: 0, r: 0, y: 30, s: .9, o: 0 }).ke({ y: 0, s: 1, o: 1 }, 'lenting'); }); ubah(benar ? 0 : 1); };
  useEffect(() => { cap(dasar()); return seret(k.current, { sumbu: 'x', akar: k.current.parentElement, gerak: g => { B(k.current).set({ x: g.dx, r: g.dx * .055, y: Math.abs(g.dx) * .04 }); cap(g.dx); }, lepas: g => { const x = g.dx + lempar(g.vx) * .7; if (Math.abs(x) > 130) putusR.current(x > 0, g.vx); else { B(k.current).ke({ x: 0, r: 0, y: 0 }, 'lenting', { x: g.vx }); cap(dasar()); } } }); }, []);
  return <><div className="a-geser-area" data-tahan=""><div className="a-kartu-geser a-alas" /><div className="a-kartu-geser" ref={k} tabIndex={0} aria-label={`${q.pertanyaan} Geser kanan untuk benar, kiri untuk salah`} onKeyDown={e => { if (e.key === 'ArrowRight') putusR.current(true); if (e.key === 'ArrowLeft') putusR.current(false); }}><span className="a-cap-geser a-cap-ya">Benar</span><span className="a-cap-geser a-cap-tidak">Salah</span><i /><p className={q.pertanyaan.length > 130 ? 'a-kecil' : ''}>{rapat(q.pertanyaan)}</p><small>Geser kanan kalau benar, kiri kalau salah</small></div></div>
    <div className="a-dua-tombol"><button type="button" className="a-tmb a-lembut" aria-pressed={j === 1} onClick={() => putusR.current(false)}>Salah</button><button type="button" className="a-tmb a-lembut" aria-pressed={j === 0} onClick={() => putusR.current(true)}>Benar</button></div></>;
}

// ─── Memasangkan dengan tali ───
function Tali({ q, j, ubah }) {
  const T = useRef(null), svg = useRef(null), S = useRef({ ikat: {}, tali: {}, pilih: null }), f = useRef(ubah); f.current = ubah;
  const kiri = q.kiri || [], kanan = q.kanan || [], boleh = new Set((q.jawaban || [])).size < (q.jawaban || []).length;
  useEffect(() => {
    const el = T.current, sv = svg.current, s = S.current; s.ikat = { ...(j || {}) }; s.tali = {};
    const btn = (jenis, i) => el.querySelector(`[data-${jenis}="${i}"]`), ujung = b => { const r = kotakDi(b, el); return b.dataset.k !== undefined ? [r.x + r.w, r.y + r.h / 2] : [r.x, r.y + r.h / 2]; };
    const jalur = (a, z, l) => `M${a[0]} ${a[1]}Q${(a[0] + z[0]) / 2} ${(a[1] + z[1]) / 2 + l} ${z[0]} ${z[1]}`;
    const garis = w => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); for (const [k, v] of [['fill', 'none'], ['stroke', w], ['stroke-width', 5], ['stroke-linecap', 'round']]) p.setAttribute(k, v); sv.append(p); return p; };
    const segar = () => { el.querySelectorAll('[data-k]').forEach(b => b.classList.toggle('a-ikat', s.ikat[b.dataset.k] !== undefined)); const P = new Set(Object.values(s.ikat)); el.querySelectorAll('[data-a]').forEach(b => b.classList.toggle('a-ikat', P.has(+b.dataset.a))); };
    const lepas = k => { s.tali[k]?.remove(); delete s.tali[k]; delete s.ikat[k]; segar(); }, kirim = () => f.current(Object.keys(s.ikat).length ? { ...s.ikat } : undefined);
    const hubung = (k, a, v = 900) => { if (!boleh) for (const i in s.ikat) if (s.ikat[i] === a && +i !== k) lepas(+i); if (s.tali[k]) lepas(k); s.ikat[k] = a; const p = garis('var(--petrol-4)'), n = new Nilai(6, x => { const A = btn('k', k), Z = btn('a', a); if (A && Z) p.setAttribute('d', jalur(ujung(A), ujung(Z), x)); }); n.ambang = .05; n.set(6); n.ke(9, 'riang', v); s.tali[k] = p; segar(); if (v) { getar([8, 30, 6]); Bunyi.petik([262, 294, 330, 392, 440, 494, 523, 587][k % 8]); kirim(); } };
    const gambarUlang = () => { for (const k in s.tali) { const A = btn('k', k), Z = btn('a', s.ikat[k]); if (A && Z) s.tali[k].setAttribute('d', jalur(ujung(A), ujung(Z), 9)); } };
    const awal = requestAnimationFrame(() => { for (const k in s.ikat) hubung(+k, s.ikat[k], 0); }), ro = new ResizeObserver(gambarUlang); ro.observe(el);
    let g0 = null; const cari = (x, y, ka) => [...el.querySelectorAll(ka ? '[data-a]' : '[data-k]')].find(b => { const r = kotakDi(b, el); return x > r.x - 22 && x < r.x + r.w + 22 && y > r.y - 7 && y < r.y + r.h + 7; });
    const batal = seret(el, { sumbu: 'xy', akar: el, ambang: 6,
      mulai: m => { const b = m.asal.closest('button'); if (!b) return false; const ki = b.dataset.k !== undefined; if (ki) lepas(+b.dataset.k); g0 = { b, ki, a: ujung(b), p: garis('var(--amber)'), t: null }; },
      gerak: g => { const t = cari(g.x, g.y, g0.ki); if (t !== g0.t) { g0.t?.classList.remove('a-incar'); t?.classList.add('a-incar'); if (t) { getar(5); Bunyi.tik(); } g0.t = t; } const z = t ? ujung(t) : [g.x, g.y], p = Math.hypot(z[0] - g0.a[0], z[1] - g0.a[1]); g0.p.setAttribute('d', jalur(g0.a, z, Math.max(0, 46 - p * .22) + jepit(g.vy * -.012, -16, 16))); },
      lepas: () => { g0.p.remove(); const t = g0.t; t?.classList.remove('a-incar'); if (t) hubung(+(g0.ki ? g0.b : t).dataset.k, +(g0.ki ? t : g0.b).dataset.a); else kirim(); g0 = null; } });
    const ketuk = e => { const b = e.target.closest('button'); if (!b || !el.contains(b)) return; const p = s.pilih; if (p && p !== b && (p.dataset.k === undefined) !== (b.dataset.k === undefined)) { const k = p.dataset.k !== undefined ? p : b, a = k === p ? b : p; p.classList.remove('a-incar'); s.pilih = null; hubung(+k.dataset.k, +a.dataset.a); } else { p?.classList.remove('a-incar'); s.pilih = p === b ? null : b; s.pilih?.classList.add('a-incar'); } };
    el.addEventListener('click', ketuk); return () => { cancelAnimationFrame(awal); ro.disconnect(); batal(); el.removeEventListener('click', ketuk); };
  }, []);
  return <><p className="a-petunjuk-soal">Tarik tali dari kiri ke pasangannya.</p><div className="a-tali" ref={T} data-tahan=""><svg aria-hidden="true" ref={svg} /><div>{kiri.map((k, i) => <button type="button" key={i} className="a-ki" data-k={i}>{rapat(k)}</button>)}</div><div>{kanan.map((k, i) => <button type="button" key={i} className="a-ka" data-a={i}>{rapat(k)}</button>)}</div></div></>;
}

// ─── Mengurutkan ───
function Urut({ q, j, ubah, benih = '' }) {
  const U = useRef(null), f = useRef(ubah); f.current = ubah; const awal = useMemo(() => (Array.isArray(j) && j.length === (q.urutan || []).length ? j : acakTetap((q.urutan || []).length, q.id + benih)), []), [susun, setSusun] = useState(awal);
  useEffect(() => {
    const el = U.current, semua = () => [...el.children], simpan = L => { const s = L.map(l => +l.dataset.x); setSusun(s); f.current(s); }; let a = null;
    return seret(el, { sumbu: 'xy', akar: el, ambang: 5, mulai: s => { const li = s.asal.closest('li'); if (!li) return false; const L = semua(), h = li.offsetHeight + 10; a = { li, L, i: L.indexOf(li), ke: L.indexOf(li), h }; li.classList.add('a-angkat'); B(li).ke({ s: 1.035, r: -1.2 }, 'cepat'); getar(10); Bunyi.letup(); },
      gerak: g => { B(a.li).set({ y: g.dy, x: g.dx * .12 }); const ke = jepit(Math.round(a.i + g.dy / a.h), 0, a.L.length - 1); if (ke !== a.ke) { a.ke = ke; getar(6); Bunyi.tik(); a.L.forEach((l, i) => { if (l === a.li) return; const d = i > a.i && i <= ke ? -a.h : i < a.i && i >= ke ? a.h : 0; B(l).ke({ y: d }, 'lembut'); }); } },
      lepas: g => { const { li, L, i, ke, h } = a, sisa = B(li).p.y - (ke - i) * h; L.forEach(l => { if (l !== li) { B(l).lupa(); l.style.transform = ''; } }); const N = L.filter(l => l !== li); N.splice(ke, 0, li); B(li).set({ y: sisa, s: 1.035, r: -1.2 }); requestAnimationFrame(() => B(li).ke({ y: 0, x: 0, s: 1, r: 0 }, 'lenting', { y: g.vy }).then(() => li.classList.remove('a-angkat'))); simpan(N); a = null; } });
  }, []);
  const pindah = (i, d) => { const n = i + d; if (n < 0 || n >= susun.length) return; const s = [...susun];[s[i], s[n]] = [s[n], s[i]]; setSusun(s); ubah(s); requestAnimationFrame(() => U.current?.children[n]?.focus()); };
  return <><p className="a-petunjuk-soal">Tahan lalu geser untuk mengurutkan.</p><ol className="a-urut" ref={U} data-tahan="">{susun.map((x, i) => <li key={x} data-x={x} tabIndex={0} aria-label={`${q.urutan[x]}, urutan ${i + 1}. Tekan panah untuk memindah`} onKeyDown={e => { if (e.key === 'ArrowUp') { e.preventDefault(); pindah(i, -1); } if (e.key === 'ArrowDown') { e.preventDefault(); pindah(i, 1); } }}><span className="a-no">{i + 1}</span><span>{rapat(q.urutan[x])}</span><Ik n="pegang" u={22} /></li>)}</ol></>;
}

// ─── Menggambar grafik: tiap titik ditarik ke nilainya ───
function Grafik({ q, j, ubah }) {
  const s = useRef(null), T = q.titik || [], xs = T.map(p => bacaAngka(p.x)), xAngka = xs.every(x => x !== null), langkah = Number(q.langkah) || 1, maks = Number(q.maksY) || Math.max(langkah, ...T.map(p => bacaAngka(p.y) || 0)), min = Number(q.minY) || 0;
  const L = 48, R = 326, A = 12, Z = 250, xMin = xAngka ? Math.min(0, ...xs) : 0, xMaks = xAngka ? Math.max(...xs) : 1, X = k => (xAngka ? L + (xs[k] - xMin) / (xMaks - xMin || 1) * (R - L - 14) + (Math.min(...xs) > 0 ? 0 : 0) : L + (k + .5) / T.length * (R - L)), Y = v => Z - (v - min) / (maks - min || 1) * (Z - A);
  const [v, setV] = useState(() => ({ ...(j || {}) })), V = useRef(v), n = useRef([]), f = useRef(ubah); f.current = ubah; V.current = v; const [pegang, setPegang] = useState(null);
  const lengkap = T.every((_, k) => typeof v[k] === 'number');
  useLayoutEffect(() => { n.current = T.map((_, k) => { const x = new Nilai(v[k] ?? min, a => { const g = s.current?.querySelector(`[data-t="${k}"]`); if (g) g.setAttribute('transform', `translate(${X(k)} ${Y(a)})`); sambung(); }); x.ambang = maks / 4000; x.set(v[k] ?? min); return x; }); sambung(); }, []);
  function sambung() { const p = s.current?.querySelector('.a-garis-grafik'); if (p && n.current.length === T.length) p.setAttribute('points', n.current.map((x, k) => [X(k), Y(x.x), k]).filter(([, , k]) => typeof V.current[k] === 'number').sort((a, b) => a[0] - b[0]).map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')); }
  useEffect(sambung, [v]);
  const taruh = (k, y, kirim) => { const a = jepit(Math.round(y / langkah) * langkah, min, maks), b = +a.toFixed(6); if (V.current[k] !== b) { getar(6); Bunyi.tik(); const N = { ...V.current, [k]: b }; V.current = N; setV(N); } n.current[k].ke(b, 'cepat'); if (kirim) f.current({ ...V.current }); };
  useEffect(() => { let k = -1; const ke = g => { const r = s.current.clientWidth / 340; return { x: g.x / r, y: min + (Z - (g.y / r - 18)) / (Z - A) * (maks - min) }; }; return seret(s.current, { sumbu: 'xy', ambang: 0, akar: s.current, mulai: g => { const p = ke(g); k = T.reduce((b, _, i) => (Math.abs(X(i) - p.x) < Math.abs(X(b) - p.x) ? i : b), 0); setPegang(k); taruh(k, p.y); }, gerak: g => taruh(k, ke(g).y), lepas: g => { taruh(k, ke(g).y, true); n.current[k].ke(V.current[k], 'lenting'); setPegang(null); } }); }, []);
  const garis = [], tiap = langkah * ([1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find(k => (maks - min) / (langkah * k) <= 10.001) || Math.ceil((maks - min) / langkah / 10));
  for (let v = min; v <= maks + tiap * 1e-6; v += tiap) garis.push(+v.toFixed(6));
  return <><svg className="a-grafik-soal" ref={s} viewBox="0 -18 340 316" data-tahan="" role="group" aria-label={`Grafik ${q.sumbuY || 'y'} terhadap ${q.sumbuX || 'x'}`}>
    {garis.map((g, i) => <g key={i}><line x1={L} x2={R} y1={Y(g)} y2={Y(g)} stroke="var(--garis)" strokeWidth={i ? 1 : 2} /><text x={L - 12} y={Y(g) + 4} textAnchor="end">{rapiAngka(g, tiap % 1 ? .1 : 1)}</text></g>)}
    {T.map((p, k) => <g key={k}><line y1={A} y2={Z} x1={X(k)} x2={X(k)} stroke="var(--garis)" /><text x={X(k)} y={Z + 20} textAnchor="middle">{String(p.x).replace('.', ',')}</text></g>)}<line y1={A} y2={Z} x1={L} x2={L} stroke="var(--garis)" strokeWidth="2" />
    <text x={R} y={Z + 41} textAnchor="end">{q.sumbuX}</text><text x={L} y={-5}>{q.sumbuY}</text><polyline className="a-garis-grafik" fill="none" stroke="var(--amber)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    {T.map((p, k) => { const ada = typeof v[k] === 'number'; return <g key={k} data-t={k} tabIndex={0} role="slider" aria-label={`Titik ${p.x}`} aria-valuemin={min} aria-valuemax={maks} aria-valuenow={v[k] ?? min} className={'a-titik-geser' + (pegang === k ? ' a-dipegang' : '')} onKeyDown={e => { const d = { ArrowUp: langkah, ArrowDown: -langkah }[e.key]; if (d) { e.preventDefault(); taruh(k, (V.current[k] ?? min) + d, true); } }}><circle r="24" fill="var(--amber)" opacity={ada ? .2 : .1} /><circle r="12" fill={ada ? 'var(--amber)' : 'var(--latar)'} stroke={ada ? 'var(--latar)' : 'var(--amber)'} strokeWidth="4" /></g>; })}
  </svg><p className="a-petunjuk-soal a-tengah" aria-live="polite">{pegang !== null ? <>{q.sumbuX} {String(T[pegang].x).replace('.', ',')}, {q.sumbuY} <b>{rapiAngka(v[pegang] ?? min, langkah)}</b></> : lengkap ? 'Semua titik sudah kamu taruh. Masih bisa digeser.' : 'Tarik tiap titik ke nilainya.'}</p></>;
}

// ─── Isi angka dengan satuannya ───
function Angka({ q, j, ubah, sendiri }) {
  const a = j?.angka ?? '', s = j?.satuan ?? null, S = q.pilihanSatuan || [], dg = useRef(null), em = useRef(null), lay = useRef(null), minus = (bacaAngka(q.jawabanAngka) || 0) < 0 || q.bolehMinus;
  const kirim = (A, s_) => ubah(A || s_ ? { angka: A, satuan: s_ } : undefined);
  const tekan = n => { if (n === 'x') { if (!a) return; kirim(a.slice(0, -1), s); return; } if (a.replace(/[-,]/g, '').length > 6 || (n === ',' && a.includes(','))) { B(lay.current).set({ x: 9 }).ke({ x: 0 }, 'riang'); Bunyi.salah(); return; } kirim(a + (n === ',' && !a.replace('-', '') ? '0,' : n), s); requestAnimationFrame(() => { const t = dg.current?.lastElementChild; if (t) B(t).set({ y: 34, s: .5, o: 0 }).ke({ y: 0, s: 1, o: 1 }, 'lenting'); }); };
  useEffect(() => { const f = e => { if (e.target.closest?.('input,textarea') || (sendiri && !lay.current?.parentElement.contains(document.activeElement))) return; if (/^[0-9]$/.test(e.key)) tekan(e.key); else if (e.key === ',' || e.key === '.') tekan(','); else if (e.key === 'Backspace') tekan('x'); else if (e.key === '-' && minus) kirim(a.startsWith('-') ? a.slice(1) : '-' + a, s); }; window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f); });
  return <><div className={'a-layar-angka' + (a ? ' a-isi' : '')} aria-live="polite" ref={lay}><span className="a-dg" ref={dg}>{[...a].map((x, i) => <i key={i}>{x === '-' ? '−' : x}</i>)}</span><em ref={em}>{S.length ? s || '' : q.satuan || ''}</em></div>
    {(S.length > 0 || minus) && <div className="a-satuan">{minus && <button type="button" aria-pressed={a.startsWith('-')} onClick={() => kirim(a.startsWith('-') ? a.slice(1) : '-' + a, s)}>± minus</button>}{S.map(x => <button type="button" key={x} aria-pressed={s === x} onClick={() => { kirim(a, x); requestAnimationFrame(() => em.current && B(em.current).set({ x: -14, s: .6, o: 0 }).ke({ x: 0, s: 1, o: 1 }, 'lenting')); }}>{x}</button>)}</div>}
    <div className="a-papan">{[1, 2, 3, 4, 5, 6, 7, 8, 9, ',', 0, 'x'].map(x => <button type="button" key={x} aria-label={x === 'x' ? 'Hapus' : x === ',' ? 'Koma' : undefined} onClick={() => tekan(String(x))}>{x === 'x' ? <Ik n="hapus" u={27} /> : x}</button>)}</div></>;
}

// ─── Perkiraan dengan penggeser ───
function Perkiraan({ q, j, ubah }) {
  const min = Number(q.min) || 0, maks = Number(q.maks) || 100, langkah = Number(q.langkah) || 1, v = typeof j === 'number' ? j : (min + maks) / 2, ada = typeof j === 'number', n = useRef(null);
  return <div className="a-perkiraan"><div className={'a-layar-angka' + (ada ? ' a-isi' : '')} aria-live="polite"><span className="a-dg" ref={n}>{ada ? rapiAngka(v, langkah) : '?'}</span><em>{q.satuan}</em></div><input type="range" className="a-geser-nilai" min={min} max={maks} step={langkah} value={v} data-tahan="" aria-label={`Perkiraan dalam ${q.satuan || 'angka'}`} style={{ '--isi': (v - min) / (maks - min || 1) }} onChange={e => { ubah(+e.target.value); getar(4); Bunyi.tik(); }} onPointerDown={e => { if (!ada) ubah(+e.currentTarget.value); }} /><div className="a-ujung-geser"><span>{rapiAngka(min, langkah)}</span><span>{rapiAngka(maks, langkah)}</span></div></div>;
}

// ─── Tulisan ───
const cegahTempel = e => e.preventDefault();
export function Tumbuh({ nilai, ubah, baris = 5, tempel = true, className = '', ...r }) {
  const el = useRef(null); useLayoutEffect(() => { const e = el.current; if (!e) return; e.style.height = 'auto'; e.style.height = Math.min(420, Math.max(baris * 25 + 28, e.scrollHeight + 2)) + 'px'; }, [nilai]);
  return <textarea ref={el} rows={1} className={'a-isian a-teks-panjang ' + className} value={nilai} onChange={e => ubah(e.target.value)} onPaste={tempel ? undefined : cegahTempel} {...r} />;
}
function Esai({ q, j, ubah }) {
  const t = j || '', kata = t.trim().split(/\s+/).filter(Boolean).length;
  return <><Tumbuh nilai={t} ubah={v => ubah(v || undefined)} baris={6} tempel={false} placeholder="Tulis dengan kalimatmu sendiri" aria-label="Jawaban" /><p className="a-petunjuk-soal a-sebar"><span>{kata} kata</span><span>Dinilai guru</span></p>{(q.rubrik || []).length > 0 && <div className="a-rubrik-siswa"><b>Yang dinilai</b><ul>{q.rubrik.map((r, i) => <li key={i}><Ik n="cek" u={16} />{rapat(r.teks)}<em>{r.poin}</em></li>)}</ul></div>}</>;
}
const LABEL_REFLEKSI = ['Prediksi saya', 'Yang saya observasi', 'Yang salah/bug', 'Pelajaran yang saya ambil'];
export const labelRefleksi = (q, i) => q[`labelKolom${i + 1}`] || LABEL_REFLEKSI[i];
function Refleksi({ q, j, ubah }) {
  const J = { k1: '', k2: '', k3: '', k4: '', ...(j || {}) };
  return <div className="a-refleksi">{['k1', 'k2', 'k3', 'k4'].map((k, i) => <label key={k}><span><i>{J[k].trim() ? <Ik n="cek" u={16} /> : i + 1}</i>{labelRefleksi(q, i)}</span><Tumbuh nilai={J[k]} ubah={v => ubah({ ...J, [k]: v })} baris={2} tempel={false} placeholder="Tulis di sini" /></label>)}</div>;
}

// ─── Informatika ───
export const Kode = ({ teks, bug, pilih, onPilih }) => <div className="a-kode" data-tahan="" role={onPilih ? 'radiogroup' : undefined} aria-label={onPilih ? 'Baris program. Ketuk baris yang salah' : undefined}><div>{String(teks || '').split('\n').map((b, i) => { const isi = <><i>{i + 1}</i><code>{b || ' '}</code></>, c = `${bug === i + 1 ? 'a-bug' : ''}${pilih === i + 1 ? ' a-pilih' : ''}`; return onPilih ? <button type="button" key={i} role="radio" aria-checked={pilih === i + 1} className={c} onClick={() => onPilih(i + 1)}>{isi}</button> : <span key={i} className={c}>{isi}</span>; })}</div></div>;
function Algoritma({ q, j, ubah }) { return <><Kode teks={q.kode} /><p className="a-petunjuk-soal">Jalankan di kepala atau di kertas, lalu tulis keluarannya.</p><Tumbuh nilai={j || ''} ubah={v => ubah(v || undefined)} baris={2} className="a-mono" placeholder="Keluaran program" aria-label="Keluaran program" autoCapitalize="off" autoCorrect="off" spellCheck="false" /></>; }
function CariSalah({ q, j, ubah }) {
  const J = j || {}, baris = String(q.kodeBuggy || '').split('\n');
  return <><p className="a-petunjuk-soal">Ketuk baris yang salah.</p><Kode teks={q.kodeBuggy} pilih={Number(J.baris) || 0} onPilih={b => ubah({ ...J, baris: b, perbaikan: J.perbaikan || (baris[b - 1] || '').trim() })} />{J.baris ? <label className="a-medan a-rapat"><span>Tulis baris {J.baris} yang benar</span><input className="a-isian a-mono" value={J.perbaikan || ''} onChange={e => ubah({ ...J, perbaikan: e.target.value })} autoCapitalize="off" autoCorrect="off" spellCheck="false" /></label> : null}</>;
}
function RumusTabel({ q, j, ubah, kunci }) {
  const [r, setR] = useState(''), [h, setH] = useState(null), hitung = () => { if (r.trim()) setH({ r, ...evalExcelFormula(r.trim().startsWith('=') ? r : '=' + r, q.table || []) }); };
  const isi = [q.headers || [], ...(q.table || [])];
  return <>{(q.table || []).length > 0 && <div className="a-tabel-soal" data-tahan=""><table><thead><tr><th aria-hidden="true" />{(q.headers || isi[1] || []).map((x, i) => <th key={i} scope="col">{String.fromCharCode(65 + i)}<br /><b>{x}</b></th>)}</tr></thead><tbody>{q.table.map((b, i) => <tr key={i}><th scope="row">{i + 1}</th>{b.map((x, k) => <td key={k} className={Number.isNaN(parseFloat(x)) ? '' : 'a-angka'}>{x}</td>)}</tr>)}</tbody></table></div>}
    <form className="a-coba-rumus" onSubmit={e => { e.preventDefault(); hitung(); }}><input className="a-isian a-mono" value={r} onChange={e => setR(e.target.value)} placeholder="Coba rumus, misalnya =SUM(B1:B3)" aria-label="Coba rumus" autoCapitalize="characters" autoCorrect="off" spellCheck="false" /><button type="submit" className="a-tmb a-lembut" disabled={!r.trim()}>Hitung</button></form>
    {h && <p className={'a-hasil-rumus' + (h.error ? ' a-galat' : '')} role="status">{h.error || <>{h.r} menghasilkan <b>{String(h.value)}</b></>}</p>}<Pilih q={q} j={j} ubah={ubah} kunci={kunci} /></>;
}
const TabelLatihan = p => <KerjakanTabel {...p} Pilih={Pilih} />;

const BENTUK = { pg: Pilih, tf: BenarSalah, komplex: Beberapa, pasang: Tali, urut: Urut, grafik: Grafik, angka: Angka, geser: Perkiraan, essay: Esai, refleksi: Refleksi, pseudocode: Algoritma, debug: CariSalah, excel: RumusTabel, sandbox: TabelLatihan };
export const adaBentuk = t => !!BENTUK[t];
// Tempat menjawabnya saja, tanpa pertanyaannya. Dipakai cek singkat di tengah materi. sendiri = papan ketik hanya dipakai kalau isiannya sedang disentuh
export function TempatJawab({ q, ...p }) { const Isi = BENTUK[q.type]; return Isi ? <Isi q={q} {...p} /> : null; }
// Satu soal lengkap: pertanyaan, tabel, gambar, lalu tempat menjawabnya
const SENDIRI = ['pg', 'komplex', 'excel']; // bentuk yang menampilkan kuncinya di tempat
export function Soal({ q, j, ubah, ke, poin, benih, kunci }) {
  const Isi = BENTUK[q.type], tanya = String(q.pertanyaan || q.soal || '');
  return <>{ke && <span className="a-ke">{ke}{poin ? <Cap w="amber">{poin} poin</Cap> : null}</span>}{(q.type !== 'tf' || q.tabel || q.gambar) && <h2 className={tanya.length > 160 ? 'a-panjang' : ''}>{rapat(tanya)}</h2>}{q.tabel && q.type !== 'sandbox' && <Tabel isi={q.tabel} huruf={!q.tabelPolos} />}{q.gambar && <Foto src={q.gambar} />}{Isi ? kunci && !SENDIRI.includes(q.type) ? <div className="a-terkunci" inert><Isi q={q} j={j} ubah={ubah} benih={benih} /></div> : <Isi q={q} j={j} ubah={ubah} benih={benih} kunci={kunci} /> : <p className="a-petunjuk-soal">Bentuk soal ini butuh versi Astrolab yang lebih baru. Tutup lalu buka lagi aplikasinya.</p>}</>;
}
