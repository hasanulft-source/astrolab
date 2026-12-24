// Lembar memilih tanggal (dengan jam kalau perlu)
import { useState } from 'react';
import { getar } from '../pegas';
import { Lembar } from '../rangka';
import { Tmb, tulisTgl } from '../dasar';
import { Kalender } from '../bersama/kalender';
import { dariIso } from '../../utils/jadwal';

export function LembarTanggal({ judul, ket, nilai, jam, min, maks, cepat = [], ya = 'Pakai tanggal ini', hapus, onPilih, onHapus, onTutup }) {
  const [t, setT] = useState(nilai || ''), [j, setJ] = useState(jam), [n, setN] = useState(0), pakaiJam = jam !== undefined;
  return <Lembar judul={judul} ket={ket} onTutup={onTutup}>{({ tutup }) => <>{cepat.length > 0 && <div className="a-saring">{cepat.map(([l, x]) => <button type="button" key={l} aria-pressed={t === x} onClick={() => { setT(x); setN(n + 1); getar(7); }}>{l}</button>)}</div>}
    <Kalender key={n} nilai={t} ubah={setT} min={min} maks={maks} />{pakaiJam && <label className="a-medan a-medan-jam"><span>Jam</span><input type="time" className="a-isian" value={j} onChange={e => setJ(e.target.value)} /></label>}
    <div className="a-isi-kaki"><Tmb gaya="utama lebar" disabled={!t || (pakaiJam && !j)} onClick={() => { onPilih(t, j); tutup(); }}>{t ? `${ya}, ${tulisTgl(dariIso(t), { hari: true })}` : 'Pilih tanggalnya'}</Tmb>{hapus && <Tmb gaya="polos lebar" onClick={() => { onHapus(); tutup(); }}>{hapus}</Tmb>}</div></>}</Lembar>;
}
