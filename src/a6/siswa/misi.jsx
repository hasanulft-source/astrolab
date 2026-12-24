// Misi belajar dari rumah. Cara mencatat kehadiran dan pesannya ke guru sama dengan versi lama.
import { useEffect, useRef, useState } from 'react';
import { Bunyi, getar } from '../pegas';
import { useRangka } from '../rangka';
import { Bagian, Baris, Cap, CincinIsi, Gulir, KepalaPulang, Maskot, Senyap, Tmb, TombolTahan, Tulisan, Ubin } from '../dasar';
import { labelMisi } from '../../utils/misi';
import { withTimeout } from '../../utils/helpers';

export function Misi({ user, store, navigate }) {
  const R = useRangka(), m = store.getMission(user.jenjang), [sibuk, setSibuk] = useState(false), L = [...(m?.misi || [])].sort((a, b) => (a.urutan || 0) - (b.urutan || 0)), wajib = L.filter(x => x.wajib), nW = wajib.filter(x => store.isMisiSelesai(x, user.id)).length, hadir = m ? store.hasAttended(user.jenjang, m.sessionId, user.id) : false, semua = hadir && nW === wajib.length, dulu = useRef(semua);
  useEffect(() => { if (semua && !dulu.current) { R.serpih(R.W / 2, R.H * .4, 44); Bunyi.naik(); } dulu.current = semua; }, [semua]);
  if (!m?.active) return <Gulir><KepalaPulang judul="Misi" /><Senyap judul="Tidak ada misi hari ini" raut="biasa"><p>Misi muncul saat belajar dari rumah.</p><Tmb gaya="lembut" onClick={() => R.kembali()}>Kembali</Tmb></Senyap></Gulir>;
  const catat = async () => {
    if (sibuk || hadir) return; setSibuk(true); const lengkap = wajib.length > 0 && nW === wajib.length, kelas = user.kelas || `Kelas ${user.jenjang}`;
    try {
      const r = await store.markAttendance(user.jenjang, m.sessionId, { nama: user.nama, kelas, selesaiWajib: nW, totalWajib: wajib.length, lengkap }); getar([10, 30, 10]); Bunyi.benar(); R.kabari('Kehadiranmu tercatat', { sub: 'Sudah dikirim ke gurumu', ikon: 'centang' });
      if (!r.already) { const t = new Date(), tgl = t.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), jam = t.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }); await withTimeout(store.sendMessage(user.id, store.fbGuru?.id || 'fata', `📍 Konfirmasi kehadiran Mission Mode — ${user.nama} (${kelas}), ${tgl} ${jam}. Misi wajib selesai ${nW}/${wajib.length}.`, { type: 'mission-attendance', meta: { nama: user.nama, kelas, tgl, jam } })).catch(() => R.kabari('Hadirmu tercatat', { sub: 'Pesan ke guru belum terkirim', ikon: 'seru', w: 'amber' })); }
    } catch (e) { R.kabari('Belum tercatat', { sub: e?.message || 'Cek internetmu, lalu coba lagi', ikon: 'seru', w: 'karang' }); } finally { setSibuk(false); }
  };
  const buka = x => { if (x.tipe === 'tugas') return navigate('tugas-detail', { tugasId: x.refId }); const mt = store.getMateriList().find(y => y.id === x.refId); if (mt) navigate(mt.tipe === 'lab' ? 'lab' : 'materi', { materiId: mt.id }); };
  return <Gulir><KepalaPulang judul="Misi hari ini" />
    <div className="a-misi-atas"><Maskot jenis={semua ? 'box_o_lompat' : 'box_o'} raut={semua ? 'senang' : 'biasa'} l={120} /><div><h1>{semua ? 'Semua misi beres' : m.judul || 'Misi hari ini'}</h1><p>{nW} dari {wajib.length} misi wajib selesai</p></div></div>
    {hadir ? <div className="a-kotak-info" data-w="petrol"><Ubin n="centang" u={38} /><p><b>Kehadiranmu tercatat.</b> Sudah dikirim ke gurumu.</p></div> : <div className="a-isi-kaki"><TombolTahan disabled={sibuk} onTahan={catat}>{sibuk ? 'Mengirim' : 'Tahan untuk hadir'}</TombolTahan>{nW < wajib.length && <p className="a-kecil-abu a-tengah">Boleh hadir dulu, misinya diselesaikan sesudahnya.</p>}</div>}
    <Bagian judul="Daftar misi" />{L.map((x, i) => { const ok = store.isMisiSelesai(x, user.id); return <Baris key={x.key} tumbuh sela={62} kiri={ok ? <CincinIsi u={48} isi={1} dalam="✓" /> : <Ubin u={48}>{i + 1}</Ubin>} judul={labelMisi(x, store)} ket={x.tipe === 'tugas' ? 'Tugas' : 'Materi'} kanan={ok ? <Cap i="cek">Selesai</Cap> : <Cap w={x.wajib ? 'amber' : undefined}>{x.wajib ? 'Wajib' : 'Pilihan'}</Cap>} onClick={() => buka(x)} />; })}
    {m.instruksi && <><Bagian judul="Petunjuk" /><div className="a-teks-isi"><Tulisan>{m.instruksi}</Tulisan></div></>}
  </Gulir>;
}
