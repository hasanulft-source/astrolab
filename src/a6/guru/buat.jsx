// Membuat dan mengubah tugas. Yang sedang ditulis tersimpan sendiri di perangkat, dan baru terbit setelah tombolnya ditahan.
import { useEffect, useMemo, useRef, useState } from 'react';
import { B, Bunyi, getar } from '../pegas';
import { Ik } from '../ikon';
import { Lembar, Tanya, useRangka } from '../rangka';
import { Bagian, Baris, BarisSetelan, Cap, Gulir, KepalaPulang, Muka, Saklar, Sekat, Senyap, Tmb, TombolTahan, Tulisan, Ubin, dekat, jamTulis, rapat, tulisTgl, useFlip } from '../dasar';
import { Tumbuh } from '../soal/main';
import { NAMA_TIPE, sidikSoal } from '../../utils/kuis-nilai';
import { daftarBab, namaBaku, urutBab } from '../../utils/bab';
import { dariIso, isoTgl } from '../../utils/jadwal';
import { uid } from '../../utils/helpers';
import { kurangSoal, rapikanSoal } from '../../utils/soal-sah';
import { JENJANG, PilihKelas, daftarSoal, labelHari, mapelJenjang } from './bersama';
import { LembarSoal, ikonBentuk } from './editor';
import { LembarArsip, LembarDraf, LembarPaket, LembarTambah, kunciSingkat } from './sumber';
import { babBerpaket, judulPaket, namaDiKelas } from './isi-bab';
import { MuatIsi } from '../bab/muat';
import { cariBab } from '../isi/bab/katalog';
import { useIsi } from '../../utils/isi-bab';
import { tingkat } from '../../utils/kelas';
import { LembarTanggal } from './tanggal';
import { panahSusun, pindahkan, useSusun } from './susun';

const KUNCI = 'a6.buat', hariLagi = n => { const d = new Date(); d.setDate(d.getDate() + n); return isoTgl(d); };
const bacaDraf = () => { try { const d = JSON.parse(localStorage.getItem(KUNCI)); return d && Date.now() - d.t < 21 * 86400000 && (d.form?.judul || d.soal?.length) ? d : null; } catch { return null; } };
const buangDraf = () => { try { localStorage.removeItem(KUNCI); } catch { /* abaikan */ } };
const simpanDraf = (form, soal) => { const isi = s => JSON.stringify({ t: Date.now(), form, soal: s }); try { localStorage.setItem(KUNCI, isi(soal)); return true; } catch { try { localStorage.setItem(KUNCI, isi(soal.map(q => ({ ...q, gambar: undefined })))); return true; } catch { return false; } } }; // gambar bisa melebihi jatah penyimpanan peramban
const formAwal = (t, p) => ({
  judul: t?.judul || p.awal?.judul || '', mapel: t?.mapel || p.mapel || mapelJenjang(t?.jenjang || p.presetJenjang || p.jenjang || JENJANG[0])[0], jenjang: t?.jenjang || p.presetJenjang || p.jenjang || JENJANG[0], deadline: t?.deadline ? String(t.deadline).slice(0, 10) : '', deskripsi: t?.deskripsi || '', materi: t?.materi || p.bab || '',
  scheduledAt: t?.status === 'scheduled' ? t.scheduledAt || null : null, assignedTo: t?.assignedTo || (Array.isArray(p.presetAssignedTo) && p.presetAssignedTo.length ? p.presetAssignedTo : null), graded: t ? t.graded !== false : !p.presetAssignedTo
});

// ─── Lembar kecil untuk tiap keterangan tugas ───
export function LembarBab({ store, mapel, jenjang, nilai, kosong = 'Tanpa bab', onPilih, onTutup }) {
  const [baru, setBaru] = useState(''), ada = daftarBab(store, jenjang, mapel).map(b => b.nama), L = [...new Set([...ada, ...namaBaku(jenjang, mapel).filter(n => !ada.some(a => a.split('—')[0].trim() === n.split('—')[0].trim())), ...(nilai ? [nilai] : [])])].sort(urutBab);
  return <Lembar penuh judul="Bab" ket="Tugas dengan bab yang sama dihitung bersama di laporan, dan pilihan gandanya jadi latihan siswa sesudah tenggat." onTutup={onTutup}>{({ tutup }) => { const p = x => { getar(8); onPilih(x); tutup(); }; return <>{L.map(b => <Baris key={b} className="a-baris-centang" judul={b} kiri={<span />} sela={0} kanan={nilai === b ? <Ik n="cek" u={22} /> : null} aria-pressed={nilai === b} onClick={() => p(b)} />)}{kosong && <Baris className="a-baris-centang" judul={kosong} kiri={<span />} sela={0} kanan={!nilai ? <Ik n="cek" u={22} /> : null} aria-pressed={!nilai} onClick={() => p('')} />}<form className="a-isi-tambah a-dalam-baris" onSubmit={e => { e.preventDefault(); if (baru.trim()) p(baru.trim()); }}><input className="a-isian" value={baru} onChange={e => setBaru(e.target.value)} placeholder="Nama bab lain" aria-label="Nama bab lain" /><Tmb gaya="lembut" type="submit" disabled={!baru.trim()}>Pakai</Tmb></form></>; }}</Lembar>;
}
export function LembarKelas({ form, set, terkunci, onTutup }) {
  const M = [...new Set([...mapelJenjang(form.jenjang), form.mapel])];
  return <Lembar judul="Pelajaran dan kelas" onTutup={onTutup}>{({ tutup }) => <><div className="a-sunting">{(JENJANG.length > 1 || !JENJANG.includes(form.jenjang)) && <div className="a-medan"><span>Kelas</span><PilihKelas nilai={form.jenjang} className="" ubah={j => set({ jenjang: j, mapel: mapelJenjang(j).includes(form.mapel) ? form.mapel : mapelJenjang(j)[0], materi: '', assignedTo: form.assignedTo ? [] : null })} /></div>}{M.length > 1 && <div className="a-medan"><span>Pelajaran</span>{M.length > 3 ? <div className="a-pilih-chip a-tanpa-tepi">{M.map(m => <button type="button" key={m} aria-pressed={m === form.mapel} onClick={() => { getar(6); if (m !== form.mapel) set({ mapel: m, materi: '' }); }}>{m}</button>)}</div> : <Sekat nama="Pelajaran" isi={M} nilai={Math.max(0, M.indexOf(form.mapel))} ubah={i => set({ mapel: M[i], materi: '' })} />}</div>}{terkunci && <p className="a-kecil-abu">Sudah ada yang mengumpulkan. Memindahkan kelas membuat tugas ini hilang dari siswa yang lama.</p>}</div><div className="a-isi-kaki"><Tmb gaya="utama lebar" onClick={() => tutup()}>Selesai</Tmb></div></>}</Lembar>;
}
function LembarPetunjuk({ nilai, onSimpan, onTutup }) {
  const [t, setT] = useState(nilai);
  return <Lembar judul="Petunjuk" ket="Dibaca siswa sebelum mulai mengerjakan. Tautan bisa disentuh." onTutup={onTutup}>{({ tutup }) => <><div className="a-sunting"><Tumbuh baris={5} nilai={t} ubah={setT} placeholder="Siapkan buku catatan dan penggaris." aria-label="Petunjuk" /></div><div className="a-isi-kaki"><Tmb gaya="utama lebar" onClick={() => { onSimpan(t.trim()); tutup(); }}>Pakai petunjuk ini</Tmb></div></>}</Lembar>;
}
function LembarUntuk({ store, form, set, sudah, onTutup }) {
  const [cari, setCari] = useState(''), S = [...store.getAllSiswa(form.jenjang)].sort((a, b) => a.nama.localeCompare(b.nama, 'id')), khusus = Array.isArray(form.assignedTo), A = form.assignedTo || [], k = cari.trim().toLowerCase(), L = S.filter(s => !k || s.nama.toLowerCase().includes(k)), R = useRangka();
  const mode = i => { if (!i && sudah.size) { R.kabari('Tidak bisa diubah', { sub: 'Sudah ada siswa yang mengumpulkan latihan khusus ini.', ikon: 'kunci', w: 'amber' }); return; } set(i ? { assignedTo: form.assignedTo || [], graded: false } : { assignedTo: null, graded: true }); };
  const balik = (id, e) => { if (A.includes(id) && sudah.has(id)) { B(e.currentTarget).set({ x: 8 }).ke({ x: 0 }, 'riang'); getar(30); R.kabari('Siswa ini sudah mengumpulkan', { ikon: 'kunci', w: 'amber' }); return; } getar(7); set({ assignedTo: A.includes(id) ? A.filter(x => x !== id) : [...A, id] }); };
  return <Lembar penuh judul="Untuk siapa" onTutup={onTutup}>{({ tutup }) => <><div className="a-dalam-sekat"><Sekat nama="Untuk siapa" isi={['Semua kelas ' + form.jenjang, 'Siswa tertentu']} nilai={khusus ? 1 : 0} ubah={mode} /></div>
    {khusus ? <><BarisSetelan i="grafik" w="petrol" judul="Dihitung ke nilai" ket={form.graded ? 'Masuk rata-rata tugas siswa' : 'Hanya latihan, poinnya seperlima'}><Saklar label="Dihitung ke nilai" nyala={form.graded} ubah={v => set({ graded: v })} /></BarisSetelan><label className="a-cari"><Ik n="cari" u={21} /><input className="a-isian" type="search" value={cari} onChange={e => setCari(e.target.value)} placeholder="Cari nama" aria-label="Cari nama" /></label><Bagian judul={A.length ? `${A.length} dipilih` : 'Pilih siswanya'} aksi={A.length === S.length ? 'Kosongkan' : 'Pilih semua'} onAksi={() => set({ assignedTo: A.length === S.length ? [...sudah] : S.map(s => s.id) })} />{L.map(s => <Baris key={s.id} className="a-baris-centang" kiri={<Muka nama={s.nama} foto={store.getPhoto(s.id)} u={42} />} judul={s.nama} ket={sudah.has(s.id) ? 'Sudah mengumpulkan' : undefined} kanan={<span className="a-kotak-cek"><Ik n="cek" u={18} /></span>} aria-pressed={A.includes(s.id)} onClick={e => balik(s.id, e)} />)}</> : <p className="a-kecil-abu a-dalam-baris">{S.length} siswa kelas {form.jenjang} menerima tugas ini.</p>}
    <div className="a-isi-kaki a-kaki-lengket"><Tmb gaya="utama lebar" disabled={khusus && !A.length} onClick={() => tutup()}>Selesai</Tmb></div></>}</Lembar>;
}

// Satu soal di daftar susunan, bisa diseret lewat pegangannya
export const KartuSoal = ({ s, i, n, pindah, poin = true, onBuka }) => { const k = kurangSoal(s); return <div data-k={s.id} className="a-kartu-soal" data-kurang={k ? '' : undefined}><button type="button" className="a-pegangan" data-pegang="" data-tahan="" aria-label={`Pindahkan soal ${i + 1}, tekan panah atas atau bawah`} onKeyDown={panahSusun(i, n, pindah)}><Ik n="pegang" u={20} /></button><button type="button" className="a-kartu-soal-isi" onClick={onBuka}><small><Ik n={ikonBentuk(s.type)} u={16} />{i + 1}. {NAMA_TIPE[s.type] || 'Bentuk lain'}{poin ? `, ${s.poin} poin` : ''}</small><b>{rapat(s.pertanyaan?.trim() || 'Belum ada pertanyaan')}</b>{k ? <Cap w="karang">{k}</Cap> : kunciSingkat(s) && <span className="a-kunci-singkat">{rapat(kunciSingkat(s))}</span>}</button>{s.gambar && <img src={s.gambar} alt="" />}</div>; };

// ─── Layar ───
// Tugas dari paket isi bawaan BAB: soalnya diunduh dulu, lalu dibuka seperti tugas yang sedang ditulis
export function BuatDariPaket({ paket, ...p }) {
  const [id, kode] = String(paket).split('.'), b = cariBab(id), G = useIsi(b?.guru ? id : null, 'guru'), t = G.isi?.paket.find(x => x.id === kode);
  if (!b?.guru || (G.isi && !t)) return <Gulir><KepalaPulang judul="Buat tugas" /><Senyap gambar="box_t" raut="sedih" judul="Paket ini sudah tidak ada" /></Gulir>;
  if (!t) return <MuatIsi gagal={G.gagal} ulang={G.ulang} judul="Buat tugas" />; const jenjang = JENJANG.includes(p.jenjang) ? p.jenjang : JENJANG.find(j => tingkat(j) === b.tingkat) || b.tingkat;
  return <BuatTugas {...p} paket={paket} jenjang={jenjang} mapel={b.mapel} bab={namaDiKelas(p.store, b, jenjang)} awal={{ judul: judulPaket(t), soal: t.soal }} />;
}
export function BuatTugas({ store, editId, ...p }) {
  const lama = editId ? store.getTugas().find(t => t.id === editId) : null, [asal] = useState(() => (p.dariArsip ? store.getTugasArsip().find(t => t.id === p.dariArsip) : null)), R = useRangka(), polos = !editId && !['presetAssignedTo', 'presetJenjang', 'jenjang', 'mapel', 'bab', 'dariArsip', 'paket'].some(k => p[k]);
  const [draf] = useState(() => (polos ? bacaDraf() : null)), [form, setForm] = useState(() => (draf ? { ...formAwal(null, {}), ...draf.form } : asal ? { ...formAwal(asal, p), deadline: '', scheduledAt: null, assignedTo: null, graded: true } : formAwal(lama, p))), [soal, setSoal] = useState(() => (draf ? draf.soal : lama || asal ? daftarSoal(lama || asal).map(q => ({ ...q, id: q.id || uid() })) : (p.awal?.soal || []).map(q => ({ ...JSON.parse(JSON.stringify(q)), id: uid() })))), [pulih, setPulih] = useState(!!draf);
  const [lembar, setLembar] = useState(null), [buka, setBuka] = useState(null), [tanya, setTanya] = useState(false), [sibuk, setSibuk] = useState(false), selesai = useRef(false), el = useRef(null), set = x => setForm(f => ({ ...f, ...x }));
  const kumpul = useMemo(() => (editId ? store.getSubs().filter(s => s.tugasId === editId) : []), [store._subs, editId]), sudah = useMemo(() => new Set(kumpul.map(s => s.siswaId)), [kumpul]);
  useEffect(() => { if (!polos) return; const t = setTimeout(() => { if (!selesai.current && (form.judul.trim() || soal.length)) simpanDraf(form, soal); }, 500); return () => clearTimeout(t); }, [form, soal]);
  const pindah = (i, k) => setSoal(s => pindahkan(s, i, k)); useSusun(el, pindah); const [ganda, setGanda] = useState(0); useFlip(el, ganda);
  if (editId && !lama) return <Gulir><KepalaPulang judul="Ubah tugas" /><Senyap gambar="box_t" raut="sedih" judul="Tugas ini sudah tidak ada">Mungkin sudah dihapus atau diarsipkan.</Senyap></Gulir>;

  const khusus = Array.isArray(form.assignedTo), total = soal.reduce((a, q) => a + (Number(q.poin) || 0), 0), jadwal = form.scheduledAt && new Date(form.scheduledAt).getTime() > Date.now() ? new Date(form.scheduledAt) : null, rusak = soal.filter(q => kurangSoal(q)), nSiswa = store.getAllSiswa(form.jenjang).length;
  const tiada = [!form.judul.trim() && ['judul', 'judul'], !form.deadline && ['tenggat', 'tenggat'], !soal.length && ['soal', 'tambah'], khusus && !form.assignedTo.length && ['siswa', 'untuk']].filter(Boolean), nama = tiada.map(k => k[0]);
  const kurang = [tiada.length && [`Belum ada ${nama.length > 2 ? nama.slice(0, -1).join(', ') + ', dan ' + nama[nama.length - 1] : nama.join(' dan ')}`, tiada[0][1]], rusak.length && [`${rusak.length} soal belum lengkap`, rusak[0].id], jadwal && form.deadline && jadwal > new Date(form.deadline + 'T23:59:59') && ['Jadwal terbitnya lewat dari tenggat', 'terbit'], jadwal && lama && lama.status !== 'scheduled' && kumpul.length > 0 && ['Sudah ada yang mengumpulkan, jadi tidak bisa dijadwalkan', 'terbit']].filter(Boolean);
  const loncat = ([, ke]) => { getar(8); if (ke === 'judul') document.querySelector('.a-judul-tugas')?.focus(); else if (soal.some(q => q.id === ke)) setBuka(ke); else setLembar(ke); };
  const masuk = S => { setSoal(s => [...s, ...S]); setGanda(g => g + 1); if (S.length === 1 && kurangSoal(S[0])) setBuka(S[0].id); else { Bunyi.letup(); R.kabari(`${S.length} soal ditambahkan`, { ikon: 'cek', w: 'hijau' }); } };
  const up = (id, x) => setSoal(s => s.map(q => (q.id === id ? { ...q, ...x } : q)));

  async function simpan() {
    setSibuk(true);
    const S = soal.map(q => rapikanSoal(q, { kunciTetap: kumpul.length > 0 })), data = { judul: form.judul.trim(), mapel: form.mapel, jenjang: form.jenjang, deadline: form.deadline, deskripsi: form.deskripsi.trim(), materi: form.materi, soal: S, poinMax: S.reduce((a, q) => a + q.poin, 0) || 100, assignedTo: khusus ? form.assignedTo : null, graded: form.graded, scheduledAt: jadwal ? form.scheduledAt : null, periode: lama?.periode || store.getActivePeriode(), ...(asal ? { dariArsip: asal.id } : {}), ...(p.paket ? { dariPaket: p.paket } : {}) };
    try {
      if (editId) await store.updateTugas(editId, { ...data, status: jadwal ? 'scheduled' : 'aktif', draf: null }); else await store.addTugas(data);
      selesai.current = true; if (polos) buangDraf(); Bunyi.naik?.();
      const tgl = `Tenggat ${dekat(dariIso(form.deadline))}`, siapa = khusus ? `${form.assignedTo.length} siswa` : `kelas ${form.jenjang}`;
      R.kembali(); setTimeout(() => R.kabari(editId && lama.status !== 'scheduled' ? 'Perubahan tersimpan' : jadwal ? `Terbit ${dekat(jadwal)} pukul ${jamTulis(jadwal)}` : `${S.length} soal terbit untuk ${siapa}`, { sub: editId && lama.status !== 'scheduled' ? form.judul : tgl, ikon: jadwal ? 'jam' : 'pena', w: 'amber' }), 320);
    } catch (e) { R.kabari('Belum tersimpan', { sub: e?.message || 'Periksa internetmu, lalu coba lagi.', ikon: 'seru', w: 'karang', lama: 6000 }); } finally { setSibuk(false); }
  }
  const mauSimpan = () => { if (editId && kumpul.length && sidikSoal(soal) !== sidikSoal(daftarSoal(lama))) setTanya(true); else simpan(); };
  const q = buka && soal.find(x => x.id === buka), I = (i, w, judul, ket, ke, isi) => <Baris kiri={<Ubin n={i} w={w} />} judul={judul} ket={ket} kanan={isi} onClick={() => setLembar(ke)} />;

  return <><Gulir isi="a-luas" kaki={<div className="a-kaki-buat">{kurang.length > 0 && <button type="button" className="a-kurang-baris" onClick={() => loncat(kurang[0])}>{kurang.map(k => k[0]).join('. ')}</button>}{editId && lama.status !== 'scheduled' ? <Tmb gaya="utama lebar" disabled={sibuk || kurang.length > 0} onClick={mauSimpan}>{sibuk ? 'Menyimpan' : 'Simpan perubahan'}</Tmb> : <TombolTahan disabled={sibuk || kurang.length > 0} onTahan={mauSimpan}>{sibuk ? 'Menerbitkan' : jadwal ? 'Tahan untuk menjadwalkan' : 'Tahan untuk menerbitkan'}</TombolTahan>}</div>}>
    <KepalaPulang judul={editId ? 'Ubah tugas' : 'Buat tugas'} />
    <div className="a-dua-kolom a-kolom-buat"><section>
      <textarea className="a-judul-tugas" rows={1} value={form.judul} onChange={e => set({ judul: e.target.value.replace(/\n/g, ' ') })} placeholder="Judul tugas" aria-label="Judul tugas" ref={x => { if (x) { x.style.height = 'auto'; x.style.height = x.scrollHeight + 'px'; } }} />
      {pulih && <div className="a-kotak-info"><Ik n="simpan" u={22} /><div>Lanjutan dari yang kamu tulis {dekat(draf.t)} pukul {jamTulis(draf.t)}. <button type="button" className="a-tautan" onClick={() => { buangDraf(); setPulih(false); setForm(formAwal(null, {})); setSoal([]); getar(12); }}>Mulai dari kosong</button></div></div>}
      {kumpul.length > 0 && <div className="a-kotak-info" data-w="amber"><Ik n="info" u={22} /><div><b>{kumpul.length} siswa sudah mengumpulkan.</b> Nilai mereka tidak dihitung ulang kalau soal atau kuncinya diubah. Siswa yang sedang mengerjakan diminta mulai lagi.</div></div>}
      <div className="a-daftar-atur">
        {I('buku', 'petrol', `${form.mapel}, kelas ${form.jenjang}`, 'Pelajaran dan kelas', 'kelas')}
        {I('lab', 'hijau', form.materi || 'Pilih bab', 'Bab', 'bab')}
        {I('kalender', 'karang', form.deadline ? tulisTgl(dariIso(form.deadline), { hari: true }) : 'Pilih tenggat', form.deadline ? `Tenggat, ${labelHari(dariIso(form.deadline))}` : 'Tenggat', 'tenggat')}
        {I('orang', 'langit', khusus ? `${form.assignedTo.length} siswa tertentu` : `Semua kelas ${form.jenjang}`, khusus ? (form.graded ? 'Dihitung ke nilai' : 'Latihan khusus, tidak masuk nilai') : `${nSiswa} siswa, dihitung ke nilai`, 'untuk')}
        {!(editId && lama.status !== 'scheduled') && I('jam', 'amber', jadwal ? `${tulisTgl(jadwal, { hari: true })}, ${jamTulis(jadwal)}` : 'Langsung terbit', jadwal ? 'Terbit sendiri pada waktunya' : 'Bisa dijadwalkan untuk nanti', 'terbit')}
        {I('teks', 'ungu', form.deskripsi ? 'Petunjuk' : 'Tulis petunjuk', form.deskripsi ? <Tulisan className="a-satu-baris">{form.deskripsi}</Tulisan> : 'Boleh dikosongkan', 'petunjuk')}
      </div></section>
    <section><Bagian judul={soal.length ? `${soal.length} soal, ${total} poin` : 'Soal'} aksi={soal.length ? 'Tambah' : undefined} onAksi={() => setLembar('tambah')} />
      <div className="a-daftar-soal" ref={el}>{soal.map((s, i) => <KartuSoal key={s.id} s={s} i={i} n={soal.length} pindah={pindah} onBuka={() => setBuka(s.id)} />)}</div>
      {soal.length ? <div className="a-dalam-baris"><Tmb gaya="lembut lebar" i="plus" onClick={() => setLembar('tambah')}>Tambah soal</Tmb></div> : <div className="a-mulai-soal"><button type="button" onClick={() => setLembar('draf')}><Ik n="ajaib" u={26} /><b>Susun draf</b><small>{form.materi ? 'Dari bahan bab ini' : 'Dari bahan bab yang kamu pilih'}</small></button><button type="button" onClick={() => setLembar('tambah')}><Ik n="pena" u={26} /><b>Tulis sendiri</b><small>Empat belas bentuk soal, arsip, atau Excel</small></button></div>}
    </section></div></Gulir>
    {q && <LembarSoal key={q.id} q={q} ke={soal.indexOf(q) + 1} up={x => up(q.id, x)} onSalin={() => { const b = { ...JSON.parse(JSON.stringify(q)), id: uid() }; setSoal(s => { const i = s.findIndex(x => x.id === q.id); return [...s.slice(0, i + 1), b, ...s.slice(i + 1)]; }); setGanda(g => g + 1); R.kabari('Soal disalin', { ikon: 'salin' }); }} onHapus={() => { const i = soal.indexOf(q); setSoal(s => s.filter(x => x.id !== q.id)); setGanda(g => g + 1); R.kabari('Soal dihapus', { sub: 'Sentuh untuk mengembalikan', ikon: 'sampah', w: 'karang', lama: 5200, saat: () => { setSoal(s => [...s.slice(0, i), q, ...s.slice(i)]); setGanda(g => g + 1); } }); }} onTutup={() => setBuka(null)} />}
    {lembar === 'kelas' && <LembarKelas form={form} set={set} terkunci={kumpul.length > 0} onTutup={() => setLembar(null)} />}
    {lembar === 'bab' && <LembarBab store={store} mapel={form.mapel} jenjang={form.jenjang} nilai={form.materi} onPilih={b => set({ materi: b })} onTutup={() => setLembar(null)} />}
    {lembar === 'tenggat' && <LembarTanggal judul="Tenggat" ket="Tugas ditutup pukul 23.59 di hari itu." nilai={form.deadline} min={editId ? undefined : isoTgl()} cepat={[['Besok', hariLagi(1)], ['3 hari lagi', hariLagi(3)], ['Seminggu lagi', hariLagi(7)]]} ya="Tenggat" onPilih={t => set({ deadline: t })} onTutup={() => setLembar(null)} />}
    {lembar === 'terbit' && <LembarTanggal judul="Waktu terbit" ket="Siswa belum melihat tugas ini sebelum waktunya." nilai={jadwal ? isoTgl(jadwal) : hariLagi(1)} jam={jadwal ? `${String(jadwal.getHours()).padStart(2, '0')}:${String(jadwal.getMinutes()).padStart(2, '0')}` : '07:00'} min={isoTgl()} maks={form.deadline || undefined} ya="Terbit" hapus={jadwal ? 'Terbitkan langsung saja' : undefined} onHapus={() => set({ scheduledAt: null })} onPilih={(t, j) => { const d = new Date(`${t}T${j}:00`); if (d.getTime() <= Date.now()) { R.kabari('Waktunya sudah lewat', { sub: 'Tugas langsung terbit begitu kamu menahan tombolnya.', ikon: 'info' }); set({ scheduledAt: null }); } else set({ scheduledAt: d.toISOString() }); }} onTutup={() => setLembar(null)} />}
    {lembar === 'untuk' && <LembarUntuk store={store} form={form} set={set} sudah={sudah} onTutup={() => setLembar(null)} />}
    {lembar === 'petunjuk' && <LembarPetunjuk nilai={form.deskripsi} onSimpan={t => set({ deskripsi: t })} onTutup={() => setLembar(null)} />}
    {lembar === 'tambah' && <LembarTambah mapel={form.mapel} bab={form.materi} nArsip={(store.getTugasArsip?.() || []).length} onTulis={s => masuk([s])} nPaket={babBerpaket(form.mapel, form.jenjang).length} onPaket={() => setLembar('paket')} onDraf={() => setLembar('draf')} onArsip={() => setLembar('arsip')} onMasuk={masuk} onTutup={() => setLembar(l => (l === 'tambah' ? null : l))} />}
    {lembar === 'draf' && <LembarDraf mapel={form.mapel} jenjang={form.jenjang} bab={form.materi} onPakai={masuk} onTutup={() => setLembar(null)} />}
    {lembar === 'paket' && <LembarPaket store={store} mapel={form.mapel} jenjang={form.jenjang} bab={form.materi} onPakai={masuk} onTutup={() => setLembar(null)} />}
    {lembar === 'arsip' && <LembarArsip store={store} mapel={form.mapel} jenjang={form.jenjang} onPakai={masuk} onTutup={() => setLembar(null)} />}
    {tanya && <Tanya judul="Susunan soalnya berubah" ket={`${kumpul.length} siswa sudah mengumpulkan. Nilai mereka tetap dari soal yang lama, dan pembahasannya bisa tidak cocok lagi.`} ya="Tetap simpan" onYa={simpan} onTutup={() => setTanya(false)} />}</>;
}
