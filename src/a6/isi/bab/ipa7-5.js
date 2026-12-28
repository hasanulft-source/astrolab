// IPA VII, Bab 5: Karakteristik dan Klasifikasi Makhluk Hidup. Isi permanen untuk siswa: materi enam pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Angkanya sengaja berbeda dari tugas T1 sampai T4 dan dari ulangan. Alat uji/isi-bab.mjs memeriksa hitungan dan kemiripannya.
import { DuaKecambah, HitungNapas, KunciDaun, PeriksaCiri, PopulasiGajah, SensusDaun, SuhuTubuh, TanggaTakson, TulisNama } from '../../alat/hidup';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, gambar, gambarGrafik, grafik, ingat, isi, lab, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const ANAK = ['Nisa', 'Haikal', 'Zahra', 'Fahri', 'Aulia', 'Rizki', 'Cut Meurah', 'Ilham'];

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 16, tujuan: ['Membedakan makhluk hidup dan benda tak hidup', 'Menghitung rata-rata dan persentase kenaikan'],
  langkah: [
    langkah('Robot ini hidup?',
      bicara(['box', 'Robot penyedot debu itu bergerak, makan debu, dan berbelok kalau menabrak. Dia hidup!', 'senang'], ['bot', 'Aku juga robot, Box. Ayo kita periksa dulu.']),
      cek('Menurutmu, cukupkah bergerak untuk disebut makhluk hidup?', ['Belum cukup, masih ada ciri lain', 'Cukup, yang bergerak pasti hidup'], 'Kipas angin juga bergerak. Kita perlu memeriksa semua cirinya.', 'Kipas angin bergerak. Apakah kipas angin hidup?')),
    langkah('Delapan ciri',
      alat('PeriksaCiri', 'Tekan satu ciri, lalu baca hasil pemeriksaannya.', { misi: { teks: 'Periksa kedelapan ciri robot. Berapa lampu yang menyala?', hasil: 'Hanya 2 dari 8. Robot bukan makhluk hidup.' } }),
      ingat('Makhluk hidup punya **semua** ciri itu. Benda tak hidup bisa punya satu atau dua yang mirip, tetapi tidak pernah lengkap.')),
    langkah('Ciri yang paling menentukan',
      banding(['Pasti hanya pada makhluk hidup', 'petrol', 'Tersusun atas **sel**', '**Berkembang biak**, punya keturunan', '**Tumbuh dari dalam**, selnya bertambah banyak'], ['Bisa ditiru benda lain', 'amber', 'Bergerak: kipas, mobil', 'Menanggapi: pintu otomatis', 'Membesar: api, kristal gula']),
      cek('Kristal gula di larutan gula pekat makin lama makin besar. Kristal itu…', ['Bukan makhluk hidup, gulanya menempel dari luar', 'Makhluk hidup, karena tumbuh'], 'Tumbuh berarti selnya bertambah dari dalam. Kristal hanya ditempeli dari luar.', 'Dari mana tambahan ukurannya? Dari dalam, atau menempel dari luar?')),
    langkah('Yang tampak diam',
      teks('Biji kering di toples tidak bergerak dan tidak tampak bernapas. Sebenarnya bijinya **hidup**, hanya sedang **istirahat**. Keadaan ini disebut **dorman**. Begitu mendapat air, bijinya tumbuh.'),
      cek('Biji jagung yang direbus lalu ditanam tidak akan tumbuh. Mengapa?', ['Sel-selnya sudah mati', 'Bijinya sedang dorman', 'Biji memang benda mati'], 'Panas merusak sel-selnya. Biji kering yang tidak direbus masih hidup.', 'Apa yang terjadi pada sel kalau direbus?')),
    langkah('Ukur napasmu',
      alat('HitungNapas', 'Ukur dua kali: saat duduk, lalu sesudah melompat.', { misi: { teks: 'Ukur keduanya, lalu lihat berapa persen naiknya.', hasil: 'Selesai diukur. Saat bergerak, tubuhmu perlu oksigen lebih banyak.' } }),
      teks('Yang dihitung 30 s, jadi hasilnya **dikali 2** supaya menjadi kali per menit.')),
    langkah('Berapa persen naiknya?',
      rumus('kenaikan (%) = kenaikan / nilai awal × 100%'),
      contoh('Napas Haikal', 'Haikal bernapas 16 kali/menit saat duduk dan 22 kali/menit sesudah naik tangga. Berapa persen kenaikannya?', [
        ['kenaikan = nilai akhir − nilai awal', 'kenaikan = 22 kali/menit − 16 kali/menit = 6 kali/menit'],
        ['kenaikan (%) = kenaikan / nilai awal × 100%', 'kenaikan (%) = 6 / 16 × 100% = 37,5%', 'Pembaginya **nilai awal**, bukan nilai akhir.']
      ], 'Napas Haikal naik 37,5%'),
      cekAngka('Napas Zahra 20 kali/menit saat duduk dan 25 kali/menit sesudah berjalan cepat. Berapa persen kenaikannya?', 25, '%', '5 / 20 × 100% = 25%.', 'Cari dulu kenaikannya, lalu bagi dengan 20 kali/menit.', 'kenaikan = 25 kali/menit − 20 kali/menit = 5 kali/menit\nkenaikan (%) = kenaikan / nilai awal × 100%\nkenaikan (%) = 5 / 20 × 100% = 25%')),
    langkah('Rata-rata',
      teks('Satu kali mengukur belum tentu mewakili. Karena itu datanya dikumpulkan dari beberapa anak, lalu dicari **rata-ratanya**.'),
      rumus('rata-rata = jumlah semua data / banyak data'),
      contoh('Tiga anak', 'Napas tiga anak saat duduk: 17, 19, dan 21 kali/menit. Berapa rata-ratanya?', [['rata-rata = jumlah semua data / banyak data', 'rata-rata = (17 + 19 + 21) / 3 = 57 / 3 = 19 kali/menit']], 'Rata-ratanya 19 kali/menit'),
      cekAngka('Denyut nadi empat anak: 72, 80, 76, dan 84 kali/menit. Berapa rata-ratanya?', 78, 'kali/menit', '312 / 4 = 78 kali/menit.', 'Jumlahkan keempatnya, lalu bagi 4.', 'rata-rata = jumlah semua data / banyak data\nrata-rata = (72 + 80 + 76 + 84) / 4 = 312 / 4 = 78 kali/menit')),
    langkah('Ringkasan',
      catat('**Delapan ciri:** bernapas, bergerak, peka rangsang, tumbuh, berkembang biak, perlu makanan, mengeluarkan zat sisa, tersusun atas sel.', 'Makhluk hidup punya **semuanya**. Biji kering tetap hidup, hanya sedang dorman.', '**kenaikan (%) = kenaikan / nilai awal × 100%**', '**rata-rata = jumlah semua data / banyak data**'))
  ],
  latihan: [
    pg('p1a', 1, 'Balon yang ditiup makin lama makin besar. Balon bukan makhluk hidup karena…', ['Membesar karena diisi udara, bukan karena selnya bertambah', 'Balon tidak bisa bergerak', 'Balon tidak berwarna hijau', 'Balon terlalu ringan'], 'Tumbuh berarti sel-selnya bertambah dari dalam. Balon hanya diisi dari luar.'),
    pasang('p1b', 1, 'Pasangkan kejadian dengan ciri makhluk hidupnya.', [['Kucing beranak empat ekor', 'berkembang biak'], ['Pohon jambu makin tinggi', 'tumbuh'], ['Kelinci lari mendengar suara keras', 'peka rangsang']], 'Beranak berarti punya keturunan. Makin tinggi berarti tumbuh. Lari karena suara berarti menanggapi rangsang.'),
    bs('p1c', 1, 'Tumbuhan bukan makhluk hidup karena tidak bisa berpindah tempat.', false, 'Bergerak tidak harus berpindah tempat. Bunga matahari mengikuti arah cahaya, dan akar tumbuh menuju air.'),
    pg('p1d', 1, 'Pintu mal terbuka sendiri saat kita mendekat. Ciri makhluk hidup apa yang ditirunya?', ['Peka rangsang', 'Berkembang biak', 'Tumbuh', 'Mengeluarkan zat sisa'], 'Sensornya menanggapi kedatangan kita. Tetapi pintu tidak tersusun atas sel dan tidak berkembang biak.'),
    semua('p1e', 2, 'Pilih semua yang termasuk makhluk hidup.', ['Lumut di tembok', 'Telur ayam yang sedang dierami', 'Biji padi untuk bibit'], ['Awan yang bergerak', 'Kayu meja'], 'Lumut, telur yang dierami, dan bibit padi tersusun atas sel yang hidup. Awan digerakkan angin. Kayu meja berasal dari pohon, tetapi sel-selnya sudah mati.'),
    isi('p1f', 1, 'Napas empat anak saat duduk: 15, 18, 21, dan 22 kali/menit. Berapa rata-ratanya?', 19, 'kali/menit', [], 'rata-rata = jumlah semua data / banyak data\nrata-rata = (15 + 18 + 21 + 22) / 4 = 76 / 4 = 19 kali/menit'),
    isi('p1g', 2, 'Denyut nadi Ilham 80 kali/menit saat duduk dan 124 kali/menit sesudah berlari. Berapa persen kenaikannya?', 55, '%', [], 'kenaikan = nilai akhir − nilai awal\nkenaikan = 124 kali/menit − 80 kali/menit = 44 kali/menit\nkenaikan (%) = kenaikan / nilai awal × 100%\nkenaikan (%) = 44 / 80 × 100% = 55%'),
    pg('p1h', 2, 'Napas Nisa naik dari 20 kali/menit menjadi 32 kali/menit. Rizki menghitung 12 / 32 × 100%. Apa yang keliru?', ['Seharusnya dibagi nilai awal, 20 kali/menit', 'Seharusnya dibagi 100%', 'Seharusnya 32 dibagi 12', 'Tidak ada yang keliru'], 'kenaikan (%) = kenaikan / nilai awal × 100%\nkenaikan (%) = 12 / 20 × 100% = 60%\nYang menjadi patokan selalu keadaan awalnya.'),
    pg('p1i', 2, 'Beruang yang tidur panjang di musim dingin bernapas sangat pelan dan tidak makan berbulan-bulan. Beruang itu…', ['Tetap makhluk hidup, sel-selnya masih bekerja', 'Benda mati selama tidur', 'Makhluk hidup hanya kalau bangun', 'Bukan hewan lagi'], 'Kegiatan tubuhnya melambat, tetapi tidak berhenti. Ia masih bernapas, dan sel-selnya masih memakai energi.'),
    urut('p1j', 2, 'Urutkan dari kenaikan persen yang paling kecil.', ['Naik 4 dari 20', 'Naik 6 dari 24', 'Naik 8 dari 25', 'Naik 9 dari 18'], '4 / 20 × 100% = 20%\n6 / 24 × 100% = 25%\n8 / 25 × 100% = 32%\n9 / 18 × 100% = 50%'),
    pg('p1k', 3, 'Rata-rata napas lima anak 18 kali/menit. Empat anak di antaranya 16, 17, 19, dan 20 kali/menit. Anak kelima bernapas…', ['18 kali/menit', '17 kali/menit', '20 kali/menit', '90 kali/menit'], 'jumlah semua data = rata-rata × banyak data\njumlah semua data = 18 × 5 = 90\nanak kelima = 90 − (16 + 17 + 19 + 20) = 90 − 72 = 18 kali/menit'),
    baru('p1l', 1, r => { const a = pilih(r, [15, 16, 17, 18, 19]), D = [a, a + r(1, 4), a + r(2, 6)], j = D[0] + D[1] + D[2], s = (3 - j % 3) % 3, L = [D[0], D[1], D[2] + s], J = j + s; return isi('p1l', 1, `Napas tiga anak saat duduk: ${L[0]}, ${L[1]}, dan ${L[2]} kali/menit. Berapa rata-ratanya?`, J / 3, 'kali/menit', [], `rata-rata = jumlah semua data / banyak data\nrata-rata = (${L[0]} + ${L[1]} + ${L[2]}) / 3 = ${J} / 3 = ${J / 3} kali/menit`); }),
    baru('p1m', 2, r => { const [a, p] = pilih(r, [[20, 40], [20, 45], [20, 55], [16, 25], [16, 125], [24, 25], [24, 75], [25, 20], [25, 44], [25, 60]]), n = a * p / 100, k = pilih(r, ANAK), c = pilih(r, ['naik tangga', 'berlari kecil', 'bersepeda', 'lompat tali']); return isi('p1m', 2, `Napas ${k} ${a} kali/menit saat duduk dan ${a + n} kali/menit sesudah ${c}. Berapa persen kenaikannya?`, p, '%', [], `kenaikan = nilai akhir − nilai awal\nkenaikan = ${a + n} kali/menit − ${a} kali/menit = ${n} kali/menit\nkenaikan (%) = kenaikan / nilai awal × 100%\nkenaikan (%) = ${n} / ${a} × 100% = ${p}%`); }),
    baru('p1n', 3, r => { const a = pilih(r, [60, 70, 80, 90]), p = pilih(r, [20, 30, 40, 50, 60]), n = a * p / 100; return isi('p1n', 3, `Denyut nadi ${pilih(r, ANAK)} ${a} kali/menit saat duduk. Sesudah berolahraga naik ${p}%. Berapa denyut nadinya sekarang?`, a + n, 'kali/menit', [], `kenaikan = persen kenaikan × nilai awal\nkenaikan = ${p}% × ${a} kali/menit = ${n} kali/menit\nnilai akhir = nilai awal + kenaikan\nnilai akhir = ${a} kali/menit + ${n} kali/menit = ${a + n} kali/menit`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 14, tujuan: ['Menghitung rata-rata pertumbuhan per hari', 'Membandingkan dua grafik pertumbuhan'],
  langkah: [
    langkah('Kecambah siapa yang menang?',
      bicara(['box', 'Kecambahku di lemari sudah 13 cm. Punya Bot di jendela cuma 7 cm. Aku menang!', 'senang'], ['bot', 'Lebih tinggi, iya. Coba lihat warnanya.']),
      cek('Untuk menilai kecambah mana yang lebih sehat, apa yang perlu dilihat?', ['Tinggi, warna, dan batangnya', 'Tingginya saja'], 'Tinggi hanya satu ukuran. Sekarang kita tanam lagi dari awal.', 'Orang yang paling tinggi belum tentu paling sehat, kan?')),
    langkah('Tujuh hari',
      alat('DuaKecambah', 'Geser harinya dan bandingkan kedua kecambah.', { misi: { teks: 'Pada hari ke berapa selisih tingginya 4 cm?', hasil: 'Hari ke-5. Terang 5 cm, gelap 9 cm.', h: 5 } })),
    langkah('Etiolasi',
      banding(['Di tempat terang', 'petrol', 'Lebih pendek', 'Batangnya **tebal dan kokoh**', 'Daunnya **hijau** dan terbuka'], ['Di tempat gelap', 'amber', 'Cepat memanjang', 'Batangnya **kurus dan mudah rebah**', 'Daunnya **pucat** dan kecil']),
      teks('Memanjang cepat karena kurang cahaya disebut **etiolasi**. Kecambah memakai cadangan makanan di bijinya untuk mencari cahaya. Kalau cadangannya habis sebelum bertemu cahaya, kecambahnya mati.'),
      cek('Kecambah di dalam lemari dipindahkan ke dekat jendela. Beberapa hari kemudian daunnya…', ['Menjadi hijau', 'Tetap pucat selamanya', 'Rontok semua'], 'Cahaya membuat klorofil terbentuk, jadi daunnya menghijau.', 'Apa yang dibutuhkan daun supaya hijau?')),
    langkah('Hitung selangnya',
      tabel([['Hari ke-', 1, 2, 3, 4, 5, 6, 7], ['Terang (cm)', 1, 2, 3, 4, 5, 6, 7], ['Gelap (cm)', 1, '2,5', '4,5', '6,5', 9, '11,5', 13]]),
      teks('Dari hari ke-1 sampai hari ke-7 ada **6 selang hari**, bukan 7. Hitung lompatannya: 1 ke 2, 2 ke 3, dan seterusnya.'),
      cekAngka('Pengukuran dilakukan dari hari ke-1 sampai hari ke-9. Ada berapa selang hari?', 8, 'hari', '9 − 1 = 8 selang hari.', 'Kurangkan hari terakhir dengan hari pertama.', 'selang hari = 9 − 1 = 8 hari')),
    langkah('Rata-rata tiap hari',
      rumus('rata-rata = (tinggi akhir − tinggi awal) / selang hari'),
      contoh('Kecambah gelap', 'Tingginya 1 cm pada hari ke-1 dan 13 cm pada hari ke-7. Berapa rata-rata pertumbuhannya?', [
        ['selang hari = hari akhir − hari awal', 'selang hari = 7 − 1 = 6 hari'],
        ['rata-rata = (tinggi akhir − tinggi awal) / selang hari', 'rata-rata = (13 cm − 1 cm) / 6 hari = 12 cm / 6 hari = 2 cm/hari']
      ], 'Rata-ratanya 2 cm/hari'),
      cekAngka('Kecambah terang 1 cm pada hari ke-1 dan 7 cm pada hari ke-7. Berapa rata-rata pertumbuhannya?', 1, 'cm/hari', '6 cm / 6 hari = 1 cm/hari. Yang gelap memanjang dua kali lebih cepat.', 'Pertambahannya 6 cm. Selangnya berapa hari?', 'rata-rata = (tinggi akhir − tinggi awal) / selang hari\nrata-rata = (7 cm − 1 cm) / 6 hari = 1 cm/hari')),
    langkah('Dua garis dalam satu grafik',
      grafik({ x: 'hari ke-', y: 'tinggi (cm)', xMaks: 7, yMaks: 14, xTiap: 1, yTiap: 2, garis: [{ p: [[1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [6, 6], [7, 7]], w: 'petrol', titik: true }, { p: [[1, 1], [2, 2.5], [3, 4.5], [4, 6.5], [5, 9], [6, 11.5], [7, 13]], w: 'amber', titik: true }], label: 'Grafik tinggi kecambah terang dan gelap selama tujuh hari' }),
      teks('Garis **kuning** kecambah gelap, garis **hijau** kecambah terang. Garis yang lebih curam artinya bertambah lebih cepat.'),
      cek('Antara hari ke-4 dan hari ke-5, kecambah gelap bertambah…', ['2,5 cm', '9 cm', '1 cm'], 'Dari 6,5 cm menjadi 9 cm.', 'Baca tingginya di hari ke-4 dan di hari ke-5, lalu kurangkan.')),
    langkah('Membengkok ke cahaya',
      teks('Kecambah di dekat jendela lama-lama **membengkok ke arah cahaya**. Tumbuhan juga peka rangsang, hanya saja pelan, sehingga baru tampak sesudah beberapa jam.'),
      cek('Pot diputar setengah lingkaran sehingga kecambahnya menghadap ke dalam ruangan. Beberapa hari kemudian…', ['Kecambahnya membengkok lagi ke arah jendela', 'Kecambahnya tetap ke arah semula', 'Kecambahnya berhenti tumbuh'], 'Yang diikuti arah cahayanya, bukan arah potnya.', 'Dari mana cahayanya datang?')),
    langkah('Ringkasan',
      catat('**Etiolasi** = tumbuhan memanjang cepat karena kurang cahaya. Batangnya kurus, daunnya pucat.', 'Lebih tinggi belum tentu lebih sehat.', '**selang hari = hari akhir − hari awal**', '**rata-rata = (tinggi akhir − tinggi awal) / selang hari**', 'Di grafik, garis yang lebih curam artinya bertambah lebih cepat.'))
  ],
  latihan: [
    pg('p2a', 1, 'Taoge yang dijual di pasar panjang, putih, dan renyah karena ditumbuhkan di tempat…', ['Gelap', 'Terang', 'Beku', 'Tanpa air'], 'Di tempat gelap, kecambah mengalami etiolasi: memanjang cepat dan pucat.'),
    isi('p2b', 1, 'Tinggi tanaman tomat 6 cm pada hari ke-1 dan 21 cm pada hari ke-6. Berapa rata-rata pertumbuhannya?', 3, 'cm/hari', ['cm', 'hari'], 'selang hari = 6 − 1 = 5 hari\nrata-rata = (tinggi akhir − tinggi awal) / selang hari\nrata-rata = (21 cm − 6 cm) / 5 hari = 3 cm/hari'),
    bs('p2c', 1, 'Dari hari ke-3 sampai hari ke-8 ada 5 selang hari.', true, 'selang hari = hari akhir − hari awal\nselang hari = 8 − 3 = 5 hari'),
    pg('p2d', 1, 'Rumput yang tertutup papan selama seminggu menjadi kuning pucat. Penyebabnya…', ['Tidak mendapat cahaya sehingga klorofilnya berkurang', 'Terlalu banyak cahaya', 'Kelebihan makanan', 'Papannya berwarna kuning'], 'Tanpa cahaya, klorofil tidak terbentuk lagi. Kalau papannya diangkat, rumputnya perlahan hijau kembali.'),
    isi('p2e', 2, 'Kecambah A tumbuh rata-rata 1,8 cm/hari, kecambah B 1,1 cm/hari. Keduanya mulai dari tinggi yang sama. Berapa selisih tingginya sesudah 5 hari?', 3.5, 'cm', ['cm/hari', 'hari'], 'selisih tiap hari = 1,8 cm/hari − 1,1 cm/hari = 0,7 cm/hari\nselisih tinggi = selisih tiap hari × selang hari\nselisih tinggi = 0,7 cm/hari × 5 hari = 3,5 cm'),
    pg('p2f', 2, 'Tinggi kecambah dicatat setiap hari. Pada selang mana pertumbuhannya paling cepat?', ['Hari ke-3 sampai ke-4', 'Hari ke-1 sampai ke-2', 'Hari ke-2 sampai ke-3', 'Hari ke-4 sampai ke-5'], 'Pertambahannya berturut-turut 1 cm, 1,5 cm, 3 cm, dan 2 cm. Yang terbesar 3 cm, dari hari ke-3 sampai ke-4.', { tabel: [['Hari ke-', '1', '2', '3', '4', '5'], ['Tinggi (cm)', '2', '3', '4,5', '7,5', '9,5']], tabelPolos: true }),
    gambar('p2g', 2, 'Kecambah tumbuh tetap 2 cm setiap hari. Pada hari ke-1 tingginya 2 cm. Gambar grafiknya.', [[1, 2], [2, 4], [3, 6], [4, 8], [5, 10]], { x: 'Hari ke-', y: 'Tinggi (cm)', langkah: 2, maks: 12 }, 'Tiap hari bertambah 2 cm: 2, 4, 6, 8, lalu 10 cm. Garisnya lurus karena pertambahannya tetap.'),
    pg('p2h', 2, 'Grafik tinggi dua tanaman digambar bersama. Garis P lebih curam daripada garis Q. Artinya…', ['P bertambah tinggi lebih cepat', 'P selalu lebih tinggi', 'Q sudah mati', 'P lebih sehat'], 'Kemiringan garis menunjukkan kecepatan bertambahnya. P belum tentu lebih tinggi, bisa saja mulainya lebih pendek.'),
    semua('p2i', 2, 'Pilih semua ciri kecambah yang mengalami etiolasi.', ['Batangnya kurus', 'Daunnya pucat', 'Cepat memanjang'], ['Batangnya tebal', 'Daunnya hijau tua'], 'Etiolasi membuat kecambah memanjang cepat, kurus, dan pucat.'),
    pg('p2j', 3, 'Kecambah Zahra 3 cm pada hari ke-2 dan 12 cm pada hari ke-8. Ia menghitung 12 / 8 = 1,5 cm/hari. Yang tepat…', ['Kebetulan sama, tetapi caranya harus (12 − 3) / (8 − 2)', 'Caranya sudah tepat', 'Seharusnya 12 × 8', 'Seharusnya 12 − 8'], 'rata-rata = (tinggi akhir − tinggi awal) / selang hari\nrata-rata = (12 cm − 3 cm) / 6 hari = 1,5 cm/hari\nHasilnya kebetulan sama. Untuk angka lain, cara Zahra akan keliru.'),
    isi('p2k', 3, 'Tinggi jagung 14 cm pada hari ke-5 dan tumbuh rata-rata 3,5 cm/hari. Berapa tingginya pada hari ke-9?', 28, 'cm', ['cm/hari', 'hari'], 'selang hari = 9 − 5 = 4 hari\npertambahan = rata-rata × selang hari\npertambahan = 3,5 cm/hari × 4 hari = 14 cm\ntinggi akhir = 14 cm + 14 cm = 28 cm'),
    baru('p2l', 1, r => { const v = pilih(r, [1.5, 2, 2.5, 3]), s = pilih(r, [4, 6, 8]), a = r(1, 5), n = pilih(r, ['Kecambah kacang merah', 'Bibit bayam', 'Kecambah kedelai', 'Bibit kangkung']); return isi('p2l', 1, `${n} setinggi ${a} cm pada hari ke-1 dan ${angka(a + v * s)} cm pada hari ke-${s + 1}. Berapa rata-rata pertumbuhannya?`, v, 'cm/hari', ['cm', 'hari'], `selang hari = ${s + 1} − 1 = ${s} hari\nrata-rata = (tinggi akhir − tinggi awal) / selang hari\nrata-rata = (${angka(a + v * s)} cm − ${a} cm) / ${s} hari = ${angka(v)} cm/hari`); }),
    baru('p2m', 2, r => { const h0 = r(2, 5), s = r(3, 7), v = pilih(r, [0.5, 1.5, 2, 2.5]), a = r(3, 9); return isi('p2m', 2, `Tinggi tanaman cabai ${a} cm pada hari ke-${h0} dan ${angka(a + v * s)} cm pada hari ke-${h0 + s}. Berapa rata-rata pertumbuhannya?`, v, 'cm/hari', ['cm', 'hari'], `selang hari = ${h0 + s} − ${h0} = ${s} hari\nrata-rata = (tinggi akhir − tinggi awal) / selang hari\nrata-rata = (${angka(a + v * s)} cm − ${a} cm) / ${s} hari = ${angka(v)} cm/hari`); }),
    baru('p2n', 3, r => { const a = r(2, 8), v = pilih(r, [1.5, 2, 2.5, 3]), s = r(4, 8); return isi('p2n', 3, `Bibit pepaya setinggi ${a} cm tumbuh rata-rata ${angka(v)} cm/hari. Berapa tingginya sesudah ${s} hari?`, a + v * s, 'cm', ['cm/hari', 'hari'], `pertambahan = rata-rata × selang hari\npertambahan = ${angka(v)} cm/hari × ${s} hari = ${angka(v * s)} cm\ntinggi akhir = ${a} cm + ${angka(v * s)} cm = ${angka(a + v * s)} cm`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 14, tujuan: ['Mengurutkan tujuh tingkatan takson', 'Menulis nama ilmiah dan menentukan kekerabatan'],
  langkah: [
    langkah('Gudang yang kacau',
      bicara(['box', 'Gudang sudah rapi! Semua yang biru di sini, semua yang merah di sana.', 'senang'], ['bot', 'Aku mau ambil gelas ukur. Warnanya bening. Di mana?']),
      cek('Cara mengelompokkan yang memudahkan orang mencari barang…', ['Bertingkat menurut kegunaannya', 'Menurut warnanya', 'Menurut siapa yang meletakkannya'], 'Alat kaca, lalu alat ukur, lalu gelas ukur. Ilmuwan memakai cara yang sama untuk makhluk hidup.', 'Kalau mencari gelas ukur, rak bertulisan apa yang kamu cari lebih dulu?')),
    langkah('Turun tujuh tangga',
      alat('TanggaTakson', 'Geser turun satu tingkat demi satu tingkat. Siapa yang keluar?', { misi: { teks: 'Berhenti di tingkat yang tersisa tepat 3 makhluk hidup.', hasil: 'Famili Felidae: harimau, kucing liar, dan kucing.', sisa: 3 } }),
      teks('Tujuh tingkat itu disebut **takson**. Makin ke bawah, anggotanya **makin sedikit** dan persamaannya **makin banyak**.')),
    langkah('Urutannya',
      ingat('**Kingdom, Filum, Kelas, Ordo, Famili, Genus, Spesies.** Untuk tumbuhan, filum sering disebut **divisi**.'),
      cekLain({ ...urut('', 1, 'Urutkan takson ini dari yang paling luas.', ['Filum', 'Kelas', 'Famili', 'Genus'], 'Filum, kelas, ordo, famili, genus. Ordo tidak ditanyakan di sini.'), ya: 'Filum paling luas, genus paling sempit di antara keempatnya.', tidak: 'Kingdom, Filum, Kelas, Ordo, Famili, Genus, Spesies. Coba lagi.' })),
    langkah('Seberapa dekat kerabatnya',
      teks('Hitung berapa tingkat takson yang **sama**, mulai dari kingdom. Makin banyak yang sama, makin dekat kekerabatannya.'),
      tabel([['Takson', 'Gajah sumatra', 'Badak sumatra', 'Merpati'], ['Kingdom', 'Animalia', 'Animalia', 'Animalia'], ['Filum', 'Chordata', 'Chordata', 'Chordata'], ['Kelas', 'Mammalia', 'Mammalia', 'Aves'], ['Ordo', 'Proboscidea', 'Perissodactyla', 'Columbiformes']]),
      contoh('Kerabat gajah', 'Mana yang lebih dekat kekerabatannya dengan gajah, badak atau merpati?', [
        ['', 'Gajah dan badak: kingdom, filum, dan kelasnya sama. Ada 3 tingkat.'],
        ['', 'Gajah dan merpati: hanya kingdom dan filumnya sama. Ada 2 tingkat.', '3 tingkat lebih banyak daripada 2 tingkat.']
      ], 'Badak lebih dekat dengan gajah'),
      cek('Dua hewan sama sampai tingkat ordo. Berapa takson yang sama?', ['4', '3', '7'], 'Kingdom, filum, kelas, ordo. Ada 4.', 'Hitung dari kingdom sampai ordo.')),
    langkah('Satu nama untuk seluruh dunia',
      teks('Orang Aceh menyebutnya **mie**, orang Sunda **ucing**, orang Inggris **cat**. Ilmuwan di mana pun menulis _Felis catus_. Cara menamai dengan dua kata ini disebut **binomial nomenklatur**.'),
      banding(['Kata pertama', 'petrol', 'Nama **genus**', 'Huruf awalnya **besar**', 'Contoh: _Felis_'], ['Kata kedua', 'amber', 'Penunjuk **spesies**', '**Huruf kecil** semua', 'Contoh: catus'])),
    langkah('Betulkan labelnya',
      alat('TulisNama', 'Label kelapa di lab ini salah tulis.', { misi: { teks: 'Betulkan penulisan nama ilmiah kelapa.', hasil: '_Cocos nucifera_. Genus besar, spesies kecil, dicetak miring.' } }),
      awas('Di buku tulis kamu tidak bisa mencetak miring. Gantinya, **garis bawahi tiap kata secara terpisah**.')),
    langkah('Membaca kerabat dari namanya',
      teks('Bawang merah _Allium cepa_ dan bawang putih _Allium sativum_ punya kata pertama yang sama, jadi **genusnya sama**. Mereka sama sampai tingkat genus: enam takson.'),
      cek('Kentang _Solanum tuberosum_, terung _Solanum melongena_, dan ubi jalar _Ipomoea batatas_. Kerabat terdekat kentang adalah…', ['Terung', 'Ubi jalar', 'Keduanya sama dekat'], 'Kentang dan terung sama-sama _Solanum_. Ubi jalar beda genus, walaupun sama-sama berumbi.', 'Bandingkan kata pertama di nama ilmiahnya.')),
    langkah('Ringkasan',
      catat('**Takson:** Kingdom, Filum, Kelas, Ordo, Famili, Genus, Spesies.', 'Makin ke bawah: anggota makin sedikit, persamaan makin banyak.', 'Makin banyak takson yang sama, makin dekat kekerabatannya.', '**Nama ilmiah** dua kata: Genus huruf besar, spesies huruf kecil, dicetak miring atau digarisbawahi terpisah.'))
  ],
  latihan: [
    urut('p3a', 1, 'Urutkan takson dari yang paling sempit.', ['Spesies', 'Genus', 'Ordo', 'Kingdom'], 'Dari bawah: spesies, genus, famili, ordo, kelas, filum, kingdom.'),
    pg('p3b', 1, 'Takson yang letaknya tepat di antara kelas dan famili adalah…', ['Ordo', 'Genus', 'Filum', 'Spesies'], 'Kingdom, filum, kelas, ordo, famili, genus, spesies.'),
    bs('p3c', 1, 'Anggota satu famili lebih banyak daripada anggota satu ordo.', false, 'Ordo berada di atas famili, jadi anggotanya lebih banyak. Satu ordo terdiri atas beberapa famili.'),
    pg('p3d', 1, 'Penulisan nama ilmiah pisang di buku tulis yang tepat adalah…', ['Musa paradisiaca, tiap kata digarisbawahi', 'Musa Paradisiaca, tiap kata digarisbawahi', 'musa paradisiaca, tanpa garis bawah', 'MUSA PARADISIACA, digarisbawahi'], 'Genus diawali huruf besar, spesies huruf kecil semua. Karena tidak bisa dicetak miring, tiap katanya digarisbawahi.'),
    pg('p3e', 1, 'Pada nama _Panthera tigris_, kata tigris adalah…', ['Penunjuk spesies', 'Nama genus', 'Nama famili', 'Nama kingdom'], 'Kata pertama genus, kata kedua penunjuk spesies.'),
    pg('p3f', 2, 'Hewan mana yang paling dekat kekerabatannya dengan kerbau?', ['Sapi', 'Kuda', 'Rusa', 'Ketiganya sama dekat'], 'Kerbau dan sapi satu famili, Bovidae. Rusa hanya sama ordonya. Kuda sudah berbeda ordo.', { tabel: [['Hewan', 'Ordo', 'Famili'], ['Kerbau', 'Artiodactyla', 'Bovidae'], ['Sapi', 'Artiodactyla', 'Bovidae'], ['Rusa', 'Artiodactyla', 'Cervidae'], ['Kuda', 'Perissodactyla', 'Equidae']] }),
    isi('p3g', 2, 'Bebek dan angsa sama sampai tingkat famili. Berapa tingkat takson yang sama, dihitung dari kingdom?', 5, 'tingkat', [], 'Kingdom, filum, kelas, ordo, famili. Ada 5 tingkat.'),
    pasang('p3h', 2, 'Pasangkan nama ilmiah dengan nama sehari-harinya.', [['_Oryza sativa_', 'padi'], ['_Felis catus_', 'kucing'], ['_Cocos nucifera_', 'kelapa']], 'Ketiganya nama ilmiah: genus huruf besar, spesies huruf kecil.'),
    semua('p3i', 2, 'Pilih semua pernyataan yang benar tentang takson.', ['Kingdom punya anggota paling banyak', 'Satu genus bisa berisi beberapa spesies', 'Dua hewan satu famili pasti satu ordo'], ['Satu kelas pasti satu famili'], 'Kalau sama di tingkat bawah, di atasnya pasti sama juga. Sebaliknya tidak: kucing dan kambing satu kelas, tetapi beda famili.'),
    pg('p3j', 2, 'Satu jenis ikan disebut gabus di Jakarta, bace di Aceh, dan haruan di Banjar. Nama ilmiahnya, _Channa striata_, berguna karena…', ['Sama di seluruh dunia', 'Lebih pendek', 'Lebih mudah diucapkan', 'Menunjukkan warnanya'], 'Nama daerah berbeda-beda. Nama ilmiah hanya satu, jadi tidak ada yang keliru.'),
    pg('p3k', 3, 'Kuda dan keledai satu genus, _Equus_. Kuda dan badak satu ordo, tetapi beda famili. Urutan dari kerabat kuda yang paling dekat…', ['Keledai, lalu badak', 'Badak, lalu keledai', 'Keduanya sama dekat', 'Tidak bisa ditentukan'], 'Kuda dan keledai sama 6 tingkat, sampai genus. Kuda dan badak sama 4 tingkat, sampai ordo.'),
    baru('p3l', 1, r => { const T = ['Kingdom', 'Filum', 'Kelas', 'Ordo', 'Famili', 'Genus', 'Spesies'], i = r(1, 5), atas = r(0, 1); return pg('p3l', 1, `Takson yang tepat berada di ${atas ? 'atas' : 'bawah'} ${T[i].toLowerCase()} adalah…`, [T[atas ? i - 1 : i + 1], ...T.filter((_, k) => k !== i && k !== (atas ? i - 1 : i + 1)).slice(r(0, 2)).slice(0, 3)], `Urutannya kingdom, filum, kelas, ordo, famili, genus, spesies. Tepat di ${atas ? 'atas' : 'bawah'} ${T[i].toLowerCase()} ada ${T[atas ? i - 1 : i + 1].toLowerCase()}.`); }),
    baru('p3m', 2, r => { const T = ['kingdom', 'filum', 'kelas', 'ordo', 'famili', 'genus'], i = r(1, 5); return isi('p3m', 2, `Dua makhluk hidup sama sampai tingkat ${T[i]}, lalu berbeda di bawahnya. Berapa tingkat takson yang sama?`, i + 1, 'tingkat', [], `Yang sama: ${T.slice(0, i + 1).join(', ')}. Ada ${i + 1} tingkat.`); }),
    baru('p3n', 2, r => { const [n, g, s] = pilih(r, [['manggis', 'Garcinia', 'mangostana'], ['jambu biji', 'Psidium', 'guajava'], ['semangka', 'Citrullus', 'lanatus'], ['kunyit', 'Curcuma', 'longa'], ['orangutan sumatra', 'Pongo', 'abelii'], ['gajah asia', 'Elephas', 'maximus']]), B = x => x[0].toUpperCase() + x.slice(1); return pg('p3n', 2, `Nama ilmiah ${n} yang ditulis dengan huruf yang tepat adalah…`, [`${g} ${s}`, `${g} ${B(s)}`, `${g.toLowerCase()} ${s}`, `${g.toLowerCase()} ${B(s)}`], `Genus ${g} diawali huruf besar. Penunjuk spesies ${s} huruf kecil semua. Lalu dicetak miring.`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 15, tujuan: ['Memakai dan menyusun kunci dikotomi', 'Mengelompokkan makhluk hidup ke lima kingdom'],
  langkah: [
    langkah('Daun apa ini?',
      bicara(['box', 'Aku menemukan daun aneh. Tidak ada yang tahu namanya.', 'sedih'], ['bot', 'Tidak perlu tahu namanya dulu. Cukup jawab pertanyaan, satu per satu.']),
      cek('Pertanyaan pertama yang paling berguna untuk mengenali daun…', ['Bentuknya jarum atau helaian lebar?', 'Daunnya bagus atau tidak?', 'Siapa yang menanamnya?'], 'Bentuk bisa dilihat siapa saja dan jawabannya pasti. Bagus atau tidak, tiap orang berbeda.', 'Pilih yang jawabannya akan sama, siapa pun yang melihat.')),
    langkah('Dua jalan di tiap simpang',
      alat('KunciDaun', 'Lihat daunnya, lalu pilih ciri yang cocok.', { misi: { teks: 'Kenali 3 daun dengan kunci ini.', hasil: 'Tiga daun dikenali. Kamu hanya menjawab dua pilihan setiap kali.', n: 3 } }),
      teks('Daftar seperti ini disebut **kunci dikotomi**. Dikotomi artinya **bercabang dua**. Tiap nomor berisi dua ciri yang berlawanan, a dan b.')),
    langkah('Membaca kunci tertulis',
      tabel([['1a', 'Hidup di air', 'lihat 2'], ['1b', 'Hidup di darat', 'lihat 3'], ['2a', 'Punya sirip', 'ikan mujair'], ['2b', 'Punya capit', 'kepiting'], ['3a', 'Punya cangkang', 'siput kebun'], ['3b', 'Tidak punya cangkang', 'cacing tanah']]),
      contoh('Mencari kepiting', 'Lewat nomor mana saja kita sampai ke kepiting?', [
        ['', 'Hidup di air, pilih 1a. Kita disuruh ke nomor 2.'],
        ['', 'Punya capit, pilih 2b. Ketemu.']
      ], 'Jalurnya 1a, 2b'),
      cek('Jalur untuk siput kebun adalah…', ['1b, 3a', '1a, 2a', '1b, 3b', '1a, 3a'], 'Hidup di darat (1b), lalu punya cangkang (3a).', 'Mulai dari nomor 1. Siput kebun hidup di mana?')),
    langkah('Menyusun kuncimu sendiri',
      banding(['Pasangan yang baik', 'petrol', 'Bersayap / tidak bersayap', 'Tepi daun rata / bergerigi', 'Berkaki empat / berkaki dua'], ['Pasangan yang buruk', 'karang', 'Bersayap / berwarna cokelat', 'Besar / kecil, tanpa ukuran', 'Lucu / tidak lucu']),
      ingat('Kedua ciri harus **berlawanan**, bisa **diamati**, dan **tidak berubah** menurut siapa yang melihat.'),
      cek('Pasangan ciri mana yang paling baik untuk kunci dikotomi?', ['Punya antena / tidak punya antena', 'Punya antena / berkaki enam', 'Menarik / biasa saja'], 'Setiap hewan pasti masuk ke salah satunya. Punya antena dan berkaki enam bisa dua-duanya benar.', 'Adakah hewan yang cocok dengan keduanya sekaligus?')),
    langkah('Lima kingdom',
      tabel([['Kingdom', 'Sel', 'Membran inti', 'Cara mendapat makanan'], ['Monera', 'satu', 'tidak ada', 'menyerap atau membuat sendiri'], ['Protista', 'umumnya satu', 'ada', 'membuat sendiri atau memakan'], ['Fungi', 'umumnya banyak', 'ada', 'menyerap'], ['Plantae', 'banyak', 'ada', 'membuat sendiri'], ['Animalia', 'banyak', 'ada', 'memakan']]),
      teks('Contohnya: bakteri (**Monera**), amuba dan ganggang (**Protista**), jamur dan ragi (**Fungi**), padi dan lumut (**Plantae**), ikan dan cacing (**Animalia**).'),
      teks('Tiga pertanyaan sudah cukup: **berapa selnya**, **ada membran intinya atau tidak**, dan **bagaimana ia mendapat makanan**.'),
      cekLain({ ...pasang('', 1, 'Pasangkan makhluk hidup dengan kingdomnya.', [['Bakteri pada yoghurt', 'Monera'], ['Ragi tape', 'Fungi'], ['Pohon trembesi', 'Plantae'], ['Ubur-ubur', 'Animalia']], 'Bakteri tidak punya membran inti. Ragi termasuk jamur. Trembesi membuat makanan sendiri. Ubur-ubur memakan makhluk lain.'), ya: 'Bakteri Monera, ragi Fungi, trembesi Plantae, ubur-ubur Animalia.', tidak: 'Tanyakan satu per satu: ada membran inti? Bagaimana mendapat makanan?' })),
    langkah('Kenapa jamur bukan tumbuhan?',
      teks('Jamur tidak bisa berjalan, dan tumbuhnya di tanah atau kayu. Tetapi jamur **tidak punya klorofil**, jadi tidak bisa membuat makanan sendiri. Dinding selnya juga dari **kitin**, bahan yang sama dengan kulit udang.'),
      cek('Mengapa jamur tetap bisa hidup di tempat yang gelap?', ['Jamur menyerap makanan, tidak perlu cahaya', 'Jamur menyimpan cahaya', 'Jamur tidak perlu makanan'], 'Tumbuhan perlu cahaya untuk fotosintesis. Jamur mengambil makanan dari sisa makhluk hidup.', 'Untuk apa tumbuhan membutuhkan cahaya? Apakah jamur melakukannya?')),
    langkah('Ringkasan',
      lab('Putar mikroskopnya, lihat lima makhluk hidup sampai selnya, lalu kelompokkan ke lima kingdom.'),
      catat('**Kunci dikotomi** = daftar bercabang dua. Tiap nomor berisi dua ciri yang berlawanan.', 'Ciri yang dipakai harus bisa diamati dan jawabannya pasti.', '**Lima kingdom:** Monera, Protista, Fungi, Plantae, Animalia.', '**Monera** tidak punya membran inti. **Fungi** menyerap makanan. **Plantae** membuat makanan sendiri. **Animalia** memakan.'))
  ],
  latihan: [
    pg('p4a', 1, 'Pakai kunci di tabel. Jalur untuk kelapa adalah…', ['1a, 2b', '1a, 2a', '1b, 3a', '1b, 3b'], 'Kelapa berkayu (1a), lalu tidak bercabang (2b).', { tabel: [['No', 'Batangnya', 'Ke'], ['1a', 'Berkayu', 'lihat 2'], ['1b', 'Tidak berkayu', 'lihat 3'], ['2a', 'Bercabang', 'mangga'], ['2b', 'Tidak bercabang', 'kelapa'], ['3a', 'Berongga', 'padi'], ['3b', 'Tidak berongga', 'bayam']] }),
    pg('p4b', 1, 'Dengan kunci yang sama, tumbuhan pada jalur 1b, 3b adalah…', ['Bayam', 'Padi', 'Mangga', 'Kelapa'], '1b tidak berkayu, lalu 3b tidak berongga. Itu bayam.', { tabel: [['No', 'Batangnya', 'Ke'], ['1a', 'Berkayu', 'lihat 2'], ['1b', 'Tidak berkayu', 'lihat 3'], ['2a', 'Bercabang', 'mangga'], ['2b', 'Tidak bercabang', 'kelapa'], ['3a', 'Berongga', 'padi'], ['3b', 'Tidak berongga', 'bayam']] }),
    bs('p4c', 1, 'Dalam kunci dikotomi, satu nomor boleh berisi tiga pilihan ciri.', false, 'Dikotomi artinya bercabang dua. Selalu dua pilihan yang berlawanan.'),
    pg('p4d', 1, 'Amuba bersel satu dan punya membran inti. Kingdomnya adalah…', ['Protista', 'Monera', 'Fungi', 'Animalia'], 'Bersel satu dan punya membran inti: Protista. Kalau tidak punya membran inti: Monera.'),
    pasang('p4e', 1, 'Pasangkan kingdom dengan cara mendapat makanannya.', [['Plantae', 'membuat sendiri'], ['Fungi', 'menyerap dari sekitarnya'], ['Animalia', 'memakan makhluk lain']], 'Plantae berfotosintesis, Fungi menyerap, Animalia memakan.'),
    semua('p4f', 2, 'Pilih semua yang termasuk kingdom Fungi.', ['Jamur merang', 'Ragi roti', 'Kapang pada roti basi'], ['Lumut', 'Bakteri asam laktat'], 'Ketiganya menyerap makanan dan tidak berklorofil. Lumut membuat makanan sendiri, bakteri termasuk Monera.'),
    pg('p4g', 2, 'Suatu makhluk hidup bersel banyak, tidak punya klorofil, dan memakan plankton. Kingdomnya…', ['Animalia', 'Fungi', 'Plantae', 'Protista'], 'Bersel banyak dan memakan makhluk lain, jadi Animalia. Fungi menyerap, bukan memakan.'),
    pg('p4h', 2, 'Rizki menulis langkah: "1a bersisik, 1b berwarna hijau". Mengapa langkah ini kurang baik?', ['Ular hijau cocok dengan keduanya', 'Tulisannya terlalu pendek', 'Harus memakai nama ilmiah', 'Warna tidak bisa dilihat'], 'Bersisik dan berwarna hijau tidak berlawanan. Perbaikannya: "1a bersisik, 1b tidak bersisik".'),
    pg('p4i', 2, 'Untuk memisahkan ikan nila dan katak dalam satu langkah, pasangan ciri yang tepat adalah…', ['Bersirip / tidak bersirip', 'Hidup di air / bisa berenang', 'Bermata / tidak bermata', 'Bertulang belakang / tidak bertulang belakang'], 'Nila bersirip, katak tidak. Pasangan lain tidak memisahkan keduanya.'),
    urut('p4j', 2, 'Urutkan cara memakai kunci dikotomi.', ['Amati ciri makhluk hidupnya', 'Baca kedua pilihan di nomor 1', 'Pilih yang cocok, lalu ikuti nomor berikutnya', 'Berhenti saat sampai pada nama'], 'Amati dulu, lalu mulai dari nomor 1 dan ikuti petunjuknya sampai ketemu nama.'),
    isi('p4k', 3, 'Kunci dikotomi untuk 6 daun, seperti yang kamu pakai tadi, punya 5 nomor. Berapa nomor yang diperlukan untuk 9 daun?', 8, 'nomor', [], 'Tiap nomor memecah satu kelompok menjadi dua, jadi kelompoknya bertambah satu.\nbanyak nomor = banyak daun − 1\nbanyak nomor = 9 − 1 = 8'),
    baru('p4l', 1, r => { const [n, k, s] = pilih(r, [['Paramesium, bersel satu dan punya membran inti', 'Protista', 'Bersel satu dengan membran inti'], ['Bakteri tanah, tanpa membran inti', 'Monera', 'Tidak punya membran inti'], ['Jamur kuping, menyerap makanan dari kayu lapuk', 'Fungi', 'Menyerap makanan dan tidak berklorofil'], ['Suplir, berklorofil dan bersel banyak', 'Plantae', 'Berklorofil dan bersel banyak'], ['Bintang laut, bersel banyak dan memakan kerang', 'Animalia', 'Bersel banyak dan memakan makhluk lain']]), K = ['Monera', 'Protista', 'Fungi', 'Plantae', 'Animalia'].filter(x => x !== k), b = r(0, 3); return pg('p4l', 1, `${n}. Kingdomnya adalah…`, [k, ...K.filter((_, i) => i !== b)], `${s}: kingdom ${k}.`); }),
    baru('p4m', 2, r => { const T = [['1a', 'Bersayap', 'lihat 2'], ['1b', 'Tidak bersayap', 'lihat 3'], ['2a', 'Berparuh', 'merpati'], ['2b', 'Tidak berparuh', 'kelelawar'], ['3a', 'Berkaki empat', 'kadal'], ['3b', 'Tidak berkaki', 'ular']], [n, j] = pilih(r, [['merpati', '1a, 2a'], ['kelelawar', '1a, 2b'], ['kadal', '1b, 3a'], ['ular', '1b, 3b']]); return pg('p4m', 2, `Pakai kunci di tabel. Jalur untuk ${n} adalah…`, [j, ...['1a, 2a', '1a, 2b', '1b, 3a', '1b, 3b'].filter(x => x !== j)], `Mulai dari nomor 1, lalu ikuti petunjuknya. Untuk ${n}, jalurnya ${j}.`, { tabel: [['No', 'Ciri', 'Ke'], ...T] }); }),
    baru('p4n', 3, r => { const n = r(7, 20); return isi('p4n', 3, `Kamu ingin membuat kunci dikotomi untuk ${n} jenis serangga. Paling sedikit berapa nomor yang diperlukan?`, n - 1, 'nomor', [], `Tiap nomor memecah satu kelompok menjadi dua, jadi banyak kelompoknya bertambah satu.\nbanyak nomor = banyak jenis − 1\nbanyak nomor = ${n} − 1 = ${n - 1}`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 17, tujuan: ['Mengelompokkan tumbuhan dan hewan bertulang belakang', 'Menyajikan hasil sensus dalam persen dan perbandingan'],
  langkah: [
    langkah('Sensus ala Box',
      bicara(['box', 'Sensus kebun selesai: dua puluh pohon hijau.', 'senang'], ['bot', 'Rumput juga kamu tulis pohon? Kita perlu kelompok yang lebih jelas.']),
      cek('Dua daun sama-sama hijau. Ciri apa yang lebih berguna untuk membedakannya?', ['Susunan tulang daunnya', 'Warna hijaunya'], 'Hampir semua daun hijau. Tulang daunnya berbeda-beda dan mudah dilihat.', 'Kalau semuanya hijau, apakah warnanya bisa membedakan?')),
    langkah('Empat kelompok tumbuhan',
      tabel([['Kelompok', 'Akar, batang, daun sejati', 'Berkembang biak dengan', 'Contoh'], ['Lumut', 'belum punya', 'spora', 'lumut daun'], ['Paku', 'punya', 'spora', 'suplir, paku sayur'], ['Monokotil', 'punya', 'biji berkeping satu', 'padi, kelapa'], ['Dikotil', 'punya', 'biji berkeping dua', 'mangga, cabai']]),
      cek('Di balik daun suplir ada bintik-bintik cokelat berisi serbuk halus. Serbuk itu adalah…', ['Spora', 'Biji', 'Serbuk sari'], 'Suplir termasuk tumbuhan paku. Tidak berbunga dan tidak berbiji.', 'Lihat tabel, baris tumbuhan paku.')),
    langkah('Monokotil dan dikotil',
      banding(['Monokotil', 'petrol', 'Tulang daun **sejajar atau melengkung**', 'Akar **serabut**', 'Bagian bunga **kelipatan 3**'], ['Dikotil', 'amber', 'Tulang daun **menyirip atau menjari**', 'Akar **tunggang**', 'Bagian bunga **kelipatan 4 atau 5**']),
      alat('SensusDaun', 'Lihat tulang daunnya, tentukan kelompoknya.', { misi: { teks: 'Selesaikan sensus 8 tumbuhan.', hasil: 'Selesai. 3 monokotil dan 5 dikotil.' } })),
    langkah('Persen dan perbandingan',
      rumus('persentase = banyak bagian / banyak semua × 100%'),
      contoh('Hasil sensus', 'Dari 8 tumbuhan ada 3 monokotil dan 5 dikotil. Berapa persen monokotil, dan berapa perbandingannya?', [
        ['persentase = banyak bagian / banyak semua × 100%', 'persentase monokotil = 3 / 8 × 100% = 37,5%'],
        ['', 'monokotil : dikotil = 3 : 5', '3 dan 5 tidak bisa disederhanakan lagi.']
      ], 'Monokotil 37,5%, perbandingannya 3 : 5'),
      ingat('Sederhanakan perbandingan dengan **membagi keduanya dengan bilangan yang sama**. Contoh 6 : 9, keduanya dibagi 3 menjadi 2 : 3.'),
      cekAngka('Dari 25 tumbuhan di taman, 7 adalah tumbuhan paku. Berapa persen tumbuhan paku?', 28, '%', '7 / 25 × 100% = 28%.', 'Bagi 7 dengan 25, lalu kalikan 100%.', 'persentase = banyak bagian / banyak semua × 100%\npersentase = 7 / 25 × 100% = 28%')),
    langkah('Lima kelas bertulang belakang',
      tabel([['Kelas', 'Penutup tubuh', 'Ruang jantung', 'Suhu tubuh'], ['Ikan', 'sisik atau kulit licin', 2, 'berubah'], ['Amfibi', 'kulit lembap', 3, 'berubah'], ['Reptil', 'sisik kering', '3 (buaya 4)', 'berubah'], ['Aves', 'bulu', 4, 'tetap'], ['Mamalia', 'rambut', 4, 'tetap']]),
      cek('Hewan berkulit lembap, jantungnya 3 ruang. Waktu kecil bernapas dengan insang. Hewan ini termasuk…', ['Amfibi', 'Reptil', 'Ikan'], 'Contohnya katak. Berudu bernapas dengan insang, dewasanya dengan paru-paru dan kulit.', 'Cari di tabel: kulit lembap dan jantung 3 ruang.')),
    langkah('Suhu tubuh tetap atau berubah',
      alat('SuhuTubuh', 'Ubah suhu udaranya. Tubuh siapa yang ikut berubah?', { misi: { teks: 'Buat suhu tubuh cicak sama dengan suhu tubuh kucing.', hasil: 'Udaranya harus 38 °C. Kucing tetap 38 °C di suhu berapa pun.' } }),
      teks('**Aves dan mamalia** menjaga suhu tubuhnya tetap. Ini sering disebut berdarah panas. Ikan, amfibi, dan reptil suhu tubuhnya mengikuti lingkungan.')),
    langkah('Jangan tertipu bentuk',
      cek('Lumba-lumba hidup di laut dan bersirip, tetapi termasuk mamalia. Bukti yang tepat adalah…', ['Bernapas dengan paru-paru dan menyusui', 'Pandai berenang', 'Tubuhnya besar'], 'Lumba-lumba harus naik ke permukaan untuk mengambil napas, dan anaknya menyusu.', 'Cari ciri khas mamalia, bukan tempat hidupnya.'),
      cek('Penguin tidak bisa terbang. Penguin termasuk…', ['Aves, karena berbulu dan bertelur', 'Ikan, karena pandai berenang', 'Mamalia, karena tidak terbang'], 'Bisa terbang bukan syarat menjadi burung. Kelelawar bisa terbang, tetapi mamalia.', 'Apa penutup tubuhnya?')),
    langkah('Ringkasan',
      catat('**Lumut** dan **paku** berkembang biak dengan spora. Paku sudah punya akar, batang, dan daun sejati.', '**Monokotil:** tulang daun sejajar, akar serabut, bunga kelipatan 3. **Dikotil:** menyirip atau menjari, akar tunggang, bunga kelipatan 4 atau 5.', 'Lima kelas: **ikan, amfibi, reptil, aves, mamalia**. Hanya aves dan mamalia yang suhu tubuhnya tetap.', '**persentase = banyak bagian / banyak semua × 100%**'))
  ],
  latihan: [
    pg('p5a', 1, 'Bunga pada tumbuhan ini punya 6 mahkota, daunnya panjang dengan tulang sejajar. Tumbuhan ini termasuk…', ['Monokotil', 'Dikotil', 'Paku', 'Lumut'], '6 adalah kelipatan 3, dan tulang daunnya sejajar. Keduanya ciri monokotil.'),
    pasang('p5b', 1, 'Pasangkan tumbuhan dengan kelompoknya.', [['Suplir', 'paku'], ['Lumut hati', 'lumut'], ['Tebu', 'monokotil'], ['Rambutan', 'dikotil']], 'Suplir berspora dan berdaun sejati. Lumut hati belum punya akar sejati. Tebu bertulang daun sejajar. Rambutan bertulang daun menyirip.'),
    bs('p5c', 1, 'Semua hewan yang bertelur termasuk aves.', false, 'Ikan, katak, ular, dan kura-kura juga bertelur. Aves dikenali dari bulunya.'),
    pg('p5d', 1, 'Buaya bersisik kering dan bertelur di darat. Buaya termasuk…', ['Reptil', 'Amfibi', 'Ikan', 'Mamalia'], 'Sisik kering dan bertelur di darat adalah ciri reptil, walaupun buaya sering berada di air.'),
    isi('p5e', 1, 'Dari 40 tumbuhan di halaman, 14 termasuk monokotil. Berapa persen monokotilnya?', 35, '%', [], 'persentase = banyak bagian / banyak semua × 100%\npersentase = 14 / 40 × 100% = 35%'),
    pg('p5f', 2, 'Di kebun ada 12 monokotil dan 18 dikotil. Perbandingan monokotil : dikotil dalam bentuk paling sederhana…', ['2 : 3', '3 : 2', '6 : 9', '12 : 30'], 'Keduanya dibagi 6: 12 menjadi 2 dan 18 menjadi 3. Perbandingannya 2 : 3.'),
    semua('p5g', 2, 'Pilih semua hewan yang suhu tubuhnya tetap.', ['Burung hantu', 'Paus', 'Kelelawar'], ['Hiu', 'Penyu'], 'Burung hantu termasuk aves, paus dan kelelawar mamalia. Hiu termasuk ikan, penyu reptil.'),
    pg('p5h', 2, 'Kuda laut kepalanya mirip kuda dan berenang tegak, tetapi termasuk ikan karena…', ['Bernapas dengan insang dan bersirip', 'Hidup di laut', 'Ekornya melingkar', 'Tubuhnya kecil'], 'Kuda laut punya insang, sirip, dan jantung 2 ruang seperti ikan lain. Banyak hewan laut lain bukan ikan.'),
    pasang('p5i', 2, 'Pasangkan hewan dengan ruang jantungnya.', [['Ikan bandeng', '2 ruang'], ['Kodok', '3 ruang'], ['Burung nuri', '4 ruang']], 'Ikan 2 ruang, amfibi 3 ruang, aves dan mamalia 4 ruang.'),
    isi('p5j', 3, 'Di kolam dan kebun didata 5 ikan, 3 amfibi, 4 reptil, 6 aves, dan 2 mamalia. Berapa persen yang suhu tubuhnya tetap?', 40, '%', [], 'banyak semua = 5 + 3 + 4 + 6 + 2 = 20\nyang tetap = aves + mamalia = 6 + 2 = 8\npersentase = banyak bagian / banyak semua × 100%\npersentase = 8 / 20 × 100% = 40%'),
    pg('p5k', 3, 'Perbandingan monokotil dan dikotil di sebuah kebun 3 : 5. Ada 24 tumbuhan seluruhnya. Banyak monokotilnya…', ['9', '15', '8', '3'], 'Jumlah bagiannya 3 + 5 = 8.\nmonokotil = 3 / 8 × 24 = 9 tumbuhan'),
    baru('p5l', 1, r => { const [t, b] = pilih(r, [[20, 11], [20, 13], [25, 6], [25, 9], [25, 16], [50, 17], [50, 23], [40, 26]]), k = pilih(r, ['dikotil', 'tumbuhan paku', 'monokotil']); return isi('p5l', 1, `Dari ${t} tumbuhan di taman kota, ${b} termasuk ${k}. Berapa persen ${k}?`, b / t * 100, '%', [], `persentase = banyak bagian / banyak semua × 100%\npersentase = ${b} / ${t} × 100% = ${angka(b / t * 100)}%`); }),
    baru('p5m', 2, r => { const [a, b] = pilih(r, [[2, 5], [3, 4], [4, 5], [1, 4], [5, 6], [2, 7]]), k = r(2, 5), [x, y] = pilih(r, [['aves', 'ikan'], ['reptil', 'mamalia'], ['amfibi', 'aves']]); return pg('p5m', 2, `Di taman satwa ada ${a * k} ${x} dan ${b * k} ${y}. Perbandingan ${x} : ${y} yang paling sederhana…`, [`${a} : ${b}`, `${b} : ${a}`, `${a * k} : ${(a + b) * k}`, `${a} : ${a + b}`], `Keduanya dibagi ${k}: ${a * k} menjadi ${a} dan ${b * k} menjadi ${b}. Perbandingannya ${a} : ${b}.`); }),
    baru('p5n', 2, r => { const [n, k, s] = pilih(r, [['Kulitnya lembap dan jantungnya 3 ruang', 'Amfibi', 'katak'], ['Tubuhnya berbulu dan suhunya tetap', 'Aves', 'elang'], ['Sisiknya kering dan suhu tubuhnya berubah', 'Reptil', 'kadal'], ['Tubuhnya berambut dan menyusui anaknya', 'Mamalia', 'tikus'], ['Jantungnya 2 ruang dan bernapas dengan insang', 'Ikan', 'tongkol']]), K = ['Ikan', 'Amfibi', 'Reptil', 'Aves', 'Mamalia'].filter(x => x !== k), b = r(0, 3); return pg('p5n', 2, `${n}. Hewan ini termasuk kelas…`, [k, ...K.filter((_, i) => i !== b)], `${n}: ciri ${k.toLowerCase()}. Contohnya ${s}.`); })
  ]
};

// ═══ Pertemuan 6 ═══
const G6 = { x: 'tahun ke-', y: 'populasi (ekor)', xMaks: 4, yMaks: 100, xTiap: 1, yTiap: 20 };
const P6 = {
  menit: 15, tujuan: ['Membedakan tiga tingkat keanekaragaman', 'Menghitung persentase perubahan populasi dan memilih upaya pelestarian'],
  langkah: [
    langkah('Di tepi Leuser',
      bicara(['bot', 'Kawasan Ekosistem Leuser. Di sini gajah, harimau, badak, dan orangutan sumatra masih hidup bersama di alam.'], ['box', 'Kalau hilang satu jenis saja, kan masih ada yang lain?']),
      cek('Gajah menyebarkan biji lewat kotorannya. Kalau gajah hilang, hutannya…', ['Ikut berubah, karena banyak pohon kehilangan penyebar biji', 'Tetap sama', 'Menjadi lebih lebat'], 'Makhluk hidup di hutan saling bergantung. Satu hilang, yang lain ikut terkena.', 'Siapa yang akan menyebarkan biji pohon-pohon besar itu?')),
    langkah('Tiga tingkat keanekaragaman',
      tabel([['Tingkat', 'Artinya', 'Contoh'], ['Gen', 'perbedaan dalam satu jenis', 'durian montong dan durian musang king'], ['Jenis', 'perbedaan antarjenis', 'elang, merpati, dan nuri'], ['Ekosistem', 'perbedaan tempat hidup beserta isinya', 'hutan bakau, terumbu karang, sawah']]),
      cek('Kucing anggora dan kucing kampung satu spesies, tetapi rambutnya berbeda. Ini keanekaragaman tingkat…', ['Gen', 'Jenis', 'Ekosistem'], 'Spesiesnya sama, _Felis catus_. Yang berbeda gennya.', 'Apakah keduanya jenis yang sama?')),
    langkah('Membaca data populasi',
      teks('Ini data contoh untuk latihan, bukan hasil sensus sebenarnya.'),
      grafik({ ...G6, garis: [{ p: [[0, 90], [1, 84], [2, 75], [3, 72]], w: 'petrol', titik: true, nama: 'gajah' }, { p: [[0, 40], [1, 36], [2, 31], [3, 28]], w: 'karang', titik: true, nama: 'harimau' }], label: 'Populasi gajah turun dari 90 ke 72 ekor, harimau dari 40 ke 28 ekor dalam tiga tahun' }),
      teks('Gajah turun dari **90 ekor** menjadi **72 ekor**. Harimau turun dari **40 ekor** menjadi **28 ekor**. Mana yang lebih terancam?'),
      cek('Gajah berkurang 18 ekor, harimau 12 ekor. Apakah berarti gajah lebih terancam?', ['Belum tentu, jumlah awalnya berbeda', 'Ya, 18 lebih banyak dari 12'], 'Kehilangan 12 dari 40 jauh lebih terasa daripada 18 dari 90. Bandingkan persennya.', '12 dari 40, atau 18 dari 90. Mana yang bagiannya lebih besar?')),
    langkah('Persentase perubahan',
      rumus('perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%'),
      contoh('Gajah', 'Populasi gajah dari 90 ekor menjadi 72 ekor. Berapa persen perubahannya?', [['perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%', 'perubahan (%) = (72 − 90) / 90 × 100% = −20%', 'Tanda minus artinya turun.']], 'Gajah turun 20%'),
      cekAngka('Harimau dari 40 ekor menjadi 28 ekor. Turun berapa persen?', 30, '%', 'Turun 30%. Harimau lebih terancam daripada gajah, walaupun jumlah yang hilang lebih sedikit.', 'Berkurang 12 ekor. Bagi dengan jumlah awalnya, 40 ekor.', 'perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%\nperubahan (%) = (28 − 40) / 40 × 100% = −30%\nTanda minus artinya turun, jadi turun 30%.')),
    langkah('Lahir, mati, dan jerat',
      alat('PopulasiGajah', 'Ubah angka kelahiran dan kematian karena manusia. Apa yang terjadi dalam sepuluh tahun?', { misi: { teks: 'Tanpa mengubah kelahirannya, buat populasinya tetap 90 ekor.', hasil: 'Lahir 5, mati alami 3, jadi jerat paling banyak 2 ekor per tahun.' } }),
      teks('Gajah betina hanya melahirkan **seekor anak dalam beberapa tahun**. Karena itu, kehilangan sedikit saja sulit tergantikan.')),
    langkah('In situ dan ex situ',
      banding(['In situ', 'petrol', 'Di **habitat aslinya**', 'Taman nasional, suaka margasatwa, cagar alam', 'Hutannya ikut terjaga'], ['Ex situ', 'amber', 'Di **luar habitat aslinya**', 'Kebun binatang, kebun raya, penangkaran', 'Berguna kalau jumlahnya tinggal sedikit']),
      cek('Telur penyu di pantai dipindahkan ke tempat penetasan, lalu tukiknya dilepas ke laut. Bagian penetasannya termasuk…', ['Ex situ, karena di luar sarang aslinya', 'In situ, karena di pantai'], 'Telurnya dirawat di luar sarang aslinya. Tujuannya tetap mengembalikan penyu ke alam.', 'Apakah telurnya menetas di sarang aslinya?')),
    langkah('Yang bisa kita lakukan',
      teks('Upaya yang baik menjawab **penyebabnya**. Kalau penyebabnya jerat, jawabannya patroli dan penyadaran warga. Kalau penyebabnya hutan dibuka, jawabannya menjaga hutannya.'),
      cek('Orangutan berkurang karena hutannya menjadi kebun. Upaya yang paling menjawab penyebabnya…', ['Menghentikan pembukaan hutan dan menanami kembali', 'Memberi makan orangutan di kebun', 'Memelihara orangutan di rumah'], 'Yang hilang adalah hutannya, jadi itu yang harus dijaga. Memelihara orangutan di rumah juga dilarang undang-undang.', 'Apa yang sebenarnya hilang?')),
    langkah('Ringkasan',
      catat('Keanekaragaman **gen** (dalam satu jenis), **jenis** (antarjenis), dan **ekosistem** (tempat hidup beserta isinya).', '**perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%**. Hasil minus artinya turun.', 'Untuk membandingkan dua populasi, bandingkan **persennya**.', '**In situ** di habitat asli, **ex situ** di luar habitat asli.'))
  ],
  latihan: [
    pasang('p6a', 1, 'Pasangkan contoh dengan tingkat keanekaragamannya.', [['Mawar merah dan mawar putih', 'gen'], ['Padi, jagung, dan tebu', 'jenis'], ['Danau, sungai, dan hutan', 'ekosistem']], 'Mawar tetap satu jenis dengan warna berbeda. Padi, jagung, dan tebu berbeda jenis. Danau, sungai, dan hutan berbeda ekosistem.'),
    pg('p6b', 1, 'Kebun raya yang merawat anggrek langka dari berbagai pulau termasuk pelestarian…', ['Ex situ', 'In situ', 'Alami', 'Tingkat gen'], 'Anggreknya dirawat di luar tempat hidup aslinya.'),
    bs('p6c', 1, 'Suaka margasatwa termasuk pelestarian in situ.', true, 'Hewannya dilindungi di habitat aslinya.'),
    isi('p6d', 1, 'Populasi badak di sebuah kawasan contoh 25 ekor, lalu menjadi 21 ekor. Turun berapa persen?', 16, '%', [], 'perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%\nperubahan (%) = (21 − 25) / 25 × 100% = −16%\nTanda minus artinya turun, jadi turun 16%.'),
    isi('p6e', 2, 'Burung jalak bali di sebuah penangkaran bertambah dari 48 ekor menjadi 60 ekor. Naik berapa persen?', 25, '%', [], 'perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%\nperubahan (%) = (60 − 48) / 48 × 100% = 25%'),
    pg('p6f', 2, 'Mana yang penurunannya paling besar menurut persennya?', ['Tarsius', 'Anoa', 'Maleo', 'Ketiganya sama'], 'Anoa: (54 − 60) / 60 × 100% = −10%\nTarsius: (15 − 20) / 20 × 100% = −25%\nMaleo: (68 − 80) / 80 × 100% = −15%\nTarsius hanya berkurang 5 ekor, tetapi persennya paling besar.', { tabel: [['Hewan', 'Awal (ekor)', 'Akhir (ekor)'], ['Anoa', '60', '54'], ['Tarsius', '20', '15'], ['Maleo', '80', '68']], tabelPolos: true }),
    semua('p6g', 2, 'Pilih semua upaya pelestarian in situ.', ['Patroli menjaga hutan lindung', 'Menetapkan cagar alam baru', 'Menanami kembali hutan bakau yang rusak'], ['Membuat kebun binatang', 'Menangkarkan burung di kandang'], 'In situ dilakukan di habitat aslinya. Kebun binatang dan kandang berada di luar habitat asli.'),
    pg('p6h', 2, 'Grafik populasi rusa mendatar selama lima tahun. Artinya…', ['Yang lahir sama banyak dengan yang mati', 'Tidak ada rusa yang lahir', 'Tidak ada rusa yang mati', 'Rusanya sudah punah'], 'Jumlahnya tetap karena yang lahir menggantikan yang mati.', { gambar: gambarGrafik({ x: 'tahun ke-', y: 'rusa (ekor)', xMaks: 5, yMaks: 100, xTiap: 1, yTiap: 20, garis: [{ p: [[0, 70], [1, 70], [2, 70], [3, 70], [4, 70], [5, 70]] }] }) }),
    gambar('p6i', 2, 'Populasi awal 50 ekor dan berkurang 10 ekor setiap tahun. Gambar grafiknya.', [[0, 50], [1, 40], [2, 30], [3, 20]], { x: 'Tahun ke-', y: 'Populasi (ekor)', langkah: 10, maks: 60 }, 'Tiap tahun dikurangi 10 ekor: 50, 40, 30, lalu 20 ekor.'),
    pg('p6j', 3, 'Populasi awal 80 ekor turun 25%, lalu tahun berikutnya naik 25%. Populasinya sekarang…', ['75 ekor, karena 25% yang kedua dihitung dari 60 ekor', '80 ekor, karena turun dan naiknya sama', '100 ekor', '60 ekor'], 'turun = 25% × 80 ekor = 20 ekor, tersisa 60 ekor\nnaik = 25% × 60 ekor = 15 ekor\nsekarang = 60 ekor + 15 ekor = 75 ekor'),
    isi('p6k', 3, 'Populasi beruang madu 66 ekor, dan setiap tahun berkurang 4 ekor. Berapa ekor yang tersisa sesudah 6 tahun?', 42, 'ekor', [], 'berkurang = 4 × 6 = 24 ekor\ntersisa = 66 ekor − 24 ekor = 42 ekor'),
    baru('p6l', 1, r => { const [a, p] = pilih(r, [[50, 12], [50, 18], [50, 24], [75, 20], [75, 12], [25, 24], [25, 28], [120, 15], [120, 35], [200, 14]]), k = a * p / 100, h = pilih(r, ['kukang', 'trenggiling', 'siamang', 'rangkong']); return isi('p6l', 1, `Populasi ${h} di sebuah hutan contoh dari ${a} ekor menjadi ${a - k} ekor. Turun berapa persen?`, p, '%', [], `perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%\nperubahan (%) = (${a - k} − ${a}) / ${a} × 100% = −${p}%\nTanda minus artinya turun, jadi turun ${p}%.`); }),
    baru('p6m', 2, r => { const [a, p] = pilih(r, [[40, 35], [40, 45], [60, 15], [60, 35], [80, 15], [80, 35], [25, 36], [50, 22]]), k = a * p / 100; return isi('p6m', 2, `Penyu yang bertelur di sebuah pantai bertambah dari ${a} ekor menjadi ${a + k} ekor. Naik berapa persen?`, p, '%', [], `perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%\nperubahan (%) = (${a + k} − ${a}) / ${a} × 100% = ${p}%`); }),
    baru('p6n', 3, r => { const a = r(8, 15) * 10, l = r(3, 7), m = l + r(1, 5), t = r(3, 8), s = a - (m - l) * t; return isi('p6n', 3, `Di sebuah kawasan ada ${a} ekor rusa. Tiap tahun lahir ${l} ekor dan mati ${m} ekor. Berapa ekor sesudah ${t} tahun?`, s, 'ekor', [], `perubahan tiap tahun = ${l} ekor − ${m} ekor = −${m - l} ekor\nberkurang = ${m - l} × ${t} = ${(m - l) * t} ekor\nsisa = ${a} ekor − ${(m - l) * t} ekor = ${s} ekor`); })
  ]
};

// ═══ Cek awal dan cek akhir: setara nomor demi nomor, dua soal tiap pertemuan ═══
const soalCek = (p, kunci, t, ...x) => ({ ...pg(kunci, t, ...x), p });
const cekAwal = [
  soalCek(1, 'a1', 1, 'Mobil mainan bisa bergerak dan bersuara. Mobil mainan bukan makhluk hidup karena…', ['Tidak tersusun atas sel dan tidak berkembang biak', 'Tidak bisa berhenti sendiri', 'Tidak punya kaki', 'Terbuat di pabrik mainan'], 'Bergerak saja belum cukup. Makhluk hidup tersusun atas sel, tumbuh, dan berkembang biak.'),
  soalCek(1, 'a2', 2, 'Denyut nadi Fahri 75 kali/menit saat duduk dan 105 kali/menit sesudah berlari. Kenaikannya…', ['40%', '30%', '71%', '140%'], 'kenaikan = 105 kali/menit − 75 kali/menit = 30 kali/menit\nkenaikan (%) = kenaikan / nilai awal × 100%\nkenaikan (%) = 30 / 75 × 100% = 40%'),
  soalCek(2, 'a3', 1, 'Tanaman di sudut ruangan yang gelap batangnya panjang, kurus, dan pucat. Peristiwa ini disebut…', ['Etiolasi', 'Fotosintesis', 'Dorman', 'Adaptasi'], 'Kurang cahaya membuat tumbuhan memanjang cepat, kurus, dan pucat.'),
  soalCek(2, 'a4', 2, 'Tinggi kedelai 4 cm pada hari ke-1 dan 18 cm pada hari ke-8. Rata-rata pertumbuhannya…', ['2 cm/hari', '1,75 cm/hari', '2,25 cm/hari', '14 cm/hari'], 'selang hari = 8 − 1 = 7 hari\nrata-rata = (18 cm − 4 cm) / 7 hari = 2 cm/hari'),
  soalCek(3, 'a5', 1, 'Takson yang anggotanya paling sedikit adalah…', ['Spesies', 'Genus', 'Kelas', 'Kingdom'], 'Makin ke bawah, anggotanya makin sedikit. Spesies paling bawah.'),
  soalCek(3, 'a6', 2, 'Jahe _Zingiber officinale_, lempuyang _Zingiber zerumbet_, dan kunyit _Curcuma longa_. Kerabat terdekat jahe…', ['Lempuyang, genusnya sama', 'Kunyit, warnanya mirip', 'Keduanya sama dekat', 'Tidak bisa ditentukan'], 'Kata pertama adalah genus. Jahe dan lempuyang sama-sama _Zingiber_.'),
  soalCek(4, 'a7', 1, 'Setiap nomor pada kunci dikotomi berisi…', ['Dua ciri yang berlawanan', 'Tiga ciri yang mirip', 'Satu nama ilmiah', 'Satu gambar'], 'Dikotomi artinya bercabang dua.'),
  soalCek(4, 'a8', 2, 'Makhluk hidup bersel satu tanpa membran inti termasuk kingdom…', ['Monera', 'Protista', 'Fungi', 'Animalia'], 'Tanpa membran inti berarti Monera. Protista punya membran inti.'),
  soalCek(5, 'a9', 1, 'Hewan bersisik kering, bertelur di darat, dan suhu tubuhnya berubah termasuk…', ['Reptil', 'Amfibi', 'Aves', 'Mamalia'], 'Sisik kering adalah ciri reptil, misalnya kadal.'),
  soalCek(5, 'a10', 2, 'Dari 50 tumbuhan di sebuah taman, 18 adalah dikotil. Persentase dikotilnya…', ['36%', '18%', '32%', '64%'], 'persentase = banyak bagian / banyak semua × 100%\npersentase = 18 / 50 × 100% = 36%'),
  soalCek(6, 'a11', 1, 'Cagar alam Rafflesia melindungi bunga itu di hutan tempat tumbuhnya. Ini contoh pelestarian…', ['In situ', 'Ex situ', 'Tingkat gen', 'Buatan'], 'Dilindungi di habitat aslinya berarti in situ.'),
  soalCek(6, 'a12', 2, 'Populasi owa di hutan contoh turun dari 80 ekor menjadi 52 ekor. Penurunannya…', ['35%', '28%', '54%', '65%'], 'perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%\nperubahan (%) = (52 − 80) / 80 × 100% = −35%\nTanda minus artinya turun.')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Lampu jalan menyala sendiri saat hari gelap. Lampu bukan makhluk hidup karena…', ['Tidak tersusun atas sel dan tidak berkembang biak', 'Hanya menyala malam hari', 'Tidak bisa berpindah', 'Memakai listrik'], 'Sensornya menanggapi gelap, tetapi lampu tidak tersusun atas sel, tidak tumbuh, dan tidak berkembang biak.'),
  soalCek(1, 'b2', 2, 'Denyut nadi Aulia 60 kali/menit saat duduk dan 87 kali/menit sesudah menari. Kenaikannya…', ['45%', '27%', '69%', '145%'], 'kenaikan = 87 kali/menit − 60 kali/menit = 27 kali/menit\nkenaikan (%) = kenaikan / nilai awal × 100%\nkenaikan (%) = 27 / 60 × 100% = 45%'),
  soalCek(2, 'b3', 1, 'Rumput di bawah tenda tumbuh panjang dan kekuningan. Penyebab utamanya…', ['Kurang cahaya', 'Kelebihan air', 'Kelebihan cahaya', 'Tanahnya subur'], 'Kurang cahaya menyebabkan etiolasi: memanjang, kurus, dan pucat.'),
  soalCek(2, 'b4', 2, 'Tinggi bayam 5 cm pada hari ke-1 dan 32 cm pada hari ke-10. Rata-rata pertumbuhannya…', ['3 cm/hari', '2,7 cm/hari', '3,2 cm/hari', '27 cm/hari'], 'selang hari = 10 − 1 = 9 hari\nrata-rata = (32 cm − 5 cm) / 9 hari = 3 cm/hari'),
  soalCek(3, 'b5', 1, 'Di antara takson berikut, yang anggotanya paling banyak adalah…', ['Filum', 'Ordo', 'Famili', 'Genus'], 'Makin ke atas, anggotanya makin banyak. Filum berada di atas ketiganya.'),
  soalCek(3, 'b6', 2, 'Cabai _Capsicum annuum_, cabai rawit _Capsicum frutescens_, dan tomat _Solanum lycopersicum_. Kerabat terdekat cabai…', ['Cabai rawit, genusnya sama', 'Tomat, warnanya mirip', 'Keduanya sama dekat', 'Tidak bisa ditentukan'], 'Cabai dan cabai rawit sama-sama _Capsicum_. Tomat bergenus _Solanum_.'),
  soalCek(4, 'b7', 1, 'Pasangan ciri yang tepat untuk satu nomor kunci dikotomi adalah…', ['Berekor / tidak berekor', 'Berekor / berbulu', 'Bagus / jelek', 'Berekor / bertaring / bersayap'], 'Harus dua, berlawanan, dan bisa diamati.'),
  soalCek(4, 'b8', 2, 'Makhluk hidup bersel satu dengan membran inti, hidup di air kolam, termasuk kingdom…', ['Protista', 'Monera', 'Fungi', 'Plantae'], 'Bersel satu dan punya membran inti berarti Protista, misalnya euglena.'),
  soalCek(5, 'b9', 1, 'Hewan berkulit lembap yang waktu kecil bernapas dengan insang termasuk…', ['Amfibi', 'Reptil', 'Ikan', 'Aves'], 'Berudu bernapas dengan insang, katak dewasa dengan paru-paru dan kulit.'),
  soalCek(5, 'b10', 2, 'Dari 25 tumbuhan di tepi sungai, 11 adalah tumbuhan paku. Persentase tumbuhan pakunya…', ['44%', '11%', '56%', '27,5%'], 'persentase = banyak bagian / banyak semua × 100%\npersentase = 11 / 25 × 100% = 44%'),
  soalCek(6, 'b11', 1, 'Badak dirawat dan dikembangbiakkan di pusat penangkaran. Ini contoh pelestarian…', ['Ex situ', 'In situ', 'Tingkat ekosistem', 'Alami'], 'Penangkaran berada di luar habitat aslinya, jadi ex situ.'),
  soalCek(6, 'b12', 2, 'Populasi kambing hutan di kawasan contoh turun dari 60 ekor menjadi 33 ekor. Penurunannya…', ['45%', '27%', '55%', '82%'], 'perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%\nperubahan (%) = (33 − 60) / 60 × 100% = −45%\nTanda minus artinya turun.')
];

// ═══ Kartu ingat (ditambahkan di belakang 9 kartu topik klasifikasi) ═══
const kartu = [
  ['Ciri yang pasti hanya pada makhluk hidup', 'Tersusun atas sel, berkembang biak, dan tumbuh dari dalam.'],
  ['Dorman', 'Keadaan istirahat. Biji kering tetap hidup dan tumbuh begitu mendapat air.'],
  ['Kenaikan dalam persen', 'kenaikan / nilai awal × 100%. Contoh: naik 6 dari 16 = 37,5%.'],
  ['Rata-rata', 'Jumlah semua data dibagi banyak datanya.'],
  ['Etiolasi', 'Tumbuh memanjang cepat karena kurang cahaya. Kurus dan pucat.'],
  ['Selang hari', 'Hari akhir dikurangi hari awal. Hari ke-1 sampai ke-7 ada 6 selang.'],
  ['Rata-rata pertumbuhan', '(tinggi akhir − tinggi awal) / selang hari. Satuannya cm/hari.'],
  ['Makin ke bawah di tangga takson', 'Anggotanya makin sedikit, persamaannya makin banyak.'],
  ['Kerabat dekat', 'Makin banyak tingkat takson yang sama, makin dekat kekerabatannya.'],
  ['Nama ilmiah di buku tulis', 'Tidak bisa dicetak miring, jadi tiap katanya digarisbawahi terpisah.'],
  ['Pasangan ciri yang baik', 'Berlawanan, bisa diamati, dan jawabannya sama bagi semua orang.'],
  ['Jamur bukan tumbuhan', 'Tidak punya klorofil, dan dinding selnya dari kitin.'],
  ['Lumut dan paku', 'Sama-sama berspora. Paku sudah punya akar, batang, dan daun sejati.'],
  ['Monokotil', 'Tulang daun sejajar, akar serabut, bunga kelipatan 3. Contoh: jagung.'],
  ['Dikotil', 'Tulang daun menyirip atau menjari, akar tunggang, bunga kelipatan 4 atau 5.'],
  ['Suhu tubuh tetap', 'Hanya aves dan mamalia.'],
  ['Ruang jantung', 'Ikan 2, amfibi 3, reptil 3 (buaya 4), aves dan mamalia 4.'],
  ['Persentase', 'Banyak bagian / banyak semua × 100%. Contoh: 7 / 25 × 100% = 28%.'],
  ['Tiga tingkat keanekaragaman', 'Gen: dalam satu jenis. Jenis: antarjenis. Ekosistem: tempat hidup beserta isinya.'],
  ['In situ dan ex situ', 'In situ di habitat asli, misalnya taman nasional. Ex situ di luarnya, misalnya kebun binatang.'],
  ['Perubahan populasi', '(akhir − awal) / awal × 100%. Hasil minus artinya turun.']
];

// ═══ Tanya Bot: pertanyaan yang paling sering. Pilihan pertama selalu yang benar, urutannya diacak saat ditampilkan ═══
const tanya = [
  { tanya: 'Virus itu makhluk hidup atau bukan?', alur: [
    { bot: 'Kita periksa. Virus tersusun atas sel?', opsi: ['Tidak', 'Ya, satu sel'], ya: 'Betul. Virus jauh lebih sederhana daripada sel.', tidak: 'Virus bahkan lebih kecil dari bakteri, dan tidak punya sel.' },
    { bot: 'Virus bisa memperbanyak diri, tetapi hanya di…', opsi: ['Dalam sel makhluk lain', 'Mana saja'], ya: 'Di luar sel, virus diam saja seperti benda mati.', tidak: 'Di gagang pintu virus tidak bertambah banyak. Baru bertambah di dalam tubuh.' }
  ], tutup: 'Virus punya sebagian ciri saja, jadi biasanya diletakkan di perbatasan dan tidak dimasukkan ke lima kingdom.' },
  { tanya: 'Kenapa biji kering disebut hidup?', alur: [
    { bot: 'Biji kacang kering direndam dan ditanam. Apa yang terjadi?', opsi: ['Berkecambah', 'Tidak terjadi apa-apa'], ya: 'Berarti selnya masih hidup dari tadi.', tidak: 'Coba saja di rumah. Dua hari sudah keluar akarnya.' },
    { bot: 'Kalau kerikil direndam?', opsi: ['Tetap kerikil', 'Berkecambah juga'], ya: 'Itulah bedanya.', tidak: 'Kerikil tidak punya sel, jadi tidak akan tumbuh.' }
  ], tutup: 'Biji kering sedang dorman: hidup, tetapi kegiatannya sangat pelan sampai ada air.' },
  { tanya: 'Kenapa selang harinya 6, padahal ada 7 hari?', alur: [
    { bot: 'Bayangkan 7 tiang pagar berjajar. Ada berapa jarak di antara tiang-tiangnya?', opsi: ['6', '7'], ya: 'Nah, sama persis.', tidak: 'Coba dengan jari. Lima jari, ada berapa sela?' },
    { bot: 'Hari itu tiangnya, pertumbuhan terjadi di…', opsi: ['Sela-selanya', 'Tiangnya'], ya: 'Tepat.', tidak: 'Tinggi bertambah dari satu hari ke hari berikutnya.' }
  ], tutup: 'Selang hari = hari akhir − hari awal. Dari hari ke-1 sampai ke-7: 7 − 1 = 6 selang.' },
  { tanya: 'Bagaimana cara menghafal urutan takson?', alur: [
    { bot: 'Kita pakai huruf depannya: K, F, K, O, F, G, S. Yang paling luas huruf pertama. Itu…', opsi: ['Kingdom', 'Spesies'], ya: 'Betul, paling atas.', tidak: 'Spesies justru paling bawah dan paling sempit.' },
    { bot: 'Buat kalimat dari huruf itu, misalnya "Kak Fatma Kasih Oleh-oleh, Fahri Girang Sekali". Huruf O itu…', opsi: ['Ordo', 'Famili'], ya: 'Tepat, sesudah kelas.', tidak: 'Famili huruf depannya F.' }
  ], tutup: 'Kingdom, Filum, Kelas, Ordo, Famili, Genus, Spesies. Kalimatmu sendiri biasanya lebih mudah diingat.' },
  { tanya: 'Kenapa nama ilmiah pakai bahasa Latin?', alur: [
    { bot: 'Bahasa yang masih dipakai sehari-hari lama-lama berubah artinya. Bahasa Latin sudah tidak dipakai bercakap-cakap. Jadi artinya…', opsi: ['Tetap', 'Terus berubah'], ya: 'Itu keuntungannya.', tidak: 'Karena tidak dipakai lagi, tidak ada yang mengubahnya.' },
    { bot: 'Dan karena bukan milik satu negara, semua ilmuwan bisa…', opsi: ['Memakainya bersama', 'Menolaknya'], ya: 'Satu nama untuk seluruh dunia.', tidak: 'Justru karena netral, semuanya mau memakainya.' }
  ], tutup: 'Latin tidak berubah dan netral. Satu makhluk hidup punya satu nama di mana pun.' },
  { tanya: 'Kenapa jamur bukan tumbuhan?', alur: [
    { bot: 'Tumbuhan membuat makanan sendiri dengan bantuan…', opsi: ['Klorofil dan cahaya', 'Tanah saja'], ya: 'Betul, lewat fotosintesis.', tidak: 'Tanah memberi air dan mineral. Makanannya dibuat di daun.' },
    { bot: 'Jamur tidak punya klorofil. Jadi makanannya didapat dengan…', opsi: ['Menyerap dari sekitarnya', 'Fotosintesis'], ya: 'Dari kayu lapuk, roti, atau sisa makhluk hidup.', tidak: 'Tanpa klorofil, fotosintesis tidak bisa berjalan.' }
  ], tutup: 'Jamur menyerap makanan dan dinding selnya dari kitin. Karena itu punya kingdom sendiri, Fungi.' },
  { tanya: 'Apa bedanya Monera dan Protista?', alur: [
    { bot: 'Keduanya umumnya bersel satu. Yang membedakan ada di dalam selnya: bahan intinya dibungkus membran atau tidak. Amuba punya membran inti, jadi amuba termasuk…', opsi: ['Protista', 'Monera'], ya: 'Betul.', tidak: 'Monera tidak punya membran inti.' },
    { bot: 'Bakteri tidak punya membran inti. Jadi bakteri…', opsi: ['Monera', 'Protista'], ya: 'Tepat.', tidak: 'Tanpa membran inti, berarti yang satunya lagi.' }
  ], tutup: 'Monera tanpa membran inti, Protista dengan membran inti.' },
  { tanya: 'Kelelawar kan terbang, kok bukan burung?', alur: [
    { bot: 'Burung tubuhnya ditutupi apa?', opsi: ['Bulu', 'Rambut'], ya: 'Dan kelelawar ditutupi rambut halus.', tidak: 'Rambut itu ciri mamalia, seperti kucing dan kelelawar.' },
    { bot: 'Bayi kelelawar makan apa?', opsi: ['Air susu induknya', 'Cacing dari induknya'], ya: 'Betul, seperti anak kucing.', tidak: 'Kelelawar menyusui anaknya.' }
  ], tutup: 'Berambut dan menyusui, jadi mamalia. Terbang hanya cara bergerak, bukan ciri kelompoknya.' },
  { tanya: 'Kenapa yang dibandingkan persennya, bukan jumlahnya?', alur: [
    { bot: 'Kelas A kehilangan 5 dari 10 kursi. Kelas B kehilangan 5 dari 50 kursi. Mana yang lebih repot?', opsi: ['Kelas A', 'Kelas B', 'Sama saja'], ya: 'Separuh kursinya hilang.', tidak: 'Kelas A tinggal punya separuh kursi. Kelas B masih punya 45.' },
    { bot: 'Dalam persen, kelas A kehilangan…', opsi: ['50%', '5%', '10%'], ya: 'Sedangkan kelas B hanya 10%.', tidak: 'Hitung 5 / 10 × 100%.' }
  ], tutup: 'Jumlah awalnya berbeda, jadi yang adil dibandingkan adalah bagiannya. Itu gunanya persen.' },
  { tanya: 'Kalau sudah ada kebun binatang, kenapa hutan masih harus dijaga?', alur: [
    { bot: 'Di hutan, seekor gajah menjelajah sangat jauh dan makan ratusan jenis tumbuhan. Di kandang bisa begitu?', opsi: ['Tidak', 'Bisa'], ya: 'Ruang dan makanannya terbatas.', tidak: 'Kandang sebesar apa pun tetap jauh lebih sempit daripada hutan.' },
    { bot: 'Kalau hutannya hilang, gajah di kebun binatang nanti dilepas ke mana?', opsi: ['Tidak ada tempat lagi', 'Ke kota'], ya: 'Itu masalahnya.', tidak: 'Gajah perlu hutan, bukan jalan raya.' }
  ], tutup: 'Ex situ membantu saat jumlahnya tinggal sedikit. Rumah sebenarnya tetap hutan, jadi keduanya perlu, dengan in situ yang utama.' }
];

export default {
  id: 'ipa7-5', pertemuan: [P1, P2, P3, P4, P5, P6], cekAwal, cekAkhir, kartu, tanya,
  alat: { PeriksaCiri, HitungNapas, DuaKecambah, TanggaTakson, TulisNama, KunciDaun, SensusDaun, SuhuTubuh, PopulasiGajah }
};
