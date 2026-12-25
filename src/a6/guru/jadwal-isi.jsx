// Kapan satu bab dan tiap pertemuannya terlihat siswa: sekaligus, atau bertahap menurut Promes, jadwal mengajar, atau dibuka sendiri.
import { useState } from 'react';
import { Bunyi, getar } from '../pegas';
import { Lembar, useRangka } from '../rangka';
import { Baris, Saklar, Sekat, Tmb, Ubin, jamTulis, kapanTenggat, kapital, tulisBuka, tulisTgl } from '../dasar';
import { Ik } from '../ikon';
import { LembarTanggal } from './tanggal';
import { bukaIsi, jadwalPenuh, statusIsi } from '../../utils/isi-bab';
import { dariIso, isoTgl } from '../../utils/jadwal';
import { adaJadwal, tanggalMengajar, tanggalPromes } from '../../utils/jadwal-isi';
import { withTimeout } from '../../utils/helpers';

const GAGAL = { ikon: 'seru', w: 'karang' }, gagal = e => ({ ...GAGAL, sub: e?.message || 'Cek internetmu, lalu coba lagi' });
export const tulisWaktu = t => `${tulisTgl(t, { hari: true })}, pukul ${jamTulis(t)}`;
export const tahunIsi = store => /\d{4}\/\d{4}/.exec(store.getActivePeriode?.() || '')?.[0] || '';

// D = { t: bab muncul (0 = begitu disimpan), P: [waktu | 0 = ditahan] }
export function LembarJadwal({ b, store, K, mula = '', onTutup }) {
  const R = useRangka(), n = b.p.length, [kls, setKls] = useState(K.includes(mula) && K.length > 1 && statusIsi(store, b.id).k?.[mula] ? mula : ''), acuan = kls || K[0], kiniJ = store.getJadwal?.() || [], jadwal = kiniJ.length ? kiniJ : store.getJadwalTerakhirLain?.()?.slot || [], bel = store.getBel?.(), // semester baru sering belum punya jadwal, jadi jam semester lalu dipakai dulu
     tahun = tahunIsi(store);
  const promes = tanggalPromes(b, tahun, jadwal, bel, acuan), mingguan = (kls || K.length === 1) && adaJadwal(jadwal, acuan, b.mapel), kini = store.waktuServer?.() || Date.now();
  const awal = k => { const J = bukaIsi(store, b, k || undefined); if (J.t) return { cara: J.bertahap ? 1 : 0, t: J.t, P: J.P.map(x => x.kapan) }; if (promes.length) return { cara: 1, t: promes[0], P: promes }; const L = mingguan ? tanggalMengajar(jadwal, bel, acuan, b.mapel, isoTgl(kini), n) : []; return L.length ? { cara: 1, t: L[0], P: L } : { cara: 0, t: 0, P: b.p.map(() => 0) }; };
  const [D, setD] = useState(() => awal(kls)), [pilih, setPilih] = useState(null), [sibuk, setSibuk] = useState(false), khusus = Object.keys(statusIsi(store, b.id).k || {});
  const isi = L => { getar(7); setD(d => ({ ...d, cara: 1, t: L[0], P: L })); }, sendiri = () => { getar(7); setD(d => ({ ...d, cara: 1, P: b.p.map((_, i) => (i ? 0 : d.t || kini)) })); };
  const sama = L => L.length === n && L.every((x, i) => x === D.P[i]), mengajar = mingguan ? tanggalMengajar(jadwal, bel, acuan, b.mapel, isoTgl(Math.max(kini, D.t || 0)), n) : [], tulis = (v, tanpa) => (!v ? tanpa : v <= kini ? 'Sudah lewat, jadi langsung terbuka' : tulisWaktu(v));
  const simpan = async tutup => {
    const t = D.t || kini, p = D.cara ? Object.fromEntries(D.P.map((v, i) => ['p' + (i + 1), v])) : null; setSibuk(true);
    try {
      await withTimeout(store.aturIsi(b.id, kls ? { ['k/' + kls]: { t, ...p } } : { terbit: t, p, k: null })); Bunyi.naik(); getar([10, 30, 10]); tutup();
      const buka = D.cara ? D.P.filter(v => v > kini).sort((x, y) => x - y)[0] : 0; R.kabari(t <= kini ? `Bab ${b.no} terbit` : 'Jadwalnya tersimpan', { sub: t > kini ? `Bab ${b.no} muncul ${kapanTenggat(t)}` : buka ? `Pertemuan berikutnya ${tulisBuka(buka)}` : 'Semua pertemuan terbuka', ikon: t <= kini ? 'cek' : 'kalender' });
    } catch (e) { R.kabari('Belum tersimpan', gagal(e)); } finally { setSibuk(false); }
  };
  const baris = (i, judul, v, tanpa) => <Baris key={i} sela={58} className="a-baris-buka" kiri={<Ubin w={i < 0 ? 'langit' : v ? undefined : 'amber'} n={i < 0 ? 'buku' : undefined}>{i + 1}</Ubin>} judul={judul} ket={tulis(v, tanpa)} kanan={<Ik n={v || i < 0 ? 'kalender' : 'kunci'} u={20} />} onClick={() => setPilih(i)} />;
  const v = pilih === null ? 0 : pilih < 0 ? D.t : D.P[pilih], ini = v || (pilih > 0 && D.P[pilih - 1]) || D.t || kini;
  return <><Lembar penuh judul="Kapan muncul ke siswa" ket={`Bab ${b.no}, ${b.judul}`} onTutup={onTutup}>{({ tutup }) => <>
    {K.length > 1 && <div className="a-saring a-saring-kelas" role="group" aria-label="Untuk kelas">{['', ...K].map(k => <button type="button" key={k || 'semua'} aria-pressed={k === kls} onClick={() => { getar(6); setKls(k); setD(awal(k)); }}>{k || 'Semua kelas'}</button>)}</div>}
    <div className="a-dalam-sekat"><Sekat nama="Cara membuka" isi={['Sekaligus', 'Bertahap']} nilai={D.cara} ubah={i => setD(d => (i && !d.P.some(Boolean) ? { ...d, cara: 1, P: b.p.map((_, k) => (k ? 0 : d.t || kini)) } : { ...d, cara: i }))} /></div>
    {D.cara === 0 ? <><p className="a-kecil-abu a-dalam-baris">Semua pertemuan terbuka bersamaan.</p>{baris(-1, 'Bab muncul', D.t, 'Begitu disimpan')}</>
      : <><div className="a-pilih-chip a-chip-kecil" role="group" aria-label="Isi tanggalnya otomatis">{promes.length === n && <button type="button" aria-pressed={sama(promes)} onClick={() => isi(promes)}>Sesuai Promes</button>}{mengajar.length === n && <button type="button" aria-pressed={sama(mengajar) && !sama(promes)} onClick={() => isi(mengajar)}>Jadwal kelas {acuan}</button>}<button type="button" aria-pressed={D.P.every((x, i) => !i || !x)} onClick={sendiri}>Kubuka sendiri</button></div>
        {baris(-1, 'Bab muncul, cek awal terbuka', D.t, 'Begitu disimpan')}{b.p.map((judul, i) => baris(i, judul, D.P[i], 'Ditahan sampai kamu buka'))}
        <p className="a-kecil-abu a-dalam-baris">Cek akhir terbuka bersama pertemuan terakhir. Sebelum waktunya, siswa melihat judul pertemuan dan tanggalnya saja.</p></>}
    {!kls && khusus.length > 0 && K.length > 1 && <p className="a-kecil-abu a-dalam-baris">Jadwal khusus {khusus.join(', ')} ikut diganti.</p>}
    <div className="a-isi-kaki a-kaki-lengket"><Tmb gaya="utama lebar" disabled={sibuk} onClick={() => simpan(tutup)}>{sibuk ? 'Menyimpan' : (D.t || kini) <= kini && !bukaIsi(store, b, kls || undefined).boleh ? 'Terbitkan sekarang' : 'Simpan jadwalnya'}</Tmb></div></>}</Lembar>
    {pilih !== null && <LembarTanggal key={pilih} judul={pilih < 0 ? 'Bab muncul' : `Pertemuan ${pilih + 1}`} ket={pilih < 0 ? 'Mulai saat ini siswa melihat babnya.' : b.p[pilih]} nilai={isoTgl(ini)} jam={jamTulis(ini).replace('.', ':')} cepat={[['Hari ini', isoTgl(kini)], ['Besok', isoTgl(kini + 86400000)]]} hapus={pilih < 0 ? 'Begitu disimpan' : 'Tahan dulu, kubuka sendiri'} onHapus={() => ganti(pilih, 0)} onPilih={(iso, jam) => { const d = dariIso(iso), [j, m] = jam.split(':').map(Number); d.setHours(j, m, 0, 0); ganti(pilih, d.getTime()); }} onTutup={() => setPilih(null)} />}</>;
  // Tanggal bab mengikuti Pertemuan 1 selama keduanya memang sama
  function ganti(i, w) { setD(d => (i < 0 ? { ...d, t: w } : { ...d, t: i === 0 && d.P[0] === d.t && w ? w : d.t, P: d.P.map((x, k) => (k === i ? w : x)) })); }
}

// Satu pertemuan, dari layar bekalnya: dibuka atau ditahan saat itu juga
export function KunciPertemuan({ b, p, store, K, onAtur }) {
  const R = useRangka(), [sibuk, setSibuk] = useState(''), s = statusIsi(store, b.id), kini = store.waktuServer?.() || Date.now(), L = K.map(k => ({ k, J: bukaIsi(store, b, k) }));
  if (!L.length) return null;
  if (L.every(x => !x.J.t)) return <Baris sela={58} kiri={<Ubin n="kunci" w="amber" />} judul="Belum terlihat siswa" ket="Bab ini masih draf. Terbitkan atau beri tanggalnya" onClick={onAtur} />;
  const alih = async (k, J, nyala) => { const v = nyala ? kini : 0, satu = K.length === 1 && !s.k; setSibuk(k); getar(8);
    // Bab yang belum muncul ikut dimunculkan; pertemuan lain tetap pada jadwalnya
    const penuh = { ...jadwalPenuh(store, b, k), ['p' + p]: v }; if (nyala && !J.boleh) penuh.t = kini;
    try { await withTimeout(store.aturIsi(b.id, satu ? { terbit: penuh.t, p: Object.fromEntries(b.p.map((_, i) => ['p' + (i + 1), penuh['p' + (i + 1)]])) } : { ['k/' + k]: penuh })); R.kabari(nyala ? `Pertemuan ${p} terbuka` : `Pertemuan ${p} ditahan`, { sub: nyala ? `Kelas ${k} sudah bisa membukanya` : 'Kemajuan siswa tetap tersimpan', ikon: nyala ? 'buka' : 'kunci', w: nyala ? undefined : 'amber' }); }
    catch (e) { R.kabari('Belum tersimpan', gagal(e)); } finally { setSibuk(''); } };
  return L.map(({ k, J }) => { const x = J.P[p - 1]; return <div key={k} className="a-atur-baris"><Ubin n={x.boleh ? 'buka' : 'kunci'} w={x.boleh ? undefined : 'amber'} /><span><b>{K.length > 1 ? `Terbuka untuk ${k}` : 'Terbuka untuk siswa'}</b><small>{x.boleh ? `Sejak ${kapanTenggat(x.kapan)}` : !J.t ? 'Bab ini masih draf' : x.kapan ? kapital(tulisBuka(x.kapan)) : 'Ditahan sampai kamu buka'}</small></span><Saklar nyala={x.boleh} disabled={sibuk === k || !J.t} label={`Pertemuan ${p} terbuka untuk kelas ${k}`} ubah={v => alih(k, J, v)} /></div>; });
}
