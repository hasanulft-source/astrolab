// Cek awal dan cek akhir: dua belas soal yang setara, jadi siswa dan guru bisa melihat kenaikannya. Tidak masuk nilai.
import './bab.css';
import { useEffect, useRef, useState } from 'react';
import { Bunyi, getar, muncul } from '../pegas';
import { Lembar, useRangka } from '../rangka';
import { Bagian, Baris, Bulat, Cap, CincinIsi, Ganti, Gulir, KepalaPulang, Lajur, Lipat, Maskot, Senyap, Tmb, rapat, tulisBuka } from '../dasar';
import { Ik } from '../ikon';
import { Soal } from '../soal/main';
import { IsiBahas, Uraian } from '../soal/bahas';
import { MuatIsi } from './muat';
import { cariBab } from '../isi/bab/katalog';
import { bukaIsi, useIsi } from '../../utils/isi-bab';
import { withTimeout } from '../../utils/helpers';

// Berapa yang betul di tiap pertemuan
const perPertemuan = (S, B, n) => Array.from({ length: n }, (_, i) => { const K = S.map((s, k) => [s, k]).filter(([s]) => s.p === i + 1); return [K.filter(([, k]) => B[k]).length, K.length]; });

export function Cek({ isi: id, jenis = 'awal', user, store, navigate }) {
  const b = cariBab(id), { isi, gagal, ulang } = useIsi(b ? id : null); if (!b) return <Gulir><KepalaPulang judul="Cek" /><Senyap judul="Cek ini sudah tidak ada" raut="biasa" /></Gulir>;
  return isi ? <Jalankan key={jenis} b={b} S={jenis === 'awal' ? isi.cekAwal : isi.cekAkhir} jenis={jenis} {...{ user, store, navigate }} /> : <MuatIsi gagal={gagal} ulang={ulang} judul={jenis === 'awal' ? 'Cek awal' : 'Cek akhir'} />;
}
function Jalankan({ b, S, jenis, user, store, navigate }) {
  const R = useRangka(), awal = jenis === 'awal', m = store.getIsiMaju?.(b.id) || {}, N = S.length, [mulai, setMulai] = useState(!(awal && m.awal)), [i, setI] = useState(0), [J, setJ] = useState({}), [hasil, setHasil] = useState(() => (awal && m.awal ? { ...m.awal, B: [...String(m.awal.j || '')].map(x => x === '1') } : null)), [keluar, setKeluar] = useState(false), [sibuk, setSibuk] = useState(false), lalu = useRef(m), nJ = Object.values(J).filter(x => x !== undefined).length;
  const kumpul = async () => {
    const B = S.map((s, k) => J[k] === s.jawaban), n = B.filter(Boolean).length, r = { b: n, n: N, t: Date.now(), j: B.map(x => (x ? 1 : 0)).join('') }; setSibuk(true);
    const patch = awal ? { awal: r } : !lalu.current.akhir ? { akhir: r } : (lalu.current.ulang?.b || 0) < n ? { ulang: r } : null; // yang dipakai guru membandingkan: percobaan pertama
    try { if (user.role === 'siswa' && patch) await withTimeout(store.catatIsi(b.id, patch), 9000); setHasil({ ...r, B }); setMulai(false); if (awal) Bunyi.benar(); else Bunyi.naik(); }
    catch { R.kabari('Belum tersimpan', { sub: 'Jawabanmu masih di sini. Cek internetmu, lalu coba lagi.', ikon: 'seru', w: 'karang' }); } finally { setSibuk(false); }
  };
  if (!mulai && hasil) return <Hasil {...{ b, S, J, hasil, awal, navigate, user }} P={user.role === 'siswa' ? bukaIsi(store, b, user.jenjang).P : null} lama={lalu.current} lagi={() => { setJ({}); setI(0); lalu.current = store.getIsiMaju?.(b.id) || {}; setHasil(null); setMulai(true); }} />;
  const q = S[i];
  return <div className="a-kuis"><div className="a-kuis-atas"><Bulat n="tutup" u={24} label="Keluar" onClick={() => (nJ ? setKeluar(true) : R.kembali())} /><Lajur isi={(i + (J[i] !== undefined ? 1 : 0)) / N} /><span className="a-hitung-cek">{i + 1}/{N}</span></div>
    <Ganti kunci={i} className="a-soal"><Soal key={i} q={q} j={J[i]} ubah={v => setJ(x => ({ ...x, [i]: v }))} benih={user.id} ke={awal ? 'Cek awal. Tidak apa-apa kalau belum tahu.' : 'Cek akhir'} /></Ganti>
    <div className="a-kuis-bawah">{i > 0 && <Tmb gaya="lembut" onClick={() => { setI(i - 1); getar(6); }}>Sebelumnya</Tmb>}{i < N - 1 ? <Tmb gaya={J[i] === undefined ? 'polos' : 'utama'} onClick={() => { setI(i + 1); getar(6); }}>{J[i] === undefined ? 'Belum tahu, lewati' : 'Lanjut'}</Tmb> : <Tmb gaya="utama" disabled={sibuk || !nJ} onClick={kumpul}>{sibuk ? 'Menyimpan' : nJ < N ? `Selesai, ${N - nJ} kosong` : 'Lihat hasil'}</Tmb>}</div>
    {keluar && <Lembar judul="Berhenti di sini?" ket="Jawaban yang sudah kamu isi tidak disimpan." onTutup={() => setKeluar(false)}>{({ tutup }) => <div className="a-isi-kaki"><Tmb gaya="utama lebar" onClick={() => tutup()}>Lanjut mengerjakan</Tmb><Tmb gaya="polos lebar" onClick={() => { tutup(); R.kembali(); }}>Berhenti</Tmb></div>}</Lembar>}</div>;
}
function Hasil({ b, S, J, hasil, awal, lama, navigate, user, lagi, P }) {
  const R = useRangka(), el = useRef(null), T = perPertemuan(S, hasil.B, b.p.length), boleh = i => !P || P[i].boleh, lemah = T.findIndex(([x, n], i) => x < n && boleh(i)), adaBuka = !P || P.some(x => x.boleh), a = lama.awal, naik = a ? hasil.b - a.b : null, [buka, setBuka] = useState(null), salah = Object.keys(J).length ? S.map((q, i) => [q, i]).filter(([, i]) => !hasil.B[i]) : [], pakai = p => navigate('pelajaran', { isi: b.id, p }, { ganti: true, dari: null });
  useEffect(() => { muncul([...el.current.children], { dari: { x: 26, o: 0 }, selang: 45, tunda: 260 }); if (!awal && hasil.b / hasil.n >= .7) { const t = setTimeout(() => R.serpih(R.W / 2, R.H * .3, 42, 1), 420); return () => clearTimeout(t); } }, []);
  return <Gulir kaki={awal ? (adaBuka ? <Tmb gaya="utama lebar" onClick={() => pakai(lemah < 0 ? 1 : lemah + 1)}>{lemah < 0 ? 'Mulai dari Pertemuan 1' : `Mulai dari Pertemuan ${lemah + 1}`}</Tmb> : <Tmb gaya="utama lebar" onClick={() => R.kembali()}>Selesai</Tmb>) : <><Tmb gaya="lembut" i="ulang" onClick={lagi}>Coba lagi</Tmb><Tmb gaya="utama" onClick={() => (lemah < 0 ? R.kembali() : pakai(lemah + 1))}>{lemah < 0 ? 'Selesai' : `Ke Pertemuan ${lemah + 1}`}</Tmb></>}><KepalaPulang judul={awal ? 'Hasil cek awal' : 'Hasil cek akhir'} />
    <div className="a-hasil-cek"><Maskot jenis={!awal && hasil.b / hasil.n >= .7 ? 'box_o_lompat' : 'box_o'} raut={hasil.b / hasil.n >= .5 ? 'senang' : 'biasa'} l={118} /><div><h1>{hasil.b} dari {hasil.n}</h1><p>{awal ? 'Ini baru titik awalmu. Yang belum tepat dipelajari di pertemuannya.' : naik === null ? 'Lihat pertemuan mana yang masih perlu diulang.' : naik > 0 ? `Naik ${naik} dari cek awal. Waktu itu ${a.b} yang betul.` : naik === 0 ? `Sama dengan cek awal, ${a.b} yang betul. Ulangi pertemuan yang masih kosong.` : `Waktu cek awal ${a.b} yang betul. Coba baca lagi pembahasannya.`}</p></div></div>
    {!awal && a && <div className="a-naik-cek"><div><span>Cek awal</span><Lajur isi={a.b / a.n} w="var(--tinta-3)" /><b>{a.b}</b></div><div><span>Cek akhir</span><Lajur isi={hasil.b / hasil.n} /><b>{hasil.b}</b></div></div>}
    <Bagian judul="Tiap pertemuan" /><div ref={el}>{T.map(([x, n], i) => <Baris key={i} sela={62} kiri={<CincinIsi u={46} isi={n ? x / n : 0} w={x === n ? undefined : x ? 'var(--amber)' : 'var(--alur)'} dalam={x === n ? <Ik n="cek" u={18} /> : `${x}/${n}`} />} judul={b.p[i]} ket={(x === n ? 'Sudah kuat' : x ? 'Sebagian sudah tahu' : awal ? 'Mulai dari dasar' : 'Perlu diulang') + (boleh(i) ? '' : `, ${tulisBuka(P[i].kapan)}`)} onClick={boleh(i) ? () => pakai(i + 1) : undefined} />)}</div>
    {!awal && salah.length > 0 && <><Bagian judul="Yang belum tepat" />{salah.map(([q, i]) => <div className="a-salah-latihan" key={i}><button type="button" className="a-baris" aria-expanded={buka === i} style={{ '--sela': '46px' }} onClick={() => setBuka(buka === i ? null : i)}><span className="a-ubin" data-w="karang" style={{ width: 34, height: 34, borderRadius: 12 }}>{i + 1}</span><span><b>{rapat(q.pertanyaan)}</b></span><Ik n="bawah" u={20} /></button><Lipat buka={buka === i}><div className="a-isi-salah"><IsiBahas soal={q} r={{ correct: false, pickedAnswer: J[i] ?? null }} /><Uraian>{q.pembahasan}</Uraian></div></Lipat></div>)}</>}
    {awal && <p className="a-catatan-daftar">{user.role === 'siswa' ? 'Cek awal cukup sekali. Kunci jawabannya baru dibahas di materi, supaya cek akhirmu nanti adil.' : <Cap i="info">Hasil guru tidak disimpan</Cap>}</p>}
  </Gulir>;
}
