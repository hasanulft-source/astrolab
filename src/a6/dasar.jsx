// Potongan bersama untuk semua layar baru.
import { Component, Fragment, createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { B, Bunyi, Detak, Nilai, TAU, getar, guling, jepit, muncul, seret, tenang } from './pegas';
import { Ik } from './ikon';
import { useLayar, useRangka } from './rangka';
import { adaPecahan, pecah } from '../utils/pecahan';

const gambar = import.meta.glob('./aset/*.webp', { eager: true, import: 'default', query: '?url' });
export const aset = n => gambar[`./aset/${n}.webp`] || '';

// ─── Tanggal dan angka ───
export const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], HR = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
export const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'], BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
export const awalHari = (d = Date.now()) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
export const bedaHari = (a, b = Date.now()) => Math.round((awalHari(a) - awalHari(b)) / 86400000);
export const tulisTgl = (d, { hari = false, tahun = false, pendek = false } = {}) => { const x = new Date(d); return `${hari ? HARI[x.getDay()] + ', ' : ''}${x.getDate()} ${(pendek ? BLN : BULAN)[x.getMonth()]}${tahun ? ' ' + x.getFullYear() : ''}`; };
export const jamTulis = d => { const x = new Date(d); return `${String(x.getHours()).padStart(2, '0')}.${String(x.getMinutes()).padStart(2, '0')}`; };
export const dekat = (d, kini = Date.now()) => { const n = bedaHari(d, kini); return n === 0 ? 'hari ini' : n === 1 ? 'besok' : n === -1 ? 'kemarin' : n > 1 && n < 7 ? HARI[new Date(d).getDay()] : n < 0 && n > -7 ? `${-n} hari lalu` : tulisTgl(d, { pendek: true }); };
// Angka dan satuannya tetap satu baris (spasi yang tidak bisa dipatahkan)
const padat = s => String(s ?? '').replace(/(\d) (?=(?:°[CFR]?|K|[kcmdµn]?m[²³]?|[kmµ]?g|[mkM]?[JNWVALs]|k?Hz|Pa|mol|cd|kal|km\/jam|m\/s²?|m\/menit|g\/cm³|kg\/m³|J\/\(kg|poin|menit|jam|detik|sekon|siswa|soal|kali|persen)(?![\p{L}]))/gu, '$1\u00a0').replace(/\(([\p{L}]) = (?=\d)/gu, '($1\u00a0=\u00a0').replace(/ × 100%/g, ' ×\u00a0100%');
// Pembagian digambar dengan garis pecahan. Teks "dibagi" di tengahnya hanya untuk pembaca layar dan salinan teks.
// Nama elemennya sendiri, supaya aturan gaya untuk span dan b di sekitarnya tidak ikut mengenainya.
const Pec = ({ a, b }) => <a-pec><a-atas>{susun(a)}</a-atas><a-kata> dibagi </a-kata><a-bawah>{susun(b)}</a-bawah></a-pec>;
// "a =" di depan pecahan, dan tanda baca atau satuan di belakangnya, tidak pernah terpisah ke baris lain
const DEPAN = /(?:(?:^|[ \u00a0(])[^\s=()]{1,4}[ \u00a0][=≈][ \u00a0]|[−–+×=≈][ \u00a0]|[([−]+)$/u, BELAKANG = /^(?:[)\].,;:!?%°]+| (?!(?:dan|di|ke|atau|jadi|itu|sama|lalu|yang|kali|per|tetap|untuk|pada)\b)[\p{L}°][\p{L}/²³°]{0,6}(?=$|[ ).,;]))/u;
function susun(L) {
  const H = [...L], h = []; H.forEach((x, i) => {
    if (typeof x === 'string') { if (x) h.push(x); return; } let a = '', z = '';
    if (typeof h[h.length - 1] === 'string') { const s = h.pop(), m = DEPAN.exec(s); if (m) { a = s.slice(m.index); if (/^[ \u00a0(]/.test(a) && a.length > 1) { h.push(s.slice(0, m.index + 1)); a = a.slice(1); } else if (m.index) h.push(s.slice(0, m.index)); } else h.push(s); }
    if (typeof H[i + 1] === 'string') { const m = BELAKANG.exec(H[i + 1]); if (m) { z = m[0]; H[i + 1] = H[i + 1].slice(z.length); } }
    h.push(a || z ? <a-rekat key={i}>{a}<Pec {...x} />{z}</a-rekat> : <Pec key={i} {...x} />);
  }); return h;
}
// Nama ilmiah ditulis _Felis catus_ di sumbernya dan tampil miring. Garis bawah lain (nama berkas, nama variabel, rumus) tidak disentuh.
const LATIN = /(^|[^\p{L}\d_])_([A-Z][a-z]+(?: [a-z]+)?)_(?![\p{L}\d])/u, miring = t => (LATIN.test(t) ? t.split(LATIN).map((x, i) => (i % 3 === 2 ? <i className="a-latin" key={'l' + i}>{x}</i> : x)) : t);
export const rapat = s => { const t = padat(s); if (!adaPecahan(t)) return miring(t); const L = pecah(t); return L.length === 1 && typeof L[0] === 'string' ? miring(t) : susun(L); };
// Satu baris hitungan dipotong di tiap " = ", untuk baris yang boleh patah tepat sebelum tanda sama dengan
export const potongHitungan = s => { const S = [[]]; for (const x of pecah(padat(s))) { if (typeof x !== 'string') { S.at(-1).push(x); continue; } x.split(' = ').forEach((y, i) => { if (i) S.push([]); if (y) S.at(-1).push(y); }); } return S.map(susun); };
export const kapital = s => (s ? s[0].toUpperCase() + s.slice(1) : '');
export const salamJam = t => { const j = new Date(t).getHours(); return j < 11 ? 'Pagi' : j < 15 ? 'Siang' : j < 18 ? 'Sore' : 'Malam'; };
// Kapan isi bab terbuka: "dibuka besok 07.30". Tanpa tanggal berarti gurunya yang membuka sendiri.
export const tulisBuka = t => (t ? `dibuka ${kapanTenggat(t)}` : 'belum ada tanggal bukanya');
export const kapanTenggat = t => (Number.isFinite(t) && t ? `${dekat(t)} ${jamTulis(t)}` : 'tanpa tenggat');
export const guruSaya = store => { const g = store.fbGuru?.namaDisplay || 'Pak Fatta'; return /^(pak|bu|buk|bapak|ibu)\b/i.test(g) ? g : 'Pak ' + g; };

// ─── Orang ───
const W_MUKA = ['#0f7c8b', '#2f7fc1', '#b86a00', '#7a5bb8', '#c04a32', '#2f7d5b', '#8a4d6e', '#4a6572'];
const hash = s => { let h = 0; for (const c of String(s || '')) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const tanpaGelar = n => String(n || '').split(',')[0]; // "M. Hasanul Fatta, S.Pd." tetap MF, warnanya juga tetap
export const inisial = n => { const p = (tanpaGelar(n) || '?').trim().split(/\s+/).filter(Boolean); return !p.length ? '?' : p.length === 1 ? p[0].slice(0, 2).toUpperCase() : (p[0][0] + p[p.length - 1][0]).toUpperCase(); };
export const warnaMuka = n => W_MUKA[hash(tanpaGelar(n)) % W_MUKA.length];
export function Muka({ nama, u = 44, foto, className = '', style, hidup }) {
  const [rusak, setRusak] = useState(false);
  return <span className={'a-muka ' + className} style={{ '--u': u + 'px', background: warnaMuka(nama), ...style }} aria-hidden="true">{foto && !rusak ? <img src={foto} alt="" draggable="false" onError={() => setRusak(true)} /> : inisial(nama)}{hidup && <i className="a-hadir" />}</span>;
}

// ─── Potongan kecil ───
export const Cap = ({ w, i, children, ...r }) => <span className="a-cap" data-w={w} {...r}>{i && <Ik n={i} u={15} />}{children}</span>;
export const Ubin = ({ n, w, u, gelap, children, style }) => <span className={'a-ubin' + (gelap ? ' a-gelap' : '')} data-w={w} style={u ? { width: u, height: u, ...style } : style}>{n ? <Ik n={n} u={Math.round((u || 44) * .48)} /> : children}</span>;
export function Baris({ kiri, judul, ket, kanan, sela = 58, tumbuh, className = '', style, as, children, ...r }) {
  const T = as || (r.onClick ? 'button' : 'div');
  return <T type={T === 'button' ? 'button' : undefined} className={'a-baris ' + className} data-tumbuh={tumbuh ? '' : undefined} style={{ '--sela': sela + 'px', ...style }} {...r}>
    {kiri || <span />}<span className="a-tulisan">{judul && <b>{judul}</b>}{ket && <small>{ket}</small>}{children}</span>{kanan === undefined ? (r.onClick ? <Ik n="kanan" u={20} /> : <span />) : kanan || <span />}
  </T>;
}
export const Bagian = ({ judul, aksi, onAksi, children, ...r }) => <div className="a-bagian" {...r}><h2>{judul}</h2>{aksi && <button type="button" onClick={onAksi}>{aksi}</button>}{children}</div>;
export const Tmb = ({ gaya = '', i, children, className = '', ...r }) => <button type="button" className={`a-tmb ${gaya.split(' ').filter(Boolean).map(x => 'a-' + x).join(' ')} ${className}`} {...r}>{i && <Ik n={i} u={20} />}{children}</button>;
export const Bulat = ({ n, label, u = 22, className = '', titik, ...r }) => <button type="button" className={'a-bulat ' + className} aria-label={label} title={label} {...r}><Ik n={n} u={u} />{titik && <i className="a-noktah" />}</button>;

export function CincinIsi({ u = 48, isi = 0, tebal = 4, w = 'var(--petrol-4)', dalam = '', dari = 0, className = '' }) {
  const el = useRef(null), n = useRef(null), r = (u - tebal) / 2, k = TAU * r;
  useLayoutEffect(() => { if (!n.current) { n.current = new Nilai(dari, x => { if (el.current) el.current.style.strokeDashoffset = k * (1 - jepit(x, 0, 1)); }); n.current.set(dari); } n.current.ke(jepit(isi, 0, 1), 'berat'); }, [isi]);
  return <span className={'a-cincin ' + className} style={{ '--u': u + 'px' }}><svg width={u} height={u} viewBox={`0 0 ${u} ${u}`} aria-hidden="true"><circle cx={u / 2} cy={u / 2} r={r} fill="none" stroke="var(--alur)" strokeWidth={tebal} /><circle ref={el} className="a-isi" cx={u / 2} cy={u / 2} r={r} fill="none" stroke={w} strokeWidth={tebal} strokeLinecap="round" strokeDasharray={k} strokeDashoffset={k * (1 - dari)} transform={`rotate(-90 ${u / 2} ${u / 2})`} /></svg><span>{dalam}</span></span>;
}
export function Lajur({ isi = 0, pegas = 'berat', className = '', w, style }) {
  const el = useRef(null), n = useRef(null);
  useLayoutEffect(() => { if (!n.current) { n.current = new Nilai(0, x => { if (el.current) el.current.style.transform = `scaleX(${jepit(x, 0, 1).toFixed(4)})`; }); n.current.set(0); } n.current.ke(jepit(isi, 0, 1), pegas); }, [isi]);
  return <div className={'a-lajur ' + className} style={style}><i ref={el} style={{ transform: 'scaleX(0)', background: w }} /></div>;
}
export function Angka({ ke, desimal = 0, lama = 900, akhir = '', dari }) {
  const el = useRef(null), lalu = useRef(dari ?? 0);
  useLayoutEffect(() => { guling(el.current, ke, { dari: lalu.current, desimal, lama, akhir }); lalu.current = ke; }, [ke]);
  return <span ref={el} />;
}
// Pilihan bersekat dengan pil yang meluncur; bisa digeser
export function Sekat({ nama, isi, nilai, ubah, className = '' }) {
  const el = useRef(null), pil = useRef(null), x = useRef(null), kini = useRef(nilai), f = useRef(ubah); f.current = ubah; kini.current = nilai;
  const n = isi.length, w = () => ((el.current?.clientWidth || 8) - 8) / n;
  useLayoutEffect(() => { x.current = new Nilai(0, (v, l) => { const m = jepit(Math.abs(l) / 5000, 0, .16); if (pil.current) pil.current.style.transform = `translate3d(${v.toFixed(1)}px,0,0) scale(${(1 + m).toFixed(3)},${(1 - m).toFixed(3)})`; }); x.current.ambang = .1; const pas = () => x.current.set(kini.current * w()); pas(); const ro = new ResizeObserver(pas); ro.observe(el.current); return () => ro.disconnect(); }, [n]);
  useEffect(() => { x.current?.ke(nilai * w(), 'cepat'); }, [nilai]);
  useEffect(() => seret(el.current, { sumbu: 'x', akar: el.current, gerak: g => x.current.ke(jepit(g.x - 4 - w() / 2, 0, w() * (n - 1)), 'cepat'), lepas: g => { const i = jepit(Math.floor((g.x - 4) / w()), 0, n - 1); if (i === kini.current) x.current.ke(i * w(), 'cepat'); else { getar(6); f.current(i, Math.sign(i - kini.current)); } } }), [n]);
  return <div className={'a-sekat ' + className} role="tablist" aria-label={nama} style={{ '--n': n }} ref={el}><span className="a-pil-sekat" ref={pil} />{isi.map((t, i) => <button type="button" role="tab" key={i} aria-selected={i === nilai} onClick={() => i !== nilai && ubah(i, Math.sign(i - nilai))}>{t}</button>)}</div>;
}
export const Saklar = ({ nyala, ubah, label, ...r }) => <label className="a-saklar"><input type="checkbox" role="switch" checked={!!nyala} onChange={e => { getar(8); Bunyi.tik(); ubah(e.target.checked); }} aria-label={label} {...r} /><i /></label>;

// Baris setelan: ubin, keterangan, saklar
export const BarisSetelan = ({ i, w, judul, ket, children }) => <div className="a-atur-baris"><Ubin n={i} w={w} /><span><b>{judul}</b>{ket && <small>{ket}</small>}</span>{children}</div>;

// ─── Kepala layar ───
export const Kepala = ({ judul, sub, kanan }) => <header className="a-kepala"><div><h1>{judul}</h1>{sub && <p>{sub}</p>}</div>{kanan}</header>;
export function KepalaPulang({ judul = '', kanan, gelap, onPulang, ikon = 'kembali' }) {
  const R = useRangka(), L = useLayar();
  return <header className={'a-kepala-pulang' + (gelap ? ' a-gelap' : '')}>{L.dorong || onPulang ? <button type="button" className="a-bulat" data-pulang="" aria-label="Kembali" onClick={() => (onPulang ? onPulang() : R.kembali())}><Ik n={ikon} u={24} /></button> : <span className="a-bulat a-kosong" />}<b>{judul}</b>{kanan || <span className="a-bulat a-kosong" />}</header>;
}
export const Gulir = ({ children, kaki, className = '', isi = '', gulirRef, ...r }) => <><div className={`a-gulir${kaki ? ' a-ada-kaki' : ''} ${className}`} ref={gulirRef} {...r}><div className={'a-kolom ' + isi}>{children}</div></div>{kaki && <div className="a-kaki"><div className="a-kolom">{kaki}</div></div>}</>;
export const Senyap = ({ gambar: g = 'box_o', raut = 'senang', judul, children, l = 150 }) => <div className="a-senyap"><Maskot jenis={g} raut={raut} l={l} /><h3>{judul}</h3>{children && (typeof children === 'string' ? <p>{children}</p> : children)}</div>;
export const Rangka3 = ({ n = 3 }) => <div className="a-rangka-daftar" aria-hidden="true">{Array.from({ length: n }, (_, i) => <span key={i}><i className="a-rangka" /><i className="a-rangka" style={{ width: '62%' }} /></span>)}</div>;

// Buka tutup dengan tinggi berpegas
export function Lipat({ buka, children }) {
  const el = useRef(null), n = useRef(null), [ada, setAda] = useState(buka); if (buka && !ada) setAda(true);
  useLayoutEffect(() => {
    const e = el.current; if (!e) return; if (!n.current) { n.current = new Nilai(buka ? 1 : 0, x => { if (e.firstElementChild) e.style.height = Math.max(0, x * e.firstElementChild.offsetHeight) + 'px'; }); n.current.ambang = .002; if (buka) { e.style.height = 'auto'; return; } n.current.set(0); }
    n.current.ke(buka ? 1 : 0, 'lembut').then(() => { if (buka) e.style.height = 'auto'; else setAda(false); });
  }, [buka]);
  return <div className="a-lipat" ref={el} style={{ overflow: 'hidden' }} inert={!buka}>{ada && <div>{children}</div>}</div>;
}
// Anak-anak elemen muncul berurutan setiap kunci berubah
export function useMuncul(kunci, { dari = { y: 18, o: 0 }, selang = 28, pegas = 'lembut', maks = 12, pertama = true } = {}) {
  const el = useRef(null), awal = useRef(true);
  useLayoutEffect(() => { const p = awal.current; awal.current = false; if ((p && !pertama) || !el.current || tenang()) return; const k = [...el.current.children].slice(0, maks), d = typeof dari === 'function' ? dari() : dari; muncul(k, { dari: d, selang, pegas }).then(() => k.forEach(x => { if (x.isConnected && !Object.keys(B(x).g).length) { x.style.transform = ''; x.style.opacity = ''; } })); }, [kunci]);
  return el;
}

// Tahan sebentar untuk mengumpulkan: tidak ada yang terkumpul karena salah sentuh
export function TombolTahan({ children, onTahan, disabled, className = 'a-utama a-lebar', lama = 900, w }) {
  const el = useRef(null), f = useRef(onTahan), mati = useRef(disabled); f.current = onTahan; mati.current = disabled;
  useEffect(() => {
    const b = el.current, isi = b.querySelector('.a-isi-tahan'), tk = b.querySelector('span:last-child'); let jalan = null, t = 0;
    const tulis = x => { isi.style.transform = `scaleX(${x})`; tk.style.setProperty('--b', x * 100 + '%'); };
    const n = new Nilai(0, tulis);
    const mulai = e => { if (mati.current || jalan || (e.type === 'keydown' && ![' ', 'Enter'].includes(e.key)) || e.repeat) return; if (e.type === 'keydown') e.preventDefault(); n.set(n.x); t = n.x * lama; b.classList.add('a-mulai'); let g = 0; jalan = dt => { t += dt * 1000; const x = Math.min(1, t / lama); tulis(x); if (x - g > .12) { g = x; getar(3 + x * 8); } if (x >= 1) { jalan = null; n.x = 1; getar([12, 30, 20]); Bunyi.benar(); f.current(b); setTimeout(() => { if (b.isConnected) { n.set(1); n.ke(0, 'lembut').then(() => b.classList.remove('a-mulai')); } }, 700); return false; } }; Detak.tambah(jalan); };
    const lepas = () => { if (!jalan) return; Detak.buang(jalan); jalan = null; n.x = Math.min(1, t / lama); n.ke(0, 'lembut').then(() => b.classList.remove('a-mulai')); if (t < 260) { const R = b.closest('.a-tahan'); B(R).set({ s: .97 }).ke({ s: 1 }, 'lenting'); } };
    b.addEventListener('pointerdown', mulai); window.addEventListener('pointerup', lepas); window.addEventListener('pointercancel', lepas); b.addEventListener('keydown', mulai); b.addEventListener('keyup', lepas); b.addEventListener('contextmenu', e => e.preventDefault());
    return () => { lepas(); b.removeEventListener('pointerdown', mulai); window.removeEventListener('pointerup', lepas); window.removeEventListener('pointercancel', lepas); };
  }, []);
  return <button type="button" className={`a-tmb a-tahan ${className}`} ref={el} disabled={disabled} data-tahan="" style={w ? { '--asli': w } : undefined}><i className="a-isi-tahan" /><span>{children}</span></button>;
}

// ─── Maskot: gambar 3D dengan wajah hidup di atasnya ───
const MUKA = { box_o: [560, 640, [.24513, .44117], [.65282, .45508], [.24513, .80429]], box_o_lompat: [560, 640, [.2471, .46668], [.64185, .45018], [.27471, .81172]], box_t: [560, 640, [.33836, .45433], [.74935, .44238], [.33836, .81745]], box_m: [560, 640, [.25065, .44238], [.66164, .45433], [.25065, .8055]], bot: [620, 680, [.27671, .27643], [.67284, .3086], [.25321, .55075]] };
let lirik = false;
function pasangLirik() {
  if (lirik) return; lirik = true;
  document.addEventListener('pointerdown', e => { if (tenang()) return; document.querySelectorAll('.a-maskot').forEach(m => { const r = m.getBoundingClientRect(), l = m.querySelector('.a-lirik'); if (!l || !r.width || r.bottom < 0 || r.top > innerHeight) return; const dx = jepit((e.clientX - r.left - r.width / 2) / 220, -1, 1), dy = jepit((e.clientY - r.top - r.height / 2) / 260, -1, 1); l.style.transform = `translate(${(dx * .045).toFixed(3)}px,${(dy * .03).toFixed(3)}px)`; clearTimeout(m._t); m._t = setTimeout(() => { l.style.transform = ''; }, 900); }); }, true);
}
function Wajah({ jenis, raut, l }) {
  const d = useMemo(() => '-' + (hash(jenis + l) % 30) / 10 + 's', [jenis, l]);
  const [w, h, a, b, c] = MUKA[jenis], v = jenis === 'bot' ? 1 / .75 : 1, m = [(b[0] - a[0]) * w, (b[1] - a[1]) * h, (c[0] - a[0]) * w * v, (c[1] - a[1]) * h * v, a[0] * w, a[1] * h].map(x => x.toFixed(2)).join(' ');
  return <g transform={`matrix(${m})`}><g className="a-lirik">
    {jenis === 'bot'
      ? <g fill="#7ff0e6" stroke="#7ff0e6" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #7ff0e6aa)' }}>{raut === 'senang' ? <><path className="a-mata" d="M.25 .40q.07-.10 .14 0M.61 .40q.07-.10 .14 0" fill="none" strokeWidth=".036" /><path d="M.43 .53q.07 .07 .14 0" fill="none" strokeWidth=".026" /></> : <><g className="a-mata a-kedip" style={{ animationDelay: d }}><rect x=".27" y=".29" width=".095" height=".15" rx=".042" stroke="none" /><rect x=".635" y=".29" width=".095" height=".15" rx=".042" stroke="none" /></g><rect className="a-mulut" x=".44" y=".545" width=".12" height=".024" rx=".012" stroke="none" /></>}</g>
      : <><g fill="#1a0e05" stroke="#1a0e05" strokeLinecap="round">{raut === 'senang' ? <><path className="a-mata" d="M.12 .31q.08-.13 .16 0M.72 .31q.08-.13 .16 0" fill="none" strokeWidth=".052" /><path d="M.36 .50q.14 .17 .28 0" fill="none" strokeWidth=".05" /></> : raut === 'sedih' ? <><g className="a-mata a-kedip" style={{ animationDelay: d }}><rect x=".14" y=".17" width=".125" height=".215" rx=".045" stroke="none" /><rect x=".735" y=".17" width=".125" height=".215" rx=".045" stroke="none" /></g><path d="M.09 .085L.29 .03M.71 .03L.91 .085" strokeWidth=".046" /><path d="M.38 .60q.12-.07 .24 0" fill="none" strokeWidth=".05" /></> : <><g className="a-mata a-kedip" style={{ animationDelay: d }}><rect x=".14" y=".15" width=".125" height=".235" rx=".045" stroke="none" /><rect x=".735" y=".15" width=".125" height=".235" rx=".045" stroke="none" /></g><path d="M.09 .045h.22M.69 .045h.22" strokeWidth=".046" /><path d="M.37 .575q.13 .07 .26 0" fill="none" strokeWidth=".05" /></>}</g><g fill="#ff6b5a" opacity=".42"><circle cx=".045" cy=".52" r=".07" /><circle cx=".955" cy=".52" r=".07" /></g></>}
  </g></g>;
}
export function Maskot({ jenis = 'box_o', raut = 'biasa', l = 100, className = '' }) {
  useEffect(pasangLirik, []); const [w, h] = MUKA[jenis];
  return <span className={'a-maskot ' + className} style={{ '--l': l + 'px' }}><img src={aset(jenis)} alt="" draggable="false" width={w} height={h} /><svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true"><Wajah jenis={jenis} raut={raut} l={l} /></svg></span>;
}
// Maskot di dalam gambar SVG, dipakai alat interaktif di materi. x dan y = sudut kiri atasnya, l = lebarnya.
export function MaskotSvg({ jenis = 'box_o', raut = 'biasa', x = 0, y = 0, l = 60 }) {
  const [w, h] = MUKA[jenis];
  return <svg x={x} y={y} width={l} height={l * h / w} viewBox={`0 0 ${w} ${h}`} overflow="visible" aria-hidden="true"><image href={aset(jenis)} width={w} height={h} /><Wajah jenis={jenis} raut={raut} l={l} /></svg>;
}

// ─── Teks yang ditulis guru: baris baru dan tautan tetap jalan ───
export function Tulisan({ children, className = '' }) {
  const bagi = String(children || '').split(/(https?:\/\/[^\s<>"]+)/g);
  return <p className={'a-tulisan-panjang ' + className}>{bagi.map((x, i) => (/^https?:\/\//.test(x) ? <a key={i} href={x} target="_blank" rel="noopener noreferrer">{x.replace(/^https?:\/\/(www\.)?/, '').slice(0, 42)}</a> : <Fragment key={i}>{rapat(x)}</Fragment>))}</p>;
}

// Satu layar yang bermasalah tidak menjatuhkan seluruh aplikasi
export class Penjaga extends Component {
  state = { galat: null };
  static getDerivedStateFromError(galat) { return { galat }; }
  componentDidCatch(e, i) { console.error('[Layar]', e, i); }
  render() {
    if (!this.state.galat) return this.props.children;
    return <div className="a-gulir"><div className="a-kolom" style={{ paddingTop: 'calc(var(--atas) + 60px)' }}><Senyap gambar="box_o" raut="sedih" judul="Layar ini sedang bermasalah"><p>Jawaban dan nilaimu aman. Coba buka lagi, atau pindah ke menu lain dulu.</p><Tmb gaya="utama" onClick={() => this.setState({ galat: null })} style={{ marginTop: 12 }}>Buka lagi</Tmb></Senyap></div></div>;
  }
}

// Jam yang berdetak untuk tenggat dan status; berhenti saat layar tidak tampil
const JamCtx = createContext(null);
export function useKini(tiap = 60000) {
  const { aktif } = useLayar(), ctx = useContext(JamCtx), [t, setT] = useState(Date.now);
  useEffect(() => { if (!aktif) return; setT(Date.now()); const id = setInterval(() => setT(Date.now()), tiap); return () => clearInterval(id); }, [aktif, tiap]);
  return ctx || t;
}
export const JamTetap = JamCtx.Provider; // untuk papan contoh dan uji

// Mengganti isi dengan geseran: yang lama pergi ke satu sisi, yang baru datang dari sisi lain
function PanelGanti({ p, W, habis, className, children }) {
  const el = useRef(null);
  useLayoutEffect(() => { if (p.datang && !tenang()) B(el.current).set({ x: p.datang * W(), o: 1 }).ke({ x: 0 }, 'layar').then(() => { if (el.current) el.current.style.transform = ''; }); el.current.scrollTop = 0; }, []);
  useLayoutEffect(() => { if (p.pergi) B(el.current).ke({ x: -p.pergi * W() * .5, o: 0 }, 'lembut').then(habis); }, [p.pergi]);
  return <div className={className} ref={el} inert={!!p.pergi}>{children}</div>;
}
export function Ganti({ kunci, arah = 1, className = '', children }) {
  const wadah = useRef(null), no = useRef(0), [P, setP] = useState([{ id: 0, k: kunci, isi: children }]), kini = P[P.length - 1];
  if (kini.k !== kunci) setP([...P.slice(-1).map(p => ({ ...p, isi: p.terbaru?.current ?? p.isi, pergi: arah || 1 })), { id: ++no.current, k: kunci, isi: children, datang: arah || 1 }]);
  const terakhir = useRef(children); useLayoutEffect(() => { terakhir.current = children; }); if (kini.k === kunci) kini.terbaru = terakhir;
  return <div className="a-ganti" ref={wadah}>{P.map(p => <PanelGanti key={p.id} p={p} className={className} W={() => wadah.current?.offsetWidth || 360} habis={() => setP(q => q.filter(x => x.id !== p.id))}>{p.pergi ? p.isi : p.k === kunci ? children : p.isi}</PanelGanti>)}</div>;
}

// Baris yang sama pindah ke tempat barunya, bukan digambar ulang. Tiap anak perlu data-k.
export function useFlip(el, kunci, maks = 26) {
  const lalu = useRef(null);
  useLayoutEffect(() => {
    const e = el.current; if (!e) return; const anak = [...e.children].filter(c => c.dataset.k), kini = new Map(anak.map(c => [c.dataset.k, c.offsetTop])), dulu = lalu.current; lalu.current = kini; if (!dulu || tenang()) return; let n = 0;
    for (const c of anak) { if (n >= maks) break; const a = dulu.get(c.dataset.k), z = kini.get(c.dataset.k); if (a === undefined) { B(c).set({ o: 0, s: .94, y: 0 }).ke({ o: 1, s: 1 }, 'lembut'); n++; } else if (Math.abs(a - z) > 1) { B(c).set({ y: a - z }).ke({ y: 0 }, 'lembut'); n++; } }
  }, [kunci]);
}
