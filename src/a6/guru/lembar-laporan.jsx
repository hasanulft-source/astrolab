// Pilihan sebelum mencetak laporan hasil belajar. siswa diisi kalau yang dicetak hanya satu anak (dari halaman siswa).
import { useState } from 'react';
import { Sekat, Tmb } from '../dasar';
import { Lembar, useRangka } from '../rangka';
import { cetakLaporan } from './cetak-laporan';
import { bacaDiri } from './diri';
import { JENJANG } from './bersama';

const CARA = [['siswa', 'Per siswa', 'Satu lembar A4 untuk tiap siswa, cocok dibagikan ke orang tua.'], ['kelas', 'Satu kelas', 'Satu tabel berisi semua siswa, cocok untuk arsip sekolah.']];
export function LembarLaporan({ store, user, siswa, jenjang: j0, periode: p0, onTutup }) {
  const R = useRangka(), kini = store.getActivePeriode(), sas = store.getTanggalSAS?.(kini), [ji, setJi] = useState(Math.max(0, JENJANG.indexOf(siswa?.jenjang || j0))), [cara, setCara] = useState(0), [periode, setPeriode] = useState(p0 || kini), [tengah, setTengah] = useState(!!sas && periode === kini && Date.now() < new Date(`${sas}T00:00:00`).getTime() ? 1 : 0);
  const S = [...new Set([kini, periode, ...(store.getSemesterTerbit?.() || []).map(x => x.periode)])], jenjang = JENJANG[ji], n = store.getAllSiswa(jenjang).length;
  const buka = tutup => { if (!cetakLaporan(store, bacaDiri(user), { cara: siswa ? 'siswa' : CARA[cara][0], jenjang, periode, tengah: !!tengah, ids: siswa ? [siswa.id] : undefined })) return R.kabari('Jendela cetak diblokir', { sub: 'Izinkan jendela baru untuk Astrolab, lalu coba lagi', ikon: 'seru', w: 'karang' }); tutup(); };
  return <Lembar judul="Cetak laporan" ket={siswa ? `Laporan hasil belajar ${siswa.nama}` : 'Laporan hasil belajar, dari nilai yang ada sekarang'} onTutup={onTutup}>{({ tutup }) => <>
    {!siswa && <><div className="a-dalam-sekat" style={{ paddingTop: 0 }}><Sekat nama="Kelas" isi={JENJANG.map(j => `Kelas ${j}`)} nilai={ji} ubah={setJi} /></div><div className="a-dalam-sekat"><Sekat nama="Bentuk laporan" isi={CARA.map(c => c[1])} nilai={cara} ubah={setCara} /></div><p className="a-kecil-abu a-ket-sekat">{CARA[cara][2]}</p></>}
    <div className="a-dalam-sekat"><Sekat nama="Sampai" isi={['Akhir semester', 'Tengah semester']} nilai={tengah} ubah={setTengah} /></div><p className="a-kecil-abu a-ket-sekat">{tengah ? 'Tanpa SAS. Bobot komponen lain dibagi ulang.' : 'Semua komponen, termasuk SAS.'}</p>
    {S.length > 1 && <><div className="a-medan"><span>Semester</span></div><div className="a-pilih-chip">{S.map(p => <button type="button" key={p} aria-pressed={p === periode} onClick={() => setPeriode(p)}>{p.replace(/^Semester /, '')}</button>)}</div></>}
    <div className="a-isi-kaki"><Tmb gaya="utama lebar" i="cetak" disabled={!n} onClick={() => buka(tutup)}>{siswa || CARA[cara][0] === 'kelas' ? 'Buka lembar cetak' : `Buka ${n} lembar cetak`}</Tmb></div></>}</Lembar>;
}
