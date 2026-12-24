// Latihan mandiri dan simulasi: jawabannya langsung diperiksa, tidak masuk nilai.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { B, Bunyi, getar, muncul } from '../pegas';
import { Lembar, useRangka } from '../rangka';
import { Bagian, Bulat, Ganti, Gulir, KepalaPulang, Lipat, Maskot, Senyap, Tmb } from '../dasar';
import { Ik } from '../ikon';
import { Soal } from '../soal/main';
import { IsiBahas, Uraian } from '../soal/bahas';
import { benarSoal, catatJawaban, terjawab } from '../../utils/kuis-nilai';
import { collectLatihanPool, dedupSoal, latihanSoalKey } from '../../utils/latihan';
import { shuffle } from '../../utils/helpers';
import { cariTopik } from '../isi/topik';
import { paketUntuk } from '../../pages/persiapan';

const LANGSUNG = ['pg', 'tf', 'excel']; // sekali sentuh langsung diperiksa
const tipe = s => (s.type ? s : { ...s, type: 'pg' });

// Sepuluh soal, yang belum pernah dicoba didahulukan
function pilihSoal(store, mapel, bab, kolam) { const K = dedupSoal(kolam).map(tipe), sudah = store.getLatihanSeen(mapel, bab), baru = K.filter(s => !sudah.has(latihanSoalKey(s.pertanyaan))); return shuffle([...(baru.length ? baru : K)]).slice(0, 10); }

export function Latihan({ user, store, navigate, mapel, bab, paketId, subId, simulasi }) {
  const paket = paketId ? paketUntuk(store, user.jenjang).find(p => p.id === paketId) : null, sub = paket?.sub.find(s => s.id === subId), ronde = useRef(0), [ke, setKe] = useState(0);
  const kunciM = paket ? paket.id : mapel, kunciB = paket ? (simulasi ? 'simulasi' : subId) : bab, judul = paket ? (simulasi ? `Simulasi SAS ${paket.mapel}` : sub?.nama) : bab;
  const ambil = () => (paket ? simulasi ? (paket.simulasi.length ? shuffle([...paket.simulasi]) : paket.sub.flatMap(x => shuffle([...x.soal]).slice(0, x.jumlahSAS))).map(tipe) : pilihSoal(store, kunciM, kunciB, sub?.soal || []) : pilihSoal(store, mapel, bab, collectLatihanPool(store, user.jenjang, true)[mapel]?.[bab] || []));
  const [soal, setSoal] = useState(ambil), lagi = L => { ronde.current++; setSoal(L?.length ? shuffle([...L]) : ambil()); setKe(ronde.current); };
  if (!soal.length) return <Gulir><KepalaPulang judul="Latihan" /><Senyap judul="Belum ada soal latihan" raut="biasa">Soal latihan muncul sesudah ada tugas yang lewat tenggat atau gurumu menambahkannya.</Senyap></Gulir>;
  return <Ronde key={ke} S={soal} judul={judul} user={user} lagi={lagi} navigate={navigate} mapel={paket?.mapel || mapel} bab={paket ? sub?.nama || '' : bab} usai={(benar, total) => { store.markLatihanSeen(kunciM, kunciB, soal.map(s => latihanSoalKey(s.pertanyaan))).catch(() => {}); store.simpanSkorLatihan?.(kunciM, kunciB, benar, total)?.catch?.(() => {}); }} />;
}

function Ronde({ S, judul, user, lagi, usai, navigate, mapel, bab }) {
  const R = useRangka(), [i, setI] = useState(0), [J, setJ] = useState({}), [H, setH] = useState({}), [keluar, setKeluar] = useState(false), N = S.length, q = S[i], beres = i >= N, sudah = i in H, lapor = useRef(false), adaBot = useMemo(() => cariTopik(mapel, user.jenjang, bab), [mapel, bab]);
  const periksa = v => { const a = v !== undefined ? v : J[i], b = benarSoal(q, a) === true; setH(h => ({ ...h, [i]: b })); if (b) { getar([10, 30, 10]); Bunyi.benar(); } else { getar(26); Bunyi.salah(); } };
  const jawab = v => { if (sudah) return; setJ(x => ({ ...x, [i]: v })); if (LANGSUNG.includes(q.type) && v !== undefined) periksa(v); };
  const maju = () => { const n = i + 1; setI(n); if (n >= N && !lapor.current) { lapor.current = true; usai(Object.values(H).filter(Boolean).length, N); } };
  if (beres) return <UsaiLatihan S={S} J={J} H={H} judul={judul} lagi={lagi} />;
  return <div className="a-kuis">
    <div className="a-kuis-atas"><Bulat n="tutup" u={24} label="Keluar" onClick={() => (Object.keys(H).length ? setKeluar(true) : R.kembali())} /><div className="a-ruas" role="img" aria-label={`Soal ${i + 1} dari ${N}`}>{S.map((_, k) => <i key={k} data-s={k in H ? (H[k] ? 'b' : 's') : k === i ? 'k' : ''} />)}</div>{adaBot && !sudah ? <Bulat n="lampu" label="Minta petunjuk Bot" onClick={() => navigate('bot', { mapel, bab })} /> : <span className="a-bulat a-kosong" />}</div>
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
function UsaiLatihan({ S, J, H, judul, lagi }) {
  const R = useRangka(), el = useRef(null), n = Object.values(H).filter(Boolean).length, N = S.length, salah = S.map((q, i) => ({ q, i })).filter(x => !H[x.i]), [buka, setBuka] = useState(null);
  useEffect(() => { muncul([...el.current.children], { dari: { s: .3, o: 0 }, pegas: 'lenting', selang: 40, tunda: 180 }); if (n / N >= .7) { const t = setTimeout(() => { R.serpih(R.W / 2, R.H * .32, n === N ? 46 : 28, 1.05); Bunyi.naik(); }, 420); return () => clearTimeout(t); } }, []);
  return <Gulir kaki={<><Tmb gaya="lembut" onClick={() => R.kembali()}>Selesai</Tmb><Tmb gaya="utama" i="ulang" onClick={() => lagi(salah.length ? salah.map(x => x.q) : null)}>{salah.length ? `Ulangi ${salah.length} soal` : 'Soal lain'}</Tmb></>}><KepalaPulang judul="Hasil latihan" />
    <div className="a-usai-latihan"><Maskot jenis={n / N >= .7 ? 'box_o_lompat' : 'box_o'} raut={n / N >= .5 ? 'senang' : 'biasa'} l={132} /><h1>{n} dari {N} betul</h1><p>{judul}. {n === N ? 'Semuanya sudah kamu kuasai.' : 'Yang belum tepat boleh diulang sekarang juga.'}</p><div className="a-peta-soal a-tengah" ref={el}>{S.map((_, i) => <span key={i} data-s={H[i] ? 'b' : 's'}>{i + 1}</span>)}</div></div>
    {salah.length > 0 && <><Bagian judul="Yang perlu diulang" />{salah.map(({ q, i }) => <div className="a-salah-latihan" key={i}><button type="button" className="a-baris" aria-expanded={buka === i} style={{ '--sela': '46px' }} onClick={() => setBuka(buka === i ? null : i)}><span className="a-ubin" data-w="karang" style={{ width: 34, height: 34, borderRadius: 12 }}>{i + 1}</span><span><b>{q.pertanyaan}</b></span><Ik n="bawah" u={20} /></button><Lipat buka={buka === i}><div className="a-isi-salah"><IsiBahas soal={q} r={{ correct: false, ...catatJawaban(q, J[i]) }} /><Uraian>{q.pembahasan || 'Belum ada pembahasan untuk soal ini.'}</Uraian></div></Lipat></div>)}</>}
  </Gulir>;
}
