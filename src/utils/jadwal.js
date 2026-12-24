// Jadwal mengajar dan jam bel (murni, bisa dites tanpa Firebase).
// Slot jadwal memakai "jam ke-". Jam dindingnya dihitung dari setelan bel sekolah: { mulai (menit dari 00.00), jp (menit), jeda: { 2: 15 } }
// jeda[n] = lama istirahat sesudah jam ke-n.
import { kunciKelas } from './absensi-store';

const dua = n => String(n).padStart(2, '0');
export const isoTgl = (d = new Date()) => { const x = new Date(d); return `${x.getFullYear()}-${dua(x.getMonth() + 1)}-${dua(x.getDate())}`; };
export const dariIso = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
export const tulisMenit = m => `${dua(Math.floor(m / 60) % 24)}.${dua(Math.round(m) % 60)}`;
export const belSah = b => !!b && b.mulai >= 0 && b.mulai < 1440 && b.jp >= 10 && b.jp <= 120;
// [mulai, selesai] jam ke-n dalam menit
export function waktuJam(bel, n) { let t = Number(bel.mulai); for (let i = 1; i < n; i++) t += Number(bel.jp) + (Number(bel.jeda?.[i]) || 0); return [t, t + Number(bel.jp)]; }
export const waktuSlot = (bel, s) => (belSah(bel) ? [waktuJam(bel, s.mulai)[0], waktuJam(bel, s.selesai)[1]] : null);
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
