// Kalender dan lembar memilih tanggal (dengan jam kalau perlu)
import { useState } from 'react';
import { getar } from '../pegas';
import { Lembar } from '../rangka';
import { BULAN, Bulat, Ganti, Tmb, tulisTgl } from '../dasar';
import { dariIso, isoTgl } from '../../utils/jadwal';

// nilai = tanggal ISO, atau [awal, akhir] untuk rentang. tanda(iso) boleh memberi kelas tambahan.
export function Kalender({ nilai, ubah, min, maks, tanda }) {
  const [a, z] = Array.isArray(nilai) ? nilai : [nilai, nilai], [b, setB] = useState(() => { const d = a ? dariIso(a) : min ? dariIso(min) : new Date(); return d.getFullYear() * 12 + d.getMonth(); }), [arah, setArah] = useState(1), y = Math.floor(b / 12), m = b % 12, kosong = (new Date(y, m, 1).getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate(), kini = isoTgl(new Date());
  const geser = d => { setArah(d); setB(b + d); getar(6); }, tutupKiri = min && isoTgl(new Date(y, m, 0)) < min, tutupKanan = maks && isoTgl(new Date(y, m + 1, 1)) > maks;
  return <div className="a-kalender a-kal-pilih"><div className="a-kepala-kal"><Bulat n="kembali" label="Bulan sebelumnya" disabled={tutupKiri} onClick={() => geser(-1)} /><span>{BULAN[m]} {y}</span><Bulat n="kanan" label="Bulan berikutnya" disabled={tutupKanan} onClick={() => geser(1)} /></div>
    <Ganti kunci={b} arah={arah}><div className="a-kal">{['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map(h => <span key={h}>{h}</span>)}{Array.from({ length: kosong }, (_, i) => <i key={'k' + i} />)}{Array.from({ length: n }, (_, i) => { const t = isoTgl(new Date(y, m, i + 1)), di = a && z && t >= a && t <= z; return <button type="button" key={t} disabled={(min && t < min) || (maks && t > maks)} aria-pressed={!!di} aria-label={tulisTgl(dariIso(t), { hari: true })} className={[di && 'a-pilih', di && t === a && 'a-awal', di && t === z && 'a-akhir', t === kini && 'a-kini', tanda?.(t)].filter(Boolean).join(' ')} onClick={() => { getar(8); ubah(t); }}>{i + 1}</button>; })}</div></Ganti></div>;
}

export function LembarTanggal({ judul, ket, nilai, jam, min, maks, cepat = [], ya = 'Pakai tanggal ini', hapus, onPilih, onHapus, onTutup }) {
  const [t, setT] = useState(nilai || ''), [j, setJ] = useState(jam), [n, setN] = useState(0), pakaiJam = jam !== undefined;
  return <Lembar judul={judul} ket={ket} onTutup={onTutup}>{({ tutup }) => <>{cepat.length > 0 && <div className="a-saring">{cepat.map(([l, x]) => <button type="button" key={l} aria-pressed={t === x} onClick={() => { setT(x); setN(n + 1); getar(7); }}>{l}</button>)}</div>}
    <Kalender key={n} nilai={t} ubah={setT} min={min} maks={maks} />{pakaiJam && <label className="a-medan a-medan-jam"><span>Jam</span><input type="time" className="a-isian" value={j} onChange={e => setJ(e.target.value)} /></label>}
    <div className="a-isi-kaki"><Tmb gaya="utama lebar" disabled={!t || (pakaiJam && !j)} onClick={() => { onPilih(t, j); tutup(); }}>{t ? `${ya}, ${tulisTgl(dariIso(t), { hari: true })}` : 'Pilih tanggalnya'}</Tmb>{hapus && <Tmb gaya="polos lebar" onClick={() => { onHapus(); tutup(); }}>{hapus}</Tmb>}</div></>}</Lembar>;
}
