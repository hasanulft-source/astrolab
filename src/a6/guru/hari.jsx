// Hari ini, layar pertama guru: cincin jam mengajar, sesi berikutnya, siswa yang perlu dilihat, dan yang menunggu keputusan.
import { useEffect, useMemo, useRef, useState } from 'react';
import { B, Nilai, muncul, tenang } from '../pegas';
import { Langit, useSalam, useTarikSegar } from '../langit';
import { Lembar, useLebar, useRangka } from '../rangka';
import { Bagian, Baris, Cap, CincinIsi, HARI, HR, Muka, Tmb, Ubin, awalHari, bedaHari, jamTulis, salamJam, tulisTgl, useKini } from '../dasar';
import { Ik, Logo } from '../ikon';
import { LembarSetelan } from '../setelan-lembar';
import { LembarSusulanMasuk } from '../bersama/pesan';
import { belSah, hariMengajar, isoTgl, tulisMenit, tulisSlot, waktuSlot } from '../../utils/jadwal';
import { deadlineEnd } from '../../utils/tugas';
import { disembunyikan } from '../../utils/kelas';
import { JENJANG, KKTP, LembarSapa, alasan, babKini, depan, kata, kataKecil, mapelJenjang, nomorKombo, penerima, perluDinilai, tKe, usePerhatian } from './bersama';

import { panggilanAnak, tulisRentang } from '../../utils/ortu-store';
const W = [['amber', '#f5a524'], ['langit', '#a9d3ff'], ['petrol', '#8fdbe0'], ['karang', '#ffb7a4']], warna = s => W[nomorKombo(s) % W.length];

// ─── Cincin jam mengajar ───
function CincinJam({ H, bel, kini, pilih, ganti, langit, isi, lebar, children }) {
  const jam = belSah(bel), S = useMemo(() => H.slot.map(s => { const w = waktuSlot(bel, s); return { id: s.id, a: jam ? w[0] / 60 : s.mulai - .5, b: jam ? w[1] / 60 : s.selesai + .5, w: warna(s)[1] }; }), [H, bel]);
  const tengah = S.map(x => (x.a + x.b) / 2), i0 = Math.max(0, H.slot.findIndex(s => s.id === pilih)), d = new Date(kini), n = d.getHours() + d.getMinutes() / 60;
  const atur = {
    langkah: lebar ? (jam ? 9 : 7) : jam ? 17 : 13, gigi: jam ? 6 : 4, R: lebar ? w => Math.max(980, w * .98) : undefined, dari: tengah[0] ?? 1, sampai: tengah[tengah.length - 1] ?? 1, mulai: tengah[i0] ?? 1, yBulan: lebar ? 60 : 126, surya: true, jamDari: jam ? undefined : x => 7.2 + x * .7,
    dariTampil: jam ? Math.floor(S[0]?.a ?? 7) - 3 : 1, sampaiTampil: jam ? Math.ceil(S[S.length - 1]?.b ?? 15) + 3 : 12, busur: S.map((x, i) => ({ ...x, id: tengah[i] })), kini: jam && H.n === 0 ? n : undefined,
    tujuan: x => tengah.reduce((a, c) => (Math.abs(c - x) < Math.abs(a - x) ? c : a), tengah[0] ?? 1), label: i => (jam ? { bawah: tulisMenit(i * 60) } : { atas: 'jam ke', bawah: String(i) }),
    pegang: () => B(isi.current).ke({ o: .35 }, 'cepat'), pilih: (c, a) => ganti(H.slot[tengah.indexOf(c)].id, a), putar: (x, v) => { if (Math.abs(v) < .4 && !langit.current?.el.classList.contains('a-diputar')) B(isi.current).ke({ o: 1 }, 'cepat'); }
  };
  return <Langit ref={langit} atur={atur} siang label="Cincin jam mengajar. Geser untuk pindah kelas.">{children}</Langit>;
}

function KartuSesi({ s, H, bel, kini, store, navigate }) {
  const w = waktuSlot(bel, s), tgl = isoTgl(H.d), rec = store.getAbsensi(s.kelasKey, tgl), siswa = store.getAllSiswa(s.jenjang), bab = babKini(store, s.jenjang, s.mapel), d = new Date(kini), m = d.getHours() * 60 + d.getMinutes();
  const lewat = H.n === 0 && w && m > w[1], jalan = H.n === 0 && w && m >= w[0] && m <= w[1], sisa = w ? w[0] - m : null, tidak = rec ? Object.keys(rec.st || {}).length : 0;
  const cap = rec ? ['petrol', 'cek', tidak ? `${siswa.length - tidak} hadir, ${tidak} tidak` : 'Hadir semua'] : jalan ? ['karang', 'jam', 'Sedang berlangsung'] : lewat ? ['amber', 'jam', 'Belum diabsen'] : H.n === 0 && sisa !== null && sisa < 180 ? ['karang', 'jam', sisa < 60 ? `${sisa} menit lagi` : `${Math.floor(sisa / 60)} jam lagi`] : [warna(s)[0], 'jam', H.n === 0 ? 'Belum diabsen' : H.n === 1 ? 'Besok' : HARI[H.d.getDay()]];
  return <button type="button" className="a-sesi-kartu" data-tumbuh="" onClick={() => navigate('sesi', { slot: s.id, kelas: s.kelasKey, tanggal: tgl })}><Cap w={cap[0]} i={cap[1]}>{cap[2]}</Cap><h3>{s.rombel}, {s.mapel}</h3><p>{bab?.judul || `${siswa.length} siswa`}</p><span className={`a-tmb a-kecil ${rec || H.n > 0 ? 'a-lembut' : 'a-utama'}`}>{rec ? 'Buka kelas' : H.n > 0 ? 'Lihat kelas' : 'Mulai sesi'}</span><span className="a-kanan-atas a-tumpuk-muka">{siswa.slice(0, 3).map(x => <Muka key={x.id} nama={x.nama} foto={store.getPhoto(x.uid || x.id)} u={38} />)}</span></button>;
}

// Yang menunggu keputusan guru, dari semua jenjang
export function hitungMenunggu(store, kini) {
  const L = [], semua = store.getSubs(), tugas = store.getTugasSemua().filter(t => !disembunyikan(t.jenjang, t.mapel));
  (store.getUjianList?.() || []).filter(u => u.status === 'aktif').forEach(u => L.push({ k: 'uj' + u.id, i: 'sidik', w: 'karang', j: `${u.judul} sedang berlangsung`, s: `${u.mapel} kelas ${u.jenjang}${u.berakhirAt ? `, sampai ${jamTulis(u.berakhirAt)}` : ''}`, ke: ['ujian-guru', { id: u.id }] }));
  tugas.map(t => { const S = semua.filter(x => x.tugasId === t.id && perluDinilai(x)); return { t, n: S.length, t0: Math.min(...S.map(x => tKe(x.submittedAt))) }; }).filter(x => x.n).sort((a, b) => a.t0 - b.t0).slice(0, 4).forEach(({ t, n, t0 }) => { const h = -bedaHari(t0, kini); L.push({ k: 'es' + t.id, n, w: 'amber', j: `Esai ${t.judul}`, s: h > 0 ? `Paling lama menunggu ${h === 1 ? 'sejak kemarin' : `${kataKecil(h)} hari`}` : 'Masuk hari ini', ke: ['nilai-esai', { tugasId: t.id }] }); });
  const akses = store.getAksesPending?.() || []; if (akses.length) L.push({ k: 'akses', n: akses.length, w: 'langit', j: 'Minta susulan', s: `${akses.slice(0, 2).map(r => String(r.siswaName).split(' ')[0]).join(' dan ')}${akses.length > 2 ? ` dan ${akses.length - 2} lainnya` : ''}`, akses: true });
  const surat = (store.suratOrtu?.() || []).filter(x => !x.dibaca), namaSurat = x => String(store.getAllSiswa().find(s => s.id === x.siswaId)?.namaDisplay || 'Siswa'); if (surat.length) L.push({ k: 'surat', n: surat.length, w: 'langit', j: surat.length === 1 ? `Surat izin ${namaSurat(surat[0])}` : 'Surat izin', s: surat.length === 1 ? tulisRentang(surat[0].dari, surat[0].sampai) : `${surat.slice(0, 2).map(namaSurat).join(' dan ')}${surat.length > 2 ? ` dan ${surat.length - 2} lainnya` : ''}`, ke: ['orang-tua', {}] });
  (store.daftarOrtu?.() || []).filter(o => o.minta?.hapus).forEach(o => L.push({ k: 'minta' + o.siswaId, i: 'keluarga', w: 'karang', j: `Orang tua ${panggilanAnak(o.profil)} minta datanya dihapus`, s: 'Bicarakan dulu, lalu jawab', ke: ['orang-tua', {}] }));
  const lapor = store.getUnreadReportCount?.() || 0; if (lapor) L.push({ k: 'lapor', i: 'bendera', w: 'karang', j: `${kata(lapor)} laporan siswa`, s: 'Hanya kamu yang bisa membacanya', ke: ['laporan-guru', {}] });
  JENJANG.filter(j => store.isMissionActive?.(j)).forEach(j => L.push({ k: 'misi' + j, i: 'roket', w: 'langit', j: `Misi kelas ${j} sedang berjalan`, s: store.getMission(j)?.judul || 'Belajar dari rumah', ke: ['mission-guru', { jenjang: j }] }));
  const sas = store.getTanggalSAS?.(); if (sas) {
    const n = bedaHari(sas + 'T07:00', kini), p = store.getActivePeriode();
    if (n > 0 && n <= 30) L.push({ k: 'sas', i: 'kalender', j: `SAS ${n === 1 ? 'besok' : `${n} hari lagi`}`, s: tulisTgl(sas + 'T07:00', { hari: true }), ke: ['nilai-akhir', {}] });
    else if (n <= 0) JENJANG.forEach(j => mapelJenjang(j).forEach(m => { const S = store.getAllSiswa(j); if (!S.length || store.isNilaiPublished?.(m, j, p)) return; const kosong = S.filter(s => typeof store.getNilaiAkhirRecord(s.id, m, j, p)?.uas !== 'number').length; if (kosong < S.length) L.push({ k: 'n' + j + m, i: 'grafik', j: `Nilai ${m} kelas ${j} belum terbit`, s: kosong ? `${kosong} siswa belum punya nilai SAS` : `${S.length} siswa sudah lengkap`, ke: ['nilai-akhir', { jenjang: j, mapel: m }] }); }));
  }
  return L;
}

// Pengumpulan tujuh hari terakhir; hanya di layar lebar
function Tujuh({ store, kini }) {
  const el = useRef(null), h0 = +awalHari(kini), V = Array.from({ length: 7 }, (_, i) => { const a = h0 - (6 - i) * 86400000; return { h: HR[new Date(a).getDay()], n: store.getSubs().filter(s => { const t = tKe(s.submittedAt); return t >= a && t < a + 86400000; }).length }; }), m = Math.max(4, ...V.map(v => v.n));
  useEffect(() => { el.current?.querySelectorAll('rect').forEach((r, i) => { const n = new Nilai(0, x => { r.style.transform = `scaleY(${Math.max(0, x)})`; }); n.set(0); setTimeout(() => n.ke(1, 'lenting'), 260 + i * 55); }); }, []);
  return <><Bagian judul="Tugas terkumpul tujuh hari" /><svg className="a-tujuh" viewBox="0 0 440 150" role="img" aria-label={'Tugas terkumpul: ' + V.map(v => `${v.h} ${v.n}`).join(', ')} ref={el}>{V.map((v, i) => { const t = v.n / m * 92 + (v.n ? 6 : 3); return <g key={i}><rect x={i * 63 + 6} y={118 - t} width="44" height={t} rx={Math.min(12, t / 2)} fill={i === 6 ? 'var(--amber)' : 'var(--petrol-3)'} style={{ transformOrigin: '0 118px' }} /><text x={i * 63 + 28} y={110 - t} textAnchor="middle" className="a-t7">{v.n}</text><text x={i * 63 + 28} y="140" textAnchor="middle" className="a-t7k">{v.h}</text></g>; })}</svg></>;
}

export function HariIni({ user, store, navigate, keluar, push }) {
  const kini = useKini(30000), R = useRangka(), lebar = useLebar(), gulir = useRef(null), langit = useRef(null), salam = useRef(null), isi = useRef(null), arah = useRef(0);
  const jadwal = store.getJadwal(), bel = store.getBel?.(), H = useMemo(() => hariMengajar(jadwal, kini), [JSON.stringify(jadwal), isoTgl(kini)]), P = usePerhatian(store), M = hitungMenunggu(store, kini);
  const [pilih, setPilih] = useState(null), [sapa, setSapa] = useState(null), [semua, setSemua] = useState(false), [setelan, setSetelan] = useState(false), [susulan, setSusulan] = useState(false);
  // Yang ditunjuk lebih dulu: sesi yang sedang atau akan berjalan; tanpa jam bel, sesi pertama yang belum diabsen
  const mulai = useMemo(() => { if (!H) return null; const d = new Date(kini), m = d.getHours() * 60 + d.getMinutes(); const a = H.n === 0 && belSah(bel) ? H.slot.find(s => m <= waktuSlot(bel, s)[1]) : H.slot.find(s => !store.getAbsensi(s.kelasKey, isoTgl(H.d))); return (a || H.slot[0]).id; }, [H, belSah(bel)]);
  const kiniId = H && H.slot.some(s => s.id === pilih) ? pilih : mulai, s = H?.slot.find(x => x.id === kiniId);
  useEffect(() => { const e = isi.current, a = arah.current; if (!e || !a || tenang()) return; arah.current = 0; B(e).set({ x: a * 60, o: 0 }).ke({ x: 0, o: 1 }, 'lembut'); }, [kiniId]);
  useSalam(gulir, salam); useTarikSegar(gulir, langit, () => setTimeout(() => R.kabari('Sudah yang terbaru', { sub: 'Diperbarui barusan' }), 380));
  const n = H?.slot.length || 0, w0 = H && waktuSlot(bel, H.slot[0]), judul = !H ? 'Belum ada jadwal' : H.n === 0 ? `${kata(n)} kelas${w0 ? `, mulai ${tulisMenit(w0[0])}` : ' hari ini'}` : `${H.n === 1 ? 'Besok' : HARI[H.d.getDay()]} ${kataKecil(n)} kelas`;
  const jalan = store.getTugas().filter(t => t.status !== 'scheduled' && (!t.deadline || deadlineEnd(t.deadline) > kini)).sort((a, b) => (a.deadline ? deadlineEnd(a.deadline) : Infinity) - (b.deadline ? deadlineEnd(b.deadline) : Infinity));
  const barisPerhatian = p => <Baris key={p.siswa.id} sela={62} kiri={<Muka nama={p.siswa.nama} foto={store.getPhoto(p.siswa.uid || p.siswa.id)} u={48} />} judul={p.siswa.nama} ket={alasan(p)} kanan={<Ik n="pesan" u={21} />} onClick={() => setSapa(p)} />;
  const kartu = <div className="a-isi-hari a-isi-guru" ref={isi}>{s ? <KartuSesi key={s.id} s={s} H={H} bel={bel} kini={kini} store={store} navigate={navigate} /> : <div className="a-sesi-kartu"><Cap w="amber" i="kalender">Awal semester</Cap><h3>Isi jadwal mengajarmu</h3><p>Sekali saja tiap semester. Sesudah itu kelas hari ini selalu muncul di sini.</p><Tmb gaya="utama kecil" onClick={() => navigate('jadwal')}>Isi jadwal</Tmb></div>}</div>;
  const kiri = <>{M.length > 0 && <><Bagian judul="Menunggu" />{M.map(x => <Baris key={x.k} sela={60} kiri={<Ubin n={x.n ? undefined : x.i} w={x.w}>{x.n || null}</Ubin>} judul={x.j} ket={x.s} tumbuh={!x.akses} onClick={() => (x.akses ? setSusulan(true) : navigate(...x.ke))} />)}</>}
    {jalan.length > 0 && <><Bagian judul="Tugas berjalan" aksi={jalan.length > 3 ? 'Semua' : undefined} onAksi={() => navigate('tugas-guru')} />{jalan.slice(0, 3).map(t => { const S = penerima(t, store.getAllSiswa(t.jenjang)), id = new Set(S.map(x => x.id)), k = store.getSubs().filter(x => x.tugasId === t.id && id.has(x.siswaId)), h = t.deadline ? bedaHari(deadlineEnd(t.deadline), kini) : null; return <Baris key={t.id} sela={62} tumbuh kiri={<CincinIsi u={48} isi={S.length ? k.length / S.length : 0} w={t.mapel === 'Informatika' ? 'var(--langit)' : undefined} dalam={k.length} />} judul={t.judul} ket={`Kelas ${t.jenjang}, ${k.length} dari ${S.length} terkumpul. ${h === null ? 'Tanpa tenggat' : h <= 0 ? 'Berakhir hari ini' : h === 1 ? 'Berakhir besok' : `${h} hari lagi`}`} onClick={() => navigate('analisis-tugas', { tugasId: t.id })} />; })}</>}
    <div className="a-dalam-baris"><Tmb gaya="lembut lebar" i="pena" data-tumbuh="" onClick={() => navigate('buat-tugas')}>Buat tugas</Tmb></div></>;
  const kanan = <>{P.perlu.length > 0 ? <><Bagian judul="Perlu kamu lihat" aksi={P.perlu.length > 4 ? `Semua ${P.perlu.length}` : undefined} onAksi={() => setSemua(true)} />{P.perlu.slice(0, lebar ? 5 : 4).map(barisPerhatian)}</> : <><Bagian judul="Perlu kamu lihat" /><p className="a-catatan-daftar">Tidak ada siswa yang perlu dikhawatirkan sekarang.</p></>}{lebar && <Tujuh store={store} kini={kini} />}</>;
  return <div className="a-gulir" ref={gulir}>
    <CincinJam key={(H ? isoTgl(H.d) + H.slot.map(x => x.id + x.mulai + x.selesai).join() : '-') + JSON.stringify(bel || 0) + lebar} H={H || { slot: [], n: 0 }} bel={bel} kini={kini} pilih={kiniId} ganti={(id, a) => { arah.current = a; setPilih(id); }} langit={langit} isi={isi} lebar={lebar}>
      <div className="a-salam" ref={salam}><p>{salamJam(kini)}, {/^(pak|bu|buk|ibu|bapak)/i.test(user.namaDisplay || '') ? user.namaDisplay : 'Pak ' + (user.namaDisplay || depan(user))}</p><h1>{judul}</h1></div>
      <div className="a-langit-atas" data-atas="gelap"><span className="a-logo-teks">{!lebar && <><Logo u={27} gelap />Astrolab</>}</span><button type="button" className="a-bulat" aria-label="Setelan" onClick={e => { B(e.currentTarget.querySelector('.a-ik')).set({ r: -50 }).ke({ r: 0 }, 'riang'); setSetelan(true); }}><Ik n="atur" u={22} /></button></div>
    </CincinJam>
    <div className={'a-kolom' + (lebar ? ' a-luas' : '')}>
      <div className="a-hari-ini" aria-live="polite">{s ? <><small>{H.n === 0 ? (H.slot.indexOf(s) === 0 ? 'Sesi pertama' : `Sesi ke-${H.slot.indexOf(s) + 1}`) : tulisTgl(H.d, { hari: true })}</small>{tulisSlot(bel, s)}</> : <><small>Hari ini</small>{tulisTgl(kini, { hari: true })}</>}</div>
      {lebar ? <div className="a-dua-kolom"><div>{kartu}{kiri}</div><div>{kanan}</div></div> : <>{kartu}{kanan}{kiri}</>}
    </div>
    {sapa && <LembarSapa p={sapa} user={user} store={store} navigate={navigate} onTutup={() => setSapa(null)} />}
    {semua && <Lembar penuh judul="Perlu kamu lihat" ket={`${P.perlu.length} siswa. Rata-rata di bawah ${KKTP}, tugas terlewat, nilai turun, atau lama tidak masuk.`} onTutup={() => setSemua(false)}>{() => <>{P.perlu.map(barisPerhatian)}{P.selesai.length > 0 && <><Bagian judul="Sudah ditangani" />{P.selesai.map(p => <Baris key={p.siswa.id} sela={62} kiri={<Muka nama={p.siswa.nama} foto={store.getPhoto(p.siswa.uid || p.siswa.id)} u={48} />} judul={p.siswa.nama} ket={alasan(p)} kanan={<button type="button" className="a-tmb a-lembut a-kecil" onClick={() => store.hapusTindakLanjut(p.siswa.id)}>Kembalikan</button>} />)}</>}</>}</Lembar>}
    {susulan && <LembarSusulanMasuk store={store} onTutup={() => setSusulan(false)} />}
    {setelan && <LembarSetelan onTutup={() => setSetelan(false)} keluar={keluar} push={push} kaki={<Baris sela={60} kiri={<Ubin n="profil" />} judul="Profil, semester, dan cadangan" ket="Data diri, season, SAS, dan cadangan data" onClick={() => { setSetelan(false); navigate('profil-guru', {}, { dari: null }); }} />} />}
  </div>;
}
export { muncul };
