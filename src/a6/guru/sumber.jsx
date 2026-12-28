// Dari mana soal berasal: ditulis sendiri, disusun dari bahan bab, diambil dari arsip, atau dari Excel.
import { useMemo, useRef, useState } from 'react';
import { B, getar, muncul } from '../pegas';
import { Ik } from '../ikon';
import { Lembar, useRangka } from '../rangka';
import { Bagian, Baris, Bulat, Cap, Lipat, Senyap, Tmb, Ubin, rapat } from '../dasar';
import { Tabel } from '../soal/main';
import { HURUF, NAMA_TIPE } from '../../utils/kuis-nilai';
import { uid } from '../../utils/helpers';
import { urutBab } from '../../utils/bab';
import { downloadTemplateSoal, importSandboxFromExcel, importSoalFromExcel } from '../../utils/excel';
import { NUMERASI, TINGKAT, bahanDraf, susunDraf } from '../isi/draf';
import { NAMA_TOPIK, TOPIK } from '../isi/topik';
import { ikonMapel, wMapel } from '../isi/gambar';
import { tingkat } from '../../utils/kelas';
import { BENTUK_SOAL, soalBaru } from './editor';
import { ambilContoh, daftarSoal, mapelJenjang } from './bersama';
import { babBerpaket, judulPaket } from './isi-bab';
import { semesterKini, useIsi } from '../../utils/isi-bab';
import { babCocok } from '../../utils/bab';

const angkaTulis = v => String(v).replace('.', ',');
// Kunci jawaban dalam satu baris, supaya guru bisa memeriksa tanpa membuka soalnya
export function kunciSingkat(q) {
  switch (q.type) {
    case 'pg': case 'excel': return q.opsi?.[q.jawaban] ? `${HURUF[q.jawaban]}. ${q.opsi[q.jawaban]}` : '';
    case 'komplex': return (q.jawaban || []).map(i => HURUF[i]).join(', ');
    case 'tf': return q.jawaban === 1 ? 'Salah' : 'Benar';
    case 'angka': case 'geser': return q.jawabanAngka === null || q.jawabanAngka === undefined ? '' : `${angkaTulis(q.jawabanAngka)} ${q.satuan || ''}`.trim() + (Number(q.toleransi) ? `, boleh selisih ${angkaTulis(q.toleransi)}` : '');
    case 'pasang': return (q.kiri || []).map((k, i) => `${k} dengan ${(q.kanan || [])[(q.jawaban || [])[i]] || '…'}`).slice(0, 2).join('; ') + ((q.kiri || []).length > 2 ? ', dan lainnya' : '');
    case 'urut': return (q.urutan || []).join(', ');
    case 'grafik': return `${(q.titik || []).length} titik`;
    case 'essay': return (q.rubrik || []).length ? `Rubrik ${q.rubrik.length} butir` : 'Dinilai olehmu';
    case 'refleksi': return 'Dinilai olehmu';
    default: return '';
  }
}

// ─── Dari Excel ───
export async function bacaExcel(f) {
  const S = await importSoalFromExcel(f); if (S.length) return { soal: S, catatan: '' };
  // Berkas tabel latihan (punya lembar "Tabel") menjadi satu soal
  let x = null; try { x = await importSandboxFromExcel(f); } catch (e) { if (!/Sheet "Tabel" tidak ditemukan/.test(e?.message || '')) throw e; }
  if (!x) throw new Error('Tidak ada soal yang terbaca. Pakai susunan kolom seperti di contoh berkas.');
  return { soal: [{ id: uid(), type: 'sandbox', pertanyaan: x.pertanyaan || 'Kerjakan tabel berikut.', tugas: x.tugas, poinSandbox: x.poinSandbox, tabel: x.tabel, jawaban: x.jawaban, lanjutan: x.lanjutan, poin: x.poinSandbox + x.lanjutan.reduce((a, l) => a + (Number(l.poin) || 0), 0) }], catatan: (x.peringatan || []).join(' ') };
}

// ─── Tambah soal ───
export function LembarTambah({ mapel, bab, nArsip, nPaket = 0, hanya, onTulis, onDraf, onArsip, onPaket, onMasuk, onTutup }) {
  const [sibuk, setSibuk] = useState(false), R = useRangka(), inf = mapel === 'Informatika';
  const excel = async (e, tutup) => { const f = e.target.files?.[0]; e.target.value = ''; if (!f) return; setSibuk(true); try { const { soal, catatan } = await bacaExcel(f); await tutup(); onMasuk(soal); R.kabari(`${soal.length} soal masuk`, { sub: catatan || f.name, ikon: 'excel', w: 'hijau' }); } catch (x) { R.kabari('Berkasnya belum terbaca', { sub: x?.message, ikon: 'seru', w: 'karang', lama: 6000 }); } finally { setSibuk(false); } };
  const kisi = (B_, tutup) => <div className="a-kisi-bentuk">{B_.map(b => <button type="button" key={b.id} onClick={() => tutup().then(() => onTulis(soalBaru(b.id)))}><Ik n={b.i} u={25} /><b>{NAMA_TIPE[b.id]}</b><small>{b.ket}</small></button>)}</div>;
  return <Lembar penuh besar judul="Tambah soal" onTutup={onTutup}>{({ tutup }) => <>{nPaket > 0 && <Baris kiri={<Ubin n="tugas" w="amber" />} judul="Paket siap pakai" ket="Soal T1 sampai T4 yang kamu tulis untuk bab ini" kanan={<Ik n="kanan" u={20} />} onClick={() => tutup().then(onPaket)} />}<Baris kiri={<Ubin n="ajaib" w="ungu" />} judul="Susun draf" ket={bab ? `Dari bahan ${bab}. Kamu yang memilih mana yang dipakai.` : 'Dari bahan bab. Kamu yang memilih mana yang dipakai.'} kanan={<Ik n="kanan" u={20} />} onClick={() => tutup().then(onDraf)} />
    <Baris kiri={<Ubin n="arsip" w="petrol" />} judul="Ambil dari arsip" ket={nArsip ? `${nArsip} tugas lama tersimpan` : 'Arsipnya masih kosong'} kanan={<Ik n="kanan" u={20} />} disabled={!nArsip} onClick={() => tutup().then(onArsip)} />
    <label className="a-baris a-baris-berkas"><Ubin n="excel" w="hijau" /><span><b>{sibuk ? 'Membaca berkas' : 'Dari Excel'}</b><small>{hanya ? 'Berkas soal Astrolab' : 'Soal biasa atau tabel latihan'}</small></span><Ik n="kanan" u={20} /><input type="file" accept=".xlsx" hidden disabled={sibuk} onChange={e => excel(e, tutup)} /></label><div className="a-dalam-baris"><Tmb gaya="polos kecil" i="unduh" onClick={() => ambilContoh(R, downloadTemplateSoal)}>Contoh berkas Excel</Tmb></div>
    <Bagian judul="Tulis sendiri" />{kisi(BENTUK_SOAL.filter(b => (hanya ? hanya.includes(b.id) : !b.inf || inf)), tutup)}{!inf && !hanya && <><Bagian judul="Untuk Informatika" />{kisi(BENTUK_SOAL.filter(b => b.inf), tutup)}</>}</>}</Lembar>;
}

// ─── Draf dari bahan bab ───
export function LembarDraf({ mapel, jenjang, bab, hanya, onPakai, onTutup }) {
  const [topik, setTopik] = useState(() => bahanDraf(mapel, jenjang, bab).topik), [T, setT] = useState(() => new Set(['C3', 'C4'])), [N, setN] = useState(() => new Set(['Hitung', 'Gambar', 'Bandingkan'])), [banyak, setBanyak] = useState(6), [H, setH] = useState(null), [ambil, setAmbil] = useState(() => new Set()), el = useRef(null), lihat = useRef(new Set());
  const pilihan = (TOPIK[`${mapel}|${tingkat(jenjang)}`] || []).map(t => t[0]), balik = (S, set) => (x, e) => { const n = new Set(S); n.has(x) ? n.delete(x) : n.add(x); set(n); getar(7); B(e.currentTarget).set({ s: n.has(x) ? .9 : 1.06 }).ke({ s: 1 }, 'riang'); }, tk = balik(T, setT), nm = balik(N, setN);
  const susun = n => susunDraf({ mapel, jenjang, bab, topik, tingkat: [...T], numerasi: [...N], bentuk: hanya, n }).map(x => ({ ...x, k: uid() }));
  const mulai = () => { const D = susun(banyak); setH(D); setAmbil(new Set()); lihat.current = new Set(D.map(d => d.soal.pertanyaan)); getar([8, 40, 8]); requestAnimationFrame(() => { if (!el.current) return; muncul([...el.current.children], { dari: { y: 34, o: 0 }, selang: 55 }); el.current.closest('.a-gulir-lembar')?.scrollTo({ top: el.current.offsetTop - 70, behavior: 'smooth' }); }); };
  const ganti = (i, e) => { const li = e.currentTarget.closest('.a-draf'), C = susun(16), baru = C.find(x => x.tingkat === H[i].tingkat && x.numerasi === H[i].numerasi && !lihat.current.has(x.soal.pertanyaan)) || C.find(x => !lihat.current.has(x.soal.pertanyaan)) || C[0]; if (!baru) return; lihat.current.add(baru.soal.pertanyaan); getar(9); setH(H.map((x, k) => (k === i ? { ...baru, k: x.k } : x))); B(li).set({ r: -1.5, s: .97 }).ke({ r: 0, s: 1 }, 'riang'); };
  const chip = (isi, aktif, f) => <div className="a-pilih-chip">{isi.map(([id, l]) => <button type="button" key={id} aria-pressed={aktif(id)} onClick={e => f(id, e)}>{l}</button>)}</div>;
  return <Lembar penuh besar judul="Susun draf" ket={topik ? `Bahannya ${NAMA_TOPIK[topik].toLowerCase()}, kelas ${jenjang}. Tidak ada yang terbit sebelum kamu mencentangnya.` : 'Pilih bahannya dulu.'} onTutup={onTutup}>{({ tutup }) => <>
    {(!topik || !bahanDraf(mapel, jenjang, bab).topik) && <><Bagian judul="Bahan" />{pilihan.length ? chip(pilihan.map(p => [p, NAMA_TOPIK[p]]), x => topik === x, x => { setTopik(x); setH(null); getar(7); }) : <p className="a-kecil-abu a-dalam-baris">Belum ada bahan untuk {mapel} kelas {jenjang}. Tulis soalnya sendiri dulu.</p>}</>}
    <Bagian judul="Tingkat" />{chip(TINGKAT, x => T.has(x), tk)}<Bagian judul="Numerasi" />{chip(NUMERASI.map(x => [x, x]), x => N.has(x), nm)}
    <div className="a-atur-baris a-tanpa-ubin"><span><b>Banyak soal</b><small>Paling banyak 12</small></span><span className="a-tambah-kurang"><Bulat n="minus" label="Kurangi" className="a-isi-lembut" disabled={banyak <= 2} onClick={() => setBanyak(banyak - 1)} /><b aria-live="polite">{banyak}</b><Bulat n="plus" label="Tambah" className="a-isi-lembut" disabled={banyak >= 12} onClick={() => setBanyak(banyak + 1)} /></span></div>
    {H && (H.length ? <><Bagian judul="Draf soal" aksi={ambil.size === H.length ? 'Kosongkan' : 'Pilih semua'} onAksi={() => setAmbil(ambil.size === H.length ? new Set() : new Set(H.map(x => x.k)))} /><div className="a-daftar-draf" ref={el}>{H.map((d, i) => { const ya = ambil.has(d.k), q = d.soal; return <div className={'a-draf' + (ya ? ' a-sudah' : '')} key={d.k}><button type="button" className="a-draf-isi" aria-pressed={ya} onClick={() => { const n = new Set(ambil); ya ? n.delete(d.k) : n.add(d.k); setAmbil(n); getar(8); }}><span className="a-kotak-cek"><Ik n="cek" u={18} /></span><span><small>{TINGKAT.find(t => t[0] === d.tingkat)[1]}{d.numerasi ? `, ${d.numerasi.toLowerCase()}` : ''}</small><b>{rapat(q.pertanyaan)}</b>{q.gambar && <img src={q.gambar} alt="Gambar soal" />}</span></button>{q.tabel && <Tabel isi={q.tabel} huruf={false} />}<div className="a-draf-kunci"><span><small>{NAMA_TIPE[q.type]}</small>{rapat(kunciSingkat(q))}</span><Bulat n="acak" label="Ganti dengan soal lain" u={20} onClick={e => ganti(i, e)} /></div></div>; })}</div></> : <Senyap gambar="box_m" raut="sedih" l={120} judul="Belum ada yang cocok">Coba centang tingkat atau numerasi yang lain.</Senyap>)}
    <div className="a-isi-kaki a-kaki-lengket">{H?.length ? <><Tmb gaya="utama lebar" disabled={!ambil.size} onClick={() => { const S = H.filter(x => ambil.has(x.k)).map(x => ({ ...x.soal, id: uid() })); tutup().then(() => onPakai(S)); }}>{ambil.size ? `Masukkan ${ambil.size} soal` : 'Centang soal yang dipakai'}</Tmb><Tmb gaya="polos lebar" onClick={mulai}>Susun ulang semuanya</Tmb></> : <Tmb gaya="utama lebar" i="ajaib" disabled={!topik || !(T.size || N.size)} onClick={mulai}>Susun draf</Tmb>}</div></>}</Lembar>;
}

// ─── Memilih soal dari beberapa kumpulan: arsip atau paket bab. L = [{ id, judul, ket, soal, kiri }] ───
function PilihSoal({ L, ambil, setAmbil, mula = null }) {
  const [buka, setBuka] = useState(mula), balik = (id, s) => setAmbil(a => { const x = { ...a }; if (x[id]) delete x[id]; else x[id] = s; return x; });
  return L.map(({ id, judul, ket, soal: S, kiri }) => { const d = S.filter((_, i) => ambil[`${id}|${i}`]).length; return <div key={id} className="a-arsip-pilih"><Baris judul={judul} ket={ket} kiri={kiri} kanan={<span className="a-kanan-deret">{d > 0 && <Cap w="amber">{d}</Cap>}<Ik n="bawah" u={20} className={buka === id ? 'a-putar' : ''} /></span>} aria-expanded={buka === id} onClick={() => setBuka(buka === id ? null : id)} />
    <Lipat buka={buka === id}><div className="a-arsip-soal"><Tmb gaya="polos kecil" onClick={() => setAmbil(a => { const x = { ...a }; S.forEach((s, i) => { if (d === S.length) delete x[`${id}|${i}`]; else x[`${id}|${i}`] = s; }); return x; })}>{d === S.length ? 'Batalkan semua' : 'Pilih semua'}</Tmb>{S.map((s, i) => <button type="button" key={i} className={'a-draf-isi' + (ambil[`${id}|${i}`] ? ' a-sudah' : '')} aria-pressed={!!ambil[`${id}|${i}`]} onClick={() => { balik(`${id}|${i}`, s); getar(7); }}><span className="a-kotak-cek"><Ik n="cek" u={18} /></span><span><small>{NAMA_TIPE[s.type] || 'Bentuk lain'}</small><b>{rapat(s.pertanyaan || 'Tanpa teks')}</b></span></button>)}</div></Lipat></div>; });
}
const KakiPilih = ({ ambil, tutup, onPakai }) => { const n = Object.keys(ambil).length; return <div className="a-isi-kaki a-kaki-lengket"><Tmb gaya="utama lebar" disabled={!n} onClick={() => { const S = Object.values(ambil).map(s => JSON.parse(JSON.stringify({ ...s, id: uid() }))); tutup().then(() => onPakai(S)); }}>{n ? `Masukkan ${n} soal` : 'Centang soal yang dipakai'}</Tmb></div>; };

// ─── Dari paket bab: T1 sampai T4 yang ditulis guru ───
export function LembarPaket({ store, mapel, jenjang, bab, onPakai, onTutup }) {
  const kini = semesterKini(store), semuaB = babBerpaket(mapel, jenjang), B_ = [...semuaB.filter(b => b.sem === kini), ...semuaB.filter(b => b.sem !== kini)], [id, setId] = useState(() => (B_.find(b => bab && babCocok(bab, { nomorBab: b.no, bab: b.judul })) || B_[0])?.id), b = B_.find(x => x.id === id), { isi, gagal, ulang } = useIsi(id, 'guru'), [ambil, setAmbil] = useState({});
  return <Lembar penuh besar judul="Paket siap pakai" ket={b ? `Bab ${b.no}, ${b.judul}` : ''} onTutup={onTutup}>{({ tutup }) => <>{B_.length > 1 && <div className="a-pilih-chip">{B_.map(x => <button type="button" key={x.id} aria-pressed={x.id === id} onClick={() => { setId(x.id); setAmbil({}); getar(6); }}>Bab {x.no}</button>)}</div>}
    {isi ? <PilihSoal key={id} ambil={ambil} setAmbil={setAmbil} L={isi.paket.map(p => ({ id: p.id, judul: judulPaket(p), ket: `${p.soal.length} soal, sesudah Pertemuan ${p.sesudah}`, soal: p.soal, kiri: <Ubin w="amber">{p.id}</Ubin> }))} /> : gagal ? <Senyap raut="sedih" judul="Paketnya belum terunduh"><Tmb gaya="utama" onClick={ulang} style={{ marginTop: 10 }}>Coba lagi</Tmb></Senyap> : <p className="a-kecil-abu a-dalam-baris" role="status">Mengambil paketnya</p>}
    <KakiPilih ambil={ambil} tutup={tutup} onPakai={onPakai} /></>}</Lembar>;
}

// ─── Dari arsip ───
export function LembarArsip({ store, mapel, jenjang, onPakai, onTutup }) {
  const [cari, setCari] = useState(''), [semua, setSemua] = useState(false), [ambil, setAmbil] = useState({}), k = cari.trim().toLowerCase();
  const L = useMemo(() => (store.getTugasArsip ? store.getTugasArsip() : []).filter(t => semua || t.mapel === mapel).filter(t => !k || `${t.judul} ${t.materi || ''} ${daftarSoal(t).map(s => s.pertanyaan).join(' ')}`.toLowerCase().includes(k)).sort((a, b) => (a.jenjang === jenjang ? 0 : 1) - (b.jenjang === jenjang ? 0 : 1) || urutBab(a.materi || '', b.materi || '')), [store._tugas, k, semua]);
  return <Lembar penuh besar judul="Ambil dari arsip" onTutup={onTutup}>{({ tutup }) => <><label className="a-cari"><Ik n="cari" u={21} /><input className="a-isian" type="search" value={cari} onChange={e => setCari(e.target.value)} placeholder="Cari judul, bab, atau isi soal" aria-label="Cari di arsip" /></label><div className="a-saring"><button type="button" aria-pressed={!semua} onClick={() => setSemua(false)}>{mapel}</button><button type="button" aria-pressed={semua} onClick={() => setSemua(true)}>Semua pelajaran</button></div>
    {!L.length && <Senyap gambar="box_t" raut="biasa" l={120} judul="Tidak ada yang cocok">Coba kata lain, atau lihat semua pelajaran.</Senyap>}
    <PilihSoal ambil={ambil} setAmbil={setAmbil} L={L.map(t => { const S = daftarSoal(t); return { id: t.id, judul: t.judul, ket: `Kelas ${t.jenjang}, ${S.length} soal${t.materi ? `, ${t.materi}` : ''}`, soal: S, kiri: <Ubin n={ikonMapel(t.mapel)} w={wMapel(t.mapel)} /> }; })} />
    <KakiPilih ambil={ambil} tutup={tutup} onPakai={onPakai} /></>}</Lembar>;
}
export const pilihanMapel = j => mapelJenjang(j);
