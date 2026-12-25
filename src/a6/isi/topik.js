// Topik bab: dipilih dari kata di nama babnya. Nomor hanya dipakai kalau namanya cuma "Bab 4", karena nomor bab
// di data sekolah tidak selalu sama dengan buku ("Bab 7 Suhu & Kalor").
import { judulBab, nomorBab } from '../../utils/bab';
import { tingkat } from '../../utils/kelas';

// [id, pola kata, ikon, gambar render]
export const TOPIK = {
  'IPA|VII': [['ilmiah', /hakikat|metode|ilmiah|sains|ukur/, 'cari'], ['zat', /zat|unsur|senyawa|campuran|wujud|massa jenis/, 'lab'], ['kalor', /suhu|kalor|muai|termometer|panas/, 'suhu'], ['gerak', /gerak|gaya|newton|cepat|jarak/, 'target', 'newton'], ['klasifikasi', /klasifikasi|makhluk|keanekaragaman/, 'daun'], ['ekologi', /ekolog|ekosistem|lingkungan|cemar/, 'dunia', 'lab-sungai'], ['bumi', /bumi|surya|bulan|matahari|antariksa/, 'bulan', 'lab-bumi']],
  'IPA|VIII': [['sel', /sel\b|mikroskop/, 'mikroskop'], ['tubuh', /tubuh|pencernaan|darah|napas|pernapasan|ekskresi|struktur dan fungsi|gizi/, 'hati'], ['usaha', /usaha|energi|pesawat|tuas|katrol/, 'kunciinggris'], ['gelombang', /getar|gelombang|cahaya|bunyi|cermin|lensa|optik/, 'suara'], ['unsur', /unsur|senyawa|campuran|zat|larutan/, 'lab'], ['lempeng', /bumi|gempa|lempeng|gunung/, 'dunia']],
  'Informatika|VII': [['berpikir', /komputasional|berpikir|logika/, 'ajaib'], ['data', /data|tabel|sheet|excel|rumus/, 'tabel'], ['algoritma', /algoritma|program|scratch|kode|blockly/, 'kode'], ['jaringan', /jaringan|internet/, 'dunia'], ['dampak', /sosial|dampak|etika|aman/, 'orang'], ['komputer', /komputer|perangkat|sistem|teknologi/, 'komputer']]
};
export const cariTopik = (mapel, jenjang, bab) => { const T = TOPIK[`${mapel}|${tingkat(jenjang)}`]; if (!T) return null; const j = judulBab(bab).toLowerCase(); return j ? T.find(([, r]) => r.test(j)) || null : T[nomorBab(bab) - 1] || null; };
export const NAMA_TOPIK = { ilmiah: 'Metode ilmiah dan pengukuran', zat: 'Zat dan massa jenis', kalor: 'Suhu dan kalor', gerak: 'Gerak dan gaya', klasifikasi: 'Klasifikasi makhluk hidup', ekologi: 'Ekologi', bumi: 'Bumi dan tata surya', sel: 'Sel dan mikroskop', tubuh: 'Tubuh manusia', usaha: 'Usaha dan pesawat sederhana', gelombang: 'Getaran, gelombang, cahaya', unsur: 'Unsur, senyawa, campuran', lempeng: 'Gempa dan lempeng', berpikir: 'Berpikir komputasional', data: 'Analisis data', algoritma: 'Algoritma dan pemrograman', jaringan: 'Jaringan dan internet', dampak: 'Dampak sosial', komputer: 'Sistem komputer' };
