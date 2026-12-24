// Sesi kelas: absen dengan satu sentuhan per siswa, lalu alat mengajar. Dipakai juga untuk membuka absensi tanggal lain.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { B, Bunyi, getar, kotakDi, muncul, tenang } from '../pegas';
import { Lembar, Tanya, useRangka } from '../rangka';
import { Bagian, Baris, Bulat, KepalaPulang, Muka, Senyap, Tmb, Ubin, aset, tulisTgl } from '../dasar';
import { Ik } from '../ikon';
import { LAB_GAMBAR } from '../isi/gambar';
import { LembarKelompok, LembarUndi, LembarWaktu } from './alat';
import { Waktu, tulisSisa, useWaktu } from './waktu';
import { babKini, daftarSoal, depan, rataan } from './bersama';
import { cariLab } from '../../utils/lab-store';
import { uraiKelas } from '../../utils/absensi-store';
import { dariIso, isoTgl, slotPada, tulisSlot } from '../../utils/jadwal';
import { withTimeout } from '../../utils/helpers';

import { LembarSurat } from './ortu';
const ST = ['', 'H', 'S', 'I', 'A'], STN = { H: 'hadir', S: 'sakit', I: 'izin', A: 'alpa', '': 'belum diabsen' }, KOTAK = [['H', 'Hadir', 'petrol'], ['S', 'Sakit', 'amber'], ['I', 'Izin', 'langit'], ['A', 'Alpa', 'karang']];
export const rataTugas = (store, id) => rataan(store.getSubs().filter(x => x.siswaId === id && typeof x.nilai === 'number').map(x => x.nilai));

function Hitungan({ k, n, w, v }) { const el = useRef(null), lalu = useRef(v); useEffect(() => { if (lalu.current !== v) { lalu.current = v; B(el.current).set({ s: 1.35 }).ke({ s: 1 }, 'lenting'); } }, [v]); return <div data-w={w} aria-label={`${v} ${n}`}><b ref={el} data-h={k}>{v}</b>{n}</div>; }
export function PilWaktu({ onClick }) { const w = useWaktu(), [, setT] = useState(0); useEffect(() => { if (!w.jalan) return; const t = setInterval(() => setT(x => x + 1), 1000); return () => clearInterval(t); }, [w.jalan]); return w.jalan || w.sisa ? <button type="button" className="a-pil-waktu" onClick={onClick}><Ik n={w.jalan ? 'timer' : 'jeda'} u={19} /><b role="timer">{tulisSisa(Waktu.sisa())}</b><span>{w.jalan ? 'waktu kerja' : 'dijeda'}</span></button> : null; }
// Kabar "waktu habis" muncul di layar mana pun guru sedang berada
export function PenjagaWaktu() { const w = useWaktu(), R = useRangka(), lalu = useRef(w.habis || 0); useEffect(() => { if ((w.habis || 0) === lalu.current) return; lalu.current = w.habis; R.kabari('Waktu habis', { ikon: 'timer', w: 'amber', lama: 8000 }); Bunyi.naik(); getar([60, 60, 60]); }, [w.habis]); return null; }

export function Sesi({ store, navigate, slot, kelas, tanggal }) {
  const R = useRangka(), tgl = tanggal || isoTgl(), jadwal = store.getJadwal(), S = slotPada(jadwal, dariIso(tgl)), s = S.find(x => x.id === slot) || S.find(x => x.kelasKey === kelas), { jenjang, mapel } = uraiKelas(kelas || s?.kelasKey || 'VII_IPA'), key = kelas || s?.kelasKey || 'VII_IPA';
  const rombel = s?.rombel || jadwal.find(x => x.jenjang === jenjang && x.mapel === mapel)?.rombel || store.getAbsensi(key, tgl)?.rombel || jenjang, siswa = store.getAllSiswa(jenjang), rec = store.getAbsensi(key, tgl), bab = babKini(store, jenjang, mapel);
  // Surat izin dari orang tua: selama tanggal ini belum diabsen, siswanya langsung tertulis sakit atau izin
  const surat = Object.fromEntries(siswa.map(x => [x.id, store.getIzin?.(x.id, tgl)]).filter(x => x[1])), adaSurat = siswa.filter(x => surat[x.id]);
  const dariRec = r => Object.fromEntries(siswa.map(x => [x.id, r ? (r.st?.[x.id] || 'h').toUpperCase() : surat[x.id] ? (surat[x.id].jenis === 'sakit' ? 'S' : 'I') : ''])), [st, setSt] = useState(() => dariRec(rec)), [ubah, setUbah] = useState(false), [sibuk, setSibuk] = useState(false), [alat, setAlat] = useState(null), [hapus, setHapus] = useState(false), [bukaSurat, setBukaSurat] = useState(null), el = useRef(null), simpanEl = useRef(null);
  const sidik = JSON.stringify(rec?.st || 0) + (rec?.t || '') + siswa.length + adaSurat.map(x => x.id + surat[x.id].k).join(); useEffect(() => { if (!ubah) setSt(dariRec(rec)); }, [sidik]); // data dari server masuk selama belum ada yang diubah
  useLayoutEffect(() => { if (!tenang()) muncul(el.current?.children || [], { dari: { s: .6, o: 0 }, pegas: 'lenting', selang: 10, tunda: 200 }); }, []);
  const n = k => siswa.filter(x => st[x.id] === k).length, belum = siswa.filter(x => !st[x.id]);
  const balik = (id, v, halus) => { const b = el.current?.querySelector(`[data-id="${CSS.escape(id)}"]`); if (!b || tenang()) return; B(b.querySelector('.a-wadah')).set({ ry: v === 'H' ? -70 : 70, s: .88 }).ke({ ry: 0, s: 1 }, halus ? 'lembut' : 'lenting'); requestAnimationFrame(() => { const c = b.querySelector('.a-st'); if (c) B(c).set({ s: .1 }).ke({ s: 1 }, 'riang'); }); };
  const ketuk = x => { const v = ST[(ST.indexOf(st[x.id]) + 1) % 5] || 'H'; setSt(p => ({ ...p, [x.id]: v })); setUbah(true); balik(x.id, v); getar(v === 'H' ? 8 : 16); };
  const semua = e => { // hadir menjalar dari tombolnya, jadi guru sempat melihat siapa saja yang ikut berubah
    const r0 = kotakDi(e.currentTarget, el.current.closest('.a-layar')), K = siswa.filter(x => !st[x.id] || st[x.id] === 'A'); setUbah(true); if (!K.length) return; if (tenang()) return setSt(p => ({ ...p, ...Object.fromEntries(K.map(x => [x.id, 'H'])) }));
    K.forEach((x, i) => { const b = el.current.querySelector(`[data-id="${CSS.escape(x.id)}"]`); if (!b) return setSt(p => ({ ...p, [x.id]: 'H' })); const r = kotakDi(b, el.current.closest('.a-layar')), d = Math.hypot(r.x - r0.x - r0.w / 2 + 26, r.y - r0.y); setTimeout(() => { setSt(p => ({ ...p, [x.id]: 'H' })); balik(x.id, 'H', true); if (i % 6 === 0) { getar(4); Bunyi.tik(); } }, d * 1.25); });
  };
  const simpan = async () => {
    if (belum.length) { belum.forEach((x, i) => { const b = el.current.querySelector(`[data-id="${CSS.escape(x.id)}"]`); setTimeout(() => b && B(b).set({ x: 8 }).ke({ x: 0 }, 'riang'), i * 12); }); R.kabari(`${belum.length} siswa belum diabsen`, { sub: 'Sentuh namanya, atau pilih Semua hadir', ikon: 'seru', w: 'karang' }); getar(30); Bunyi.salah(); el.current.querySelector(`[data-id="${CSS.escape(belum[0].id)}"]`)?.scrollIntoView({ block: 'center', behavior: tenang() ? 'auto' : 'smooth' }); return; }
    setSibuk(true); try { const isi = {}; siswa.forEach(x => { if ('SIA'.includes(st[x.id])) isi[x.id] = st[x.id].toLowerCase(); }); await withTimeout(store.simpanAbsensi(key, tgl, isi, rombel)); setUbah(false); adaSurat.forEach(x => store.bacaSurat({ ...surat[x.id], siswaId: x.id }).catch(() => {})); R.rayakanDi(simpanEl.current, 16, .6); R.kabari(`Absensi ${rombel} tersimpan`, { sub: `${n('H')} hadir, ${siswa.length - n('H')} tidak`, ikon: 'cekdua' }); } catch (e) { R.kabari('Belum tersimpan', { sub: e?.message || 'Cek internetmu, lalu coba lagi', ikon: 'seru', w: 'karang' }); } finally { setSibuk(false); }
  };
  const hadir = useMemo(() => siswa.filter(x => !'SIA'.includes(st[x.id] || '-')), [st, siswa.length]), foto = x => store.getPhoto(x.uid || x.id), labs = store.getMateriList().filter(m => m.tipe === 'lab' && m.jenjang === jenjang && m.mapel === mapel && cariLab(m.labId)).sort((a, b) => (b.sesi || 0) - (a.sesi || 0));
  const bukaLab = e => (labs.length === 1 ? navigate('pantau', { materiId: labs[0].id }, { dari: e.currentTarget }) : setAlat('lab'));
  const tugas = store.getTugas().filter(t => t.jenjang === jenjang && t.mapel === mapel && t.status !== 'scheduled' && !Array.isArray(t.assignedTo)).sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)).slice(0, 2);
  return <><div className="a-gulir a-ada-kaki"><KepalaPulang judul={`${rombel}, ${mapel}`} kanan={rec && !ubah ? <Bulat n="sampah" label="Hapus absensi tanggal ini" onClick={() => setHapus(true)} /> : undefined} /><div className="a-kolom">
    <div className="a-judul-besar a-rapat"><h1>{bab?.judul || mapel}</h1><p>{tulisTgl(dariIso(tgl), { hari: true })}{s ? `, ${tulisSlot(store.getBel?.(), s).toLowerCase()}` : ', di luar jadwal'}. Sentuh nama untuk mengganti: hadir, sakit, izin, alpa.</p></div>
    {!siswa.length ? <Senyap judul={`Belum ada siswa kelas ${jenjang}`} raut="biasa"><Tmb gaya="utama" onClick={() => navigate('manajemen-siswa')}>Tambah siswa</Tmb></Senyap> : <>
      <div className="a-hitung-absen">{KOTAK.map(([k, nm, w]) => <Hitungan key={k} k={k} n={nm} w={w} v={n(k)} />)}</div>
      <div className="a-dalam-baris" style={{ paddingTop: 0 }}><Tmb gaya="lembut lebar" i="cekdua" disabled={!siswa.some(x => !st[x.id] || st[x.id] === 'A')} onClick={semua}>Semua hadir</Tmb></div>
      {adaSurat.length > 0 && <div className="a-saring a-surat-hari" role="group" aria-label="Surat izin hari ini">{adaSurat.map(x => <button type="button" key={x.id} onClick={() => setBukaSurat({ ...surat[x.id], siswaId: x.id })}><Ik n="surat" u={18} />{depan(x)} {surat[x.id].jenis === 'sakit' ? 'sakit' : 'izin'}</button>)}</div>}
      <div className="a-absen" ref={el}>{siswa.map(x => <button type="button" key={x.id} data-id={x.id} data-s={st[x.id] || ''} aria-label={`${x.nama}, ${STN[st[x.id] || '']}`} onClick={() => ketuk(x)}><span className="a-wadah"><Muka nama={x.nama} foto={foto(x)} u={52} /><i className="a-st">{st[x.id] || ''}</i></span>{depan(x)}</button>)}</div>
      <Bagian judul="Alat kelas" /><div className="a-alat-kelas">{[['timer', 'Waktu', () => setAlat('waktu')], ['acak', 'Undi', () => setAlat('undi')], ['orang', 'Kelompok', () => setAlat('kelompok')], ['lab', 'Lab 3D', bukaLab]].map(([i, nm, f]) => <button type="button" key={nm} disabled={nm === 'Lab 3D' && !labs.length} data-tumbuh={nm === 'Lab 3D' && labs.length === 1 ? '' : undefined} onClick={f}><Ik n={i} u={27} />{nm}</button>)}</div><PilWaktu onClick={() => setAlat('waktu')} />
      {tugas.length > 0 && <><Bagian judul="Tugas kelas ini" />{tugas.map(t => { const k = store.getSubs().filter(x => x.tugasId === t.id).length; return <Baris key={t.id} sela={60} tumbuh kiri={<Ubin n="tugas" />} judul={t.judul} ket={`${daftarSoal(t).length} soal, ${k} dari ${siswa.length} terkumpul`} onClick={() => navigate('analisis-tugas', { tugasId: t.id })} />; })}</>}</>}
  </div></div>
    {siswa.length > 0 && <div className="a-kaki"><div className="a-kolom" ref={simpanEl}><Tmb gaya={rec && !ubah ? 'lembut' : 'utama'} disabled={sibuk || (rec && !ubah)} onClick={simpan}>{sibuk ? 'Menyimpan' : rec && !ubah ? 'Absensi tersimpan' : belum.length && belum.length < siswa.length ? `Simpan, ${belum.length} belum` : 'Simpan absensi'}</Tmb></div></div>}
    {alat === 'waktu' && <LembarWaktu onTutup={() => setAlat(null)} />}
    {alat === 'undi' && <LembarUndi siswa={hadir} kunci={`${key}.${tgl}`} foto={foto} onTutup={() => setAlat(null)} />}
    {alat === 'kelompok' && <LembarKelompok siswa={hadir} rata={x => rataTugas(store, x.id)} foto={foto} judul={`${rombel}, ${mapel}, ${tulisTgl(dariIso(tgl))}`} onTutup={() => setAlat(null)} />}
    {alat === 'lab' && <Lembar judul="Pantau lab" ket={labs.length ? 'Pilih lab yang sedang dikerjakan.' : `Belum ada lab untuk ${mapel} kelas ${jenjang}.`} onTutup={() => setAlat(null)}>{({ tutup }) => labs.map(m => <Baris key={m.id} sela={76} kiri={<img className="a-gbr-lab" src={aset(LAB_GAMBAR[m.labId] || 'lab-troli')} alt="" />} judul={m.judul} ket={cariLab(m.labId).topik} onClick={() => { tutup(); navigate('pantau', { materiId: m.id }, { dari: null }); }} />)}</Lembar>}
    {bukaSurat && <LembarSurat x={bukaSurat} store={store} navigate={navigate} onTutup={() => setBukaSurat(null)} />}
    {hapus && <Tanya judul="Hapus absensi tanggal ini?" ket={`${rombel} ${mapel}, ${tulisTgl(dariIso(tgl), { hari: true })}. Kalau tidak jadi mengajar, catatannya memang sebaiknya dihapus.`} ya="Hapus" bahaya onTutup={() => setHapus(false)} onYa={async () => { await store.hapusAbsensi(key, tgl); setUbah(false); R.kabari('Absensi dihapus', { ikon: 'sampah' }); }} />}
  </>;
}
