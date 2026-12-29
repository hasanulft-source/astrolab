// Halaman satu BAB untuk siswa: langkah berikutnya, jalur pertemuan, cek awal dan akhir, alat bantu, berkas dari guru, dan tugasnya.
import './bab.css';
import { useEffect, useRef, useState } from 'react';
import { B, getar, muncul, tenang } from '../pegas';
import { Bagian, Baris, Cap, CincinIsi, Gulir, KepalaPulang, Lajur, Lipat, Maskot, Senyap, Tmb, Ubin, kapital, tulisBuka, useKini } from '../dasar';
import { Ik } from '../ikon';
import { GambarBab } from '../isi/gambar';
import { topikBot } from '../isi/bot';
import { guruSaya } from '../siswa/bersama';
import { jatuhTempo, jumlahKartu, topikKartu } from '../siswa/kartu';
import { JENIS, ketMateri } from '../siswa/mandiri';
import { muatPelajaran, siapkan } from './muat';
import { temukanBab } from './bahan';
import { LULUS, useIsi } from '../../utils/isi-bab';
import { mapelJenjang } from '../../utils/kelas';
import { cariLab } from '../../utils/lab-store';
import { pilahTugas } from '../../utils/tugas';

export const N_CEK = 12;
const ketLatih = s => (!s ? 'Belum dicoba' : s.terbaik / s.total >= LULUS ? `Tuntas, terbaik ${s.terbaik} dari ${s.total}` : `Terbaik ${s.terbaik} dari ${s.total}`);

export function HalamanBab({ user, store, navigate, mapel, id, bab }) {
  useKini(30000); // pertemuan yang terjadwal terbuka sendiri begitu waktunya tiba
  const x = temukanBab(store, user, mapel, id, bab), { isi } = useIsi(x?.isi ? x.id : null), m = x?.m, [buka, setBuka] = useState(undefined), jalur = useRef(null);
  useEffect(() => { if (x?.isi) siapkan('Pelajaran', muatPelajaran).catch(() => {}); }, [x?.id]);
  if (!x) return <Gulir><KepalaPulang judul="Bab" /><Senyap judul="Bab ini belum dibuka gurumu" raut="biasa">Lihat bab lainnya di Mandiri.</Senyap></Gulir>;
  const terbuka = buka === undefined ? (m && m.kini <= m.n && !m.tunggu ? m.kini : 0) : buka, boleh = n => !!m?.P[n - 1]?.boleh, topik = topikKartu(mapel, x.tingkat || user.jenjang, x.bab, isi), nKartu = topik ? jumlahKartu(topik, isi) : 0, due = topik ? jatuhTempo(user.id, topik, isi).length : 0, adaBot = !!isi?.tanya || topikBot(user.jenjang, mapelJenjang(user.jenjang)).some(r => r.topik === x.topik), nSoal = x.soal.length + (isi ? isi.pertemuan.reduce((a, p, i) => a + (boleh(i + 1) ? p.latihan.length : 0), 0) : 0);
  const baca = p => navigate('pelajaran', { isi: x.id, p }, { dari: null }), latih = p => navigate('latihan', { isi: x.id, p }, { dari: null }), cek = jenis => navigate('cek', { isi: x.id, jenis }, { dari: null }), lab = y => navigate('lab', y.bawaan ? { labId: y.labId } : { materiId: y.id }), ketLab = y => { const r = store.getLabSaya(y.labId), l = cariLab(y.labId); return store.isMateriDone(y.id) || r?.tuntas ? 'Selesai' : r?.data ? `${r.data} dari ${l?.data || r.data} data terisi` : l?.topik || 'Lab 3D'; };
  const goyang = e => { getar(20); if (!tenang()) B(e.currentTarget).set({ x: 9 }).ke({ x: 0 }, 'riang'); };
  const ketuk = i => { const k = terbuka === i ? 0 : i; setBuka(k); getar(6); if (k && !tenang()) requestAnimationFrame(() => muncul([...(jalur.current?.querySelectorAll('.a-pt.a-buka .a-pt-isi button') || [])], { dari: { y: 20, s: .9, o: 0 }, pegas: 'lenting', selang: 42 })); };
  const T = pilahTugas(store, user), tugas = [...T.kerjakan.map(d => [d.t, 'Kerjakan', 'amber']), ...T.selesai.map(d => [d.t, 'Selesai', undefined])].filter(([t]) => t.mapel === mapel && x.nama.includes((t.materi || '').trim())), labLain = x.labs.filter(y => !Object.values(x.isi?.lab || {}).includes(y.labId));
  return <Gulir isi="a-luas"><KepalaPulang judul={x.no ? `Bab ${x.no}` : mapel} />
    <div className="a-atas-bab"><span className="a-gbr-bab"><GambarBab mapel={mapel} jenjang={x.tingkat || user.jenjang} bab={x.bab} /></span><div>{x.lewat && <Cap w="langit" i="arsip">Semester lalu</Cap>}<h1>{x.judul}</h1>{m ? <><Lajur isi={m.maju} /><p>{m.beres === m.n ? 'Semua pertemuan tuntas' : `${m.beres} dari ${m.n} pertemuan tuntas`}</p></> : <p>{[x.berkas.length && `${x.berkas.length} materi`, nSoal && `${nSoal} soal latihan`, x.labs.length && `${x.labs.length} lab`].filter(Boolean).join(', ') || mapel}</p>}</div></div>
    <div className="a-dua-kolom a-kolom-bab"><section>
      {m && <Langkah m={m} x={x} baca={baca} latih={latih} cek={cek} campur={nSoal > 0 ? () => navigate('latihan', { mapel, bab: x.bab, nama: x.nama, isi: x.id }, { dari: null }) : null} />}
      {m && <><Bagian judul="Jalur belajar" /><div className="a-jalur-bab" ref={jalur}>
        <button type="button" className="a-pt-cek" data-s={m.awal ? 'b' : ''} onClick={() => cek('awal')}><span><Ik n={m.awal ? 'cek' : 'bendera'} u={20} /></span><span><b>Cek awal</b><small>{m.awal ? `${m.awal.b} dari ${m.awal.n} betul` : `${N_CEK} soal, sebelum mulai belajar`}</small></span><Ik n="kanan" u={20} /></button>
        {x.isi.p.map((judul, i) => { const n = i + 1, P = m.P[i], kini = terbuka === n, y = x.isi.lab?.[n] && x.labs.find(z => z.labId === x.isi.lab[n]); if (!P.boleh && !P.isi) return <div key={n} className="a-pt a-pt-kunci"><button type="button" aria-disabled="true" onClick={goyang}><span className="a-cincin-kunci"><Ik n="kunci" u={20} /></span><span><b>{judul}</b><small>{kapital(tulisBuka(P.kapan))}</small></span></button></div>; return <div key={n} className={'a-pt' + (kini ? ' a-buka' : '')} data-s={P.baca && P.latih ? 'b' : P.isi ? 'j' : ''}>
          <button type="button" aria-expanded={kini} onClick={() => ketuk(n)}><CincinIsi u={48} tebal={5} isi={P.isi} dalam={P.baca && P.latih ? <Ik n="cek" u={20} /> : <b>{n}</b>} /><span><b>{judul}</b><small>{P.baca && P.latih ? `Tuntas, latihan ${P.skor.terbaik} dari ${P.skor.total}` : P.baca ? (P.skor ? `Latihan ${P.skor.terbaik} dari ${P.skor.total}, tuntas kalau ${Math.ceil(P.skor.total * LULUS)}` : 'Sudah dibaca, latihannya belum') : P.skor ? `Latihan ${P.skor.terbaik} dari ${P.skor.total}, materinya belum dibaca` : isi ? `Sekitar ${isi.pertemuan[i].menit} menit` : 'Materi dan latihan'}{!P.boleh && `. ${kapital(tulisBuka(P.kapan))}`}</small></span><Ik n="bawah" u={20} /></button>
          <Lipat buka={kini && P.boleh}><div className="a-pt-isi"><button type="button" data-t="materi" onClick={() => baca(n)}><Ik n={P.baca ? 'centang' : 'buku'} u={24} /><span><b>Materi</b><small>{P.baca ? 'Sudah dibaca' : 'Baca dan coba alatnya'}</small></span></button><button type="button" data-t="latihan" onClick={() => latih(n)}><Ik n="target" u={24} /><span><b>Latihan</b><small>{ketLatih(P.skor)}</small></span></button>{y && <button type="button" data-t="lab" data-tumbuh="" onClick={() => lab(y)}><Ik n="lab" u={24} /><span><b>{y.judul}</b><small>{ketLab(y)}</small></span></button>}</div></Lipat></div>; })}
        <button type="button" className={'a-pt-cek' + (m.bukaAkhir.boleh ? '' : ' a-pt-kunci')} data-s={m.akhir ? 'b' : ''} aria-disabled={!m.bukaAkhir.boleh || undefined} onClick={e => (m.bukaAkhir.boleh ? cek('akhir') : goyang(e))}><span><Ik n={m.akhir ? 'cek' : m.bukaAkhir.boleh ? 'toga' : 'kunci'} u={20} /></span><span><b>Cek akhir</b><small>{m.akhir ? `${m.akhir.b} dari ${m.akhir.n} betul${m.awal ? `, waktu cek awal ${m.awal.b}` : ''}` : m.bukaAkhir.boleh ? 'Lihat seberapa jauh kamu naik' : 'Terbuka sesudah semua pertemuan terbuka'}</small></span><Ik n="kanan" u={20} /></button>
      </div></>}
      {!m && !!x.nanti && <div className="a-kotak-info" data-w="amber"><Ik n="kunci" u={20} /><p><b>Materi bab ini {tulisBuka(x.nanti)}.</b> Berkas dari {guruSaya(store)} sudah bisa dibuka.</p></div>}
      {!m && nSoal > 0 && <div className="a-fokus a-fokus-bab"><Cap i="target">Latihan</Cap><h3>{x.dilatih >= x.soal.length ? 'Ulangi latihannya' : `${x.soal.length - x.dilatih} soal belum dicoba`}</h3><p>Langsung diperiksa, dengan pembahasannya.</p><Tmb gaya="utama" onClick={() => navigate('latihan', { mapel, bab: x.bab, nama: x.nama }, { dari: null })}>Mulai latihan</Tmb></div>}
    </section><section>
      {(topik || adaBot || (m && nSoal > 0) || labLain.length > 0) && <><Bagian judul="Alat bantu" /><div className="a-empat a-empat-bab">
        {topik && <button type="button" data-t="kartu" data-tumbuh="" onClick={() => navigate('kartu', { mapel, bab: x.bab, isi: x.isi ? x.id : undefined, tingkat: x.tingkat })}><Ik n="kartu" u={26} /><span><b>Kartu ingat</b><small>{due ? `${due} dari ${nKartu} kartu untuk hari ini` : 'Semua sudah kamu ingat'}</small></span></button>}
        {adaBot && <button type="button" data-t="bot" data-tumbuh="" onClick={() => navigate('bot', { mapel, bab: x.bab, isi: x.isi ? x.id : undefined })}><Ik n="bot" u={26} /><span><b>Tanya Bot</b><small>{isi?.tanya ? 'Yang bikin bingung, dan soal hitungan' : 'Bahas soal hitungan bab ini'}</small></span></button>}
        {m && nSoal > 0 && <button type="button" data-t="latihan" data-tumbuh="" onClick={() => navigate('latihan', { mapel, bab: x.bab, nama: x.nama, isi: x.id })}><Ik n="acak" u={26} /><span><b>Latihan campuran</b><small>{nSoal} soal dari semua pertemuan</small></span></button>}
        {labLain.map(y => <button type="button" key={y.id} data-t="lab" data-tumbuh="" onClick={() => lab(y)}><Ik n="lab" u={26} /><span><b>{y.judul}</b><small>{ketLab(y)}</small></span></button>)}</div></>}
      {x.berkas.length > 0 && <><Bagian judul={m ? `Tambahan dari ${guruSaya(store)}` : 'Materi'} />{x.berkas.map(y => { const [i, w] = JENIS[y.tipe || 'pdf'] || JENIS.pdf, baru = y.createdAt && Date.now() - y.createdAt < 7 * 86400000; return <Baris key={y.id} kiri={<Ubin n={i} w={w} />} judul={y.judul} ket={ketMateri(y)} kanan={store.isMateriDone(y.id) ? <Cap i="cek">Selesai</Cap> : baru ? <Cap w="amber">Baru</Cap> : undefined} tumbuh onClick={() => navigate('materi', { materiId: y.id })} />; })}</>}
      {tugas.length > 0 && <><Bagian judul="Tugas bab ini" />{tugas.map(([t, l, w]) => <Baris key={t.id} kiri={<Ubin n="tugas" w={w === 'amber' ? 'amber' : undefined} />} judul={t.judul} ket={`${t.soal?.length || 0} soal`} kanan={<Cap w={w} i={w ? undefined : 'cek'}>{l}</Cap>} tumbuh onClick={() => navigate('tugas-detail', { tugasId: t.id })} />)}</>}
    </section></div>
  </Gulir>;
}

// Satu kartu yang selalu menunjuk langkah berikutnya
function Langkah({ m, x, baca, latih, cek, campur }) {
  const n = m.kini, P = m.P[n - 1], judul = x.isi.p[n - 1];
  const [cap, h, p, aksi, kedua] = !m.mulai ? ['Mulai dari sini', 'Cek awal', `${N_CEK} soal, sekitar 8 menit. Tidak masuk nilai. Gunanya melihat kamu sudah tahu apa saja.`, ['Mulai cek awal', () => cek('awal')], m.P[0].boleh ? ['Langsung belajar', () => baca(1)] : null]
    : m.tunggu ? [`Pertemuan ${n}`, judul, `${kapital(tulisBuka(P.kapan))}. ${m.beres ? 'Sambil menunggu, ulangi soal yang belum betul.' : 'Cek awalmu sudah selesai.'}`, campur && m.beres ? ['Latihan campuran', campur] : null]
    : n > m.n ? (m.akhir ? ['Bab ini beres', m.awal ? `Dari ${m.awal.b} naik ke ${Math.max(m.akhir.b, m.ulang?.b || 0)}` : `${m.akhir.b} dari ${m.akhir.n}`, 'Semua pertemuan sudah tuntas. Ulangi kartu ingatnya sesekali supaya tidak lupa.', ['Coba cek akhir lagi', () => cek('akhir')]] : ['Tinggal satu', 'Cek akhir', `${N_CEK} soal yang setara dengan cek awal. Lihat seberapa jauh kamu naik.`, ['Mulai cek akhir', () => cek('akhir')]])
      : !P.baca ? [`Pertemuan ${n}`, judul, 'Materinya dibuka selangkah demi selangkah, dengan alat yang bisa kamu coba.', ['Buka materi', () => baca(n)], ['Latihan saja', () => latih(n)]] : [`Pertemuan ${n}`, judul, P.skor ? `Terakhir ${P.skor.benar} dari ${P.skor.total} betul. Tuntas kalau ${Math.ceil(P.skor.total * LULUS)}.` : 'Materinya sudah kamu baca. Sekarang coba 10 soalnya.', ['Kerjakan latihan', () => latih(n)], ['Baca lagi', () => baca(n)]];
  return <div className="a-fokus a-fokus-bab"><span className="a-gbr a-isi"><Maskot jenis={n > m.n && m.akhir ? 'box_o_lompat' : 'box_o'} raut={m.mulai ? 'senang' : 'biasa'} l={118} /></span><Cap w="amber">{cap}</Cap><h3>{h}</h3><p>{p}</p><div>{aksi && <Tmb gaya="utama" onClick={aksi[1]}>{aksi[0]}</Tmb>}{kedua && <Tmb gaya="polos" onClick={kedua[1]}>{kedua[0]}</Tmb>}</div></div>;
}
