// Peringkat dari sisi guru: podium, seluruh kelas, dan titik awal panah naik turun.
import { useState } from 'react';
import { ribu } from '../pegas';
import { useLayar, useRangka } from '../rangka';
import { Bagian, Gulir, KepalaPulang, Sekat, Senyap, Tmb, tulisTgl } from '../dasar';
import { withTimeout } from '../../utils/helpers';
import { BarisPeringkat, Podium, Sorotan } from '../siswa/peringkat';
import { JENJANG, depan, rataan } from './bersama';

export function PapanGuru({ store, navigate }) {
  const { dorong } = useLayar(), R = useRangka(), [i, setI] = useState(0), j = JENJANG[i], lb = store.getLeaderboard(j), snap = store.getRankSnapshot(j) || {}, ada = Object.keys(snap).some(k => k !== '_savedAt'), S = store.getSeason?.(), [sibuk, setSibuk] = useState(false), buka = s => navigate('satu-siswa', { id: s.id }), aktif = lb.filter(s => s.poin > 0);
  const simpan = async () => { setSibuk(true); try { await withTimeout(store.saveRankSnapshot(j)); R.kabari('Posisi hari ini tersimpan', { sub: 'Panah naik turun dihitung mulai sekarang', ikon: 'ranking', w: 'amber' }); } catch (e) { R.kabari('Belum tersimpan', { sub: e?.message, ikon: 'seru', w: 'karang' }); } finally { setSibuk(false); } };
  return <Gulir isi="a-luas">{dorong ? <KepalaPulang judul="Peringkat" /> : <header className="a-kepala"><div><h1>Peringkat</h1></div></header>}<div className="a-dalam-sekat a-sekat-sempit" style={{ paddingTop: 4, paddingBottom: 12 }}><Sekat nama="Kelas" isi={JENJANG.map(x => `Kelas ${x}`)} nilai={i} ubah={setI} /></div>
    {!aktif.length ? <Senyap judul="Papan ini masih kosong" raut="biasa">Peringkat muncul sesudah ada tugas yang dikumpulkan.</Senyap> : <div className="a-dua-kolom"><section>{lb.length >= 3 && <Podium key={j} tiga={lb.slice(0, 3)} onOrang={buka} />}<p className="a-jarak">{S?.nomor > 1 ? `Season ${S.nomor}. ` : ''}Rata-rata kelas {ribu(rataan(lb.map(s => s.poin || 0)) || 0)} poin. {depan(lb[0])} unggul {ribu((lb[0].poin || 0) - (lb[1]?.poin || 0))} poin.</p><Sorotan lb={lb} subs={store.getSubs()} /></section>
      <section><Bagian judul={`${lb.length} siswa`} />{lb.map(s => <BarisPeringkat key={s.id} s={s} foto={store.getPhoto(s.uid || s.id)} geser={ada ? store.getRankMovement(j, s.id) : null} onClick={() => buka(s)} />)}<div className="a-isi-kaki"><Tmb gaya="lembut lebar" disabled={sibuk} onClick={simpan}>Hitung panah mulai hari ini</Tmb><p className="a-kecil-abu a-tengah">{ada && snap._savedAt ? `Panah sekarang dihitung sejak ${tulisTgl(snap._savedAt)}.` : 'Panah naik turun belum muncul karena belum ada titik awalnya.'}</p></div></section></div>}</Gulir>;
}
