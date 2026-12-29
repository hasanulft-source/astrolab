// Informatika VII, Bab 4: Keseimbangan Digital. Isi permanen untuk siswa: materi empat pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Ceritanya berbeda dari kasus 07 sampai 10 dan dari Ujian Pangkat II. Kode gembok kasus tidak pernah ditulis di sini.
import { DuaKunci, KekuatanSandi, SebarUnggahan, TandaBahaya, WaktuLayar } from '../../alat/digital';
import { Pilah } from '../../alat/ukur';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, ingat, isi, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const ANAK = ['Nisa', 'Haikal', 'Zahra', 'Fahri', 'Aulia', 'Rizki', 'Cut Meurah', 'Ilham'];
const soalCek = (p, kunci, t, ...x) => ({ ...pg(kunci, t, ...x), p });

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 15, tujuan: ['Mengenali rekam jejak digital dan risikonya', 'Menulis komentar yang santun'],
  langkah: [
    langkah('Sudah dihapus, kok masih ada?',
      bicara(['box', 'Fotoku tidur sambil menganga sudah kuhapus. Aman!', 'senang'], ['bot', 'Aku baru menerimanya dari tiga grup, Box.', 'biasa']),
      cek('Mengapa foto yang sudah dihapus masih beredar?', ['Orang lain sudah menyimpannya', 'Tombol hapusnya rusak', 'Fotonya muncul sendiri'], 'Yang terhapus hanya unggahan aslinya.', 'Apa yang bisa dilakukan orang lain sebelum fotonya dihapus?')),
    langkah('Tiga jam saja',
      alat('SebarUnggahan', 'Tiap orang yang melihat membagikannya ke 3 orang lagi. Ini perumpamaan, kenyataannya bisa lebih cepat.', { misi: { teks: 'Tunggu tiga jam, lalu hapus unggahannya.', hasil: '39 salinan tetap beredar walaupun aslinya sudah dihapus.' } }),
      ingat('Semua yang kamu tinggalkan di internet disebut **rekam jejak digital**: unggahan, komentar, tanda suka, sampai riwayat pencarian.')),
    langkah('Dua macam jejak',
      banding(['Jejak aktif', 'petrol', 'Sengaja kamu buat', 'Unggahan, komentar', 'Profil dan foto'], ['Jejak pasif', 'amber', 'Terkumpul tanpa terasa', 'Lokasi, waktu membuka aplikasi', 'Situs yang dikunjungi']),
      cek('Aplikasi peta mencatat ke mana saja kamu pergi. Ini termasuk…', ['Jejak pasif', 'Jejak aktif', 'Bukan jejak digital'], 'Kamu tidak mengetiknya, tetapi datanya terkumpul.', 'Apakah kamu sengaja menulis catatan itu?')),
    langkah('Bocor, menyinggung, atau aman?',
      alat('Pilah', 'Akun ini rekaan. Bacalah enam unggahannya.', { sebut: 'Unggahan', kotak: ['Bocor data', 'Menyinggung', 'Aman'], isi: [
        ['Foto kartu pelajar baru', 0, 'Nama lengkap, nomor induk, dan sekolahnya terbaca.'], ['Video belajar main rapai', 2, 'Tidak ada data pribadi, dan menunjukkan kegiatan yang baik.'], ['"Suaramu kayak kaset rusak"', 1, 'Mengejek suara orang lain.'],
        ['"Sekeluarga ke Medan sampai Minggu!"', 0, 'Orang asing jadi tahu rumahnya kosong.'], ['Meniru cara jalan teman yang pincang', 1, 'Menertawakan keadaan tubuh orang.'], ['Resep bolu pisang buatan nenek', 2, 'Aman dan bermanfaat.']
      ], misi: { teks: 'Masukkan keenam unggahan ke kotaknya.', hasil: 'Empat dari enam unggahannya berisiko.' } })),
    langkah('Berapa persen yang berisiko?',
      rumus('persen berisiko = unggahan berisiko / semua unggahan × 100%'),
      contoh('Akun Fahri', 'Fahri memeriksa 25 unggahannya sendiri. Ada 4 yang membocorkan data dan 3 yang menyinggung. Berapa persen yang berisiko?', [
        ['unggahan berisiko = bocor data + menyinggung', 'unggahan berisiko = 4 + 3 = 7'],
        ['persen berisiko = unggahan berisiko / semua unggahan × 100%', 'persen berisiko = 7 / 25 × 100% = 28%']
      ], '28% unggahannya perlu diperbaiki atau dihapus'),
      cekAngka('Dari 40 unggahan Aulia, 6 berisiko. Berapa persen?', 15, '%', '6 / 40 × 100% = 15%.', 'Bagi yang berisiko dengan semua unggahannya.', 'persen berisiko = unggahan berisiko / semua unggahan × 100%\npersen berisiko = 6 / 40 × 100% = 15%')),
    langkah('Menulis dengan empati',
      teks('Grup, kolom komentar, dan permainan daring adalah **ruang publik virtual**. Di sana ada orang sungguhan yang membaca. **Empati** berarti membayangkan perasaannya sebelum menekan kirim.'),
      tabel([['Sebelum', 'Sesudah'], ['"Tulisanmu berantakan"', '"Idenya menarik, coba dirapikan paragrafnya"'], ['"Kamu payah, keluar saja"', '"Yuk latihan bareng sebelum main lagi"']]),
      cek('Ubahan paling santun untuk "Masakanmu aneh rasanya" adalah…', ['"Garamnya agak kurang, tapi teksturnya sudah pas."', '"Aneh, tapi ya sudahlah."', '"Lain kali beli saja."'], 'Menyebut bagian yang sudah baik dan yang bisa diperbaiki.', 'Komentar mana yang membuat orangnya ingin mencoba lagi?')),
    langkah('Empat pertanyaan sebelum unggah',
      catat('**Benarkah** isinya?', '**Perlukah** diunggah?', '**Baikkah** bagi orang lain?', '**Amankah** bagi diriku?'),
      teks('Jejak yang baik juga berguna. Karya, tulisan, dan kegiatanmu bisa dilihat calon sekolah atau tempat kerja bertahun-tahun lagi.')),
    langkah('Ringkasan',
      catat('**Rekam jejak digital**: semua yang kita tinggalkan di internet, aktif maupun pasif.', 'Unggahan yang dihapus bisa tetap beredar.', '**persen berisiko = unggahan berisiko / semua unggahan × 100%**', 'Sebelum unggah: benarkah, perlukah, baikkah, amankah?'))
  ],
  latihan: [
    pg('p1a', 1, 'Manakah yang termasuk jejak aktif?', ['Menulis komentar di video teman', 'Lokasi yang dicatat aplikasi cuaca', 'Lama membuka sebuah aplikasi', 'Riwayat situs di peramban'], 'Komentar sengaja ditulis. Tiga lainnya terkumpul sendiri.'),
    pasang('p1b', 1, 'Pasangkan unggahan dengan penilaiannya.', [['Foto nomor telepon ibu', 'bocor data'], ['Mengejek hasil lukisan teman', 'menyinggung'], ['Foto awan sore', 'aman']], 'Nomor telepon adalah data pribadi. Mengejek menyakiti orang. Foto awan tidak merugikan siapa pun.'),
    bs('p1c', 1, 'Kalau akunku dikunci, unggahanku tidak mungkin tersebar.', false, 'Pengikutmu tetap bisa menangkap layar dan menyebarkannya.'),
    pg('p1d', 1, 'Rizki mau mengunggah foto liburan. Kapan waktu yang paling aman?', ['Sesudah pulang ke rumah', 'Saat baru berangkat', 'Sehari sebelum berangkat, lengkap dengan jadwalnya', 'Saat rumahnya kosong'], 'Mengunggah sesudah pulang tidak memberi tahu orang asing bahwa rumahnya sedang kosong.'),
    semua('p1e', 2, 'Pilih semua yang sebaiknya tidak terlihat di foto.', ['Nomor rumah', 'Kartu identitas', 'Boarding pass'], ['Langit', 'Kucing'], 'Nomor rumah, kartu identitas, dan boarding pass memuat data yang bisa disalahgunakan.'),
    isi('p1f', 1, 'Dari 50 unggahan, 9 berisiko. Berapa persen?', 18, '%', [], 'persen berisiko = 9 / 50 × 100% = 18%'),
    isi('p1g', 2, 'Haikal punya 80 unggahan. Ia menghapus 12 unggahan yang bocor data dan 8 yang menyinggung. Berapa persen yang dihapus?', 25, '%', [], 'unggahan yang dihapus = 12 + 8 = 20\npersen = 20 / 80 × 100% = 25%'),
    pg('p1h', 2, 'Temanmu kalah lomba pidato. Komentar mana yang menunjukkan empati?', ['"Kamu sudah berani tampil. Mau kutemani latihan lagi?"', '"Sudah kuduga."', '"Makanya jangan ikut."', '"Pemenangnya memang jauh lebih bagus."'], 'Mengakui usahanya dan menawarkan bantuan.'),
    urut('p1i', 2, 'Urutkan yang sebaiknya dilakukan kalau kamu terlanjur mengunggah hal yang menyinggung.', ['Menghapus unggahannya', 'Meminta maaf kepada orangnya', 'Meminta teman tidak menyebarkannya lagi'], 'Hentikan penyebarannya dulu, perbaiki hubungan, lalu cegah salinannya beredar.'),
    pg('p1j', 2, 'Ada grup kelas, ruang obrolan permainan, dan kolom komentar berita. Ketiganya sama-sama…', ['Ruang publik virtual yang perlu etika', 'Tempat pribadi yang bebas aturan', 'Hanya untuk orang dewasa', 'Tidak meninggalkan jejak'], 'Di semuanya ada orang lain yang membaca, jadi sopan santun tetap berlaku.'),
    pg('p1k', 3, 'Tiap orang membagikan foto ke 4 orang yang berbeda. Berapa jumlah semua penerima sesudah tiga putaran?', ['84 orang', '64 orang', '12 orang', '48 orang'], 'putaran 1: 4 orang\nputaran 2: 4 × 4 = 16 orang\nputaran 3: 16 × 4 = 64 orang\njumlah = 4 + 16 + 64 = 84 orang'),
    baru('p1l', 1, r => { const n = pilih(r, [20, 25, 50]), p = pilih(r, [8, 12, 16, 20, 24, 32].filter(x => Number.isInteger(n * x / 100))), a = n * p / 100; return isi('p1l', 1, `${pilih(r, ANAK)} memeriksa ${n} unggahannya, dan ${a} di antaranya berisiko. Berapa persen?`, p, '%', [], `persen berisiko = unggahan berisiko / semua unggahan × 100%\npersen berisiko = ${a} / ${n} × 100% = ${p}%`); }),
    baru('p1m', 2, r => { const n = pilih(r, [20, 40, 60]), a = r(2, 5), b = pilih(r, [n * .2, n * .3, n * .4]) - a, p = (a + b) / n * 100; return b < 1 ? isi('p1m', 2, 'Dari 20 unggahan, 2 bocor data dan 4 menyinggung. Berapa persen yang berisiko?', 30, '%', [], 'berisiko = 2 + 4 = 6\npersen berisiko = 6 / 20 × 100% = 30%') : isi('p1m', 2, `Dari ${n} unggahan, ${a} bocor data dan ${b} menyinggung. Berapa persen yang berisiko?`, p, '%', [], `berisiko = ${a} + ${b} = ${a + b}\npersen berisiko = ${a + b} / ${n} × 100% = ${p}%`); }),
    baru('p1n', 3, r => { const n = pilih(r, [40, 50, 60, 80]), p = pilih(r, [30, 40, 50]), q = pilih(r, [10, 20]), a = n * p / 100, b = n * q / 100; return isi('p1n', 3, `Dari ${n} unggahan, ${p}% berisiko. Supaya tinggal ${q}% dari ${n}, berapa unggahan yang harus diperbaiki?`, a - b, 'unggahan', [], `berisiko sekarang = ${p}% × ${n} = ${a}\nbatas berisiko = ${q}% × ${n} = ${b}\nyang diperbaiki = ${a} − ${b} = ${a - b} unggahan`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 15, tujuan: ['Mengolah data waktu layar', 'Menyusun rencana detoks layar yang terukur'],
  langkah: [
    langkah('Ke mana perginya sore tadi?',
      bicara(['box', 'Aku hanya membuka HP sebentar. Kok sudah magrib?', 'kaget'], ['bot', 'Catatan HP-mu bilang 3 jam 10 menit, Box.']),
      cek('Mengapa perkiraan kita sering salah?', ['Waktu terasa cepat saat asyik', 'Jam di HP selalu salah', 'Baterainya cepat habis'], 'Karena itu kita memakai catatan, bukan perasaan.', 'Bandingkan rasanya menunggu 10 menit dan bermain 10 menit.')),
    langkah('Lihat datanya',
      teks('Hampir semua HP mencatat **waktu layar** di menu Pengaturan. Isinya lama pemakaian tiap hari dan aplikasi yang paling sering dibuka.'),
      tabel([['Hari', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'], ['Menit', 140, 160, 150, 130, 190, 320, 310]]),
      cek('Itu data waktu layar Raisa. Polanya…', ['Akhir pekan jauh lebih lama', 'Makin hari makin sedikit', 'Sama setiap hari'], 'Sabtu dan Minggu dua kali lipat hari sekolah.', 'Bandingkan angka Senin sampai Jumat dengan Sabtu dan Minggu.')),
    langkah('Rata-rata tiap hari',
      rumus('rata-rata = jumlah seminggu / 7 hari'),
      contoh('Waktu layar Raisa', 'Jumlah waktu layar Raisa seminggu 1.400 menit. Berapa rata-ratanya dalam jam dan menit?', [
        ['rata-rata = jumlah seminggu / 7 hari', 'rata-rata = 1.400 / 7 = 200 menit/hari'],
        ['1 jam = 60 menit', '200 menit = 3 × 60 menit + 20 menit = 3 jam 20 menit', 'Jamnya 3 karena 4 × 60 menit = 240 menit sudah lebih.']
      ], '200 menit/hari, atau 3 jam 20 menit'),
      cekAngka('Waktu layar lima hari: 90, 120, 100, 150, dan 140 menit. Berapa rata-ratanya?', 120, 'menit', '600 / 5 = 120 menit.', 'Jumlahkan dulu semuanya. Datanya ada lima hari.', 'rata-rata = (90 + 120 + 100 + 150 + 140) / 5 = 600 / 5 = 120 menit')),
    langkah('Apa akibatnya?',
      banding(['Kalau berlebihan', 'karang', 'Susah tidur kalau dipakai sampai larut', 'Mata lelah dan leher pegal', 'Tugas dan mengobrol terlewat'], ['Kalau seimbang', 'petrol', 'Bisa belajar dan berkarya', 'Tetap terhubung dengan keluarga', 'Masih cukup waktu untuk bergerak']),
      ingat('Layar bukan musuh. Yang dihitung adalah **untuk apa** dan **berapa lama**, serta apa yang tergeser karenanya.')),
    langkah('Pasang batasnya',
      alat('WaktuLayar', 'Geser batas hari sekolah dan akhir pekan. Garis putus-putus harus turun ke garis kuning.', { misi: { teks: 'Raisa ingin rata-ratanya turun dari 200 menit menjadi paling banyak 160 menit.', hasil: 'Tercapai. Yang paling berpengaruh biasanya batas akhir pekan.' } })),
    langkah('Menghitung target',
      rumus('target = rata-rata − persen turun × rata-rata'),
      contoh('Turun 20%', 'Rata-rata waktu layar Raisa 200 menit/hari. Targetnya turun 20%. Berapa targetnya, dan berapa menit yang dihemat seminggu?', [
        ['pengurangan = persen turun × rata-rata', 'pengurangan = 20% × 200 menit = 40 menit'],
        ['target = rata-rata − pengurangan', 'target = 200 menit − 40 menit = 160 menit/hari'],
        ['hemat seminggu = pengurangan × 7 hari', 'hemat seminggu = 40 menit × 7 = 280 menit', '280 menit itu 4 jam 40 menit, cukup untuk menamatkan sebuah buku tipis.']
      ], 'Targetnya 160 menit/hari, hemat 280 menit seminggu'),
      cekAngka('Rata-rata waktu layar 240 menit/hari, targetnya turun 25%. Berapa targetnya?', 180, 'menit', '240 − 60 = 180 menit.', 'Hitung dulu 25% dari 240 menit.', 'pengurangan = 25% × 240 menit = 60 menit\ntarget = 240 menit − 60 menit = 180 menit')),
    langkah('Rencana yang bisa diperiksa',
      teks('**Detoks layar** bukan berhenti total. Rencananya harus **terukur**: ada angkanya, ada waktunya, dan bisa dicek berhasil atau tidak.'),
      cek('Rencana mana yang terukur?', ['Gim paling lama 45 menit, selesai sebelum pukul 20.00', 'Mengurangi main HP', 'Tidak memegang HP selamanya'], 'Ada batas menit dan ada jamnya, jadi bisa dicek.', 'Rencana mana yang bisa dijawab "ya, berhasil" atau "belum" pada malam harinya?')),
    langkah('Ringkasan',
      catat('**rata-rata = jumlah seminggu / 7 hari**', '**1 jam = 60 menit**', '**target = rata-rata − persen turun × rata-rata**', 'Rencana detoks yang baik ada angka dan jamnya.'))
  ],
  latihan: [
    pg('p2a', 1, 'Data waktu layar yang paling bisa dipercaya berasal dari…', ['Catatan di pengaturan HP', 'Perasaan sendiri', 'Tebakan teman', 'Lama mengisi baterai'], 'HP mencatat lamanya secara otomatis, jadi tidak bergantung pada ingatan.'),
    isi('p2b', 1, 'Ubah 150 menit menjadi jam.', 2.5, 'jam', [], '1 jam = 60 menit\n150 / 60 = 2,5 jam'),
    isi('p2c', 1, 'Waktu layar empat hari: 100, 130, 110, dan 140 menit. Berapa rata-ratanya?', 120, 'menit', [], 'rata-rata = (100 + 130 + 110 + 140) / 4 = 480 / 4 = 120 menit'),
    pg('p2d', 1, 'Rencana yang paling mudah diperiksa hasilnya adalah…', ['Tidak membuka video pendek sesudah pukul 21.00', 'Lebih bijak memakai HP', 'Berusaha tidak malas', 'Memakai HP secukupnya'], 'Ada kegiatan dan jamnya, jadi jelas berhasil atau tidak.'),
    bs('p2e', 1, 'Detoks layar berarti tidak boleh memakai HP sama sekali.', false, 'Detoks berarti mengurangi yang berlebihan. Belajar dan menghubungi keluarga tetap boleh.'),
    isi('p2f', 2, 'Dari 180 menit waktu layar, 63 menit untuk menonton video. Berapa persen?', 35, '%', [], 'persen = 63 / 180 × 100% = 35%'),
    isi('p2g', 2, 'Rata-rata waktu layar Zahra 250 menit/hari. Ia ingin turun 30%. Berapa targetnya?', 175, 'menit', [], 'pengurangan = 30% × 250 menit = 75 menit\ntarget = 250 menit − 75 menit = 175 menit'),
    pasang('p2h', 1, 'Pasangkan masalah dengan langkah yang cocok.', [['Mengantuk di kelas', 'HP disimpan di luar kamar'], ['Lupa mengerjakan tugas', 'notifikasi dimatikan saat belajar'], ['Leher pegal', 'berdiri dan meregang tiap 30 menit']], 'Pilih langkah yang mengenai penyebabnya.'),
    pg('p2i', 2, 'Rata-rata hari sekolah Ilham 110 menit, akhir pekannya 275 menit. Akhir pekannya berapa kali hari sekolah?', ['2,5 kali', '165 kali', '1,5 kali', '3,85 kali'], '275 / 110 = 2,5 kali'),
    urut('p2j', 2, 'Urutkan langkah membuat rencana detoks.', ['Melihat catatan waktu layar', 'Menghitung rata-ratanya', 'Menentukan target', 'Menjalankan dan mengecek lagi'], 'Data dulu, lalu target, lalu dicek dengan data yang baru.'),
    pg('p2k', 3, 'Rata-rata seminggu 180 menit/hari. Enam hari pertama jumlahnya 990 menit. Berapa waktu layar hari ketujuh?', ['270 menit', '180 menit', '165 menit', '810 menit'], 'jumlah seminggu = 180 menit × 7 = 1.260 menit\nhari ketujuh = 1.260 menit − 990 menit = 270 menit'),
    baru('p2l', 1, r => { const m = r(6, 24) * 10, a = r(1, 3) * 10, b = r(1, 4) * 10, L = [m - a, m + b, m + a, m - b, m]; return isi('p2l', 1, `Waktu layar lima hari: ${L.join(', ')} menit. Berapa rata-ratanya?`, m, 'menit', [], `rata-rata = (${L.join(' + ')}) / 5 = ${angka(m * 5)} / 5 = ${m} menit`); }),
    baru('p2m', 2, r => { const m = pilih(r, [120, 160, 200, 220, 240, 300]), p = pilih(r, [10, 15, 20, 25, 40]), k = m * p / 100; return isi('p2m', 2, `Rata-rata waktu layar ${pilih(r, ANAK)} ${m} menit/hari, targetnya turun ${p}%. Berapa targetnya?`, m - k, 'menit', [], `pengurangan = ${p}% × ${m} menit = ${k} menit\ntarget = ${m} menit − ${k} menit = ${m - k} menit`); }),
    baru('p2n', 3, r => { const [k, h] = pilih(r, [[20, 30], [30, 7], [30, 14], [40, 30], [45, 14], [50, 30], [60, 7], [30, 30], [90, 7], [45, 20], [15, 14], [15, 30]]), J = k * h; return isi('p2n', 3, `Waktu layar dikurangi ${k} menit tiap hari selama ${h} hari. Berapa jam yang dihemat?`, J / 60, 'jam', [], `hemat = ${k} menit × ${h} = ${angka(J)} menit\nhemat = ${angka(J)} / 60 = ${angka(J / 60, 2)} jam`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 16, tujuan: ['Memilah data pribadi dan data umum', 'Membuat sandi kuat dan memakai dua faktor'],
  langkah: [
    langkah('Sandi paling mudah diingat',
      bicara(['box', 'Sandiku namaku sendiri. Tidak mungkin lupa!', 'senang'], ['bot', 'Semua orang tahu namamu, Box.']),
      cek('Sandi yang mudah diingat olehmu dan orang lain itu…', ['Mudah ditebak juga', 'Paling aman', 'Tidak masalah'], 'Yang aman: mudah bagimu, sulit bagi orang lain.', 'Siapa saja yang tahu nama Box?')),
    langkah('Umum atau pribadi?',
      alat('Pilah', 'Mana yang boleh diketahui orang banyak, mana yang harus dijaga?', { sebut: 'Data', kotak: ['Umum', 'Dijaga'], isi: [
        ['Nama panggilan', 0, 'Teman dan guru memang memakainya.'], ['Nomor induk kependudukan', 1, 'Bisa dipakai orang untuk mendaftar atas namamu.'], ['Hobi membaca komik', 0, 'Tidak merugikan kalau diketahui.'], ['Alamat rumah lengkap', 1, 'Menyangkut keselamatanmu dan keluarga.'], ['Kode OTP', 1, 'Itu kunci akunmu. Tidak untuk siapa pun.'], ['Foto kartu keluarga', 1, 'Memuat data seluruh keluarga.']
      ], misi: { teks: 'Masukkan keenam data ke kotaknya.', hasil: 'Betul. Empat di antaranya data pribadi yang harus dijaga.' } })),
    langkah('Banyaknya kemungkinan',
      teks('Gembok koper 3 angka: tiap roda punya 10 pilihan, 0 sampai 9. Untuk tiap pilihan roda pertama, roda kedua punya 10 pilihan lagi, dan seterusnya.'),
      rumus('kombinasi = pilihan × pilihan × … (sebanyak panjang sandi)'),
      contoh('Dua macam sandi', 'Berapa banyak kombinasi gembok 3 angka? Berapa kombinasi sandi 2 huruf kecil (26 huruf)?', [
        ['kombinasi = pilihan × pilihan × pilihan', 'gembok = 10 × 10 × 10 = 1.000 kombinasi'],
        ['kombinasi = pilihan × pilihan', '2 huruf kecil = 26 × 26 = 676 kombinasi', 'Tambah satu huruf lagi, kombinasinya menjadi 26 kali lipat.']
      ], 'Gembok 1.000 kombinasi, dua huruf kecil 676 kombinasi'),
      cekAngka('Sandi 2 karakter, tiap karakter boleh angka atau huruf kecil (36 pilihan). Berapa kombinasinya?', 1296, 'kombinasi', '36 × 36 = 1.296.', 'Kalikan banyak pilihan karakter pertama dengan karakter kedua.', 'kombinasi = 36 × 36 = 1.296 kombinasi')),
    langkah('Uji kekuatannya',
      alat('KekuatanSandi', 'Ubah jenis karakter dan panjangnya. Jangan pernah mengetik sandi aslimu di alat penguji mana pun.', { misi: { teks: 'Buat sandi yang perlu lebih dari 100 tahun untuk ditebak.', hasil: 'Kuncinya dua: panjang, dan karakternya beragam.' } })),
    langkah('Berapa lama ditebak?',
      rumus('waktu menebak = banyak kombinasi / kecepatan menebak'),
      contoh('Penebak yang sabar', 'Sebuah program mencoba 500 kombinasi tiap detik. Berapa lama paling lama untuk gembok digital dengan 60.000 kombinasi?', [
        ['waktu menebak = banyak kombinasi / kecepatan menebak', 'waktu menebak = 60.000 / 500 = 120 detik'], ['1 menit = 60 detik', '120 / 60 = 2 menit', 'Itu waktu paling lama. Bisa saja ketemu lebih cepat.']
      ], 'Paling lama 2 menit'),
      cekAngka('Ada 8.000 kombinasi, dan program mencoba 100 kombinasi tiap detik. Berapa detik paling lama?', 80, 'detik', '8.000 / 100 = 80 detik.', 'Bagi banyak kombinasinya dengan kecepatannya.', 'waktu menebak = 8.000 / 100 = 80 detik')),
    langkah('Trik sandi yang kuat',
      teks('Gabungkan beberapa kata yang tidak berhubungan, lalu selipkan angka dan tanda. Contoh cara menyusunnya: **perahu + 7 + Lampu + ! + tebu**. Panjang, mudah dibayangkan, dan tidak memuat data pribadi.'),
      awas('Contoh yang sudah ditulis di buku atau internet jangan dipakai. Buat rangkaianmu sendiri, dan pakai sandi **berbeda** untuk akun penting.')),
    langkah('Kunci kedua',
      alat('DuaKunci', 'Pencuri sudah tahu sandinya. Nyalakan kunci keduanya.', { misi: { teks: 'Sandinya bocor. Buat akunnya tetap aman.', hasil: 'Kunci kedua menahan pencuri, asal kodenya tidak kamu berikan.' } }),
      ingat('**Autentikasi dua faktor** memakai dua bukti: sesuatu yang kamu **tahu** (sandi) dan sesuatu yang kamu **punya** (HP yang menerima kode).')),
    langkah('Ringkasan',
      catat('Data yang dijaga: NIK, alamat, foto kartu keluarga, sandi, kode OTP.', 'Kombinasi = pilihan tiap karakter dikalikan sebanyak panjang sandinya.', '**waktu menebak = banyak kombinasi / kecepatan menebak**', 'Sandi kuat: panjang, beragam, tanpa data pribadi, berbeda tiap akun.', '**Dua faktor**: sandi dan kode di HP.'))
  ],
  latihan: [
    semua('p3a', 1, 'Pilih semua yang harus dijaga.', ['Nama ibu kandung', 'Nomor kartu keluarga', 'Kode OTP'], ['Warna sepatu', 'Tim sepak bola kesukaan'], 'Nama ibu kandung sering dipakai bank untuk memeriksa identitas, jadi ikut dijaga.'),
    pg('p3b', 1, 'Sandi mana yang paling sulit ditebak?', ['Kepiting8_Tangga!Biru', 'sekolah123', 'qwerty', '11112222'], 'Paling panjang dan paling beragam. Yang lain sangat sering dipakai orang.'),
    isi('p3c', 1, 'Gembok sepeda 4 roda, tiap roda hanya punya angka 1 sampai 5. Berapa kombinasinya?', 625, 'kombinasi', [], 'kombinasi = 5 × 5 × 5 × 5 = 625 kombinasi'),
    pg('p3d', 1, 'Petugas yang mengaku dari sekolah meminta kode OTP lewat pesan. Tindakanmu…', ['Tidak memberikannya kepada siapa pun', 'Memberikannya karena dari sekolah', 'Memberikan separuhnya', 'Meminta kode miliknya juga'], 'Petugas sungguhan tidak pernah meminta kode OTP.'),
    bs('p3e', 1, 'Memakai satu sandi yang sama untuk semua akun lebih aman karena tidak lupa.', false, 'Kalau satu akun bocor, semuanya ikut terbuka.'),
    isi('p3f', 2, 'Sandi 3 karakter dari 20 pilihan karakter. Berapa kombinasinya?', 8000, 'kombinasi', [], 'kombinasi = 20 × 20 × 20 = 8.000 kombinasi'),
    isi('p3g', 2, 'Ada 90.000 kombinasi, dan program mencoba 300 kombinasi tiap detik. Berapa menit paling lama?', 5, 'menit', [], 'waktu menebak = 90.000 / 300 = 300 detik\n300 / 60 = 5 menit'),
    urut('p3h', 2, 'Urutkan dari yang kombinasinya paling sedikit.', ['2 angka', '2 huruf kecil', '3 angka', '3 huruf kecil'], '10 × 10 = 100\n26 × 26 = 676\n10 × 10 × 10 = 1.000\n26 × 26 × 26 = 17.576'),
    pasang('p3i', 1, 'Pasangkan dengan jenis buktinya.', [['Sandi', 'yang kamu tahu'], ['Kode di HP', 'yang kamu punya'], ['Sidik jari', 'bagian tubuhmu']], 'Dua faktor berarti memakai dua jenis bukti yang berbeda.'),
    pg('p3j', 2, 'Sandi 5 angka diperpanjang menjadi 7 angka. Kombinasinya menjadi berapa kali lipat?', ['100 kali', '2 kali', '20 kali', '10 kali'], 'Tiap tambahan satu angka mengalikan kombinasinya dengan 10.\n10 × 10 = 100 kali'),
    pg('p3k', 3, 'Sandi A: 4 karakter dari 62 pilihan. Sandi B: 6 karakter dari 26 pilihan. Tanpa menghitung persis, mana yang lebih kuat?', ['B, karena lebih panjang', 'A, karena karakternya lebih beragam', 'Sama kuat', 'Tidak bisa dibandingkan'], 'A = 62 × 62 × 62 × 62 = 14.776.336\nB = 26 × 26 × 26 × 26 × 26 × 26 = 308.915.776\nTambahan panjang memberi pengaruh yang sangat besar.'),
    baru('p3l', 1, r => { const n = pilih(r, [4, 5, 7, 9, 11, 15, 20, 30]), k = n > 8 ? 2 : pilih(r, [2, 3]), H = n ** k; return isi('p3l', 1, `Sandi ${k} karakter, tiap karakter punya ${n} pilihan. Berapa kombinasinya?`, H, 'kombinasi', [], `kombinasi = ${Array(k).fill(n).join(' × ')} = ${angka(H)} kombinasi`); }),
    baru('p3m', 2, r => { const v = pilih(r, [50, 100, 200, 400]), d = pilih(r, [20, 30, 45, 60, 90]), n = v * d; return isi('p3m', 2, `Ada ${angka(n)} kombinasi, dan program mencoba ${v} kombinasi tiap detik. Berapa detik paling lama?`, d, 'detik', [], `waktu menebak = ${angka(n)} / ${v} = ${d} detik`); }),
    baru('p3n', 3, r => { const j = pilih(r, [['angka', 10], ['huruf kecil', 26]]), t = r(1, j[1] === 10 ? 3 : 2), k = j[1] ** t; return isi('p3n', 3, `Sandi ditambah ${t} karakter ${j[0]} (${j[1]} pilihan). Kombinasinya menjadi berapa kali lipat?`, k, 'kali', [], `kali lipat = ${Array(t).fill(j[1]).join(' × ')}${t > 1 ? ` = ${angka(k)}` : ''} kali`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 16, tujuan: ['Mengenali tanda phishing dan cara mencegah malware', 'Mengetahui langkah menghadapi perundungan digital'],
  langkah: [
    langkah('Paket yang tidak pernah dipesan',
      bicara(['box', 'Paketku tertahan! Aku harus bayar sekarang juga, tinggal satu jam!', 'kaget'], ['bot', 'Memangnya kamu memesan sesuatu, Box?']),
      cek('Mengapa penipu memberi batas waktu yang pendek?', ['Supaya kita panik dan tidak sempat berpikir', 'Supaya paketnya cepat sampai', 'Karena jam kerjanya terbatas'], 'Orang yang panik jarang memeriksa.', 'Apa yang biasanya kita lakukan kalau diburu-buru?')),
    langkah('Umpan di kotak masuk',
      teks('**Phishing** berasal dari kata memancing. Penipu menyebar umpan berupa pesan, lalu menunggu korban memberikan data atau uangnya.'),
      alat('TandaBahaya', 'Tandai semua tanda bahaya pada tiap pesan, lalu tekan Periksa.', { tanda: ['Mendesak', 'Minta data rahasia', 'Minta uang', 'Tautan atau berkas aneh', 'Pengirim asing atau menyamar', 'Menyuruh merahasiakan'], isi: [
        ['Paket', 'Nomor asing', 'Paket Anda tertahan di gudang. Bayar Rp15.000 dalam 1 jam di paket-kilat.xyz', [0, 2, 3, 4]], ['Nisa', 'Nisa, nomor tersimpan', 'Besok jadi belajar kelompok di rumahku pukul 4 sore, ya.', []], ['Undian', 'Akun mirip Haikal', 'Aku ikut undian. Kirimkan kode yang masuk ke HP-mu. Jangan bilang siapa-siapa, ya.', [1, 4, 5]], ['Berkas', 'Nomor asing', 'Undangan pernikahan kami. Silakan buka Undangan.apk', [3, 4]]
      ], misi: { teks: 'Periksa keempat pesannya.', hasil: 'Tiga dari empat pesan itu jebakan.' } })),
    langkah('Menghitung skor',
      rumus('skor bahaya = banyak tanda yang ditemukan'),
      teks('Dua tanda atau lebih berarti **anggap jebakan**. Satu tanda pun tetap perlu diperiksa lewat jalur resmi, misalnya menelepon orangnya langsung.'),
      cekAngka('Dari 16 pesan, 6 skornya 2 atau lebih. Berapa persen yang dianggap jebakan?', 37.5, '%', '6 / 16 × 100% = 37,5%.', 'Bagi banyak jebakannya dengan semua pesan.', 'persen = 6 / 16 × 100% = 37,5%')),
    langkah('Malware',
      teks('**Malware** adalah program jahat. Ada yang mencuri isi pesan, ada yang mengunci berkas lalu meminta tebusan. Berkas **.apk** dari pesan bisa berisi malware.'),
      catat('Pasang aplikasi hanya dari **toko resmi**.', 'Perbarui sistem dan aplikasi secara rutin.', 'Jangan membuka lampiran dari orang asing.', 'Kalau terlanjur: matikan internet, hapus aplikasinya, dan beri tahu orang tua.')),
    langkah('Kalau yang disakiti perasaannya',
      teks('**Perundungan digital** adalah perbuatan menyakiti atau mempermalukan orang lewat media digital, biasanya **berulang**. Bercanda membuat semua tertawa. Perundungan membuat satu orang tersiksa.'),
      cekLain({ type: 'urut', pertanyaan: 'Kamu terus diejek akun tanpa nama. Urutkan langkahnya.', urutan: ['Tidak membalas', 'Menyimpan tangkapan layar', 'Memblokir dan melaporkan akunnya', 'Menceritakannya kepada orang dewasa yang dipercaya'], ya: 'Bukti disimpan sebelum diblokir, karena sesudahnya pesannya bisa sulit dibuka.', tidak: 'Kalau sudah diblokir, masihkah pesannya mudah dilihat untuk dijadikan bukti?', pembahasan: 'Jangan membalas, simpan bukti, blokir dan laporkan, lalu ceritakan.' }),
      ingat('Kalau kamu mengalaminya, itu **bukan salahmu**, dan kamu tidak harus menghadapinya sendirian. Ceritakan kepada orang tua, wali kelas, atau guru BK, kapan saja, tidak perlu menunggu semua langkah selesai.')),
    langkah('Kalau kamu yang melihatnya',
      banding(['Menolong', 'petrol', 'Tidak ikut tertawa', 'Mengirim pesan dukungan', 'Melapor ke guru'], ['Memperparah', 'karang', 'Meneruskan fotonya', 'Memberi tanda suka', 'Diam karena takut ribut']),
      cek('Foto temanmu yang diedit muncul di grup. Tindakan terbaik…', ['Tidak meneruskan, menemani temanmu, lalu melapor ke guru', 'Menyimpannya untuk bahan lelucon', 'Membalas dengan foto pelakunya'], 'Satu orang yang membela membuat korban merasa tidak sendirian.', 'Pilihan mana yang membuat temanmu merasa lebih baik?')),
    langkah('Ringkasan',
      catat('**Phishing**: pesan jebakan untuk mencuri data atau uang. Dua tanda bahaya sudah cukup untuk curiga.', '**Malware**: program jahat. Pasang aplikasi hanya dari toko resmi.', '**Perundungan digital**: jangan membalas, simpan bukti, blokir dan laporkan, ceritakan.', 'Yang melihat pun bisa menolong.'))
  ],
  latihan: [
    pg('p4a', 1, 'Pesan "Akunmu ditutup malam ini! Klik di sini dan isi sandimu" adalah contoh…', ['Phishing', 'Malware', 'Perundungan digital', 'Media pers'], 'Pesannya mendesak, meminta sandi, dan memakai tautan.'),
    pasang('p4b', 1, 'Pasangkan istilah dengan artinya.', [['Phishing', 'pesan jebakan pencuri data'], ['Malware', 'program jahat'], ['Perundungan digital', 'menyakiti orang lewat media digital']], 'Phishing menipu lewat pesan, malware bekerja lewat program, perundungan menyakiti perasaan orang.'),
    semua('p4c', 1, 'Pilih semua yang termasuk tanda bahaya.', ['Diminta mengirim PIN', 'Tautannya berakhiran aneh', 'Disuruh tidak memberi tahu siapa pun'], ['Pengirimnya wali kelas yang nomornya tersimpan', 'Isinya jadwal pelajaran'], 'PIN itu rahasia, tautan aneh bisa menipu, dan penipu tidak ingin ada yang mengingatkanmu.'),
    bs('p4d', 1, 'Berkas .apk yang dikirim lewat pesan aman dibuka kalau namanya "Foto Keluarga".', false, 'Berkas .apk adalah pemasang aplikasi, bukan foto. Namanya sengaja dibuat menipu.'),
    pg('p4e', 2, 'Kamu ragu apakah pesan dari "bank" itu asli. Cara memeriksa yang aman…', ['Menelepon nomor resmi yang tertulis di kartu', 'Membalas pesannya', 'Menekan tautannya sebentar saja', 'Menanyakan ke pengirimnya'], 'Pakai jalur resmi yang kamu cari sendiri, bukan yang diberikan pesan itu.'),
    isi('p4f', 1, 'Dari 25 pesan, 4 terbukti jebakan. Berapa persen?', 16, '%', [], 'persen = 4 / 25 × 100% = 16%'),
    isi('p4g', 2, 'Dari 60 pesan, 15% jebakan. Berapa pesan yang aman?', 51, 'pesan', [], 'jebakan = 15% × 60 = 9 pesan\naman = 60 − 9 = 51 pesan'),
    pg('p4h', 2, 'Mengapa bukti disimpan sebelum memblokir pelaku?', ['Sesudah diblokir, pesannya bisa sulit dibuka lagi', 'Supaya bisa dibalas nanti', 'Karena blokir berbayar', 'Supaya pelakunya tahu'], 'Guru dan orang tua memerlukan bukti untuk menolong.'),
    pg('p4i', 2, 'Manakah yang termasuk perundungan digital?', ['Tiap hari mengirim ejekan tentang badan teman', 'Mengingatkan teman soal tugas', 'Tidak setuju dengan pendapat teman secara sopan', 'Lupa membalas pesan teman'], 'Ejekannya berulang dan menyakiti. Berbeda pendapat dengan sopan bukan perundungan.'),
    urut('p4j', 2, 'Kamu terlanjur memasang aplikasi mencurigakan. Urutkan langkahnya.', ['Mematikan internet', 'Menghapus aplikasinya', 'Mengganti sandi akun penting dari perangkat lain'], 'Putuskan hubungannya dulu supaya data tidak terus terkirim, hapus programnya, lalu amankan akunnya.'),
    pg('p4k', 3, 'Pesan dari nomor kakakmu: "Kakak ganti HP, pinjam uang dulu, jangan bilang Ibu." Kesimpulan yang paling hati-hati…', ['Telepon kakak lebih dulu, akunnya bisa saja dibajak', 'Pasti asli karena nomornya tersimpan', 'Kirim sedikit dulu', 'Abaikan kakak selamanya'], 'Ada dua tanda: minta uang dan menyuruh merahasiakan. Nomor tersimpan pun bisa dibajak, jadi pastikan lewat suara.'),
    baru('p4l', 1, r => { const n = pilih(r, [20, 25, 40, 50]), p = pilih(r, [20, 40, 60]), a = n * p / 100; return isi('p4l', 1, `${pilih(r, ANAK)} memeriksa ${n} pesan. Yang dianggap jebakan ${a} pesan. Berapa persen?`, p, '%', [], `persen = ${a} / ${n} × 100% = ${p}%`); }),
    baru('p4m', 2, r => { const T = [['menyuruh membalas dalam 10 menit', 'mendesak'], ['meminta foto kartu identitas', 'meminta data rahasia'], ['menyuruh membayar biaya admin', 'meminta uang'], ['memakai alamat hadiah-gratis.top', 'tautan mencurigakan'], ['melarang bercerita kepada orang tua', 'menyuruh merahasiakan']], x = pilih(r, T), O = T.map(t => t[1]).filter(t => t !== x[1]), k = r(0, 1); return pg('p4m', 2, `Sebuah pesan ${x[0]}. Tanda bahayanya…`, [x[1], ...O.slice(k, k + 3)].map(t => t[0].toUpperCase() + t.slice(1)), `Pesan yang ${x[0]} termasuk tanda "${x[1]}".`); }),
    baru('p4n', 3, r => { const n = pilih(r, [40, 60, 80, 120]), p = pilih(r, [15, 25, 35]), a = n * p / 100; return isi('p4n', 3, `Dari ${n} pesan, ${p}% jebakan. Berapa pesan yang aman?`, n - a, 'pesan', [], `jebakan = ${p}% × ${n} = ${a} pesan\naman = ${n} − ${a} = ${n - a} pesan`); })
  ]
};

// ═══ Cek awal dan cek akhir ═══
const cekAwal = [
  soalCek(1, 'a1', 1, 'Komentar, unggahan, dan riwayat pencarian seseorang disebut…', ['Rekam jejak digital', 'Kata sandi', 'Perangkat keras', 'Media pers'], 'Semuanya tertinggal di internet dan bisa ditelusuri.'),
  soalCek(1, 'a2', 2, 'Dari 30 unggahan, 6 berisiko. Persentasenya…', ['20%', '6%', '24%', '80%'], 'persen = 6 / 30 × 100% = 20%'),
  soalCek(2, 'a3', 1, 'Waktu layar 130 menit sama dengan…', ['2 jam 10 menit', '1 jam 30 menit', '2 jam 30 menit', '1 jam 10 menit'], '130 menit = 2 × 60 menit + 10 menit = 2 jam 10 menit'),
  soalCek(2, 'a4', 2, 'Rata-rata waktu layar 160 menit, targetnya turun 25%. Targetnya…', ['120 menit', '135 menit', '40 menit', '185 menit'], 'pengurangan = 25% × 160 menit = 40 menit\ntarget = 160 menit − 40 menit = 120 menit'),
  soalCek(3, 'a5', 1, 'Data yang harus dijaga adalah…', ['Nomor induk kependudukan', 'Makanan kesukaan', 'Nama panggilan', 'Judul buku favorit'], 'NIK bisa dipakai orang lain untuk mendaftar atas namamu.'),
  soalCek(3, 'a6', 2, 'Sandi 2 karakter, tiap karakter punya 12 pilihan. Banyak kombinasinya…', ['144', '24', '14', '120'], 'kombinasi = 12 × 12 = 144'),
  soalCek(4, 'a7', 1, 'Pesan jebakan untuk mencuri data disebut…', ['Phishing', 'Indexing', 'Backup', 'Streaming'], 'Penipu menyebar umpan supaya korban memberikan datanya.'),
  soalCek(4, 'a8', 2, 'Langkah pertama kalau diejek terus-menerus di internet…', ['Tidak membalas ejekannya', 'Membalas lebih kasar', 'Menyebarkan data pelakunya', 'Menghapus bukti'], 'Membalas membuat pelakunya makin senang. Sesudah itu simpan bukti dan ceritakan.')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Lokasi yang dicatat aplikasi tanpa kamu ketik termasuk jejak…', ['Pasif', 'Aktif', 'Rahasia', 'Palsu'], 'Terkumpul tanpa kamu sengaja membuatnya.'),
  soalCek(1, 'b2', 2, 'Dari 60 unggahan, 9 berisiko. Persentasenya…', ['15%', '9%', '51%', '18%'], 'persen = 9 / 60 × 100% = 15%'),
  soalCek(2, 'b3', 1, 'Waktu layar 205 menit sama dengan…', ['3 jam 25 menit', '2 jam 5 menit', '3 jam 5 menit', '2 jam 25 menit'], '205 menit = 3 × 60 menit + 25 menit = 3 jam 25 menit'),
  soalCek(2, 'b4', 2, 'Rata-rata waktu layar 300 menit, targetnya turun 15%. Targetnya…', ['255 menit', '285 menit', '45 menit', '345 menit'], 'pengurangan = 15% × 300 menit = 45 menit\ntarget = 300 menit − 45 menit = 255 menit'),
  soalCek(3, 'b5', 1, 'Yang **tidak** boleh diberikan kepada siapa pun adalah…', ['Kode OTP', 'Nama sekolah', 'Hobi', 'Nama hewan peliharaan'], 'Kode OTP adalah kunci kedua akunmu.'),
  soalCek(3, 'b6', 2, 'Sandi 3 karakter, tiap karakter punya 7 pilihan. Banyak kombinasinya…', ['343', '21', '49', '73'], 'kombinasi = 7 × 7 × 7 = 343'),
  soalCek(4, 'b7', 1, 'Program yang mencuri isi pesan di HP termasuk…', ['Malware', 'Mesin pencari', 'Peramban', 'Toko aplikasi'], 'Malware adalah program jahat.'),
  soalCek(4, 'b8', 2, 'Kamu melihat temanmu dipermalukan di grup. Tindakan terbaik…', ['Mendukungnya dan melapor ke guru', 'Ikut menulis lelucon', 'Keluar dari grup diam-diam', 'Meneruskannya ke grup lain'], 'Dukungan satu teman sangat berarti, dan guru bisa menghentikannya.')
];

const kartu = [
  ['Rekam jejak digital', 'Semua yang kita tinggalkan di internet: unggahan, komentar, riwayat.'],
  ['Jejak aktif dan pasif', 'Aktif: sengaja dibuat. Pasif: terkumpul sendiri, misalnya lokasi.'],
  ['Unggahan yang dihapus', 'Salinannya bisa tetap beredar di HP orang lain.'],
  ['Empat pertanyaan sebelum unggah', 'Benarkah? Perlukah? Baikkah? Amankah?'],
  ['Ruang publik virtual', 'Grup, kolom komentar, dan permainan daring. Etika tetap berlaku.'],
  ['Empati di internet', 'Membayangkan perasaan orang yang membaca sebelum menekan kirim.'],
  ['Rata-rata waktu layar', 'Jumlah seminggu dibagi 7 hari. Contoh: 1.400 / 7 = 200 menit/hari.'],
  ['Menit ke jam', 'Bagi 60. Contoh: 150 menit = 2,5 jam.'],
  ['Target turun 20%', 'Hitung 20% dari rata-rata, lalu kurangkan. 200 − 40 = 160 menit.'],
  ['Rencana yang terukur', 'Ada angka dan jamnya, jadi bisa dicek berhasil atau belum.'],
  ['Data yang harus dijaga', 'NIK, alamat lengkap, foto kartu keluarga, sandi, kode OTP.'],
  ['Banyak kombinasi sandi', 'Pilihan tiap karakter dikalikan sebanyak panjangnya. 3 angka: 10 × 10 × 10 = 1.000.'],
  ['Waktu menebak', 'Banyak kombinasi dibagi kecepatan menebak. Contoh: 60.000 / 500 = 120 detik.'],
  ['Ciri sandi kuat', 'Panjang, karakternya beragam, tanpa data pribadi, berbeda tiap akun.'],
  ['Autentikasi dua faktor', 'Yang kamu tahu (sandi) ditambah yang kamu punya (kode di HP).'],
  ['Kode OTP', 'Kunci sekali pakai. Tidak diberikan kepada siapa pun.'],
  ['Phishing', 'Pesan jebakan untuk mencuri data atau uang.'],
  ['Enam tanda bahaya pesan', 'Mendesak, minta data, minta uang, tautan aneh, pengirim asing, disuruh merahasiakan.'],
  ['Malware', 'Program jahat. Pasang aplikasi hanya dari toko resmi.'],
  ['Menghadapi perundungan digital', 'Jangan membalas, simpan bukti, blokir dan laporkan, ceritakan.']
];

const tanya = [
  { tanya: 'Kalau aku hapus akun, jejaknya hilang?', alur: [
    { bot: 'Unggahanmu sudah pernah disimpan orang lain?', opsi: ['Mungkin sudah', 'Pasti belum'], ya: 'Kita tidak pernah tahu pasti.', tidak: 'Kita tidak bisa melihat siapa yang menangkap layar.' },
    { bot: 'Jadi menghapus akun itu…', opsi: ['Mengurangi, tidak menghilangkan semuanya', 'Menghapus semuanya'], ya: 'Tetap berguna, tetapi tidak sempurna.', tidak: 'Salinan di HP orang lain tidak ikut terhapus.' }
  ], tutup: 'Menghapus tetap baik. Yang lebih baik: berpikir sebelum mengunggah.' },
  { tanya: 'Kenapa komentar bercanda bisa jadi masalah?', alur: [
    { bot: 'Di tulisan, nada suaramu terdengar?', opsi: ['Tidak', 'Ya'], ya: 'Pembaca hanya melihat kata-katanya.', tidak: 'Coba baca "bagus sekali" dengan nada marah. Tulisannya sama, kan?' },
    { bot: 'Yang menentukan lucu atau tidak…', opsi: ['Orang yang menerimanya', 'Orang yang menulisnya'], ya: 'Kalau dia terluka, itu bukan lagi bercanda.', tidak: 'Penulisnya selalu merasa lucu.' }
  ], tutup: 'Kalau ragu, jangan dikirim, atau tanyakan langsung kepada orangnya.' },
  { tanya: 'Berapa lama waktu layar yang boleh?', alur: [
    { bot: 'Dua jam mengerjakan tugas dan dua jam menonton video pendek. Sama akibatnya?', opsi: ['Tidak sama', 'Sama saja'], ya: 'Isinya juga penting.', tidak: 'Coba bandingkan apa yang kamu dapat sesudahnya.' },
    { bot: 'Tanda sudah berlebihan…', opsi: ['Tidur, tugas, atau bergerak jadi terlewat', 'Baterainya habis'], ya: 'Itu yang perlu diperhatikan.', tidak: 'Baterai tidak menunjukkan keadaan tubuhmu.' }
  ], tutup: 'Tidak ada satu angka untuk semua orang. Sepakati batasnya dengan orang tua, dan pastikan tidur serta gerak badanmu cukup.' },
  { tanya: 'Kenapa HP sebaiknya tidak dipakai sebelum tidur?', alur: [
    { bot: 'Saat melihat video seru, pikiranmu makin…', opsi: ['Terjaga', 'Mengantuk'], ya: 'Otaknya masih bekerja.', tidak: 'Ingat waktu kamu menonton sampai lupa jam.' },
    { bot: 'Layar yang terang di kamar gelap juga…', opsi: ['Mengganggu rasa kantuk', 'Membuat cepat tidur'], ya: 'Tubuh jadi mengira hari masih siang.', tidak: 'Cahaya terang membuat tubuh merasa hari belum malam.' }
  ], tutup: 'Simpan HP di luar kamar kira-kira satu jam sebelum tidur.' },
  { tanya: 'Bagaimana menghitung turun 20%?', alur: [
    { bot: 'Rata-ratamu 150 menit. Berapa 20% dari 150?', opsi: ['30 menit', '20 menit'], ya: 'Betul, 20 / 100 × 150 = 30.', tidak: 'Dua puluh persen artinya 20 dari tiap 100. Hitung 20 / 100 × 150.' },
    { bot: 'Targetnya 150 dikurangi 30, yaitu…', opsi: ['120 menit', '180 menit'], ya: 'Tepat.', tidak: 'Turun berarti dikurangi.' }
  ], tutup: 'Cara cepat: turun 20% berarti tinggal 80%. 80% × 150 = 120 menit.' },
  { tanya: 'Kenapa sandi panjang lebih kuat?', alur: [
    { bot: 'Sandi 1 angka punya 10 kemungkinan. Kalau 2 angka?', opsi: ['100', '20'], ya: 'Sepuluh kali lipat, hanya dengan satu angka tambahan.', tidak: 'Untuk tiap angka pertama ada 10 angka kedua. Jadi 10 × 10.' },
    { bot: 'Kalau 3 angka?', opsi: ['1.000', '30'], ya: 'Lihat, cepat sekali bertambahnya.', tidak: 'Kalikan 10 sekali lagi.' }
  ], tutup: 'Tiap tambahan karakter mengalikan banyak kombinasinya. Karena itu panjang sangat berpengaruh.' },
  { tanya: 'Bagaimana mengingat banyak sandi?', alur: [
    { bot: 'Menulis semua sandi di status media sosial…', opsi: ['Berbahaya', 'Praktis'], ya: 'Jelas tidak.', tidak: 'Semua orang bisa membacanya.' },
    { bot: 'Yang lebih aman adalah…', opsi: ['Aplikasi pengelola sandi yang tepercaya', 'Satu sandi untuk semuanya'], ya: 'Kamu cukup mengingat satu sandi utama yang kuat.', tidak: 'Satu bocor, semua terbuka.' }
  ], tutup: 'Pakai pengelola sandi, atau catatan kertas yang disimpan orang tua di rumah.' },
  { tanya: 'Teman dekat boleh tahu sandiku?', alur: [
    { bot: 'Kalau temanmu lupa keluar dari akunmu di warnet, siapa yang rugi?', opsi: ['Aku', 'Tidak ada'], ya: 'Padahal temanmu tidak berniat jahat.', tidak: 'Akunmu terbuka untuk pengunjung berikutnya.' },
    { bot: 'Yang boleh tahu biasanya…', opsi: ['Orang tua, kalau disepakati', 'Seluruh kelas'], ya: 'Untuk menjagamu.', tidak: 'Makin banyak yang tahu, makin mudah bocor.' }
  ], tutup: 'Persahabatan tidak diukur dari berbagi sandi. Menolak dengan sopan itu wajar.' },
  { tanya: 'Aku terlanjur menekan tautan aneh. Bagaimana?', alur: [
    { bot: 'Kamu sudah mengetik sandi atau kode di sana?', opsi: ['Belum', 'Sudah'], ya: 'Tutup halamannya, dan jangan memasang apa pun.', tidak: 'Kalau sudah, segera ganti sandinya dari perangkat lain.' },
    { bot: 'Sesudah itu, siapa yang sebaiknya tahu?', opsi: ['Orang tua atau guru', 'Tidak usah siapa-siapa'], ya: 'Makin cepat diketahui, makin mudah ditolong.', tidak: 'Penipu berharap kamu malu bercerita. Ceritakan saja.' }
  ], tutup: 'Tutup, ganti sandi, nyalakan dua faktor, dan beri tahu orang dewasa. Siapa pun bisa tertipu.' },
  { tanya: 'Temanku dirundung tetapi melarangku bercerita.', alur: [
    { bot: 'Kalau dibiarkan, ejekannya cenderung…', opsi: ['Berlanjut', 'Hilang sendiri'], ya: 'Karena itu perlu bantuan.', tidak: 'Pelaku jarang berhenti kalau tidak ada yang menegur.' },
    { bot: 'Kepada siapa kita bisa bercerita dengan aman?', opsi: ['Guru BK atau wali kelas', 'Grup kelas'], ya: 'Mereka bisa menolong tanpa mempermalukan temanmu.', tidak: 'Di grup justru makin banyak yang tahu.' }
  ], tutup: 'Beri tahu temanmu bahwa kamu khawatir, lalu ajak dia bercerita bersama. Kalau keselamatannya terancam, segera beri tahu orang dewasa walaupun dia melarang.' }
];

export default {
  id: 'inf7-4', pertemuan: [P1, P2, P3, P4], cekAwal, cekAkhir, kartu, tanya,
  alat: { SebarUnggahan, Pilah, WaktuLayar, KekuatanSandi, DuaKunci, TandaBahaya }
};
