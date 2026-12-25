// Laporan siswa: usap ke kanan untuk membereskan, ketuk untuk membaca lengkap dan membalas.
import { useEffect, useRef, useState } from 'react';
import { B, Bunyi, Nilai, getar, jepit, karet, lempar, seret } from '../pegas';
import { Ik } from '../ikon';
import { Lembar, Tanya, useLayar, useRangka } from '../rangka';
import { Baris, Cap, Gulir, KepalaPulang, Muka, Sekat, Senyap, Tmb, Ubin, jamTulis, tulisTgl } from '../dasar';
import { withTimeout } from '../../utils/helpers';
import { depan, kata, lamaHari, sapaanGuru } from './bersama';

const HARI_MS = 86400000, JENIS = { konflik: ['orang', 'amber', 'Konflik dengan teman'], bullying: ['perisai', 'karang', 'Perundungan'], sarpras: ['sekolah', 'langit', 'Barang atau ruang rusak'], akademik: ['buku', 'petrol', 'Kesulitan belajar'], kesehatan: ['hati', 'karang', 'Kesehatan atau kondisi diri'], lainnya: ['bendera', 'ungu', 'Lainnya'] }, jenis = r => JENIS[r.kategori] || JENIS.lainnya;
const labelJenis = r => (r.kategori === 'lainnya' && r.kategoriLain ? r.kategoriLain : jenis(r)[2]), PEKA = ['bullying', 'kesehatan', 'konflik'];

export function LaporanGuru({ user, store, navigate }) {
  const { dorong } = useLayar(), R = useRangka(), [i, setI] = useState(0), [buka, setBuka] = useState(null), semua = store.getReports(), jalan = semua.filter(r => r.status !== 'selesai'), beres = semua.filter(r => r.status === 'selesai');
  // Yang peka di atas, lalu yang paling lama menunggu
  const L = i ? [...beres].sort((a, b) => (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0)) : [...jalan].sort((a, b) => (a.status === 'diproses') - (b.status === 'diproses') || (b.kategori === 'bullying') - (a.kategori === 'bullying') || (a.createdAt || 0) - (b.createdAt || 0)), baru = jalan.filter(r => r.status === 'baru').length;
  const bereskan = async r => { try { await withTimeout(store.updateReportStatus(r.id, 'selesai', r.catatanGuru)); R.kabari('Laporan dibereskan', { sub: r.pelaporNama, ikon: 'cekdua', aksi: ['Urungkan', () => store.updateReportStatus(r.id, r.status, r.catatanGuru)] }); } catch (e) { R.kabari('Belum tersimpan', { sub: e?.message, ikon: 'seru', w: 'karang' }); throw e; } };
  const r = buka && semua.find(x => x.id === buka);
  return <><Gulir>{dorong ? <KepalaPulang judul="Laporan siswa" /> : <header className="a-kepala"><div><h1>Laporan siswa</h1></div></header>}
    <div className="a-judul-besar a-rapat"><h1>{i ? `${beres.length || 'Belum ada'} laporan selesai` : baru ? `${kata(baru)} yang perlu dibaca` : jalan.length ? `${kata(jalan.length)} masih diproses` : 'Semua sudah ditangani'}</h1><p>Hanya guru yang bisa membukanya.{!i && jalan.length > 0 && ' Usap ke kanan kalau sudah beres.'}</p></div>
    {semua.length > 0 && <div className="a-dalam-sekat" style={{ paddingTop: 14, paddingBottom: 8 }}><Sekat nama="Status" isi={[`Perlu ditangani${jalan.length ? ` (${jalan.length})` : ''}`, 'Selesai']} nilai={i} ubah={setI} /></div>}
    <div className="a-daftar-lapor">{L.map(r => <BarisLapor key={r.id} r={r} usap={!i} onBuka={() => setBuka(r.id)} onBeres={() => bereskan(r)} />)}</div>
    {!L.length && <Senyap gambar="box_o" raut={i ? 'biasa' : 'senang'} judul={i ? 'Belum ada yang selesai' : 'Tidak ada laporan menunggu'}>{i ? 'Laporan yang kamu bereskan tersimpan di sini.' : 'Laporan baru dari siswa akan muncul di sini.'}</Senyap>}</Gulir>
    {r && <LembarLapor r={r} user={user} store={store} navigate={navigate} onTutup={() => setBuka(null)} />}</>;
}

function BarisLapor({ r, usap, onBuka, onBeres }) {
  const el = useRef(null), f = useRef(onBeres), [ik, w] = jenis(r), n = Math.floor((Date.now() - (r.createdAt || Date.now())) / HARI_MS); f.current = onBeres;
  useEffect(() => {
    if (!usap) return; const u = el.current, b = u.querySelector('.a-baris'), l = u.querySelector('.a-usap-latar'), i = l.querySelector('.a-ik'); let lewat = false, pergi = false;
    const buang = v => { pergi = true; getar([8, 30, 8]); Bunyi.benar(); B(b).ke({ x: u.offsetWidth + 20 }, 'lembut', { x: v || 900 }); const h0 = u.offsetHeight, n = new Nilai(h0, h => { u.style.height = Math.max(0, h) + 'px'; }); n.set(h0); setTimeout(() => n.ke(0, 'lembut').then(() => f.current().catch(() => { pergi = false; u.style.height = ''; B(b).ke({ x: 0 }, 'lembut'); l.style.opacity = 0; })), 170); };
    const lepas = seret(b, { sumbu: 'x', akar: u, saring: e => !pergi && e.clientX - u.getBoundingClientRect().left > 34, gerak: g => { const x = g.dx > 0 ? g.dx : karet(g.dx, 40); B(b).set({ x }); const s = x > 120; l.style.opacity = jepit(x / 60, 0, 1); if (s !== lewat) { lewat = s; getar(10); B(i).set({ s: s ? .6 : 1.3 }).ke({ s: s ? 1.25 : 1 }, 'riang'); } }, lepas: g => { if (g.dx + lempar(g.vx) * .5 > 150 && !g.batal) buang(g.vx); else { B(b).ke({ x: 0 }, 'lenting', { x: g.vx }); l.style.opacity = 0; } lewat = false; } });
    return lepas;
  }, [usap]);
  return <div className="a-lapor" ref={el}>{usap && <span className="a-usap-latar"><Ik n="cekdua" u={24} />Beres</span>}<Baris sela={60} kiri={<Ubin n={ik} w={w} />} judul={<span className="a-dua-baris">{r.deskripsi}</span>} ket={`${r.pelaporNama || 'Siswa'}, ${lamaHari(r.createdAt)}. ${labelJenis(r)}`} kanan={r.status === 'diproses' ? <Cap w="langit">Diproses</Cap> : r.status === 'baru' && r.kategori === 'bullying' ? <Cap w="karang">Penting</Cap> : r.status === 'baru' && n >= 3 ? <Cap w="amber">{n} hari</Cap> : undefined} onClick={onBuka} style={{ touchAction: 'pan-y' }} /></div>;
}

function LembarLapor({ r, user, store, navigate, onTutup }) {
  const R = useRangka(), s = store.getAllSiswa().find(x => x.id === r.pelaporId) || { id: r.pelaporId, nama: r.pelaporNama || 'Siswa' }, sapa = sapaanGuru(store), peka = PEKA.includes(r.kategori), tk = useRef(null);
  const [selesai] = useState(r.status === 'selesai'); // seperti saat dibuka, karena datanya sudah berubah sebelum lembarnya selesai menutup
  const [isi, setIsi] = useState(peka ? `Terima kasih sudah memberi tahu, ${depan(s)}. ${sapa} tangani hari ini. Kalau ada yang membuatmu merasa tidak aman, langsung temui ${sapa} ya.` : `Terima kasih sudah melapor, ${depan(s)}. ${sapa} cek sekarang ya.`), [cat, setCat] = useState(r.catatanGuru || ''), [sibuk, setSibuk] = useState(false), [hapus, setHapus] = useState(false);
  const lakukan = async (status, balas, tutup) => { setSibuk(true); try { if (balas && isi.trim()) await withTimeout(store.sendMessage(user.id, s.id, isi.trim())); await withTimeout(store.updateReportStatus(r.id, status, cat.trim())); if (balas) B(tk.current).ke({ s: .2, y: -200, o: 0 }, 'lembut'); getar([8, 30, 8]); if (status === 'selesai') Bunyi.benar(); tutup(); R.kabari(balas ? `Balasan terkirim ke ${depan(s)}` : status === 'selesai' ? 'Laporan dibereskan' : 'Laporan dibuka lagi', { sub: status === 'diproses' ? 'Statusnya masih diproses' : undefined, ikon: balas ? 'cekdua' : 'cek' }); } catch (e) { setSibuk(false); R.kabari('Belum tersimpan', { sub: e?.message, ikon: 'seru', w: 'karang' }); } };
  const catat = async () => { if (cat.trim() === (r.catatanGuru || '')) return; try { await withTimeout(store.updateReportStatus(r.id, r.status, cat.trim())); R.kabari('Catatan tersimpan', { ikon: 'pena' }); } catch (e) { R.kabari('Catatan belum tersimpan', { sub: e?.message, ikon: 'seru', w: 'karang' }); } };
  return <><Lembar penuh kelas="a-pas" onTutup={onTutup}>{({ tutup }) => <><button type="button" className="a-kepala-lembar a-kepala-orang a-kepala-ketuk" onClick={() => { tutup(); navigate('satu-siswa', { id: s.id }, { dari: null }); }}><Muka nama={s.nama} foto={store.getPhoto(s.uid || s.id)} u={58} /><div><h2>{s.nama}</h2><p>{labelJenis(r)}. {tulisTgl(r.createdAt, { hari: true })}, {jamTulis(r.createdAt)}</p></div></button>
    <div className="a-obrol a-obrol-lapor"><div className="a-gel a-tulisan-panjang">{r.deskripsi}</div></div>
    {!selesai && <div className="a-medan"><textarea ref={tk} rows={4} className="a-tulis-lembar" aria-label={`Balasan untuk ${depan(s)}`} value={isi} onChange={e => setIsi(e.target.value)} /></div>}
    <div className="a-isi-kaki">{selesai ? <Tmb gaya="lembut lebar" disabled={sibuk} onClick={() => lakukan('diproses', false, tutup)}>Buka lagi</Tmb> : <><Tmb gaya="utama lebar" disabled={sibuk} onClick={() => lakukan('selesai', !!isi.trim(), tutup)}>{sibuk ? 'Menyimpan' : isi.trim() ? 'Balas dan bereskan' : 'Bereskan'}</Tmb><Tmb gaya="lembut lebar" disabled={sibuk} onClick={() => lakukan('diproses', !!isi.trim(), tutup)}>{isi.trim() ? 'Balas, masih diproses' : 'Tandai diproses'}</Tmb></>}</div>
    <label className="a-medan" style={{ marginTop: 18 }}><span>Catatan tindak lanjut</span><textarea className="a-isian" rows={3} maxLength={500} value={cat} onChange={e => setCat(e.target.value)} onBlur={catat} placeholder="Siapa yang sudah diajak bicara, kesepakatannya, dan kapan dicek lagi" /><small>Hanya guru yang melihatnya. Tersimpan sendiri.</small></label>
    <div className="a-isi-kaki"><Tmb gaya="polos lebar" onClick={() => setHapus(true)}>Hapus laporan</Tmb></div></>}</Lembar>
    {hapus && <Tanya judul="Hapus laporan ini?" ket="Isi dan catatannya hilang selamanya. Kalau sudah ditangani, cukup bereskan supaya jejaknya tersimpan." ya="Hapus" bahaya onTutup={() => setHapus(false)} onYa={async () => { try { await store.deleteReport(r.id); onTutup(); R.kabari('Laporan dihapus', { ikon: 'sampah', w: 'karang' }); } catch (e) { R.kabari('Belum terhapus', { sub: e?.message, ikon: 'seru', w: 'karang' }); } }} />}</>;
}
