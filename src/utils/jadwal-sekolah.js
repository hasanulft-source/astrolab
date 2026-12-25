// Jadwal resmi SMP Negeri 15 Banda Aceh, Semester Genap 2026/2027, disalin dari lembar jadwal sekolah.
// Hanya isian awal: guru memeriksa dan menyimpannya sendiri. Kalau jadwal sekolah berganti, ubah berkas ini atau langsung dari layar Jadwal.
const ist = lama => ({ nama: 'Istirahat', lama }), MBG = { nama: 'MBG', lama: 10 }, biasa = () => ({ mulai: 450, jp: 40, n: 7, sela: { 4: [ist(20), MBG] } });
export const JADWAL_SEKOLAH = {
  nama: 'Genap 2026/2027', periode: 'Semester Genap 2026/2027',
  hari: {
    1: { mulai: 450, jp: 40, n: 7, sela: { 0: [{ nama: 'Upacara', lama: 35 }], 4: [ist(20), MBG] } },
    2: biasa(), 3: biasa(), 4: biasa(),
    5: { mulai: 450, jp: 40, n: 5, sela: { 0: [{ nama: 'Yasinan', lama: 30 }], 3: [ist(10), MBG] } },
    6: { mulai: 450, jp: 40, n: 7, sela: { 4: [ist(30)] } },
  },
  // Jam mengajar M. Hasanul Fatta (kode FT)
  slot: [
    { hari: 1, mulai: 1, selesai: 3, jenjang: 'VII', rombel: 'VII-3', mapel: 'IPA' },
    { hari: 1, mulai: 5, selesai: 7, jenjang: 'VIII', rombel: 'VIII-3', mapel: 'IPA' },
    { hari: 2, mulai: 1, selesai: 3, jenjang: 'VII', rombel: 'VII-3', mapel: 'Informatika' },
    { hari: 4, mulai: 1, selesai: 2, jenjang: 'VII', rombel: 'VII-3', mapel: 'IPA' },
    { hari: 4, mulai: 3, selesai: 4, jenjang: 'VIII', rombel: 'VIII-3', mapel: 'IPA' },
  ],
};
