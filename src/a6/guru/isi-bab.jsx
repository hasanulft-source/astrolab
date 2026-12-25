// Isi bawaan BAB dari sisi guru: daftar bab tiap semester, status draf dan terbit, bekal tiap pertemuan, paket tugas, dan hasil kelas.
import '../bab/bab.css';
import './isi-bab.css';
import { useEffect, useState } from 'react';
import { Bunyi, getar } from '../pegas';
import { Lembar, Tanya, useRangka } from '../rangka';
import { Bagian, Baris, Cap, CincinIsi, Gulir, KepalaPulang, Lajur, Lipat, Maskot, Muka, Sekat, Senyap, Tmb, TombolTahan, Ubin, dekat, rapat, tulisTgl } from '../dasar';
import { Ik } from '../ikon';
import { GambarBab } from '../isi/gambar';
import { cariBab, namaBab } from '../isi/bab/katalog';
import { jumlahKartu, topikKartu } from '../siswa/kartu';
import { MuatIsi, muatPelajaran, siapkan } from '../bab/muat';
import { LULUS, paketBab, semesterIsi, semesterKini, soalBab, statusIsi, terbitIsi, useIsi } from '../../utils/isi-bab';
import { babCocok, daftarBab } from '../../utils/bab';
import { withTimeout } from '../../utils/helpers';
import { cariLab } from '../../utils/lab-store';
import { tingkat } from '../../utils/kelas';
import { JENJANG, KKTP, kata, rataan } from './bersama';

const lain = s => (s === 'Genap' ? 'Ganjil' : 'Genap'), kelasBab = b => JENJANG.filter(j => tingkat(j) === b.tingkat), persen = (a, n) => Math.round(a / n * 100);
const alatBab = isi => isi.pertemuan.reduce((a, p) => a + p.langkah.reduce((x, l) => x + l.isi.filter(y => y.j === 'alat').length, 0), 0);
export const CapIsi = ({ store, b }) => (!b.p ? <Cap>Menyusul</Cap> : terbitIsi(store, b) ? <Cap i="cek">Terbit</Cap> : <Cap w="amber">Draf</Cap>);
// Nama bab yang sudah dipakai guru di kelas itu ("BAB 04"), supaya tugas dari paket masuk ke bab yang sama
export const namaDiKelas = (store, b, jenjang) => daftarBab(store, jenjang, b.mapel).find(x => babCocok(x.nama, { nomorBab: b.no, bab: b.judul }))?.nama || namaBab(b);
export const babBerpaket = (mapel, jenjang) => paketBab(mapel, jenjang).filter(b => b.guru).map(b => cariBab(b.id));
export const judulPaket = p => (p.id === 'T4' ? p.judul : `Latihan Harian ${p.id.slice(1)}: ${p.judul}`);

// ─── Daftar bab satu kelas, dipakai layar Materi ───
export function DaftarIsi({ store, navigate, jenjang, mapel }) {
  const L = paketBab(mapel, jenjang), kini = semesterKini(store); if (!L.length) return <Senyap gambar="box_m" raut="biasa" judul={`Belum ada isi untuk ${mapel}`}>Isi bawaan disiapkan untuk IPA dan Informatika kelas VII sampai IX. Materimu sendiri tetap bisa dipasang di Berkas.</Senyap>;
  const siap = L.filter(b => b.p), terbit = siap.filter(b => terbitIsi(store, b)), draf = siap.length - terbit.length;
  return <><div className="a-judul-besar a-rapat"><h1>{!siap.length ? 'Isinya belum ditulis' : draf ? `${kata(draf)} bab menunggu kamu cek` : `${kata(terbit.length)} bab sudah terbit`}</h1><p>{siap.length ? 'Materi, latihan, kartu ingat, dan Tanya Bot tiap bab sudah tersedia. Cek isinya, lalu terbitkan.' : 'Nama babnya sudah disiapkan. Isinya menyusul satu per satu.'}</p></div>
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
  const R = useRangka(), K = kelasBab(b), [kls, setKls] = useState(K.includes(mula) ? mula : K[0]), [tarik, setTarik] = useState(false), [sibuk, setSibuk] = useState(false), kini = semesterKini(store), sem = semesterIsi(store, b), st = statusIsi(store, b.id), terbit = terbitIsi(store, b), topik = topikKartu(b.mapel, b.tingkat, namaBab(b)), hasil = useHasil(store, b, terbit ? kls : null);
  const tulis = async (patch, kabar) => { setSibuk(true); try { await withTimeout(store.aturIsi(b.id, patch)); kabar?.(); } catch (e) { R.kabari('Belum tersimpan', { sub: e?.message || 'Cek internetmu, lalu coba lagi', ikon: 'seru', w: 'karang' }); } finally { setSibuk(false); } };
  const terbitkan = () => tulis({ terbit: Date.now() }, () => { Bunyi.naik(); getar([10, 30, 10]); R.serpih(R.W / 2, R.H * .35, 36, 1); R.kabari(`Bab ${b.no} terbit`, { sub: sem === kini ? `Kelas ${b.tingkat} sudah bisa membukanya di Mandiri` : `Tampil di semester ${sem}`, ikon: 'cek' }); });
  const isiBab = [`${b.p.length} pertemuan`, `${soalBab(isi).length} soal latihan`, `${alatBab(isi)} alat interaktif`, topik && `${jumlahKartu(topik, isi)} kartu`, isi.tanya?.length && `${isi.tanya.length} percakapan Bot`, b.lab && `${Object.keys(b.lab).length} lab 3D`].filter(Boolean), saat = sem === kini ? null : sem === 'Genap' ? `Sekarang masih semester ${kini}. Siswa mulai melihatnya begitu semester Genap berjalan.` : 'Tampil sebagai bab semester lalu, tetap bisa dibuka siswa.';
  const lihat = (r, x) => navigate(r, { isi: b.id, mapel: b.mapel, bab: namaBab(b), tingkat: b.tingkat, ...x }, { dari: null }), dariPaket = t => (store.getTugasSemua?.() || store.getTugas()).filter(x => x.dariPaket === `${b.id}.${t.id}` && x.jenjang === kls && (!x.periode || x.periode === store.getActivePeriode()));
  return <><Gulir isi="a-luas"><KepalaPulang judul={`Bab ${b.no}`} />
    <div className="a-atas-bab"><span className="a-gbr-bab"><GambarBab mapel={b.mapel} jenjang={b.tingkat} bab={namaBab(b)} /></span><div><CapIsi store={store} b={b} /><h1>{b.judul}</h1><p>{b.mapel} kelas {b.tingkat}, semester {sem}</p></div></div>
    <div className="a-dua-kolom"><section>
      <div className="a-status-isi" data-s={terbit ? 'b' : ''}><div><h2>{terbit ? 'Siswa sudah bisa membukanya' : 'Siswa belum melihat bab ini'}</h2><p>{terbit ? `Terbit ${dekat(st.terbit)}. ` : 'Coba dulu materinya dan soalnya. Kalau sudah cocok, terbitkan. '}{saat}</p></div><Maskot jenis={terbit ? 'box_o_lompat' : 'box_o'} raut={terbit ? 'senang' : 'biasa'} l={92} /><ul>{isiBab.map(x => <li key={x}>{x}</li>)}</ul>{terbit ? <Tmb gaya="lembut lebar" disabled={sibuk} onClick={() => setTarik(true)}>Tarik dari siswa</Tmb> : <TombolTahan disabled={sibuk} onTahan={terbitkan}>{sibuk ? 'Menerbitkan' : 'Tahan untuk menerbitkan'}</TombolTahan>}</div>
      <Bagian judul="Pertemuan" />{b.p.map((judul, i) => { const H = hasil.P?.[i]; return <Baris key={judul} kiri={<Ubin>{i + 1}</Ubin>} judul={judul} ket={H ? `${H.tuntas} dari ${hasil.n} siswa tuntas` : `Sekitar ${isi.pertemuan[i].menit} menit membaca`} tumbuh onClick={() => navigate('isi-bab', { isi: b.id, p: i + 1 })}>{H && <Lajur isi={hasil.n ? H.tuntas / hasil.n : 0} />}</Baris>; })}
      {paket.length > 0 && <><Bagian judul="Paket tugas" /><p className="a-kecil-abu a-dalam-baris a-ket-paket">Dari T1 sampai T4 yang kamu tulis. Tinggal pilih tenggat, lalu terbitkan.</p>{paket.map(t => { const x = dariPaket(t).sort((a, c) => String(c.createdAt).localeCompare(String(a.createdAt)))[0]; return <Baris key={t.id} kiri={<Ubin w="amber">{t.id}</Ubin>} judul={t.judul} ket={x ? `Sudah dibuat untuk kelas ${kls}, tenggat ${tulisTgl(new Date(x.deadline), {})}` : `${t.soal.length} soal, sesudah Pertemuan ${t.sesudah}`} kanan={x ? <Cap i="cek">Dipakai</Cap> : undefined} onClick={() => navigate('buat-tugas', { paket: `${b.id}.${t.id}`, jenjang: kls }, { dari: null })} />; })}</>}
    </section><section>
      <Bagian judul="Lihat seperti siswa" /><div className="a-empat a-empat-bab">
        <button type="button" data-t="latihan" onClick={() => lihat('cek', { jenis: 'awal' })}><Ik n="bendera" u={26} /><span><b>Cek awal</b><small>{isi.cekAwal.length} soal sebelum belajar</small></span></button><button type="button" data-t="latihan" onClick={() => lihat('cek', { jenis: 'akhir' })}><Ik n="toga" u={26} /><span><b>Cek akhir</b><small>Setara dengan cek awal</small></span></button>
        {topik && <button type="button" data-t="kartu" onClick={() => lihat('kartu')}><Ik n="kartu" u={26} /><span><b>Kartu ingat</b><small>{jumlahKartu(topik, isi)} kartu</small></span></button>}{isi.tanya?.length > 0 && <button type="button" data-t="bot" onClick={() => lihat('bot')}><Ik n="bot" u={26} /><span><b>Tanya Bot</b><small>{isi.tanya.length} pertanyaan yang sering muncul</small></span></button>}</div>
      {Object.values(b.lab || {}).map(x => cariLab(x)).filter(Boolean).map(l => <Baris key={l.id} kiri={<Ubin n="lab" w="amber" />} judul={l.judul} ket={l.topik} tumbuh onClick={() => navigate('lab', { labId: l.id })} />)}
      {terbit && <HasilKelas {...{ b, isi, store, navigate, K, kls, setKls, hasil }} />}
      <Bagian judul="Semester" /><div className="a-dalam-sekat" style={{ paddingTop: 0 }}><Sekat nama="Semester bab ini" isi={['Ganjil', 'Genap']} nilai={sem === 'Genap' ? 1 : 0} ubah={i => tulis({ sem: i ? 'Genap' : 'Ganjil' }, () => R.kabari(`Bab ${b.no} pindah ke semester ${i ? 'Genap' : 'Ganjil'}`, { ikon: 'kalender' }))} /></div><p className="a-kecil-abu a-dalam-baris">Siswa melihat bab ini di semester {sem}. Sesudah itu masuk ke bab semester lalu, tidak hilang.</p>
    </section></div></Gulir>
    {tarik && <Tanya judul="Tarik bab ini dari siswa?" ket="Materi, latihan, dan kartunya tidak bisa dibuka siswa sampai kamu menerbitkannya lagi. Kemajuan mereka tetap tersimpan." ya="Tarik" onTutup={() => setTarik(false)} onYa={() => tulis({ terbit: null }, () => R.kabari(`Bab ${b.no} ditarik`, { sub: 'Kemajuan siswa tetap tersimpan', ikon: 'kunci', w: 'amber' }))} />}</>;
}

// ─── Hasil kelas: dibaca sekali saat layarnya dibuka ───
function useHasil(store, b, kls) {
  const S = kls ? store.getAllSiswa(kls) : [], ids = S.map(s => s.id).join(), [D, setD] = useState(null);
  useEffect(() => { if (!kls || !ids || !store.getProgresLatihanSemua) return; let hidup = true; setD(null); withTimeout(store.getProgresLatihanSemua(ids.split(',')), 20000).then(d => hidup && setD(d)).catch(() => hidup && setD({})); return () => { hidup = false; }; }, [kls, ids]);
  if (!D) return { n: S.length, S: null };
  const L = S.map(s => { const d = D[s.id] || {}, m = d[`isi||${b.id}__maju`] || {}, P = b.p.map((_, i) => { const k = d[`isi||${b.id}-p${i + 1}__skor`]; return { baca: !!m['p' + (i + 1)], latih: !!k?.total && k.terbaik / k.total >= LULUS, skor: k }; }), beres = P.filter(x => x.baca && x.latih).length; return { s, P, beres, awal: m.awal, akhir: m.akhir, mulai: !!m.awal || P.some(x => x.baca || x.skor) }; });
  return { n: S.length, S: L, P: b.p.map((_, i) => ({ tuntas: L.filter(x => x.P[i].baca && x.P[i].latih).length })) };
}
function HasilKelas({ b, isi, store, navigate, K, kls, setKls, hasil }) {
  const [semua, setSemua] = useState(false), L = hasil.S, A = (L || []).filter(x => x.awal), Z = (L || []).filter(x => x.akhir), dua = A.filter(x => x.akhir), rA = rataan(A.map(x => persen(x.awal.b, x.awal.n))), rZ = rataan(Z.map(x => persen(x.akhir.b, x.akhir.n))), naik = rataan(dua.map(x => persen(x.akhir.b, x.akhir.n) - persen(x.awal.b, x.awal.n)));
  // Cek awal menunjukkan pertemuan yang paling banyak belum dikuasai kelas ini
  const lemah = A.length ? b.p.map((judul, i) => { const no = isi.cekAwal.map((s, k) => [s, k]).filter(([s]) => s.p === i + 1).map(([, k]) => k), v = A.flatMap(x => no.map(k => String(x.awal.j || '')[k] === '1')); return { judul, i, p: v.length ? persen(v.filter(Boolean).length, v.length) : 0 }; }).sort((x, y) => x.p - y.p)[0] : null;
  const urut = [...(L || [])].sort((x, y) => x.beres - y.beres || (x.mulai ? 1 : 0) - (y.mulai ? 1 : 0) || x.s.nama.localeCompare(y.s.nama, 'id')), belum = urut.filter(x => !x.mulai).length;
  const baris = x => <Baris key={x.s.id} kiri={<Muka nama={x.s.nama} foto={store.getPhoto(x.s.uid || x.s.id)} u={44} />} judul={x.s.nama} ket={!x.mulai ? 'Belum mulai' : [x.awal && `Cek awal ${x.awal.b}`, x.akhir && `cek akhir ${x.akhir.b}`].filter(Boolean).join(', ') || 'Belum cek awal'} kanan={<CincinIsi u={44} tebal={4} isi={x.beres / b.p.length} dalam={`${x.beres}/${b.p.length}`} />} onClick={() => navigate('satu-siswa', { id: x.s.id }, { dari: null })} />;
  return <><Bagian judul="Hasil kelas" aksi={L?.length > 4 ? 'Semua siswa' : undefined} onAksi={() => setSemua(true)} />{K.length > 1 && <div className="a-saring a-saring-kelas" role="group" aria-label="Kelas">{K.map(k => <button type="button" key={k} aria-pressed={k === kls} onClick={() => { getar(6); setKls(k); }}>{k}</button>)}</div>}
    {!L ? <p className="a-kecil-abu a-dalam-baris" role="status">Mengambil hasilnya</p> : !L.length ? <p className="a-kecil-abu a-dalam-baris">Belum ada siswa di kelas ini.</p> : <>
      <div className="a-naik-cek"><div><span>Cek awal</span><Lajur isi={(rA || 0) / 100} w="var(--tinta-3)" /><b>{rA === null ? '–' : Math.round(rA)}</b></div><div><span>Cek akhir</span><Lajur isi={(rZ || 0) / 100} /><b>{rZ === null ? '–' : Math.round(rZ)}</b></div><p>{A.length ? `${A.length} dari ${L.length} siswa sudah cek awal${Z.length ? `, ${Z.length} sudah cek akhir` : ''}.` : 'Belum ada yang mengerjakan cek awal.'}{naik !== null && (naik > 0 ? ` Naik rata-rata ${Math.round(naik)} poin.` : ' Rata-ratanya belum naik.')}</p></div>
      {lemah && lemah.p < KKTP && <Baris kiri={<Ubin n="target" w="amber" />} judul={`Paling perlu ditekankan: ${lemah.judul}`} ket={`Baru ${lemah.p} persen yang betul di cek awal`} onClick={() => navigate('isi-bab', { isi: b.id, p: lemah.i + 1 })} />}
      {belum > 0 && belum < L.length && <p className="a-kecil-abu a-dalam-baris">{kata(belum)} siswa belum mulai.</p>}{urut.slice(0, 4).map(baris)}</>}
    {semua && <Lembar penuh judul={`Kelas ${kls}`} ket={`Bab ${b.no}, ${b.judul}`} onTutup={() => setSemua(false)}>{() => <>{urut.map(baris)}<div className="a-isi-kaki" /></>}</Lembar>}</>;
}

// ─── Bekal satu pertemuan ───
function Bekal({ b, p, P, g, navigate }) {
  const [buka, setBuka] = useState(null), lab = b.lab?.[p] && cariLab(b.lab[p]), menit = g ? g.alur.reduce((a, x) => a + (parseInt(x[1], 10) || 0), 0) : 0, lihat = r => navigate(r, { isi: b.id, p }, { dari: null });
  return <Gulir isi="a-luas" kaki={<><Tmb gaya="lembut" onClick={() => lihat('latihan')}>Coba latihannya</Tmb><Tmb gaya="utama" onClick={() => lihat('pelajaran')}>Lihat materinya</Tmb></>}><KepalaPulang judul={`Bab ${b.no}, Pertemuan ${p}`} />
    <div className="a-judul-besar a-rapat"><h1>{b.p[p - 1]}</h1><p>{g ? g.perangkat : `Sekitar ${P.menit} menit membaca`}</p></div>
    {!g ? <Senyap raut="biasa" judul="Bekalnya belum ditulis" /> : <div className="a-dua-kolom"><section>
      <div className="a-inti-bekal"><h2>Intinya</h2><p>{rapat(g.inti)}</p></div>
      <Bagian judul="Siapkan" /><Baris kiri={<Ubin n="skala" />} judul={g.siapkan} ket="Alat dan bahan" /><Baris kiri={<Ubin n="tonton" w="karang" />} judul={g.video} ket="Video Box dan Bot" />{lab && <Baris kiri={<Ubin n="lab" w="amber" />} judul={lab.judul} ket={lab.topik} tumbuh onClick={() => navigate('lab', { labId: lab.id })} />}
      <Bagian judul="Alur mengajar"><small className="a-kecil-abu">{menit} menit</small></Bagian><ol className="a-alur-bekal">{g.alur.map(([n, l, t]) => <li key={n}><small>{l}</small><b>{n}</b><p>{rapat(t)}</p></li>)}</ol>
    </section><section>
      <Bagian judul="Yang sering keliru" /><div className="a-keliru-bekal">{g.miskonsepsi.map(([a, c]) => <div key={a}><b>{rapat(a)}</b><p>{rapat(c)}</p></div>)}</div>
      <Bagian judul="Kalau siswa bertanya" />{g.tanya.map(([t, j], i) => <div key={t} className="a-tanya-bekal"><button type="button" aria-expanded={buka === i} onClick={() => { setBuka(buka === i ? null : i); getar(6); }}><b>{rapat(t)}</b><Ik n="bawah" u={20} /></button><Lipat buka={buka === i}><p>{rapat(j)}</p></Lipat></div>)}
      <div className="a-banding-mt a-dua-arah"><section><h3>Yang sudah lebih dulu paham</h3><p>{rapat(g.atas)}</p></section><section data-w="amber"><h3>Yang masih kesulitan</h3><p>{rapat(g.bawah)}</p></section></div>
      {p < b.p.length && <Baris kiri={<Ubin>{p + 1}</Ubin>} judul={b.p[p]} ket="Pertemuan berikutnya" onClick={() => navigate('isi-bab', { isi: b.id, p: p + 1 }, { ganti: true, dari: null })} />}
    </section></div>}</Gulir>;
}
