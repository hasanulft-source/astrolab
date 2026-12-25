// Isian awal tanggal terbuka tiap pertemuan: dari Promes, atau dari jadwal mengajar mingguan. Murni, bisa diuji tanpa Firebase.
import { dariIso, isoTgl, slotPada, waktuSlot } from './jadwal';

export const JAM_AWAL = 450; // 07.30, kalau jam pelajarannya tidak diketahui
const pada = (iso, menit) => { const d = dariIso(iso); d.setHours(0, menit, 0, 0); return d.getTime(); };
// Menit mulai pelajaran kelas itu di satu tanggal. Tanpa jadwal di hari itu: null
export function mulaiPelajaran(jadwal, bel, jenjang, mapel, iso) {
  const s = slotPada(jadwal || [], dariIso(iso)).find(x => x.jenjang === jenjang && x.mapel === mapel); if (!s) return null; const w = waktuSlot(bel, s); return w ? Math.round(w[0]) : JAM_AWAL;
}
// n tanggal mengajar berikutnya, mulai dari tanggal mulai. Hari yang sudah lewat jam pelajarannya tetap dihitung.
export function tanggalMengajar(jadwal, bel, jenjang, mapel, mulai, n) {
  const L = [], d = dariIso(mulai); for (let i = 0; i < 200 && L.length < n; i++, d.setDate(d.getDate() + 1)) { const iso = isoTgl(d), m = mulaiPelajaran(jadwal, bel, jenjang, mapel, iso); if (m !== null) L.push(pada(iso, m)); } return L.length === n ? L : [];
}
export const tanggalPromes = (b, tahun, jadwal, bel, jenjang) => (b.promes?.[tahun] || []).map(iso => pada(iso, mulaiPelajaran(jadwal, bel, jenjang, b.mapel, iso) ?? JAM_AWAL));
export const adaJadwal = (jadwal, jenjang, mapel) => (jadwal || []).some(x => x.jenjang === jenjang && x.mapel === mapel);
