// Menunggu berkas yang diunduh saat dibutuhkan: isi BAB dan layar materinya. Kalau internet putus, ada tombol coba lagi.
import { useEffect, useState } from 'react';
import { KepalaPulang, Maskot, Senyap, Tmb } from '../dasar';

export function MuatIsi({ gagal, ulang, judul = 'Materi' }) {
  return <div className="a-gulir"><KepalaPulang judul={judul} /><div className="a-kolom">{gagal ? <Senyap judul="Materinya belum terunduh" raut="sedih"><p>Cek internetmu, lalu coba lagi. Cukup sekali unduh, sesudah itu cepat dibuka.</p><Tmb gaya="utama" onClick={ulang} style={{ marginTop: 10 }}>Coba lagi</Tmb></Senyap> : <div className="a-muat-mt" role="status"><Maskot jenis="bot" raut="biasa" l={96} className="a-melayang" /><p>Mengambil materinya</p></div>}</div></div>;
}
const LAYAR = new Map();
export const siapkan = (nama, muat) => (LAYAR.has(nama) ? Promise.resolve(LAYAR.get(nama)) : muat().then(m => { LAYAR.set(nama, m[nama]); return m[nama]; }));
export function Nanti({ nama, muat, judul, ...p }) {
  const [K, setK] = useState(() => LAYAR.get(nama) || null), [gagal, setGagal] = useState(false), [ke, setKe] = useState(0);
  useEffect(() => { if (K) return; let hidup = true; siapkan(nama, muat).then(x => { if (hidup) setK(() => x); }, () => { if (hidup) setGagal(true); }); return () => { hidup = false; }; }, [ke]);
  return K ? <K {...p} /> : <MuatIsi gagal={gagal} ulang={() => { setGagal(false); setKe(n => n + 1); }} judul={judul} />;
}
export const muatPelajaran = () => import('./pelajaran');
