// Latihan mandiri dan simulasi: jawabannya langsung diperiksa, tidak masuk nilai.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { B, Bunyi, getar, muncul } from '../pegas';
import { Lembar, useRangka } from '../rangka';
import { Bagian, Bulat, Ganti, Gulir, KepalaPulang, Lipat, Maskot, Senyap, Tmb, rapat } from '../dasar';
import { tulisBuka } from './bersama';
import { Ik } from '../ikon';
import { Soal } from '../soal/main';
import { IsiBahas, Uraian } from '../soal/bahas';
import { benarSoal, catatJawaban, terjawab } from '../../utils/kuis-nilai';
import { collectLatihanPool, dedupSoal, kunciSoal } from '../../utils/latihan';
import { LULUS, bukaIsi, soalBab, soalPertemuan, pertanyaanTetap, useIsi, wujudSoal } from '../../utils/isi-bab';
import { cariBab, namaBab } from '../isi/bab/katalog';
import { judulBab } from '../../utils/bab';
import { MuatIsi } from '../bab/muat';
import { shuffle } from '../../utils/helpers';
import { cariTopik } from '../isi/topik';
import { paketUntuk } from '../../utils/persiapan';

const LANGSUNG = ['pg', 'tf', 'excel']; // sekali sentuh langsung diperiksa
const tipe = s => (s.type ? s : { ...s, type: 'pg' });

const acak = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
// Sepuluh soal, yang belum pernah dicoba didahulukan
function pilihSoal(kolam, sudah) { const K = dedupSoal(kolam).map(tipe), baru = K.filter(s => !sudah.has(kunciSoal(s))); return shuffle([...(baru.length ? baru : K)]).slice(0, 10); }
// Isi bawaan: selalu sepuluh soal, dari yang mudah ke yang menantang. Kalau yang baru kurang dari sepuluh, ditambah dari yang pernah dicoba.
const pilihBawaan = (L, sudah) => [...shuffle(L.filter(s => !sudah.has(s.kunci))), ...shuffle(L.filter(s => sudah.has(s.kunci)))].slice(0, 10).sort((a, b) => (a.t || 2) - (b.t || 2)).map(s => tipe(wujudSoal(s, acak, pertanyaanTetap(L))));

export function Latihan(q) { const { isi, gagal, ulang } = useIsi(q.isi); return q.isi && !isi ? <MuatIsi gagal={gagal} ulang={ulang} judul="Latihan" /> : <Kerjakan {...q} bahan={isi} />; }
function Kerjakan({ user, store, navigate, mapel, bab, nama, paketId, subId, simulasi, isi: id, p, bahan }) {
  const paket = paketId ? paketUntuk(store, user.jenjang).find(p => p.id === paketId) : null, sub = paket?.sub.find(s => s.id === subId), ronde = useRef(0), [ke, setKe] = useState(0), b = id ? cariBab(id) : null, bawaan = !!(b && p), J = b && user.role === 'siswa' ? bukaIsi(store, b, user.jenjang) : null, boleh = n => !J || !!J.P[n - 1]?.boleh; // pertemuan yang belum terbuka tidak ikut
  const kunciM = paket ? paket.id : bawaan ? 'isi' : mapel, kunciB = paket ? (simulasi ? 'simulasi' : subId) : bawaan ? `${id}-p${p}` : bab, judul = paket ? (simulasi ? `Simulasi SAS ${paket.mapel}` : sub?.nama) : bawaan ? b.p[p - 1] : judulBab(bab) || bab;
  const seen = (...K) => new Set(K.flatMap(([m, x]) => [...store.getLatihanSeen(m, x)]));
  const ambil = () => {
    if (paket) return simulasi ? (paket.simulasi.length ? shuffle([...paket.simulasi]) : paket.sub.flatMap(x => shuffle([...x.soal]).slice(0, x.jumlahSAS))).map(tipe) : pilihSoal(sub?.soal || [], seen([kunciM, kunciB]));
    if (bawaan) return pilihBawaan(soalPertemuan(bahan, p), seen(['isi', id]));
    const N = nama?.length ? nama : [bab], K = collectLatihanPool(store, user.jenjang, true)[mapel] || {}; // campuran satu bab: soal dari guru, tugas yang sudah lewat, dan soal bawaan
    return pilihSoal([...N.flatMap(n => K[n] || []), ...soalBab(bahan, boleh).map((s, _, L) => wujudSoal(s, acak, pertanyaanTetap(L)))], seen(...N.map(n => [mapel, n]), ...(id ? [['isi', id]] : [])));
  };
  const [soal, setSoal] = useState(ambil), sebagian = useRef(false), lagi = L => { ronde.current++; sebagian.current = !!L?.length; setSoal(L?.length ? shuffle([...L]) : ambil()); setKe(ronde.current); };
  if (!soal.length) return <Gulir><KepalaPulang judul="Latihan" /><Senyap judul="Belum ada soal latihan" raut="biasa">Soal latihan muncul sesudah ada tugas yang lewat tenggat atau gurumu menambahkannya.</Senyap></Gulir>;
  // Mengulang yang salah saja tidak mengubah hasil pertemuan: yang dihitung ronde sepuluh soal
  const usai = (benar, total, H) => { if (user.role !== 'siswa') return; const kunci = soal.map(kunciSoal), milik = soal.filter(s => s.kunci).map(s => s.kunci); if (id && milik.length) store.markLatihanSeen('isi', id, Object.fromEntries(soal.map((s, i) => [s.kunci, H[i] ? 1 : 2]).filter(([k]) => k))).catch(() => {}); const lain = kunci.filter(k => !milik.includes(k)); if (!bawaan && (lain.length || !id)) store.markLatihanSeen(kunciM, kunciB, lain).catch(() => {}); if (!(bawaan && sebagian.current)) store.simpanSkorLatihan?.(kunciM, kunciB, benar, total)?.catch?.(() => {}); };
  const berikut = bawaan && b.p[p] && boleh(p + 1) ? { p: p + 1, judul: b.p[p], buka: () => navigate('pelajaran', { isi: id, p: p + 1 }, { ganti: true, dari: null }) } : null;
  return <Ronde key={ke} S={soal} judul={judul} user={user} lagi={lagi} navigate={navigate} mapel={paket?.mapel || b?.mapel || mapel} bab={paket ? sub?.nama || '' : b ? namaBab(b) : bab} isi={id} usai={usai} tuntas={bawaan && !sebagian.current ? { berikut, nanti: b.p[p] && !boleh(p + 1) ? `Pertemuan ${p + 1} ${tulisBuka(J.P[p].kapan)}.` : '' } : null} />;
}

function Ronde({ S, judul, user, lagi, usai, navigate, mapel, bab, isi, tuntas }) {
  const R = useRangka(), [i, setI] = useState(0), [J, setJ] = useState({}), [H, setH] = useState({}), [keluar, setKeluar] = useState(false), N = S.length, q = S[i], beres = i >= N, sudah = i in H, lapor = useRef(false), adaBot = useMemo(() => cariTopik(mapel, cariBab(isi)?.tingkat || user.jenjang, bab), [mapel, bab]);
  const periksa = v => { const a = v !== undefined ? v : J[i], b = benarSoal(q, a) === true; setH(h => ({ ...h, [i]: b })); if (b) { getar([10, 30, 10]); Bunyi.benar(); } else { getar(26); Bunyi.salah(); } };
  const jawab = v => { if (sudah) return; setJ(x => ({ ...x, [i]: v })); if (LANGSUNG.includes(q.type) && v !== undefined) periksa(v); };
  const maju = () => { const n = i + 1; setI(n); if (n >= N && !lapor.current) { lapor.current = true; usai(Object.values(H).filter(Boolean).length, N, H); } };
  if (beres) return <UsaiLatihan S={S} J={J} H={H} judul={judul} lagi={lagi} tuntas={tuntas} />;
  return <div className="a-kuis">
    <div className="a-kuis-atas"><Bulat n="tutup" u={24} label="Keluar" onClick={() => (Object.keys(H).length ? setKeluar(true) : R.kembali())} /><div className="a-ruas" role="img" aria-label={`Soal ${i + 1} dari ${N}`}>{S.map((_, k) => <i key={k} data-s={k in H ? (H[k] ? 'b' : 's') : k === i ? 'k' : ''} />)}</div>{adaBot && !sudah ? <Bulat n="lampu" label="Minta petunjuk Bot" onClick={() => navigate('bot', { mapel, bab, isi })} /> : <span className="a-bulat a-kosong" />}</div>
    <Ganti kunci={i} className="a-soal"><Soal key={i} q={q} j={J[i]} ubah={jawab} kunci={sudah} benih={user.id} ke={`Soal ${i + 1} dari ${N}, tidak masuk nilai`} /></Ganti>
    {sudah ? <Umpan key={i} q={q} j={J[i]} betul={H[i]} maju={maju} akhir={i === N - 1} /> : <div className="a-kuis-bawah">{LANGSUNG.includes(q.type) ? <Tmb gaya="polos" onClick={() => { setJ(x => ({ ...x, [i]: undefined })); periksa(null); }}>Belum tahu, lihat caranya</Tmb> : <Tmb gaya={terjawab(q, J[i]) ? 'utama' : 'lembut'} disabled={!terjawab(q, J[i])} onClick={() => periksa()}>Periksa</Tmb>}</div>}
    {keluar && <Lembar judul="Berhenti di sini?" ket="Latihan ini tidak masuk nilai, jadi boleh diulang kapan saja." onTutup={() => setKeluar(false)}>{({ tutup }) => <div className="a-isi-kaki"><Tmb gaya="utama lebar" onClick={() => tutup()}>Lanjut latihan</Tmb><Tmb gaya="polos lebar" onClick={() => { tutup(); R.kembali(); }}>Berhenti</Tmb></div>}</Lembar>}
  </div>;
}
// Umpan balik naik dari bawah: benar atau belum, lalu caranya
function Umpan({ q, j, betul, maju, akhir }) {
  const el = useRef(null); useLayoutEffect(() => { B(el.current).set({ y: 160 }).ke({ y: 0 }, 'lenting'); B(el.current.querySelector('.a-tanda')).set({ s: .2 }).ke({ s: 1 }, 'riang'); }, []);
  const r = { correct: betul, ...catatJawaban(q, j) }, tampil = !['pg', 'komplex', 'excel'].includes(q.type) && !(betul && q.type !== 'grafik');
  return <div className={'a-umpan' + (betul ? '' : ' a-salah')} ref={el} role="status"><div className="a-umpan-isi" data-tahan=""><h3><span className={'a-tanda' + (betul ? '' : ' a-x')}><Ik n={betul ? 'cek' : 'tutup'} u={20} /></span>{betul ? 'Betul' : terjawab(q, j) ? 'Belum tepat' : 'Begini caranya'}</h3>{tampil && <IsiBahas soal={q} r={r} />}<Uraian>{q.pembahasan}</Uraian></div><Tmb gaya="utama lebar" onClick={maju}>{akhir ? 'Lihat hasil' : 'Lanjut'}</Tmb></div>;
}
function UsaiLatihan({ S, J, H, judul, lagi, tuntas }) {
  const R = useRangka(), el = useRef(null), n = Object.values(H).filter(Boolean).length, N = S.length, salah = S.map((q, i) => ({ q, i })).filter(x => !H[x.i]), [buka, setBuka] = useState(null), lulus = tuntas && n / N >= LULUS;
  useEffect(() => { muncul([...el.current.children], { dari: { s: .3, o: 0 }, pegas: 'lenting', selang: 40, tunda: 180 }); if (n / N >= .7) { const t = setTimeout(() => { R.serpih(R.W / 2, R.H * .32, n === N ? 46 : 28, 1.05); Bunyi.naik(); }, 420); return () => clearTimeout(t); } }, []);
  return <Gulir kaki={lulus ? <><Tmb gaya="lembut" onClick={() => (salah.length ? lagi(salah.map(x => x.q)) : R.kembali())}>{salah.length ? `Ulangi ${salah.length} soal` : 'Selesai'}</Tmb><Tmb gaya="utama" onClick={() => (tuntas.berikut ? tuntas.berikut.buka() : R.kembali())}>{tuntas.berikut ? `Ke Pertemuan ${tuntas.berikut.p}` : 'Selesai'}</Tmb></> : <><Tmb gaya="lembut" onClick={() => R.kembali()}>Selesai</Tmb>{tuntas && salah.length > 0 && <Tmb gaya="lembut" onClick={() => lagi(salah.map(x => x.q))}>Ulangi {salah.length}</Tmb>}<Tmb gaya="utama" i={tuntas ? undefined : 'ulang'} onClick={() => lagi(!tuntas && salah.length ? salah.map(x => x.q) : null)}>{tuntas ? 'Soal baru' : salah.length ? `Ulangi ${salah.length} soal` : 'Soal lain'}</Tmb></>}><KepalaPulang judul="Hasil latihan" />
    <div className="a-usai-latihan"><Maskot jenis={n / N >= .7 ? 'box_o_lompat' : 'box_o'} raut={n / N >= .5 ? 'senang' : 'biasa'} l={132} /><h1>{n} dari {N} betul</h1><p>{judul}. {tuntas ? (lulus ? (n === N ? 'Pertemuan ini tuntas, semuanya betul.' : 'Pertemuan ini tuntas.') + (tuntas.nanti ? ` ${tuntas.nanti}` : '') : `Tuntas kalau ${Math.ceil(N * LULUS)} betul. Baca dulu pembahasannya, lalu coba soal baru.`) : n === N ? 'Semuanya sudah kamu kuasai.' : 'Yang belum tepat boleh diulang sekarang juga.'}</p><div className="a-peta-soal a-tengah" ref={el}>{S.map((_, i) => <span key={i} data-s={H[i] ? 'b' : 's'}>{i + 1}</span>)}</div></div>
    {salah.length > 0 && <><Bagian judul="Yang perlu diulang" />{salah.map(({ q, i }) => <div className="a-salah-latihan" key={i}><button type="button" className="a-baris" aria-expanded={buka === i} style={{ '--sela': '46px' }} onClick={() => setBuka(buka === i ? null : i)}><span className="a-ubin" data-w="karang" style={{ width: 34, height: 34, borderRadius: 12 }}>{i + 1}</span><span><b>{rapat(q.pertanyaan)}</b></span><Ik n="bawah" u={20} /></button><Lipat buka={buka === i}><div className="a-isi-salah"><IsiBahas soal={q} r={{ correct: false, ...catatJawaban(q, J[i]) }} /><Uraian>{q.pembahasan || 'Belum ada pembahasan untuk soal ini.'}</Uraian></div></Lipat></div>)}</>}
  </Gulir>;
}
