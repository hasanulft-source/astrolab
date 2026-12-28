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
    [1, 'Hakikat Ilmu Sains dan Metode Ilmiah', G, { p: ['Apa itu sains', 'Penggaris dan satuan panjang', 'Jangka sorong', 'Hipotesis', 'Variabel percobaan', 'Merancang percobaan', 'Mengolah data', 'Laporan percobaan'], lab: { 3: 'sorong' }, muat: () => import('./ipa7-1'), guru: () => import('./ipa7-1.guru') }],
    [2, 'Zat dan Perubahannya', G, { p: ['Wujud zat dan partikelnya', 'Massa dan volume saat wujud berubah', 'Enam perubahan wujud', 'Grafik pemanasan', 'Perubahan fisika dan kimia', 'Massa dan pelarutan', 'Massa jenis', 'Mengukur massa jenis'], lab: { 4: 'es' }, muat: () => import('./ipa7-2'), guru: () => import('./ipa7-2.guru') }],
    [3, 'Suhu, Kalor, dan Pemuaian', G, { p: ['Suhu dan termometer', 'Mengubah skala suhu', 'Suhu dan kalor', 'Menghitung kalor', 'Cara kalor berpindah', 'Pemuaian panjang', 'Pemuaian di sekitar kita', 'Memanfaatkan kalor'], lab: { 4: 'kalor' }, muat: () => import('./ipa7-3'), guru: () => import('./ipa7-3.guru') }],
    [4, 'Gerak dan Gaya', N, { p: ['Jarak dan kelajuan', 'Mengubah satuan kelajuan', 'Grafik jarak dan waktu', 'Percepatan', 'Gaya, massa, dan berat', 'Resultan dan gaya gesek'], lab: { 4: 'labi', 5: 'troli' }, promes: { '2026/2027': ['2027-01-07', '2027-01-11', '2027-01-14', '2027-01-18', '2027-01-21', '2027-01-25'] }, muat: () => import('./ipa7-4'), guru: () => import('./ipa7-4.guru') }],
    [5, 'Karakteristik dan Klasifikasi Makhluk Hidup', N, { p: ['Ciri makhluk hidup', 'Data pertumbuhan kecambah', 'Takson dan nama ilmiah', 'Kunci dikotomi dan lima kingdom', 'Kelompok tumbuhan dan hewan', 'Keanekaragaman dan pelestarian'], lab: { 4: 'mikroskop' }, promes: { '2026/2027': ['2027-02-01', '2027-02-04', '2027-03-15', '2027-03-18', '2027-03-22', '2027-03-25'] }, muat: () => import('./ipa7-5'), guru: () => import('./ipa7-5.guru') }],
    [6, 'Ekologi dan Pelestarian Lingkungan', N, { p: ['Komponen dan tingkat ekosistem', 'Faktor abiotik', 'Interaksi makhluk hidup', 'Rantai dan jaring makanan', 'Aliran energi', 'Daur air, karbon, dan nitrogen', 'Pencemaran dan kualitas air', 'Proyek pelestarian sekolah'], lab: { 3: 'rumput', 4: 'sawah', 7: 'sungai' }, promes: { '2026/2027': ['2027-03-29', '2027-04-01', '2027-04-05', '2027-04-08', '2027-04-12', '2027-04-15', '2027-04-19', '2027-04-22'] }, muat: () => import('./ipa7-6'), guru: () => import('./ipa7-6.guru') }],
    [7, 'Bumi dan Tata Surya', N, { p: ['Data planet', 'Model berskala dan pola planet', 'Rotasi dan zona waktu', 'Revolusi dan musim', 'Bulan, gerhana, dan pasang surut', 'Perubahan iklim'], lab: { 3: 'waktu', 4: 'musim', 5: 'bulan' }, promes: { '2026/2027': ['2027-05-03', '2027-05-10', '2027-05-10', '2027-05-17', '2027-05-17', '2027-05-24'] }, muat: () => import('./ipa7-7'), guru: () => import('./ipa7-7.guru') }]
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
