// Beranda siswa: cincin hari. Putar untuk melihat hari lain; tugas, ujian, dan fase Bulan ada di harinya masing-masing.
import { useEffect, useMemo, useRef, useState } from 'react';
import { B, getar, muncul, tenang } from '../pegas';
import { faseBulan, namaFase } from '../cincin';
import { Langit, useSalam, useTarikSegar } from '../langit';
import { Lembar, useLebar, useRangka } from '../rangka';
import { aset, awalHari, Bagian, bedaHari, Cap, CincinIsi, HR, jamTulis, kapital, Lajur, Maskot, salamJam, Tmb, tulisBuka, tulisTgl, Ubin, useKini } from '../dasar';
import { Ik, Logo } from '../ikon';
import { BarisLewat, BarisNanti, BarisTugas, apiGambar, guruSaya, kapanTenggat, namaPendek, tingkat, useMintaAkses, useTerlihat } from './bersama';
import { LembarKabar, susunKabar } from './kabar';
import { GambarBab, LAB_GAMBAR } from '../isi/gambar';
import { KartuPasang } from './pasang';
import { isLewat, kemajuanKelas, nSoal, pilahTugas, ts } from '../../utils/tugas';
import { cariLab, sesiTerbuka } from '../../utils/lab-store';
import { ribu } from '../pegas';
import { mapelJenjang } from '../../utils/kelas';
import { babBerjalan } from '../bab/bahan';

const DARI = -14, SAMPAI = 21, JAM = 3600000;
const KATA = ['Tidak ada', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan'];
const kata = n => KATA[n] || String(n);

// Purnama dan bulan baru yang jatuh di rentang cincin
function hariBulan(hari0) {
  const H = []; for (let n = DARI; n <= SAMPAI; n++) { const a = faseBulan(+hari0 + n * 86400000), z = faseBulan(+hari0 + (n + 1) * 86400000); if (a < .5 && z >= .5) H.push({ hari: n, judul: 'Purnama' }); }
  return H;
}

function KartuFokus({ d, kini, onClick }) {
  const { t, batas, khusus, susulan } = d, sisa = batas - kini, n = bedaHari(batas, kini), ada = Number.isFinite(batas);
  return (
    <button type="button" className={'a-fokus' + (t.judul.length > 24 ? ' a-panjang' : '')} data-tumbuh="" data-w={t.mapel === 'Informatika' ? 'langit' : 'petrol'} onClick={onClick}>
      <span className="a-gbr"><GambarBab mapel={t.mapel} jenjang={t.jenjang} bab={t.materi} /></span>
      <Cap i="jam" w={ada && n <= 0 ? 'karang' : 'amber'}>{susulan ? 'Susulan, ' : ''}{!ada ? 'Tanpa tenggat' : sisa < JAM ? `${Math.max(1, Math.floor(sisa / 60000))} menit lagi` : n <= 0 ? 'Sampai ' + jamTulis(batas) : kapital(kapanTenggat(batas))}</Cap>
      <h3>{t.judul}</h3><p>{khusus ? 'Khusus untukmu, ' : ''}{nSoal(t)} soal {t.mapel}</p><span className="a-tmb a-utama a-kecil">Kerjakan</span>
    </button>
  );
}

export function Beranda({ user, store, navigate }) {
  const kini = useKini(30000), R = useRangka(), lebar = useLebar();
  const gulir = useRef(null), langit = useRef(null), salam = useRef(null), hi = useRef(null), fase = useRef(null), isi = useRef(null), bintik = useRef(null), tf = useRef(0);
  const [hari, setHari] = useState(0), arah = useRef(0), [kabar, setKabar] = useState(false), [api, setApi] = useState(false), [lihat, setLihat] = useTerlihat('kabar.' + user.id);
  const hari0 = +awalHari(kini), tglKe = n => { const d = new Date(hari0); d.setDate(d.getDate() + n); return d; };
  const akses = useMintaAkses(store, user, R.kabari);
  const st = store.getStats(user.id), exp = (st.xpBawaan || 0) + (st.poin || 0), L = tingkat(exp), P = pilahTugas(store, user);

  // Api Kristal padam kalau ada tugas terlewat: diperiksa sekali tiap buka, tidak dobel karena dijaga di store
  const cekApi = useRef(false), terlewat = P.lewat.filter(d => !d.khusus || isLewat(d.t)).map(d => d.t.id).join();
  useEffect(() => { if (cekApi.current || store.loading || !terlewat) return; cekApi.current = true; store.resetStreakIfMissed(user.id, terlewat.split(',')); }, [terlewat, store.loading]);

  // Semua yang jatuh di tiap hari
  const uji = store.getUjianSaya?.(), jawabUji = store.getJawabanUjianSaya?.(), ujiJalan = uji && uji.status === 'aktif' && !jawabUji?.submittedAt && (uji.berakhirAt || 0) > (store.waktuServer?.() || kini);
  const labBuka = store.getMateriList().filter(m => m.tipe === 'lab' && m.jenjang === user.jenjang && cariLab(m.labId) && sesiTerbuka(m, store.waktuServer?.() || kini));
  const siap = store.getPersiapan ? Object.entries(store.getPersiapan()).filter(([m, c]) => c?.tanggal && mapelJenjang(user.jenjang).includes(m)).map(([m, c]) => ({ mapel: m, hari: bedaHari(c.tanggal + 'T07:00', hari0), tgl: c.tanggal })) : [];
  const bulan = useMemo(() => hariBulan(hari0), [hari0]), adaLabBulan = store.getMateriList().find(m => m.tipe === 'lab' && m.labId === 'bulan' && m.jenjang === user.jenjang);
  const keHari = t => Math.max(DARI, bedaHari(t, hari0)), diHari = n => ({
    kerja: P.kerjakan.filter(d => Number.isFinite(d.batas) && bedaHari(d.batas, hari0) === n), selesai: P.selesai.filter(d => keHari(d.t.deadline ? ts(d.t.deadline) : ts(d.sub.submittedAt)) === n),
    lewat: P.lewat.filter(d => bedaHari(ts(d.t.deadline), hari0) === n), nanti: P.nanti.filter(t => bedaHari(ts(t.scheduledAt), hari0) === n), uji: siap.filter(s => s.hari === n), bulan: bulan.filter(b => b.hari === n)
  });
  const tanda = useMemo(() => {
    const T = []; const kunci = new Set(), taruh = (p, w, bentuk = 'bulat') => { if (p < DARI || p > SAMPAI) return; const n = [...kunci].filter(k => k.startsWith(p + '|')).length; if (n > 2) return; kunci.add(p + '|' + T.length); T.push({ p: p + (n ? (n === 1 ? -.2 : .2) : 0), w, bentuk }); };
    siap.forEach(s => taruh(s.hari, '#ff8a6b', 'belah')); P.kerjakan.forEach(d => Number.isFinite(d.batas) && taruh(bedaHari(d.batas, hari0), d.t.mapel === 'Informatika' ? '#7cc0ff' : '#f5a524'));
    P.lewat.forEach(d => taruh(bedaHari(ts(d.t.deadline), hari0), '#ff8a6b', 'kosong')); P.selesai.slice(0, 20).forEach(d => taruh(bedaHari(d.t.deadline ? ts(d.t.deadline) : ts(d.sub.submittedAt), hari0), 'rgba(255,255,255,.75)', 'kosong')); P.nanti.forEach(t => taruh(bedaHari(ts(t.scheduledAt), hari0), 'rgba(255,255,255,.75)', 'kosong')); bulan.forEach(b => taruh(b.hari, '#7cc0ff'));
    return T;
  }, [hari0, P.kerjakan.map(d => d.t.id + d.batas).join(), P.selesai.length, P.lewat.length, P.nanti.length, siap.map(s => s.hari).join()]);

  const tulisHari = d => { if (!hi.current) return; hi.current.firstChild.textContent = d === 0 ? 'Hari ini' : d === 1 ? 'Besok' : d === -1 ? 'Kemarin' : d > 0 ? d + ' hari lagi' : -d + ' hari lalu'; hi.current.lastChild.textContent = tulisTgl(tglKe(d), { hari: true }); };
  useEffect(() => tulisHari(hari), [hari0, hari]);
  const atur = {
    langkah: lebar ? 5.4 : 15, R: lebar ? w => Math.max(980, w * .98) : undefined, y1: undefined, dari: DARI, sampai: SAMPAI, mulai: 0, yBulan: 126, tanda, bulan: n => faseBulan(tglKe(n)),
    label: i => { const d = tglKe(i); return { atas: HR[d.getDay()], bawah: String(d.getDate()) }; },
    lewat: d => { tulisHari(d); if (fase.current) fase.current.textContent = namaFase(faseBulan(tglKe(d))); },
    pegang: () => { clearTimeout(tf.current); langit.current.el.classList.add('a-lihat-fase'); fase.current.textContent = namaFase(faseBulan(tglKe(hari))); B(isi.current).ke({ o: .35 }, 'cepat'); },
    pilih: (d, a) => { arah.current = a || Math.sign(d - hari); setHari(d); },
    putar: (x, v) => { if (Math.abs(v) < .6 && !langit.current?.el.classList.contains('a-diputar')) { B(isi.current).ke({ o: 1 }, 'cepat'); clearTimeout(tf.current); tf.current = setTimeout(() => langit.current?.el.classList.remove('a-lihat-fase'), 1500); } }
  };
  useEffect(() => () => clearTimeout(tf.current), []);
  useEffect(() => { const e = isi.current, a = arah.current; if (!e || !a || tenang()) return; B(e).set({ x: a * 46, o: 0 }).ke({ x: 0, o: 1 }, 'lembut'); muncul([...e.children], { dari: { x: a * 24 }, selang: 34 }); }, [hari]);
  useSalam(gulir, salam); useTarikSegar(gulir, langit, () => setTimeout(() => R.kabari('Sudah yang terbaru', { sub: 'Diperbarui barusan' }), 380));

  // Teman yang sudah mengumpulkan tugas terdekat; bulatannya menyala satu per satu saat terlihat
  const dekat = P.kerjakan.find(d => !d.khusus) || P.selesai.find(d => !d.khusus && !isLewat(d.t)), kls = dekat ? kemajuanKelas(store, dekat.t) : null;
  useEffect(() => { const el = bintik.current; if (!el || typeof IntersectionObserver !== 'function') return; const io = new IntersectionObserver(e => { if (e[0].isIntersecting) { io.disconnect(); muncul([...el.children], { dari: { s: .2 }, pegas: 'lenting', selang: 14 }); } }, { root: gulir.current, threshold: .4 }); io.observe(el); return () => io.disconnect(); }, [dekat?.t.id]);

  const buka = t => navigate('tugas-detail', { tugasId: t.id }), H = diHari(hari);
  // Hari ini selalu berisi yang paling dekat, walau tenggatnya bukan hari ini
  const kerja = hari === 0 ? P.kerjakan : H.kerja, fokus = kerja[0], lainnya = kerja.slice(1, hari === 0 ? 4 : 9), nHari = P.kerjakan.filter(d => Number.isFinite(d.batas) && bedaHari(d.batas, hari0) <= 0).length;
  const labs = store.getMateriList().filter(m => m.tipe === 'lab' && m.jenjang === user.jenjang && cariLab(m.labId)).sort((a, b) => (b.sesi || 0) - (a.sesi || 0) || (b.createdAt || 0) - (a.createdAt || 0)), lab = labBuka[0] || labs.find(m => !store.isMateriDone(m.id)) || labs[0];
  const K = susunKabar(store, user, kini), kabarIsi = K.filter(k => !(lihat.buang || []).includes(k.id)), adaBaru = kabarIsi.some(k => k.t > (lihat.t || 0));
  const misi = store.isMissionActive(user.jenjang) ? store.getMission(user.jenjang) : null, belajar = babBerjalan(store, user), langkah = belajar && (!belajar.m.mulai ? 'Mulai dari cek awal' : belajar.m.tunggu ? `Pertemuan ${belajar.m.kini} ${tulisBuka(belajar.m.P[belajar.m.kini - 1].kapan)}` : belajar.m.kini > belajar.m.n ? 'Tinggal cek akhir' : `Pertemuan ${belajar.m.kini}, ${belajar.b.p[belajar.m.kini - 1]}`);
  const kosong = !fokus && !H.selesai.length && !H.lewat.length && !H.nanti.length && !H.uji.length && !H.bulan.length;
  const judul = ujiJalan ? 'Ujian sedang berlangsung' : nHari ? `${kata(nHari)} tugas untuk hari ini` : P.kerjakan.length ? `${kata(P.kerjakan.length)} tugas menunggu` : 'Tugasmu beres semua';
  return (
    <div className="a-gulir" ref={gulir}>
      <Langit ref={langit} atur={atur} label="Cincin hari. Geser untuk berpindah hari.">
        {[[12, 16, 0], [34, 7, 1.2], [58, 24, 2.1], [70, 9, .6], [90, 40, 1.7], [48, 38, 2.8]].map(([x, y, d]) => <i key={x} className="a-kerlip" style={{ left: x + '%', top: y + '%', animationDelay: -d + 's' }} />)}
        <div className="a-salam" ref={salam}><p>{salamJam(kini)}, {namaPendek(user)}</p><h1>{judul}</h1></div><div className="a-fase" ref={fase} />
        <div className="a-langit-atas" data-atas="gelap"><span className="a-logo-teks">{!lebar && <><Logo u={27} gelap />Astrolab</>}</span><button type="button" className="a-bulat" aria-label={adaBaru ? 'Kabar, ada yang baru' : 'Kabar'} onClick={e => { B(e.currentTarget.querySelector('.a-ik')).set({ r: 22 }).ke({ r: 0 }, 'riang'); setLihat({ t: Date.now() }); setKabar(true); }}><Ik n="lonceng" u={23} />{adaBaru && <i />}</button></div>
      </Langit>
      <div className="a-kolom">
        <div className="a-hari-ini" ref={hi} aria-live="polite"><small />{' '}</div>
        <div className="a-isi-hari" ref={isi}>
          {hari === 0 && ujiJalan && <button type="button" className="a-fokus" data-w="karang" onClick={() => navigate('ujian')}><span className="a-gbr a-isi"><Maskot jenis="box_o" raut="biasa" l={150} /></span><Cap w="karang" i="jam">Sampai {jamTulis(uji.berakhirAt)}</Cap><h3>{uji.judul}</h3><p>{uji.soal?.length || 0} soal {uji.mapel}</p><span className="a-tmb a-utama a-kecil">{jawabUji?.mulaiAt ? 'Lanjutkan ujian' : 'Masuk ruang ujian'}</span></button>}
          {hari === 0 && labBuka.map(m => <button type="button" key={m.id} className="a-baris a-sorot" data-tumbuh="" style={{ '--sela': '62px' }} onClick={() => navigate('lab', { materiId: m.id })}><Ubin n="lab" w="amber" u={48} /><span><b>{m.judul} sudah dibuka</b><small>{(r => (r?.tuntas ? 'Selesai. Ketuk untuk melihat datamu' : r?.data ? `Lanjutkan, ${r.data} dari ${cariLab(m.labId).data} data terisi` : 'Satu komputer berdua. Ketuk untuk masuk'))(store.getLabSaya(m.labId))}</small></span><Ik n="kanan" u={20} /></button>)}
          {H.uji.map(s => <button type="button" key={s.mapel} className="a-fokus" data-tumbuh="" data-w="karang" onClick={() => navigate('persiapan', { mapel: s.mapel })}><span className="a-gbr a-isi"><Maskot jenis="box_o" raut="senang" l={150} /></span><Cap w="karang" i="kalender">{hari === 0 ? 'Hari ini' : 'Hari ujian'}</Cap><h3>SAS {s.mapel}</h3><p>Sumatif Akhir Semester</p><span className="a-tmb a-utama a-kecil">Latihan dulu</span></button>)}
          {fokus && <KartuFokus d={fokus} kini={kini} onClick={() => buka(fokus.t)} />}
          {lainnya.map(d => <BarisTugas key={d.t.id} d={d} kini={kini} onClick={() => buka(d.t)} />)}
          {hari === 0 && P.kerjakan.length > 4 && <button type="button" className="a-tmb a-lembut a-lebar a-lagi" onClick={() => navigate('tugas')}>Lihat {P.kerjakan.length - 4} tugas lainnya</button>}
          {H.selesai.map(d => <BarisTugas key={d.t.id} d={d} kini={kini} onClick={() => buka(d.t)} />)}
          {H.lewat.map(d => <BarisLewat key={d.t.id} d={d} user={user} store={store} akses={akses} onClick={() => buka(d.t)} />)}
          {H.nanti.map(t => <BarisNanti key={t.id} t={t} />)}
          {H.bulan.map(() => (kosong || (!fokus && !H.selesai.length && !H.uji.length) ? <button type="button" key="bl" className="a-fokus a-malam" data-tumbuh="" onClick={() => (adaLabBulan ? navigate('lab', { materiId: adaLabBulan.id }) : getar(6))}><span className="a-gbr a-bola"><img src={aset('bulan')} alt="" draggable="false" /></span><Cap w="gelap" i="jam">Sesudah Magrib</Cap><h3>Bulan purnama</h3><p>Lihat ke timur</p>{adaLabBulan && <span className="a-tmb a-utama a-kecil">Coba di Lab Bulan</span>}</button> : <div key="bl" className="a-baris" style={{ '--sela': '62px' }}><Ubin n="bulan" w="langit" u={48} /><span><b>Bulan purnama</b><small>Lihat ke timur sesudah Magrib</small></span><span /></div>))}
          {kosong && !(hari === 0 && ujiJalan) && <div className="a-kosong-hari"><Maskot jenis="box_o" raut="senang" l={104} /><div><h3>{hari === 0 ? 'Beres semua' : 'Kosong'}</h3><p>{hari === 0 ? 'Tidak ada tugas yang menunggu. Kalau mau, coba satu lab atau latihan.' : hari > 0 ? 'Belum ada tugas atau ujian di hari ini.' : 'Tidak ada tugas atau ujian di hari itu.'}</p></div></div>}
          {hari === 0 && misi && <button type="button" className="a-baris" data-tumbuh="" style={{ '--sela': '62px' }} onClick={() => navigate('mission')}><Ubin n="roket" w="langit" u={48} /><span><b>{misi.judul || 'Misi hari ini'}</b><small>{(misi.misi || []).filter(m => store.isMisiSelesai(m, user.id)).length} dari {(misi.misi || []).length} misi selesai</small></span><Ik n="kanan" u={20} /></button>}
          {hari === 0 && belajar && <button type="button" className="a-baris" data-tumbuh="" style={{ '--sela': '62px' }} onClick={() => navigate('bab', { mapel: belajar.b.mapel, id: belajar.b.id })}><CincinIsi u={48} tebal={4} isi={belajar.m.maju} dalam={belajar.b.no} /><span><b>{belajar.b.judul}</b><small>{langkah}</small></span><Ik n="kanan" u={20} /></button>}
          {hari === 0 && P.lewat.length > 0 && <button type="button" className="a-baris" style={{ '--sela': '62px' }} onClick={() => navigate('tugas')}><Ubin n="jam" w="karang" u={48} /><span><b>{P.lewat.length} tugas lewat tenggat</b><small>Dihitung 0 sampai kamu minta susulan ke {guruSaya(store)}</small></span><Ik n="kanan" u={20} /></button>}
        </div>
        <KartuPasang />
        <div className="a-dua-benda">
          <button type="button" onClick={e => { B(e.currentTarget.querySelector('img')).set({ s: 1.3, r: -7 }).ke({ s: 1, r: 0 }, 'riang'); setApi(true); }}><img src={apiGambar(st.streak || 0)} alt="" className={st.streak ? '' : 'a-padam'} /><span><b>{st.streak || 0}</b><small>tugas tepat waktu beruntun</small></span></button>
          <button type="button" onClick={() => navigate('profil')}><img src={L.gambar} alt="" style={{ width: 58, height: 58 }} /><span><b style={{ fontSize: '1.125rem' }}>{L.name}</b><small>{L.lanjut ? `${ribu(L.sisa)} EXP lagi naik tingkat` : 'Tingkat tertinggi'}</small></span></button>
        </div>
        {lab && <><Bagian judul={labBuka[0] ? 'Lab yang dibuka' : 'Lab 3D'} aksi={labs.length > 1 ? 'Semua lab' : undefined} onAksi={() => navigate('latihan-mandiri')} /><button type="button" className="a-poster" data-tumbuh="" onClick={() => navigate('lab', { materiId: lab.id })}><img src={aset(LAB_GAMBAR[lab.labId] || 'lab-troli')} alt="" draggable="false" /><span className="a-main"><Ik n="main" u={21} /></span><span className="a-kata"><b>{lab.judul}</b><small>{cariLab(lab.labId).topik}</small></span></button></>}
        {kls && kls.total > 1 && <><Bagian judul="Satu kelas" /><div className="a-target"><p>Tiap bulatan satu temanmu yang sudah mengumpulkan {dekat.t.judul}.</p><div className="a-bintik" ref={bintik} aria-hidden="true">{kls.siswa.map(s => <i key={s.id} className={`${kls.sudah.has(s.id) ? 'a-nyala' : ''} ${s.id === user.id ? 'a-aku' : ''}`} />)}</div><p><b style={{ color: 'var(--tinta)' }}>{kls.n} dari {kls.total}</b> sudah masuk. {kls.sudah.has(user.id) ? 'Termasuk kamu.' : 'Bulatanmu yang bergaris.'}</p></div></>}
      </div>
      {kabar && <LembarKabar isi={kabarIsi} buang={id => setLihat({ buang: [...(lihat.buang || []), id].slice(-80) })} onTutup={() => setKabar(false)} />}
      {api && <LembarApi n={st.streak || 0} onTutup={() => setApi(false)} />}
    </div>
  );
}

const JENJANG_API = [[5, 'Lima tugas'], [10, 'Api Kristal Cyan'], [20, 'Dua puluh tugas'], [30, 'Tiga puluh tugas'], [50, 'Lima puluh tugas']];
export function LembarApi({ n, onTutup }) {
  const img = useRef(null), ke = JENJANG_API.find(([x]) => x > n) || [n + 10], dari = [...JENJANG_API].reverse().find(([x]) => x <= n)?.[0] || 0;
  useEffect(() => { B(img.current).set({ s: .4, y: 40 }).ke({ s: 1, y: 0 }, 'riang'); }, []);
  return <Lembar onTutup={onTutup}>{({ tutup }) => <div className="a-pin"><img ref={img} src={apiGambar(n)} alt="" width="150" className={n ? '' : 'a-padam'} style={{ margin: '6px auto 0' }} /><h2>{n ? `${n} beruntun` : 'Apinya sedang padam'}</h2><p>{n ? `${n} tugas berturut-turut kamu kumpulkan tepat waktu. ${n < 10 ? 'Di tugas ke-10 apinya berubah jadi cyan.' : `Berikutnya di tugas ke-${ke[0]}.`}` : 'Kumpulkan satu tugas sebelum tenggatnya dan Api Kristal menyala lagi.'}</p><Lajur isi={(n - dari) / Math.max(1, ke[0] - dari)} style={{ width: '100%' }} /><Tmb gaya="lembut lebar" onClick={() => tutup()} style={{ marginTop: 8 }}>Tutup</Tmb></div>}</Lembar>;
}
