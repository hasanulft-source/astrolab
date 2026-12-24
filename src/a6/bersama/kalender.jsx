// Kalender satu bulan. Dipakai guru (tenggat, absensi, jadwal) dan orang tua (surat izin).
import { useEffect, useRef, useState } from 'react';
import { Bunyi, getar, seret } from '../pegas';
import { BULAN, Bulat, Ganti, tulisTgl } from '../dasar';
import { dariIso, isoTgl } from '../../utils/jadwal';

// nilai = tanggal ISO, atau [awal, akhir] untuk rentang. tanda(iso) boleh memberi kelas tambahan.
// tarik = true: rentangnya bisa ditarik jari melewati beberapa tanggal; ubah menerima (awal, akhir).
export function Kalender({ nilai, ubah, min, maks, tanda, tarik }) {
  const [a, z] = Array.isArray(nilai) ? nilai : [nilai, nilai], [b, setB] = useState(() => { const d = a ? dariIso(a) : min ? dariIso(min) : new Date(); return d.getFullYear() * 12 + d.getMonth(); }), [arah, setArah] = useState(1), y = Math.floor(b / 12), m = b % 12, kosong = (new Date(y, m, 1).getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate(), kini = isoTgl(new Date());
  // Di surat izin, pekan yang seluruhnya sudah lewat tidak ditampilkan supaya suratnya lebih cepat terlihat
  const lewati = tarik && min ? Math.max(0, Math.floor((Array.from({ length: n }, (_, i) => isoTgl(new Date(y, m, i + 1))).filter(t => t < min).length + kosong) / 7) * 7 - kosong) : 0, buang = lewati > 0 ? 0 : kosong;
  const geser = d => { setArah(d); setB(b + d); getar(6); }, tutupKiri = min && isoTgl(new Date(y, m, 0)) < min, tutupKanan = maks && isoTgl(new Date(y, m + 1, 1)) > maks;
  const el = useRef(null), f = useRef(ubah); f.current = ubah;
  useEffect(() => {
    if (!tarik) return; const e = el.current; let t0 = null, lalu = null;
    const cari = ev => document.elementFromPoint(ev.clientX, ev.clientY)?.closest?.('[data-t]:not(:disabled)')?.dataset.t || null;
    return seret(e, { sumbu: 'xy', ambang: 5, akar: e, mulai: g => { t0 = g.asal.closest?.('[data-t]:not(:disabled)')?.dataset.t || null; if (!t0) return false; lalu = t0; getar(8); f.current(t0, t0); }, gerak: g => { const t = cari(g.e); if (!t || t === lalu) return; lalu = t; getar(5); Bunyi.tik(); f.current(t < t0 ? t : t0, t < t0 ? t0 : t); } });
  }, [tarik]);
  return <div className={'a-kalender' + (tarik ? '' : ' a-kal-pilih')} ref={el}><div className="a-kepala-kal"><Bulat n="kembali" label="Bulan sebelumnya" disabled={tutupKiri} onClick={() => geser(-1)} /><span>{BULAN[m]} {y}</span><Bulat n="kanan" label="Bulan berikutnya" disabled={tutupKanan} onClick={() => geser(1)} /></div>
    <Ganti kunci={b} arah={arah}><div className="a-kal" data-tahan={tarik ? '' : undefined}>{['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map(h => <span key={h}>{h}</span>)}{Array.from({ length: buang }, (_, i) => <i key={'k' + i} />)}{Array.from({ length: n }, (_, i) => { if (i < lewati) return null; const t = isoTgl(new Date(y, m, i + 1)), di = a && z && t >= a && t <= z; return <button type="button" key={t} data-t={t} disabled={(min && t < min) || (maks && t > maks)} aria-pressed={!!di} aria-label={tulisTgl(dariIso(t), { hari: true })} className={[di && 'a-pilih', di && t === a && 'a-awal', di && t === z && 'a-akhir', t === kini && 'a-kini', tanda?.(t)].filter(Boolean).join(' ')} onClick={() => { getar(8); ubah(t, t); }}>{i + 1}</button>; })}</div></Ganti></div>;
}
