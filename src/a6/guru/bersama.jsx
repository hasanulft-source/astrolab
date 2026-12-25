// Potongan yang dipakai banyak layar guru.
import { useMemo, useRef, useState } from 'react';
import { B, Bunyi, getar, tenang } from '../pegas';
import { Lembar, useRangka } from '../rangka';
import { Muka, Sekat, Tmb, awalHari, bedaHari } from '../dasar';
import { judulBab, nomorBab } from '../../utils/bab';
import { pisahPerhatian } from '../../utils/perhatian';
import { withTimeout } from '../../utils/helpers';
import { JENJANG, daftarMapel, kombo, mapelJenjang } from '../../utils/kelas';

export { JENJANG, daftarMapel, kombo, mapelJenjang };
export const KKTP = 70;
// Kelas yang dipilih di satu layar, dipegang namanya, bukan nomor urutnya. Kalau kelas itu dihapus selagi layarnya terbuka, pilihannya pindah ke yang pertama.
export function usePilihKelas(mula) { const [x, setX] = useState(() => (JENJANG.includes(mula) ? mula : JENJANG[0])), i = Math.max(0, JENJANG.indexOf(x)); return [JENJANG[i], j => setX(j), i]; }
// Sama untuk pasangan kelas dan mapel: "VII IPA", "VII Informatika", "VIII IPA"
export function usePilihKombo(j, m) { const K = kombo(), [x, setX] = useState(() => (K.find(k => k.jenjang === j && (!m || k.mapel === m)) || K[0]).l); return [K.find(k => k.l === x) || K[0], k => setX(k.l), K]; }
export const PilihKombo = ({ K, nilai, ubah }) => <div className="a-saring" role="group" aria-label="Kelas dan pelajaran">{K.map(k => <button type="button" key={k.l} aria-pressed={k.l === nilai.l} onClick={() => ubah(k)}>{k.l}</button>)}</div>;
// Warna tetap untuk tiap pasangan, diambil menurut urutannya di daftar kelas
export const nomorKombo = s => Math.max(0, kombo().findIndex(k => k.jenjang === s.jenjang && k.mapel === s.mapel));
// Sampai empat kelas muat di satu baris geser, lebih dari itu jadi deretan yang bisa digulir. Satu kelas saja tidak perlu dipilih.
export function PilihKelas({ nilai, ubah, tulis = j => `Kelas ${j}`, className = 'a-dalam-sekat', style }) {
  const L = !nilai || JENJANG.includes(nilai) ? JENJANG : [...JENJANG, nilai], n = L.length, k = L.indexOf(nilai); if (n < 2) return null; // tugas lama bisa milik kelas yang sudah dihapus
  if (n > 4 || (n === 4 && L.some(j => j.length > 5))) return <div className="a-saring a-saring-kelas" role="group" aria-label="Kelas" style={style}>{L.map((j, i) => <button type="button" key={j} aria-pressed={j === nilai} onClick={() => { if (j !== nilai) { getar(6); ubah(j, Math.sign(i - k)); } }}>{tulis(j)}</button>)}</div>;
  return <div className={className} style={style}><Sekat nama="Kelas" isi={L.map(j => (n > 2 ? tulis(j).replace(/^Kelas /, '') : tulis(j)))} nilai={Math.max(0, k)} ubah={(i, a) => ubah(L[i], a)} /></div>;
}
// Contoh berkas dibuat dengan pustaka Excel dari internet, jadi bisa gagal saat sambungannya putus
export const ambilContoh = (R, f) => f().catch(() => R.kabari('Contohnya belum terunduh', { sub: 'Cek internetmu, lalu coba lagi', ikon: 'seru', w: 'karang' }));
const KATA = ['Tidak ada', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan'];
export const kata = n => KATA[n] || String(n), kataKecil = n => (KATA[n] || String(n)).toLowerCase();
export const depan = s => s?.namaDisplay || String(s?.nama || '').trim().split(/\s+/)[0] || 'Siswa';
export const sapaanGuru = store => (/^(bu|buk|ibu)\b/i.test(store.fbGuru?.namaDisplay || '') ? 'Ibu' : 'Bapak');
export const rataan = a => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
export const tKe = v => (typeof v === 'number' ? v : Date.parse(v) || 0);
// Firebase kadang menyimpan soal sebagai objek; selalu dibaca sebagai daftar
export const daftarSoal = t => (Array.isArray(t?.soal) ? t.soal : Object.values(t?.soal || {}));
export const penerima = (t, siswa) => (Array.isArray(t.assignedTo) ? siswa.filter(s => t.assignedTo.includes(s.id)) : siswa);
export const perluDinilai = sub => (sub?.soalResults || []).filter(r => r.statusNilai === 'perlu_dinilai').length;

// Bab yang sedang berjalan: bab dari tugas atau materi yang paling baru di kelas itu
export function babKini(store, jenjang, mapel) {
  const L = [...store.getTugas().filter(t => t.jenjang === jenjang && t.mapel === mapel && t.materi && t.status !== 'scheduled' && !Array.isArray(t.assignedTo)).map(t => ({ bab: t.materi, t: tKe(t.createdAt) })), ...store.getMateriList().filter(m => m.jenjang === jenjang && m.mapel === mapel && m.bab).map(m => ({ bab: m.bab, t: tKe(m.createdAt) }))].sort((a, b) => b.t - a.t);
  return L.length ? { bab: L[0].bab, judul: judulBab(L[0].bab) || L[0].bab, no: nomorBab(L[0].bab) } : null;
}

// Siswa yang perlu dilihat dari semua jenjang, yang paling banyak tandanya di atas
export function usePerhatian(store) {
  const menit = Math.floor(Date.now() / 60000), tl = store.getTindakLanjut?.();
  return useMemo(() => { const P = JENJANG.map(j => { const r = pisahPerhatian(store, j); return { perlu: r.perlu.map(p => ({ ...p, jenjang: j })), selesai: r.selesai.map(p => ({ ...p, jenjang: j })) }; }); return { perlu: P.flatMap(p => p.perlu).sort((a, b) => b.severity - a.severity || a.siswa.nama.localeCompare(b.siswa.nama)), selesai: P.flatMap(p => p.selesai) }; }, [store._tugas, store._subs, tl, menit, JENJANG.join()]);
}
const rapikan = label => { const m = String(label).match(/^(.*?)\s*\((.+)\)$/); return m ? `${m[1]}, ${m[2].replace(/\s*→\s*/g, ' lalu ')}` : label; };
export const alasan = p => p.triggers.map((t, i) => { const s = rapikan(t.label); return i ? s[0].toLowerCase() + s.slice(1) : s; }).join('. ').replace(/\.\s([a-z])/g, (_, c) => '. ' + c.toUpperCase());

// Kalimat pembuka yang cocok dengan sebabnya; guru tinggal menyunting
export function saranPesan(p, sapa = 'Bapak') {
  const n = depan(p.siswa), t = p.triggers?.[0], a = String(t?.label || '').match(/\d+/)?.[0];
  switch (t?.type) {
    case 'nilai_rendah': return `Halo ${n}, ${sapa} lihat rata-rata tugasmu masih ${a || 'di bawah 70'}. Bagian mana yang paling susah? Kita bahas pelan-pelan.`;
    case 'kumpul_rendah': case 'absen_berturut': return `Halo ${n}, ada beberapa tugas yang belum kamu kumpulkan. Ada kendala apa? ${sapa} bisa buka susulan kalau kamu butuh waktu.`;
    case 'tren_turun': return `Halo ${n}, nilaimu turun tiga kali berturut-turut. Ada yang bikin susah belajar akhir-akhir ini? Cerita saja ke ${sapa}.`;
    case 'login_lama': return `Halo ${n}, ${sapa} belum lihat kamu membuka Astrolab beberapa hari ini. Semua baik-baik saja?`;
    default: return `Halo ${n}, `;
  }
}

// Menyapa satu siswa: pesannya sudah terisi, bisa langsung dikirim atau diganti jadi tindakan lain
export function LembarSapa({ p, user, store, navigate, ket, onTutup }) {
  const R = useRangka(), [isi, setIsi] = useState(() => saranPesan(p, sapaanGuru(store))), [sibuk, setSibuk] = useState(false), tk = useRef(null), id = p.siswa.id;
  const kirim = async tutup => {
    if (!isi.trim()) { B(tk.current).set({ x: 8 }).ke({ x: 0 }, 'riang'); tk.current.focus(); return; } setSibuk(true); if (!tenang()) B(tk.current).ke({ s: .2, y: -220, o: 0 }, 'lembut'); getar(10); Bunyi.letup();
    try { await withTimeout(store.sendMessage(user.id, id, isi.trim())); tutup(); R.kabari('Terkirim ke ' + depan(p.siswa), { ikon: 'cekdua', saat: () => navigate('obrolan', { id }) }); }
    catch (e) { B(tk.current).ke({ s: 1, y: 0, o: 1 }, 'lembut'); setSibuk(false); R.kabari('Belum terkirim', { sub: e?.message || 'Cek internetmu, lalu coba lagi', ikon: 'seru', w: 'karang' }); }
  };
  const tandai = async tutup => { try { await store.setTindakLanjut(id, p.triggers.map(t => t.type)); tutup(); R.kabari(`${depan(p.siswa)} sudah ditangani`, { ikon: 'cek', aksi: ['Urungkan', () => store.hapusTindakLanjut(id)] }); } catch { R.kabari('Belum tersimpan', { ikon: 'seru', w: 'karang' }); } };
  return <Lembar onTutup={onTutup}>{({ tutup }) => <><div className="a-kepala-lembar a-kepala-orang"><Muka nama={p.siswa.nama} foto={store.getPhoto(p.siswa.uid || id)} u={58} /><div><h2>{p.siswa.nama}</h2><p>{ket || alasan(p)}</p></div></div>
    <div className="a-medan"><textarea ref={tk} rows={4} className="a-tulis-lembar" aria-label={`Pesan untuk ${depan(p.siswa)}`} value={isi} onChange={e => setIsi(e.target.value)} /></div>
    <div className="a-isi-kaki"><Tmb gaya="utama lebar" disabled={sibuk} onClick={() => kirim(tutup)}>{sibuk ? 'Mengirim' : 'Kirim pesan'}</Tmb>{p.triggers?.length > 0 && <div className="a-dua-tombol"><Tmb gaya="lembut" onClick={() => { tutup(); navigate('buat-tugas', { presetAssignedTo: [id], presetJenjang: p.siswa.jenjang || p.jenjang }, { dari: null }); }}>Beri latihan</Tmb><Tmb gaya="lembut" onClick={() => tandai(tutup)}>Tandai beres</Tmb></div>}</div></>}</Lembar>;
}

export const labelHari = (t, kini) => { const n = bedaHari(t, kini); return n <= 0 ? 'hari ini' : n === 1 ? 'besok' : `${n} hari lagi`; };
export const lamaHari = t => { const n = Math.max(0, -bedaHari(t)); return n === 0 ? 'hari ini' : n === 1 ? 'kemarin' : `${n} hari lalu`; };
export const awal = awalHari;
