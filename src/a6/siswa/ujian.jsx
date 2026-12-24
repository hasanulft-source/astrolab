// Ruang ujian siswa. Aturan simpan, pengawasan, detak, dan pengumpulan otomatisnya sama persis dengan versi lama (pages/ujian.jsx);
// yang baru hanya tampilannya.
import { useEffect, useMemo, useRef, useState } from 'react';
import { B, Bunyi, getar, guling, muncul } from '../pegas';
import { Lembar, useRangka } from '../rangka';
import { Bulat, Cap, CincinIsi, Ganti, Lajur, Maskot, Tmb, TombolTahan, jamTulis } from '../dasar';
import { Ik } from '../ikon';
import { Soal } from '../soal/main';
import { susunUntukSiswa, terjawab } from '../../utils/ujian-nilai';
import { withTimeout } from '../../utils/helpers';

const dua = n => String(n).padStart(2, '0');
export const sisaTulis = ms => { const s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? `${h}.${dua(m)}.${dua(s % 60)}` : `${dua(m)}.${dua(s % 60)}`; };
export function useDetik(store, jalan = true) { // jam server, supaya jam perangkat yang salah tidak berpengaruh
  const S = useRef(store); S.current = store; const [now, setNow] = useState(() => store.waktuServer());
  useEffect(() => { if (!jalan) return; setNow(S.current.waktuServer()); const t = setInterval(() => setNow(S.current.waktuServer()), 1000); return () => clearInterval(t); }, [jalan]); return now;
}
const layarPenuh = () => document.fullscreenElement || document.webkitFullscreenElement || null, bisaPenuh = () => !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
async function masukPenuh() { const e = document.documentElement; try { if (e.requestFullscreen) await e.requestFullscreen({ navigationUI: 'hide' }); else e.webkitRequestFullscreen?.(); } catch { /* iPhone tidak punya layar penuh: pengawasannya tetap jalan */ } }
function keluarPenuh() { try { if (layarPenuh()) (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch { /* abaikan */ } }
const NAMA = { pg: 'pilih satu', tf: 'benar atau salah' };

const Layar = ({ children, gelap = true }) => <div className={'a-layar-ujian' + (gelap ? '' : ' a-terang')} data-atas={gelap ? 'gelap' : undefined}><div>{children}</div></div>;
export function Ujian({ user, store }) {
  const R = useRangka(), u = store.getUjianSaya(), j = store.getJawabanUjianSaya(), hasil = store.getHasilUjianSaya(), now = useDetik(store, !!u), S = useRef(store), oto = useRef(false); S.current = store;
  const mulai = !!j?.mulaiAt, kumpul = !!j?.submittedAt, habis = !!u && (u.status === 'selesai' || (u.berakhirAt && now >= u.berakhirAt)), kerja = !!u && mulai && !kumpul && !habis;
  useEffect(() => { // waktu habis atau diakhiri guru: kumpulkan otomatis sekali, setelah dicek ulang dengan jam server
    if (!u || !mulai || kumpul || !habis || oto.current) return; const t = setTimeout(() => { const x = S.current.getUjianSaya(), benar = x && (x.status === 'selesai' || (x.berakhirAt && S.current.waktuServer() >= x.berakhirAt)); if (!benar || oto.current) return; oto.current = true; S.current.kumpulkanUjian('waktu habis').catch(() => {}); }, 3000); return () => clearTimeout(t);
  }, [u?.id, mulai, kumpul, habis]);
  useEffect(() => { if (!kerja) keluarPenuh(); }, [kerja]);
  const pulang = <Tmb gaya="lembut lebar" onClick={() => R.kembali()}>Kembali</Tmb>;
  if (!u) return <Layar><Maskot l={140} /><h1>Tidak ada ujian</h1><p>Belum ada ujian yang berjalan untuk kelasmu.</p>{pulang}</Layar>;
  if (j === null) return <Layar><p role="status">Menyiapkan ruang ujian</p></Layar>;
  if (kumpul || (mulai && habis)) return <Selesai u={u} j={j} hasil={hasil} habis={!kumpul} pulang={pulang} />;
  if (!mulai && habis) return <Layar><Maskot raut="sedih" l={140} /><h1>{u.judul}</h1><p>Ujian ini sudah ditutup dan kamu belum sempat mengerjakannya. Temui gurumu.</p>{pulang}</Layar>;
  return mulai ? <Mengerjakan key={u.id} u={u} j={j} user={user} store={store} now={now} /> : <Lobi u={u} store={store} now={now} pulang={pulang} />;
}
function Lobi({ u, store, now, pulang }) {
  const [sibuk, setSibuk] = useState(false), [galat, setGalat] = useState(''), sisa = (u.berakhirAt || 0) - now, el = useRef(null);
  useEffect(() => { muncul([...el.current.children], { dari: { y: 22, o: 0 }, selang: 60 }); }, []);
  const mulai = async () => { setSibuk(true); setGalat(''); await masukPenuh(); try { await withTimeout(store.mulaiKerjakanUjian()); } catch (e) { keluarPenuh(); setGalat(e?.message || 'Belum bisa mulai. Coba lagi.'); } setSibuk(false); };
  return <Layar><CincinIsi u={196} tebal={12} w="var(--amber)" isi={Math.min(1, sisa / ((Number(u.durasi) || 60) * 60000))} dalam={<span className="a-ujian-angka"><b>{sisaTulis(sisa)}</b><small>sisa waktu</small></span>} /><Cap w="gelap">{u.mapel}, {(u.soal || []).length} soal</Cap><h1>{u.judul}</h1>
    <ul className="a-janji" ref={el}><li><Ik n="besar" u={22} />Layarnya jadi penuh. Tetap di sini sampai selesai.</li><li><Ik n="tutupmata" u={22} />Pindah aplikasi langsung diketahui gurumu.</li><li><Ik n="simpan" u={22} />Jawabanmu tersimpan sendiri tiap kali kamu memilih.</li><li><Ik n="luring" u={22} />Internet putus? Jangan tutup. Jawabanmu terkirim begitu tersambung.</li></ul>
    {galat && <p className="a-galat-ujian" role="alert">{galat}</p>}<Tmb gaya="utama lebar" disabled={sibuk} onClick={mulai}>{sibuk ? 'Menyiapkan' : 'Mulai mengerjakan'}</Tmb>{pulang}</Layar>;
}

function Mengerjakan({ u, j, user, store, now }) {
  const R = useRangka(), S = useRef(store); S.current = store; const susunan = useMemo(() => susunUntukSiswa(u, user.id), [u.id, user.id, (u.soal || []).length, u.acakSoal, u.acakOpsi]), N = susunan.length, LS = `astrolab.ujian.${u.id}.${user.id}`;
  const [J, setJ] = useState({}), [ragu, setRagu] = useState({}), [i, setI] = useState(0), [arah, setArah] = useState(1), [simpan, setSimpan] = useState('ok'), [periksa, setPeriksa] = useState(false), [kirimkan, setKirimkan] = useState(false), [penuh, setPenuh] = useState(!!layarPenuh()), [pernah, setPernah] = useState(!!layarPenuh()), [keluar, setKeluar] = useState(0), siap = useRef(false), Jr = useRef(J), Rr = useRef(ragu), pernahR = useRef(!!layarPenuh());
  const lokal = (a, r, k) => { try { localStorage.setItem(LS, JSON.stringify({ answers: a, ragu: r, idx: k, t: S.current.waktuServer() })); } catch { /* penyimpanan penuh: server tetap menyimpan */ } };
  const kirim = (id, v) => { setSimpan('proses'); let beres = false; const t = setTimeout(() => { if (!beres) setSimpan('lambat'); }, 4000); S.current.simpanJawabanUjian(id, v).then(() => { beres = true; clearTimeout(t); setSimpan('ok'); }, () => { beres = true; clearTimeout(t); setSimpan('gagal'); }); };
  useEffect(() => { // gabungkan cermin di perangkat dengan yang ada di server; yang lebih baru menang, dan yang belum terkirim dikirim ulang
    if (siap.current) return; siap.current = true; let l = {}; try { l = JSON.parse(localStorage.getItem(LS) || '{}'); } catch { /* rusak: abaikan */ } const s = j.answers || {}, baru = l.t && (!j.hb || l.t > j.hb), g = baru ? { ...s, ...(l.answers || {}) } : { ...(l.answers || {}), ...s }; Jr.current = g; setJ(g); Rr.current = l.ragu || {}; setRagu(l.ragu || {}); if (Number.isInteger(l.idx) && l.idx >= 0 && l.idx < N) setI(l.idx); if (baru) Object.entries(l.answers || {}).forEach(([k, v]) => { if (JSON.stringify(s[k]) !== JSON.stringify(v)) kirim(k, v); });
  }, []);
  const pilih = (id, v) => { const n = { ...Jr.current, [id]: v }; Jr.current = n; setJ(n); lokal(n, Rr.current, i); kirim(id, v); }, pindah = (k, a = Math.sign(k - i) || 1) => { const n = Math.max(0, Math.min(N - 1, k)); setArah(a); setI(n); setPeriksa(false); lokal(Jr.current, Rr.current, n); }, tandai = (id, e) => { const n = { ...Rr.current, [id]: !Rr.current[id] }; Rr.current = n; setRagu(n); lokal(Jr.current, n, i); B(e.currentTarget).set({ r: -26 }).ke({ r: 0 }, 'riang'); };
  useEffect(() => { // pengawasan
    let pergi = null, catat = false, tm = null; const keluarDari = sebab => { if (pergi) return; pergi = Date.now(); catat = false; tm = setTimeout(() => { catat = true; S.current.catatLogUjian('keluar', { sebab }); setKeluar(n => n + 1); }, 2000); }, kembali = () => { if (!pergi) return; clearTimeout(tm); if (catat) S.current.catatLogUjian('kembali', { durasi: Date.now() - pergi }); pergi = null; };
    const vis = () => (document.visibilityState === 'hidden' ? keluarDari('pindah aplikasi/tab') : kembali()), blur = () => keluarDari('jendela lain'), fokus = () => { if (document.visibilityState === 'visible') kembali(); }, fs = () => { const di = !!layarPenuh(); setPenuh(di); if (di) { pernahR.current = true; setPernah(true); } else if (pernahR.current) S.current.catatLogUjian('layar_penuh'); }, blokir = e => e.preventDefault(), tahan = e => { e.preventDefault(); e.returnValue = ''; }, B_ = ['contextmenu', 'copy', 'cut', 'paste', 'dragstart'];
    document.addEventListener('visibilitychange', vis); window.addEventListener('blur', blur); window.addEventListener('focus', fokus); document.addEventListener('fullscreenchange', fs); document.addEventListener('webkitfullscreenchange', fs); B_.forEach(x => document.addEventListener(x, blokir)); window.addEventListener('beforeunload', tahan); const hb = setInterval(() => { if (document.visibilityState === 'visible') S.current.detakUjian().catch(() => {}); }, 20000);
    return () => { document.removeEventListener('visibilitychange', vis); window.removeEventListener('blur', blur); window.removeEventListener('focus', fokus); document.removeEventListener('fullscreenchange', fs); document.removeEventListener('webkitfullscreenchange', fs); B_.forEach(x => document.removeEventListener(x, blokir)); window.removeEventListener('beforeunload', tahan); clearInterval(hb); clearTimeout(tm); };
  }, []);
  useEffect(() => { if (keluar) { getar([60, 80, 60]); Bunyi.salah(); } }, [keluar]);
  const kumpulkan = async () => { setKirimkan(true); try { await withTimeout(S.current.kumpulkanUjian('siswa')); try { localStorage.removeItem(LS); } catch { /* abaikan */ } } catch (e) { R.kabari('Belum terkumpul', { sub: e?.message || 'Periksa internet, lalu coba lagi', ikon: 'seru', w: 'karang', lama: 7000 }); } setKirimkan(false); };
  const { soal: s, urutOpsi } = susunan[i] || {}; if (!s) return null; const isi = susunan.filter(x => terjawab(J[x.soal.id])).length, belum = susunan.map((x, k) => (terjawab(J[x.soal.id]) ? null : k)).filter(k => k !== null), nR = susunan.filter(x => ragu[x.soal.id]).length, sisa = (u.berakhirAt || 0) - now, v = J[s.id];
  // Urutan pilihan diacak per siswa; yang disimpan tetap nomor aslinya
  const urut = s.type === 'tf' ? [0, 1] : urutOpsi || [], q = { ...s, type: s.type === 'komplex' ? 'komplex' : 'pg', opsi: s.type === 'tf' ? ['Benar', 'Salah'] : urut.map(a => s.opsi[a]), jawaban: null }, jt = !terjawab(v) ? undefined : s.type === 'komplex' ? v.map(Number).map(a => urut.indexOf(a)).filter(a => a >= 0) : urut.indexOf(Number(v)), ubah = x => pilih(s.id, s.type === 'komplex' ? (x || []).map(k => urut[k]).sort((a, b) => a - b) : urut[x]);
  return <div className="a-kuis a-kuis-ujian" onCopy={e => e.preventDefault()}>
    <div className="a-atas-ujian" data-atas="gelap"><button type="button" onClick={() => setPeriksa(true)} aria-label="Lihat semua soal"><Ik n="kisi" u={22} /></button><div><span><b>{isi} dari {N}</b> terjawab</span><Lajur isi={isi / N} pegas="lembut" /></div><span className={'a-jam-ujian' + (sisa < 300000 ? ' a-genting' : '')} role="timer" aria-label={`Sisa waktu ${sisaTulis(sisa)}`}>{sisaTulis(sisa)}</span></div>
    {keluar > 0 ? <p className="a-pita-ujian" data-w="karang" role="alert"><Ik n="peringatan" u={18} />Kamu keluar layar {keluar} kali. Gurumu sudah menerima tandanya.</p> : simpan !== 'ok' && simpan !== 'proses' ? <p className="a-pita-ujian" data-w="amber" role="status"><Ik n="luring" u={18} />{simpan === 'lambat' ? 'Internet lambat. Jangan tutup layar ini.' : 'Belum tersimpan di server. Jawabanmu aman di perangkat ini.'}</p> : null}
    <Ganti kunci={i} arah={arah} className="a-soal"><Soal key={s.id} q={q} j={jt} ubah={ubah} ke={`Soal ${i + 1} dari ${N}${s.type === 'komplex' ? '' : ', ' + (NAMA[s.type] || '')}`} benih={user.id} /></Ganti>
    <div className="a-kuis-bawah"><Bulat n="kembali" u={24} label="Soal sebelumnya" className="a-isi-lembut a-52" disabled={!i} onClick={() => pindah(i - 1, -1)} /><Bulat n="bendera" label={ragu[s.id] ? 'Hapus tanda ragu' : 'Tandai ragu'} className={'a-isi-lembut a-52' + (ragu[s.id] ? ' a-ragu' : '')} aria-pressed={!!ragu[s.id]} onClick={e => tandai(s.id, e)} /><Tmb gaya={terjawab(v) ? 'utama' : 'lembut'} onClick={() => (i < N - 1 ? pindah(i + 1, 1) : setPeriksa(true))}>{i < N - 1 ? (terjawab(v) ? 'Lanjut' : 'Lewati dulu') : 'Periksa semua'}</Tmb></div>
    {pernah && bisaPenuh() && !penuh && <div className="a-blokir" role="dialog" aria-modal="true"><Maskot raut="sedih" l={130} /><h2>Kamu keluar dari layar ujian</h2><p>Ini tercatat. Kembali ke layar penuh untuk melanjutkan.</p><Tmb gaya="utama lebar" onClick={masukPenuh}>Kembali ke ujian</Tmb></div>}
    {periksa && <Lembar penuh judul={belum.length ? `${belum.length} soal belum dijawab` : 'Semua soal sudah dijawab'} ket={nR ? `${nR} soal kamu tandai ragu.` : 'Sentuh nomornya kalau mau mengubah jawaban.'} onTutup={() => setPeriksa(false)}>{({ tutup }) => <><div className="a-ringkas-soal a-di-lembar">{susunan.map((x, k) => <button type="button" key={x.soal.id} className={(terjawab(J[x.soal.id]) ? 'a-ada' : 'a-belum') + (ragu[x.soal.id] ? ' a-ditandai' : '') + (k === i ? ' a-kini' : '')} aria-label={`Soal ${k + 1}`} onClick={() => { tutup(); pindah(k); }}>{k + 1}</button>)}</div><div className="a-isi-kaki"><TombolTahan disabled={kirimkan} onTahan={kumpulkan}>{kirimkan ? 'Mengirim' : 'Tahan untuk mengumpulkan'}</TombolTahan><p className="a-kecil-abu a-tengah">Sesudah dikumpulkan, jawabannya tidak bisa diubah lagi.</p></div></>}</Lembar>}
  </div>;
}
function Selesai({ u, j, hasil, habis, pulang }) {
  const n = useRef(null), N = (u.soal || []).length, isi = Object.values(j.answers || {}).filter(terjawab).length, dikunci = j.cara === 'dikunci guru', terbit = u.hasilTerbit && hasil, R = useRangka();
  useEffect(() => { if (!terbit) return; try { localStorage.setItem(`astrolab.ujianDilihat.${u.id}`, '1'); } catch { /* abaikan */ } guling(n.current, hasil.nilai, { lama: 1200 }); if (hasil.nilai >= 70) { const t = setTimeout(() => R.serpih(R.W / 2, R.H * .36, 44, 1.1), 700); return () => clearTimeout(t); } }, [!!terbit]);
  return <Layar><Maskot jenis={terbit && hasil.nilai >= 70 ? 'box_o_lompat' : 'box_o'} raut={dikunci ? 'sedih' : 'senang'} l={150} />{terbit ? <><div className="a-skor" ref={n}>0</div><h1>{hasil.nilai >= 70 ? 'Tuntas' : 'Belum tuntas'}</h1><p>{u.judul}. {hasil.benar} dari {hasil.total} soal betul.</p></> : <><h1>{dikunci ? 'Dihentikan gurumu' : habis || j.cara === 'waktu habis' ? 'Waktunya habis' : 'Sudah terkumpul'}</h1><p>{u.judul}. {isi} dari {N} soal dijawab{j.submittedAt ? `, ${jamTulis(j.submittedAt)}` : ''}. {dikunci ? 'Jawaban yang tersimpan tetap dinilai. Kalau ini keliru, temui gurumu.' : 'Nilainya muncul di sini sesudah gurumu menerbitkannya.'}</p></>}{pulang}</Layar>;
}
