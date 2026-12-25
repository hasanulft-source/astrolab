// Potongan bersama alat interaktif di materi: bingkai, penggeser, bacaan angka, dan misi kecil.
import { useEffect, useRef, useState } from 'react';
import { B, Bunyi, Detak, getar } from '../pegas';
import { Ik } from '../ikon';
import { rapat } from '../dasar';
import { angka } from '../isi/rumus';

export { angka };
export const sat = (x, s, d) => `${angka(x, d)}\u00a0${s}`;

// Panggung: gambar selebar 360 satuan, jadi ukurannya kira-kira sama dengan piksel di HP
export const Panggung = ({ t, label, svg, children, ...r }) => <svg className="a-panggung-alat" viewBox={`0 0 360 ${t}`} role="img" aria-label={label} ref={svg} {...r}>{children}</svg>;

export function Geser({ nama, nilai, min, maks, langkah = 1, satuan = '', w = 'amber', ubah, tulis, mati }) {
  return <label className="a-geser-alat" data-w={w}><span>{nama}<b>{tulis ? tulis(nilai) : sat(nilai, satuan)}</b></span><input type="range" className="a-geser-nilai" min={min} max={maks} step={langkah} value={nilai} disabled={mati} data-tahan="" style={{ '--isi': (nilai - min) / (maks - min || 1) }} onChange={e => { const x = +e.target.value; if (x !== nilai) { getar(4); Bunyi.tik(); ubah(x); } }} /></label>;
}
// Angka yang sedang diperhatikan. isi = [[nama, nilai, warna]]
export const Bacaan = ({ isi }) => <dl className={'a-baca-alat' + (isi.length > 2 ? ' a-rapat-alat' : '')} style={{ '--n': isi.length }}>{isi.map(([n, v, w]) => <div key={n} data-w={w}><dt>{n}</dt><dd>{v}</dd></div>)}</dl>;

// Misi kecil: sekali tercapai tetap tercapai
export function Misi({ teks, hasil, beres, onBeres }) {
  const el = useRef(null), [sudah, setSudah] = useState(false), f = useRef(onBeres); f.current = onBeres;
  useEffect(() => { if (!beres || sudah) return; setSudah(true); getar([10, 30, 10]); Bunyi.benar(); B(el.current).set({ s: .94 }).ke({ s: 1 }, 'riang'); f.current?.(el.current); }, [beres]);
  return <div className={'a-misi-alat' + (sudah ? ' a-beres' : '')} ref={el} role="status"><i><Ik n={sudah ? 'cek' : 'target'} u={18} /></i><p>{rapat(sudah && hasil ? hasil : teks)}</p></div>;
}

// Satu putaran simulasi: langkah(dt, t) dipanggil tiap gambar sampai mengembalikan false. Mulai lagi membatalkan yang lama.
export function useJalan() {
  const no = useRef(0), hidup = useRef(true); useEffect(() => { hidup.current = true; return () => { hidup.current = false; no.current++; }; }, []);
  return useRef({ mulai(langkah) { const g = ++no.current; let t = 0; Detak.tambah(dt => { if (g !== no.current || !hidup.current) return false; t += dt; return langkah(dt, t); }); }, henti() { no.current++; } }).current;
}
export const Panah = ({ x1, y1, x2, y2, w = 'var(--amber)', t = 5 }) => { const p = Math.hypot(x2 - x1, y2 - y1); if (p < 1) return null; const a = Math.atan2(y2 - y1, x2 - x1), k = Math.min(11, p * .6), s = b => `${(x2 - k * Math.cos(a + b)).toFixed(1)} ${(y2 - k * Math.sin(a + b)).toFixed(1)}`; return <path d={`M${x1} ${y1}L${x2} ${y2}M${s(.6)}L${x2} ${y2}L${s(-.6)}`} fill="none" stroke={w} strokeWidth={t} strokeLinecap="round" strokeLinejoin="round" />; };
