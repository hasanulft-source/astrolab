// Jadwal mengajar dan jam bel (murni, bisa dites tanpa Firebase).
// Slot jadwal memakai "jam ke-". Jam dindingnya dihitung dari susunan bel hari itu, karena tiap hari bisa berbeda
// (Senin ada upacara, Jumat ada yasinan dan jamnya lebih sedikit). Bentuk di database (jadwalMengajar/_bel):
//   { mulai, jp, jeda: { 4: 30 },                                       satu pola untuk semua hari (bentuk lama, tetap dibaca)
//     hari: { h1: { mulai: 450, jp: 40, n: 7, sela: { s0: [{ nama: 'Upacara', lama: 35 }], s4: [{ nama: 'Istirahat', lama: 20 }, …] } }, … } }
// mulai = menit dari 00.00 saat hari dimulai, jp = lama satu jam pelajaran, n = banyaknya jam pelajaran,
// sela.sK = kegiatan sesudah jam ke-K (s0 = sebelum jam pertama).
import { kunciKelas } from './absensi-store';

const dua = n => String(n).padStart(2, '0');
export const isoTgl = (d = new Date()) => { const x = new Date(d); return `${x.getFullYear()}-${dua(x.getMonth() + 1)}-${dua(x.getDate())}`; };
export const dariIso = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
export const tulisMenit = m => `${dua(Math.floor(m / 60) % 24)}.${dua(Math.round(m) % 60)}`;
export const belSah = b => !!b && b.mulai >= 0 && b.mulai < 1440 && b.jp >= 10 && b.jp <= 120;
const angka = (x, d) => (x !== null && x !== undefined && x !== '' && Number.isFinite(Number(x)) ? Number(x) : d);
export const JP_MAKS = 12;
// Susunan satu hari: { mulai, jp, n, sela: { 0: [{ nama, lama }], 4: […] }, sendiri } — sendiri = harinya punya susunan sendiri
export function belHari(bel, h) {
  if (!belSah(bel)) return null; const H = bel.hari?.['h' + h], sela = {};
  if (!H) { Object.entries(bel.jeda || {}).forEach(([k, m]) => { if (Number(m) > 0) sela[Number(k)] = [{ nama: 'Istirahat', lama: Number(m) }]; }); return { mulai: Number(bel.mulai), jp: Number(bel.jp), n: JP_MAKS, sela, sendiri: false }; }
  Object.entries(H.sela || {}).forEach(([k, v]) => { const L = Object.values(v || {}).filter(x => x && Number(x.lama) > 0).map(x => ({ nama: String(x.nama || 'Istirahat'), lama: Number(x.lama) })); if (L.length) sela[Number(String(k).replace('s', ''))] = L; });
  return { mulai: angka(H.mulai, Number(bel.mulai)), jp: angka(H.jp, Number(bel.jp)), n: Math.min(JP_MAKS, Math.max(0, angka(H.n, 8))), sela, sendiri: true };
}
export const lamaSela = L => (L || []).reduce((a, x) => a + x.lama, 0);
// [mulai, selesai] jam ke-n pada hari h, dalam menit
export function waktuJam(bel, n, h) { const d = belHari(bel, h); let t = d.mulai + lamaSela(d.sela[0]); for (let i = 1; i < n; i++) t += d.jp + lamaSela(d.sela[i]); return [t, t + d.jp]; }
export const waktuSlot = (bel, s) => (belSah(bel) ? [waktuJam(bel, s.mulai, s.hari)[0], waktuJam(bel, s.selesai, s.hari)[1]] : null);
// Seluruh isi satu hari berurutan: [{ jam: 1, a, b }, { nama: 'Istirahat', lama: 20, a, b }, …]
export function susunanHari(d) {
  const L = []; let t = d.mulai; const taruh = k => (d.sela[k] || []).forEach(x => { L.push({ nama: x.nama, lama: x.lama, sesudah: k, a: t, b: t + x.lama }); t += x.lama; });
  taruh(0); for (let i = 1; i <= d.n; i++) { L.push({ jam: i, a: t, b: t + d.jp }); t += d.jp; taruh(i); } return L;
}
// Yang disimpan. Bagian mulai, jp, jeda di akar mengikuti hari Selasa, untuk versi lama yang hanya mengenal satu pola.
export function kemasBel(H) {
  const hari = {}, u = H[2] || Object.values(H)[0], jeda = {};
  Object.entries(H).forEach(([h, d]) => { const sela = {}; Object.entries(d.sela).forEach(([k, L]) => { const M = L.filter(x => x.lama > 0 && Number(k) <= d.n); if (M.length) sela['s' + k] = M.map(x => ({ nama: x.nama.trim() || 'Istirahat', lama: x.lama })); }); hari['h' + h] = { mulai: d.mulai, jp: d.jp, n: d.n, ...(Object.keys(sela).length ? { sela } : {}) }; });
  Object.entries(u.sela).forEach(([k, L]) => { if (Number(k) > 0 && lamaSela(L)) jeda[k] = lamaSela(L); }); return { mulai: u.mulai + lamaSela(u.sela[0]), jp: u.jp, jeda, hari };
}
export const nJP = s => s.selesai - s.mulai + 1;
export const tulisSlot = (bel, s) => { const w = waktuSlot(bel, s); return w ? `${tulisMenit(w[0])} sampai ${tulisMenit(w[1])}` : s.mulai === s.selesai ? `Jam ke-${s.mulai}` : `Jam ke-${s.mulai} sampai ${s.selesai}`; };

// Sesi pada satu tanggal, urut jam
export const slotPada = (jadwal, d) => { const h = new Date(d).getDay(); return jadwal.filter(s => s.hari === h).sort((a, b) => a.mulai - b.mulai).map(s => ({ ...s, kelasKey: kunciKelas(s.jenjang, s.mapel) })); };
// Hari mengajar terdekat mulai hari ini: { d, n (0 = hari ini), slot }
export function hariMengajar(jadwal, kini = Date.now()) {
  for (let n = 0; n < 8; n++) { const d = new Date(kini); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); const slot = slotPada(jadwal, d); if (slot.length) return { d, n, slot }; }
  return null;
}
// Dua sesi bertabrakan kalau harinya sama dan jamnya beririsan
export const tabrakan = (a, b) => a.hari === b.hari && !(a.selesai < b.mulai || a.mulai > b.selesai);
