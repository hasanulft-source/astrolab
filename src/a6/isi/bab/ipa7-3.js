// IPA VII, Bab 3: Suhu, Kalor, dan Pemuaian. Isi permanen untuk siswa: materi delapan pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Skala suhunya Celsius, Fahrenheit, dan Kelvin. Angkanya sengaja berbeda dari paket T1 sampai T4 dan dari asesmen sumatif. Alat uji/isi-bab.mjs memeriksa hitungan dan kemiripannya.
import { Pilah } from '../../alat/ukur';
import { Bimetal, CampurAir, CaraPindah, CelahRel, KomporKalor, TanganMenipu, Termos, TigaTermometer } from '../../alat/kalor';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, grafik, ingat, isi, lab, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const bulat = (x, d = 1) => Math.round(x * 10 ** d) / 10 ** d;
const minus = x => String(x).replace('-', '−');

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 12, tujuan: ['Menjelaskan mengapa tangan tidak bisa mengukur suhu', 'Membaca termometer dan mengenal tiga skala suhu'],
  langkah: [
    langkah('Airnya panas atau dingin?',
      bicara(['box', 'Air baknya hangat!', 'senang'], ['bot', 'Aku baru dari halaman yang terik. Menurutku airnya dingin.']),
      cek('Airnya sama. Mengapa pendapat mereka berbeda?', ['Keduanya membandingkan dengan suhu tubuhnya masing-masing', 'Airnya berubah suhu tiap sekon', 'Salah satu berbohong'], 'Tangan hanya merasakan perbedaan, bukan suhunya.', 'Dari mana Box dan Bot sebelum menyentuh airnya?')),
    langkah('Buktikan dengan dua tangan',
      alat('TanganMenipu', 'Tangan kiri di air es, tangan kanan di air hangat. Lalu pindahkan keduanya.', { misi: { teks: 'Pindahkan kedua tangan ke ember tengah.', hasil: 'Air yang sama terasa hangat dan dingin sekaligus. Jadi perlu alat ukur.' } }),
      ingat('**Suhu** adalah ukuran panas atau dinginnya benda. Alat ukurnya **termometer**.')),
    langkah('Cara kerja termometer',
      teks('Cairan di dalam termometer **memuai** saat panas, jadi permukaannya naik di pipa yang sempit. Cairannya biasanya alkohol berwarna atau raksa.'),
      awas('Termometer raksa yang pecah berbahaya. **Jangan disentuh dan jangan disapu**. Jauhi, buka jendela, dan panggil guru.', 'Penting'),
      cek('Saat mengukur suhu air di panci, ujung termometer sebaiknya…', ['Tercelup di tengah air, tidak menyentuh dasar', 'Menempel di dasar panci', 'Di atas permukaan air'], 'Dasar panci lebih panas daripada airnya.', 'Yang mau diukur airnya atau pancinya?')),
    langkah('Tiga skala',
      alat('TigaTermometer', 'Geser suhunya. Ketiga termometer berada di air yang sama.', { misi: { teks: 'Buat termometer Kelvin menunjuk 310 K.', hasil: '37 °C, sama dengan suhu tubuh yang sehat. Fahrenheit menunjuk 98,6 °F.', c: 37 } }),
      tabel([['Skala', 'Air membeku', 'Air mendidih'], ['Celsius', '0 °C', '100 °C'], ['Fahrenheit', '32 °F', '212 °F'], ['Kelvin', '273 K', '373 K']])),
    langkah('Mengapa ada Kelvin?',
      teks('**Kelvin** adalah satuan suhu dalam **SI**, dan dipakai ilmuwan di seluruh dunia. Nol kelvin, sekitar **−273 °C**, adalah suhu paling rendah yang mungkin. Karena itu kelvin tidak pernah minus.'),
      ingat('Tulis **300 K**, bukan 300 °K. Kelvin tidak memakai lambang derajat.'),
      cek('Suhu yang tidak mungkin ada adalah…', ['−5 K', '−5 °C', '5 K'], 'Suhu paling rendah 0 K.', 'Skala mana yang mulai dari suhu paling rendah?')),
    langkah('Kira-kira berapa?',
      tabel([['Keadaan', 'Suhu (°C)'], ['Freezer', '−18'], ['Kulkas', '4'], ['Kamar ber-AC', '24'], ['Siang di Banda Aceh', '32'], ['Tubuh sehat', '36,5 sampai 37,5'], ['Setrika', '110 sampai 200']]),
      cek('Termometer menunjukkan suhu badan 39,2 °C. Artinya…', ['Demam', 'Normal', 'Termometer pasti rusak'], 'Lebih tinggi dari 37,5 °C. Istirahat, minum, dan beri tahu orang tua.', 'Bandingkan dengan suhu tubuh sehat di tabel.')),
    langkah('Ringkasan',
      catat('**Suhu** = ukuran panas atau dinginnya benda, diukur dengan **termometer**.', 'Tangan hanya merasakan perbedaan, jadi bisa tertipu.', 'Air membeku: 0 °C, 32 °F, 273 K.', 'Air mendidih: 100 °C, 212 °F, 373 K.', 'Satuan SI suhu adalah **kelvin (K)**, tanpa derajat.'))
  ],
  latihan: [
    pg('p1a', 1, 'Satuan suhu dalam SI adalah…', ['Kelvin', 'Celsius', 'Fahrenheit', 'Joule'], 'Celsius dipakai sehari-hari, kelvin dipakai dalam SI.'),
    pasang('p1b', 1, 'Pasangkan skala dengan titik didih air.', [['Celsius', '100'], ['Fahrenheit', '212'], ['Kelvin', '373']], 'Ketiganya menunjukkan panas yang sama dengan angka yang berbeda.'),
    bs('p1c', 1, 'Tangan yang baru keluar dari kulkas akan merasa air keran hangat.', true, 'Tangan membandingkan dengan suhu sebelumnya.'),
    pg('p1d', 1, 'Permukaan cairan termometer naik saat dipanaskan karena cairannya…', ['Memuai', 'Mendidih', 'Menguap', 'Bertambah massanya'], 'Volume cairan bertambah, jadi naik di pipa.'),
    urut('p1e', 1, 'Urutkan dari yang paling dingin.', ['Es krim di freezer', 'Air di kulkas', 'Air keran', 'Kuah bakso', 'Setrika menyala'], 'Kira-kira −18 °C, 4 °C, 27 °C, 80 °C, dan di atas 110 °C.'),
    isi('p1f', 1, 'Antara air membeku dan air mendidih, skala Fahrenheit dibagi menjadi berapa bagian?', 180, 'bagian', [], 'banyak bagian = 212 − 32 = 180 bagian\nPada Celsius dan Kelvin ada 100 bagian.'),
    pg('p1g', 2, 'Penulisan suhu yang benar adalah…', ['295 K', '295 °K', '295 derajat K', 'K 295'], 'Kelvin ditulis tanpa lambang derajat.'),
    semua('p1h', 2, 'Pilih semua cara yang benar saat memakai termometer.', ['Menunggu sampai angkanya tidak berubah lagi', 'Membaca dengan mata sejajar permukaan cairannya', 'Menjaga ujungnya tidak menyentuh dasar wadah'], ['Memegang ujung yang berisi cairan', 'Mengangkatnya dari air sebelum dibaca'], 'Kalau diangkat, angkanya langsung berubah.'),
    pg('p1i', 2, 'Suhu 0 K artinya…', ['Suhu paling rendah yang mungkin, sekitar −273 °C', 'Suhu air membeku', 'Tidak ada benda di sana', 'Suhu kutub utara'], 'Pada suhu itu partikel hampir berhenti bergerak.'),
    bs('p1j', 2, 'Naik 10 °C sama dengan naik 10 K.', true, 'Besar satu skalanya sama. Hanya titik nolnya yang berbeda.'),
    pg('p1k', 3, 'Lantai keramik dan keset di kamar yang sama bersuhu 26 °C. Keramik terasa lebih dingin karena…', ['Keramik lebih cepat mengambil kalor dari kaki', 'Suhu keramik lebih rendah', 'Keset menghasilkan panas', 'Kaki membeku'], 'Suhunya sama. Yang dirasakan kaki adalah seberapa cepat kalornya pergi.'),
    baru('p1l', 1, r => { const [t, a] = pilih(r, [['Air mendidih pada skala Celsius', '100 °C'], ['Air mendidih pada skala Fahrenheit', '212 °F'], ['Air mendidih pada skala Kelvin', '373 K'], ['Air membeku pada skala Kelvin', '273 K'], ['Air membeku pada skala Fahrenheit', '32 °F'], ['Air membeku pada skala Celsius', '0 °C']]); const s = a.split(' ')[1], L = { '°C': ['100 °C', '0 °C', '32 °C', '212 °C'], '°F': ['212 °F', '32 °F', '100 °F', '0 °F'], K: ['373 K', '273 K', '100 K', '0 K'] }[s]; return pg('p1l', 1, `${t} adalah…`, [a, ...L.filter(x => x !== a)], 'Membeku: 0 °C, 32 °F, 273 K. Mendidih: 100 °C, 212 °F, 373 K.'); }),
    baru('p1m', 1, r => { const [b, s] = pilih(r, [['Teh yang baru diseduh', 85], ['Es batu di freezer', -15], ['Air di kulkas', 5], ['Badan yang sehat', 37], ['Air mandi hangat', 40], ['Air yang mendidih', 100]]), T = [85, -15, 5, 37, 100, 40].filter(x => Math.abs(x - s) > 20).slice(0, 2), S = x => minus(x) + ' °C'; return pg('p1m', 1, `${b} kira-kira bersuhu…`, [S(s), S(T[0]), S(T[1]), S(250)], `Kira-kira ${S(s)}.`); }),
    baru('p1n', 2, r => { const a = r(-12, 18), n = r(11, 46); return isi('p1n', 2, `Suhu sebuah benda naik dari ${minus(a)} °C menjadi ${a + n} °C. Berapa kenaikannya dalam kelvin?`, n, 'K', ['°F'], `kenaikan = ${a + n} − ${a < 0 ? `(${minus(a)})` : a} = ${n} °C\nNaik 1 °C sama dengan naik 1 K, jadi ${n} K.`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 13, tujuan: ['Mengubah suhu antara Celsius, Fahrenheit, dan Kelvin', 'Membandingkan suhu dari skala yang berbeda'],
  langkah: [
    langkah('Resep dari ilmuwan',
      bicara(['bot', 'Panaskan susunya sampai 336 K.'], ['box', 'Tiga ratus?! Pancinya meleleh!', 'sedih']),
      cek('336 K itu sebenarnya…', ['63 °C, hangat saja', '336 °C, sangat panas', '609 °C'], 'Kurangi 273. Bot hanya memakai skala yang berbeda.', 'Air membeku pada 273 K. Berapa di atasnya?')),
    langkah('Celsius dan Kelvin',
      rumus('K = °C + 273'), rumus('°C = K − 273'),
      contoh('Sore di pantai', 'Suhu sore 28 °C. Berapa kelvin?', [['K = °C + 273', 'K = 28 + 273 = 301 K']], '301 K'),
      cekAngka('Suhu sebuah oven 460 K. Berapa °C?', 187, '°C', '460 dikurangi 273.', 'Dari Kelvin ke Celsius dikurangi 273.', '°C = K − 273\n°C = 460 − 273 = 187 °C')),
    langkah('Celsius ke Fahrenheit',
      teks('Antara membeku dan mendidih, Celsius punya **100** bagian dan Fahrenheit **180** bagian. Perbandingannya 180 banding 100, sama dengan **9 banding 5**. Nolnya juga berbeda: air membeku pada **32 °F**, jadi ditambah 32.'),
      rumus('°F = 9/5 × °C + 32'),
      contoh('Teh hangat', 'Suhu teh 65 °C. Berapa °F?', [['°F = 9/5 × °C + 32', '°F = 9/5 × 65 + 32 = 117 + 32 = 149 °F', 'Kali dulu, baru tambah 32.']], '149 °F'),
      cekAngka('Suhu kuah soto 75 °C. Berapa °F?', 167, '°F', '135 + 32 = 167.', 'Hitung 9/5 × 75 dulu, lalu tambah 32.', '°F = 9/5 × °C + 32\n°F = 9/5 × 75 + 32 = 135 + 32 = 167 °F')),
    langkah('Fahrenheit ke Celsius',
      teks('Jalannya dibalik. Tadi terakhir **ditambah** 32, sekarang pertama **dikurangi** 32.'),
      rumus('°C = 5/9 × (°F − 32)'),
      contoh('Oven roti', 'Resep dari luar negeri meminta oven 392 °F. Berapa °C?', [['°C = 5/9 × (°F − 32)', '°C = 5/9 × (392 − 32) = 5/9 × 360 = 200 °C', 'Kerjakan yang di dalam kurung lebih dulu.']], '200 °C'),
      cekAngka('Termometer kamar menunjuk 77 °F. Berapa °C?', 25, '°C', '5/9 × 45 = 25.', 'Kurangi 32 dulu, baru kalikan 5/9.', '°C = 5/9 × (°F − 32)\n°C = 5/9 × (77 − 32) = 5/9 × 45 = 25 °C')),
    langkah('Mana yang lebih panas?',
      contoh('Tiga wadah', 'Wadah A 55 °C, wadah B 122 °F, wadah C 318 K. Urutkan dari yang paling panas.', [['°C = 5/9 × (°F − 32)', 'B = 5/9 × (122 − 32) = 5/9 × 90 = 50 °C'], ['°C = K − 273', 'C = 318 − 273 = 45 °C'], ['', 'Bandingkan dalam Celsius: A 55 °C, B 50 °C, C 45 °C.', 'Selalu samakan skalanya dulu.']], 'A, B, C'),
      cek('Mana yang lebih panas: 140 °F atau 340 K?', ['340 K, yaitu 67 °C', '140 °F, yaitu 77 °C', 'Sama panasnya'], '340 − 273 = 67 °C, sedangkan 5/9 × (140 − 32) = 60 °C.', 'Ubah keduanya ke Celsius dulu.')),
    langkah('Suhu minus',
      contoh('Freezer', 'Suhu freezer −20 °C. Berapa °F dan K?', [['°F = 9/5 × °C + 32', '°F = 9/5 × (−20) + 32 = −36 + 32 = −4 °F'], ['K = °C + 273', 'K = −20 + 273 = 253 K']], '−4 °F dan 253 K'),
      cek('Pada skala Fahrenheit, suhu 0 °C adalah…', ['32 °F', '0 °F', '−32 °F'], '9/5 × 0 tetap 0, lalu ditambah 32.', 'Pada suhu itu air membeku. Lihat lagi tabel tiga skala.')),
    langkah('Ringkasan',
      catat('**K = °C + 273** dan **°C = K − 273**', '**°F = 9/5 × °C + 32**', '**°C = 5/9 × (°F − 32)**, kurangi 32 dulu.', 'Untuk membandingkan, samakan skalanya.', 'Naik 1 °C sama dengan naik 1 K, atau naik 1,8 °F.'))
  ],
  latihan: [
    isi('p2a', 1, 'Suhu laut 26 °C. Berapa kelvin?', 299, 'K', ['°F', '°C'], 'K = °C + 273\nK = 26 + 273 = 299 K'),
    isi('p2b', 1, 'Suhu pagi di Takengon 15 °C. Berapa °F?', 59, '°F', ['K', '°C'], '°F = 9/5 × °C + 32\n°F = 9/5 × 15 + 32 = 27 + 32 = 59 °F'),
    isi('p2c', 1, 'Termometer menunjuk 352 K. Berapa °C?', 79, '°C', ['K', '°F'], '°C = K − 273\n°C = 352 − 273 = 79 °C'),
    isi('p2d', 1, 'Suhu 176 °F sama dengan berapa °C?', 80, '°C', ['K', '°F'], '°C = 5/9 × (°F − 32)\n°C = 5/9 × (176 − 32) = 5/9 × 144 = 80 °C'),
    bs('p2e', 1, 'Untuk suhu di atas 0 °C, angka Fahrenheit selalu lebih besar daripada angka Celsius.', true, 'Dikali 9/5 membesarkan angkanya, lalu masih ditambah 32.'),
    pg('p2f', 2, 'Suhu 158 °F sama dengan…', ['70 °C', '126 °C', '87,8 °C', '226,8 °C'], '°C = 5/9 × (158 − 32) = 5/9 × 126 = 70 °C\nAngka 87,8 muncul kalau lupa dikurangi 32.'),
    urut('p2g', 2, 'Urutkan dari yang paling dingin.', ['280 K', '59 °F', '20 °C', '300 K'], '280 − 273 = 7 °C\n5/9 × (59 − 32) = 15 °C\n300 − 273 = 27 °C\nJadi 7, 15, 20, lalu 27 °C.'),
    isi('p2h', 2, 'Nitrogen cair mendidih pada 77 K. Berapa °C?', -196, '°C', ['K', '°F'], '°C = K − 273\n°C = 77 − 273 = −196 °C'),
    pg('p2i', 2, 'Suhu air naik dari 30 °C ke 55 °C. Kenaikannya pada skala Fahrenheit…', ['45 °F', '25 °F', '77 °F', '13,9 °F'], 'kenaikan = 55 − 30 = 25 °C\nkenaikan = 9/5 × 25 = 45 °F\nAngka 32 tidak ditambahkan, karena yang ditanya kenaikannya, bukan suhunya.'),
    semua('p2j', 2, 'Pilih semua yang sama dengan 85 °C.', ['185 °F', '358 K'], ['153 °F', '−188 K', '340 K'], '9/5 × 85 + 32 = 185 °F\n85 + 273 = 358 K'),
    isi('p2k', 3, 'Angka Fahrenheit sebuah tungku tepat dua kali angka Celsiusnya. Berapa °C suhunya?', 160, '°C', ['°F', 'K'], '2 × °C = 9/5 × °C + 32\n1/5 × °C = 32\n°C = 5 × 32 = 160 °C'),
    baru('p2l', 1, r => { const c = r(3, 95), k = r(0, 1); return k ? isi('p2l', 1, `Suhu ${c + 273} K sama dengan berapa °C?`, c, '°C', ['K', '°F'], `°C = K − 273\n°C = ${c + 273} − 273 = ${c} °C`) : isi('p2l', 1, `Suhu ${c} °C sama dengan berapa kelvin?`, c + 273, 'K', ['°C', '°F'], `K = °C + 273\nK = ${c} + 273 = ${c + 273} K`); }),
    baru('p2m', 1, r => { const n = r(1, 24), k = r(0, 1), f = n * 9 + 32; return k ? isi('p2m', 1, `Suhu ${f} °F sama dengan berapa °C?`, n * 5, '°C', ['K', '°F'], `°C = 5/9 × (°F − 32)\n°C = 5/9 × (${f} − 32) = 5/9 × ${n * 9} = ${n * 5} °C`) : isi('p2m', 1, `Suhu ${n * 5} °C sama dengan berapa °F?`, f, '°F', ['K', '°C'], `°F = 9/5 × °C + 32\n°F = 9/5 × ${n * 5} + 32 = ${n * 9} + 32 = ${f} °F`); }),
    baru('p2n', 2, r => { const n = r(5, 18), b = pilih(r, [3, 6, 8, 12]), f = n * 9 + 32; return isi('p2n', 2, `Wadah A ${f} °F, wadah B ${n * 5 - b} °C. Berapa °C wadah A lebih panas?`, b, '°C', [], `A = 5/9 × (${f} − 32) = 5/9 × ${n * 9} = ${n * 5} °C\nselisih = ${n * 5} − ${n * 5 - b} = ${b} °C`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 12, tujuan: ['Membedakan suhu dan kalor', 'Menentukan arah perpindahan kalor'],
  langkah: [
    langkah('Es mengirim dingin?',
      bicara(['box', 'Es batu ini mengirim dingin ke sirupku!', 'senang'], ['bot', 'Terbalik, Box. Sirupmu yang mengirim kalor ke es.']),
      cek('Yang sebenarnya berpindah adalah…', ['Kalor, dari sirup ke es', 'Dingin, dari es ke sirup', 'Es, dari gelas ke sirup'], '"Dingin" hanya berarti kalornya berkurang.', 'Sirupnya kehilangan apa sampai menjadi dingin?')),
    langkah('Suhu atau kalor?',
      banding(['Suhu', 'petrol', 'Ukuran panas atau dingin', 'Diukur dengan termometer', 'Satuannya °C atau K'], ['Kalor', 'karang', 'Energi yang **berpindah** karena beda suhu', 'Dihitung dari massa, jenis zat, dan perubahan suhunya', 'Satuannya **joule (J)**']),
      cek('Secangkir air 90 °C dan seember air 90 °C. Yang bisa memberi lebih banyak kalor…', ['Seember air', 'Secangkir air', 'Sama saja'], 'Suhunya sama, tetapi airnya jauh lebih banyak.', 'Mana yang lebih lama menjadi dingin?')),
    langkah('Arahnya selalu sama',
      ingat('Kalor berpindah dari benda **bersuhu tinggi** ke benda **bersuhu rendah**, sampai suhunya sama.'),
      alat('Pilah', 'Kalornya pindah ke mana?', {
        kotak: ['Masuk ke badan', 'Keluar dari badan'],
        isi: [['Berjemur di pantai', 0, 'Kalor dari Matahari masuk ke kulit.'], ['Memegang kaleng minuman dingin', 1, 'Tangan lebih panas, jadi kalornya pergi ke kaleng.'], ['Mandi air hangat 42 °C', 0, 'Air lebih panas daripada kulit.'], ['Duduk di ruangan ber-AC', 1, 'Udaranya lebih dingin daripada badan.'], ['Menyentuh panci di kompor', 0, 'Panci jauh lebih panas. Jangan dicoba.'], ['Berenang di kolam 26 °C', 1, 'Air 26 °C lebih dingin daripada badan 37 °C.']],
        misi: { teks: 'Tentukan arah keenamnya.', hasil: 'Bandingkan suhunya dengan suhu badan, 37 °C. Kalor selalu pergi dari yang lebih panas.' } })),
    langkah('Jaket tidak punya kompor',
      teks('Jaket tidak menghasilkan panas. Jaket **menghambat** kalor yang keluar dari badan. Kotak gabus penjual es bekerja dengan cara yang sama: menghambat kalor yang **masuk**.'),
      cek('Es batu dibungkus selimut tebal. Dibandingkan es yang terbuka, es ini…', ['Lebih lama mencair', 'Lebih cepat mencair', 'Sama saja'], 'Selimutnya menghambat kalor dari udara masuk ke es.', 'Selimut menghasilkan panas atau menghambat kalor?')),
    langkah('Berhenti saat sama',
      grafik({ x: 'waktu (menit)', y: 'suhu (°C)', xMaks: 50, yMaks: 90, xTiap: 10, yTiap: 30, garis: [{ p: [[0, 85], [5, 66], [10, 53], [20, 39], [30, 33], [40, 30.5], [50, 29.5]], w: 'karang' }, { p: [[0, 6], [5, 13], [10, 18], [20, 24], [30, 27], [40, 28.3], [50, 29]], w: 'petrol' }], label: 'Kopi panas mendingin dan jus dingin menghangat, keduanya mendekati suhu ruang' }),
      teks('Garis merah kopi, garis hijau jus dingin. Kopi mendingin, jus menghangat, dan keduanya berhenti di **suhu ruang**. Keadaan ini disebut **kesetimbangan termal**.'),
      cek('Dari grafik, suhu ruangnya kira-kira…', ['29 °C', '45 °C', '6 °C'], 'Kedua garis mendekati 29 °C.', 'Ke angka berapa kedua garis itu menuju?')),
    langkah('Mencampur air',
      alat('CampurAir', 'Atur massanya, tebak suhunya, lalu campurkan.', { misi: { teks: 'Buat campuran yang suhunya tepat 35 °C.', hasil: 'Air dinginnya 3 kali air panasnya, misalnya 100 g dan 300 g.', T: 35 } }),
      cek('Air 70 °C dan air 30 °C dicampur sama banyak. Suhu akhirnya…', ['50 °C', '100 °C', '40 °C'], 'Massanya sama, jadi tepat di tengah.', 'Suhu campuran selalu di antara keduanya.')),
    langkah('Ringkasan',
      catat('**Suhu** = ukuran panas dinginnya benda. **Kalor** = energi yang berpindah karena beda suhu.', 'Kalor berpindah dari suhu **tinggi** ke **rendah**.', '"Dingin" tidak berpindah.', 'Berhenti kalau suhunya sama: **kesetimbangan termal**.', 'Jaket dan selimut **menghambat** kalor, bukan menghasilkannya.'))
  ],
  latihan: [
    pg('p3a', 1, 'Satuan kalor dalam SI adalah…', ['Joule', 'Kelvin', 'Celsius', 'Kilogram'], 'Kalor adalah energi, jadi satuannya joule (J).'),
    pasang('p3b', 1, 'Pasangkan peristiwa dengan benda yang melepas kalor.', [['Sendok dingin di kuah soto', 'kuah soto'], ['Es di dalam sirup', 'sirup'], ['Kaki di pasir pantai siang hari', 'pasir'], ['Tangan memegang salju', 'tangan']], 'Yang melepas kalor selalu yang lebih panas.'),
    bs('p3c', 1, 'Dua benda yang suhunya sama tidak saling memindahkan kalor.', true, 'Kalor hanya berpindah kalau ada beda suhu.'),
    pg('p3d', 1, '"Tolong tutup pintu, nanti dinginnya keluar." Yang lebih tepat…', ['Kalor dari luar akan masuk ke ruangan', 'Dinginnya memang keluar', 'AC akan rusak', 'Udaranya habis'], 'Udara luar lebih panas, jadi kalornya masuk.'),
    pg('p3e', 2, 'Telur rebus 95 °C dimasukkan ke air 25 °C. Suhu akhir yang mungkin…', ['31 °C', '25 °C', '95 °C', '120 °C'], 'Suhu akhir selalu di antara keduanya. Airnya banyak, jadi lebih dekat ke 25 °C.'),
    isi('p3f', 1, 'Air 64 °C dan air 28 °C dicampur sama banyak. Berapa suhu akhirnya?', 46, '°C', ['J', 'K'], 'suhu akhir = (64 + 28) / 2 = 46 °C\nMassanya sama, jadi tepat di tengah.'),
    semua('p3g', 2, 'Pilih semua pernyataan yang benar tentang jaket.', ['Menghambat kalor keluar dari badan', 'Berguna karena ada udara di sela kainnya'], ['Menghasilkan kalor', 'Mengirim panas ke badan', 'Menambah suhu badan sampai 40 °C'], 'Udara diam di sela kain sulit menghantarkan kalor.'),
    pg('p3h', 2, 'Teko A berisi 2 L air 60 °C dan teko B berisi 0,5 L air 60 °C. Didiamkan 20 menit, yang lebih dingin…', ['Teko B', 'Teko A', 'Sama dinginnya', 'Tidak ada yang berubah'], 'Airnya lebih sedikit, jadi suhunya lebih cepat turun.'),
    pg('p3i', 2, 'Kopi 80 °C didiamkan di kamar 27 °C sejak malam. Paginya suhu kopi…', ['27 °C', '0 °C', '53 °C', '80 °C'], 'Kalor berpindah sampai suhunya sama dengan kamar.'),
    urut('p3j', 2, 'Sendok 27 °C dimasukkan ke teh 75 °C. Susun kejadiannya.', ['Ada beda suhu antara teh dan sendok', 'Kalor berpindah dari teh ke sendok', 'Suhu teh turun dan suhu sendok naik', 'Suhunya sama, kalor berhenti berpindah'], 'Beda suhu yang memulainya, suhu yang sama yang menghentikannya.'),
    isi('p3k', 3, 'Air 300 g bersuhu 60 °C dicampur 100 g air bersuhu 20 °C. Berapa suhu akhirnya?', 50, '°C', ['J', 'K'], 'suhu akhir = (300 × 60 + 100 × 20) / (300 + 100)\nsuhu akhir = 20.000 / 400 = 50 °C'),
    baru('p3l', 1, r => { const d = r(12, 34), n = r(6, 26) * 2; return isi('p3l', 1, `Air ${d + n} °C dan air ${d} °C dicampur sama banyak. Berapa suhu akhirnya?`, d + n / 2, '°C', ['J', 'K'], `suhu akhir = (${d + n} + ${d}) / 2 = ${d + n / 2} °C`); }),
    baru('p3m', 1, r => { const [a, x, b, y] = pilih(r, [['Penggorengan', 160, 'tempe', 28], ['Tangan', 34, 'gagang besi', 24], ['Kuah', 78, 'mi mentah', 27], ['Udara siang', 33, 'es lilin', -8], ['Besi tempa', 700, 'air', 27], ['Badan', 37, 'air kolam', 25]]); return pg('p3m', 1, `${a} ${x} °C bersentuhan dengan ${b} ${minus(y)} °C. Kalor berpindah…`, [`Dari ${a.toLowerCase()} ke ${b}`, `Dari ${b} ke ${a.toLowerCase()}`, 'Bolak-balik sama banyak', 'Tidak berpindah'], `${a} lebih panas, jadi kalornya pergi ke ${b}.`); }),
    baru('p3n', 3, r => { const a = pilih(r, [100, 200, 300, 400]), b = pilih(r, [100, 200, 300, 400].filter(x => x !== a)), d = pilih(r, [15, 25, 30]), n = (a + b) / 100 * r(2, 9), T = d + a * n / (a + b); return isi('p3n', 3, `Air ${a} g bersuhu ${d + n} °C dicampur ${b} g air bersuhu ${d} °C. Berapa suhu akhirnya?`, bulat(T), '°C', ['J', 'K'], `suhu akhir = (${a} × ${d + n} + ${b} × ${d}) / (${a} + ${b})\nsuhu akhir = ${angka(a * (d + n) + b * d)} / ${a + b} = ${angka(bulat(T))} °C`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 15, tujuan: ['Menemukan tiga hal yang menentukan banyaknya kalor', 'Menghitung kalor dengan Q = m × c × ΔT'],
  langkah: [
    langkah('Kenapa lama sekali?',
      bicara(['box', 'Seceret air ini kok belum mendidih? Punyamu sudah!', 'sedih'], ['bot', 'Airku secangkir, Box. Airmu dua liter.']),
      cek('Dengan api yang sama, makin banyak airnya…', ['Makin lama panasnya, karena perlu lebih banyak kalor', 'Makin cepat panasnya', 'Sama saja'], 'Lama memanaskan menunjukkan banyaknya kalor.', 'Mana yang lebih dulu mendidih, secangkir atau dua liter?')),
    langkah('Tiga penentu kalor',
      alat('KomporKalor', 'Ubah zatnya, massanya, dan kenaikan suhunya.', { misi: { teks: 'Buat air memerlukan tepat 84 kJ.', hasil: 'Misalnya 400 g naik 50 °C, atau 1.000 g naik 20 °C. Keduanya 84.000 J.', z: 0, Q: 84000 } }),
      ingat('Kalor bergantung pada **massa**, **jenis zat**, dan **kenaikan suhu**.')),
    langkah('Kalor jenis',
      teks('**Kalor jenis (c)** adalah kalor yang diperlukan untuk menaikkan suhu **1 kg** zat sebesar **1 °C**. Makin besar kalor jenisnya, makin sulit zat itu berubah suhunya.'),
      tabel([['Zat', 'c (J/kg°C)'], ['Air', '4.200'], ['Minyak goreng', '2.000'], ['Aluminium', '900'], ['Besi', '450'], ['Tembaga', '380']]),
      cek('1 kg air, 1 kg besi, dan 1 kg tembaga diberi kalor yang sama. Yang suhunya paling tinggi…', ['Tembaga', 'Besi', 'Air'], 'Kalor jenis paling kecil, jadi suhunya paling mudah naik.', 'Cari kalor jenis yang paling kecil.')),
    langkah('Rumus kalor',
      rumus('Q = m × c × ΔT', ['Q', 'kalor', 'J'], ['m', 'massa', 'kg'], ['c', 'kalor jenis', 'J/kg°C'], ['ΔT', 'kenaikan suhu', '°C']),
      contoh('Air mandi bayi', 'Air 3 kg dipanaskan dari 26 °C sampai 36 °C. Berapa kalornya?', [['ΔT = suhu akhir − suhu awal', 'ΔT = 36 °C − 26 °C = 10 °C'], ['Q = m × c × ΔT', 'Q = 3 kg × 4.200 J/kg°C × 10 °C = 126.000 J']], '126.000 J atau 126 kJ'),
      awas('Massa harus dalam **kg**. Kalau soalnya memakai gram, bagi dulu dengan 1.000.')),
    langkah('Coba hitung',
      cekAngka('Wajan besi 0,8 kg suhunya naik 100 °C. Berapa kalornya? (c besi 450 J/kg°C)', 36000, 'J', '0,8 × 450 × 100 = 36.000 J.', 'Kalikan massa, kalor jenis, dan kenaikan suhunya.', 'Q = m × c × ΔT\nQ = 0,8 kg × 450 J/kg°C × 100 °C = 36.000 J'),
      contoh('Massa dalam gram', 'Minyak 350 g dipanaskan dari 30 °C sampai 170 °C. Berapa kalornya?', [['m (kg) = m (g) / 1.000', 'm = 350 / 1.000 = 0,35 kg'], ['ΔT = suhu akhir − suhu awal', 'ΔT = 170 °C − 30 °C = 140 °C'], ['Q = m × c × ΔT', 'Q = 0,35 kg × 2.000 J/kg°C × 140 °C = 98.000 J']], '98.000 J')),
    langkah('Mencari yang lain',
      rumus('c = Q / (m × ΔT)'),
      contoh('Logam tak dikenal', 'Logam 0,2 kg menerima 3.800 J, suhunya naik 50 °C. Logam apa itu?', [['c = Q / (m × ΔT)', 'c = 3.800 / (0,2 × 50) = 380 J/kg°C', 'Cocok dengan tembaga di tabel.']], 'Tembaga'),
      cek('Air dipakai sebagai pendingin mesin karena…', ['Kalor jenisnya besar, jadi bisa menyerap banyak kalor', 'Kalor jenisnya kecil', 'Air tidak pernah panas'], '1 kg air menyerap 4.200 J hanya untuk naik 1 °C.', 'Lihat angka air di tabel kalor jenis.')),
    langkah('Ringkasan',
      lab('Panaskan air dan minyak dengan api yang sama, lalu susun sendiri Q = m × c × ΔT.'),
      catat('**Q = m × c × ΔT**', 'm dalam kg, c dalam J/kg°C, ΔT dalam °C, Q dalam J.', '**ΔT = suhu akhir − suhu awal**', 'Kalor jenis air besar, 4.200 J/kg°C, jadi suhunya sulit berubah.', '1 kJ = 1.000 J.'))
  ],
  latihan: [
    isi('p4a', 1, 'Air 2 kg dipanaskan dari 25 °C sampai 40 °C. Berapa kalornya?', 126000, 'J', ['kg', '°C'], 'ΔT = 40 °C − 25 °C = 15 °C\nQ = m × c × ΔT\nQ = 2 kg × 4.200 J/kg°C × 15 °C = 126.000 J'),
    isi('p4b', 1, 'Aluminium 0,5 kg suhunya naik 60 °C (c = 900 J/kg°C). Berapa kalornya?', 27000, 'J', ['kg', '°C'], 'Q = m × c × ΔT\nQ = 0,5 kg × 900 J/kg°C × 60 °C = 27.000 J'),
    pg('p4c', 1, 'Yang **tidak** memengaruhi banyaknya kalor untuk menaikkan suhu adalah…', ['Warna benda', 'Massa benda', 'Jenis zat', 'Kenaikan suhu'], 'Q = m × c × ΔT. Tidak ada warna di dalamnya.'),
    bs('p4d', 1, 'Massa dua kali lebih besar memerlukan kalor dua kali lebih besar untuk kenaikan suhu yang sama.', true, 'Q sebanding dengan m.'),
    isi('p4e', 2, 'Air 150 g dipanaskan dari 28 °C sampai 88 °C. Berapa kalornya?', 37800, 'J', ['kg', '°C'], 'm = 150 / 1.000 = 0,15 kg\nΔT = 88 °C − 28 °C = 60 °C\nQ = 0,15 kg × 4.200 J/kg°C × 60 °C = 37.800 J'),
    isi('p4f', 2, 'Zat 0,4 kg menerima 7.200 J, suhunya naik 20 °C. Berapa kalor jenisnya?', 900, 'J/kg°C', ['J', '°C'], 'c = Q / (m × ΔT)\nc = 7.200 / (0,4 × 20) = 900 J/kg°C'),
    pg('p4g', 2, 'Kalor untuk 1 kg air naik 6 °C dibanding 2 kg air naik 3 °C…', ['Sama', 'Dua kali lebih besar', 'Separuhnya', 'Enam kali lebih besar'], '1 kg: Q = 1 × 4.200 × 6 = 25.200 J\n2 kg: Q = 2 × 4.200 × 3 = 25.200 J'),
    urut('p4h', 1, 'Massanya sama dan diberi kalor sama. Urutkan dari yang suhunya paling cepat naik.', ['Tembaga (380)', 'Besi (450)', 'Aluminium (900)', 'Minyak goreng (2.000)', 'Air (4.200)'], 'Makin kecil kalor jenisnya, makin cepat suhunya naik.'),
    pg('p4i', 2, 'Siang hari pasir pantai lebih panas daripada air lautnya karena…', ['Kalor jenis pasir lebih kecil', 'Pasir lebih dekat ke Matahari', 'Air laut memantulkan semua cahaya', 'Pasir lebih berat'], 'Dengan kalor yang sama, suhu pasir naik lebih banyak.'),
    isi('p4j', 2, 'Besi 3 kg melepas 54.000 J (c = 450 J/kg°C). Berapa penurunan suhunya?', 40, '°C', ['J', 'kg'], 'ΔT = Q / (m × c)\nΔT = 54.000 / (3 × 450) = 40 °C'),
    isi('p4k', 3, 'Panci aluminium 0,5 kg berisi 1 kg air, keduanya naik 20 °C. Berapa kalor seluruhnya? (c aluminium 900, air 4.200 J/kg°C)', 93000, 'J', ['kg', '°C'], 'kalor panci = 0,5 × 900 × 20 = 9.000 J\nkalor air = 1 × 4.200 × 20 = 84.000 J\nkalor seluruhnya = 9.000 + 84.000 = 93.000 J'),
    baru('p4l', 1, r => { const m = pilih(r, [.2, .3, .4, .6, .8, 1.5, 4, 5]), d = r(2, 9) * 5, h = Math.round(m * 4200 * d); return isi('p4l', 1, `Air ${angka(m)} kg suhunya naik ${d} °C. Berapa kalornya? (c = 4.200 J/kg°C)`, h, 'J', ['kg', '°C'], `Q = m × c × ΔT\nQ = ${angka(m)} kg × 4.200 J/kg°C × ${d} °C = ${angka(h)} J`); }),
    baru('p4m', 2, r => { const [z, c] = pilih(r, [['Besi', 450], ['Aluminium', 900], ['Tembaga', 380], ['Minyak', 2000]]), g = pilih(r, [150, 200, 300, 600]), a = r(24, 32), d = r(3, 12) * 10, h = Math.round(g / 1000 * c * d); return isi('p4m', 2, `${z} ${g} g dipanaskan dari ${a} °C sampai ${a + d} °C (c = ${angka(c)} J/kg°C). Berapa kalornya?`, h, 'J', ['kg', '°C'], `m = ${g} / 1.000 = ${angka(g / 1000)} kg\nΔT = ${a + d} °C − ${a} °C = ${d} °C\nQ = ${angka(g / 1000)} kg × ${angka(c)} J/kg°C × ${d} °C = ${angka(h)} J`); }),
    baru('p4n', 2, r => { const c = pilih(r, [380, 450, 900, 2000]), m = pilih(r, [.2, .5, 2]), d = r(2, 8) * 10, Q = Math.round(m * c * d); return isi('p4n', 2, `Sebuah zat ${angka(m)} kg menerima ${angka(Q)} J dan suhunya naik ${d} °C. Berapa kalor jenisnya?`, c, 'J/kg°C', ['J', '°C'], `c = Q / (m × ΔT)\nc = ${angka(Q)} / (${angka(m)} × ${d}) = ${angka(c)} J/kg°C`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 12, tujuan: ['Membedakan konduksi, konveksi, dan radiasi', 'Memilih bahan konduktor dan isolator'],
  langkah: [
    langkah('Tiga cara merasa hangat',
      bicara(['box', 'Aku pegang gagang wajannya, aduh! Aku duduk dekat api unggun, hangat!', 'sedih'], ['bot', 'Kalornya sama-sama sampai kepadamu, tetapi jalannya berbeda.']),
      cek('Panas Matahari sampai ke Bumi melewati ruang hampa. Jadi kalornya…', ['Tidak selalu perlu zat perantara', 'Dibawa angin', 'Merambat lewat udara'], 'Di antara Bumi dan Matahari hampir tidak ada apa-apa.', 'Ada udara tidak di luar angkasa?')),
    langkah('Lihat jalannya',
      alat('CaraPindah', 'Buka ketiga caranya dan perhatikan apa yang bergerak.', { misi: { teks: 'Lihat konduksi, konveksi, dan radiasi.', hasil: 'Lewat zat yang diam, lewat zat yang mengalir, dan tanpa zat perantara.' } })),
    langkah('Bedanya',
      tabel([['Cara', 'Zatnya ikut pindah?', 'Contoh'], ['Konduksi', 'tidak', 'gagang wajan logam'], ['Konveksi', 'ya, mengalir', 'air mendidih, angin'], ['Radiasi', 'tidak perlu zat', 'Matahari, api unggun']]),
      ingat('Bayangkan mengoper buku di kelas. **Konduksi**: buku dioper dari tangan ke tangan. **Konveksi**: satu anak berjalan membawa buku. **Radiasi**: bukunya dilempar.')),
    langkah('Golongkan',
      alat('Pilah', 'Lewat jalan mana kalornya?', {
        kotak: ['Konduksi', 'Konveksi', 'Radiasi'],
        isi: [['Pipi terasa hangat di dekat oven yang terbuka', 2, 'Kalor dipancarkan oven langsung ke pipi.'], ['Setrika menghaluskan seragam', 0, 'Setrika menempel pada kain.'], ['Asap naik dari cerobong', 1, 'Gas panas mengalir ke atas.'], ['Mentega di atas roti panas meleleh', 0, 'Roti dan mentega bersentuhan.'], ['Udara dingin AC turun ke lantai', 1, 'Udara dingin lebih rapat, jadi mengalir turun.'], ['Anak ayam dihangatkan lampu', 2, 'Lampu memancarkan kalor.']],
        misi: { teks: 'Golongkan keenam kejadian.', hasil: 'Menempel: konduksi. Mengalir: konveksi. Dipancarkan: radiasi.' } })),
    langkah('Konduktor dan isolator',
      banding(['Konduktor', 'karang', '**Cepat** menghantarkan kalor', 'Tembaga, aluminium, besi', 'Untuk panci dan setrika'], ['Isolator', 'petrol', '**Sulit** menghantarkan kalor', 'Kayu, plastik, kain, udara', 'Untuk gagang dan jaket']),
      cek('Gagang panci dibuat dari plastik tahan panas supaya…', ['Kalor dari panci sulit sampai ke tangan', 'Pancinya lebih cepat panas', 'Pancinya lebih berat'], 'Plastik termasuk isolator.', 'Apa yang terjadi kalau gagangnya dari besi?')),
    langkah('Angin laut dan angin darat',
      teks('Siang hari daratan lebih cepat panas. Udara di atas darat **naik**, lalu udara dari laut mengalir menggantikannya: **angin laut**. Malam hari kebalikannya: **angin darat**.'),
      cek('Nelayan tradisional berangkat melaut pada malam hari memanfaatkan…', ['Angin darat, dari darat ke laut', 'Angin laut, dari laut ke darat', 'Radiasi Bulan'], 'Malam hari laut lebih hangat, jadi anginnya bertiup ke laut.', 'Mereka mau ke arah laut. Angin mana yang mendorong ke sana?')),
    langkah('Hitam dan putih',
      teks('Permukaan **gelap** dan kusam menyerap radiasi lebih banyak. Permukaan **cerah** dan mengkilap memantulkannya.'),
      cek('Baju yang lebih sejuk untuk upacara di lapangan yang terik…', ['Putih', 'Hitam', 'Biru tua'], 'Warna putih memantulkan sebagian besar cahaya.', 'Mana yang memantulkan lebih banyak cahaya?')),
    langkah('Ringkasan',
      catat('**Konduksi**: lewat zat, zatnya tidak ikut pindah.', '**Konveksi**: terbawa aliran zat cair atau gas.', '**Radiasi**: dipancarkan, tidak perlu zat perantara.', '**Konduktor** cepat menghantarkan kalor, **isolator** lambat.', 'Gelap menyerap radiasi, cerah dan mengkilap memantulkannya.'))
  ],
  latihan: [
    pasang('p5a', 1, 'Pasangkan peristiwa dengan caranya.', [['Tangan memegang gelas kopi panas', 'konduksi'], ['Balon udara naik', 'konveksi'], ['Menjemur kerupuk', 'radiasi']], 'Bersentuhan, mengalir, atau dipancarkan.'),
    pg('p5b', 1, 'Perpindahan kalor yang tidak memerlukan zat perantara adalah…', ['Radiasi', 'Konduksi', 'Konveksi', 'Ketiganya'], 'Kalor Matahari sampai ke Bumi melewati ruang hampa.'),
    semua('p5c', 1, 'Pilih semua yang termasuk isolator.', ['Gabus', 'Wol', 'Kayu'], ['Tembaga', 'Aluminium'], 'Logam adalah konduktor yang baik.'),
    bs('p5d', 1, 'Konveksi terjadi pada batang besi yang dipanaskan ujungnya.', false, 'Besi padat, partikelnya tidak mengalir. Itu konduksi.'),
    pg('p5e', 1, 'Lubang udara di atas jendela rumah berguna karena udara panas…', ['Naik dan keluar', 'Turun ke lantai', 'Diam di tengah', 'Menjadi padat'], 'Udara panas lebih renggang, jadi naik.'),
    pg('p5f', 2, 'Alas setrika dibuat dari logam mengkilap karena logam…', ['Cepat menghantarkan kalor ke kain', 'Sulit menghantarkan kalor', 'Tidak bisa panas', 'Selalu dingin'], 'Diperlukan konduktor supaya kainnya cepat panas.'),
    urut('p5g', 2, 'Susun kejadian saat air dipanaskan di panci.', ['Dasar panci menjadi panas', 'Air di bawah menjadi panas', 'Air panas naik', 'Air dingin turun menggantikannya'], 'Dasar panci ke air: konduksi. Selanjutnya konveksi.'),
    pg('p5h', 2, 'Mobil hitam dan mobil putih diparkir di bawah terik. Setelah satu jam…', ['Mobil hitam lebih panas', 'Mobil putih lebih panas', 'Sama panasnya', 'Keduanya tetap dingin'], 'Warna gelap menyerap radiasi lebih banyak.'),
    pg('p5i', 2, 'Siang hari di pantai, angin bertiup dari…', ['Laut ke darat', 'Darat ke laut', 'Atas ke bawah', 'Tidak bertiup'], 'Darat lebih panas, udaranya naik, dan digantikan udara dari laut.'),
    bs('p5j', 2, 'AC dipasang di bagian atas dinding supaya udara dinginnya turun ke seluruh ruangan.', true, 'Udara dingin lebih rapat, jadi turun. Udara panas naik, lalu didinginkan lagi.'),
    pg('p5k', 3, 'Astronaut memperbaiki satelit di ruang hampa. Kalor dari badannya hanya bisa keluar lewat…', ['Radiasi', 'Konveksi', 'Konduksi ke udara', 'Penguapan air laut'], 'Tidak ada udara, jadi tidak ada konduksi atau konveksi ke sekelilingnya.'),
    baru('p5l', 1, r => { const [t, k, s] = pilih(r, [['Ujung sendok logam di kuah menjadi panas', 'Konduksi', 'Kalor merambat lewat logamnya.'], ['Wajah hangat saat menghadap api unggun', 'Radiasi', 'Kalor dipancarkan langsung.'], ['Uap naik di dapur', 'Konveksi', 'Gas panas mengalir ke atas.'], ['Kaki panas menginjak aspal', 'Konduksi', 'Kaki dan aspal bersentuhan.'], ['Air kolam menghangat karena sinar Matahari', 'Radiasi', 'Kalor datang lewat pancaran.'], ['Pengering rambut meniup udara panas', 'Konveksi', 'Kalor dibawa aliran udara.'], ['Cokelat meleleh di telapak tangan', 'Konduksi', 'Cokelat dan tangan bersentuhan.']]); return pg('p5l', 1, `${t}. Cara perpindahan kalornya…`, [k, ...['Konduksi', 'Konveksi', 'Radiasi'].filter(x => x !== k)], `${s} Jadi termasuk ${k.toLowerCase()}.`); }),
    baru('p5m', 1, r => { const K = ['Tembaga', 'Besi', 'Aluminium', 'Perak'], I = ['Kayu', 'Plastik', 'Karet', 'Kain', 'Gabus'], k = r(0, 1), a = pilih(r, k ? K : I), Z = k ? I : K, i = r(0, 1); return pg('p5m', 1, `Bahan yang termasuk ${k ? 'konduktor' : 'isolator'} adalah…`, [a, Z[i], Z[i + 1], Z[i + 2]], `${a} ${k ? 'cepat' : 'sulit'} menghantarkan kalor.`); }),
    baru('p5n', 2, r => { const [t, b, a] = pilih(r, [['Gagang sutil', 'Kayu', 'supaya tangan tidak kepanasan'], ['Dasar panci', 'Aluminium', 'supaya makanan cepat matang'], ['Kotak penyimpan ikan', 'Gabus', 'supaya kalor dari luar sulit masuk'], ['Kawat solder bagian ujungnya', 'Tembaga', 'supaya kalor cepat sampai ke timah'], ['Alas gelas panas di meja', 'Kain tebal', 'supaya meja tidak kepanasan']]), K = ['Aluminium', 'Tembaga'].includes(b); return pg('p5n', 2, `${t} paling baik dibuat dari…`, [b, ...(K ? ['Kayu', 'Gabus', 'Kain tebal'] : ['Aluminium', 'Tembaga', 'Besi'])], `${b} adalah ${K ? 'konduktor' : 'isolator'}, ${a}.`); })
  ]
};

// ═══ Pertemuan 6 ═══
const P6 = {
  menit: 14, tujuan: ['Menjelaskan mengapa benda memuai', 'Menghitung pertambahan panjang'],
  langkah: [
    langkah('Kabel yang kendur',
      bicara(['box', 'Kabel listrik di jalan kok kendur semua? Tukangnya malas!', 'biasa'], ['bot', 'Sengaja, Box. Malam yang dingin kabelnya memendek.']),
      cek('Kalau kabelnya dipasang kencang pada siang hari, malamnya…', ['Bisa putus karena memendek', 'Makin kendur', 'Tidak terjadi apa-apa'], 'Saat dingin, logam menyusut.', 'Apa yang terjadi pada logam saat suhunya turun?')),
    langkah('Mengapa memuai?',
      teks('Saat dipanaskan, partikel **bergerak lebih cepat** dan saling menjauh sedikit. Akibatnya bendanya membesar. Ini disebut **pemuaian**. Partikelnya sendiri **tidak** membesar.'),
      cek('Batang besi yang memuai, massanya…', ['Tetap', 'Bertambah', 'Berkurang'], 'Jumlah partikelnya tetap, jaraknya yang bertambah.', 'Apakah ada besi yang ditambahkan?')),
    langkah('Tiap logam berbeda',
      tabel([['Logam', 'Panjang awal (mm)', 'Bertambah (mm)'], ['Besi', '1.000', '0,96'], ['Tembaga', '1.000', '1,36'], ['Aluminium', '1.000', '1,84']]),
      teks('Ketiganya dipanaskan sampai suhunya naik **80 °C**. Aluminium memuai paling banyak. Angka khas tiap zat disebut **koefisien muai panjang (α)**.'),
      tabel([['Zat', 'α (tiap °C)'], ['Kaca', '0,000009'], ['Besi dan baja', '0,000012'], ['Tembaga', '0,000017'], ['Kuningan', '0,000019'], ['Aluminium', '0,000023']]),
      ingat('0,000012 sering ditulis **12 × 10⁻⁶**. Artinya sama: batang 1 m bertambah 0,012 mm tiap naik 1 °C.')),
    langkah('Rumusnya',
      rumus('ΔL = L₀ × α × ΔT', ['ΔL', 'pertambahan panjang', 'mm'], ['L₀', 'panjang awal', 'mm'], ['α', 'koefisien muai panjang', 'tiap °C'], ['ΔT', 'kenaikan suhu', '°C']),
      contoh('Rangka jendela', 'Batang aluminium 1.500 mm, suhunya naik 40 °C. Berapa pertambahannya?', [['ΔL = L₀ × α × ΔT', 'ΔL = 1.500 mm × 0,000023 × 40 = 1,38 mm', 'L₀ dalam mm, jadi hasilnya juga mm.']], '1,38 mm'),
      cekAngka('Batang baja 3.000 mm, suhunya naik 50 °C (α = 0,000012). Berapa pertambahannya?', 1.8, 'mm', '3.000 × 0,000012 × 50 = 1,8 mm.', 'Kalikan 3.000 dengan 50 dulu, lalu dengan 0,000012.', 'ΔL = L₀ × α × ΔT\nΔL = 3.000 mm × 0,000012 × 50 = 1,8 mm')),
    langkah('Panjang akhir',
      rumus('L = L₀ + ΔL'),
      contoh('Kawat tembaga', 'Kawat tembaga 2.000 mm pada 20 °C dipanaskan sampai 120 °C. Berapa panjangnya sekarang?', [['ΔT = suhu akhir − suhu awal', 'ΔT = 120 °C − 20 °C = 100 °C'], ['ΔL = L₀ × α × ΔT', 'ΔL = 2.000 mm × 0,000017 × 100 = 3,4 mm'], ['L = L₀ + ΔL', 'L = 2.000 mm + 3,4 mm = 2.003,4 mm']], '2.003,4 mm')),
    langkah('Celah pada rel',
      alat('CelahRel', 'Panaskan relnya. Kalau celahnya habis, relnya melengkung.', { misi: { teks: 'Panaskan sampai 60 °C. Cari celah terkecil yang masih aman.', hasil: '9 mm. Relnya bertambah 8,4 mm, jadi 8 mm belum cukup.', c: 9 } })),
    langkah('Ringkasan',
      catat('**Memuai** karena partikelnya bergerak lebih cepat dan saling menjauh.', '**ΔL = L₀ × α × ΔT**', '**L = L₀ + ΔL**', 'α berbeda untuk tiap zat. Aluminium lebih besar daripada baja.', 'Rel dan kabel diberi ruang untuk memuai dan menyusut.'))
  ],
  latihan: [
    isi('p6a', 1, 'Batang kuningan 1.000 mm, suhunya naik 25 °C (α = 0,000019). Berapa pertambahannya?', .475, 'mm', ['cm', 'm'], 'ΔL = L₀ × α × ΔT\nΔL = 1.000 mm × 0,000019 × 25 = 0,475 mm'),
    pg('p6b', 1, 'Benda memuai karena…', ['Jarak antarpartikelnya bertambah', 'Partikelnya membesar', 'Partikelnya bertambah banyak', 'Massanya bertambah'], 'Partikel bergerak lebih cepat dan saling menjauh.'),
    bs('p6c', 1, 'Semua logam bertambah panjang sama banyak kalau dipanaskan bersama.', false, 'Tiap logam punya koefisien muai yang berbeda.'),
    pg('p6d', 1, 'Tiga batang sama panjang dipanaskan bersama. Yang bertambah paling sedikit…', ['Kaca (0,000009)', 'Tembaga (0,000017)', 'Aluminium (0,000023)', 'Baja (0,000012)'], 'Koefisien muainya paling kecil.'),
    isi('p6e', 2, 'Tiang baja 6.000 mm pada 24 °C dijemur sampai 49 °C (α = 0,000012). Berapa pertambahannya?', 1.8, 'mm', ['cm', 'm'], 'ΔT = 49 °C − 24 °C = 25 °C\nΔL = 6.000 mm × 0,000012 × 25 = 1,8 mm'),
    isi('p6f', 2, 'Batang aluminium 4.000 mm bertambah 2,3 mm. Berapa panjangnya sekarang?', 4002.3, 'mm', ['cm', 'm'], 'L = L₀ + ΔL\nL = 4.000 mm + 2,3 mm = 4.002,3 mm'),
    pg('p6g', 2, 'Batang 1 m bertambah 0,5 mm. Batang sejenis sepanjang 3 m dengan kenaikan suhu yang sama bertambah…', ['1,5 mm', '0,5 mm', '3,5 mm', '0,17 mm'], 'ΔL sebanding dengan panjang awal.\nΔL = 3 × 0,5 = 1,5 mm'),
    urut('p6h', 1, 'Urutkan dari yang paling banyak memuai.', ['Aluminium', 'Kuningan', 'Tembaga', 'Baja', 'Kaca'], '0,000023, lalu 0,000019, 0,000017, 0,000012, dan 0,000009 tiap °C.'),
    pg('p6i', 2, 'Kabel di tiang listrik dipasang agak kendur supaya…', ['Tidak putus saat menyusut di malam yang dingin', 'Burung nyaman bertengger', 'Listriknya lebih kuat', 'Lebih hemat kabel'], 'Saat suhu turun, kabel memendek dan menegang.'),
    isi('p6j', 3, 'Batang logam 2.000 mm bertambah 1,9 mm saat suhunya naik 50 °C. Berapa α-nya dalam 10⁻⁶ tiap °C?', 19, '× 10⁻⁶', [], 'α = ΔL / (L₀ × ΔT)\nα = 1,9 / (2.000 × 50) = 0,000019\nItu sama dengan 19 × 10⁻⁶ tiap °C, yaitu kuningan.'),
    pg('p6k', 3, 'Bola logam pas melewati sebuah cincin. Bolanya dipanaskan, cincinnya tidak. Sekarang bolanya…', ['Tersangkut, tidak bisa lewat', 'Lewat lebih mudah', 'Menjadi lebih ringan', 'Mengecil'], 'Bolanya memuai ke segala arah. Kalau cincinnya juga dipanaskan, bolanya bisa lewat lagi.'),
    baru('p6l', 1, r => { const [z, a] = pilih(r, [['baja', 12], ['tembaga', 17], ['kuningan', 19], ['aluminium', 23]]), L = r(1, 5) * 1000, d = r(2, 9) * 10, h = bulat(L * a * d / 1e6, 3), A = `0,0000${String(a).padStart(2, '0')}`; return isi('p6l', 1, `Batang ${z} ${angka(L)} mm, suhunya naik ${d} °C (α = ${A}). Berapa pertambahannya?`, h, 'mm', ['cm', 'm'], `ΔL = L₀ × α × ΔT\nΔL = ${angka(L)} mm × ${A} × ${d} = ${angka(h, 3)} mm`); }),
    baru('p6m', 2, r => { const L = r(2, 8) * 1000, a = r(20, 30), d = r(2, 8) * 5, h = bulat(L * 12 * d / 1e6, 2); return isi('p6m', 2, `Pagar baja ${angka(L)} mm pada ${a} °C menjadi ${a + d} °C (α = 0,000012). Berapa pertambahannya?`, h, 'mm', ['cm', 'm'], `ΔT = ${a + d} °C − ${a} °C = ${d} °C\nΔL = ${angka(L)} mm × 0,000012 × ${d} = ${angka(h, 2)} mm`); }),
    baru('p6n', 2, r => { const L = r(1, 6) * 1000, d = r(3, 38) / 10; return isi('p6n', 2, `Batang ${angka(L)} mm bertambah ${angka(d, 1)} mm saat dipanaskan. Berapa panjang akhirnya?`, bulat(L + d), 'mm', ['cm', 'm'], `L = L₀ + ΔL\nL = ${angka(L)} mm + ${angka(d, 1)} mm = ${angka(bulat(L + d), 1)} mm`); })
  ]
};

// ═══ Pertemuan 7 ═══
const P7 = {
  menit: 13, tujuan: ['Menghitung pemuaian luas dan volume', 'Menjelaskan pemanfaatan pemuaian di sekitar kita'],
  langkah: [
    langkah('Tutup stoples yang bandel',
      bicara(['box', 'Tutup selainya macet! Sudah kuputar sekuat tenaga!', 'sedih'], ['bot', 'Siram tutupnya dengan air hangat. Tunggu sebentar.']),
      cek('Mengapa cara itu berhasil?', ['Tutup logamnya memuai lebih banyak daripada kacanya', 'Air membuat tutupnya licin saja', 'Selainya menyusut'], 'Lubang tutupnya ikut membesar, jadi longgar.', 'Bandingkan koefisien muai logam dan kaca.')),
    langkah('Ke segala arah',
      teks('Benda tidak hanya bertambah panjang, tetapi juga **luas** dan **volumenya**.'),
      tabel([['Pemuaian', 'Rumus', 'Koefisien'], ['Panjang', 'ΔL = L₀ × α × ΔT', 'α'], ['Luas', 'ΔA = A₀ × β × ΔT', 'β = 2 × α'], ['Volume', 'ΔV = V₀ × γ × ΔT', 'γ = 3 × α']]),
      cek('α baja 0,000012 tiap °C. Koefisien muai luasnya…', ['0,000024', '0,000036', '0,000012'], 'β = 2 × α.', 'Luas punya dua arah: panjang dan lebar.')),
    langkah('Menghitung luas dan volume',
      contoh('Pelat atap', 'Pelat aluminium 5.000 cm², suhunya naik 30 °C. Berapa pertambahan luasnya?', [['β = 2 × α', 'β = 2 × 0,000023 = 0,000046'], ['ΔA = A₀ × β × ΔT', 'ΔA = 5.000 cm² × 0,000046 × 30 = 6,9 cm²']], '6,9 cm²'),
      cekAngka('Bola baja 1.000 cm³, suhunya naik 50 °C (γ = 0,000036). Berapa pertambahan volumenya?', 1.8, 'cm³', '1.000 × 0,000036 × 50 = 1,8 cm³.', 'Kalikan volume awal, γ, dan kenaikan suhunya.', 'ΔV = V₀ × γ × ΔT\nΔV = 1.000 cm³ × 0,000036 × 50 = 1,8 cm³')),
    langkah('Zat cair dan gas',
      teks('Zat cair memuai **lebih banyak** daripada zat padat, dan gas **paling banyak**. Karena itu termometer memakai cairan, dan balon udara memakai udara panas.'),
      awas('Botol minum yang penuh jangan ditinggal di mobil yang panas. Airnya memuai lebih banyak daripada botolnya. Jangan juga menjemur **kaleng semprot**, karena gasnya bisa membuatnya **meledak**.'),
      cek('Ban sepeda yang dipompa keras lalu dijemur bisa meletus karena…', ['Udara di dalamnya memuai', 'Karetnya menyusut', 'Pompanya rusak'], 'Gas memuai paling banyak.', 'Apa isi ban, dan apa yang terjadi saat dipanaskan?')),
    langkah('Bimetal, saklar otomatis',
      alat('Bimetal', 'Panaskan keping kuningan dan baja. Perhatikan arah lengkungnya.', { misi: { teks: 'Panaskan sampai listriknya putus.', hasil: 'Kuningan memuai lebih banyak, jadi keping melengkung ke arah baja.' } }),
      cek('Saat keping itu didinginkan jauh di bawah suhu ruang, ia melengkung ke arah…', ['Kuningan', 'Baja', 'Tidak melengkung'], 'Kuningan juga menyusut lebih banyak, jadi arahnya terbalik.', 'Yang memuai lebih banyak akan menyusut lebih banyak juga.')),
    langkah('Mengatasi dan memanfaatkan',
      banding(['Diatasi', 'karang', 'Celah pada jembatan dan rel', 'Kabel dipasang kendur', 'Kaca jendela diberi ruang di bingkainya'], ['Dimanfaatkan', 'petrol', 'Bimetal di setrika dan penanak nasi', 'Termometer', 'Ban baja dipasang pada roda saat panas']),
      cek('Jembatan panjang punya celah bergerigi di jalannya. Gunanya…', ['Memberi ruang saat jembatan memuai', 'Mengalirkan air hujan saja', 'Mengurangi kecepatan mobil'], 'Tanpa celah, jembatannya bisa retak pada hari yang terik.', 'Apa yang terjadi pada jembatan saat siang hari?')),
    langkah('Ringkasan',
      catat('**ΔA = A₀ × β × ΔT**, dengan β = 2 × α.', '**ΔV = V₀ × γ × ΔT**, dengan γ = 3 × α.', 'Gas memuai paling banyak, lalu zat cair, lalu zat padat.', '**Bimetal** melengkung ke arah logam yang koefisien muainya **kecil** saat dipanaskan.', 'Pemuaian bisa diatasi (celah) atau dimanfaatkan (saklar otomatis).'))
  ],
  latihan: [
    isi('p7a', 1, 'α kaca 0,000009 tiap °C. Berapa β-nya dalam 10⁻⁶ tiap °C?', 18, '× 10⁻⁶', [], 'β = 2 × α\nβ = 2 × 9 = 18, jadi 18 × 10⁻⁶ tiap °C.'),
    isi('p7b', 1, 'Pelat baja 2.500 cm², suhunya naik 40 °C (β = 0,000024). Berapa pertambahan luasnya?', 2.4, 'cm²', ['cm', 'cm³'], 'ΔA = A₀ × β × ΔT\nΔA = 2.500 cm² × 0,000024 × 40 = 2,4 cm²'),
    pasang('p7c', 1, 'Pasangkan alat dengan pemanfaatannya.', [['Setrika otomatis', 'bimetal memutus listrik'], ['Termometer', 'cairan naik di pipa'], ['Balon udara', 'udara panas lebih renggang']], 'Ketiganya memanfaatkan pemuaian.'),
    bs('p7d', 1, 'Dengan volume dan kenaikan suhu yang sama, udara memuai lebih banyak daripada air.', true, 'Gas memuai paling banyak di antara ketiga wujud.'),
    pg('p7e', 2, 'Keping bimetal dari aluminium (atas) dan besi (bawah) dipanaskan. Keping itu melengkung…', ['Ke bawah, ke arah besi', 'Ke atas, ke arah aluminium', 'Tetap lurus', 'Bertambah tebal saja'], 'Aluminium memuai lebih banyak, jadi sisi atasnya lebih panjang dan mendorong ke bawah.'),
    isi('p7f', 2, 'Minyak 2.000 mL suhunya naik 25 °C (γ = 0,0009 tiap °C). Berapa pertambahan volumenya?', 45, 'mL', ['cm²', 'g'], 'ΔV = V₀ × γ × ΔT\nΔV = 2.000 mL × 0,0009 × 25 = 45 mL'),
    pg('p7g', 2, 'Tukang memasang ban baja pada roda kayu gerobak dengan memanaskannya dulu supaya…', ['Bannya membesar, lalu mencengkeram saat dingin', 'Kayunya menyusut', 'Bajanya menjadi lunak seperti karet', 'Warnanya berubah'], 'Sesudah dingin, ban menyusut dan mengikat kuat.'),
    semua('p7h', 2, 'Pilih semua yang dibuat untuk mengatasi pemuaian.', ['Celah antara ubin teras', 'Sambungan jembatan yang bergerigi', 'Lengkungan pada pipa uap panjang'], ['Bimetal pada penanak nasi', 'Raksa pada termometer'], 'Dua yang terakhir memanfaatkan pemuaian.'),
    pg('p7i', 2, 'Gelas kaca tebal bisa retak saat dituangi air mendidih karena…', ['Bagian dalam memuai lebih dulu daripada bagian luar', 'Kacanya meleleh', 'Airnya terlalu berat', 'Kaca tidak bisa memuai'], 'Kaca sulit menghantarkan kalor, jadi pemuaiannya tidak merata.'),
    isi('p7j', 3, 'Tangki baja 50 L (α = 0,000012) terisi penuh bensin (γ = 0,00095 tiap °C). Suhunya naik 20 °C. Berapa mL bensin yang tumpah?', 914, 'mL', ['cm²', 'g'], 'V₀ = 50 × 1.000 = 50.000 mL\nγ baja = 3 × 0,000012 = 0,000036\nbensin memuai = 50.000 × 0,00095 × 20 = 950 mL\ntangki memuai = 50.000 × 0,000036 × 20 = 36 mL\ntumpah = 950 − 36 = 914 mL'),
    pg('p7k', 3, 'Pelat logam berlubang di tengahnya dipanaskan merata. Ukuran lubangnya…', ['Membesar', 'Mengecil', 'Tetap', 'Tertutup'], 'Lubangnya memuai seperti terbuat dari logam yang sama. Itu sebabnya tutup stoples menjadi longgar.'),
    baru('p7l', 1, r => { const a = pilih(r, [9, 12, 17, 19, 23]), k = r(2, 3), [n, l] = k === 2 ? ['luas (β)', 'β'] : ['volume (γ)', 'γ']; return isi('p7l', 1, `Koefisien muai panjang sebuah zat ${a} × 10⁻⁶ tiap °C. Berapa koefisien muai ${n}, dalam 10⁻⁶ tiap °C?`, a * k, '× 10⁻⁶', [], `${l} = ${k} × α\n${l} = ${k} × ${a} = ${a * k}, jadi ${a * k} × 10⁻⁶ tiap °C.`); }),
    baru('p7m', 2, r => { const A = r(1, 8) * 1000, d = r(2, 7) * 10, [z, b, B] = pilih(r, [['baja', 24, '0,000024'], ['aluminium', 46, '0,000046'], ['tembaga', 34, '0,000034']]), h = bulat(A * b * d / 1e6, 2); return isi('p7m', 2, `Pelat ${z} ${angka(A)} cm², suhunya naik ${d} °C (β = ${B}). Berapa pertambahan luasnya?`, h, 'cm²', ['cm', 'cm³'], `ΔA = A₀ × β × ΔT\nΔA = ${angka(A)} cm² × ${B} × ${d} = ${angka(h, 2)} cm²`); }),
    baru('p7n', 2, r => { const L = [['aluminium', 23], ['kuningan', 19], ['tembaga', 17], ['baja', 12]], i = r(0, 2), j = r(i + 1, 3), p = r(0, 1), [x, y] = [L[i][0], L[j][0]]; return pg('p7n', 2, `Keping bimetal dari ${x} dan ${y} ${p ? 'dipanaskan' : 'didinginkan jauh di bawah suhu ruang'}. Keping itu melengkung ke arah…`, p ? [y, x, 'tidak melengkung'] : [x, y, 'tidak melengkung'], `Koefisien muai ${x} lebih besar daripada ${y}. ${p ? `Saat panas ${x} lebih panjang, jadi melengkung ke arah ${y}.` : `Saat dingin ${x} lebih pendek, jadi melengkung ke arah ${x}.`}`); })
  ]
};

// ═══ Pertemuan 8 ═══
const P8 = {
  menit: 13, tujuan: ['Menjelaskan pemanfaatan kalor pada alat sehari-hari', 'Menghitung efisiensi pemanasan'],
  langkah: [
    langkah('Kopi ayah masih panas',
      bicara(['box', 'Kopi di termos masih panas sampai sore. Ada kompor kecil di dalamnya?', 'senang'], ['bot', 'Tidak ada, Box. Termos hanya menutup semua jalan keluarnya.']),
      cek('Berapa jalan yang harus ditutup supaya kalor tidak keluar?', ['Tiga: konduksi, konveksi, radiasi', 'Satu: konduksi', 'Tidak perlu ditutup'], 'Kalor bisa pergi lewat ketiganya.', 'Ada berapa cara perpindahan kalor?')),
    langkah('Bongkar termosnya',
      alat('Termos', 'Pasang lapisannya satu per satu. Panahnya kalor yang masih lolos.', { misi: { teks: 'Tutup ketiga jalan keluarnya.', hasil: 'Hampa udara, lapisan perak, dan tutup gabus.' } }),
      cek('Termos juga membuat es krim tetap dingin. Mengapa?', ['Kalor dari luar sulit masuk', 'Termos menghasilkan dingin', 'Es krim tidak bisa mencair'], 'Lapisannya bekerja dua arah.', 'Kali ini kalornya mau ke mana?')),
    langkah('Alat dan jalannya kalor',
      tabel([['Alat', 'Dari energi', 'Jalan kalornya'], ['Setrika', 'listrik', 'konduksi ke kain'], ['Oven', 'listrik atau gas', 'radiasi dan konveksi'], ['Penanak nasi', 'listrik', 'konduksi, lalu konveksi'], ['Pemanas air surya', 'cahaya Matahari', 'radiasi, lalu konveksi']]),
      cekLain({ type: 'urut', pertanyaan: 'Susun aliran energi pada pemanas air surya.', urutan: ['Matahari memancarkan energi', 'Pelat hitam menyerapnya', 'Pipa memanaskan air', 'Air panas naik ke tangki'], ya: 'Radiasi, lalu konduksi lewat pipa, lalu konveksi di dalam air.', tidak: 'Mulai dari sumbernya, berakhir di tempat penyimpanan.' })),
    langkah('Energi listrik menjadi kalor',
      rumus('E = P × t', ['E', 'energi listrik', 'J'], ['P', 'daya', 'W'], ['t', 'waktu', 's']),
      contoh('Ceret listrik', 'Ceret 600 W menyala 4 menit. Berapa energi listriknya?', [['t (s) = t (menit) × 60', 't = 4 × 60 = 240 s'], ['E = P × t', 'E = 600 W × 240 s = 144.000 J']], '144.000 J'),
      cekAngka('Setrika 350 W menyala 10 menit. Berapa energinya?', 210000, 'J', '350 × 600 = 210.000 J.', 'Ubah dulu 10 menit ke sekon.', 't = 10 × 60 = 600 s\nE = 350 W × 600 s = 210.000 J')),
    langkah('Efisiensi',
      teks('Tidak semua energi sampai ke air. Sebagian memanaskan ceret dan udara. **Efisiensi** menunjukkan berapa persen yang berguna.'),
      rumus('efisiensi = energi berguna / energi masuk × 100%'),
      contoh('Berapa yang berguna?', 'Ceret tadi menerima 144.000 J dan menaikkan suhu 0,5 kg air sebesar 48 °C. Berapa efisiensinya?', [['Q = m × c × ΔT', 'Q = 0,5 kg × 4.200 J/kg°C × 48 °C = 100.800 J'], ['efisiensi = energi berguna / energi masuk × 100%', 'efisiensi = 100.800 / 144.000 × 100% = 70%']], '70%'),
      cek('30% energi sisanya…', ['Pergi ke ceret dan udara di sekitarnya', 'Musnah', 'Tersimpan di stopkontak'], 'Energi tidak musnah, hanya berpindah ke tempat yang tidak kita perlukan.', 'Apa lagi yang ikut panas selain airnya?')),
    langkah('Menghemat kalor',
      banding(['Boros', 'karang', 'Merebus tanpa tutup', 'Api lebih lebar dari panci', 'Merebus seceret untuk secangkir'], ['Hemat', 'petrol', 'Panci ditutup', 'Api seukuran dasar panci', 'Air secukupnya']),
      cek('Mengapa menutup panci menghemat gas?', ['Uap panasnya tidak lolos, jadi airnya lebih cepat mendidih', 'Tutupnya menghasilkan kalor', 'Airnya menjadi lebih sedikit'], 'Konveksi dan penguapan ke udara berkurang.', 'Ke mana perginya uap panas kalau pancinya terbuka?')),
    langkah('Ringkasan',
      catat('Termos: **hampa** menahan konduksi dan konveksi, **perak** memantulkan radiasi, **tutup** menahan uap.', '**E = P × t**, waktunya dalam sekon.', '**efisiensi = energi berguna / energi masuk × 100%**', 'Energi yang "hilang" berpindah ke alat dan udara.', 'Menutup panci dan memakai air secukupnya menghemat energi.'))
  ],
  latihan: [
    isi('p8a', 1, 'Penanak nasi 400 W menyala 15 menit. Berapa energi listriknya?', 360000, 'J', ['W', 's'], 't = 15 × 60 = 900 s\nE = P × t\nE = 400 W × 900 s = 360.000 J'),
    isi('p8b', 1, 'Energi masuk 250.000 J, yang berguna 180.000 J. Berapa efisiensinya?', 72, '%', ['J'], 'efisiensi = energi berguna / energi masuk × 100%\nefisiensi = 180.000 / 250.000 × 100% = 72%'),
    pasang('p8c', 1, 'Pasangkan bagian termos dengan yang dihambatnya.', [['Ruang hampa', 'konduksi dan konveksi lewat dinding'], ['Lapisan mengkilap', 'radiasi'], ['Tutup gabus', 'uap panas yang naik']], 'Tiap bagian menutup satu jalan keluar kalor.'),
    pg('p8d', 1, 'Pelat pemanas air surya dicat hitam supaya…', ['Menyerap lebih banyak radiasi', 'Memantulkan cahaya', 'Tidak cepat rusak', 'Airnya bersih'], 'Permukaan gelap menyerap radiasi lebih baik.'),
    bs('p8e', 1, 'Efisiensi 60% berarti 40% energinya musnah.', false, 'Tidak musnah, hanya berpindah ke alat dan udara.'),
    isi('p8f', 2, 'Ceret 1.200 W menyala 3 menit untuk memanaskan air. Kalor yang diterima air 172.800 J. Berapa efisiensinya?', 80, '%', ['J'], 't = 3 × 60 = 180 s\nE = 1.200 W × 180 s = 216.000 J\nefisiensi = 172.800 / 216.000 × 100% = 80%'),
    pg('p8g', 2, 'Kompor A 45%, kompor B 65%. Untuk merebus air yang sama, kompor B…', ['Memakai energi lebih sedikit', 'Memakai energi lebih banyak', 'Menghasilkan air lebih panas dari 100 °C', 'Tidak membuang kalor sama sekali'], 'Lebih banyak bagian energinya yang sampai ke air.'),
    semua('p8h', 2, 'Pilih semua kebiasaan yang menghemat energi saat memasak.', ['Menutup panci', 'Merebus air secukupnya', 'Mengecilkan api sesudah mendidih'], ['Membuka tutup berulang-ulang', 'Memakai api selebar mungkin'], 'Sesudah mendidih, api besar tidak membuat air lebih panas.'),
    isi('p8i', 2, 'Pemanas 500 W dipakai memanaskan 1 kg air dari 25 °C ke 55 °C. Kalau tidak ada kalor terbuang, berapa sekon waktunya?', 252, 's', ['menit', 'J'], 'Q = 1 kg × 4.200 J/kg°C × 30 °C = 126.000 J\nt = Q / P\nt = 126.000 / 500 = 252 s'),
    urut('p8j', 2, 'Susun aliran energi pada setrika listrik.', ['Listrik dari stopkontak', 'Kawat pemanas menjadi panas', 'Alas logam menjadi panas', 'Kain menjadi hangat dan licin'], 'Energi listrik diubah menjadi kalor, lalu merambat dengan konduksi.'),
    pg('p8k', 3, 'Rumah di Banda Aceh ingin lebih sejuk tanpa AC. Rancangan terbaik…', ['Atap berwarna cerah, plafon tinggi, dan lubang udara di atas', 'Atap hitam dan jendela kecil', 'Atap seng tanpa plafon', 'Dinding kaca menghadap barat'], 'Warna cerah memantulkan radiasi, plafon menahan konduksi, lubang udara mengalirkan udara panas keluar.'),
    baru('p8l', 1, r => { const P = pilih(r, [250, 300, 450, 800, 900]), m = r(2, 12), h = P * m * 60; return isi('p8l', 1, `Alat listrik ${P} W menyala ${m} menit. Berapa energi listriknya?`, h, 'J', ['W', 's'], `t = ${m} × 60 = ${m * 60} s\nE = P × t\nE = ${P} W × ${m * 60} s = ${angka(h)} J`); }),
    baru('p8m', 1, r => { const p = r(8, 18) * 5, E = r(2, 9) * 100000, q = E * p / 100; return isi('p8m', 1, `Energi masuk ${angka(E)} J, yang berguna ${angka(q)} J. Berapa efisiensinya?`, p, '%', ['J'], `efisiensi = energi berguna / energi masuk × 100%\nefisiensi = ${angka(q)} / ${angka(E)} × 100% = ${p}%`); }),
    baru('p8n', 3, r => { const m = pilih(r, [.5, 1, 2]), d = pilih(r, [20, 30, 40, 60]), p = pilih(r, [50, 60, 70, 75, 80]), Q = m * 4200 * d, E = Q / p * 100; return isi('p8n', 3, `Kompor memberi ${angka(E)} J dan suhu ${angka(m)} kg air naik ${d} °C (c = 4.200 J/kg°C). Berapa efisiensinya?`, p, '%', ['J'], `Q = ${angka(m)} kg × 4.200 J/kg°C × ${d} °C = ${angka(Q)} J\nefisiensi = ${angka(Q)} / ${angka(E)} × 100% = ${p}%`); })
  ]
};

const soalCek = (p, kunci, t, ...x) => ({ ...pg(kunci, t, ...x), p });
const cekAwal = [
  soalCek(1, 'a1', 1, 'Alat untuk mengukur suhu adalah…', ['Termometer', 'Timbangan', 'Stopwatch', 'Gelas ukur'], 'Tangan tidak bisa diandalkan karena hanya merasakan perbedaan.'),
  soalCek(1, 'a2', 1, 'Pada skala Fahrenheit, air mendidih pada…', ['212 °F', '180 °F', '373 °F', '100 °F'], 'Celsius 100, Fahrenheit 212, Kelvin 373.'),
  soalCek(2, 'a3', 1, 'Suhu 34 °C sama dengan…', ['307 K', '239 K', '27 K', '340 K'], 'K = 34 + 273 = 307 K'),
  soalCek(2, 'a4', 1, 'Suhu 35 °C sama dengan…', ['95 °F', '63 °F', '51,4 °F', '308 °F'], '°F = 9/5 × 35 + 32 = 63 + 32 = 95 °F'),
  soalCek(3, 'a5', 1, 'Kalor berpindah dari benda yang…', ['Suhunya tinggi ke yang suhunya rendah', 'Besar ke yang kecil', 'Berat ke yang ringan', 'Dingin ke yang panas'], 'Arahnya ditentukan suhu, bukan ukuran.'),
  soalCek(3, 'a6', 2, 'Air 72 °C dan air 26 °C dicampur sama banyak. Suhu akhirnya…', ['49 °C', '98 °C', '46 °C', '72 °C'], 'suhu akhir = (72 + 26) / 2 = 49 °C'),
  soalCek(4, 'a7', 1, 'Air 1 kg suhunya naik 15 °C (c = 4.200 J/kg°C). Kalornya…', ['63.000 J', '4.215 J', '280 J', '6.300 J'], 'Q = 1 kg × 4.200 J/kg°C × 15 °C = 63.000 J'),
  soalCek(4, 'a8', 2, 'Dengan massa dan kalor yang sama, suhu yang paling mudah naik adalah zat dengan…', ['Kalor jenis kecil', 'Kalor jenis besar', 'Warna gelap', 'Volume besar'], 'Kalor jenis kecil berarti hanya perlu sedikit kalor tiap 1 °C.'),
  soalCek(5, 'a9', 1, 'Sendok logam menjadi panas saat dicelupkan ke kuah karena…', ['Konduksi', 'Konveksi', 'Radiasi', 'Penguapan'], 'Kalor merambat lewat logam.'),
  soalCek(5, 'a10', 1, 'Bahan yang paling cocok untuk gagang wajan…', ['Kayu', 'Tembaga', 'Aluminium', 'Besi'], 'Kayu termasuk isolator.'),
  soalCek(6, 'a11', 1, 'Batang baja 5.000 mm suhunya naik 20 °C (α = 0,000012). Pertambahannya…', ['1,2 mm', '12 mm', '0,12 mm', '2,4 mm'], 'ΔL = 5.000 mm × 0,000012 × 20 = 1,2 mm'),
  soalCek(6, 'a12', 1, 'Celah pada sambungan rel dibuat supaya…', ['Rel punya ruang untuk memuai', 'Rel lebih murah', 'Kereta berbunyi', 'Air hujan mengalir'], 'Tanpa celah, rel bisa melengkung saat panas.'),
  soalCek(7, 'a13', 2, 'Bimetal dari kuningan dan baja dipanaskan. Kepingnya melengkung ke arah…', ['Baja', 'Kuningan', 'Tidak melengkung', 'Ke dua arah'], 'Kuningan memuai lebih banyak, jadi mendorong ke arah baja.'),
  soalCek(7, 'a14', 1, 'Wujud zat yang memuai paling banyak adalah…', ['Gas', 'Cair', 'Padat', 'Semuanya sama'], 'Gas, lalu cair, lalu padat.'),
  soalCek(8, 'a15', 1, 'Energi masuk 80.000 J, yang berguna 52.000 J. Efisiensinya…', ['65%', '35%', '28%', '154%'], 'efisiensi = 52.000 / 80.000 × 100% = 65%'),
  soalCek(8, 'a16', 2, 'Lapisan mengkilap di dalam termos berguna untuk…', ['Memantulkan radiasi', 'Menghasilkan kalor', 'Mencegah karat', 'Mempercepat konduksi'], 'Radiasi dipantulkan kembali ke air.')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Tangan tidak bisa dipakai mengukur suhu karena…', ['Hanya merasakan perbedaan suhu', 'Terlalu kecil', 'Tidak punya angka saja', 'Selalu dingin'], 'Air yang sama bisa terasa hangat atau dingin.'),
  soalCek(1, 'b2', 1, 'Pada skala Kelvin, air membeku pada…', ['273 K', '0 K', '32 K', '373 K'], 'Celsius 0, Fahrenheit 32, Kelvin 273.'),
  soalCek(2, 'b3', 1, 'Suhu 58 °C sama dengan…', ['331 K', '215 K', '46,4 K', '580 K'], 'K = 58 + 273 = 331 K'),
  soalCek(2, 'b4', 1, 'Suhu 95 °C sama dengan…', ['203 °F', '171 °F', '84,8 °F', '368 °F'], '°F = 9/5 × 95 + 32 = 171 + 32 = 203 °F'),
  soalCek(3, 'b5', 1, 'Es dimasukkan ke teh hangat. Kalor berpindah dari…', ['Teh ke es', 'Es ke teh', 'Es ke gelas', 'Tidak berpindah'], 'Teh lebih panas, jadi teh yang melepas kalor.'),
  soalCek(3, 'b6', 2, 'Air 86 °C dan air 24 °C dicampur sama banyak. Suhu akhirnya…', ['55 °C', '110 °C', '62 °C', '24 °C'], 'suhu akhir = (86 + 24) / 2 = 55 °C'),
  soalCek(4, 'b7', 1, 'Air 1 kg suhunya naik 25 °C (c = 4.200 J/kg°C). Kalornya…', ['105.000 J', '4.225 J', '168 J', '10.500 J'], 'Q = 1 kg × 4.200 J/kg°C × 25 °C = 105.000 J'),
  soalCek(4, 'b8', 2, 'Air laut lebih lama panas daripada pasir karena air…', ['Kalor jenisnya lebih besar', 'Kalor jenisnya lebih kecil', 'Lebih ringan', 'Tidak menyerap kalor'], 'Perlu lebih banyak kalor untuk menaikkan suhunya.'),
  soalCek(5, 'b9', 1, 'Air di bagian atas panci ikut panas karena air bawah yang panas naik. Ini…', ['Konveksi', 'Konduksi', 'Radiasi', 'Pemuaian'], 'Kalor terbawa aliran air.'),
  soalCek(5, 'b10', 1, 'Bahan yang paling cocok untuk dasar panci…', ['Aluminium', 'Kayu', 'Plastik', 'Gabus'], 'Aluminium termasuk konduktor.'),
  soalCek(6, 'b11', 1, 'Batang baja 8.000 mm suhunya naik 25 °C (α = 0,000012). Pertambahannya…', ['2,4 mm', '24 mm', '0,24 mm', '1,2 mm'], 'ΔL = 8.000 mm × 0,000012 × 25 = 2,4 mm'),
  soalCek(6, 'b12', 1, 'Kabel listrik dipasang kendur supaya…', ['Tidak putus saat menyusut', 'Lebih panjang', 'Burung bisa bertengger', 'Listriknya lebih besar'], 'Pada malam yang dingin kabelnya memendek.'),
  soalCek(7, 'b13', 2, 'Bimetal dari aluminium dan baja dipanaskan. Kepingnya melengkung ke arah…', ['Baja', 'Aluminium', 'Tidak melengkung', 'Ke dua arah'], 'Aluminium memuai lebih banyak, jadi mendorong ke arah baja.'),
  soalCek(7, 'b14', 1, 'Tutup stoples logam yang macet disiram air hangat supaya…', ['Logamnya memuai dan longgar', 'Kacanya menyusut', 'Selainya mencair', 'Tutupnya bersih'], 'Logam memuai lebih banyak daripada kaca.'),
  soalCek(8, 'b15', 1, 'Energi masuk 60.000 J, yang berguna 33.000 J. Efisiensinya…', ['55%', '45%', '27%', '182%'], 'efisiensi = 33.000 / 60.000 × 100% = 55%'),
  soalCek(8, 'b16', 2, 'Ruang hampa di dinding termos menghambat…', ['Konduksi dan konveksi', 'Radiasi', 'Cahaya', 'Pemuaian'], 'Tanpa zat perantara, kalor tidak bisa merambat atau mengalir.')
];

// ═══ Kartu ingat (ditambahkan di belakang 10 kartu topik kalor) ═══
const kartu = [
  ['Tiga skala suhu', 'Membeku: 0 °C, 32 °F, 273 K. Mendidih: 100 °C, 212 °F, 373 K.'],
  ['K ke °C', '°C = K − 273. Contoh: 310 − 273 = 37 °C.'],
  ['°F ke °C', '°C = 5/9 × (°F − 32). Contoh: 5/9 × (77 − 32) = 25 °C.'],
  ['0 K', 'Suhu paling rendah yang mungkin, sekitar −273 °C.'],
  ['Arah kalor', 'Dari suhu tinggi ke suhu rendah, sampai suhunya sama.'],
  ['Kesetimbangan termal', 'Keadaan saat suhunya sudah sama dan kalor berhenti berpindah.'],
  ['Kalor jenis', 'Kalor untuk menaikkan suhu 1 kg zat sebesar 1 °C. Air 4.200 J/kg°C.'],
  ['Mencari kalor jenis', 'c = Q / (m × ΔT). Contoh: 3.800 / (0,2 × 50) = 380 J/kg°C.'],
  ['Mencampur air', 'Kalau massanya sama, suhunya tepat di tengah.'],
  ['Konduktor', 'Cepat menghantarkan kalor: tembaga, aluminium, besi.'],
  ['Isolator', 'Sulit menghantarkan kalor: kayu, plastik, kain, udara.'],
  ['Hitam dan putih', 'Gelap menyerap radiasi, cerah memantulkannya.'],
  ['Angin laut', 'Siang hari, dari laut ke darat. Angin darat malam hari, dari darat ke laut.'],
  ['Mengapa memuai?', 'Partikel bergerak lebih cepat dan saling menjauh. Partikelnya tidak membesar.'],
  ['Muai luas dan volume', 'Luas: β = 2 × α. Volume: γ = 3 × α.'],
  ['Bimetal', 'Saat panas, melengkung ke arah logam yang koefisien muainya kecil.'],
  ['Paling banyak memuai', 'Gas, lalu zat cair, lalu zat padat.'],
  ['Energi listrik', 'E = P × t. Contoh: 600 W × 240 s = 144.000 J.'],
  ['Efisiensi', 'Energi berguna dibagi energi masuk, dikali 100%.'],
  ['Tiga lapis termos', 'Hampa menahan konduksi dan konveksi, perak memantulkan radiasi, tutup menahan uap.']
];

// ═══ Tanya Bot ═══
const tanya = [
  { tanya: 'Suhu dan kalor bukannya sama?', alur: [
    { bot: 'Percikan kembang api bersuhu lebih dari 1.000 °C. Seember air 60 °C. Mana yang lebih melukai kalau kena tangan?', opsi: ['Seember air 60 °C', 'Satu percikan'], ya: 'Karena kalornya jauh lebih banyak.', tidak: 'Percikan itu sangat kecil, kalornya sedikit sekali.' }
  ], tutup: 'Suhu menunjukkan seberapa panas. Kalor menunjukkan berapa banyak energi yang berpindah, dan itu bergantung juga pada massanya. Dua-duanya tetap jangan dicoba.' },
  { tanya: 'Kenapa tidak ada "dingin" yang berpindah?', alur: [
    { bot: 'Es dimasukkan ke teh. Teh kehilangan kalor atau mendapat dingin?', opsi: ['Kehilangan kalor', 'Mendapat dingin'], ya: 'Itu yang bisa diukur.', tidak: 'Dingin bukan benda atau energi. Dingin berarti kalornya sedikit.' }
  ], tutup: 'Gelap adalah kurangnya cahaya, dingin adalah kurangnya kalor. Yang berpindah selalu kalor.' },
  { tanya: 'Kapan ditambah 32, kapan dikurangi 32?', alur: [
    { bot: 'Air membeku: 0 °C sama dengan…', opsi: ['32 °F', '0 °F'], ya: 'Jadi Fahrenheit sudah lebih dulu 32.', tidak: 'Nol Fahrenheit jauh lebih dingin daripada air membeku.' },
    { bot: 'Dari Celsius ke Fahrenheit, 32-nya…', opsi: ['Ditambah paling akhir', 'Dikurangi paling awal'], ya: 'Kali 9/5 dulu, lalu tambah 32.', tidak: 'Itu untuk arah sebaliknya, dari Fahrenheit ke Celsius.' }
  ], tutup: 'Ke Fahrenheit: kali 9/5, lalu tambah 32. Ke Celsius: kurangi 32, lalu kali 5/9. Periksa dengan 100 °C = 212 °F.' },
  { tanya: 'Kenapa lantai keramik terasa dingin?', alur: [
    { bot: 'Keramik dan karpet di kamar yang sama. Suhunya…', opsi: ['Sama', 'Keramik lebih dingin'], ya: 'Keduanya sudah sama dengan suhu kamar.', tidak: 'Coba ukur dengan termometer. Hasilnya sama.' },
    { bot: 'Yang lebih cepat mengambil kalor dari kakimu…', opsi: ['Keramik', 'Karpet'], ya: 'Karena itu terasa dingin.', tidak: 'Karpet penuh udara, isolator yang baik.' }
  ], tutup: 'Yang kamu rasakan adalah cepatnya kalor pergi dari kaki, bukan suhu lantainya.' },
  { tanya: 'Massa di soal gram, boleh langsung dipakai?', alur: [
    { bot: 'Kalor jenis air 4.200 J/kg°C. Satuan massanya…', opsi: ['kg', 'g'], ya: 'Jadi massanya harus kg.', tidak: 'Lihat huruf sesudah J pada satuannya.' },
    { bot: '250 g sama dengan…', opsi: ['0,25 kg', '2,5 kg'], ya: 'Dibagi 1.000.', tidak: '1.000 g baru 1 kg.' }
  ], tutup: 'Ubah dulu ke kg. Kalau lupa, jawabannya 1.000 kali terlalu besar.' },
  { tanya: 'Kenapa air lama panas dan lama dingin?', alur: [
    { bot: 'Untuk menaikkan suhu 1 kg air sebesar 1 °C perlu 4.200 J. Besi hanya 450 J. Air lebih…', opsi: ['Sulit berubah suhunya', 'Mudah berubah suhunya'], ya: 'Naik sulit, turun juga sulit.', tidak: 'Air memerlukan kalor yang jauh lebih banyak.' }
  ], tutup: 'Kalor jenisnya besar. Karena itu daerah pantai tidak terlalu panas di siang hari dan tidak terlalu dingin di malam hari.' },
  { tanya: 'Lubang ikut membesar atau mengecil saat dipanaskan?', alur: [
    { bot: 'Bayangkan lubang itu diisi kepingan logam yang pas. Kalau dipanaskan bersama, kepingannya…', opsi: ['Membesar', 'Mengecil'], ya: 'Dan tetap pas di lubangnya.', tidak: 'Logam memuai saat panas.' },
    { bot: 'Kalau kepingannya membesar dan tetap pas, berarti lubangnya…', opsi: ['Ikut membesar', 'Mengecil'], ya: 'Itu sebabnya tutup stoples menjadi longgar.', tidak: 'Kalau mengecil, kepingannya tidak akan muat.' }
  ], tutup: 'Lubang memuai seperti logam di sekelilingnya: membesar.' },
  { tanya: 'Kenapa kelvin tidak pakai derajat?', alur: [
    { bot: 'Skala Celsius dimulai dari titik yang dipilih manusia, yaitu air membeku. Kelvin dimulai dari…', opsi: ['Suhu paling rendah yang mungkin', 'Air mendidih'], ya: 'Jadi nolnya benar-benar nol.', tidak: 'Air mendidih pada 373 K.' }
  ], tutup: 'Kelvin adalah satuan, sama seperti kilogram dan meter. Jadi ditulis 300 K saja.' },
  { tanya: 'Kenapa udara dipakai sebagai isolator?', alur: [
    { bot: 'Partikel udara berjauhan. Menyampaikan getaran dari satu ke yang lain menjadi…', opsi: ['Sulit', 'Mudah'], ya: 'Jadi konduksinya kecil.', tidak: 'Bandingkan dengan logam yang partikelnya rapat.' },
    { bot: 'Supaya tidak terjadi konveksi, udaranya harus…', opsi: ['Terkurung dan diam', 'Bebas mengalir'], ya: 'Seperti di wol, gabus, dan bulu burung.', tidak: 'Kalau mengalir, kalornya ikut terbawa.' }
  ], tutup: 'Udara yang diam adalah isolator yang bagus. Jaket tebal hangat karena banyak udara yang terkurung di dalamnya.' },
  { tanya: 'Kenapa efisiensi tidak bisa 100%?', alur: [
    { bot: 'Merebus air, yang ikut panas selain airnya…', opsi: ['Panci dan udara', 'Tidak ada'], ya: 'Itu memakai energi juga.', tidak: 'Coba dekatkan tangan ke samping kompor. Hangat, kan?' }
  ], tutup: 'Selalu ada kalor yang pergi ke alat dan udara. Kita hanya bisa memperkecilnya, misalnya dengan menutup panci.' }
];

export default {
  id: 'ipa7-3', pertemuan: [P1, P2, P3, P4, P5, P6, P7, P8], cekAwal, cekAkhir, kartu, tanya,
  alat: { Pilah, TanganMenipu, TigaTermometer, CampurAir, KomporKalor, CaraPindah, CelahRel, Bimetal, Termos }
};
