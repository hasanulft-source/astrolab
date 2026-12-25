// Profil siswa: cincin tingkat yang bisa diputar untuk mengintip tingkat lain, lencana 3D, rekap, riwayat, dan lapor.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { B, Bunyi, Nilai, TAU, getar, jepit, kotakDi, muncul, ribu, seret } from '../pegas';
import { Lembar, useRangka } from '../rangka';
import { Bagian, Baris, Bulat, Cap, CincinIsi, Gulir, Kepala, Muka, Saklar, Tmb, Ubin, aset, inisial, tulisTgl, useKini } from '../dasar';
import { Ik } from '../ikon';
import { useSetelan } from '../setelan';
import { LembarSetelan } from '../setelan-lembar';
import { tingkat } from './bersama';
import { useMiring } from './hasil';
import { ALL_BADGES, LEVELS } from '../../utils/level';
import { RekapCerita, daftarRekap } from '../bersama/rekap';
import { withTimeout } from '../../utils/helpers';

// ─── Cincin tingkat ───
export function CakramTingkat({ exp, children, ketRef, asli }) {
  const kv = useRef(null), im = useRef(null), el = useRef(null), L = tingkat(exp), pos = L.id - 1 + L.isi, { malam } = useSetelan(), S = useRef(null);
  useLayoutEffect(() => {
    const k = kv.current, n = new Nilai(pos, () => gambar()), isi = new Nilai(0, () => gambar()); n.ambang = isi.ambang = .002; let pilih = L.id - 1, n0 = 0, a0 = 0, t1 = 0; const nL = LEVELS.length;
    function gambar() {
      const u = k.clientWidth; if (!u) return; const d = Math.min(2.5, devicePixelRatio || 1); if (k.width !== Math.round(u * d)) k.width = k.height = Math.round(u * d); const c = k.getContext('2d'), g = getComputedStyle(k), W = x => g.getPropertyValue(x).trim(), R = u / 2 - 8; c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, u, u); c.translate(u / 2, u / 2); c.lineCap = 'round'; const penuh = S.current.pos * isi.x, am = W('--amber'), al = W('--alur');
      for (let i = 0; i < nL * 5; i++) { const q = i / 5, a = q / nL * TAU, b = i % 20 === 0, s = i % 5 === 0; c.strokeStyle = q < penuh ? am : al; c.lineWidth = b ? 5 : s ? 3.4 : 2; const l = b ? 20 : s ? 14 : 8; c.beginPath(); c.moveTo(Math.sin(a) * R, -Math.cos(a) * R); c.lineTo(Math.sin(a) * (R - l), -Math.cos(a) * (R - l)); c.stroke(); }
      c.rotate(n.x / nL * TAU); c.translate(0, -R + 2); c.fillStyle = W('--petrol-4'); c.beginPath(); c.moveTo(0, 26); c.lineTo(8, 14); c.lineTo(0, -4); c.lineTo(-8, 14); c.closePath(); c.fill();
    }
    S.current = { gambar, pos, n, ke: (p, l) => { S.current.pos = p; S.current.asli = l; pilih = l; n.ke(p, 'riang'); } }; S.current.asli = L.id - 1; const ro = new ResizeObserver(gambar); ro.observe(k); isi.set(0); isi.ke(1, 'berat');
    const lihat = i => { if (i === pilih) return; const x = LEVELS[i], lama = LEVELS[pilih]; pilih = i; getar(5); Bunyi.tik(); if (x.tierId !== lama.tierId && im.current) { im.current.src = aset('tk_' + x.tierId); B(im.current).set({ s: .6, r: (i > pilih ? -1 : 1) * 40 }).ke({ s: 1, r: 0 }, 'riang'); } if (ketRef.current) ketRef.current.textContent = i === S.current.asli ? asli.current : `${x.name}, mulai ${ribu(x.min)} EXP`; };
    const sd = g => { const u = k.clientWidth / 2; return Math.atan2(g.x - u, u - g.y); };
    const lepas = seret(el.current, { sumbu: 'x', akar: k, mulai: s => { clearTimeout(t1); n0 = n.x; a0 = sd({ x: s.x, y: s.y }); }, gerak: g => { let d = sd(g) - a0; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; a0 = sd(g); n0 = jepit(n0 + d / TAU * nL, 0, nL - .01); n.ke(n0, 'sentuh'); lihat(Math.floor(n0)); }, lepas: () => { t1 = setTimeout(() => { n.ke(S.current.pos, 'riang'); lihat(S.current.asli); }, 700); } });
    return () => { clearTimeout(t1); ro.disconnect(); lepas(); };
  }, []);
  useEffect(() => { S.current?.ke(pos, L.id - 1); }, [pos]); useEffect(() => { S.current?.gambar(); }, [malam]);
  return <div className="a-cakram" ref={el} aria-label={`${L.name}, tingkat ${L.id} dari ${LEVELS.length}`}><canvas ref={kv} aria-hidden="true" /><img ref={im} src={L.gambar} alt="" draggable="false" />{children}</div>;
}

// ─── Lencana ───
export function LembarLencana({ b, punya, onTutup, kaki }) {
  const bidang = useRef(null), benda = useRef(null), src = aset('bd_' + b.id);
  useLayoutEffect(() => { B(benda.current).set({ s: .3, ry: -200, y: 50 }).ke({ s: 1, ry: 0, y: 0 }, 'riang'); getar(8); }, []); useMiring(benda, bidang);
  return <Lembar onTutup={onTutup}>{({ tutup }) => <div className="a-pin"><div className="a-bidang" ref={bidang} data-tahan=""><div ref={benda} style={{ position: 'relative' }}><img src={src} alt="" draggable="false" style={punya ? undefined : { filter: 'grayscale(1) contrast(.6) brightness(1.15)', opacity: .5 }} />{punya && <i className="a-kilau" style={{ '--g': `url("${new URL(src, document.baseURI)}")` }} />}</div></div><h2>{b.name}</h2><p>{punya ? `${b.desc}. Milikmu selamanya.` : `Belum terbuka. ${b.desc}.`}</p><Cap w="amber">+{b.poin} poin</Cap>{kaki?.(tutup)}</div>}</Lembar>;
}
export function RakLencana({ punya, semua = true, batas = 99, onPilih }) {
  const ada = punya.map(id => ALL_BADGES.find(b => b.id === id)).filter(Boolean), L = semua ? [...ada, ...ALL_BADGES.filter(b => !punya.includes(b.id))] : ada;
  return <div className="a-lencana">{L.slice(0, batas).map(b => { const p = punya.includes(b.id); return <button type="button" key={b.id} className={p ? '' : 'a-belum'} aria-label={`${b.name}${p ? '' : ', belum terbuka'}`} onClick={() => onPilih(b)}><img src={aset('bd_' + b.id)} alt="" draggable="false" loading="lazy" />{b.name}</button>; })}</div>;
}

// ─── Foto ───
const WARNA = ['#0f7c8b', '#1c5f98', '#b86a00', '#2f7d5b', '#c04a32', '#8a4d6e', '#4a6572', '#07343d'];
export function LembarFoto({ user, store, foto, onTutup }) {
  const R = useRangka(), [sibuk, setSibuk] = useState(false), id = user.uid || user.id;
  const simpan = async (isi, tutup) => { setSibuk(true); try { await withTimeout(store.savePhoto(id, isi)); R.kabari(isi ? 'Foto diganti' : 'Foto dihapus', { ikon: 'foto' }); tutup(); } catch (e) { R.kabari('Foto belum tersimpan', { sub: e?.message || 'Coba lagi sebentar', ikon: 'seru', w: 'karang' }); } finally { setSibuk(false); } };
  const berkas = (e, tutup) => { const f = e.target.files?.[0]; if (!f) return; if (f.size > 8 * 1048576) return R.kabari('Fotonya terlalu besar', { sub: 'Paling besar 8 MB', ikon: 'seru', w: 'karang' }); const r = new FileReader(); r.onload = () => simpan(r.result, tutup); r.readAsDataURL(f); };
  const warna = (c, tutup) => simpan('data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 200 200"><rect width="200" height="200" fill="${c}"/><text x="100" y="128" text-anchor="middle" font-family="Plus Jakarta Sans,Avenir Next,sans-serif" font-weight="700" font-size="78" fill="#fff">${inisial(user.nama)}</text></svg>`))), tutup);
  return <Lembar judul="Foto profil" ket="Pilih warna untuk inisialmu, atau pakai foto." onTutup={onTutup}>{({ tutup }) => <><div className="a-warna-foto">{WARNA.map(c => <button type="button" key={c} disabled={sibuk} style={{ background: c }} aria-label="Warna inisial" onClick={() => warna(c, tutup)}>{inisial(user.nama)}</button>)}</div><div className="a-isi-kaki"><label className={'a-tmb a-utama a-lebar' + (sibuk ? ' a-mati' : '')}><Ik n="foto" u={20} />{sibuk ? 'Menyimpan...' : 'Pilih foto'}<input type="file" accept="image/*" hidden disabled={sibuk} onChange={e => berkas(e, tutup)} /></label>{foto && <Tmb gaya="polos lebar" disabled={sibuk} onClick={() => simpan(null, tutup)}>Hapus foto</Tmb>}</div></>}</Lembar>;
}

// ─── Siapa yang melihat apa. Disimpan di stats milik siswa supaya langsung berlaku di layar teman. ───
// Pilihan orang tua (privasiOrtu) lebih kuat daripada pilihan siswa.
export const terbuka = (store, id, k) => store.getStats(id)?.privasi?.[k] !== false && store.privasiOrtu?.[id]?.[k] !== false;
const PRIVASI = [['foto', 'Foto profil', 'Teman sekelas melihat fotomu'], ['lencana', 'Lencana', 'Teman sekelas melihat lencanamu'], ['posisi', 'Posisi peringkat', 'Teman melihat namamu di luar tiga teratas'], ['aktif', 'Terakhir aktif', 'Teman melihat kapan kamu membuka Astrolab']];
function LembarPrivasi({ user, store, onTutup }) {
  const R = useRangka(), P = store.getStats(user.id)?.privasi || {};
  const ubah = async (k, v) => { try { await withTimeout(store.simpanPrivasi(user.id, k, v)); } catch { R.kabari('Belum tersimpan', { sub: 'Cek internetmu, lalu coba lagi', ikon: 'seru', w: 'karang' }); } };
  return <Lembar judul="Siapa yang melihat apa" ket="Yang kamu matikan tidak ditampilkan ke teman sekelas. Gurumu tetap melihatnya." onTutup={onTutup}>{PRIVASI.map(([k, j, s]) => { const O = store.privasiOrtu?.[user.id]?.[k] === false; return <div key={k} className="a-atur-baris a-tanpa-ubin"><span><b>{j}</b><small>{O ? 'Ditutup orang tuamu' : s}</small></span><Saklar nyala={!O && P[k] !== false} disabled={O} label={j} ubah={v => ubah(k, v)} /></div>; })}<div className="a-isi-kaki"><p className="a-kecil-abu">Astrolab tidak menjual data dan tidak memasang iklan.</p></div></Lembar>;
}

// ─── Lapor kejadian (kelas VII, langsung ke wali kelas) ───
const KATEGORI = [['konflik', 'Konflik dengan teman'], ['bullying', 'Perundungan'], ['sarpras', 'Barang atau ruang rusak'], ['akademik', 'Kesulitan belajar'], ['kesehatan', 'Kesehatan atau kondisi diri'], ['lainnya', 'Lainnya']];
export function LembarLapor({ user, store, onTutup }) {
  const [kat, setKat] = useState(''), [lain, setLain] = useState(''), [isi, setIsi] = useState(''), [sibuk, setSibuk] = useState(false), [beres, setBeres] = useState(false), [galat, setGalat] = useState('');
  const siap = kat && isi.trim().length >= 10 && (kat !== 'lainnya' || lain.trim().length >= 3);
  const kirim = async () => { if (!siap || sibuk) return; setSibuk(true); setGalat(''); try { await store.addReport({ kategori: kat, kategoriLain: kat === 'lainnya' ? lain.trim() : '', deskripsi: isi.trim(), pelaporId: user.id, pelaporNama: user.nama, jenjang: user.jenjang }); setBeres(true); getar(12); Bunyi.benar(); } catch { setGalat('Belum terkirim. Cek internetmu, lalu coba lagi.'); } finally { setSibuk(false); } };
  return <Lembar judul={beres ? undefined : 'Lapor ke wali kelas'} ket={beres ? undefined : 'Hanya wali kelas yang membaca laporan ini.'} onTutup={onTutup}>{({ tutup }) => (beres ? <div className="a-pin"><Ubin n="centang" u={72} /><h2>Sudah diterima</h2><p>Terima kasih sudah bercerita. Namamu hanya diketahui wali kelas dan dirahasiakan saat menindaklanjuti.</p><Tmb gaya="utama lebar" onClick={() => tutup()}>Tutup</Tmb></div> : <>
    <div className="a-pilih-chip" role="group" aria-label="Kategori">{KATEGORI.map(([k, t]) => <button type="button" key={k} aria-pressed={kat === k} onClick={() => setKat(k)}>{t}</button>)}</div>
    {kat === 'lainnya' && <label className="a-medan"><span>Tentang apa?</span><input className="a-isian" value={lain} onChange={e => setLain(e.target.value)} maxLength={60} /></label>}
    <label className="a-medan" style={{ marginTop: 12 }}><span>Ceritakan kejadiannya</span><textarea className="a-isian" rows={5} value={isi} onChange={e => setIsi(e.target.value)} placeholder="Apa yang terjadi, kapan, dan di mana" maxLength={1500} /><small>{isi.trim().length < 10 ? 'Paling sedikit 10 huruf.' : 'Kalau ada yang dalam bahaya sekarang, langsung temui guru terdekat.'}</small></label>
    <div className="a-isi-kaki">{galat && <p className="a-galat" role="alert">{galat}</p>}<Tmb gaya="utama lebar" disabled={!siap || sibuk} onClick={kirim}>{sibuk ? 'Mengirim...' : 'Kirim laporan'}</Tmb></div></>)}</Lembar>;
}

// ─── Perjalanan poin ───
export function GarisPoin({ data }) {
  const el = useRef(null), D = useMemo(() => (data || []).slice(-40), [data]), W = 340, H = 104, maks = Math.max(1, ...D.map(d => d.poin)), min = Math.min(...D.map(d => d.poin));
  const T = D.map((d, i) => [6 + i / Math.max(1, D.length - 1) * (W - 20), H - 10 - (d.poin - min) / (maks - min || 1) * (H - 30)]);
  useLayoutEffect(() => { const p = el.current?.querySelector('.a-jalan'); if (!p) return; const n = new Nilai(1, x => p.setAttribute('stroke-dashoffset', x)); n.ambang = .002; n.set(1); n.ke(0, 'berat'); }, [D.length]);
  if (D.length < 2) return null; const d = 'M' + T.map(t => t.map(x => x.toFixed(1)).join(' ')).join('L');
  return <svg ref={el} className="a-garis-poin" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Poin naik dari ${ribu(D[0].poin)} ke ${ribu(D[D.length - 1].poin)}`}><path d={`${d}L${T[T.length - 1][0]} ${H}L6 ${H}Z`} fill="var(--petrol-l)" opacity=".7" /><path className="a-jalan" d={d} fill="none" stroke="var(--petrol-4)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset="1" /><circle cx={T[T.length - 1][0]} cy={T[T.length - 1][1]} r="6" fill="var(--amber)" stroke="var(--latar)" strokeWidth="3" /></svg>;
}

export function Profil({ user, store, navigate, keluar, push }) {
  const kini = useKini(60000), R = useRangka(), st = store.getStats(user.id), exp = (st.xpBawaan || 0) + (st.poin || 0), L = tingkat(exp), S = store.getSeason?.(), foto = store.getPhoto(user.uid || user.id), punya = store.getBadges(user.id), rekap = daftarRekap(store.getRekapSaya?.());
  const [buka, setBuka] = useState(null), [lc, setLc] = useState(null), [putar, setPutar] = useState(null), [semua, setSemua] = useState(false), ket = useRef(null), asli = useRef(''), rak = useRef(null);
  asli.current = `${L.name}, ${L.lanjut ? `${ribu(L.sisa)} EXP lagi ke ${L.lanjut}` : 'tingkat tertinggi'}`; useEffect(() => { if (ket.current) ket.current.textContent = asli.current; }, [asli.current]);
  const subs = store.getSubs().filter(s => s.siswaId === user.id).sort((a, b) => new Date(b.submittedAt || 0) - new Date(a.submittedAt || 0)), tugas = id => store.getTugas().find(t => t.id === id) || store.getTugasSemua?.().find(t => t.id === id);
  useEffect(() => { const e = rak.current; if (!e || typeof IntersectionObserver !== 'function') return; const io = new IntersectionObserver(x => { if (x[0].isIntersecting) { io.disconnect(); muncul([...e.querySelectorAll('button')].slice(0, 12), { dari: { s: .5, o: 0 }, pegas: 'lenting', selang: 26 }); } }, { threshold: .15 }); io.observe(e); return () => io.disconnect(); }, []);
  return <Gulir>
    <Kepala judul="Profil" kanan={<Bulat n="atur" u={21} label="Setelan" className="a-isi-lembut" onClick={e => { B(e.currentTarget.querySelector('.a-ik')).set({ r: -50 }).ke({ r: 0 }, 'riang'); setBuka('setelan'); }} />} />
    <div className="a-profil-atas"><CakramTingkat exp={exp} ketRef={ket} asli={asli}><button type="button" className="a-foto-saya" aria-label="Ganti foto profil" onClick={() => setBuka('foto')}><Muka nama={user.nama} foto={foto} u={66} /><i><Ik n="pena" u={14} /></i></button></CakramTingkat><h1>{user.nama}</h1><p className="a-ket-lv" ref={ket} aria-live="polite" /></div>
    <div className="a-fakta"><div><b>{ribu(st.poin || 0)}</b><span>{S?.nomor > 1 ? `poin Season ${S.nomor}` : 'poin semester ini'}</span></div><div><b>{st.streak || 0}</b><span>tepat waktu beruntun</span></div><div><b>{st.nilaiRata || '–'}</b><span>rata-rata tugas</span></div></div>
    <Baris kiri={<Ubin n="grafik" />} judul="Rapor perkembangan" ket="Nilai semester dan perkembanganmu" tumbuh onClick={() => navigate('rapor')} />
    {rekap.map(r => <Baris key={r.kunci} kiri={<Ubin n="main" w="amber" />} judul={`Rekap ${r.periode}`} ket={r.gelar ? `Gelarmu ${r.gelar}` : 'Perjalananmu satu semester'} kanan={r.dilihatAt ? undefined : <Cap w="amber">Baru</Cap>} onClick={() => setPutar(r)} />)}
    <Baris kiri={<Ubin n="perisai" w="langit" />} judul="Siapa yang melihat apa" ket="Foto, lencana, posisi, dan terakhir aktif" onClick={() => setBuka('privasi')} />
    {['VII', 'VII-3'].includes(user.jenjang) && <Baris kiri={<Ubin n="bendera" w="karang" />} judul="Lapor ke wali kelas" ket="Hanya wali kelas yang membacanya" onClick={() => setBuka('lapor')} />}
    <Bagian judul={`Lencana, ${punya.length} dari ${ALL_BADGES.length}`} aksi={semua ? 'Ringkas' : 'Semua'} onAksi={() => setSemua(v => !v)} /><div ref={rak}><RakLencana punya={punya} batas={semua ? 99 : 8} onPilih={setLc} /></div>
    {(st.poinHistory || []).length > 1 && <><Bagian judul="Perjalanan poin" /><div className="a-teks-isi"><GarisPoin data={st.poinHistory} /></div></>}
    <Bagian judul="Yang sudah dikerjakan" aksi={subs.length > 5 ? 'Semua' : undefined} onAksi={() => navigate('tugas')} />
    {subs.slice(0, 5).map(s => { const t = tugas(s.tugasId), iv = (s.riwayatIntervensi || []).slice(-1)[0]; return <Baris key={s.tugasId} sela={62} tumbuh={!!t} kiri={<CincinIsi u={48} isi={(s.nilai || 0) / 100} w={s.nilai < 70 ? 'var(--amber)' : undefined} dalam={s.nilai ?? '–'} />} judul={t?.judul || 'Tugas ini sudah dihapus'} ket={`${s.submittedAt ? tulisTgl(s.submittedAt, { pendek: true }) : ''}, ${s.ontime === false ? 'lewat tenggat' : 'tepat waktu'}, +${s.poinDapat || 0} poin${iv ? `. Nilai diubah guru dari ${iv.nilaiSebelum} ke ${iv.nilaiSetelah}: ${iv.alasan}` : ''}`} onClick={t ? () => navigate('tugas-detail', { tugasId: t.id }) : undefined} />; })}
    {!subs.length && <p className="a-catatan-daftar">Belum ada tugas yang kamu kumpulkan.</p>}
    <p className="a-versi">Astrolab Classroom, {tulisTgl(kini, { tahun: true })}</p>
    {buka === 'setelan' && <LembarSetelan keluar={keluar} push={push} onTutup={() => setBuka(null)} />}{buka === 'foto' && <LembarFoto user={user} store={store} foto={foto} onTutup={() => setBuka(null)} />}{buka === 'privasi' && <LembarPrivasi user={user} store={store} onTutup={() => setBuka(null)} />}{buka === 'lapor' && <LembarLapor user={user} store={store} onTutup={() => setBuka(null)} />}
    {lc && <LembarLencana b={lc} punya={punya.includes(lc.id)} onTutup={() => setLc(null)} kaki={punya.includes(lc.id) ? tutup => <Tmb gaya="lembut lebar" style={{ marginTop: 14 }} onClick={() => { tutup(); const r = kotakDi(R.akar.current, R.akar.current); R.serpih(r.w / 2, r.h * .7, 40, 1); }}>Rayakan lagi</Tmb> : undefined} />}
    {putar && <RekapCerita data={putar.data} foto={foto} onTutup={() => { if (!putar.dilihatAt) store.tandaiRekapDilihat?.(putar.kunci).catch(() => {}); setPutar(null); }} />}
  </Gulir>;
}

// Kartu teman di papan peringkat: hanya yang temannya izinkan
export function LembarTeman({ s, store, onTutup, kaki }) {
  const st = store.getStats(s.id), L = tingkat((st.xpBawaan || 0) + (st.poin || 0)), B_ = terbuka(store, s.id, 'lencana') ? store.getBadges(s.id) : null, [lc, setLc] = useState(null);
  return <Lembar onTutup={onTutup}>{({ tutup }) => <><div className="a-pin a-teman-kartu"><Muka nama={s.nama} foto={store.getPhoto(s.id)} u={92} /><h2>{s.nama}</h2><p>{L.name}, peringkat {s.rank}</p><div className="a-dapat a-terang"><span><img src={aset((st.streak || 0) >= 10 ? 'api_cyan' : 'api_amber')} alt="" className={st.streak ? '' : 'a-padam'} />{st.streak || 0} beruntun</span><span><Ik n="ranking" u={20} />{ribu(s.poin || 0)} poin</span></div></div>{B_ && B_.length > 0 && <RakLencana punya={B_} semua={false} onPilih={setLc} />}{kaki?.(tutup)}{lc && <LembarLencana b={lc} punya onTutup={() => setLc(null)} />}</>}</Lembar>;
}
