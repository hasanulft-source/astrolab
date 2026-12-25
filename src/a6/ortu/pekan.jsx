// Orang tua, tab pertama: cincin hari dengan kabar anak, kehadiran sepekan, belajarnya, dan satu hal yang bisa dibantu di rumah.
import { useEffect, useMemo, useRef, useState } from 'react';
import { B, getar, muncul, tenang } from '../pegas';
import { faseBulan } from '../cincin';
import { Langit, useSalam, useTarikSegar } from '../langit';
import { Lembar, useLebar, useRangka } from '../rangka';
import { Bagian, Baris, CincinIsi, Cap, Gulir, HARI, HR, KepalaPulang, Lipat, Senyap, Tmb, Ubin, awalHari, bedaHari, dekat, guruSaya, kapanTenggat, rapat, salamJam, tulisTgl, useKini } from '../dasar';
import { Ik, Logo } from '../ikon';
import { LembarSetelan } from '../setelan-lembar';
import { KKTP } from '../../utils/tugas';
import { dariIso, isoTgl, tulisSlot } from '../../utils/jadwal';
import { panggilanAnak } from '../../utils/ortu-store';
import { saranRumah } from '../isi/rumah';
import { KODE, dan, judulPekan, kalimatHari, pekanIni, perkembangan, pilah, statusHari, tulisPerkembangan } from './hitung';

const DARI = -21, SAMPAI = 28, KATA = ['Tidak ada', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan'], kata = n => KATA[n] || String(n);
const KANCING = { h: ['cek', ''], s: ['suhu', 'a-sakit'], i: ['izin', 'a-izin'], surat: ['izin', 'a-izin'], a: ['seru', 'a-alpa'], kini: ['jam', 'a-nanti'], nanti: [null, 'a-nanti'], belum: [null, 'a-nanti a-putus'], kosong: [null, 'a-lepas'] };
const SEBUT = { ...KODE, surat: 'izin, suratnya sudah dikirim', kini: 'hari ini, belum diabsen', nanti: 'belum berlangsung', belum: 'absensinya belum diisi', kosong: 'tidak ada pelajaran' };
export const bahan = (O, kini) => ({ D: { hadir: O.milik.hadir, izin: O.milik.izin, jadwal: O.kelas.jadwal, kini }, P: pilah(O.getTugas(), id => O.getSubBy(null, id), id => (O.isSusulanAktif(id) ? O.getSusulan(id).deadlineBaru : null), kini) });

export function Pekan({ O, navigate, keluar, push }) {
  const kini = useKini(30000), R = useRangka(), lebar = useLebar(), gulir = useRef(null), langit = useRef(null), salam = useRef(null), hi = useRef(null), isi = useRef(null), minggu = useRef(null), arah = useRef(0);
  const [hari, setHari] = useState(0), [setelan, setSetelan] = useState(false), [rekap, setRekap] = useState(false), [jawab, setJawab] = useState(false);
  const hari0 = +awalHari(kini), tglKe = n => { const d = new Date(hari0); d.setDate(d.getDate() + n); return d; }, nama = panggilanAnak(O.profil), guru = guruSaya(O), { D, P } = bahan(O, kini), W = pekanIni(D), sas = O.getTanggalSAS(), bel = O.kelas.bel;
  const mapel = [...new Set([...Object.values(D.jadwal || {}).map(s => s.mapel), ...O.getTugas().map(t => t.mapel)])].sort(), G = mapel.map(m => perkembangan(P, m)).filter(Boolean), lewat = P.lewat.filter(x => !x.t.latihan && kini - x.batas < 30 * 86400000), saran = saranRumah(O.getTugas(), O.profil.jenjang, nama, kini), titip = O.milik.pesan && kini - O.milik.pesan.t < 14 * 86400000 ? O.milik.pesan : null;
  const tanda = useMemo(() => {
    const T = [], n = {}, taruh = (t, w, bentuk = 'bulat') => { const p = bedaHari(t, hari0); if (p < DARI || p > SAMPAI || (n[p] || 0) > 2) return; const i = n[p] = (n[p] || 0) + 1; T.push({ p: p + (i > 1 ? (i === 2 ? -.2 : .2) : 0), w, bentuk }); };
    if (sas) taruh(dariIso(sas), '#ff8a6b', 'belah'); Object.entries(D.hadir || {}).forEach(([t, r]) => { const v = Object.values(r); if (v.includes('a')) taruh(dariIso(t), '#ff8a6b', 'kosong'); else if (v.some(x => x !== 'h')) taruh(dariIso(t), '#7cc0ff', 'kosong'); });
    Object.values(D.izin || {}).filter(x => x.sampai >= isoTgl(hari0)).forEach(x => taruh(dariIso(x.dari), '#7cc0ff')); P.kerjakan.forEach(x => Number.isFinite(x.batas) && taruh(x.batas, x.t.mapel === 'Informatika' ? '#7cc0ff' : '#f5a524')); P.selesai.slice(0, 20).forEach(x => taruh(x.w, 'rgba(255,255,255,.75)', 'kosong'));
    return T;
  }, [hari0, sas, JSON.stringify(D.hadir || 0), JSON.stringify(D.izin || 0), P.kerjakan.map(x => x.t.id + x.batas).join(), P.selesai.length]);
  const tulisHari = d => { if (!hi.current) return; hi.current.firstChild.textContent = d === 0 ? 'Hari ini' : d === 1 ? 'Besok' : d === -1 ? 'Kemarin' : d > 0 ? d + ' hari lagi' : -d + ' hari lalu'; hi.current.lastChild.textContent = tulisTgl(tglKe(d), { hari: true }); };
  useEffect(() => tulisHari(hari), [hari0, hari]);
  const atur = {
    langkah: lebar ? 5.4 : 15, R: lebar ? w => Math.max(980, w * .98) : undefined, dari: DARI, sampai: SAMPAI, mulai: 0, yBulan: 126, tanda, bulan: n => faseBulan(tglKe(n)), label: i => { const d = tglKe(i); return { atas: HR[d.getDay()], bawah: String(d.getDate()) }; },
    lewat: tulisHari, pegang: () => B(isi.current).ke({ o: .35 }, 'cepat'), pilih: (d, a) => { arah.current = a || Math.sign(d - hari); setHari(d); }, putar: (x, v) => { if (Math.abs(v) < .6 && !langit.current?.el.classList.contains('a-diputar')) B(isi.current).ke({ o: 1 }, 'cepat'); }
  };
  useEffect(() => { const e = isi.current, a = arah.current; if (!e || !a || tenang()) return; B(e).set({ x: a * 46, o: 0 }).ke({ x: 0, o: 1 }, 'lembut'); }, [hari]);
  useEffect(() => { if (!tenang()) muncul([...minggu.current.querySelectorAll('.a-kancing')], { dari: { s: .3, o: 0 }, pegas: 'lenting', selang: 60, tunda: 200 }); }, []);
  useSalam(gulir, salam); useTarikSegar(gulir, langit, () => setTimeout(() => R.kabari('Sudah yang terbaru', { sub: 'Diperbarui barusan' }), 380));
  const x = statusHari(isoTgl(tglKe(hari)), D), slot = Object.values(D.jadwal || {}).filter(s => s.hari === tglKe(hari).getDay()), kalimat = kalimatHari(x, { nama, guru, P, sas, kini, jam: slot.length === 1 ? tulisSlot(bel, slot[0]).toLowerCase() : '' });
  const kerja = P.kerjakan[0], beresAkhir = P.selesai[0];
  const kiri = <><Bagian judul="Kehadiran" aksi="Semester ini" onAksi={() => setRekap(true)} />
    <div className="a-pekan" ref={minggu} style={{ '--n': W.length }}>{W.map(w => { const [ik, k] = KANCING[w.st], n = bedaHari(dariIso(w.iso), hari0), d = dariIso(w.iso); return <button type="button" key={w.iso} aria-pressed={n === hari} aria-label={`${HARI[d.getDay()]}, ${SEBUT[w.st]}`} onClick={() => { getar(7); langit.current?.dial?.ke(n); }}><span className={'a-kancing ' + k}>{ik && <Ik n={ik} u={24} />}</span>{HR[d.getDay()]}</button>; })}</div>
    {mapel.length > 0 && <p className="a-kecil-abu a-dalam-baris">Dicatat {guru} di pelajaran {dan(mapel)}.</p>}
    <Bagian judul="Belajarnya" aksi="Rapor" onAksi={() => navigate('rapor')} />
    {G.map(g => { const t = tulisPerkembangan(g); return <Baris key={g.mapel} sela={62} tumbuh kiri={<CincinIsi u={48} isi={g.akhir / 100} w={g.akhir < KKTP ? 'var(--amber)' : g.mapel === 'Informatika' ? 'var(--langit)' : undefined} dalam={g.akhir} />} judul={t.j} ket={t.k} onClick={() => navigate('rapor')} />; })}
    {kerja ? <Baris sela={62} tumbuh kiri={<Ubin u={48} n="jam" w="amber" />} judul={P.kerjakan.length === 1 ? 'Satu tugas belum dikerjakan' : `${kata(P.kerjakan.length)} tugas belum dikerjakan`} ket={`${kerja.t.judul}, tenggat ${Number.isFinite(kerja.batas) ? kapanTenggat(kerja.batas) : 'tidak ditentukan'}`} onClick={() => navigate('tugas-anak')} /> : beresAkhir ? <Baris sela={62} tumbuh kiri={<Ubin u={48} n="cek" />} judul="Tidak ada tugas yang menunggu" ket={`Terakhir ${beresAkhir.t.judul}${typeof beresAkhir.s.nilai === 'number' ? `, nilainya ${beresAkhir.s.nilai}` : ''}`} onClick={() => navigate('tugas-anak')} /> : null}
    {lewat.length > 0 && <Baris sela={62} tumbuh kiri={<Ubin u={48} n="tugas" w="karang" />} judul={`${kata(lewat.length)} tugas lewat tenggat`} ket={`${lewat[0].t.judul}. ${nama} masih bisa minta susulan ke ${guru}`} onClick={() => navigate('tugas-anak')} />}
    {sas && bedaHari(dariIso(sas), hari0) >= 0 && bedaHari(dariIso(sas), hari0) <= 45 && <Baris sela={62} kiri={<Ubin u={48} n="kalender" w="karang" />} judul={`Ujian semester ${dekat(dariIso(sas), kini)}`} ket={tulisTgl(dariIso(sas), { hari: true })} />}
    {!G.length && !kerja && !beresAkhir && <p className="a-catatan-daftar" style={{ paddingTop: 0 }}>Belum ada tugas semester ini.</p>}</>;
  const kanan = <><Bagian judul="Bisa dibantu di rumah" />
    {titip && <div className="a-titipan"><p>{titip.teks}</p><small>{guru}, {dekat(titip.t, kini)}</small></div>}
    <div className="a-saran"><p>{rapat(saran.tanya)}</p><Lipat buka={jawab}><p className="a-jawab-saran"><b>Jawabannya.</b> {rapat(saran.jawab)}</p></Lipat><Tmb gaya="lembut kecil" aria-expanded={jawab} onClick={() => setJawab(!jawab)}>{jawab ? 'Tutup jawabannya' : 'Lihat jawabannya'}</Tmb></div>
    <div className="a-dalam-baris"><Tmb gaya="lembut lebar" i="pesan" onClick={() => navigate('obrolan', { id: O.fbGuru.id })}>Tulis pesan ke {guru}</Tmb></div></>;
  return <div className="a-gulir" ref={gulir}>
    <Langit ref={langit} atur={atur} label="Cincin hari. Geser untuk melihat hari lain.">
      {[[14, 18, 0], [34, 8, 1.2], [60, 24, 2.1], [72, 10, .6], [90, 38, 1.7]].map(([a, b, d]) => <i key={a} className="a-kerlip" style={{ left: a + '%', top: b + '%', animationDelay: -d + 's' }} />)}
      <div className="a-salam" ref={salam}><p>{salamJam(kini)}, {O.namaSaya}</p><h1>{judulPekan({ nama, W, P, kini })}</h1></div>
      <div className="a-langit-atas" data-atas="gelap"><span className="a-logo-teks">{!lebar && <><Logo u={27} gelap />Astrolab</>}</span><button type="button" className="a-bulat" aria-label="Setelan" onClick={e => { B(e.currentTarget.querySelector('.a-ik')).set({ r: -50 }).ke({ r: 0 }, 'riang'); setSetelan(true); }}><Ik n="atur" u={22} /></button></div>
    </Langit>
    <div className={'a-kolom' + (lebar ? ' a-luas' : '')}>
      <div className="a-hari-ini" ref={hi} aria-live="polite"><small />{' '}</div>
      <div className="a-isi-hari a-kalimat-hari" ref={isi}>{kalimat.map(k => <p key={k}>{k}</p>)}</div>
      {lebar ? <div className="a-dua-kolom"><div>{kiri}</div><div>{kanan}</div></div> : <>{kiri}{kanan}</>}
    </div>
    {setelan && <LembarSetelan onTutup={() => setSetelan(false)} keluar={keluar} push={push} ketKabar="Pesan dari guru dan surat yang sudah dibaca" />}
    {rekap && <LembarHadir O={O} nama={nama} onTutup={() => setRekap(false)} />}
  </div>;
}

// Kehadiran sejak awal semester
function LembarHadir({ O, nama, onTutup }) {
  const H = Object.entries(O.milik.hadir || {}).flatMap(([t, r]) => Object.entries(r).map(([m, v]) => ({ t, m, v }))).sort((a, b) => (a.t < b.t ? 1 : -1)), n = k => H.filter(x => x.v === k).length, L = H.filter(x => x.v !== 'h'), pct = H.length ? Math.round(n('h') / H.length * 100) : null;
  return <Lembar judul={pct === null ? 'Belum ada absensi' : `Hadir ${pct}%`} ket={H.length ? `${nama} hadir ${n('h')} dari ${H.length} pertemuan semester ini.` : `Catatannya muncul sesudah ${guruSaya(O)} mengabsen.`} onTutup={onTutup}>
    {H.length > 0 && <div className="a-tiga-angka"><div><b>{n('s')}</b><span>sakit</span></div><div><b>{n('i')}</b><span>izin</span></div><div><b data-w={n('a') ? 'karang' : undefined}>{n('a')}</b><span>tanpa kabar</span></div></div>}
    {L.map(x => <Baris key={x.t + x.m} sela={60} kiri={<Ubin n={KANCING[x.v][0]} w={{ s: 'amber', i: 'langit', a: 'karang' }[x.v]} />} judul={tulisTgl(dariIso(x.t), { hari: true })} ket={`${x.m}, ${KODE[x.v]}`} />)}{H.length > 0 && !L.length && <Senyap judul="Selalu hadir" raut="senang" l={120} />}<div className="a-isi-kaki" /></Lembar>;
}

// Semua tugas anak semester ini
export function TugasAnak({ O }) {
  const kini = useKini(60000), nama = panggilanAnak(O.profil), { P } = bahan(O, kini), guru = guruSaya(O), n = P.selesai.length + P.kerjakan.length + P.lewat.length, rata = P.selesai.filter(x => !x.t.latihan && typeof x.s.nilai === 'number').map(x => x.s.nilai);
  return <Gulir><KepalaPulang judul={`Tugas ${nama}`} />
    <div className="a-judul-besar a-rapat"><h1>{n ? `${P.selesai.length} dari ${n} sudah dikumpulkan` : 'Belum ada tugas'}</h1><p>{rata.length ? `Rata-rata nilainya ${Math.round(rata.reduce((a, b) => a + b, 0) / rata.length)}. Batas tuntas ${KKTP}.` : `Tugas dari ${guru} muncul di sini.`}</p></div>
    {P.kerjakan.length > 0 && <><Bagian judul="Belum dikerjakan" />{P.kerjakan.map(({ t, batas }) => <Baris key={t.id} sela={62} kiri={<Ubin u={48} n="tugas" w={t.mapel === 'Informatika' ? 'langit' : undefined} />} judul={t.judul} ket={`${t.mapel}${t.n ? `, ${t.n} soal` : ''}. Tenggat ${Number.isFinite(batas) ? kapanTenggat(batas) : 'tidak ditentukan'}`} />)}</>}
    {P.lewat.length > 0 && <><Bagian judul="Lewat tenggat" />{P.lewat.map(({ t, batas }) => <Baris key={t.id} sela={62} kiri={<Ubin u={48} n="jam" w="karang" />} judul={t.judul} ket={`${t.mapel}, tenggatnya ${tulisTgl(batas)}`} />)}<p className="a-kecil-abu a-dalam-baris">{nama} bisa minta susulan ke {guru} dari menu Tugas di akunnya.</p></>}
    {P.selesai.length > 0 && <><Bagian judul="Sudah dikumpulkan" />{P.selesai.map(({ t, s, w }) => <Baris key={t.id} sela={62} kiri={<CincinIsi u={48} isi={(s.nilai || 0) / 100} w={s.nilai < KKTP ? 'var(--amber)' : undefined} dalam={s.nilai ?? '–'} />} judul={t.judul} ket={`${t.mapel}, ${tulisTgl(w)}${typeof s.correctCount === 'number' && s.total ? `, ${s.correctCount} dari ${s.total} benar` : ''}`} kanan={(s.soalResults || []).some(r => r.statusNilai === 'perlu_dinilai') ? <Cap w="amber">Esai dinilai</Cap> : s.ontime === false ? <Cap>Terlambat</Cap> : undefined} />)}</>}
  </Gulir>;
}
