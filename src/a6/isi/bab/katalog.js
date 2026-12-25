// Katalog isi bawaan: enam paket (IPA dan Informatika, kelas VII sampai IX). Isinya ada di dalam aplikasi, bukan di database,
// jadi tidak ikut hilang saat season atau semester diganti. Yang disimpan di database hanya status terbit (settings/semester/isi)
// dan kemajuan tiap siswa (latihanProgress), lihat utils/isi-bab.js.
// p    = nama tiap pertemuan. BAB tanpa p belum ditulis isinya: gurunya melihat namanya, siswa tidak.
// lab  = { nomor pertemuan: id lab } dari DAFTAR_LAB
// promes = tanggal tiap pertemuan menurut Program Semester sekolah, dipakai guru sebagai isian awal jadwal terbuka
// muat = isi untuk siswa, guru = bekal mengajar dan paket tugas (tidak pernah diunduh aplikasi siswa)
const G = 'Ganjil', N = 'Genap';
const bab = (awal, L) => L.map(([no, judul, sem, isi]) => ({ id: `${awal}-${no}`, no, judul, sem, ...isi }));

export const PAKET = {
  'IPA|VII': bab('ipa7', [
    [1, 'Hakikat Ilmu Sains dan Metode Ilmiah', G], [2, 'Zat dan Perubahannya', G], [3, 'Suhu, Kalor, dan Pemuaian', G],
    [4, 'Gerak dan Gaya', N, { p: ['Jarak dan kelajuan', 'Mengubah satuan kelajuan', 'Grafik jarak dan waktu', 'Percepatan', 'Gaya, massa, dan berat', 'Resultan dan gaya gesek'], lab: { 4: 'labi', 5: 'troli' }, promes: { '2026/2027': ['2027-01-07', '2027-01-11', '2027-01-14', '2027-01-18', '2027-01-21', '2027-01-25'] }, muat: () => import('./ipa7-4'), guru: () => import('./ipa7-4.guru') }],
    [5, 'Karakteristik dan Klasifikasi Makhluk Hidup', N], [6, 'Ekologi dan Pelestarian Lingkungan', N], [7, 'Bumi dan Tata Surya', N]
  ]),
  'IPA|VIII': bab('ipa8', [
    [1, 'Sistem Pencernaan dan Peredaran Darah pada Manusia', G], [2, 'Sistem Pernapasan dan Ekskresi pada Manusia', G], [3, 'Usaha, Energi, dan Pesawat Sederhana', G],
    [4, 'Tekanan pada Zat', N], [5, 'Gelombang, Cahaya, dan Alat Optik', N], [6, 'Pemisahan Campuran dan Aplikasinya', N], [7, 'Tanah dan Keberlangsungan Kehidupan', N]
  ]),
  'IPA|IX': bab('ipa9', [
    [1, 'Sistem Koordinasi dan Homeostasis Tubuh Manusia', G], [2, 'Zat Aditif dan Zat Adiktif', G], [3, 'Sistem Reproduksi Manusia', G],
    [4, 'Pewarisan Sifat dan Bioteknologi', N], [5, 'Listrik, Magnet, dan Energi Alternatif', N], [6, 'Isu-Isu Lingkungan', N]
  ]),
  // Urutan semester Informatika VII mengikuti ATP sekolah: Bab V di Ganjil, Bab III dan IV di Genap
  'Informatika|VII': bab('inf7', [[1, 'Berpikir Komputasional', G], [2, 'Pengolahan Data', G], [3, 'Literasi Informasi Digital', N], [4, 'Keseimbangan Digital', N], [5, 'Perkakas TIK', G]]),
  'Informatika|VIII': bab('inf8', [[1, 'Analisis Data', G], [2, 'Berpikir Komputasional', G], [3, 'Algoritma Pemrograman', N], [4, 'Jejak Bermedia Digital', N], [5, 'Pemanfaatan Perangkat Digital', N]]),
  'Informatika|IX': bab('inf9', [[1, 'Berpikir Komputasional dalam Analisis Data', G], [2, 'Berpikir Komputasional dalam Algoritma dan Pemrograman', G], [3, 'Literasi Digital untuk Produktivitas', N], [4, 'Keamanan Digital', N]])
};
export const SEMUA_BAB = Object.entries(PAKET).flatMap(([k, L]) => { const [mapel, tingkat] = k.split('|'); return L.map(b => ({ ...b, mapel, tingkat })); });
export const cariBab = id => SEMUA_BAB.find(b => b.id === id) || null;
export const namaBab = b => `Bab ${b.no} — ${b.judul}`;
