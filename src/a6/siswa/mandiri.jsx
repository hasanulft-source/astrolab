// Mandiri: lab, Tanya Bot, persiapan ujian, dan isi tiap bab (materi, latihan, kartu ingat) di satu tempat.
import { useEffect, useMemo, useRef, useState } from 'react';
import { jepit, muncul, tenang } from '../pegas';
import { Lembar } from '../rangka';
import { Baris, Cap, CincinIsi, Kepala, Lipat, Maskot, Sekat, Senyap, Ubin, aset, bedaHari, tulisTgl } from '../dasar';
import { Ik } from '../ikon';
import { LAB_GAMBAR, ikonBab } from '../isi/gambar';
import { jatuhTempo, topikKartu } from './kartu';
import { topikBot } from '../isi/bot';
import { cariTopik } from '../isi/topik';
import { cariLab } from '../../utils/lab-store';
import { judulBab, nomorBab, urutBab } from '../../utils/bab';
import { collectLatihanPool, latihanSoalKey } from '../../utils/latihan';
import { paketUntuk, progresPaket, usePaket } from '../../utils/persiapan';
import { mapelJenjang } from '../../utils/kelas';

export const JENIS = { pdf: ['buku', 'petrol', 'Bacaan'], youtube: ['tonton', 'karang', 'Video'], web: ['tautan', 'langit', 'Tautan web'], lab: ['lab', 'amber', 'Lab 3D'] };
export const ketMateri = m => (m.tipe === 'youtube' ? 'Video' : m.tipe === 'web' ? 'Halaman interaktif' : m.tipe === 'lab' ? cariLab(m.labId)?.topik || 'Lab 3D' : m.pageCount ? `${m.pageCount} halaman` : 'Bacaan');
const ketLab = (store, m) => { const l = cariLab(m.labId), r = store.getLabSaya(m.labId); return store.isMateriDone(m.id) || r?.tuntas ? 'Selesai' : r?.data ? `${r.data} dari ${l?.data || r.data} data terisi` : l?.topik || 'Lab 3D'; };

export function Mandiri({ user, store, navigate }) {
  usePaket(store);
  const mapels = mapelJenjang(user.jenjang), [mi, setMi] = useState([0, 0]), mapel = mapels[Math.min(mi[0], mapels.length - 1)], [buka, setBuka] = useState(undefined), [lembar, setLembar] = useState(null), deret = useRef(null), daftar = useRef(null);
  const materi = store.getMateriList().filter(m => m.jenjang === user.jenjang), labs = materi.filter(m => m.tipe === 'lab' && cariLab(m.labId)).sort((a, b) => (b.sesi || 0) - (a.sesi || 0) || nomorBab(a.bab) - nomorBab(b.bab)), kolam = collectLatihanPool(store, user.jenjang, true)[mapel] || {}, paket = paketUntuk(store, user.jenjang, mapel);
  const babs = [...new Set([...materi.filter(m => m.mapel === mapel).map(m => m.bab || 'Umum'), ...Object.keys(kolam)])].sort(urutBab).map(bab => {
    const isi = materi.filter(m => m.mapel === mapel && (m.bab || 'Umum') === bab).sort((a, b) => (a.urutan || 0) - (b.urutan || 0)), soal = kolam[bab] || [], sudah = store.getLatihanSeen(mapel, bab), dilatih = soal.filter(s => sudah.has(latihanSoalKey(s.pertanyaan))).length, nM = isi.filter(m => store.isMateriDone(m.id)).length, total = isi.length + soal.length;
    return { bab, isi: isi.filter(m => m.tipe !== 'lab'), labs: isi.filter(m => m.tipe === 'lab'), soal, dilatih, skor: store.getSkorLatihan?.(mapel, bab), maju: total ? (nM + dilatih) / total : 0, kartu: topikKartu(mapel, user.jenjang, bab), topik: cariTopik(mapel, user.jenjang, bab)?.[0] };
  });
  const terbuka = buka === undefined ? babs[babs.length - 1]?.bab : buka, adaBot = useMemo(() => new Set(topikBot(user.jenjang, mapels).map(r => r.topik)), [user.jenjang, mapels.join()]);
  useEffect(() => { const d = deret.current; if (!d) return; const geser = () => { if (tenang()) return; const w = d.clientWidth; d.querySelectorAll('.a-poster').forEach(p => { const x = (p.offsetLeft - d.scrollLeft + p.offsetWidth / 2 - w / 2) / w; p.querySelector('img').style.transform = `translate3d(${jepit(-x * 34, -30, 30).toFixed(1)}px,0,0)`; }); }; d.addEventListener('scroll', geser, { passive: true }); const id = requestAnimationFrame(geser); return () => { cancelAnimationFrame(id); d.removeEventListener('scroll', geser); }; }, [labs.length]);
  useEffect(() => { if (!mi[1]) return; muncul([...daftar.current.children].slice(0, 8), { dari: { x: mi[1] * 40, o: 0 } }); }, [mi]);
  const ketuk = b => { const x = terbuka === b.bab ? null : b.bab; setBuka(x); if (x) requestAnimationFrame(() => muncul([...daftar.current.querySelectorAll('.a-bab.a-buka .a-empat button')], { dari: { y: 26, s: .86, o: 0 }, pegas: 'lenting', selang: 42 })); };
  const bukaMateri = (b, e) => { if (b.isi.length === 1) navigate('materi', { materiId: b.isi[0].id }, { dari: e.currentTarget }); else setLembar(b); };
  return <div className="a-gulir"><div className="a-kolom">
    <Kepala judul="Mandiri" sub="Belajar sendiri, tidak mengubah nilai rapor" />
    {labs.length > 0 && <div className="a-deret" ref={deret} aria-label="Lab 3D">{labs.map(m => <button type="button" key={m.id} className="a-poster" data-tumbuh="" onClick={() => navigate('lab', { materiId: m.id })}><img src={aset(LAB_GAMBAR[m.labId] || 'lab-troli')} alt="" draggable="false" />{(store.isMateriDone(m.id) || store.getLabSaya(m.labId)?.tuntas) && <span className="a-cap a-cap-poster" data-w="amber"><Ik n="cek" u={15} />Selesai</span>}<span className="a-kata"><b>{m.judul}</b><small>{ketLab(store, m)}</small></span></button>)}</div>}
    <button type="button" className="a-tanya-bot" data-tumbuh="" onClick={() => navigate('bot', {})}><Maskot jenis="bot" raut="biasa" l={104} /><span><b>Tanya Bot</b><small>Bot menuntunmu selangkah demi selangkah. Jawabannya tetap kamu yang menemukan.</small></span></button>
    {mapels.length > 1 && <div className="a-dalam-sekat" style={{ paddingTop: 26 }}><Sekat nama="Mata pelajaran" isi={mapels} nilai={mi[0]} ubah={(i, a) => { setMi([i, a]); setBuka(undefined); }} /></div>}
    {paket.map(p => { const g = progresPaket(store, p), n = bedaHari(p.tgl + 'T07:00'), ada = p.sub.length || p.simulasi.length; return <button type="button" key={p.id} className="a-fokus a-siap-ujian" data-w="karang" data-tumbuh="" disabled={!ada} onClick={() => navigate('persiapan', { paketId: p.id, mapel: p.mapel })}><Cap w="karang" i="kalender">{n > 1 ? `${n} hari lagi` : n === 1 ? 'Besok' : n === 0 ? 'Hari ini' : 'Sudah lewat'}</Cap><h3>Persiapan SAS {p.mapel}</h3><p>{!ada ? 'Soalnya sedang disiapkan gurumu.' : p.sub.length ? `${g.tuntas} dari ${p.sub.length} bagian tuntas` : `Simulasi ${p.simulasi.length} soal${g.sim ? `, terbaik ${g.sim.terbaik} dari ${g.sim.total}` : ''}`}, {tulisTgl(p.tgl, { hari: true })}</p><span className="a-cincin-ujian"><CincinIsi u={74} tebal={7} isi={g.pct / 100} w="var(--karang)" dalam={<b>{g.pct}%</b>} /></span></button>; })}
    <div className="a-semua-bab" ref={daftar}>{babs.map(b => { const no = nomorBab(b.bab), judul = judulBab(b.bab) || `Bab ${no}`, kini = terbuka === b.bab, due = b.kartu ? jatuhTempo(user.id, b.kartu).length : 0; return <div className={'a-bab' + (kini ? ' a-buka' : '')} key={b.bab}>
      <button type="button" aria-expanded={kini} onClick={() => ketuk(b)}><CincinIsi u={56} tebal={5} isi={b.maju} w={mapel === 'Informatika' ? 'var(--langit)' : undefined} dalam={no ? <b className="a-nomor-bab">{no}</b> : <Ik n={ikonBab(mapel, user.jenjang, b.bab)} u={22} />} /><span><b>{judul}</b><small>{b.maju ? `${Math.round(b.maju * 100)} persen selesai` : 'Belum dimulai'}</small></span><Ik n="bawah" u={22} /></button>
      <Lipat buka={kini}><div className="a-empat">
        {b.isi.length > 0 && <button type="button" data-t="materi" data-tumbuh={b.isi.length === 1 ? '' : undefined} onClick={e => bukaMateri(b, e)}><Ik n="buku" u={26} /><span><b>Materi</b><small>{b.isi.length === 1 ? b.isi[0].judul : `${b.isi.length} materi, ${b.isi.filter(m => store.isMateriDone(m.id)).length} sudah selesai`}</small></span></button>}
        {b.soal.length > 0 && <button type="button" data-t="latihan" data-tumbuh="" onClick={() => navigate('latihan', { mapel, bab: b.bab })}><Ik n="target" u={26} /><span><b>Latihan</b><small>{b.dilatih >= b.soal.length ? `Semua ${b.soal.length} soal sudah dicoba` : `${b.dilatih} dari ${b.soal.length} soal dicoba`}</small></span></button>}
        {b.kartu && <button type="button" data-t="kartu" data-tumbuh="" onClick={() => navigate('kartu', { mapel, bab: b.bab })}><Ik n="kartu" u={26} /><span><b>Kartu ingat</b><small>{due ? `${due} kartu untuk hari ini` : 'Semua sudah kamu ingat'}</small></span></button>}
        {b.labs.map(m => <button type="button" key={m.id} data-t="lab" data-tumbuh="" onClick={() => navigate('lab', { materiId: m.id })}><Ik n="lab" u={26} /><span><b>{m.judul}</b><small>{ketLab(store, m)}</small></span></button>)}
        {adaBot.has(b.topik) && <button type="button" data-t="bot" data-tumbuh="" onClick={() => navigate('bot', { mapel, bab: b.bab })}><Ik n="bot" u={26} /><span><b>Tanya Bot</b><small>Bahas soal hitungan bab ini</small></span></button>}
      </div></Lipat></div>; })}{!babs.length && <Senyap judul={`Belum ada materi ${mapel}`} raut="biasa">Materi dan latihan dari gurumu muncul di sini.</Senyap>}</div>
    {lembar && <Lembar judul={judulBab(lembar.bab) || lembar.bab} ket="Yang sudah selesai ditandai centang." onTutup={() => setLembar(null)}>{({ tutup }) => lembar.isi.map(m => { const [i, w] = JENIS[m.tipe || 'pdf'] || JENIS.pdf, ok = store.isMateriDone(m.id), baru = m.createdAt && Date.now() - m.createdAt < 7 * 86400000; return <Baris key={m.id} kiri={<Ubin n={i} w={w} />} judul={m.judul} ket={ketMateri(m)} kanan={ok ? <Cap i="cek">Selesai</Cap> : baru ? <Cap w="amber">Baru</Cap> : undefined} onClick={() => { tutup(); navigate('materi', { materiId: m.id }, { dari: null }); }} />; })}</Lembar>}
  </div></div>;
}
