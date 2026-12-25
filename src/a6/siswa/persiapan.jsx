// Persiapan SAS: bagian kisi-kisi, ringkasannya, latihan kembar, dan simulasi.
import { useState } from 'react';
import { Lembar } from '../rangka';
import { Bagian, Baris, Cap, CincinIsi, Gulir, KepalaPulang, Senyap, Tmb, Ubin, bedaHari, rapat, tulisTgl } from '../dasar';
import { Ik } from '../ikon';
import { paketUntuk, progresPaket, progresSub, usePaket } from '../../utils/persiapan';

const persen = s => (s?.total ? Math.round(s.terbaik / s.total * 100) : null);
export function Persiapan({ user, store, navigate, paketId, mapel }) {
  usePaket(store);
  const P = paketUntuk(store, user.jenjang), p = P.find(x => x.id === paketId) || P.find(x => x.mapel === mapel) || P[0], [sub, setSub] = useState(null);
  if (!p) return <Gulir><KepalaPulang judul="Persiapan ujian" /><Senyap judul="Belum ada ujian yang dijadwalkan" raut="biasa">Begitu gurumu mengisi tanggal SAS, persiapannya muncul di sini.</Senyap></Gulir>;
  const g = progresPaket(store, p), sim = persen(g.sim), nSim = p.simulasi.length || p.jumlahSAS || 0, n = bedaHari(p.tgl + 'T07:00'), lemah = p.sub.filter(x => { const s = persen(progresSub(store, p, x).skor); return s !== null && s < 70; });
  const saran = !p.sub.length ? (sim !== null ? (sim >= 70 ? 'Sudah di atas batas tuntas. Pertahankan.' : 'Ulangi simulasinya sampai di atas 70.') : 'Coba simulasinya sekali untuk tahu posisimu.') : lemah.length ? `Kejar dulu ${lemah.slice(0, 2).map(x => x.nama).join(' dan ')}.` : g.tuntas === p.sub.length ? 'Semua bagian tuntas. Tutup dengan simulasi.' : 'Kerjakan bagian yang belum dicoba, lalu simulasi.';
  return <Gulir><KepalaPulang judul="Persiapan ujian" />
    <div className="a-judul-besar a-rapat"><h1>SAS {p.mapel}</h1><p>{tulisTgl(p.tgl, { hari: true })}{n > 1 ? `, ${n} hari lagi` : n === 1 ? ', besok' : n === 0 ? ', hari ini' : ''}</p></div>
    <div className="a-nilai-detail"><CincinIsi u={104} tebal={9} isi={p.sub.length ? g.tuntas / p.sub.length : (sim || 0) / 100} w="var(--karang)" dalam={<b>{p.sub.length ? `${g.tuntas}/${p.sub.length}` : sim ?? '–'}</b>} /><div><h3>{p.sub.length ? 'bagian tuntas' : sim === null ? 'Belum pernah simulasi' : 'simulasi terbaikmu'}</h3><p>{saran}</p></div></div>
    <div className="a-simulasi"><div><b>Simulasi lengkap</b><p>{p.simulasi.length ? `${nSim} soal dari gurumu, diacak` : `${nSim} soal acak sesuai kisi-kisi`}{g.sim ? `. Terakhir ${g.sim.benar} dari ${g.sim.total}` : ''}</p></div><Tmb gaya="utama kecil" disabled={!nSim} onClick={() => navigate('latihan', { paketId: p.id, simulasi: true })}>{g.sim ? 'Ulangi' : 'Mulai'}</Tmb></div>
    {p.sub.length > 0 && <><Bagian judul="Tiap bagian" />{p.sub.map((x, i) => { const s = persen(progresSub(store, p, x).skor); return <Baris key={x.id} sela={62} kiri={s === null ? <Ubin u={48}>{i + 1}</Ubin> : <CincinIsi u={48} isi={s / 100} w={s < 70 ? 'var(--amber)' : undefined} dalam={s} />} judul={x.nama} ket={`${x.jumlahSAS} soal di SAS, ${x.soal.length} soal latihan`} onClick={() => setSub(x)} />; })}</>}
    <p className="a-catatan-daftar">Soal di sini dibuat mirip supaya kamu punya gambaran, bukan soal yang sama.</p>
    {sub && <LembarSub p={p} s={sub} store={store} navigate={navigate} onTutup={() => setSub(null)} />}
  </Gulir>;
}
function LembarSub({ p, s, store, navigate, onTutup }) {
  const r = s.ringkasan || {}, g = progresSub(store, p, s), k = [['wajib', 'Wajib ingat', 'bintang', 'petrol'], ['jebakan', 'Hati-hati', 'seru', 'karang'], ['trik', 'Cara cepat', 'lampu', 'amber']];
  return <Lembar penuh judul={s.nama} ket={r.pola || `${s.jumlahSAS} soal di SAS`} onTutup={onTutup}>{({ tutup }) => <>
    <div className="a-ringkasan">{(r.rumus || []).map(x => <span key={x} className="a-rumus">{rapat(x)}</span>)}{r.langkah && <ol>{r.langkah.map((x, i) => <li key={x}><i>{i + 1}</i><span>{rapat(x)}</span></li>)}</ol>}{r.poin && <ul>{r.poin.map(x => <li key={x}><Ik n="cek" u={17} /><span>{rapat(x)}</span></li>)}</ul>}</div>
    {k.map(([a, j, i, w]) => r[a] && <div key={a} className="a-kotak-info" data-w={w}><Ik n={i} u={20} /><p><b>{j}.</b> {rapat(r[a])}</p></div>)}
    <div className="a-isi-kaki">{g.skor && <Cap w={persen(g.skor) < 70 ? 'amber' : undefined}>Terakhir {g.skor.benar} dari {g.skor.total}, terbaik {g.skor.terbaik}</Cap>}<Tmb gaya="utama lebar" onClick={() => { tutup(); navigate('latihan', { paketId: p.id, subId: s.id }, { dari: null }); }}>{g.dilatih ? 'Lanjut latihan' : `Latihan ${Math.min(10, g.total)} soal`}</Tmb>{g.dilatih > 0 && <Tmb gaya="polos lebar" onClick={() => store.resetLatihanProgress(p.id, s.id)}>Ulang dari awal, {g.dilatih} dari {g.total} sudah dicoba</Tmb>}</div>
  </>}</Lembar>;
}
