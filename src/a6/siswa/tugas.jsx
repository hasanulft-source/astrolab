// Tugas siswa: daftar dan detailnya.
import { useState } from 'react';
import { getar } from '../pegas';
import { Lembar, useRangka } from '../rangka';
import { Bagian, Baris, Cap, CincinIsi, Gulir, Kepala, KepalaPulang, Lajur, Muka, Sekat, Senyap, Tmb, Tulisan, jamTulis, tulisTgl, useKini, useMuncul } from '../dasar';
import { Ik } from '../ikon';
import { BarisLewat, BarisNanti, BarisTugas, guruSaya, kapanTenggat, useMintaAkses } from './bersama';
import { GambarBab } from '../isi/gambar';
import { jumlahSimpan } from './kuis';
import { bisaKerja, isLewat, kemajuanKelas, nSoal, pilahTugas, poinTugas, sisaWaktu, statusAkses, ts, deadlineEnd } from '../../utils/tugas';
import { mapelJenjang } from '../../utils/kelas';

export function DaftarTugas({ user, store, navigate }) {
  const kini = useKini(30000), R = useRangka(), akses = useMintaAkses(store, user, R.kabari), mapels = mapelJenjang(user.jenjang);
  const [m, setM] = useState('semua'), [tab, setTab] = useState([0, 1]), [semua, setSemua] = useState(false), P = pilahTugas(store, user, m), buka = t => navigate('tugas-detail', { tugasId: t.id });
  const daftar = useMuncul(tab[0] + m, { dari: () => ({ x: tab[1] * 40, o: 0 }), selang: 26, pertama: false }), i = tab[0], kerja = P.kerjakan.length + P.nanti.length;
  const nilai = P.selesai.filter(d => !d.khusus && typeof d.sub.nilai === 'number').map(d => d.sub.nilai), rata = nilai.length ? Math.round(nilai.reduce((a, b) => a + b, 0) / nilai.length) : null;
  return <Gulir>
    <Kepala judul="Tugas" sub={P.selesai.length ? `${P.selesai.length} selesai${rata !== null ? `, rata-rata ${rata}` : ''}` : undefined} />
    {mapels.length > 1 && <div className="a-saring" role="group" aria-label="Saring mata pelajaran">{['semua', ...mapels].map(x => <button type="button" key={x} aria-pressed={m === x} onClick={() => setM(x)}>{x === 'semua' ? 'Semua' : x}</button>)}</div>}
    <div className="a-dalam-sekat"><Sekat nama="Saring tugas" isi={['Dikerjakan', 'Selesai', P.lewat.length ? `Lewat ${P.lewat.length}` : 'Lewat']} nilai={i} ubah={(x, a) => { setTab([x, a]); setSemua(false); }} /></div>
    <div className="a-daftar" style={{ position: 'relative' }} ref={daftar}>
      {i === 0 && <>{P.kerjakan.map(d => <BarisTugas key={d.t.id} d={d} kini={kini} onClick={() => buka(d.t)} />)}{P.nanti.map(t => <BarisNanti key={t.id} t={t} />)}{!kerja && <Senyap judul="Beres semua">Tidak ada yang menunggu. Tugas baru akan muncul di sini.</Senyap>}</>}
      {i === 1 && <>{(semua ? P.selesai : P.selesai.slice(0, 15)).map(d => <BarisTugas key={d.t.id} d={d} kini={kini} onClick={() => buka(d.t)} />)}{!P.selesai.length && <Senyap judul="Belum ada yang selesai" raut="biasa">Tugas yang sudah kamu kumpulkan muncul di sini beserta nilainya.</Senyap>}{!semua && P.selesai.length > 15 && <Tmb gaya="lembut" className="a-lagi" onClick={() => setSemua(true)}>Lihat {P.selesai.length - 15} lagi</Tmb>}</>}
      {i === 2 && <>{P.lewat.map(d => <BarisLewat key={d.t.id} d={d} user={user} store={store} akses={akses} onClick={() => buka(d.t)} />)}{P.lewat.length > 0 && <p className="a-catatan-daftar">Kalau disetujui, {guruSaya(store)} memberi tenggat baru khusus untukmu.</p>}{!P.lewat.length && <Senyap judul="Tidak ada yang terlewat">Semua tugasmu masuk sebelum tenggat. Pertahankan apinya.</Senyap>}</>}
    </div>
  </Gulir>;
}

// Yang perlu disiapkan, dibaca dari isi soalnya
function daftarSiap(t) {
  const S = t.soal || [], ada = (...x) => S.some(s => x.includes(s.type)), L = [], menit = Math.max(3, Math.round(S.reduce((n, s) => n + ({ essay: 4, refleksi: 5, sandbox: 8, debug: 3, pseudocode: 3, grafik: 3, pasang: 2 }[s.type] || 1.4), 0)));
  if (t.mapel === 'IPA' && S.some(s => /\d/.test(s.pertanyaan || ''))) L.push('Kertas dan pulpen untuk menghitung');
  if (ada('excel', 'sandbox')) L.push('Laptop kalau ada, supaya mengetik rumusnya enak');
  if (ada('essay', 'refleksi')) L.push('Kalimatmu sendiri untuk soal esai, karena tempel dimatikan');
  L.push(`Waktu sekitar ${menit} menit tanpa gangguan`); return L;
}

export function DetailTugas({ user, store, tugasId, navigate }) {
  const kini = useKini(20000), R = useRangka(), akses = useMintaAkses(store, user, R.kabari), [siap, setSiap] = useState({}), [teman, setTeman] = useState(false);
  const t = store.getTugas().find(x => x.id === tugasId) || store.getTugasSemua?.().find(x => x.id === tugasId);
  if (!t) return <Gulir><KepalaPulang judul="Tugas" /><Senyap judul="Tugasnya tidak ditemukan" raut="biasa">Mungkin sudah dihapus atau dipindah ke arsip.</Senyap></Gulir>;
  const sub = store.getSubBy(user.id, t.id), { bisa, tutup } = bisaKerja(store, user, t), lewat = isLewat(t), sus = store.isSusulanAktif(t.id, user.id) ? store.getSusulan(t.id, user.id) : null, khusus = Array.isArray(t.assignedTo), batas = sus && lewat ? ts(sus.deadlineBaru) : deadlineEnd(t.deadline), sisa = batas - kini, [n, s] = sisaWaktu(Math.max(0, sisa));
  const kls = kemajuanKelas(store, t), tersimpan = bisa ? jumlahSimpan(user.id, t.id) : 0, st = statusAkses(store, t, user.id), tunggu = sub && (sub.soalResults || []).some(r => r.statusNilai && r.statusNilai !== 'dinilai');
  const kaki = bisa ? <Tmb gaya="utama" data-tumbuh="" onClick={() => navigate('kerjakan', { tugasId: t.id })}>{tersimpan ? `Lanjutkan, ${tersimpan} dari ${nSoal(t)} terisi` : 'Mulai kerjakan'}</Tmb>
    : sub ? (lewat ? <Tmb gaya="utama" onClick={() => navigate('review-tugas', { tugasId: t.id })}>Lihat pembahasan</Tmb> : null)
      : lewat && !tutup ? (st.kode === 'menunggu' ? <Tmb gaya="lembut" disabled>Menunggu {guruSaya(store)}</Tmb> : <Tmb gaya="utama" disabled={akses.sibuk[t.id]} onClick={() => akses.kirim(t)}>{akses.sibuk[t.id] ? 'Mengirim' : 'Minta akses susulan'}</Tmb>) : null;
  return <Gulir kaki={kaki}>
    <KepalaPulang gelap />
    <div className={'a-pahlawan' + (t.mapel === 'Informatika' ? ' a-data' : '')} data-atas="gelap"><GambarBab mapel={t.mapel} jenjang={t.jenjang} bab={t.materi} u={120} /></div>
    <div className="a-judul-besar"><Cap w={t.mapel === 'Informatika' ? 'langit' : undefined}>{[t.mapel, String(t.materi || '').replace(/\s*[—–-]\s*.*/, '')].filter(Boolean).join(', ')}</Cap><h1>{t.judul}</h1><p>{sub ? `Dikumpulkan ${tulisTgl(sub.submittedAt || Date.now(), { hari: true })}${sub.ontime === false ? ', lewat tenggat' : ''}` : t.deadline ? `Tenggat ${tulisTgl(batas, { hari: true })} pukul ${jamTulis(batas)}` : 'Tanpa tenggat'}</p></div>
    {sub ? <>
      <div className="a-nilai-detail"><CincinIsi u={104} tebal={9} isi={(sub.nilai || 0) / 100} w={sub.nilai < 70 ? 'var(--amber)' : undefined} dalam={<b>{sub.nilai ?? '–'}</b>} /><div><h3>{sub.nilai >= 100 ? 'Semua betul' : sub.nilai >= 70 ? 'Tuntas' : 'Belum tuntas'}</h3><p>{typeof sub.correctCount === 'number' && sub.total ? `${sub.correctCount} dari ${sub.total} soal betul. ` : ''}{sub.poinDapat || 0} poin untukmu.</p></div></div>
      {tunggu && <div className="a-kotak-info"><Ik n="jam" u={20} /><p>Soal esainya menunggu dinilai {guruSaya(store)}, jadi nilai ini bisa naik.</p></div>}
      {!lewat && <div className="a-kotak-info"><Ik n="kunci" u={20} /><p>Pembahasan dibuka sesudah tenggat, {kapanTenggat(deadlineEnd(t.deadline))}, supaya adil untuk yang belum mengerjakan.</p></div>}
    </> : <>
      <div className="a-fakta"><div><b>{nSoal(t)}</b><span>soal</span></div><div>{Number.isFinite(sisa) && t.deadline ? sisa > 0 ? <><b>{n} {s}</b><span>lagi</span></> : <><b>Lewat</b><span>tenggat</span></> : <><b>Bebas</b><span>tanpa tenggat</span></>}</div><div><b>+{poinTugas(t)}</b><span>poin penuh</span></div></div>
      {sus && lewat && <div className="a-kotak-info" data-w="petrol"><Ik n="lonceng" u={20} /><p><b>Kamu dapat kesempatan susulan.</b> Tenggat barumu {kapanTenggat(ts(sus.deadlineBaru))}.{typeof sus.nilaiMaks === 'number' ? ` Nilai paling tinggi ${sus.nilaiMaks}, walau semua jawabannya betul.` : ''}</p></div>}
      {khusus && <div className="a-kotak-info" data-w="petrol"><Ik n="bintang" u={20} /><p><b>Latihan khusus untukmu.</b> {t.graded === false ? 'Poinnya 20 persen dari tugas biasa dan tidak dihitung ke nilai rapor.' : 'Poin dan lencananya tetap kamu dapat.'}</p></div>}
      {tutup && <div className="a-kotak-info" data-w="karang"><Ik n="kunci" u={20} /><p>{t.periode} sudah ditutup, jadi tugas ini tidak bisa dikerjakan lagi.</p></div>}
      {!bisa && !lewat && !tutup && <div className="a-kotak-info"><Ik n="info" u={20} /><p>{nSoal(t) ? 'Tugas ini sedang tidak aktif.' : 'Soalnya belum ada. Tunggu gurumu menambahkan soal.'}</p></div>}
      {lewat && !sus && !tutup && <div className="a-kotak-info" data-w="karang"><Ik n="jam" u={20} /><p>Tenggatnya sudah lewat, jadi dihitung 0 sampai kamu mengerjakannya lewat susulan. {st.kode === 'menunggu' ? 'Permintaanmu sudah terkirim.' : st.catatan || ''}</p></div>}
      {t.deskripsi && <><Bagian judul="Dari gurumu" /><div className="a-teks-isi"><Tulisan>{t.deskripsi}</Tulisan></div></>}
      {bisa && <><Bagian judul="Siapkan dulu" /><div className="a-daftar-siap">{daftarSiap(t).map((x, i) => <button type="button" key={i} aria-pressed={!!siap[i]} className={siap[i] ? 'a-sudah' : ''} onClick={() => { getar(8); setSiap({ ...siap, [i]: !siap[i] }); }}><span className="a-kotak-cek"><Ik n="cek" u={18} /></span><span>{x}</span></button>)}</div></>}
    </>}
    {kls.total > 1 && kls.n > 0 && <><Bagian judul="Teman sekelas" /><button type="button" className="a-teman" onClick={() => setTeman(true)}><span className="a-tumpuk-muka">{kls.siswa.filter(x => kls.sudah.has(x.id)).slice(0, 5).map(x => <Muka key={x.id} nama={x.nama} foto={store.getPhoto(x.id)} u={38} />)}</span><span><b>{kls.n} dari {kls.total} sudah mengumpulkan</b><Lajur isi={kls.n / kls.total} /></span></button></>}
    {teman && <Lembar judul="Sudah mengumpulkan" ket={`${kls.n} dari ${kls.total} siswa. Nilainya tidak ditampilkan.`} onTutup={() => setTeman(false)}>{kls.siswa.filter(x => kls.sudah.has(x.id)).map(x => <Baris key={x.id} kiri={<Muka nama={x.nama} foto={store.getPhoto(x.id)} />} judul={x.nama + (x.id === user.id ? ' (kamu)' : '')} />)}</Lembar>}
  </Gulir>;
}
