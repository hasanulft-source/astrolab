// Orang tua: surat izin. Harinya ditarik di kalender, suratnya menulis dirinya sendiri, lalu dilipat dan terbang ke guru.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { B, Bunyi, Nilai, getar, jeda, muncul, tenang } from '../pegas';
import { Tanya, useRangka } from '../rangka';
import { Bagian, Baris, Kepala, Tmb, Ubin, bedaHari, dekat, guruSaya, jamTulis, tulisTgl, useKini } from '../dasar';
import { Ik } from '../ikon';
import { Kalender } from '../bersama/kalender';
import { Kertas } from '../bersama/surat';
import { dariIso, isoTgl } from '../../utils/jadwal';
import { JENIS_IZIN, hariSekolah, panggilanAnak, tulisRentang } from '../../utils/ortu-store';
import { withTimeout } from '../../utils/helpers';

const tambah = (iso, n) => { const d = dariIso(iso); d.setDate(d.getDate() + n); return isoTgl(d); };
// Sesudah jam 9 pagi biasanya yang dimaksud hari sekolah berikutnya
export function hariBawaan(kini, sabtu) { let t = isoTgl(kini); if (new Date(kini).getHours() >= 9) t = tambah(t, 1); for (let i = 0; i < 3; i++) { const w = dariIso(t).getDay(); if (w && (w < 6 || sabtu)) break; t = tambah(t, 1); } return t; }

// Kertas dilipat tiga: bagian bawah naik, bagian atas turun menutupnya, lalu terbang
function Lipatan({ d, H, habis }) {
  const el = useRef(null);
  useLayoutEffect(() => {
    const W = el.current, [p1, p0, p2] = W.children, lipat = (e, k) => { const n = new Nilai(0, v => { e.style.transform = `perspective(1100px) rotateX(${v * k}deg)`; e.style.filter = `brightness(${(1 - Math.abs(Math.sin(v * Math.PI)) * .16 - (v > .5 ? .035 : 0)).toFixed(3)})`; e.firstElementChild.style.opacity = v > .5 ? 0 : 1; }); n.ambang = .004; n.set(0); return n; };
    let hidup = true; (async () => {
      if (tenang()) { await jeda(150); return habis(); } void p1; p2.style.zIndex = 2; p0.style.zIndex = 3; const bawah = lipat(p2, 178), atas = lipat(p0, -178);
      getar(8); await bawah.ke(1, 'lembut'); if (!hidup) return; getar(8); await atas.ke(1, 'lembut'); if (!hidup) return; Bunyi.letup(); getar([8, 30, 14]); await B(W).ke({ s: .82, y: 20 }, 'cepat'); B(W).ke({ y: -620, x: 120, r: 16, s: .3 }, 'layar'); await jeda(420); if (hidup) habis();
    })();
    return () => { hidup = false; };
  }, []);
  const s = H / 3;
  return <div className="a-lipatan" ref={el} style={{ height: H }} aria-hidden="true">{[1, 0, 2].map(i => <div key={i} style={{ top: i * s, height: s + .5, borderRadius: i === 0 ? '26px 26px 0 0' : i === 2 ? '0 0 26px 26px' : 0, transformOrigin: `50% ${i === 0 ? '100%' : '0'}` }}><Kertas d={d} style={{ top: -i * s, height: H }} /></div>)}</div>;
}

function Tulis({ O, kini, onMulai, onTerkirim, onBatal }) {
  const R = useRangka(), sabtu = Object.values(O.kelas.jadwal || {}).some(s => s.hari === 6), awal = useRef(null); awal.current ||= hariBawaan(kini, sabtu);
  const [[a, z], setR] = useState([awal.current, awal.current]), [jenis, setJenis] = useState('sakit'), [ket, setKet] = useState(''), [terbang, setTerbang] = useState(0), [sibuk, setSibuk] = useState(false), kertas = useRef(null), lamaEl = useRef(null), hasil = useRef(null);
  const guru = guruSaya(O), n = hariSekolah(a, z, sabtu), d = { izin: { dari: a, sampai: z, jenis, ket: ket.trim() }, anak: O.profil, guru: { nama: O.fbGuru.nama, panggilan: O.fbGuru.namaDisplay, mapel: O.fbGuru.mapel }, wali: O.kelas.wali, rombel: O.kelas.rombel || O.profil.jenjang, diri: O.milik.diri };
  useEffect(() => { if (lamaEl.current && !tenang()) B(lamaEl.current).set({ s: 1.25 }).ke({ s: 1 }, 'lenting'); }, [n]);
  const ganti = k => { setJenis(k); getar(6); if (kertas.current && !tenang()) B(kertas.current).set({ y: 6 }).ke({ y: 0 }, 'lenting'); };
  // Suratnya benar-benar dikirim dulu; terbangnya baru dimulai sesudah server menerima
  const kirim = async () => {
    if (!n) return R.kabari('Harinya libur semua', { sub: 'Pilih hari sekolah', ikon: 'seru', w: 'amber' }); setSibuk(true); onMulai();
    try { hasil.current = await withTimeout(O.kirimIzin({ dari: a, sampai: z, jenis, ket })); } catch { setSibuk(false); return R.kabari('Suratnya belum terkirim', { sub: 'Cek internet, lalu coba lagi', ikon: 'seru', w: 'karang' }); }
    kertas.current?.scrollIntoView({ block: 'center', behavior: tenang() ? 'auto' : 'smooth' }); if (!tenang()) await jeda(260); setTerbang(kertas.current?.offsetHeight || 240);
  };
  return <><Kepala judul="Izin" sub="Tarik di kalender untuk memilih harinya." kanan={onBatal && <Tmb gaya="polos kecil" onClick={onBatal}>Batal</Tmb>} />
    <Kalender nilai={[a, z]} min={tambah(isoTgl(kini), -7)} maks={tambah(isoTgl(kini), 60)} tarik ubah={(x, y) => setR([x, y])} />
    <p className="a-rentang-izin"><b>{tulisRentang(a, z)}</b><span ref={lamaEl}>{n ? `${n} hari sekolah` : 'hari libur'}</span></p>
    <Bagian judul="Alasan" /><div className="a-pilih-chip a-pilih-alasan">{Object.entries(JENIS_IZIN).map(([k, t]) => <button type="button" key={k} aria-pressed={jenis === k} onClick={() => ganti(k)}>{t}</button>)}</div>
    <label className="a-medan"><textarea className="a-isian" rows={2} maxLength={300} value={ket} onChange={e => setKet(e.target.value)} placeholder={jenis === 'sakit' ? 'Tambahan, misalnya: demam sejak semalam' : 'Tambahan, boleh dikosongkan'} aria-label="Tambahan untuk surat" /></label>
    <div className="a-surat" style={terbang ? { height: terbang } : undefined}>{terbang ? <Lipatan d={d} H={terbang} habis={() => onTerkirim(hasil.current)} /> : <Kertas d={d} refKertas={kertas} />}</div>
    <div className="a-isi-kaki" style={{ paddingTop: 14 }}><Tmb gaya="utama lebar" disabled={sibuk} onClick={kirim}>{sibuk ? 'Mengirim' : `Kirim ke ${guru}`}</Tmb>{!O.kelas.wali && <p className="a-kecil-abu">{guru} guru {O.fbGuru.mapel?.split(/\s*&\s*/)[0] || 'IPA'} di kelas ini. Kabari juga wali kelasnya.</p>}</div></>;
}

const IKON = { sakit: ['suhu', 'amber'], keluarga: ['keluarga', 'langit'], lain: ['izin', 'langit'] };
function Status({ x, O, kini, baru, onLain }) {
  const R = useRangka(), el = useRef(null), cek = useRef(null), lalu = useRef(!!x.dibaca), [batal, setBatal] = useState(false), guru = guruSaya(O), nama = panggilanAnak(O.profil), t = d => `${bedaHari(d, kini) === 0 ? 'Hari ini' : dekat(d, kini)[0].toUpperCase() + dekat(d, kini).slice(1)} ${jamTulis(d)}`;
  useLayoutEffect(() => { if (baru && el.current && !tenang()) B(el.current).set({ y: 40, o: 0 }).ke({ y: 0, o: 1 }, 'lenting'); }, []);
  useEffect(() => { if (x.dibaca && !lalu.current && cek.current) { lalu.current = true; if (!tenang()) B(cek.current).set({ s: .4 }).ke({ s: 1 }, 'riang'); getar(8); } }, [x.dibaca]);
  return <><div className="a-senyap a-status-izin" ref={el}><Ubin n={IKON[x.jenis]?.[0] || 'izin'} w={IKON[x.jenis]?.[1] || 'langit'} u={92} /><h3>{nama} {x.jenis === 'sakit' ? 'sakit' : 'izin'}, {tulisRentang(x.dari, x.sampai)}</h3><p>{x.jenis === 'sakit' ? 'Semoga lekas sembuh. ' : ''}{guru} melihat surat ini saat mengabsen, jadi {nama} tidak dicatat tanpa kabar.</p></div>
    <div className="a-langkah-izin"><div className="a-baris a-sudah" style={{ '--sela': '46px' }}><span className="a-kotak-cek"><Ik n="cek" u={17} /></span><span><b>Terkirim</b><small>{t(x.t)}</small></span><span /></div><div className={'a-baris' + (x.dibaca ? ' a-sudah' : '')} style={{ '--sela': '46px' }}><span className="a-kotak-cek" ref={cek}><Ik n="cek" u={17} /></span><span><b>Dibaca {guru}</b><small>{x.dibaca ? t(x.dibaca) : 'Menunggu'}</small></span><span /></div></div>
    <div className="a-isi-kaki"><Tmb gaya="lembut lebar" onClick={onLain}>Buat surat lain</Tmb>{!x.dibaca && <Tmb gaya="polos lebar" onClick={() => setBatal(true)}>Tarik kembali surat ini</Tmb>}</div>
    {batal && <Tanya judul="Tarik kembali suratnya?" ket={`${guru} belum membacanya, jadi suratnya bisa dihapus.`} ya="Tarik kembali" bahaya onTutup={() => setBatal(false)} onYa={async () => { try { await withTimeout(O.batalIzin(x.k)); R.kabari('Suratnya sudah ditarik', { ikon: 'izin', w: 'langit' }); } catch { R.kabari('Belum bisa ditarik', { sub: 'Mungkin baru saja dibaca', ikon: 'seru', w: 'karang' }); } }} />}</>;
}

const sibuk = (O, sejak) => O.izin.some(x => x.t >= sejak);
export function Izin({ O }) {
  const kini = useKini(30000), R = useRangka(), hariIni = isoTgl(kini), jalan = O.izin.filter(x => x.sampai >= hariIni || kini - x.t < 86400000).sort((a, b) => b.t - a.t)[0], [mode, setMode] = useState(null), [baruK, setBaruK] = useState(null), [sejak, setSejak] = useState(Date.now), lama = useRef(null);
  const tulis = mode === 'tulis' || (!jalan && mode !== 'status'), tampil = (baruK && O.izin.find(x => x.k === baruK)) || jalan, sisa = O.izin.filter(x => (tulis ? x.t < sejak : x.k !== tampil?.k)); // yang sedang terbang belum masuk daftar
  useEffect(() => { if (lama.current && !tenang()) muncul([...lama.current.children].slice(0, 6), { dari: { y: 14, o: 0 }, selang: 24 }); }, []);
  return <div className="a-gulir"><div className="a-kolom a-kolom-izin">
    {tulis || !tampil ? <Tulis O={O} kini={kini} onMulai={() => { setSejak(Date.now()); setMode('tulis'); }} onBatal={jalan && !sibuk(O, sejak) ? () => setMode(null) : undefined} onTerkirim={k => { setBaruK(k); setMode('status'); R.kabari('Surat terkirim', { sub: `Sampai di ${guruSaya(O)}`, ikon: 'izin', w: 'langit' }); }} /> : <><Kepala judul="Izin" /><Status key={tampil.k} x={tampil} O={O} kini={kini} baru={tampil.k === baruK} onLain={() => { setBaruK(null); setSejak(Date.now()); setMode('tulis'); }} /></>}
    {sisa.length > 0 && <><Bagian judul="Surat sebelumnya" /><div ref={lama}>{sisa.slice(0, 12).map(x => <Baris key={x.k} sela={60} kiri={<Ubin n={IKON[x.jenis]?.[0] || 'izin'} w={IKON[x.jenis]?.[1] || 'langit'} />} judul={tulisRentang(x.dari, x.sampai)} ket={`${JENIS_IZIN[x.jenis] || 'Izin'}. ${x.dibaca ? `Dibaca ${dekat(x.dibaca, kini)}` : `Dikirim ${tulisTgl(x.t)}, belum dibaca`}`} />)}</div></>}
  </div></div>;
}

