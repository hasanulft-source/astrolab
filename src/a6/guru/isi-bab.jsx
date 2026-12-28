// Isi bawaan BAB dari sisi guru: daftar bab tiap semester, status draf dan terbit, bekal tiap pertemuan, paket tugas, dan hasil kelas.
import '../bab/bab.css';
import './isi-bab.css';
import { useEffect, useMemo, useState } from 'react';
import { Bunyi, getar } from '../pegas';
import { KunciPertemuan, LembarJadwal, tulisWaktu } from './jadwal-isi';
import { LembarSiswaBab, PetaKelas, bacaMaju, persen, soalSering, useProgres } from './pantau-isi';
import { Lembar, Tanya, useRangka } from '../rangka';
import { Bagian, Baris, Cap, CincinIsi, Gulir, KepalaPulang, Lajur, Lipat, Maskot, Muka, Sekat, Senyap, Tmb, TombolTahan, Ubin, dekat, kapital, rapat, tulisBuka, tulisTgl, useKini } from '../dasar';
import { Ik } from '../ikon';
import { GambarBab } from '../isi/gambar';
import { cariBab, namaBab } from '../isi/bab/katalog';
import { jumlahKartu, topikKartu } from '../siswa/kartu';
import { MuatIsi, muatPelajaran, siapkan } from '../bab/muat';
import { bukaIsi, keadaanIsi, paketBab, semesterIsi, semesterKini, soalBab, useIsi } from '../../utils/isi-bab';
import { babCocok, daftarBab } from '../../utils/bab';
import { withTimeout } from '../../utils/helpers';
import { cariLab } from '../../utils/lab-store';
import { tingkat } from '../../utils/kelas';
import { JENJANG, KKTP, kata, rataan } from './bersama';

const lain = s => (s === 'Genap' ? 'Ganjil' : 'Genap'), kelasBab = b => JENJANG.filter(j => tingkat(j) === (b.tingkat || cariBab(b.id)?.tingkat));
const alatBab = isi => isi.pertemuan.reduce((a, p) => a + p.langkah.reduce((x, l) => x + l.isi.filter(y => y.j === 'alat').length, 0), 0);
export function CapIsi({ store, b }) { if (!b.p) return <Cap>Menyusul</Cap>; const k = keadaanIsi(store, b, kelasBab(b)); return k.j === 'terbit' ? <Cap i="cek">Terbit</Cap> : k.j === 'jadwal' ? <Cap w="langit" i="kalender">{tulisTgl(k.t, { pendek: true })}</Cap> : <Cap w="amber">Draf</Cap>; }
// Nama bab yang sudah dipakai guru di kelas itu ("BAB 04"), supaya tugas dari paket masuk ke bab yang sama
export const namaDiKelas = (store, b, jenjang) => daftarBab(store, jenjang, b.mapel).find(x => babCocok(x.nama, { nomorBab: b.no, bab: b.judul }))?.nama || namaBab(b);
export const babBerpaket = (mapel, jenjang) => paketBab(mapel, jenjang).filter(b => b.guru).map(b => cariBab(b.id));
export const judulPaket = p => (p.id === 'T4' ? p.judul : `Latihan Harian ${p.id.slice(1)}: ${p.judul}`);

// ─── Daftar bab satu kelas, dipakai layar Materi ───
export function DaftarIsi({ store, navigate, jenjang, mapel }) {
  const L = paketBab(mapel, jenjang), kini = semesterKini(store); if (!L.length) return <Senyap gambar="box_m" raut="biasa" judul={`Belum ada isi untuk ${mapel}`}>Isi bawaan disiapkan untuk IPA dan Informatika kelas VII sampai IX. Materimu sendiri tetap bisa dipasang di Berkas.</Senyap>;
  const siap = L.filter(b => b.p), jenis = j => siap.filter(b => keadaanIsi(store, b, kelasBab(b)).j === j), draf = jenis('draf').length, nanti = jenis('jadwal').length, terbit = jenis('terbit');
  return <><div className="a-judul-besar a-rapat"><h1>{!siap.length ? 'Isinya belum ditulis' : draf ? `${kata(draf)} bab menunggu kamu cek` : terbit.length ? `${kata(terbit.length)} bab sudah terbit` : `${kata(nanti)} bab sudah dijadwalkan`}</h1><p>{siap.length ? 'Materi, latihan, kartu ingat, dan Tanya Bot tiap bab sudah tersedia. Cek isinya, lalu terbitkan.' : 'Nama babnya sudah disiapkan. Isinya menyusul satu per satu.'}</p></div>
    <div className="a-dua-kolom">{[kini, lain(kini)].map(s => { const B_ = L.filter(b => semesterIsi(store, b) === s); return B_.length > 0 && <section key={s}><Bagian judul={`Semester ${s}`}><small className="a-kecil-abu">{s === kini ? 'Sedang berjalan' : s === 'Genap' ? 'Sesudah ini' : 'Sudah lewat'}</small></Bagian>{B_.map(b => <Baris key={b.id} className={b.p ? '' : 'a-redup'} kiri={<Ubin w={b.p ? undefined : 'langit'}>{b.no}</Ubin>} judul={b.judul} ket={b.p ? `${b.p.length} pertemuan${b.lab ? `, ${Object.keys(b.lab).length} lab 3D` : ''}` : 'Isinya belum ditulis'} kanan={<CapIsi store={store} b={b} />} tumbuh={!!b.p} onClick={b.p ? () => navigate('isi-bab', { isi: b.id, jenjang }) : undefined} />)}</section>; })}</div></>;
}

// ─── Satu bab ───
export function IsiBab({ isi: id, p, jenjang, ...u }) {
  const b = cariBab(id), S = useIsi(b?.p ? id : null), G = useIsi(b?.guru ? id : null, 'guru');
  useEffect(() => { if (b?.p) siapkan('Pelajaran', muatPelajaran).catch(() => {}); }, [id]);
  if (!b?.p) return <Gulir><KepalaPulang judul="Isi bab" /><Senyap judul="Isi bab ini belum ada" raut="biasa" /></Gulir>;
  if (!S.isi || (b.guru && !G.isi)) return <MuatIsi gagal={S.gagal || G.gagal} ulang={() => { S.ulang(); G.ulang(); }} judul={`Bab ${b.no}`} />;
  return p ? <Bekal key={p} b={b} p={p} P={S.isi.pertemuan[p - 1]} g={G.isi?.bekal?.[p - 1]} {...u} /> : <SatuBab b={b} isi={S.isi} paket={G.isi?.paket || []} mula={jenjang} {...u} />;
}

function SatuBab({ b, isi, paket, mula, store, navigate }) {
  useKini(30000);
  const R = useRangka(), K = kelasBab(b), [kls, setKls] = useState(K.includes(mula) ? mula : K[0]), [tarik, setTarik] = useState(false), [atur, setAtur] = useState(false), [sibuk, setSibuk] = useState(false), kini = semesterKini(store), sem = semesterIsi(store, b), ada = keadaanIsi(store, b, K), terbit = ada.j === 'terbit', J = bukaIsi(store, b, kls), topik = topikKartu(b.mapel, b.tingkat, namaBab(b)), hasil = useHasil(store, b, terbit ? kls : null);
  const tulis = async (patch, kabar) => { setSibuk(true); try { await withTimeout(store.aturIsi(b.id, patch)); kabar?.(); } catch (e) { R.kabari('Belum tersimpan', { sub: e?.message || 'Cek internetmu, lalu coba lagi', ikon: 'seru', w: 'karang' }); } finally { setSibuk(false); } };
  const terbitkan = () => tulis({ terbit: store.waktuServer?.() || Date.now(), p: null, k: null }, () => { Bunyi.naik(); getar([10, 30, 10]); R.serpih(R.W / 2, R.H * .35, 36, 1); R.kabari(`Bab ${b.no} terbit`, { sub: sem === kini ? `Kelas ${b.tingkat} sudah bisa membukanya di Mandiri` : `Tampil di semester ${sem}`, ikon: 'cek' }); });
  const isiBab = [`${b.p.length} pertemuan`, `${soalBab(isi).length} soal latihan`, `${alatBab(isi)} alat interaktif`, topik && `${jumlahKartu(topik, isi)} kartu`, isi.tanya?.length && `${isi.tanya.length} percakapan Bot`, b.lab && `${Object.keys(b.lab).length} lab 3D`].filter(Boolean), saat = sem === kini ? null : sem === 'Genap' ? `Sekarang masih semester ${kini}. Siswa mulai melihatnya begitu semester Genap berjalan.` : 'Tampil sebagai bab semester lalu, tetap bisa dibuka siswa.';
  const berikut = J.P.map((x, i) => ({ ...x, n: i + 1 })).filter(x => !x.boleh).sort((x, y) => (x.kapan || 9e15) - (y.kapan || 9e15))[0];
  const lihat = (r, x) => navigate(r, { isi: b.id, mapel: b.mapel, bab: namaBab(b), tingkat: b.tingkat, ...x }, { dari: null }), dariPaket = t => (store.getTugasSemua?.() || store.getTugas()).filter(x => x.dariPaket === `${b.id}.${t.id}` && x.jenjang === kls && (!x.periode || x.periode === store.getActivePeriode()));
  return <><Gulir isi="a-luas"><KepalaPulang judul={`Bab ${b.no}`} />
    <div className="a-atas-bab"><span className="a-gbr-bab"><GambarBab mapel={b.mapel} jenjang={b.tingkat} bab={namaBab(b)} /></span><div><CapIsi store={store} b={b} /><h1>{b.judul}</h1><p>{b.mapel} kelas {b.tingkat}, semester {sem}</p></div></div>
    <div className="a-dua-kolom"><section>
      <div className="a-status-isi" data-s={terbit ? 'b' : ada.j === 'jadwal' ? 'j' : ''}><div><h2>{terbit ? 'Siswa sudah bisa membukanya' : ada.j === 'jadwal' ? `Muncul ${tulisWaktu(ada.t)}` : 'Siswa belum melihat bab ini'}</h2><p>{terbit ? `Terbit ${dekat(ada.t)}. ${berikut ? `Pertemuan ${berikut.n} ${tulisBuka(berikut.kapan)}. ` : ''}` : ada.j === 'jadwal' ? 'Sebelum itu siswa hanya melihat nama babnya dan tanggalnya. ' : 'Coba dulu materinya dan soalnya. Kalau sudah cocok, terbitkan sekarang atau beri tanggalnya. '}{saat}</p></div><Maskot jenis={terbit ? 'box_o_lompat' : 'box_o'} raut={terbit ? 'senang' : 'biasa'} l={92} /><ul>{isiBab.map(x => <li key={x}>{x}</li>)}</ul><div className="a-aksi-isi">{ada.j === 'draf' && <TombolTahan disabled={sibuk} onTahan={terbitkan}>{sibuk ? 'Menerbitkan' : 'Tahan untuk menerbitkan'}</TombolTahan>}<Tmb gaya={ada.j === 'jadwal' ? 'utama lebar' : 'lembut lebar'} i="kalender" disabled={sibuk} onClick={() => setAtur(true)}>{ada.j === 'draf' ? 'Beri tanggal muncul' : ada.j === 'jadwal' ? 'Ubah jadwalnya' : 'Atur jadwal pertemuan'}</Tmb>{ada.j !== 'draf' && <Tmb gaya="polos lebar" disabled={sibuk} onClick={() => setTarik(true)}>{terbit ? 'Tarik dari siswa' : 'Batalkan jadwal'}</Tmb>}</div></div>
      <Bagian judul="Pertemuan" />{b.p.map((judul, i) => { const H = hasil.P?.[i], T = J.P[i], kunci = !!J.t && !T.boleh; return <Baris key={judul} kiri={<Ubin w={kunci ? 'langit' : undefined}>{i + 1}</Ubin>} judul={judul} ket={kunci ? kapital(tulisBuka(T.kapan)) : H ? `${H.tuntas} dari ${hasil.n} siswa tuntas` : `Sekitar ${isi.pertemuan[i].menit} menit membaca`} kanan={kunci ? <Ik n="kunci" u={20} /> : undefined} tumbuh onClick={() => navigate('isi-bab', { isi: b.id, p: i + 1 })}>{H && !kunci && <Lajur isi={hasil.n ? H.tuntas / hasil.n : 0} />}</Baris>; })}
      {paket.length > 0 && <><Bagian judul="Paket tugas" /><p className="a-kecil-abu a-dalam-baris a-ket-paket">Dari T1 sampai T4 yang kamu tulis. Tinggal pilih tenggat, lalu terbitkan.</p>{paket.map(t => { const x = dariPaket(t).sort((a, c) => String(c.createdAt).localeCompare(String(a.createdAt)))[0]; return <Baris key={t.id} kiri={<Ubin w="amber">{t.id}</Ubin>} judul={t.judul} ket={x ? `Sudah dibuat untuk kelas ${kls}, tenggat ${tulisTgl(new Date(x.deadline), {})}` : `${t.soal.length} soal, sesudah Pertemuan ${t.sesudah}`} kanan={x ? <Cap i="cek">Dipakai</Cap> : undefined} onClick={() => navigate('buat-tugas', { paket: `${b.id}.${t.id}`, jenjang: kls }, { dari: null })} />; })}</>}
    </section><section>
      <Bagian judul="Lihat seperti siswa" /><div className="a-empat a-empat-bab">
        <button type="button" data-t="latihan" onClick={() => lihat('cek', { jenis: 'awal' })}><Ik n="bendera" u={26} /><span><b>Cek awal</b><small>{isi.cekAwal.length} soal sebelum belajar</small></span></button><button type="button" data-t="latihan" onClick={() => lihat('cek', { jenis: 'akhir' })}><Ik n="toga" u={26} /><span><b>Cek akhir</b><small>Setara dengan cek awal</small></span></button>
        {topik && <button type="button" data-t="kartu" onClick={() => lihat('kartu')}><Ik n="kartu" u={26} /><span><b>Kartu ingat</b><small>{jumlahKartu(topik, isi)} kartu</small></span></button>}{isi.tanya?.length > 0 && <button type="button" data-t="bot" onClick={() => lihat('bot')}><Ik n="bot" u={26} /><span><b>Tanya Bot</b><small>{isi.tanya.length} pertanyaan yang sering muncul</small></span></button>}</div>
      {Object.values(b.lab || {}).map(x => cariLab(x)).filter(Boolean).map(l => <Baris key={l.id} kiri={<Ubin n="lab" w="amber" />} judul={l.judul} ket={l.topik} tumbuh onClick={() => navigate('lab', { labId: l.id })} />)}
      {terbit && <HasilKelas {...{ b, isi, store, navigate, K, kls, setKls, hasil }} />}
      <Bagian judul="Semester" /><div className="a-dalam-sekat" style={{ paddingTop: 0 }}><Sekat nama="Semester bab ini" isi={['Ganjil', 'Genap']} nilai={sem === 'Genap' ? 1 : 0} ubah={i => tulis({ sem: i ? 'Genap' : 'Ganjil' }, () => R.kabari(`Bab ${b.no} pindah ke semester ${i ? 'Genap' : 'Ganjil'}`, { ikon: 'kalender' }))} /></div><p className="a-kecil-abu a-dalam-baris">Siswa melihat bab ini di semester {sem}. Sesudah itu masuk ke bab semester lalu, tidak hilang.</p>
    </section></div></Gulir>
    {atur && <LembarJadwal b={b} store={store} K={K} mula={kls} onTutup={() => setAtur(false)} />}
    {tarik && <Tanya judul={terbit ? 'Tarik bab ini dari siswa?' : 'Batalkan jadwalnya?'} ket={terbit ? 'Materi, latihan, dan kartunya tidak bisa dibuka siswa sampai kamu menerbitkannya lagi. Kemajuan mereka tetap tersimpan.' : 'Bab ini kembali jadi draf, dan siswa tidak melihat apa-apa.'} ya={terbit ? 'Tarik' : 'Batalkan'} onTutup={() => setTarik(false)} onYa={() => tulis({ terbit: null, p: null, k: null }, () => R.kabari(terbit ? `Bab ${b.no} ditarik` : `Jadwal Bab ${b.no} dibatalkan`, { sub: terbit ? 'Kemajuan siswa tetap tersimpan' : 'Kembali jadi draf', ikon: 'kunci', w: 'amber' }))} />}</>;
}

// ─── Hasil kelas: dibaca saat layarnya dibuka, dan bisa disegarkan ───
function useHasil(store, b, kls) {
  const S = kls ? store.getAllSiswa(kls) : [], [D, segar] = useProgres(store, S.map(s => s.id)); if (!kls || !D) return { n: S.length, S: null, segar };
  const L = S.map(s => ({ s, ...bacaMaju(D[s.id], b) })); return { n: S.length, S: L, segar, t: Date.now(), P: b.p.map((_, i) => ({ tuntas: L.filter(x => x.P[i].baca && x.P[i].latih).length })) };
}
function HasilKelas({ b, isi, store, navigate, K, kls, setKls, hasil }) {
  const [semua, setSemua] = useState(false), [satu, setSatu] = useState(null), L = hasil.S, A = (L || []).filter(x => x.awal), Z = (L || []).filter(x => x.akhir), dua = A.filter(x => x.akhir), rA = rataan(A.map(x => persen(x.awal.b, x.awal.n))), rZ = rataan(Z.map(x => persen(x.akhir.b, x.akhir.n))), naik = rataan(dua.map(x => persen(x.akhir.b, x.akhir.n) - persen(x.awal.b, x.awal.n)));
  // Cek awal menunjukkan pertemuan yang paling banyak belum dikuasai kelas ini
  const lemah = A.length ? b.p.map((judul, i) => { const no = isi.cekAwal.map((s, k) => [s, k]).filter(([s]) => s.p === i + 1).map(([, k]) => k), v = A.flatMap(x => no.map(k => String(x.awal.j || '')[k] === '1')); return { judul, i, p: v.length ? persen(v.filter(Boolean).length, v.length) : 0 }; }).sort((x, y) => x.p - y.p)[0] : null;
  const urut = [...(L || [])].sort((x, y) => x.beres - y.beres || (x.mulai ? 1 : 0) - (y.mulai ? 1 : 0) || x.s.nama.localeCompare(y.s.nama, 'id')), abjad = [...urut].sort((x, y) => x.s.nama.localeCompare(y.s.nama, 'id')), belum = urut.filter(x => !x.mulai).length, sering = useMemo(() => (L ? soalSering(L, isi) : []), [L?.length, hasil.t && Math.floor(hasil.t / 5000), kls]), J = bukaIsi(store, b, kls);
  const baris = x => <Baris key={x.s.id} kiri={<Muka nama={x.s.nama} foto={store.getPhoto(x.s.uid || x.s.id)} u={44} />} judul={x.s.nama} ket={!x.mulai ? 'Belum mulai' : [x.awal && `Cek awal ${x.awal.b}`, x.akhir && `cek akhir ${x.akhir.b}`].filter(Boolean).join(', ') || 'Belum cek awal'} kanan={<CincinIsi u={44} tebal={4} isi={x.beres / b.p.length} dalam={`${x.beres}/${b.p.length}`} />} onClick={() => setSatu(x)} />;
  return <><Bagian judul="Hasil kelas" aksi="Segarkan" onAksi={() => { getar(6); hasil.segar(); }} />{K.length > 1 && <div className="a-saring a-saring-kelas" role="group" aria-label="Kelas">{K.map(k => <button type="button" key={k} aria-pressed={k === kls} onClick={() => { getar(6); setKls(k); }}>{k}</button>)}</div>}
    {!L ? <p className="a-kecil-abu a-dalam-baris" role="status">Mengambil hasilnya</p> : !L.length ? <p className="a-kecil-abu a-dalam-baris">Belum ada siswa di kelas ini.</p> : <>
      <div className="a-naik-cek"><div><span>Cek awal</span><Lajur isi={(rA || 0) / 100} w="var(--tinta-3)" /><b>{rA === null ? '–' : Math.round(rA)}</b></div><div><span>Cek akhir</span><Lajur isi={(rZ || 0) / 100} /><b>{rZ === null ? '–' : Math.round(rZ)}</b></div><p>{A.length ? `${A.length} dari ${L.length} siswa sudah cek awal${Z.length ? `, ${Z.length} sudah cek akhir` : ''}.` : 'Belum ada yang mengerjakan cek awal.'}{naik !== null && (naik > 0 ? ` Naik rata-rata ${Math.round(naik)} poin.` : ' Rata-ratanya belum naik.')}</p></div>
      {lemah && lemah.p < KKTP && <Baris kiri={<Ubin n="target" w="amber" />} judul={`Paling perlu ditekankan: ${lemah.judul}`} ket={`Baru ${lemah.p} persen yang betul di cek awal`} onClick={() => navigate('isi-bab', { isi: b.id, p: lemah.i + 1 })} />}
      {sering.length > 0 && <div className="a-sering-salah"><h3>Soal latihan yang masih sering salah</h3><ul>{sering.map(q => <li key={q.k}><span>{rapat(q.tanya)}</span><small>{q.salah} dari {q.n} siswa, Pertemuan {q.p}</small></li>)}</ul></div>}
      {belum > 0 && belum < L.length && <p className="a-kecil-abu a-dalam-baris">{kata(belum)} siswa belum mulai.</p>}{urut.slice(0, 4).map(baris)}
      <Tmb gaya="lembut lebar" className="a-tmb-peta" i="tabel" onClick={() => setSemua(true)}>Peta {L.length} siswa</Tmb></>}
    {semua && <Lembar penuh besar judul={`Kelas ${kls}`} ket={`Bab ${b.no}, ${b.judul}. Sentuh satu baris untuk rinciannya.`} onTutup={() => setSemua(false)}>{() => <><PetaKelas b={b} L={abjad} buka={J} store={store} onPilih={x => { getar(7); setSatu(x); }} /><div className="a-isi-kaki" /></>}</Lembar>}
    {satu && <LembarSiswaBab s={satu.s} x={satu} b={b} isi={isi} store={store} navigate={navigate} onProfil={s => { setSatu(null); setSemua(false); navigate('satu-siswa', { id: s.id }, { dari: null }); }} onTutup={() => setSatu(null)} />}</>;
}

// ─── Bekal satu pertemuan ───
function Bekal({ b, p, P, g, store, navigate }) {
  useKini(30000); const [buka, setBuka] = useState(null), [atur, setAtur] = useState(false), K = kelasBab(b), lab = b.lab?.[p] && cariLab(b.lab[p]), menit = g ? g.alur.reduce((a, x) => a + (parseInt(x[1], 10) || 0), 0) : 0, lihat = r => navigate(r, { isi: b.id, p }, { dari: null });
  return <Gulir isi="a-luas" kaki={<><Tmb gaya="lembut" onClick={() => lihat('latihan')}>Coba latihannya</Tmb><Tmb gaya="utama" onClick={() => lihat('pelajaran')}>Lihat materinya</Tmb></>}><KepalaPulang judul={`Bab ${b.no}, Pertemuan ${p}`} />
    <div className="a-judul-besar a-rapat"><h1>{b.p[p - 1]}</h1><p>{g ? g.perangkat : `Sekitar ${P.menit} menit membaca`}</p></div>
    <div className="a-kunci-pt"><KunciPertemuan b={b} p={p} store={store} K={K} onAtur={() => setAtur(true)} /></div>
    {!g ? <Senyap raut="biasa" judul="Bekalnya belum ditulis" /> : <div className="a-dua-kolom"><section>
      <div className="a-inti-bekal"><h2>Intinya</h2><p>{rapat(g.inti)}</p></div>
      <Bagian judul="Siapkan" /><Baris kiri={<Ubin n="skala" />} judul={g.siapkan} ket="Alat dan bahan" />{g.video && <Baris kiri={<Ubin n="tonton" w="karang" />} judul={g.video} ket={/^Episode/.test(g.video) ? 'Video Box dan Bot' : 'Tayangan proyektor'} />}{lab && <Baris kiri={<Ubin n="lab" w="amber" />} judul={lab.judul} ket={lab.topik} tumbuh onClick={() => navigate('lab', { labId: lab.id })} />}
      <Bagian judul="Alur mengajar"><small className="a-kecil-abu">{menit} menit</small></Bagian><ol className="a-alur-bekal">{g.alur.map(([n, l, t]) => <li key={n}><small>{l}</small><b>{n}</b><p>{rapat(t)}</p></li>)}</ol>
    </section><section>
      <Bagian judul="Yang sering keliru" /><div className="a-keliru-bekal">{g.miskonsepsi.map(([a, c]) => <div key={a}><b>{rapat(a)}</b><p>{rapat(c)}</p></div>)}</div>
      <Bagian judul="Kalau siswa bertanya" />{g.tanya.map(([t, j], i) => <div key={t} className="a-tanya-bekal"><button type="button" aria-expanded={buka === i} onClick={() => { setBuka(buka === i ? null : i); getar(6); }}><b>{rapat(t)}</b><Ik n="bawah" u={20} /></button><Lipat buka={buka === i}><p>{rapat(j)}</p></Lipat></div>)}
      <div className="a-banding-mt a-dua-arah"><section><h3>Yang sudah lebih dulu paham</h3><p>{rapat(g.atas)}</p></section><section data-w="amber"><h3>Yang masih kesulitan</h3><p>{rapat(g.bawah)}</p></section></div>
      {p < b.p.length && <Baris kiri={<Ubin>{p + 1}</Ubin>} judul={b.p[p]} ket="Pertemuan berikutnya" onClick={() => navigate('isi-bab', { isi: b.id, p: p + 1 }, { ganti: true, dari: null })} />}
    </section></div>}{atur && <LembarJadwal b={b} store={store} K={K} onTutup={() => setAtur(false)} />}</Gulir>;
}
