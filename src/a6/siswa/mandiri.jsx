// Mandiri: lab, Tanya Bot, persiapan ujian, dan daftar bab. Isi tiap bab ada di halamannya sendiri (bab/halaman.jsx).
import { useEffect, useRef, useState } from 'react';
import { getar, jepit, muncul, tenang } from '../pegas';
import { Cap, CincinIsi, Kepala, Lipat, Maskot, Sekat, Senyap, aset, bedaHari, tulisTgl, useKini } from '../dasar';
import { Ik } from '../ikon';
import { LAB_GAMBAR, ikonBab } from '../isi/gambar';
import { bahanMapel, ketMaju } from '../bab/bahan';
import { cariLab } from '../../utils/lab-store';
import { nomorBab } from '../../utils/bab';
import { semesterKini } from '../../utils/isi-bab';
import { paketUntuk, progresPaket, usePaket } from '../../utils/persiapan';
import { mapelJenjang } from '../../utils/kelas';

export const JENIS = { pdf: ['buku', 'petrol', 'Bacaan'], youtube: ['tonton', 'karang', 'Video'], web: ['tautan', 'langit', 'Tautan web'], lab: ['lab', 'amber', 'Lab 3D'] };
export const ketMateri = m => (m.tipe === 'youtube' ? 'Video' : m.tipe === 'web' ? 'Halaman interaktif' : m.tipe === 'lab' ? cariLab(m.labId)?.topik || 'Lab 3D' : m.pageCount ? `${m.pageCount} halaman` : 'Bacaan');
const ketLab = (store, m) => { const l = cariLab(m.labId), r = store.getLabSaya(m.labId); return store.isMateriDone(m.id) || r?.tuntas ? 'Selesai' : r?.data ? `${r.data} dari ${l?.data || r.data} data terisi` : l?.topik || 'Lab 3D'; };

// Satu bab di daftar: cincin kemajuan, judul, lalu masuk ke halamannya
function BarisBab({ x, user, mapel, onClick }) {
  // Bab yang sudah diberi tanggal tetapi belum waktunya: namanya terlihat, isinya belum
  if (x.nanti && !x.berkas.length && !x.soal.length) return <div className="a-bab a-bab-nanti"><div><span className="a-ubin" data-w="langit" style={{ width: 56, height: 56, borderRadius: '50%' }}><Ik n="kunci" u={24} /></span><span><b>{x.judul || `Bab ${x.no}`}</b><small>{ketMaju(x)}</small></span></div></div>;
  return <div className="a-bab"><button type="button" data-tumbuh="" onClick={onClick}><CincinIsi u={56} tebal={5} isi={x.maju} w={mapel === 'Informatika' ? 'var(--langit)' : undefined} dalam={x.maju >= .999 ? <Ik n="cek" u={24} /> : x.no ? <b className="a-nomor-bab">{x.no}</b> : <Ik n={ikonBab(mapel, user.jenjang, x.bab)} u={22} />} /><span><b>{x.judul || `Bab ${x.no}`}</b><small>{ketMaju(x)}</small></span><Ik n="kanan" u={22} /></button></div>;
}
export function Mandiri({ user, store, navigate }) {
  usePaket(store); useKini(30000);
  const mapels = mapelJenjang(user.jenjang), [mi, setMi] = useState([0, 0]), mapel = mapels[Math.min(mi[0], mapels.length - 1)], [lama, setLama] = useState(false), deret = useRef(null), daftar = useRef(null), { kini, lalu } = bahanMapel(store, user, mapel), paket = paketUntuk(store, user.jenjang, mapel);
  // Lab yang dipasang guru, ditambah lab bawaan dari bab yang sedang dibuka
  const pasang = store.getMateriList().filter(m => m.jenjang === user.jenjang && m.tipe === 'lab' && cariLab(m.labId)), labs = [...pasang, ...mapels.flatMap(m => (m === mapel ? kini : bahanMapel(store, user, m).kini)).flatMap(x => x.labs).filter(y => y.bawaan && !pasang.some(m => m.labId === y.labId))].sort((a, b) => (b.sesi || 0) - (a.sesi || 0) || nomorBab(a.bab) - nomorBab(b.bab));
  useEffect(() => { const d = deret.current; if (!d) return; const geser = () => { if (tenang()) return; const w = d.clientWidth; d.querySelectorAll('.a-poster').forEach(p => { const x = (p.offsetLeft - d.scrollLeft + p.offsetWidth / 2 - w / 2) / w; p.querySelector('img').style.transform = `translate3d(${jepit(-x * 34, -30, 30).toFixed(1)}px,0,0)`; }); }; d.addEventListener('scroll', geser, { passive: true }); const id = requestAnimationFrame(geser); return () => { cancelAnimationFrame(id); d.removeEventListener('scroll', geser); }; }, [labs.length]);
  useEffect(() => { if (!mi[1]) return; muncul([...daftar.current.children].slice(0, 8), { dari: { x: mi[1] * 40, o: 0 } }); }, [mi]);
  const buka = x => navigate('bab', x.id ? { mapel, id: x.id } : { mapel, bab: x.bab }), sebelum = semesterKini(store) === 'Genap' ? 'Ganjil' : 'Genap kelas sebelumnya';
  return <div className="a-gulir"><div className="a-kolom">
    <Kepala judul="Mandiri" sub="Belajar sendiri, tidak mengubah nilai rapor" />
    {labs.length > 0 && <div className="a-deret" ref={deret} aria-label="Lab 3D">{labs.map(m => <button type="button" key={m.id} className="a-poster" data-tumbuh="" onClick={() => navigate('lab', m.bawaan ? { labId: m.labId } : { materiId: m.id })}><img src={aset(LAB_GAMBAR[m.labId] || 'lab-troli')} alt="" draggable="false" />{(store.isMateriDone(m.id) || store.getLabSaya(m.labId)?.tuntas) && <span className="a-cap a-cap-poster" data-w="amber"><Ik n="cek" u={15} />Selesai</span>}<span className="a-kata"><b>{m.judul}</b><small>{ketLab(store, m)}</small></span></button>)}</div>}
    <button type="button" className="a-tanya-bot" data-tumbuh="" onClick={() => navigate('bot', {})}><Maskot jenis="bot" raut="biasa" l={104} /><span><b>Tanya Bot</b><small>Bot menuntunmu selangkah demi selangkah. Jawabannya tetap kamu yang menemukan.</small></span></button>
    {mapels.length > 1 && <div className="a-dalam-sekat" style={{ paddingTop: 26 }}><Sekat nama="Mata pelajaran" isi={mapels} nilai={mi[0]} ubah={(i, a) => { setMi([i, a]); setLama(false); }} /></div>}
    {paket.map(p => { const g = progresPaket(store, p), n = bedaHari(p.tgl + 'T07:00'), ada = p.sub.length || p.simulasi.length; return <button type="button" key={p.id} className="a-fokus a-siap-ujian" data-w="karang" data-tumbuh="" disabled={!ada} onClick={() => navigate('persiapan', { paketId: p.id, mapel: p.mapel })}><Cap w="karang" i="kalender">{n > 1 ? `${n} hari lagi` : n === 1 ? 'Besok' : n === 0 ? 'Hari ini' : 'Sudah lewat'}</Cap><h3>Persiapan SAS {p.mapel}</h3><p>{!ada ? 'Soalnya sedang disiapkan gurumu.' : p.sub.length ? `${g.tuntas} dari ${p.sub.length} bagian tuntas` : `Simulasi ${p.simulasi.length} soal${g.sim ? `, terbaik ${g.sim.terbaik} dari ${g.sim.total}` : ''}`}, {tulisTgl(p.tgl, { hari: true })}</p><span className="a-cincin-ujian"><CincinIsi u={74} tebal={7} isi={g.pct / 100} w="var(--karang)" dalam={<b>{g.pct}%</b>} /></span></button>; })}
    <div className="a-semua-bab" ref={daftar}>{kini.map(x => <BarisBab key={x.id || x.bab} {...{ x, user, mapel }} onClick={() => buka(x)} />)}{!kini.length && <Senyap judul={`Belum ada materi ${mapel}`} raut="biasa">Materi dan latihan dari gurumu muncul di sini.</Senyap>}
      {lalu.length > 0 && <div className="a-bab a-bab-lalu"><button type="button" aria-expanded={lama} onClick={() => { setLama(!lama); getar(6); }}><span className="a-ubin" data-w="langit" style={{ width: 56, height: 56, borderRadius: '50%' }}><Ik n="arsip" u={24} /></span><span><b>Bab semester lalu</b><small>{lalu.length} bab dari semester {sebelum}, tetap bisa dibuka</small></span><Ik n="bawah" u={22} /></button><Lipat buka={lama}>{lalu.map(x => <BarisBab key={x.id || x.bab} {...{ x, user, mapel }} onClick={() => buka(x)} />)}</Lipat></div>}</div>
  </div></div>;
}
