// Informatika VII, Bab 2: Pengolahan Data. Isi permanen untuk siswa: materi delapan pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Rumus lembar kerja ditulis tanpa spasi supaya sama dengan yang diketik di Excel. Batas tuntas yang dipakai 70.
import { BersihkanData, CariSel, LembarMini, PilihGrafik, UrutSaring } from '../../alat/lembar';
import { Pilah } from '../../alat/ukur';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, contoh, ingat, isi, kode, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const ANAK = ['Nisa', 'Haikal', 'Zahra', 'Fahri', 'Aulia', 'Rizki', 'Cut Meurah', 'Ilham'];
const soalCek = (p, kunci, t, ...x) => ({ ...pg(kunci, t, ...x), p }), dgn = (T, q) => ({ ...q, tabel: T });
const KOL = ['B', 'C', 'D', 'E', 'F'];

// ═══ Pertemuan 1 ═══
const PANEN = [['Hari', 'Tomat', 'Cabai', 'Terung'], ['Senin', 12, 7, 5], ['Selasa', 15, 9, 4], ['Rabu', 11, 8, 6], ['Kamis', 18, 10, 7]];
const P1 = {
  menit: 13, tujuan: ['Membedakan jenis data', 'Membaca alamat sel dan rentang di lembar kerja'],
  langkah: [
    langkah('Catatan di mana-mana',
      bicara(['box', 'Hasil panen kucatat di tangan, di kardus, dan di dinding!', 'senang'], ['bot', 'Kalau kutanya panen cabai hari Rabu, kamu cari di mana?', 'biasa']),
      cek('Mengapa data lebih baik ditulis di tabel?', ['Mudah dicari dan dihitung', 'Tabel lebih berwarna', 'Supaya kertasnya penuh'], 'Tiap angka punya tempat yang jelas.', 'Bayangkan mencari satu angka di antara tiga tempat.')),
    langkah('Dua jenis data',
      alat('Pilah', 'Data mana yang bisa dihitung rata-ratanya?', { sebut: 'Data', kotak: ['Angka', 'Kategori'], isi: [
        ['Berat badan 45 kg', 0, 'Hasil mengukur, bisa dijumlahkan dan dirata-rata.'], ['Warna mata cokelat', 1, 'Berupa kelompok, tidak bisa dirata-rata.'], ['Nomor telepon', 1, 'Berisi angka, tetapi merata-ratakannya tidak ada artinya.'],
        ['Banyak saudara 3', 0, 'Hasil menghitung.'], ['Mata pelajaran kesukaan', 1, 'Berupa kelompok.'], ['Lama perjalanan 20 menit', 0, 'Hasil mengukur waktu.']
      ], misi: { teks: 'Masukkan keenam data ke kotaknya.', hasil: 'Betul. Nomor telepon berisi angka, tetapi tetap kategori.' } })),
    langkah('Lembar kerja',
      teks('Aplikasi seperti Microsoft Excel, Google Sheets, dan LibreOffice Calc menyimpan data di **lembar kerja**. Kotaknya disebut **sel**.'),
      tabel([['Bagian', 'Letaknya', 'Ditandai'], ['Kolom', 'tegak', 'huruf: A, B, C'], ['Baris', 'mendatar', 'angka: 1, 2, 3'], ['Sel', 'pertemuan keduanya', 'huruf lalu angka: B3']])),
    langkah('Mencari alamat',
      alat('CariSel', 'Ini panen kebun sekolah dalam kilogram. Tekan sel yang diminta.', { tabel: PANEN, tugas: [['Tekan sel C3.', 'C3'], ['Tekan sel B5.', 'B5'], ['Tekan panen terung hari Rabu.', 'D4'], ['Tekan judul kolom cabai.', 'C1'], ['Tekan sel di kolom D baris 2.', 'D2']], misi: { teks: 'Temukan kelima sel.', hasil: 'Huruf kolom dulu, baru angka baris.' } })),
    langkah('Rentang',
      teks('**Rentang** adalah kumpulan sel yang berdekatan. Tulis alamat pertama, titik dua, lalu alamat terakhir.'),
      tabel([['Rentang', 'Isinya'], ['B2:B5', 'panen tomat 4 hari'], ['B3:D3', 'panen hari Selasa'], ['B2:D5', 'semua angka panen']]),
      contoh('Berapa selnya?', 'Berapa banyak sel di rentang B2:D5?', [
        ['banyak baris = baris akhir − baris awal + 1', 'banyak baris = 5 − 2 + 1 = 4 baris'], ['banyak kolom dihitung dari hurufnya', 'B, C, D berarti 3 kolom'], ['banyak sel = banyak baris × banyak kolom', 'banyak sel = 4 × 3 = 12 sel', 'Ditambah 1 karena baris awalnya ikut dihitung.']
      ], 'B2:D5 berisi 12 sel'),
      cekAngka('Berapa banyak sel di rentang C4:C13?', 10, 'sel', '13 − 4 + 1 = 10 sel.', 'Baris 4 sendiri ikut dihitung.', 'banyak sel = 13 − 4 + 1 = 10 sel')),
    langkah('Kebiasaan yang baik',
      catat('Baris pertama untuk **judul kolom**.', 'Satu sel berisi **satu data**.', 'Satuan ditulis di judul, bukan di sel angkanya.', 'Simpan dengan nama yang jelas, format **.xlsx**.'),
      awas('Sel berisi "12 kg" dianggap **teks**, jadi tidak ikut dihitung. Tulis 12 di selnya dan (kg) di judul kolomnya.')),
    langkah('Ringkasan',
      catat('Data **angka** bisa dihitung, data **kategori** berupa kelompok.', 'Kolom ditandai huruf, baris ditandai angka.', 'Alamat sel: huruf kolom lalu angka baris, misalnya **B3**.', 'Rentang memakai titik dua, misalnya **B2:D5**.'))
  ],
  latihan: [
    pg('p1a', 1, 'Sel di kolom E dan baris 7 alamatnya…', ['E7', '7E', 'E:7', 'G5'], 'Huruf kolom ditulis lebih dulu, lalu angka barisnya.'),
    pasang('p1b', 1, 'Pasangkan dengan jenis datanya.', [['Golongan darah', 'kategori'], ['Suhu badan 36,8 °C', 'angka']], 'Golongan darah berupa kelompok. Suhu hasil mengukur.'),
    isi('p1c', 1, 'Berapa banyak sel di rentang A1:A25?', 25, 'sel', [], 'banyak sel = 25 − 1 + 1 = 25 sel'),
    bs('p1d', 1, 'Nomor absen bisa dirata-rata dan hasilnya bermakna.', false, 'Nomor absen hanya penanda. Rata-ratanya tidak menjelaskan apa-apa.'),
    dgn([['Nama', 'Lompat (cm)'], ['Ilham', 215], ['Zahra', 198], ['Rizki', 230]], pg('p1e', 1, 'Isi sel B3 adalah…', ['198', '215', 'Zahra', '230'], 'Kolom B baris 3 berisi 198, lompatan Zahra.')),
    dgn([['Nama', 'Lompat (cm)'], ['Ilham', 215], ['Zahra', 198], ['Rizki', 230]], pg('p1f', 1, 'Alamat sel yang berisi 230 adalah…', ['B4', 'B3', 'A4', '4B'], '230 ada di kolom B baris 4.')),
    isi('p1g', 2, 'Berapa banyak sel di rentang B3:E8?', 24, 'sel', [], 'banyak baris = 8 − 3 + 1 = 6 baris\nbanyak kolom B sampai E = 4 kolom\nbanyak sel = 6 × 4 = 24 sel'),
    semua('p1h', 2, 'Pilih semua isi sel yang bisa langsung dihitung aplikasi.', ['75', '3,5', '0'], ['12 kg', 'lima'], '"12 kg" dan "lima" dianggap teks karena ada hurufnya.'),
    pg('p1i', 2, 'Judul kolom yang paling rapi untuk data 1,2 dan 0,8 dan 1,5 adalah…', ['Berat (kg)', 'Data', 'Berat 1,2 kg', 'Kolom B'], 'Judulnya menjelaskan apa yang diukur dan satuannya.'),
    pg('p1j', 2, 'Data 28 siswa ditulis mulai baris 2 di kolom D. Rentangnya…', ['D2:D29', 'D2:D28', 'D1:D28', 'D2:D30'], 'baris akhir = 2 + 28 − 1 = 29'),
    urut('p1k', 2, 'Urutkan langkah membuat tabel data yang rapi.', ['Menentukan kolom yang diperlukan', 'Menulis judul di baris 1', 'Mengisi satu data tiap sel', 'Menyimpan dengan nama yang jelas'], 'Rencanakan kolomnya dulu, baru isi datanya.'),
    baru('p1l', 1, r => { const a = r(2, 5), n = r(5, 20), k = pilih(r, KOL); return isi('p1l', 1, `Berapa banyak sel di rentang ${k}${a}:${k}${a + n - 1}?`, n, 'sel', [], `banyak sel = ${a + n - 1} − ${a} + 1 = ${n} sel`); }),
    baru('p1m', 2, r => { const a = r(2, 4), b = r(3, 8), k = r(2, 4); return isi('p1m', 2, `Berapa banyak sel di rentang B${a}:${'BCDEF'[k - 1]}${a + b - 1}?`, b * k, 'sel', [], `banyak baris = ${a + b - 1} − ${a} + 1 = ${b} baris\nbanyak kolom = ${k} kolom\nbanyak sel = ${b} × ${k} = ${b * k} sel`); }),
    baru('p1n', 3, r => { const n = r(12, 34), a = pilih(r, [2, 3, 4]); return isi('p1n', 3, `Data ${n} siswa ditulis mulai baris ${a}. Di baris berapa data terakhirnya?`, a + n - 1, '', [], `baris akhir = ${a} + ${n} − 1 = ${a + n - 1}`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 14, tujuan: ['Menulis rumus yang diawali tanda sama dengan', 'Memakai SUM dan AVERAGE'],
  langkah: [
    langkah('Kalkulator atau rumus?',
      bicara(['box', 'Aku sudah menjumlahkan 40 angka dengan kalkulator. Eh, satu datanya berubah!', 'kaget'], ['bot', 'Kalau memakai rumus, jumlahnya berubah sendiri.', 'senang']),
      cek('Apa untungnya memakai rumus?', ['Hasilnya ikut berubah kalau datanya berubah', 'Angkanya jadi lebih besar', 'Datanya tidak bisa salah'], 'Rumus membaca isi sel saat itu juga.', 'Apa yang harus dilakukan Box kalau datanya berubah lagi besok?')),
    langkah('Selalu diawali tanda =',
      teks('Rumus memakai **alamat sel**, bukan angkanya. Aplikasi akan mengambil isi sel itu.'),
      kode('Membeli 4 buku seharga Rp6.500 (harga di B2, jumlah di C2)', '=B2*C2'),
      tabel([['Hitungan', 'Tandanya', 'Contoh'], ['Tambah', '+', '=B2+C2'], ['Kurang', '-', '=B2-C2'], ['Kali', '*', '=B2*C2'], ['Bagi', '/', '=B2/C2']]),
      cek('Apa yang tampil kalau kamu mengetik B2*C2 tanpa tanda = ?', ['Tulisan B2*C2', 'Hasil perkaliannya', 'Angka 0'], 'Tanpa tanda =, aplikasi mengira itu teks biasa.', 'Bagaimana aplikasi tahu bahwa itu rumus?')),
    langkah('Coba tulis sendiri',
      alat('LembarMini', undefined, { tugas: 'Isi kolom Bayar. Sesudah D2 benar, tekan Isi ke bawah.', tabel: [['Barang', 'Harga', 'Banyak', 'Bayar'], ['Buku', 6500, 4, ''], ['Pena', 3000, 5, ''], ['Map', 2500, 6, '']], jawaban: [{ sel: 'D2', nilai: 26000, rumusKunci: '=B2*C2' }, { sel: 'D3', nilai: 15000, rumusKunci: '=B3*C3' }, { sel: 'D4', nilai: 15000, rumusKunci: '=B4*C4' }], misi: { teks: 'Hitung bayar = harga × banyak untuk ketiga barang.', hasil: 'Satu rumus, disalin tiga kali.' } })),
    langkah('SUM dan AVERAGE',
      teks('Menulis =B2+B3+B4+… untuk 40 sel melelahkan. **Fungsi** mengerjakannya sekaligus untuk satu rentang.'),
      kode('Menjumlahkan', '=SUM(B2:B6)'), kode('Mencari rata-rata', '=AVERAGE(B2:B6)'),
      rumus('rata-rata = jumlah semua data / banyak data'),
      contoh('Tabungan lima hari', 'B2 sampai B6 berisi 4.000, 6.000, 5.000, 9.000, dan 6.000 rupiah. Berapa hasil =SUM(B2:B6) dan =AVERAGE(B2:B6)?', [
        ['jumlah = semua data ditambahkan', 'jumlah = 4.000 + 6.000 + 5.000 + 9.000 + 6.000 = 30.000 rupiah'], ['rata-rata = jumlah semua data / banyak data', 'rata-rata = 30.000 / 5 = 6.000 rupiah']
      ], 'SUM Rp30.000, AVERAGE Rp6.000'),
      cekAngka('C2 sampai C5 berisi 14, 10, 19, dan 17. Berapa hasil =AVERAGE(C2:C5)?', 15, '', '60 / 4 = 15.', 'Jumlahkan, lalu bagi dengan banyak datanya.', 'jumlah = 14 + 10 + 19 + 17 = 60\nrata-rata = 60 / 4 = 15')),
    langkah('Kerjakan di lembarnya',
      alat('LembarMini', undefined, { tugas: 'Ini panen kebun sekolah dalam kilogram. Isi baris Jumlah dan Rata-rata.', tabel: [['Hari', 'Tomat', 'Cabai'], ['Senin', 12, 7], ['Selasa', 15, 9], ['Rabu', 11, 8], ['Kamis', 18, 10], ['Jumlah', '', ''], ['Rata-rata', '', '']], jawaban: [{ sel: 'B6', nilai: 56, fungsi: ['SUM'], rumusKunci: '=SUM(B2:B5)' }, { sel: 'C6', nilai: 34, fungsi: ['SUM'], rumusKunci: '=SUM(C2:C5)' }, { sel: 'B7', nilai: 14, fungsi: ['AVERAGE'], rumusKunci: '=AVERAGE(B2:B5)' }, { sel: 'C7', nilai: 8.5, fungsi: ['AVERAGE'], rumusKunci: '=AVERAGE(C2:C5)' }], misi: { teks: 'Isi keempat selnya dengan SUM dan AVERAGE.', hasil: 'Tomat 56 kg, cabai 34 kg. Rata-ratanya 14 kg dan 8,5 kg per hari.' } })),
    langkah('Titik dua atau koma?',
      banding(['Titik dua', 'petrol', '=SUM(B2:B6)', 'dari B2 sampai B6', '5 sel'], ['Koma', 'amber', '=SUM(B2,B6)', 'hanya B2 dan B6', '2 sel']),
      ingat('Di beberapa komputer pemisahnya **titik koma**: =SUM(B2;B6). Kalau muncul pesan salah, coba ganti tandanya.'),
      awas('Jangan ikut memilih baris jumlahnya. =SUM(B2:B6) yang ditulis di B6 akan memutar-mutar dirinya sendiri.')),
    langkah('Ringkasan',
      catat('Rumus diawali tanda **=** dan memakai alamat sel.', 'Kali memakai tanda bintang, bagi memakai garis miring.', '**=SUM(rentang)** menjumlahkan.', '**=AVERAGE(rentang)** mencari rata-rata.', 'Titik dua berarti sampai, koma berarti dan.'))
  ],
  latihan: [
    pg('p2a', 1, 'Rumus yang ditulis dengan benar adalah…', ['=B4-C4', 'B4-C4', '=B4 kurang C4', 'B4=C4'], 'Diawali tanda =, lalu alamat sel dan tanda hitungnya.'),
    isi('p2b', 1, 'B2 sampai B4 berisi 35, 42, dan 28. Berapa hasil =SUM(B2:B4)?', 105, '', [], 'jumlah = 35 + 42 + 28 = 105'),
    isi('p2c', 1, 'D2 sampai D6 berisi 8, 6, 9, 7, dan 10. Berapa hasil =AVERAGE(D2:D6)?', 8, '', [], 'jumlah = 8 + 6 + 9 + 7 + 10 = 40\nrata-rata = 40 / 5 = 8'),
    pasang('p2d', 1, 'Pasangkan tanda dengan artinya di rumus.', [['*', 'kali'], ['/', 'bagi'], [':', 'sampai']], 'Bintang untuk kali, garis miring untuk bagi, titik dua untuk rentang.'),
    bs('p2e', 1, 'Kalau isi B3 diubah, hasil =SUM(B2:B6) ikut berubah.', true, 'Rumus selalu membaca isi sel yang terbaru.'),
    isi('p2f', 2, 'C2 berisi 20, C3 berisi 35, C4 berisi 50. Berapa hasil =SUM(C2,C4)?', 70, '', [], 'Koma berarti hanya dua sel itu.\njumlah = 20 + 50 = 70'),
    pg('p2g', 2, 'Harga ada di B5, potongannya di C5. Rumus harga sesudah dipotong…', ['=B5-C5', '=C5-B5', '=SUM(B5:C5)', '=B5/C5'], 'Yang dibayar adalah harga dikurangi potongannya.'),
    isi('p2h', 2, 'Sel A1 berisi 6, A2 berisi 4, A3 berisi 5. Berapa hasil =A1+A2*A3?', 26, '', [], 'Perkalian dikerjakan lebih dulu.\nhasil = 6 + 4 × 5 = 6 + 20 = 26'),
    pg('p2i', 2, 'Muncul tulisan #NAME? sesudah mengetik =SAM(B2:B8). Sebabnya…', ['Nama fungsinya salah ketik', 'Datanya terlalu banyak', 'Tanda sama dengannya kurang', 'Selnya kosong'], 'Yang benar SUM. Aplikasi tidak mengenal SAM.'),
    semua('p2j', 2, 'Rata-rata B2 sampai B4 bisa ditulis dengan…', ['=AVERAGE(B2:B4)', '=(B2+B3+B4)/3', '=SUM(B2:B4)/3'], ['=B2+B3+B4/3', '=SUM(B2:B4)'], 'Tanpa kurung, =B2+B3+B4/3 hanya membagi B4.'),
    isi('p2k', 3, 'Rata-rata 5 nilai di B2:B6 adalah 76. Empat nilai pertama jumlahnya 296. Berapa isi B6?', 84, '', [], 'jumlah = 76 × 5 = 380\nisi B6 = 380 − 296 = 84'),
    baru('p2l', 1, r => { const s = r(0, 49), L = [0, 1, 2, 3].map(i => 11 + (s * 7 + i * 17) % 50), J = L.reduce((a, b) => a + b, 0); return isi('p2l', 1, `B2 sampai B5 berisi ${L.slice(0, 3).join(', ')}, dan ${L[3]}. Berapa hasil =SUM(B2:B5)?`, J, '', [], `jumlah = ${L.join(' + ')} = ${J}`); }),
    baru('p2m', 2, r => { const m = r(60, 90), a = r(1, 9), b = 10 - a, L = [m - a, m + b, m + a, m - b]; return isi('p2m', 2, `C2 sampai C5 berisi ${L.slice(0, 3).join(', ')}, dan ${L[3]}. Berapa hasil =AVERAGE(C2:C5)?`, m, '', [], `jumlah = ${L.join(' + ')} = ${4 * m}\nrata-rata = ${4 * m} / 4 = ${m}`); }),
    baru('p2n', 3, r => { const m = r(70, 85), x = r(65, 95), J = 4 * m - x; return isi('p2n', 3, `Hasil =AVERAGE(B2:B5) adalah ${m}. Jumlah B2 sampai B4 adalah ${J}. Berapa isi B5?`, x, '', [], `jumlah = ${m} × 4 = ${4 * m}\nisi B5 = ${4 * m} − ${J} = ${x}`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 14, tujuan: ['Menyalin rumus ke baris lain', 'Menghitung dan menampilkan persentase'],
  langkah: [
    langkah('Tiga puluh rumus?',
      bicara(['box', 'Masa aku mengetik rumus 30 kali?', 'biasa'], ['bot', 'Ketik sekali, lalu tarik ke bawah.', 'senang']),
      cek('Rumus =B2+C2 di baris 2 disalin ke baris 3. Yang kita harapkan…', ['=B3+C3', '=B2+C2', '=B2+C3'], 'Tiap baris menghitung datanya sendiri.', 'Baris 3 seharusnya memakai data baris berapa?')),
    langkah('Isi otomatis',
      teks('Klik selnya, arahkan ke kotak kecil di **pojok kanan bawah**, lalu tarik. Alamat di dalam rumus ikut bergeser. Ini disebut **Auto Fill**.'),
      tabel([['Disalin ke', 'Rumusnya'], ['D2 (asli)', '=B2-C2'], ['D3', '=B3-C3'], ['D9', '=B9-C9'], ['E2 (ke kanan)', '=C2-D2']]),
      cek('=SUM(B4:D4) di E4 disalin ke E10. Rumusnya menjadi…', ['=SUM(B10:D10)', '=SUM(B4:D10)', '=SUM(B4:D4)'], 'Turun 6 baris, jadi angka barisnya bertambah 6.', 'Berapa baris turunnya dari 4 ke 10?')),
    langkah('Persentase',
      rumus('persen = bagian / keseluruhan × 100%'),
      contoh('Kehadiran Ilham', 'Dari 25 hari sekolah, Ilham hadir 23 hari. Berapa persen kehadirannya?', [
        ['persen = bagian / keseluruhan × 100%', 'persen = 23 / 25 × 100% = 92%'], ['di lembar kerja: hadir di B2, hari sekolah di C2', '=B2/C2*100 menampilkan 92', 'Kalau selnya diatur ke format Percentage, cukup =B2/C2 dan yang tampil 92%.']
      ], 'Kehadiran Ilham 92%'),
      cekAngka('Dari 40 hari sekolah, hadir 34 hari. Berapa persen?', 85, '%', '34 / 40 × 100% = 85%.', 'Bagi yang hadir dengan semua hari sekolahnya.', 'persen = 34 / 40 × 100% = 85%')),
    langkah('Salin rumusnya',
      alat('LembarMini', undefined, { tugas: 'Tulis rumus persen di D2, lalu tekan Isi ke bawah.', tabel: [['Nama', 'Hadir', 'Hari', 'Persen'], ['Aulia', 24, 25, ''], ['Fahri', 19, 25, ''], ['Nisa', 25, 25, ''], ['Rizki', 21, 25, '']], jawaban: [{ sel: 'D2', nilai: 96, rumusKunci: '=B2/C2*100' }, { sel: 'D3', nilai: 76, rumusKunci: '=B3/C3*100' }, { sel: 'D4', nilai: 100, rumusKunci: '=B4/C4*100' }, { sel: 'D5', nilai: 84, rumusKunci: '=B5/C5*100' }], misi: { teks: 'Isi persen kehadiran keempat siswa.', hasil: 'Alamatnya bergeser sendiri mengikuti baris.' } })),
    langkah('Tampilan angka',
      teks('**Format** mengubah tampilan, bukan nilainya. Angka 0,5 bisa tampil sebagai 50%, dan 15000 sebagai Rp15.000.'),
      tabel([['Isi sel', 'Format', 'Yang tampil'], ['0,85', 'Percentage', '85%'], ['15000', 'Currency', 'Rp15.000'], ['7,456', 'Number, 1 desimal', '7,5']]),
      awas('Jangan mengetik titik, Rp, atau "hari" langsung di sel angka. Biarkan format yang menampilkannya.')),
    langkah('Kalau pembaginya nol',
      teks('Pesan **#DIV/0!** muncul kalau pembaginya kosong atau nol. Bukan rumusnya yang rusak. Isi dulu sel pembaginya.'),
      cek('=B7/C7 menampilkan #DIV/0!. Yang diperiksa lebih dulu…', ['Sel C7', 'Sel B7', 'Warna selnya'], 'C7 pembaginya, dan isinya kosong atau nol.', 'Mana yang menjadi pembagi?')),
    langkah('Ringkasan',
      catat('**Auto Fill** menyalin rumus, dan alamatnya ikut bergeser.', '**persen = bagian / keseluruhan × 100%**', 'Format mengubah tampilan, bukan nilainya.', '**#DIV/0!** berarti pembaginya nol atau kosong.'))
  ],
  latihan: [
    pg('p3a', 1, 'Rumus =C2*D2 disalin dari baris 2 ke baris 8. Menjadi…', ['=C8*D8', '=C2*D8', '=C2*D2', '=I2*J2'], 'Turun 6 baris, jadi 2 menjadi 8 untuk kedua alamatnya.'),
    isi('p3b', 1, 'Dari 50 pohon, 46 tumbuh. Berapa persen?', 92, '%', [], 'persen = 46 / 50 × 100% = 92%'),
    pg('p3c', 1, 'Sel berisi 0,4 dengan format Percentage menampilkan…', ['40%', '0,4%', '4%', '400%'], '0,4 × 100% = 40%'),
    bs('p3d', 1, 'Mengubah format menjadi Rupiah mengubah nilai di dalam selnya.', false, 'Hanya tampilannya yang berubah. Nilainya tetap.'),
    pg('p3e', 2, 'Hadir di kolom E, hari sekolah di kolom F. Rumus persen di baris 5…', ['=E5/F5*100', '=F5/E5*100', '=E5*F5/100', '=E5-F5*100'], 'Bagian dibagi keseluruhan, lalu dikali 100.'),
    pasang('p3f', 1, 'Pasangkan pesan dengan sebabnya.', [['#DIV/0!', 'pembaginya nol atau kosong'], ['#NAME?', 'nama fungsi salah ketik'], ['#VALUE!', 'menghitung sel yang berisi teks']], 'Pesan salah menunjukkan apa yang perlu diperiksa.'),
    isi('p3g', 2, 'Buku yang terjual 63 dari 84 buku. Berapa persen?', 75, '%', [], 'persen = 63 / 84 × 100% = 75%'),
    isi('p3h', 2, 'Target tabungan Rp200.000, baru terkumpul Rp130.000. Berapa persen yang terkumpul?', 65, '%', [], 'persen = 130.000 / 200.000 × 100% = 65%'),
    pg('p3i', 2, 'Rumus =SUM(B2:B6) di B7 ditarik ke kanan ke C7. Menjadi…', ['=SUM(C2:C6)', '=SUM(B3:B7)', '=SUM(B2:B6)', '=SUM(B2:C6)'], 'Ke kanan, huruf kolomnya yang bergeser.'),
    semua('p3j', 2, 'Pilih semua penulisan angka yang bisa dihitung.', ['15000', '0,85', '120'], ['Rp 15 ribu', '20 hari'], 'Yang memuat huruf dianggap teks.'),
    isi('p3k', 3, 'Kehadiran minimal 80% dari 45 hari. Paling banyak berapa hari boleh tidak hadir?', 9, 'hari', [], 'hadir minimal = 80% × 45 = 36 hari\ntidak hadir = 45 − 36 = 9 hari'),
    baru('p3l', 1, r => { const n = pilih(r, [20, 25, 40, 50]), p = pilih(r, [60, 72, 80, 84, 88, 92, 96].filter(x => Number.isInteger(n * x / 100))), a = n * p / 100; return isi('p3l', 1, `Dari ${n} hari sekolah, ${pilih(r, ANAK)} hadir ${a} hari. Berapa persen?`, p, '%', [], `persen = ${a} / ${n} × 100% = ${p}%`); }),
    baru('p3m', 2, r => { const k = pilih(r, KOL.slice(0, 3)), l = 'BCDEF'['BCDEF'.indexOf(k) + 1], a = r(2, 5), b = a + r(3, 12), f = x => `=${k}${x}/${l}${x}`; return pg('p3m', 2, `Rumus ${f(a)} disalin dari baris ${a} ke baris ${b}. Menjadi…`, [f(b), f(a), `=${k}${a}/${l}${b}`, `=${k}${b}/${l}${a}`], `Turun ${b - a} baris, jadi semua angka barisnya bertambah ${b - a}.`); }),
    baru('p3n', 3, r => { const n = pilih(r, [40, 50, 60, 80]), p = pilih(r, [75, 80, 90].filter(x => Number.isInteger(n * x / 100))), h = n * p / 100, a = h - r(2, 6); return isi('p3n', 3, `Kehadiran minimal ${p}% dari ${n} hari. ${pilih(r, ANAK)} baru hadir ${a} hari. Berapa hari lagi harus hadir?`, h - a, 'hari', [], `hadir minimal = ${p}% × ${n} = ${h} hari\nkurangnya = ${h} − ${a} = ${h - a} hari`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 13, tujuan: ['Merangkum data dengan MAX, MIN, COUNT, dan COUNTA', 'Memilih fungsi sesuai pertanyaan'],
  langkah: [
    langkah('Yang tertinggi di antara 200',
      bicara(['box', 'Aku mencari nilai tertinggi dengan mata. Sudah tiga kali, hasilnya beda-beda!', 'kaget'], ['bot', 'Matamu lelah. Fungsi tidak.']),
      cek('Pertanyaan "berapa yang paling kecil?" dijawab dengan fungsi…', ['MIN', 'MAX', 'SUM'], 'MIN dari kata minimum, artinya paling kecil.', 'Dalam bahasa Inggris, maximum paling besar dan minimum paling kecil.')),
    langkah('Empat fungsi perangkum',
      tabel([['Fungsi', 'Menjawab', 'Contoh'], ['MAX', 'paling besar', '=MAX(B2:B9)'], ['MIN', 'paling kecil', '=MIN(B2:B9)'], ['COUNT', 'banyak sel berisi angka', '=COUNT(B2:B9)'], ['COUNTA', 'banyak sel yang terisi', '=COUNTA(B2:B9)']]),
      ingat('Huruf A di COUNTA dari kata **all**, artinya semua: teks maupun angka, asal tidak kosong.')),
    langkah('COUNT atau COUNTA?',
      tabel([['', 'Nilai'], ['Aulia', 80], ['Fahri', 'sakit'], ['Nisa', 75], ['Rizki', ''], ['Zahra', 90]]),
      cek('Berapa hasil COUNT untuk kolom Nilai itu?', ['3', '4', '5'], 'Yang berupa angka: 80, 75, dan 90.', '"sakit" itu teks, dan milik Rizki kosong.'),
      cek('Kalau COUNTA?', ['4', '3', '5'], '80, "sakit", 75, dan 90 terisi. Hanya milik Rizki yang kosong.', 'Hitung semua sel yang ada isinya, termasuk teks.')),
    langkah('Rentang nilai',
      rumus('jangkauan = nilai tertinggi − nilai terendah'),
      contoh('Nilai yang berjauhan', 'Nilai tertinggi 94 dan terendah 58. Berapa jangkauannya, dan apa rumusnya di lembar kerja?', [
        ['jangkauan = nilai tertinggi − nilai terendah', 'jangkauan = 94 − 58 = 36'], ['tulis kedua fungsi dalam satu rumus', '=MAX(B2:B9)-MIN(B2:B9)', 'Makin besar jangkauannya, makin beragam datanya.']
      ], 'Jangkauannya 36'),
      cekAngka('Data: 23, 41, 17, 36, 29. Berapa hasil =MAX(…)-MIN(…)?', 24, '', '41 − 17 = 24.', 'Cari yang paling besar dan yang paling kecil dulu.', 'jangkauan = 41 − 17 = 24')),
    langkah('Rangkum datanya',
      alat('LembarMini', undefined, { tugas: 'Ini waktu lari 60 meter dalam detik. Dua siswa tidak ikut. Isi kolom D.', tabel: [['Nama', 'Detik', 'Ringkasan', 'Hasil'], ['Aulia', 10.2, 'Terlama', ''], ['Fahri', 9.4, 'Tercepat', ''], ['Haikal', 'izin', 'Banyak pelari', ''], ['Nisa', 11.1, 'Selisih', ''], ['Rizki', 9.1, '', ''], ['Zahra', '', '', '']], jawaban: [{ sel: 'D2', nilai: 11.1, fungsi: ['MAX'], rumusKunci: '=MAX(B2:B7)' }, { sel: 'D3', nilai: 9.1, fungsi: ['MIN'], rumusKunci: '=MIN(B2:B7)' }, { sel: 'D4', nilai: 4, fungsi: ['COUNT'], rumusKunci: '=COUNT(B2:B7)' }, { sel: 'D5', nilai: 2, rumusKunci: '=D2-D3' }], misi: { teks: 'Isi keempat hasilnya dengan rumus.', hasil: 'Untuk lari, yang tercepat justru waktu paling kecil.' } })),
    langkah('Pilih sesuai pertanyaannya',
      cek('"Berapa siswa yang sudah mengumpulkan judul proyek?" Judulnya berupa teks. Fungsinya…', ['COUNTA', 'COUNT', 'MAX'], 'Judul berupa teks, jadi COUNT akan menghasilkan 0.', 'COUNT hanya melihat angka. Apakah judul proyek berupa angka?'),
      awas('Nilai 0 dan sel kosong berbeda. Nilai 0 ikut dihitung COUNT dan membuat rata-rata turun. Sel kosong dilewati.')),
    langkah('Ringkasan',
      catat('**MAX** paling besar, **MIN** paling kecil.', '**COUNT** menghitung sel berisi angka.', '**COUNTA** menghitung semua sel yang terisi.', '**jangkauan = nilai tertinggi − nilai terendah**'))
  ],
  latihan: [
    pasang('p4a', 1, 'Pasangkan pertanyaan dengan fungsinya.', [['Berapa suhu terpanas?', 'MAX'], ['Berapa harga termurah?', 'MIN'], ['Berapa jumlah uangnya?', 'SUM']], 'Terpanas berarti paling besar, termurah paling kecil.'),
    isi('p4b', 1, 'B2:B7 berisi 31, 28, 35, 30, 27, 33. Berapa hasil =MAX(B2:B7)?', 35, '', [], 'Nilai paling besar di antara keenamnya adalah 35.'),
    isi('p4c', 1, 'C2:C7 berisi 5, kosong, 8, "alpa", 6, 9. Berapa hasil =COUNT(C2:C7)?', 4, '', [], 'Yang berupa angka: 5, 8, 6, dan 9. Jadi hasilnya 4.'),
    isi('p4d', 1, 'C2:C7 berisi 5, kosong, 8, "alpa", 6, 9. Berapa hasil =COUNTA(C2:C7)?', 5, '', [], 'Yang terisi: 5, 8, "alpa", 6, dan 9. Jadi hasilnya 5.'),
    bs('p4e', 1, 'COUNT menjumlahkan isi selnya.', false, 'COUNT menghitung banyak selnya. Yang menjumlahkan isinya SUM.'),
    isi('p4f', 2, 'Tinggi tanaman 14, 22, 9, 18, dan 25 cm. Berapa jangkauannya?', 16, 'cm', [], 'jangkauan = 25 cm − 9 cm = 16 cm'),
    pg('p4g', 2, 'Kolom A berisi nama 32 siswa mulai A2. Untuk menghitung banyak siswa dari kolom itu dipakai…', ['=COUNTA(A2:A33)', '=COUNT(A2:A33)', '=SUM(A2:A33)', '=MAX(A2:A33)'], 'Nama berupa teks, jadi memakai COUNTA.'),
    semua('p4h', 2, 'Pilih semua pernyataan yang benar tentang sel kosong.', ['Dilewati oleh AVERAGE', 'Dilewati oleh COUNT', 'Dilewati oleh COUNTA'], ['Dianggap 0 oleh AVERAGE', 'Dianggap paling kecil oleh MIN'], 'Sel kosong tidak ikut dihitung keempat fungsi itu.'),
    isi('p4i', 2, 'Lima siswa mendapat 80, 70, 0, 90, dan 60. Berapa rata-ratanya?', 60, '', [], 'Nilai 0 tetap dihitung sebagai data.\nrata-rata = (80 + 70 + 0 + 90 + 60) / 5 = 300 / 5 = 60'),
    pg('p4j', 2, 'Dalam lomba lari, juaranya dicari dengan…', ['MIN waktunya', 'MAX waktunya', 'SUM waktunya', 'COUNT waktunya'], 'Pelari tercepat punya waktu paling kecil.'),
    isi('p4k', 3, 'Dari 30 siswa, =COUNT(B2:B31) menghasilkan 27 dan =COUNTA(B2:B31) menghasilkan 29. Berapa sel yang berisi teks?', 2, 'sel', [], 'sel berisi teks = 29 − 27 = 2 sel\nSatu sel lagi kosong.'),
    baru('p4l', 1, r => { const s = r(0, 45), L = [0, 1, 2, 3, 4].map(i => 15 + (s * 11 + i * 17) % 46), a = Math.max(...L), b = Math.min(...L); return isi('p4l', 1, `Data: ${L.join(', ')}. Berapa jangkauannya?`, a - b, '', [], `nilai tertinggi ${a}, nilai terendah ${b}\njangkauan = ${a} − ${b} = ${a - b}`); }),
    baru('p4m', 2, r => { const n = pilih(r, [24, 28, 30, 32]), k = r(1, 3), t = r(1, 4); return isi('p4m', 2, `Dari ${n} sel di kolom nilai, ${k} kosong dan ${t} berisi teks "izin". Berapa hasil COUNT?`, n - k - t, '', [], `sel berisi angka = ${n} − ${k} − ${t} = ${n - k - t}`); }),
    baru('p4n', 3, r => { const n = pilih(r, [4, 5]), m = r(60, 85), J = n * m; return isi('p4n', 3, `Hasil SUM ${J} dan hasil COUNT ${n}. Berapa hasil AVERAGE untuk rentang yang sama?`, m, '', [], `rata-rata = jumlah / banyak data = ${J} / ${n} = ${m}`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 14, tujuan: ['Menulis rumus IF dengan syarat', 'Memeriksa rumus di batas syaratnya'],
  langkah: [
    langkah('Memberi keterangan satu per satu',
      bicara(['box', 'Tuntas, tuntas, belum, tuntas, … tanganku pegal menulis keterangan!', 'biasa'], ['bot', 'Kamu mengulang keputusan yang sama. Serahkan pada IF.', 'senang']),
      cek('Keputusan apa yang diulang Box?', ['Apakah nilainya mencapai batas', 'Siapa yang paling rajin', 'Berapa jumlah siswanya'], 'Syaratnya satu, dipakai untuk setiap siswa.', 'Apa yang ia lihat sebelum menulis tuntas atau belum?')),
    langkah('Bentuk rumus IF',
      kode('Batas tuntas 70, nilainya di B2', '=IF(B2>=70,"Tuntas","Belum")'),
      tabel([['Bagian', 'Isinya', 'Contoh'], ['1', 'syarat', 'B2>=70'], ['2', 'hasil kalau benar', '"Tuntas"'], ['3', 'hasil kalau salah', '"Belum"']]),
      ingat('Teks diapit **tanda kutip dua**, angka tidak. Pemisahnya koma, atau titik koma di komputer tertentu.')),
    langkah('Tanda pembanding',
      tabel([['Tanda', 'Dibaca', '70 memenuhi?'], ['>70', 'lebih dari', 'tidak'], ['>=70', 'lebih dari atau sama dengan', 'ya'], ['<70', 'kurang dari', 'tidak'], ['<=70', 'kurang dari atau sama dengan', 'ya'], ['<>70', 'tidak sama dengan', 'tidak']]),
      cek('Hadiah untuk pembelian **paling sedikit** 5 barang. Syaratnya…', ['>=5', '>5', '<=5'], 'Tepat 5 barang pun sudah dapat hadiah.', 'Kalau membeli tepat 5, dapat atau tidak?')),
    langkah('Tulis IF pertamamu',
      alat('LembarMini', undefined, { tugas: 'Batas tuntasnya 70. Isi C2 dengan IF yang hasilnya Tuntas atau Belum, lalu tekan Isi ke bawah.', tabel: [['Nama', 'Nilai', 'Ket'], ['Aulia', 72, ''], ['Fahri', 58, ''], ['Haikal', 70, ''], ['Nisa', 69, '']], jawaban: [{ sel: 'C2', nilai: 'Tuntas', fungsi: ['IF'], rumusKunci: '=IF(B2>=70,"Tuntas","Belum")' }, { sel: 'C3', nilai: 'Belum', fungsi: ['IF'], rumusKunci: '=IF(B3>=70,"Tuntas","Belum")' }, { sel: 'C4', nilai: 'Tuntas', fungsi: ['IF'], rumusKunci: '=IF(B4>=70,"Tuntas","Belum")' }, { sel: 'C5', nilai: 'Belum', fungsi: ['IF'], rumusKunci: '=IF(B5>=70,"Tuntas","Belum")' }], misi: { teks: 'Isi keterangan keempat siswa dengan satu rumus.', hasil: 'Haikal tepat 70 dan tuntas karena tandanya >=.' } })),
    langkah('IF yang menghitung',
      teks('Hasilnya tidak harus teks. IF juga bisa memilih **hitungan** mana yang dipakai.'),
      kode('Belanja mulai Rp50.000 dipotong Rp5.000', '=IF(B2>=50000,B2-5000,B2)'),
      contoh('Dua pembeli', 'Belanja Zahra Rp62.000 dan belanja Rizki Rp45.000. Berapa yang dibayar masing-masing?', [
        ['Zahra: 62.000 ≥ 50.000 benar, pakai bagian kedua', 'bayar = 62.000 − 5.000 = 57.000 rupiah'], ['Rizki: 45.000 ≥ 50.000 salah, pakai bagian ketiga', 'bayar = 45.000 rupiah']
      ], 'Zahra Rp57.000, Rizki Rp45.000'),
      cekAngka('Belanja di B2 berisi 50000. Berapa rupiah hasil =IF(B2>=50000,B2-5000,B2)?', 45000, 'rupiah', '50.000 − 5.000 = 45.000.', '50.000 memenuhi lebih dari atau sama dengan 50.000.', 'bayar = 50.000 − 5.000 = 45.000')),
    langkah('Kesalahan yang sering terjadi',
      tabel([['Tertulis', 'Masalahnya'], ['=IF(B2>=70,Tuntas,Belum)', 'teksnya tanpa kutip'], ['=IF(B2=>70,…)', 'tandanya terbalik'], ['=IF(B2>=70,"Tuntas")', 'hasil kalau salah belum ada']]),
      cek('Rumus mana yang benar?', ['=IF(C3<10,"Kurang","Cukup")', '=IF(C3<10,Kurang,Cukup)', '=IF("C3<10",Kurang,Cukup)'], 'Syarat tanpa kutip, teks hasilnya memakai kutip.', 'Yang diapit kutip adalah teks hasilnya, bukan syaratnya.')),
    langkah('Ringkasan',
      catat('**=IF(syarat,hasil kalau benar,hasil kalau salah)**', 'Teks diapit tanda kutip dua, angka tidak.', '**>=** ikut menghitung batasnya, **>** tidak.', 'Uji rumus dengan nilai tepat di batas.'))
  ],
  latihan: [
    pg('p5a', 1, 'B2 berisi 65. Hasil =IF(B2>=70,"Tuntas","Belum") adalah…', ['Belum', 'Tuntas', '65', '70'], '65 kurang dari 70, jadi syaratnya salah.'),
    pasang('p5b', 1, 'Pasangkan tanda dengan bacaannya.', [['>=', 'lebih dari atau sama dengan'], ['<', 'kurang dari'], ['<>', 'tidak sama dengan']], 'Tanda = di belakang berarti batasnya ikut dihitung.'),
    pg('p5c', 1, 'Bagian kedua rumus IF berisi…', ['Hasil kalau syaratnya benar', 'Syarat', 'Hasil kalau syaratnya salah', 'Nama sel'], 'Urutannya: syarat, hasil kalau benar, hasil kalau salah.'),
    bs('p5d', 1, 'Angka di dalam rumus IF harus diapit tanda kutip.', false, 'Yang diapit kutip hanya teks. Angka ditulis langsung.'),
    pg('p5e', 2, 'Umur minimal 12 tahun, umurnya di D4. Rumus yang tepat…', ['=IF(D4>=12,"Boleh","Belum")', '=IF(D4>12,"Boleh","Belum")', '=IF(D4<=12,"Boleh","Belum")', '=IF(D4>=12,Boleh,Belum)'], 'Umur tepat 12 tahun sudah boleh, jadi tandanya >=.'),
    isi('p5f', 2, 'C2 berisi 8. Berapa hasil =IF(C2>5,C2*2000,C2*2500)?', 16000, '', [], '8 lebih dari 5, jadi memakai bagian kedua.\nhasil = 8 × 2.000 = 16.000'),
    isi('p5g', 2, 'C2 berisi 5. Berapa hasil =IF(C2>5,C2*2000,C2*2500)?', 12500, '', [], '5 tidak lebih dari 5, jadi memakai bagian ketiga.\nhasil = 5 × 2.500 = 12.500'),
    pg('p5h', 2, 'Semua siswa mendapat "Tuntas", padahal ada yang nilainya 40. Rumus: =IF(B2>=7,"Tuntas","Belum"). Salahnya…', ['Batasnya tertulis 7, seharusnya 70', 'Tanda kutipnya terbalik', 'Fungsinya harus SUM', 'Selnya kosong'], '40 lebih dari 7, jadi syaratnya selalu benar.'),
    semua('p5i', 2, 'Syaratnya B2<50. Pilih isi B2 yang memenuhi.', ['49', '0', '12'], ['50', '51'], '50 tidak kurang dari 50.'),
    urut('p5j', 1, 'Susun rumus IF dari kiri ke kanan.', ['=IF(', 'B2>=70,', '"Tuntas",', '"Belum")'], 'Syarat dulu, lalu hasil kalau benar, lalu hasil kalau salah.'),
    pg('p5k', 3, 'B2 berisi 85. Hasil =IF(B2>=90,"A",IF(B2>=80,"B","C")) adalah…', ['B', 'A', 'C', 'A dan B'], '85 belum mencapai 90, jadi masuk ke IF kedua. 85 mencapai 80, hasilnya B.'),
    baru('p5l', 1, r => { const b = pilih(r, [60, 65, 70, 75, 80]), v = b + pilih(r, [-6, -2, 0, 1, 7]), ya = v >= b; return pg('p5l', 1, `B2 berisi ${v}. Hasil =IF(B2>=${b},"Lanjut","Ulang") adalah…`, ya ? ['Lanjut', 'Ulang', String(v)] : ['Ulang', 'Lanjut', String(v)], ya ? `${v} mencapai batas ${b}, jadi hasilnya bagian kedua.` : `${v} belum mencapai ${b}, jadi hasilnya bagian ketiga.`); }),
    baru('p5m', 2, r => { const b = pilih(r, [40000, 50000, 60000]), d = pilih(r, [4000, 5000, 6000]), v = b + pilih(r, [-5000, 0, 5000, 12000]), h = v >= b ? v - d : v; return isi('p5m', 2, `C2 berisi ${v}. Berapa hasil =IF(C2>=${b},C2-${d},C2)?`, h, '', [], v >= b ? `Syaratnya benar.\nhasil = ${angka(v)} − ${angka(d)} = ${angka(h)}` : `Syaratnya salah, jadi hasilnya isi C2, yaitu ${angka(v)}.`); }),
    baru('p5n', 3, r => { const a = pilih(r, [85, 90]), b = pilih(r, [70, 75]), v = pilih(r, [a, a - 1, b, b - 1, a + 4]), h = v >= a ? 'Emas' : v >= b ? 'Perak' : 'Perunggu', O = ['Emas', 'Perak', 'Perunggu'].filter(x => x !== h); return pg('p5n', 3, `D2 berisi ${v}. Hasil =IF(D2>=${a},"Emas",IF(D2>=${b},"Perak","Perunggu")) adalah…`, [h, ...O], v >= a ? `${v} mencapai ${a}, jadi langsung Emas.` : v >= b ? `${v} belum mencapai ${a}, tetapi mencapai ${b}.` : `${v} belum mencapai ${b}.`); })
  ]
};

// ═══ Pertemuan 6 ═══
const P6 = {
  menit: 14, tujuan: ['Menghitung data yang memenuhi syarat', 'Menjumlahkan data yang memenuhi syarat'],
  langkah: [
    langkah('Berapa yang tuntas?',
      bicara(['bot', 'Dari 32 siswa, berapa yang tuntas?'], ['box', 'Sebentar… satu, dua, … tadi sudah sampai mana ya?', 'kaget']),
      cek('Yang ditanya Bot adalah…', ['Banyak data yang memenuhi syarat', 'Jumlah semua nilai', 'Nilai tertinggi'], 'Bukan semua yang dihitung, hanya yang tuntas.', 'Apakah siswa yang belum tuntas ikut dihitung?')),
    langkah('COUNTIF: menghitung dengan syarat',
      kode('Berapa yang tuntas di kolom C?', '=COUNTIF(C2:C9,"Tuntas")'), kode('Berapa yang nilainya 70 ke atas di kolom B?', '=COUNTIF(B2:B9,">=70")'),
      tabel([['Syarat', 'Cara menulis'], ['teks', '"Tuntas"'], ['perbandingan', '">=70"'], ['angka yang sama persis', '70']]),
      cek('Siswa kelas VII-2 di kolom D dihitung dengan…', ['=COUNTIF(D2:D40,"VII-2")', '=COUNTIF(D2:D40,VII-2)', '=COUNT(D2:D40,"VII-2")'], 'VII-2 berupa teks, jadi diapit kutip.', 'COUNT biasa tidak bisa memakai syarat.')),
    langkah('SUMIF: menjumlahkan dengan syarat',
      kode('Berapa rupiah untuk jajan? (keperluan di A, rupiah di B)', '=SUMIF(A2:A6,"Jajan",B2:B6)'),
      tabel([['Bagian', 'Isinya'], ['A2:A6', 'yang diperiksa'], ['"Jajan"', 'syaratnya'], ['B2:B6', 'yang dijumlahkan']]),
      contoh('Uang saku Fahri', 'Catatannya: Jajan 7.000, Ongkos 5.000, Jajan 4.000, Tabung 10.000, Jajan 6.000. Berapa hasil SUMIF untuk Jajan?', [
        ['pilih baris yang memenuhi syarat', 'Jajan: 7.000, 4.000, dan 6.000'], ['jumlahkan baris itu saja', 'jumlah = 7.000 + 4.000 + 6.000 = 17.000 rupiah']
      ], 'Untuk jajan Rp17.000'),
      cekAngka('Dari catatan yang sama, berapa rupiah hasil SUMIF untuk Ongkos kalau ada tambahan Ongkos 3.000?', 8000, 'rupiah', '5.000 + 3.000 = 8.000.', 'Ongkos muncul dua kali sekarang.', 'jumlah = 5.000 + 3.000 = 8.000')),
    langkah('Hitung di lembarnya',
      alat('LembarMini', undefined, { tugas: 'Botol yang dikumpulkan tiap siswa. Isi kolom E.', tabel: [['Nama', 'Kelas', 'Botol', 'Pertanyaan', 'Hasil'], ['Aulia', 'VII-1', 12, 'Siswa VII-1', ''], ['Fahri', 'VII-2', 8, 'Botol VII-1', ''], ['Haikal', 'VII-1', 15, 'Botol ≥ 10', ''], ['Ilham', 'VII-2', 10, '', ''], ['Nisa', 'VII-1', 6, '', '']], jawaban: [{ sel: 'E2', nilai: 3, fungsi: ['COUNTIF'], rumusKunci: '=COUNTIF(B2:B6,"VII-1")' }, { sel: 'E3', nilai: 33, fungsi: ['SUMIF'], rumusKunci: '=SUMIF(B2:B6,"VII-1",C2:C6)' }, { sel: 'E4', nilai: 3, fungsi: ['COUNTIF'], rumusKunci: '=COUNTIF(C2:C6,">=10")' }], misi: { teks: 'Jawab ketiga pertanyaannya dengan COUNTIF dan SUMIF.', hasil: 'Siswa VII-1 ada 3 orang, botolnya 33 buah.' } })),
    langkah('Persen dan rata-rata dengan syarat',
      rumus('persen tuntas = siswa tuntas / semua siswa × 100%'),
      kode('Ditulis dalam satu rumus', '=COUNTIF(B2:B26,">=70")/COUNT(B2:B26)*100'),
      cekAngka('COUNTIF menghasilkan 18 dan COUNT menghasilkan 24. Berapa persen yang tuntas?', 75, '%', '18 / 24 × 100% = 75%.', 'Bagi hasil COUNTIF dengan hasil COUNT.', 'persen tuntas = 18 / 24 × 100% = 75%')),
    langkah('Dihitung atau dijumlahkan?',
      banding(['COUNTIF', 'petrol', 'Berapa **banyak**?', 'Berapa siswa yang memilih voli?', 'Dua bagian'], ['SUMIF', 'amber', 'Berapa **jumlah isinya**?', 'Berapa rupiah untuk ongkos?', 'Tiga bagian']),
      cek('"Berapa kilogram sampah plastik?" Fungsinya…', ['SUMIF', 'COUNTIF', 'MAX'], 'Yang ditanya jumlah kilogramnya, bukan banyak catatannya.', 'Yang ditanya banyak barisnya atau jumlah isinya?')),
    langkah('Ringkasan',
      catat('**=COUNTIF(rentang,syarat)** menghitung banyak sel yang memenuhi syarat.', '**=SUMIF(rentang syarat,syarat,rentang jumlah)** menjumlahkan yang memenuhi syarat.', 'Syarat berupa teks atau perbandingan diapit kutip: "Tuntas", ">=70".', '**persen tuntas = siswa tuntas / semua siswa × 100%**'))
  ],
  latihan: [
    isi('p6a', 1, 'B2:B8 berisi 60, 75, 82, 70, 55, 91, 68. Berapa hasil =COUNTIF(B2:B8,">=70")?', 4, '', [], 'Yang memenuhi: 75, 82, 70, dan 91. Jadi hasilnya 4.'),
    pg('p6b', 1, 'Menghitung siswa yang memilih "Silat" di kolom E memakai…', ['=COUNTIF(E2:E30,"Silat")', '=SUMIF(E2:E30,"Silat")', '=COUNT(E2:E30)', '=IF(E2:E30,"Silat")'], 'Yang dicari banyaknya, dengan satu syarat.'),
    isi('p6c', 1, 'Kelas A: 12, 9, 14 botol. Kelas B: 10, 7 botol. Berapa hasil SUMIF untuk Kelas A?', 35, 'botol', [], 'jumlah = 12 + 9 + 14 = 35 botol'),
    pasang('p6d', 1, 'Pasangkan pertanyaan dengan fungsinya.', [['Berapa hari hujan bulan ini?', 'COUNTIF'], ['Berapa rupiah untuk transportasi?', 'SUMIF'], ['Berapa rupiah seluruhnya?', 'SUM']], 'Banyak dengan syarat, jumlah dengan syarat, dan jumlah semuanya.'),
    bs('p6e', 1, 'Syarat ">=70" di COUNTIF ditulis tanpa tanda kutip.', false, 'Di COUNTIF, perbandingan harus diapit tanda kutip.'),
    isi('p6f', 2, 'Dari 32 siswa, =COUNTIF(B2:B33,">=70") menghasilkan 24. Berapa persen yang tuntas?', 75, '%', [], 'persen tuntas = 24 / 32 × 100% = 75%'),
    isi('p6g', 2, 'SUMIF untuk Voli menghasilkan 540 dan COUNTIF-nya 12. Berapa rata-ratanya?', 45, '', [], 'rata-rata = 540 / 12 = 45'),
    pg('p6h', 2, 'Kelas di kolom B, tabungan di kolom C. Jumlah tabungan VII-3…', ['=SUMIF(B2:B50,"VII-3",C2:C50)', '=SUMIF(C2:C50,"VII-3",B2:B50)', '=COUNTIF(B2:B50,"VII-3")', '=SUM(B2:C50)'], 'Yang diperiksa kolom B, yang dijumlahkan kolom C.'),
    semua('p6i', 2, 'C2:C7 berisi 5, 10, 15, 10, 20, 8. Pilih semua rumus yang hasilnya 2.', ['=COUNTIF(C2:C7,10)', '=COUNTIF(C2:C7,">=15")', '=COUNTIF(C2:C7,"<10")'], ['=COUNTIF(C2:C7,">=10")', '=COUNT(C2:C7)'], 'Yang sama dengan 10 ada dua. Yang 15 ke atas: 15 dan 20. Yang kurang dari 10: 5 dan 8.'),
    pg('p6j', 2, 'COUNTIF untuk "tuntas" menghasilkan 0, padahal ada yang tertulis "Tuntas " dengan spasi. Artinya…', ['Tulisan datanya harus diseragamkan dulu', 'Fungsinya rusak', 'Datanya terlalu sedikit', 'Harus memakai SUM'], 'Spasi di belakang membuat isinya berbeda.'),
    isi('p6k', 3, '=COUNTIF(D2:D41,"L") menghasilkan 18, dan semua sel terisi L atau P. Berapa siswa perempuan?', 22, 'siswa', [], 'banyak siswa = 41 − 2 + 1 = 40 siswa\nperempuan = 40 − 18 = 22 siswa'),
    baru('p6l', 1, r => { const s = r(0, 45), L = [0, 1, 2, 3, 4, 5].map(i => 50 + (s * 7 + i * 19) % 46), b = pilih(r, [65, 70, 75]), Y = L.filter(x => x >= b); return isi('p6l', 1, `B2:B7 berisi ${L.join(', ')}. Berapa hasil =COUNTIF(B2:B7,">=${b}")?`, Y.length, '', [], `Yang ${b} ke atas: ${Y.length ? Y.join(', ') : 'tidak ada'}. Jadi hasilnya ${Y.length}.`); }),
    baru('p6m', 2, r => { const n = pilih(r, [25, 30, 32, 40]), p = pilih(r, [40, 50, 60, 75, 80].filter(x => Number.isInteger(n * x / 100))), a = n * p / 100; return isi('p6m', 2, `COUNTIF menghasilkan ${a} dan COUNT menghasilkan ${n}. Berapa persen yang memenuhi syarat?`, p, '%', [], `persen = ${a} / ${n} × 100% = ${p}%`); }),
    baru('p6n', 3, r => { const s = r(0, 79), L = [2 + s % 8, 2 + (s * 3 + 1) % 8, 4 + s % 5, 2 + Math.floor(s / 10), 3 + s % 7].map(x => x * 1000), J = L[0] + L[2] + L[4]; return isi('p6n', 3, `Catatan: Jajan ${angka(L[0])}, Ongkos ${angka(L[1])}, Jajan ${angka(L[2])}, Ongkos ${angka(L[3])}, Jajan ${angka(L[4])}. Berapa rupiah SUMIF Jajan dikurangi SUMIF Ongkos?`, J - L[1] - L[3], 'rupiah', [], `Jajan = ${angka(L[0])} + ${angka(L[2])} + ${angka(L[4])} = ${angka(J)}\nOngkos = ${angka(L[1])} + ${angka(L[3])} = ${angka(L[1] + L[3])}\nselisih = ${angka(J)} − ${angka(L[1] + L[3])} = ${angka(J - L[1] - L[3])}`); })
  ]
};

// ═══ Pertemuan 7 ═══
const P7 = {
  menit: 13, tujuan: ['Mengurutkan dan menyaring data', 'Memilih grafik yang sesuai dengan tujuannya'],
  langkah: [
    langkah('Mana juaranya?',
      bicara(['box', 'Daftar 200 peserta lomba ini urut abjad. Juaranya nomor berapa, ya?'], ['bot', 'Urutkan menurut nilainya. Juaranya naik ke atas.', 'senang']),
      cek('Mengurutkan dari terbesar ke terkecil berguna untuk…', ['Melihat peringkat', 'Menghapus data', 'Mengubah nilainya'], 'Yang teratas langsung terlihat.', 'Apa yang ada di baris paling atas sesudah diurutkan?')),
    langkah('Urutkan dan saring',
      alat('UrutSaring', 'Ini nilai lomba tujuh siswa. Ubah urutan dan saringannya.', { misi: { teks: 'Tampilkan hanya yang nilainya 70 ke atas, dari yang tertinggi.', hasil: 'Lima siswa, dimulai dari Haikal dengan nilai 91.' } }),
      banding(['Urutkan (Sort)', 'petrol', 'Semua baris tetap terlihat', 'Letak barisnya berpindah'], ['Saring (Filter)', 'amber', 'Hanya yang memenuhi syarat', 'Yang lain disembunyikan, tidak dihapus'])),
    langkah('Hati-hati saat mengurutkan',
      awas('Pilih **seluruh tabel**, bukan satu kolom saja. Kalau hanya kolom nilai yang diurutkan, nama dan nilainya tidak lagi berpasangan.'),
      cek('Sesudah mengurutkan satu kolom saja, yang terjadi…', ['Nilai Aulia bisa pindah ke baris Fahri', 'Tidak ada masalah', 'Tabelnya terhapus'], 'Pasangannya tertukar, dan sulit dikembalikan.', 'Namanya diam, nilainya berpindah. Apa akibatnya?')),
    langkah('Empat jenis grafik',
      tabel([['Grafik', 'Cocok untuk'], ['Kolom', 'membandingkan beberapa kelompok'], ['Batang', 'membandingkan, kalau namanya panjang'], ['Lingkaran', 'bagian dari keseluruhan, paling banyak 6 bagian'], ['Garis', 'perubahan dari waktu ke waktu']])),
    langkah('Pilih grafiknya',
      alat('PilihGrafik', 'Baca tujuannya, lalu pilih grafik yang paling pas.', { misi: { teks: 'Temukan grafik yang tepat untuk keempat data.', hasil: 'Grafik dipilih dari tujuannya, bukan dari cantiknya.' } })),
    langkah('Persen di grafik lingkaran',
      rumus('persen bagian = nilai bagian / jumlah semua × 100%'),
      contoh('Uang saku Zahra', 'Zahra memakai Rp12.000 untuk jajan, Rp5.000 ongkos, dan Rp8.000 ditabung. Berapa persen yang ditabung?', [
        ['jumlah semua = semua bagian ditambahkan', 'jumlah semua = 12.000 + 5.000 + 8.000 = 25.000 rupiah'], ['persen bagian = nilai bagian / jumlah semua × 100%', 'persen ditabung = 8.000 / 25.000 × 100% = 32%']
      ], 'Yang ditabung 32%'),
      cekAngka('Hobi 20 siswa: olahraga 9, musik 6, melukis 5. Berapa persen irisan musik?', 30, '%', '6 / 20 × 100% = 30%.', 'Bagi yang memilih musik dengan semua siswa.', 'persen musik = 6 / 20 × 100% = 30%')),
    langkah('Grafik yang jujur',
      teks('Sumbu tegak grafik kolom sebaiknya mulai dari **0**. Kalau mulai dari 90, selisih 91 dan 93 terlihat tiga kali lipat, padahal hanya 2.'),
      catat('Beri **judul** dan **satuan**.', 'Sumbu tegak grafik kolom mulai dari 0.', 'Jangan memakai lebih dari 6 irisan di grafik lingkaran.')),
    langkah('Ringkasan',
      catat('**Urutkan** memindahkan baris, **saring** menyembunyikan baris.', 'Urutkan seluruh tabel, bukan satu kolom.', 'Kolom dan batang membandingkan, lingkaran menunjukkan bagian, garis menunjukkan perubahan.', '**persen bagian = nilai bagian / jumlah semua × 100%**'))
  ],
  latihan: [
    pasang('p7a', 1, 'Pasangkan tujuan dengan grafiknya.', [['Suhu tiap jam dari pagi sampai sore', 'garis'], ['Bagian sampah organik dan plastik', 'lingkaran'], ['Banyak siswa tiap kelas', 'kolom']], 'Perubahan waktu, bagian dari keseluruhan, dan perbandingan.'),
    pg('p7b', 1, 'Ilham hanya ingin melihat siswa VII-3 tanpa menghapus yang lain. Ia memakai…', ['Saring', 'Urutkan', 'SUM', 'Hapus baris'], 'Saring menyembunyikan baris yang tidak memenuhi syarat.'),
    bs('p7c', 1, 'Baris yang tersembunyi karena disaring sudah terhapus.', false, 'Datanya masih ada dan muncul lagi kalau saringannya dimatikan.'),
    pg('p7d', 1, 'Grafik lingkaran kurang cocok untuk…', ['Tinggi badan 15 siswa', 'Bagian waktu tidur, sekolah, dan bermain', 'Persentase tiga jenis sampah', 'Bagian uang saku'], 'Tinggi badan bukan bagian dari satu keseluruhan, dan irisannya terlalu banyak.'),
    isi('p7e', 1, 'Suara pemilihan ketua: 14, 11, dan 7. Berapa persen untuk yang mendapat 14 kalau semuanya 32 suara? Tulis satu angka di belakang koma.', 43.8, '%', [], 'persen = 14 / 32 × 100% = 43,75%, dibulatkan menjadi 43,8%', .06),
    isi('p7f', 2, 'Pilihan ekskul 40 siswa: futsal 16, tari 10, pramuka 14. Berapa persen irisan tari?', 25, '%', [], 'persen tari = 10 / 40 × 100% = 25%'),
    urut('p7g', 2, 'Urutkan langkah membuat grafik.', ['Menentukan tujuannya', 'Memilih data beserta judul kolomnya', 'Memilih jenis grafik', 'Memberi judul dan satuan'], 'Tujuannya menentukan jenis grafik yang dipakai.'),
    pg('p7h', 2, 'Grafik kolom sumbu tegaknya mulai dari 80. Dua kolom nilainya 82 dan 84. Kesan yang salah adalah…', ['Yang satu dua kali lipat yang lain', 'Keduanya sama', 'Nilainya di bawah 80', 'Datanya hanya satu'], 'Tinggi kolomnya 2 dan 4 dari garis bawah, padahal selisih sebenarnya hanya 2.'),
    semua('p7i', 2, 'Pilih semua data yang cocok digambar dengan grafik garis.', ['Berat bayi tiap bulan', 'Tinggi air sungai tiap hari', 'Tabungan tiap minggu'], ['Warna kesukaan siswa', 'Banyak siswa tiap ekskul'], 'Grafik garis untuk data yang berurutan menurut waktu.'),
    pg('p7j', 2, 'Data diurutkan dari terkecil: 45, 52, 60, 71, 88. Sesudah menambah 57 dan diurutkan lagi, 57 ada di urutan…', ['3', '2', '6', '4'], 'Urutannya 45, 52, 57, 60, 71, 88. Jadi 57 di urutan ke-3.'),
    isi('p7k', 3, 'Di grafik lingkaran, irisan "sepeda" 35% dari 60 siswa. Berapa siswa?', 21, 'siswa', [], 'banyak siswa = 35% × 60 = 21 siswa'),
    baru('p7l', 1, r => { const n = pilih(r, [20, 25, 40, 50]), p = pilih(r, [12, 20, 24, 30, 36, 40].filter(x => Number.isInteger(n * x / 100))), a = n * p / 100; return isi('p7l', 1, `Dari ${n} siswa, ${a} memilih voli. Berapa persen irisannya di grafik lingkaran?`, p, '%', [], `persen voli = ${a} / ${n} × 100% = ${p}%`); }),
    baru('p7m', 2, r => { const D = [['tinggi kecambah tiap hari', 'Garis'], ['bagian uang kas untuk tiap keperluan', 'Lingkaran'], ['banyak buku di tiap rak', 'Kolom'], ['harga bensin tiap bulan', 'Garis'], ['persentase jenis darah satu kelas', 'Lingkaran'], ['banyak medali tiap sekolah', 'Kolom']], x = pilih(r, D); return pg('p7m', 2, `Grafik yang paling cocok untuk ${x[0]}…`, [x[1], ...['Garis', 'Lingkaran', 'Kolom'].filter(y => y !== x[1])], { Garis: 'Datanya berurutan menurut waktu.', Lingkaran: 'Yang ditunjukkan bagian dari satu keseluruhan.', Kolom: 'Yang dibandingkan beberapa kelompok.' }[x[1]]); }),
    baru('p7n', 3, r => { const n = pilih(r, [40, 60, 80, 120]), p = pilih(r, [15, 25, 35, 45]), a = n * p / 100; return isi('p7n', 3, `Irisan "jalan kaki" ${p}% dari ${n} siswa. Berapa siswa?`, a, 'siswa', [], `banyak siswa = ${p}% × ${n} = ${a} siswa`); })
  ]
};

// ═══ Pertemuan 8 ═══
const P8 = {
  menit: 15, tujuan: ['Membersihkan data sebelum diolah', 'Menarik kesimpulan yang didukung data'],
  langkah: [
    langkah('Rata-rata yang mustahil',
      bicara(['box', 'Rata-rata nilai kelasku 168! Hebat sekali, kan?', 'senang'], ['bot', 'Nilai paling tinggi 100, Box. Pasti ada data yang salah.', 'biasa']),
      cek('Yang dilakukan lebih dulu…', ['Memeriksa datanya', 'Memajang hasilnya', 'Mengganti rumusnya'], 'Rumusnya bisa saja benar, datanya yang keliru.', 'Bisakah rata-rata lebih besar daripada nilai tertinggi yang mungkin?')),
    langkah('Bersihkan datanya',
      alat('BersihkanData', 'Data survei tujuh siswa. Tekan sel yang isinya bermasalah.', { misi: { teks: 'Temukan kelima masalahnya.', hasil: 'Rata-rata nilainya sekarang 76, dan itu masuk akal.' } }),
      catat('**Penulisan berbeda** untuk hal yang sama.', '**Angka ditulis dengan huruf.**', '**Data kembar.**', '**Nilai yang tidak mungkin.**', '**Sel kosong** yang seharusnya terisi.')),
    langkah('Dari pertanyaan ke rumus',
      tabel([['Pertanyaan', 'Rumus'], ['Berapa rata-rata jam belajar?', 'AVERAGE'], ['Berapa siswa yang belajar 2 jam lebih?', 'COUNTIF'], ['Berapa jumlah jam belajar siswa perempuan?', 'SUMIF'], ['Siapa yang perlu dibantu?', 'IF']]),
      ingat('Tulis **pertanyaannya dulu**, baru pilih rumusnya. Tanpa pertanyaan, rumus hanya menghasilkan angka.')),
    langkah('Analisis survei kecil',
      alat('LembarMini', undefined, { tugas: 'Datanya sudah bersih. Isi kolom F.', tabel: [['Nama', 'JK', 'Jam', 'Nilai', 'Pertanyaan', 'Hasil'], ['Aulia', 'P', 2, 78, 'Rata-rata jam', ''], ['Fahri', 'L', 1, 64, 'Siswa nilai ≥ 70', ''], ['Haikal', 'L', 2, 81, 'Jumlah jam P', ''], ['Nisa', 'P', 3, 90, '', ''], ['Rizki', 'L', 1, 70, '', ''], ['Zahra', 'P', 3, 73, '', '']], jawaban: [{ sel: 'F2', nilai: 2, fungsi: ['AVERAGE'], rumusKunci: '=AVERAGE(C2:C7)' }, { sel: 'F3', nilai: 5, fungsi: ['COUNTIF'], rumusKunci: '=COUNTIF(D2:D7,">=70")' }, { sel: 'F4', nilai: 8, fungsi: ['SUMIF'], rumusKunci: '=SUMIF(B2:B7,"P",C2:C7)' }], misi: { teks: 'Jawab tiga pertanyaan survei dengan rumus.', hasil: 'Tiga fungsi, tiga jawaban. Sekarang tinggal menyimpulkannya.' } })),
    langkah('Membandingkan kelompok',
      contoh('Belajar lama dan sebentar', 'Yang belajar 2 jam atau lebih nilainya 78, 81, 90, 73. Yang belajar 1 jam nilainya 64 dan 70. Berapa selisih rata-ratanya?', [
        ['rata-rata = jumlah semua data / banyak data', 'rata-rata 2 jam lebih = (78 + 81 + 90 + 73) / 4 = 322 / 4 = 80,5'], ['cara yang sama untuk kelompok kedua', 'rata-rata 1 jam = (64 + 70) / 2 = 134 / 2 = 67'], ['selisih = rata-rata besar − rata-rata kecil', 'selisih = 80,5 − 67 = 13,5']
      ], 'Yang belajar lebih lama unggul 13,5'),
      cekAngka('Kelompok A: 82, 76, 88. Kelompok B: 70, 74. Berapa selisih rata-ratanya?', 10, '', '82 − 72 = 10.', 'Hitung rata-rata tiap kelompok lebih dulu.', 'rata-rata A = (82 + 76 + 88) / 3 = 246 / 3 = 82\nrata-rata B = (70 + 74) / 2 = 144 / 2 = 72\nselisih = 82 − 72 = 10')),
    langkah('Menyimpulkan dengan jujur',
      banding(['Didukung data', 'petrol', '"Di survei ini, yang belajar lebih lama rata-ratanya lebih tinggi."', 'Menyebut angkanya'], ['Terlalu jauh', 'karang', '"Belajar 3 jam pasti dapat 90."', '"Semua siswa Indonesia begitu."']),
      cek('Survei hanya diisi 6 siswa. Kesimpulan yang tepat berlaku untuk…', ['Keenam siswa itu, dan perlu data lebih banyak untuk sekelas', 'Seluruh sekolah', 'Semua orang'], 'Enam orang belum mewakili semuanya.', 'Siapa saja yang benar-benar ditanya?')),
    langkah('Ringkasan',
      catat('Bersihkan dulu: penulisan, angka, data kembar, nilai mustahil, sel kosong.', 'Mulai dari **pertanyaan**, baru pilih rumus dan grafiknya.', 'Bandingkan kelompok dengan rata-ratanya.', 'Kesimpulan menyebut angka dan siapa yang disurvei.'))
  ],
  latihan: [
    pasang('p8a', 1, 'Pasangkan data dengan masalahnya.', [['Umur 135 tahun', 'nilai yang tidak mungkin'], ['"tiga"', 'angka ditulis dengan huruf'], ['Nama dan jawaban yang sama dua kali', 'data kembar']], 'Ketiganya membuat hasil hitungan keliru.'),
    pg('p8b', 1, 'Kolom kelas berisi VII-1, VII 1, dan 7-1 untuk kelas yang sama. Yang dilakukan…', ['Menyeragamkan penulisannya', 'Menghapus kolomnya', 'Membiarkannya', 'Menjumlahkannya'], 'COUNTIF menganggap ketiganya berbeda.'),
    bs('p8c', 1, 'Data yang aneh boleh langsung dihapus tanpa dicek.', false, 'Cek dulu ke sumbernya. Bisa jadi hanya salah ketik dan bisa dibetulkan.'),
    isi('p8d', 1, 'Nilai 75, 80, 850, dan 70. Sesudah dicek, 850 seharusnya 85. Berapa rata-rata yang benar?', 77.5, '', [], 'rata-rata = (75 + 80 + 85 + 70) / 4 = 310 / 4 = 77,5'),
    urut('p8e', 1, 'Urutkan langkah analisis data.', ['Membuat pertanyaan', 'Mengumpulkan data', 'Membersihkan data', 'Menghitung dan menggambar grafik', 'Menulis kesimpulan'], 'Data dibersihkan sebelum dihitung.'),
    isi('p8f', 2, 'Kelompok A rata-ratanya 84. Kelompok B nilainya 72, 78, dan 75. Berapa selisih rata-ratanya?', 9, '', [], 'rata-rata B = (72 + 78 + 75) / 3 = 225 / 3 = 75\nselisih = 84 − 75 = 9'),
    semua('p8g', 2, 'Pilih semua kesimpulan yang didukung data: dari 30 siswa VII-3, 21 berjalan kaki ke sekolah.', ['70% siswa VII-3 berjalan kaki', '9 siswa VII-3 tidak berjalan kaki'], ['Semua siswa sekolah ini berjalan kaki', 'Siswa VII-3 tidak punya sepeda'], 'persen = 21 / 30 × 100% = 70%\ntidak berjalan kaki = 30 − 21 = 9 siswa'),
    pg('p8h', 2, 'Pertanyaannya "berapa siswa yang tidur kurang dari 7 jam?" Lama tidur di kolom C. Rumusnya…', ['=COUNTIF(C2:C31,"<7")', '=SUMIF(C2:C31,"<7")', '=COUNTIF(C2:C31,"<=7")', '=MIN(C2:C31)'], 'Yang ditanya banyaknya, dan tepat 7 jam tidak ikut.'),
    pg('p8i', 2, 'Yang makan es krim lebih banyak ternyata lebih sering berenang. Kesimpulan yang hati-hati…', ['Mungkin keduanya karena cuaca panas', 'Es krim membuat orang bisa berenang', 'Berenang membuat es krim murah', 'Datanya pasti palsu'], 'Dua hal yang naik bersama belum tentu yang satu menyebabkan yang lain.'),
    isi('p8j', 2, 'Dari 35 formulir, 3 kembar dan 2 kosong. Berapa data yang bisa dipakai?', 30, 'data', [], 'data yang dipakai = 35 − 3 − 2 = 30 data'),
    isi('p8k', 3, 'Rata-rata 5 siswa 74. Ternyata satu nilai tertulis 50, seharusnya 80. Berapa rata-rata yang benar?', 80, '', [], 'jumlah lama = 74 × 5 = 370\njumlah benar = 370 − 50 + 80 = 400\nrata-rata = 400 / 5 = 80'),
    baru('p8l', 1, r => { const n = r(25, 40), a = r(1, 4), b = r(1, 4); return isi('p8l', 1, `Dari ${n} formulir survei, ${a} kembar dan ${b} kosong. Berapa data yang bisa dipakai?`, n - a - b, 'data', [], `data yang dipakai = ${n} − ${a} − ${b} = ${n - a - b} data`); }),
    baru('p8m', 2, r => { const a = r(74, 90), b = a - r(3, 12), d = pilih(r, [2, 4]); return isi('p8m', 2, `Kelompok A: ${a - d}, ${a}, dan ${a + d}. Kelompok B: ${b - d} dan ${b + d}. Berapa selisih rata-ratanya?`, a - b, '', [], `rata-rata A = (${a - d} + ${a} + ${a + d}) / 3 = ${3 * a} / 3 = ${a}\nrata-rata B = (${b - d} + ${b + d}) / 2 = ${2 * b} / 2 = ${b}\nselisih = ${a} − ${b} = ${a - b}`); }),
    baru('p8n', 3, r => { const n = pilih(r, [4, 5]), m = pilih(r, [66, 70, 74, 78]), x = r(40, 56), y = x + n * r(2, 5); return isi('p8n', 3, `Rata-rata ${n} nilai adalah ${m}. Satu nilai tertulis ${x}, seharusnya ${y}. Berapa rata-rata yang benar?`, m + (y - x) / n, '', [], `jumlah lama = ${m} × ${n} = ${m * n}\njumlah benar = ${m * n} − ${x} + ${y} = ${m * n - x + y}\nrata-rata = ${m * n - x + y} / ${n} = ${m + (y - x) / n}`); })
  ]
};

// ═══ Cek awal dan cek akhir ═══
const cekAwal = [
  soalCek(1, 'a1', 1, 'Sel di kolom C baris 6 alamatnya…', ['C6', '6C', 'C:6', 'F3'], 'Huruf kolom dulu, lalu angka baris.'),
  soalCek(1, 'a2', 2, 'Banyak sel di rentang B2:C6 adalah…', ['10', '8', '5', '12'], 'banyak baris = 6 − 2 + 1 = 5 baris\nbanyak sel = 5 × 2 = 10 sel'),
  soalCek(2, 'a3', 1, 'Rumus untuk menjumlahkan B2 sampai B9…', ['=SUM(B2:B9)', 'SUM(B2:B9)', '=SUM(B2,B9)', '=TAMBAH(B2:B9)'], 'Diawali tanda =, dan titik dua berarti sampai.'),
  soalCek(2, 'a4', 2, 'B2:B5 berisi 12, 18, 9, 21. Hasil =AVERAGE(B2:B5) adalah…', ['15', '60', '12', '21'], 'jumlah = 12 + 18 + 9 + 21 = 60\nrata-rata = 60 / 4 = 15'),
  soalCek(3, 'a5', 1, 'Rumus =B2-C2 disalin ke baris 7 menjadi…', ['=B7-C7', '=B2-C7', '=B2-C2', '=G2-H2'], 'Alamatnya bergeser mengikuti baris.'),
  soalCek(3, 'a6', 2, 'Hadir 18 dari 24 hari. Persentasenya…', ['75%', '18%', '80%', '42%'], 'persen = 18 / 24 × 100% = 75%'),
  soalCek(4, 'a7', 1, 'Fungsi untuk mencari nilai paling kecil…', ['MIN', 'MAX', 'COUNT', 'SUM'], 'MIN dari kata minimum.'),
  soalCek(4, 'a8', 2, 'D2:D6 berisi 7, "izin", 9, kosong, 8. Hasil =COUNT(D2:D6) adalah…', ['3', '4', '5', '24'], 'Yang berupa angka: 7, 9, dan 8.'),
  soalCek(5, 'a9', 1, 'B2 berisi 70. Hasil =IF(B2>=70,"Ya","Tidak") adalah…', ['Ya', 'Tidak', '70', 'Kosong'], '70 memenuhi lebih dari atau sama dengan 70.'),
  soalCek(5, 'a10', 2, 'C2 berisi 30. Hasil =IF(C2>30,C2*2,C2+5) adalah…', ['35', '60', '30', '65'], '30 tidak lebih dari 30, jadi memakai bagian ketiga.\nhasil = 30 + 5 = 35'),
  soalCek(6, 'a11', 1, 'Menghitung banyak siswa yang berketerangan "Tuntas" memakai…', ['COUNTIF', 'SUMIF', 'MAX', 'AVERAGE'], 'Menghitung banyak sel yang memenuhi syarat.'),
  soalCek(6, 'a12', 2, 'B2:B7 berisi 50, 72, 88, 70, 64, 95. Hasil =COUNTIF(B2:B7,">70") adalah…', ['3', '4', '2', '6'], 'Yang lebih dari 70: 72, 88, dan 95.'),
  soalCek(7, 'a13', 1, 'Grafik untuk perubahan suhu dari pagi sampai malam…', ['Garis', 'Lingkaran', 'Batang', 'Tidak perlu grafik'], 'Datanya berurutan menurut waktu.'),
  soalCek(7, 'a14', 2, 'Dari 50 siswa, 11 memilih tari. Irisannya di grafik lingkaran…', ['22%', '11%', '39%', '55%'], 'persen = 11 / 50 × 100% = 22%'),
  soalCek(8, 'a15', 1, 'Nilai 910 di data ulangan termasuk…', ['Nilai yang tidak mungkin', 'Data kembar', 'Sel kosong', 'Data kategori'], 'Nilai ulangan paling tinggi 100.'),
  soalCek(8, 'a16', 2, 'Kelompok A: 80 dan 90. Kelompok B: 70 dan 76. Selisih rata-ratanya…', ['12', '10', '14', '24'], 'rata-rata A = (80 + 90) / 2 = 85\nrata-rata B = (70 + 76) / 2 = 73\nselisih = 85 − 73 = 12')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Sel di kolom F baris 3 alamatnya…', ['F3', '3F', 'F:3', 'C6'], 'Huruf kolom dulu, lalu angka baris.'),
  soalCek(1, 'b2', 2, 'Banyak sel di rentang C3:E7 adalah…', ['15', '12', '8', '21'], 'banyak baris = 7 − 3 + 1 = 5 baris\nbanyak sel = 5 × 3 = 15 sel'),
  soalCek(2, 'b3', 1, 'Rumus untuk rata-rata D2 sampai D12…', ['=AVERAGE(D2:D12)', 'AVERAGE(D2:D12)', '=AVERAGE(D2,D12)', '=RATA(D2:D12)'], 'Diawali tanda =, dan titik dua berarti sampai.'),
  soalCek(2, 'b4', 2, 'C2:C5 berisi 25, 31, 19, 45. Hasil =AVERAGE(C2:C5) adalah…', ['30', '120', '25', '45'], 'jumlah = 25 + 31 + 19 + 45 = 120\nrata-rata = 120 / 4 = 30'),
  soalCek(3, 'b5', 1, 'Rumus =D4*E4 disalin ke baris 11 menjadi…', ['=D11*E11', '=D4*E11', '=D4*E4', '=K4*L4'], 'Alamatnya bergeser mengikuti baris.'),
  soalCek(3, 'b6', 2, 'Terjual 27 dari 45 tiket. Persentasenya…', ['60%', '27%', '18%', '72%'], 'persen = 27 / 45 × 100% = 60%'),
  soalCek(4, 'b7', 1, 'Fungsi untuk menghitung semua sel yang terisi, termasuk teks…', ['COUNTA', 'COUNT', 'MIN', 'MAX'], 'Huruf A dari kata all, artinya semua.'),
  soalCek(4, 'b8', 2, 'E2:E6 berisi 14, 6, 20, 11, 9. Hasil =MAX(E2:E6)-MIN(E2:E6) adalah…', ['14', '20', '6', '26'], 'jangkauan = 20 − 6 = 14'),
  soalCek(5, 'b9', 1, 'B2 berisi 59. Hasil =IF(B2<60,"Ulang","Lanjut") adalah…', ['Ulang', 'Lanjut', '59', 'Kosong'], '59 kurang dari 60, jadi syaratnya benar.'),
  soalCek(5, 'b10', 2, 'C2 berisi 40. Hasil =IF(C2>=40,C2-10,C2*2) adalah…', ['30', '80', '40', '70'], '40 memenuhi syaratnya.\nhasil = 40 − 10 = 30'),
  soalCek(6, 'b11', 1, 'Menjumlahkan uang yang keperluannya "Ongkos" memakai…', ['SUMIF', 'COUNTIF', 'MIN', 'COUNTA'], 'Menjumlahkan isi yang memenuhi syarat.'),
  soalCek(6, 'b12', 2, 'C2:C7 berisi 8, 12, 5, 12, 20, 9. Hasil =COUNTIF(C2:C7,"<10") adalah…', ['3', '2', '4', '22'], 'Yang kurang dari 10: 8, 5, dan 9.'),
  soalCek(7, 'b13', 1, 'Grafik untuk menunjukkan bagian tiap jenis sampah dari seluruhnya…', ['Lingkaran', 'Garis', 'Tabel kosong', 'Batang bertumpuk waktu'], 'Yang ditunjukkan bagian dari satu keseluruhan.'),
  soalCek(7, 'b14', 2, 'Dari 25 siswa, 9 naik sepeda. Irisannya di grafik lingkaran…', ['36%', '9%', '16%', '64%'], 'persen = 9 / 25 × 100% = 36%'),
  soalCek(8, 'b15', 1, 'Nama dan jawaban siswa yang sama tercatat dua kali disebut…', ['Data kembar', 'Nilai yang tidak mungkin', 'Data kategori', 'Rentang'], 'Salah satunya dihapus supaya tidak dihitung dua kali.'),
  soalCek(8, 'b16', 2, 'Kelompok A: 88 dan 92. Kelompok B: 78 dan 70. Selisih rata-ratanya…', ['16', '14', '18', '32'], 'rata-rata A = (88 + 92) / 2 = 90\nrata-rata B = (78 + 70) / 2 = 74\nselisih = 90 − 74 = 16')
];

const kartu = [
  ['Data angka dan data kategori', 'Angka bisa dihitung rata-ratanya. Kategori berupa kelompok, misalnya golongan darah.'],
  ['Alamat sel', 'Huruf kolom lalu angka baris. Contoh: B3.'],
  ['Rentang', 'Kumpulan sel berdekatan. B2:B6 berarti dari B2 sampai B6.'],
  ['Banyak sel di sebuah rentang', '(Baris akhir − baris awal + 1) dikali banyak kolomnya.'],
  ['Syarat sebuah rumus', 'Diawali tanda = dan memakai alamat sel.'],
  ['SUM', 'Menjumlahkan. Contoh: =SUM(B2:B6).'],
  ['AVERAGE', 'Rata-rata. Contoh: =AVERAGE(B2:B6).'],
  ['Titik dua dan koma', 'Titik dua berarti sampai, koma berarti dan.'],
  ['Auto Fill', 'Menyalin rumus dengan menarik pojok sel. Alamatnya ikut bergeser.'],
  ['Persen', 'Bagian / keseluruhan × 100%.'],
  ['#DIV/0!', 'Pembaginya nol atau kosong.'],
  ['#NAME?', 'Nama fungsinya salah ketik, atau teksnya belum diapit kutip.'],
  ['MAX dan MIN', 'MAX paling besar, MIN paling kecil.'],
  ['COUNT dan COUNTA', 'COUNT menghitung sel berisi angka. COUNTA semua yang terisi.'],
  ['Jangkauan', 'Nilai tertinggi − nilai terendah.'],
  ['Bentuk IF', '=IF(syarat,hasil kalau benar,hasil kalau salah)'],
  ['>= dan >', '>= ikut menghitung batasnya, > tidak.'],
  ['COUNTIF', 'Menghitung banyak sel yang memenuhi syarat. Contoh: =COUNTIF(B2:B9,">=70").'],
  ['SUMIF', 'Menjumlahkan yang memenuhi syarat: rentang syarat, syarat, rentang jumlah.'],
  ['Urutkan dan saring', 'Urutkan memindahkan baris. Saring menyembunyikan baris.'],
  ['Memilih grafik', 'Kolom membandingkan, lingkaran menunjukkan bagian, garis menunjukkan perubahan waktu.'],
  ['Lima masalah data', 'Penulisan berbeda, angka jadi huruf, data kembar, nilai mustahil, sel kosong.']
];

const tanya = [
  { tanya: 'Kenapa rumusku tampil sebagai tulisan?', alur: [
    { bot: 'Apa huruf pertama di sel itu?', opsi: ['Bukan tanda =', 'Tanda ='], ya: 'Itu sebabnya. Aplikasi mengira kamu menulis teks.', tidak: 'Kalau sudah ada, mungkin selnya berformat Text. Ubah ke General, lalu tekan Enter lagi.' },
    { bot: 'Jadi menulis rumus selalu dimulai dengan…', opsi: ['Tanda =', 'Tanda kutip'], ya: 'Biasakan itu dulu.', tidak: 'Tanda kutip justru membuatnya jadi teks.' }
  ], tutup: 'Tambahkan tanda = di paling depan, lalu tekan Enter.' },
  { tanya: 'Kenapa rata-rataku berbeda dengan teman?', alur: [
    { bot: 'Siswa yang tidak ikut ulangan ditulis 0 atau dikosongkan?', opsi: ['Yang satu 0, yang satu kosong', 'Sama-sama kosong'], ya: 'Nah, itu bedanya.', tidak: 'Kalau begitu, cek apakah rentangnya sama.' },
    { bot: 'AVERAGE menghitung sel yang…', opsi: ['Berisi angka, termasuk 0', 'Semuanya, termasuk yang kosong'], ya: 'Jadi 0 membuat rata-ratanya turun.', tidak: 'Sel kosong dilewati.' }
  ], tutup: 'Nilai 0 dan sel kosong berbeda artinya. Sepakati dulu: tidak ikut ditulis kosong, nilainya nol ditulis 0.' },
  { tanya: 'Kapan memakai koma, kapan titik dua?', alur: [
    { bot: '=SUM(B2:B10) menjumlahkan berapa sel?', opsi: ['9 sel', '2 sel'], ya: 'Dari B2 terus sampai B10.', tidak: 'Titik dua artinya sampai, jadi yang di tengah ikut.' },
    { bot: 'Kalau =SUM(B2,B10)?', opsi: ['2 sel', '9 sel'], ya: 'Hanya B2 dan B10.', tidak: 'Koma artinya dan.' }
  ], tutup: 'Titik dua: sampai. Koma: dan.' },
  { tanya: 'Kenapa IF-ku muncul #NAME? terus?', alur: [
    { bot: 'Kata Tuntas di rumusmu diapit tanda kutip?', opsi: ['Belum', 'Sudah'], ya: 'Aplikasi mengira Tuntas itu nama sesuatu.', tidak: 'Kalau sudah, cek ejaan IF dan tanda kutipnya.' },
    { bot: 'Yang benar…', opsi: ['=IF(B2>=70,"Tuntas","Belum")', '=IF(B2>=70,Tuntas,Belum)'], ya: 'Teks selalu diapit kutip.', tidak: 'Itu yang membuatnya bingung.' }
  ], tutup: 'Semua teks di dalam rumus diapit tanda kutip dua. Angka tidak.' },
  { tanya: 'Apa bedanya COUNT, COUNTA, dan COUNTIF?', alur: [
    { bot: 'Kolomnya: 80, "sakit", kosong, 65. COUNT menghasilkan…', opsi: ['2', '3'], ya: 'Hanya 80 dan 65.', tidak: 'COUNT hanya melihat angka.' },
    { bot: 'COUNTA menghasilkan…', opsi: ['3', '4'], ya: 'Semua yang terisi.', tidak: 'Yang kosong tidak dihitung.' }
  ], tutup: 'COUNT: berisi angka. COUNTA: terisi apa saja. COUNTIF: memenuhi syarat yang kamu tentukan.' },
  { tanya: 'SUMIF punya tiga bagian, aku sering tertukar.', alur: [
    { bot: '"Berapa kilogram plastik?" Yang diperiksa kolom…', opsi: ['Jenis sampah', 'Berat'], ya: 'Di sana tertulis plastik atau bukan.', tidak: 'Kolom berat tidak memuat kata plastik.' },
    { bot: 'Yang dijumlahkan kolom…', opsi: ['Berat', 'Jenis sampah'], ya: 'Itu yang ditulis paling akhir.', tidak: 'Kata plastik tidak bisa dijumlahkan.' }
  ], tutup: 'Baca begini: periksa kolom ini, cari yang begini, jumlahkan kolom itu.' },
  { tanya: 'Boleh semua data dibuat grafik lingkaran?', alur: [
    { bot: 'Kalau semua irisannya digabung, seharusnya menjadi…', opsi: ['Satu keseluruhan, 100%', 'Berapa saja'], ya: 'Itu syaratnya.', tidak: 'Lingkarannya mewakili keseluruhan.' },
    { bot: 'Suhu Senin, Selasa, dan Rabu digabung menjadi satu keseluruhan?', opsi: ['Tidak', 'Ya'], ya: 'Jadi lingkaran tidak cocok.', tidak: 'Menjumlahkan suhu tiga hari tidak ada artinya.' }
  ], tutup: 'Lingkaran hanya untuk bagian dari satu keseluruhan. Untuk perubahan waktu, pakai garis.' },
  { tanya: 'Aku tidak punya Excel. Bisa tetap belajar?', alur: [
    { bot: 'Lembar kerja di materi ini bisa menghitung sungguhan?', opsi: ['Bisa', 'Tidak'], ya: 'Rumusnya sama dengan di Excel.', tidak: 'Coba tulis =SUM(B2:B5) di sana.' },
    { bot: 'Google Sheets dan LibreOffice Calc harus dibayar?', opsi: ['Tidak', 'Ya'], ya: 'Keduanya bisa dipakai gratis.', tidak: 'Keduanya gratis, dan fungsinya hampir sama.' }
  ], tutup: 'Berlatih di sini, di Google Sheets, atau di lab sekolah. Nama fungsinya sama.' }
];

export default {
  id: 'inf7-2', pertemuan: [P1, P2, P3, P4, P5, P6, P7, P8], cekAwal, cekAkhir, kartu, tanya,
  alat: { Pilah, CariSel, LembarMini, UrutSaring, PilihGrafik, BersihkanData }
};
