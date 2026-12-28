// IPA VII, Bab 6: Ekologi dan Pelestarian Lingkungan. Isi permanen untuk siswa: materi delapan pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Angkanya sengaja berbeda dari tugas T1 sampai T4 dan dari ulangan. Alat uji/isi-bab.mjs memeriksa hitungan dan kemiripannya.
import { AliranEnergi, CacingLembap, JaringSawah, JelajahAir, KualitasAir, PetakTemuan, PohonMotor, RencanaSampah, TanggaOrganisasi, UntungRugi } from '../../alat/ekologi';
import { alat, angka, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, gambar, grafik, ingat, isi, lab, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const PANAH = '\u00a0→ ', rantai = (...L) => L.join(PANAH);

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 14, tujuan: ['Membedakan komponen biotik dan abiotik', 'Menentukan tingkat organisasi kehidupan'],
  langkah: [
    langkah('Petak kosong?',
      bicara(['bot', 'Box, tolong jaga petak satu meter persegi ini.'], ['box', 'Menjaga petak kosong? Isinya cuma tanah.', 'sedih']),
      cek('Kalau kamu berjongkok dan mengamati lima menit, petak itu…', ['Berisi banyak makhluk hidup kecil', 'Tetap kosong'], 'Semut, rumput, cacing, bahkan jamur. Ayo kita periksa satu per satu.', 'Coba ingat halaman sekolah. Apa saja yang merayap di sana?')),
    langkah('Isi satu meter persegi',
      alat('PetakTemuan', 'Tentukan golongan tiap benda yang dilingkari.', { misi: { teks: 'Golongkan kedelapan isi petak.', hasil: 'Selesai. 4 biotik dan 4 abiotik, semuanya dalam satu petak.' } }),
      banding(['Biotik', 'petrol', '**Makhluk hidup**', 'Tumbuhan, hewan, jamur, bakteri'], ['Abiotik', 'amber', '**Benda tak hidup** di sekitarnya', 'Air, tanah, batu, udara, cahaya, suhu'])),
    langkah('Yang sering tertukar',
      teks('Daun kering dan kotoran hewan berasal dari makhluk hidup, tetapi sudah mati. Namanya **bahan organik**. Pengurai mengubahnya menjadi zat hara di tanah.'),
      cek('Suhu udara 30 °C termasuk komponen…', ['Abiotik', 'Biotik', 'Bukan komponen ekosistem'], 'Suhu tidak bisa dipegang, tetapi memengaruhi siapa yang bisa hidup di sana.', 'Suhu bukan makhluk hidup. Apakah suhu berpengaruh pada makhluk hidup?')),
    langkah('Naik tangga organisasi',
      alat('TanggaOrganisasi', 'Geser naik. Perhatikan apa saja yang ikut masuk.', { misi: { teks: 'Berhenti di tingkat pertama yang mengikutsertakan tanah, air, dan cahaya.', hasil: 'Ekosistem: komunitas beserta lingkungan abiotiknya.', t: 3 } })),
    langkah('Populasi dan komunitas',
      banding(['Populasi', 'petrol', '**Satu jenis** makhluk hidup', 'Contoh: semua semut di petak'], ['Komunitas', 'amber', '**Semua jenis** makhluk hidup', 'Contoh: semut, rumput, dan cacing di petak']),
      cek('Semua ikan mas di kolam pak keuchik adalah…', ['Populasi', 'Komunitas', 'Ekosistem', 'Individu'], 'Satu jenis di satu tempat. Kalau ditambah lele dan teratai, barulah komunitas.', 'Ada berapa jenis makhluk hidup yang disebut?')),
    langkah('Kepadatan',
      teks('Untuk membandingkan dua petak yang luasnya berbeda, hitung **kepadatannya**: banyaknya individu tiap satuan luas.'),
      rumus('kepadatan = banyak individu / luas'),
      contoh('Semut di halaman', 'Di petak seluas 4 m² ada 68 semut. Berapa kepadatannya?', [['kepadatan = banyak individu / luas', 'kepadatan = 68 ekor / 4 m² = 17 ekor/m²']], 'Kepadatan semut 17 ekor/m²'),
      cekAngka('Di petak seluas 5 m² ada 45 rumpun rumput teki. Berapa kepadatannya?', 9, 'rumpun/m²', '45 / 5 = 9 rumpun tiap meter persegi.', 'Bagi banyak rumpunnya dengan luas petaknya.', 'kepadatan = banyak individu / luas\nkepadatan = 45 rumpun / 5 m² = 9 rumpun/m²')),
    langkah('Ringkasan',
      catat('**Biotik** = makhluk hidup. **Abiotik** = benda tak hidup: air, tanah, cahaya, suhu, udara.', 'Urutannya: **individu, populasi, komunitas, ekosistem, bioma, biosfer**.', 'Populasi satu jenis. Komunitas semua jenis. Ekosistem = komunitas + lingkungan abiotiknya.', '**kepadatan = banyak individu / luas**'))
  ],
  latihan: [
    pg('p1a', 1, 'Di taman ada kupu-kupu, bunga, kursi batu, dan genangan air. Yang termasuk komponen biotik adalah…', ['Kupu-kupu dan bunga', 'Bunga dan genangan air', 'Kursi batu dan genangan air', 'Kupu-kupu dan kursi batu'], 'Kupu-kupu dan bunga makhluk hidup. Batu dan air abiotik.'),
    pasang('p1b', 1, 'Pasangkan contoh dengan tingkat organisasinya.', [['Seekor kambing', 'individu'], ['Sekawanan kambing di padang', 'populasi'], ['Kambing, rumput, dan burung di padang', 'komunitas']], 'Satu makhluk hidup disebut individu, satu jenis disebut populasi, beberapa jenis disebut komunitas.'),
    bs('p1c', 1, 'Jamur dan bakteri di tanah termasuk komponen biotik.', true, 'Keduanya makhluk hidup, walaupun bakteri tidak tampak oleh mata.'),
    pg('p1d', 1, 'Terumbu karang beserta ikan, ganggang, air laut, dan cahayanya disebut…', ['Ekosistem', 'Komunitas', 'Populasi', 'Bioma'], 'Ada makhluk hidup dan ada lingkungan abiotiknya, jadi ekosistem.'),
    urut('p1e', 1, 'Urutkan dari yang paling luas.', ['Biosfer', 'Ekosistem', 'Komunitas', 'Populasi'], 'Biosfer mencakup semuanya. Populasi hanya satu jenis di satu tempat.'),
    semua('p1f', 2, 'Pilih semua komponen abiotik di pantai.', ['Pasir', 'Angin', 'Kadar garam air laut'], ['Rumput laut', 'Kepiting'], 'Pasir, angin, dan kadar garam bukan makhluk hidup, tetapi menentukan siapa yang bisa hidup di pantai.'),
    isi('p1g', 1, 'Di kolam seluas 12 m² ada 84 ekor ikan. Berapa kepadatannya?', 7, 'ekor/m²', ['ekor', 'm²'], 'kepadatan = banyak individu / luas\nkepadatan = 84 ekor / 12 m² = 7 ekor/m²'),
    pg('p1h', 2, 'Petak A seluas 2 m² berisi 26 belalang. Petak B seluas 5 m² berisi 40 belalang. Petak yang lebih padat adalah…', ['A, 13 ekor/m²', 'B, 8 ekor/m²', 'B, karena belalangnya lebih banyak', 'Sama padat'], 'kepadatan = banyak individu / luas\nPetak A: 26 ekor / 2 m² = 13 ekor/m²\nPetak B: 40 ekor / 5 m² = 8 ekor/m²'),
    pg('p1i', 2, 'Pohon mangga, pohon jambu, dan pohon rambutan di satu kebun membentuk…', ['Komunitas, karena jenisnya berbeda', 'Populasi, karena semuanya pohon', 'Individu, karena satu kebun', 'Bioma'], 'Populasi harus satu jenis. Tiga jenis pohon berarti tiga populasi, dan gabungannya komunitas.'),
    pg('p1j', 2, 'Akuarium berisi ikan, tanaman air, bakteri, air, dan lampu bisa disebut ekosistem karena…', ['Ada komponen biotik dan abiotik yang saling memengaruhi', 'Ukurannya kecil', 'Dibuat oleh manusia', 'Isinya hanya satu jenis ikan'], 'Besar atau kecil tidak menentukan. Yang penting ada makhluk hidup, lingkungannya, dan hubungan di antara keduanya.'),
    isi('p1k', 3, 'Rata-rata ada 14 cacing dalam petak 1 m². Kira-kira berapa cacing di kebun berukuran 6 m × 8 m?', 672, 'ekor', ['ekor/m²', 'm²'], 'luas = panjang × lebar\nluas = 6 m × 8 m = 48 m²\nbanyak cacing = kepadatan × luas\nbanyak cacing = 14 × 48 = 672 ekor'),
    baru('p1l', 1, r => { const l = pilih(r, [3, 4, 6, 8]), k = r(4, 15), [n, s] = pilih(r, [['bekicot', 'ekor'], ['belalang', 'ekor'], ['kumbang', 'ekor'], ['bibit bayam', 'batang']]); return isi('p1l', 1, `Di petak seluas ${l} m² ada ${l * k} ${s} ${n}. Berapa kepadatannya?`, k, `${s}/m²`, [s, 'm²'], `kepadatan = banyak individu / luas\nkepadatan = ${l * k} / ${l} = ${k} ${s}/m²`); }),
    baru('p1m', 2, r => { const [x, k, s] = pilih(r, [['Semua kelinci di sebuah pulau', 'Populasi', 'Satu jenis di satu tempat'], ['Seekor tupai di pohon kelapa', 'Individu', 'Hanya satu makhluk hidup'], ['Rusa, harimau, dan pohon meranti di hutan', 'Komunitas', 'Beberapa jenis makhluk hidup, tanpa menyebut lingkungannya'], ['Padi, belalang, air, dan lumpur di sawah', 'Ekosistem', 'Makhluk hidup beserta lingkungannya'], ['Seluruh bagian Bumi yang dihuni makhluk hidup', 'Biosfer', 'Mencakup semua ekosistem di Bumi']]), K = ['Individu', 'Populasi', 'Komunitas', 'Ekosistem', 'Biosfer'].filter(y => y !== k), b = r(0, 3); return pg('p1m', 2, `${x} termasuk tingkat…`, [k, ...K.filter((_, i) => i !== b)], `${s}: ${k.toLowerCase()}.`); }),
    baru('p1n', 3, r => { const k = r(3, 12), p = r(5, 12), l = r(4, 9); return isi('p1n', 3, `Kepadatan siput di sawah ${k} ekor/m². Kira-kira berapa siput di petak sawah berukuran ${p} m × ${l} m?`, k * p * l, 'ekor', ['ekor/m²', 'm²'], `luas = panjang × lebar\nluas = ${p} m × ${l} m = ${p * l} m²\nbanyak siput = kepadatan × luas\nbanyak siput = ${k} × ${p * l} = ${angka(k * p * l)} ekor`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 14, tujuan: ['Menjelaskan pengaruh faktor abiotik dari data', 'Membaca dan menggambar grafik dua besaran'],
  langkah: [
    langkah('Mencari umpan',
      bicara(['box', 'Aku menggali di tengah lapangan yang terik. Tidak ada cacing satu pun!', 'sedih'], ['bot', 'Coba pindah ke bawah pohon.']),
      cek('Apa yang paling berbeda antara lapangan terik dan bawah pohon?', ['Kelembapan dan suhu tanahnya', 'Nama pemilik tanahnya', 'Warna langitnya'], 'Bawah pohon lebih teduh, jadi tanahnya lebih lembap dan lebih sejuk.', 'Pegang tanah di kedua tempat. Apa bedanya?')),
    langkah('Lembap atau kering?',
      alat('CacingLembap', 'Ubah kelembapan tanahnya dan hitung cacingnya. Titiknya tercatat di grafik.', { misi: { teks: 'Cari kelembapan yang cacingnya paling banyak.', hasil: 'Di 70% ada 13 ekor. Di 80% malah berkurang, karena terlalu basah.', p: 70 } }),
      teks('Cacing bernapas lewat **kulit yang lembap**. Tanah kering membuat kulitnya mengering. Tanah yang tergenang membuatnya kekurangan udara. Angka di alat ini contoh model.')),
    langkah('Faktor abiotik',
      tabel([['Faktor', 'Pengaruhnya'], ['Cahaya', 'tumbuhan memerlukannya untuk membuat makanan'], ['Suhu', 'terlalu panas atau dingin menghambat kegiatan tubuh'], ['Air dan kelembapan', 'semua makhluk hidup memerlukan air'], ['pH tanah', 'tanah terlalu asam membuat akar sulit menyerap hara'], ['Kadar garam', 'menentukan ikan air tawar atau ikan laut']]),
      cek('Pohon bakau tahan air asin, pohon mangga tidak. Faktor abiotik yang membatasi mangga di pantai adalah…', ['Kadar garam', 'Cahaya', 'Jumlah serangga'], 'Garam di tanah membuat akar mangga sulit menyerap air. Serangga itu biotik.', 'Apa yang berbeda antara air pantai dan air kebun?')),
    langkah('Membaca pola',
      tabel([['Jarak dari sungai (m)', 0, 10, 20, 30], ['Kelembapan (%)', 85, 65, 45, 30], ['Jenis paku-pakuan', 14, 9, 5, 2]]),
      teks('Pola yang baik selalu ditulis beserta **dua angka** sebagai bukti: "Makin jauh dari sungai, makin sedikit jenis pakunya, dari 14 jenis di 0 m menjadi 2 jenis di 30 m."'),
      cek('Kesimpulan mana yang didukung tabel itu?', ['Makin lembap, makin banyak jenis pakunya', 'Makin lembap, makin sedikit jenis pakunya', 'Kelembapan tidak berhubungan dengan paku'], 'Kelembapan 85% ada 14 jenis, kelembapan 30% tinggal 2 jenis.', 'Bandingkan kolom pertama dan kolom terakhir.')),
    langkah('Bergerak bersama belum tentu sebab',
      teks('Di dekat sungai juga lebih teduh dan lebih sejuk. Jadi belum pasti kelembapan **sendirian** yang menentukan. Untuk memastikannya, ubah **satu faktor saja** dan samakan yang lain.'),
      cek('Untuk menguji pengaruh kelembapan pada paku, percobaan yang tepat adalah…', ['Dua pot di tempat yang sama, hanya airnya berbeda', 'Satu pot di hutan, satu pot di lapangan', 'Satu pot saja yang disiram banyak'], 'Cahaya, suhu, dan tanahnya sama. Kalau hasilnya berbeda, penyebabnya airnya.', 'Kalau tempatnya berbeda, apa saja yang ikut berubah?')),
    langkah('Menggambar grafiknya',
      grafik({ x: 'jarak dari sungai (m)', y: 'jenis paku', xMaks: 30, yMaks: 15, xTiap: 10, yTiap: 5, garis: [{ p: [[0, 14], [10, 9], [20, 5], [30, 2]], w: 'petrol', titik: true }], label: 'Jenis paku berkurang dari 14 menjadi 2 saat menjauh dari sungai' }),
      ingat('Yang **kamu ubah atau kamu pilih** di sumbu mendatar. Yang **kamu ukur** di sumbu tegak.'),
      cekAngka('Dari 0 m ke 20 m, jenis pakunya berkurang berapa?', 9, 'jenis', '14 − 5 = 9 jenis.', 'Baca grafiknya di 0 m dan di 20 m, lalu kurangkan.', 'selisih = 14 − 5 = 9 jenis')),
    langkah('Ringkasan',
      catat('**Faktor abiotik** menentukan siapa yang bisa hidup di suatu tempat dan seberapa banyak.', 'Cacing banyak di tanah lembap karena bernapas lewat kulit.', 'Kesimpulan dari data harus menyebut **dua angka** sebagai bukti.', 'Percobaan yang adil: ubah **satu** faktor, samakan yang lain.'))
  ],
  latihan: [
    pg('p2a', 1, 'Kaktus bisa hidup di gurun, sedangkan talas tidak. Faktor abiotik yang paling membatasi talas di gurun adalah…', ['Air', 'Cahaya', 'Angin', 'Banyaknya unta'], 'Talas memerlukan banyak air. Kaktus menyimpan air di batangnya.'),
    pasang('p2b', 1, 'Pasangkan kejadian dengan faktor abiotiknya.', [['Kedelai menguning di tanah bergambut asam', 'pH tanah'], ['Anggrek hutan layu saat dipindah ke lapangan terik', 'cahaya dan suhu'], ['Ikan sungai mati di air laut', 'kadar garam']], 'Tanah gambut asam. Lapangan terik lebih panas dan terang. Air laut berkadar garam tinggi.'),
    bs('p2c', 1, 'Belalang yang memakan daun termasuk faktor abiotik bagi tumbuhan.', false, 'Belalang makhluk hidup, jadi termasuk faktor biotik.'),
    pg('p2d', 2, 'Tabel menunjukkan banyaknya lumut di tiga tembok. Faktor yang paling sesuai menjelaskannya adalah…', ['Kelembapan, makin lembap makin banyak lumut', 'Warna cat, makin gelap makin banyak lumut', 'Tinggi tembok', 'Banyaknya orang lewat'], 'Kelembapan naik dari 35% ke 88%, luas lumutnya naik dari 4 cm² ke 95 cm². Faktor lain tidak ada datanya.', { tabel: [['Tembok', 'Kelembapan (%)', 'Lumut (cm²)'], ['Timur', '35', '4'], ['Barat', '62', '40'], ['Utara', '88', '95']], tabelPolos: true }),
    isi('p2e', 1, 'Banyak semut di empat petak: 22, 35, 18, dan 41 ekor. Berapa rata-ratanya?', 29, 'ekor', [], 'rata-rata = jumlah semua data / banyak data\nrata-rata = (22 + 35 + 18 + 41) / 4 = 116 / 4 = 29 ekor'),
    gambar('p2f', 2, 'Gambar grafik banyaknya siput terhadap kedalaman air sawah: 0 cm ada 0 ekor, 5 cm ada 6 ekor, 10 cm ada 12 ekor, 15 cm ada 9 ekor.', [[0, 0], [5, 6], [10, 12], [15, 9]], { x: 'Kedalaman air (cm)', y: 'Siput (ekor)', langkah: 3, maks: 15 }, 'Siput paling banyak di 10 cm. Sesudah itu berkurang, jadi ada kedalaman yang paling cocok.'),
    pg('p2g', 2, 'Nisa ingin menguji pengaruh cahaya pada bayam. Yang harus dibuat sama adalah…', ['Air, tanah, dan jenis bibitnya', 'Cahayanya', 'Tinggi akhirnya', 'Tidak ada yang perlu sama'], 'Yang diubah hanya cahaya. Faktor lain dibuat sama supaya perbandingannya adil.'),
    pg('p2h', 2, 'Data menunjukkan ikan paling banyak di suhu 26 °C, lebih sedikit di 20 °C dan di 34 °C. Kesimpulan yang tepat…', ['Ada suhu yang paling cocok bagi ikan itu', 'Makin panas, makin banyak ikan', 'Makin dingin, makin banyak ikan', 'Suhu tidak berpengaruh'], 'Jumlahnya naik lalu turun. Artinya ada titik yang paling cocok, sekitar 26 °C.'),
    semua('p2i', 2, 'Pilih semua faktor abiotik yang memengaruhi padi di sawah.', ['Ketinggian air', 'Sinar matahari', 'pH lumpur'], ['Tikus sawah', 'Gulma'], 'Tikus dan gulma makhluk hidup, jadi faktor biotik.'),
    isi('p2j', 3, 'Di tempat teduh ada 48 jamur, di tempat terbuka 12 jamur. Berapa persen lebih sedikit di tempat terbuka?', 75, '%', [], 'perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%\nperubahan (%) = (12 − 48) / 48 × 100% = −75%\nTanda minus artinya lebih sedikit, jadi 75% lebih sedikit.'),
    pg('p2k', 3, 'Petani menaburkan kapur pada tanah berpH 4,8, lalu hasil jagungnya naik. Kapur membantu karena…', ['Menaikkan pH sehingga tanah tidak terlalu asam', 'Menurunkan pH', 'Membunuh semua serangga', 'Menambah cahaya'], 'pH di bawah 7 berarti asam. Kapur bersifat basa, jadi pH tanahnya naik mendekati netral.'),
    baru('p2l', 1, r => { const a = [r(8, 20), r(8, 20), r(8, 20)], s = (3 - (a[0] + a[1] + a[2]) % 3) % 3; a[2] += s; const J = a[0] + a[1] + a[2], n = pilih(r, ['kumbang', 'laba-laba', 'bekicot', 'jangkrik']); return isi('p2l', 1, `Banyak ${n} di tiga petak: ${a[0]}, ${a[1]}, dan ${a[2]} ekor. Berapa rata-ratanya?`, J / 3, 'ekor', [], `rata-rata = jumlah semua data / banyak data\nrata-rata = (${a[0]} + ${a[1]} + ${a[2]}) / 3 = ${J} / 3 = ${J / 3} ekor`); }),
    baru('p2m', 2, r => { const k = r(2, 5), a = r(4, 12), n = pilih(r, ['kodok', 'capung', 'keong', 'lintah']); return isi('p2m', 2, `Di petak lembap ada ${a * k} ${n}, di petak kering ${a} ${n}. Yang di petak lembap berapa kali yang di petak kering?`, k, 'kali', ['ekor', '%'], `perbandingan = petak lembap / petak kering\nperbandingan = ${a * k} / ${a} = ${k} kali`); }),
    baru('p2n', 3, r => { const [a, p] = pilih(r, [[20, 65], [25, 48], [25, 64], [50, 34], [40, 55], [60, 45], [80, 65]]), b = a - a * p / 100, n = pilih(r, ['lumut', 'paku', 'jamur kayu']); return isi('p2n', 3, `Di tepi hutan ada ${a} jenis ${n}. Sesudah pohonnya ditebang tinggal ${b} jenis. Turun berapa persen?`, p, '%', [], `perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%\nperubahan (%) = (${b} − ${a}) / ${a} × 100% = −${p}%\nTanda minus artinya turun, jadi turun ${p}%.`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 15, tujuan: ['Menentukan jenis interaksi antarmakhluk hidup', 'Menyimpulkan kompetisi dari data populasi'],
  langkah: [
    langkah('Kawan, lawan, atau numpang?',
      bicara(['box', 'Lebah mencuri nektar bunga! Harus kita usir!', 'sedih'], ['bot', 'Tunggu. Lihat kaki lebahnya, penuh serbuk sari.']),
      cek('Lebah membawa serbuk sari dari bunga ke bunga. Bagi bunga, ini…', ['Menguntungkan, membantu penyerbukan', 'Merugikan, serbuknya habis', 'Tidak ada pengaruhnya'], 'Tanpa lebah, banyak bunga tidak menjadi buah.', 'Apa yang terjadi pada bunga sesudah diserbuki?')),
    langkah('Tanyakan dua kali',
      alat('UntungRugi', 'Tentukan akibatnya bagi masing-masing, lalu periksa.', { misi: { teks: 'Beri nama 3 pasangan.', hasil: 'Tiga interaksi dikenali. Kuncinya bertanya untuk kedua pihak.', n: 3 } })),
    langkah('Lima jenis interaksi',
      tabel([['Interaksi', 'Pihak 1', 'Pihak 2', 'Contoh'], ['Mutualisme', 'untung', 'untung', 'lebah dan bunga'], ['Komensalisme', 'untung', 'biasa saja', 'anggrek dan pohon'], ['Parasitisme', 'untung', 'rugi', 'kutu dan kucing'], ['Predasi', 'untung', 'dimakan', 'elang dan ular'], ['Kompetisi', 'rugi', 'rugi', 'rumput dan teki']]),
      cek('Burung membuat sarang di dahan pohon. Pohonnya tidak terganggu. Interaksi ini…', ['Komensalisme', 'Mutualisme', 'Parasitisme'], 'Burung mendapat tempat tinggal, pohonnya tidak untung dan tidak rugi.', 'Burungnya untung. Pohonnya bagaimana?')),
    langkah('Parasit atau pemangsa?',
      banding(['Parasit', 'petrol', 'Mengambil **sedikit demi sedikit**', 'Inangnya biasanya **tetap hidup**', 'Contoh: cacing perut, tali putri'], ['Pemangsa', 'karang', 'Menangkap dan **memakan**', 'Mangsanya **mati**', 'Contoh: harimau dan rusa']),
      cek('Lintah menempel di betis petani dan mengisap darahnya. Lintah adalah…', ['Parasit', 'Pemangsa', 'Pesaing'], 'Petaninya tetap hidup, tetapi dirugikan.', 'Apakah petaninya mati dimakan lintah?')),
    langkah('Kompetisi di grafik',
      teks('Dua jenis gulma tumbuh di petak yang sama. Banyaknya dicatat setiap dua minggu.'),
      grafik({ x: 'minggu ke-', y: 'batang', xMaks: 8, yMaks: 60, xTiap: 2, yTiap: 20, garis: [{ p: [[0, 24], [2, 33], [4, 43], [6, 50], [8, 54]], w: 'petrol', titik: true, nama: 'gulma A' }, { p: [[0, 25], [2, 22], [4, 17], [6, 13], [8, 9]], w: 'karang', titik: true, nama: 'gulma B' }], label: 'Gulma A naik dari 24 ke 54 batang, gulma B turun dari 25 ke 9 batang' }),
      cek('Apa yang paling mungkin terjadi?', ['Keduanya berebut, dan A lebih unggul', 'A memakan B', 'Keduanya saling menguntungkan'], 'Cahaya, air, dan haranya terbatas. Yang didapat A tidak lagi bisa dipakai B.', 'Keduanya tumbuhan, jadi tidak saling memakan. Apa yang mereka perebutkan?')),
    langkah('Berapa persen berkurangnya?',
      contoh('Gulma B', 'Gulma B dari 25 batang menjadi 9 batang. Berapa persen perubahannya?', [['perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%', 'perubahan (%) = (9 − 25) / 25 × 100% = −64%', 'Tanda minus artinya turun.']], 'Gulma B turun 64%'),
      cekAngka('Gulma A dari 24 batang menjadi 54 batang. Naik berapa persen?', 125, '%', '30 / 24 × 100% = 125%. Lebih dari dua kali lipat.', 'Bertambah 30 batang. Bagi dengan nilai awalnya.', 'perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%\nperubahan (%) = (54 − 24) / 24 × 100% = 125%')),
    langkah('Ringkasan',
      lab('Hitung rumpun dua jenis rumput di sawah tiga dimensi, lalu buktikan bahwa keduanya bersaing.'),
      catat('Tanyakan akibatnya untuk **kedua pihak**: untung, biasa saja, atau rugi.', '**Mutualisme** untung dan untung. **Komensalisme** untung dan biasa saja. **Parasitisme** untung dan rugi.', '**Predasi**: mangsanya dimakan. **Kompetisi**: berebut hal yang sama, keduanya rugi.', 'Di grafik, kompetisi tampak sebagai satu garis naik sementara garis lain turun.'))
  ],
  latihan: [
    pg('p3a', 1, 'Ikan pembersih memakan sisa makanan di mulut ikan kerapu. Mulut kerapu menjadi bersih. Interaksi ini…', ['Mutualisme', 'Komensalisme', 'Parasitisme', 'Predasi'], 'Ikan pembersih mendapat makanan, kerapu menjadi bersih. Keduanya untung.'),
    pasang('p3b', 1, 'Pasangkan contoh dengan interaksinya.', [['Cacing perut dan manusia', 'parasitisme'], ['Buaya dan rusa', 'predasi'], ['Paku tanduk dan pohon', 'komensalisme'], ['Dua kucing berebut wilayah', 'kompetisi']], 'Cacing perut mengambil sari makanan inangnya. Buaya memangsa rusa. Paku tanduk hanya menempel. Dua kucing memperebutkan hal yang sama.'),
    bs('p3c', 1, 'Pada kompetisi, salah satu pihak selalu untung dan yang lain rugi.', false, 'Keduanya rugi, karena bagian masing-masing menjadi lebih sedikit daripada kalau hidup sendiri.'),
    pg('p3d', 1, 'Semut menjaga kutu daun dari pemangsa, dan mendapat cairan manis dari kutu daun. Hubungan semut dan kutu daun adalah…', ['Mutualisme', 'Parasitisme', 'Predasi', 'Komensalisme'], 'Kutu daun aman, semut mendapat makanan. Keduanya untung.'),
    pg('p3e', 2, 'Kutu daun mengisap cairan batang cabai. Hubungan kutu daun dan cabai adalah…', ['Parasitisme', 'Mutualisme', 'Komensalisme', 'Kompetisi'], 'Kutu daun untung, cabainya rugi tetapi tidak langsung mati. Satu makhluk hidup bisa punya hubungan berbeda dengan makhluk yang berbeda.'),
    semua('p3f', 2, 'Pilih semua pasangan yang keduanya untung.', ['Kupu-kupu dan bunga', 'Bakteri di usus dan manusia', 'Kelelawar buah dan pohon yang bijinya disebarkan'], ['Nyamuk dan sapi', 'Dua ekor ayam dan sebutir jagung'], 'Bakteri usus membantu pencernaan dan mendapat makanan. Nyamuk parasit, dan dua ayam itu berkompetisi.'),
    pg('p3g', 2, 'Tabel berisi banyaknya dua jenis ikan yang memakan plankton di kolam yang sama. Kesimpulan yang tepat…', ['Terjadi kompetisi, dan ikan R lebih unggul', 'Ikan R memangsa ikan S', 'Terjadi mutualisme', 'Ikan S memangsa ikan R'], 'Makanannya sama. R terus bertambah, S terus berkurang.', { tabel: [['Bulan', '1', '2', '3', '4'], ['Ikan R', '30', '38', '47', '55'], ['Ikan S', '32', '27', '20', '12']], tabelPolos: true }),
    isi('p3h', 2, 'Dari data ikan S: bulan 1 ada 32 ekor, bulan 4 ada 12 ekor. Turun berapa persen?', 62.5, '%', [], 'perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%\nperubahan (%) = (12 − 32) / 32 × 100% = −62,5%\nTanda minus artinya turun, jadi turun 62,5%.'),
    pg('p3i', 2, 'Petani memberi jarak tanam yang cukup antarbibit padi supaya…', ['Kompetisi cahaya, air, dan hara berkurang', 'Terjadi parasitisme', 'Padinya saling memangsa', 'Hama lebih mudah masuk'], 'Tanaman yang terlalu rapat berebut hal yang sama, jadi semuanya kerdil.'),
    pg('p3j', 3, 'Benalu punya daun hijau dan bisa berfotosintesis, tetapi tetap disebut parasit karena…', ['Mengambil air dan mineral dari pohon inangnya', 'Hijau seperti inangnya', 'Tumbuh di tempat tinggi', 'Memakan daun inangnya'], 'Akarnya menembus batang inang. Inangnya kehilangan air dan mineral, jadi dirugikan. Anggrek tidak begitu.'),
    pg('p3k', 3, 'Kucing hutan memangsa tikus. Kalau semua kucing hutan hilang, akibat bagi tikus dalam jangka panjang…', ['Bertambah banyak, lalu kekurangan makanan', 'Langsung punah', 'Jumlahnya tidak berubah', 'Berubah menjadi pemangsa'], 'Pemangsa ikut menjaga jumlah mangsanya. Tanpa pemangsa, tikus bertambah sampai makanannya tidak cukup.'),
    baru('p3l', 1, r => { const [c, k, s] = pilih(r, [['Burung oxpecker memakan caplak di kulit badak, badaknya bersih', 'Mutualisme', 'Keduanya untung'], ['Sirih menempel di pohon kapuk tanpa merugikannya', 'Komensalisme', 'Sirih untung, pohonnya biasa saja'], ['Kurap tumbuh di kulit kambing dan membuatnya luka', 'Parasitisme', 'Kurap untung, kambingnya rugi'], ['Kucing batu menangkap ikan kecil di sungai', 'Predasi', 'Ikannya dimakan'], ['Kambing dan sapi memakan rumput di padang yang sama', 'Kompetisi', 'Keduanya memerlukan makanan yang sama']]), K = ['Mutualisme', 'Komensalisme', 'Parasitisme', 'Predasi', 'Kompetisi'].filter(y => y !== k), b = r(0, 3); return pg('p3l', 1, `${c}. Interaksi ini adalah…`, [k, ...K.filter((_, i) => i !== b)], `${s}, jadi ${k.toLowerCase()}.`); }),
    baru('p3m', 2, r => { const [a, p] = pilih(r, [[20, 55], [20, 85], [25, 36], [25, 76], [40, 35], [40, 85], [50, 46], [80, 45]]), b = a - a * p / 100; return isi('p3m', 2, `Rumput gajah di sebuah petak berkurang dari ${a} rumpun menjadi ${b} rumpun karena kalah bersaing. Turun berapa persen?`, p, '%', [], `perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%\nperubahan (%) = (${b} − ${a}) / ${a} × 100% = −${p}%\nTanda minus artinya turun, jadi turun ${p}%.`); }),
    baru('p3n', 2, r => { const [a, p] = pilih(r, [[20, 45], [20, 140], [25, 44], [40, 65], [40, 115], [50, 38], [60, 55]]), b = a + a * p / 100; return isi('p3n', 2, `Gulma yang unggul bertambah dari ${a} batang menjadi ${b} batang. Naik berapa persen?`, p, '%', [], `perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%\nperubahan (%) = (${b} − ${a}) / ${a} × 100% = ${p}%`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 14, tujuan: ['Menyusun rantai dan jaring makanan', 'Memprediksi akibat hilangnya satu makhluk hidup'],
  langkah: [
    langkah('Tikus makin banyak',
      bicara(['box', 'Ular di sawah sudah ditangkap semua. Aman! Tapi kok panennya malah habis dimakan tikus?', 'sedih'], ['bot', 'Coba tanya, siapa yang biasanya memakan tikus?']),
      cek('Tikus bertambah banyak karena…', ['Pemangsanya hilang', 'Padinya berkurang', 'Cuacanya cerah'], 'Ular memakan tikus. Tanpa ular, tikus berkembang biak tanpa terkendali.', 'Ular makan apa?')),
    langkah('Arah panah',
      teks('**Rantai makanan** menggambarkan perpindahan energi lewat makan dan dimakan. Panahnya menunjuk **dari yang dimakan ke yang memakan**, searah energinya.'),
      tabel([['Peran', 'Contoh', 'Keterangan'], ['Produsen', 'padi', 'membuat makanan sendiri'], ['Konsumen I', 'belalang', 'memakan produsen'], ['Konsumen II', 'katak', 'memakan konsumen I'], ['Konsumen III', 'ular', 'memakan konsumen II'], ['Pengurai', 'bakteri, jamur', 'menguraikan sisa semuanya']]),
      cekLain({ ...urut('', 1, 'Susun rantai makanan ini mulai dari produsen.', ['Ganggang', 'Udang kecil', 'Ikan gabus', 'Bangau'], 'Ganggang dimakan udang kecil, udang dimakan ikan gabus, ikan gabus dimakan bangau.'), ya: 'Panahnya: ' + rantai('ganggang', 'udang kecil', 'ikan gabus', 'bangau') + '.', tidak: 'Cari dulu yang membuat makanannya sendiri.' })),
    langkah('Jaring makanan sawah',
      teks('Di alam, satu hewan biasanya punya beberapa makanan dan beberapa pemangsa. Rantai yang saling terhubung disebut **jaring makanan**.'),
      alat('JaringSawah', 'Ketuk satu makhluk hidup untuk menghilangkannya. Siapa yang bertambah, siapa yang berkurang?', { misi: { teks: 'Hilangkan satu hewan yang membuat tikus dan katak bertambah.', hasil: 'Ular. Ia memangsa keduanya.', h: 'ular' } })),
    langkah('Menebak akibatnya',
      ingat('Ikuti dua arah dari yang hilang. **Mangsanya** kehilangan pemangsa, jadi **bertambah**. **Pemangsanya** kehilangan makanan, jadi **berkurang**.'),
      contoh('Burung hantu pergi', rantai('Jagung', 'tikus', 'burung hantu') + '. Burung hantu di sebuah kebun pergi karena pohonnya ditebang. Apa akibatnya?', [
        ['', 'Tikus kehilangan pemangsa, jadi bertambah.'],
        ['', 'Tikus yang banyak memakan lebih banyak jagung, jadi jagung berkurang.']
      ], 'Tikus naik, jagung turun'),
      cek(rantai('Rumput', 'rusa', 'harimau') + '. Harimau diburu habis. Yang terjadi pada rumput…', ['Berkurang', 'Bertambah', 'Tetap'], 'Rusa bertambah dan memakan lebih banyak rumput. Hutannya ikut rusak.', 'Cari dulu akibatnya pada rusa. Sesudah itu baru rumputnya.')),
    langkah('Makin rumit, makin tahan',
      banding(['Satu rantai', 'karang', 'Pemangsa hanya punya **satu makanan**', 'Satu hilang, semuanya terganggu'], ['Jaring yang rumit', 'petrol', 'Pemangsa punya **pilihan lain**', 'Lebih stabil kalau ada yang berkurang']),
      cek('Kebun yang hanya ditanami satu jenis tanaman lebih mudah diserang hama karena…', ['Jaring makanannya sederhana, pemangsa hama sedikit', 'Tanahnya terlalu luas', 'Tanamannya terlalu tinggi'], 'Sedikit jenis tanaman berarti sedikit jenis hewan, termasuk pemangsa hama.', 'Kalau tanamannya satu jenis, ada berapa jenis hewan yang bisa hidup di sana?')),
    langkah('Mengendalikan tikus',
      teks('Racun tikus juga membunuh pemangsa yang memakan bangkainya. Banyak petani memasang **rumah burung hantu** di sawah, memakai musuh alami tikus.'),
      cek('Kelemahan racun tikus dibandingkan burung hantu adalah…', ['Racunnya ikut membunuh pemangsa tikus', 'Racunnya terlalu murah', 'Racunnya tidak membunuh tikus'], 'Kalau pemangsanya ikut mati, tikus yang tersisa berkembang biak lebih cepat lagi.', 'Apa yang terjadi pada ular yang memakan tikus beracun?')),
    langkah('Ringkasan',
      lab('Bandingkan sawah yang ularnya diburu dengan sawah yang ularnya dijaga, lalu rancang cara mengendalikan tikus.'),
      catat('**Rantai makanan**: panah dari yang dimakan ke yang memakan.', '**Produsen**, konsumen I, konsumen II, konsumen III, dan **pengurai**.', 'Kalau satu hilang: mangsanya bertambah, pemangsanya berkurang.', '**Jaring makanan** yang rumit lebih stabil.'))
  ],
  latihan: [
    pg('p4a', 1, rantai('Daun jati', 'ulat', 'burung prenjak', 'kucing') + '. Konsumen tingkat I pada rantai ini adalah…', ['Ulat', 'Daun jati', 'Burung prenjak', 'Kucing'], 'Konsumen tingkat I memakan produsen. Yang memakan daun jati adalah ulat.'),
    pg('p4b', 1, 'Rantai makanan yang ditulis dengan arah panah yang benar adalah…', [rantai('Lamun', 'penyu', 'hiu'), rantai('Hiu', 'penyu', 'lamun'), rantai('Penyu', 'lamun', 'hiu'), rantai('Lamun', 'hiu', 'penyu')], 'Lamun dimakan penyu, penyu dimakan hiu. Panahnya menunjuk ke yang memakan.'),
    pasang('p4c', 1, 'Pasangkan makhluk hidup dengan perannya.', [['Rumput', 'produsen'], ['Kambing', 'konsumen I'], ['Jamur merang', 'pengurai']], 'Rumput membuat makanan sendiri, kambing memakan rumput, jamur menguraikan jerami.'),
    bs('p4d', 1, 'Tanpa pengurai, unsur hara tidak kembali ke tanah.', true, 'Pengurai mengubah sisa makhluk hidup menjadi zat hara yang diserap tumbuhan lagi.'),
    pg('p4e', 2, rantai('Fitoplankton', 'udang rebon', 'ikan teri', 'cumi') + '. Kalau ikan teri ditangkap berlebihan, yang paling mungkin…', ['Udang rebon bertambah, cumi berkurang', 'Udang rebon berkurang, cumi bertambah', 'Semuanya bertambah', 'Fitoplankton bertambah'], 'Udang rebon kehilangan pemangsa. Cumi kehilangan makanan.'),
    pg('p4f', 2, 'Ayam memakan jagung dan juga memakan cacing. Pada rantai ' + rantai('daun busuk', 'cacing', 'ayam') + ', ayam berperan sebagai…', ['Konsumen', 'Produsen', 'Pengurai', 'Bukan bagian rantai'], 'Ayam selalu konsumen. Karena makanannya tumbuhan dan hewan, ayam disebut omnivora.'),
    semua('p4g', 2, 'Di sebuah kebun: kol dimakan ulat dan siput, ulat dimakan burung, siput dimakan bebek. Pilih semua yang benar.', ['Kol adalah produsen', 'Ulat dan siput konsumen tingkat I', 'Kalau burung hilang, ulat bertambah'], ['Bebek adalah produsen'], 'Bebek memakan siput, jadi konsumen tingkat II.'),
    pg('p4h', 2, 'Mana yang paling membuat ekosistem tetap stabil?', ['Banyak jenis tumbuhan dan hewan', 'Satu jenis tumbuhan saja', 'Tanpa pemangsa', 'Tanpa pengurai'], 'Makin banyak jenisnya, makin rumit jaringnya, dan pemangsa punya pilihan makanan lain.'),
    urut('p4i', 2, 'Urutkan akibatnya kalau katak di sawah ditangkapi.', ['Katak berkurang', 'Belalang bertambah', 'Padi yang dimakan makin banyak', 'Panen menurun'], 'Belalang kehilangan pemangsa, lalu padinya habis dimakan belalang.'),
    isi('p4j', 3, 'Seekor burung hantu memangsa rata-rata 3 tikus tiap malam. Berapa tikus yang dimangsa 4 burung hantu dalam 30 malam?', 360, 'ekor', ['malam', '%'], 'tikus = banyak burung × tikus tiap malam × banyak malam\ntikus = 4 × 3 × 30 = 360 ekor'),
    pg('p4k', 3, 'Di sebuah danau, ikan nila memakan ganggang dan jentik nyamuk. Ikan gabus memakan nila. Kalau gabus dilepas banyak-banyak, jentik nyamuk…', ['Bertambah, karena nila berkurang', 'Berkurang, karena dimakan gabus', 'Tetap', 'Berubah menjadi ganggang'], 'Gabus memangsa nila sehingga nila berkurang. Jentik kehilangan pemangsanya, jadi bertambah.'),
    baru('p4l', 1, r => { const [L, k] = pilih(r, [[['pakcoy', 'belalang', 'kadal', 'burung alap-alap'], 0], [['bambu', 'ulat', 'burung cinenen', 'musang'], 0], [['ganggang', 'berudu', 'ikan sepat', 'biawak'], 0]]), i = r(0, 3), P = ['Produsen', 'Konsumen tingkat I', 'Konsumen tingkat II', 'Konsumen tingkat III'], J = L[i][0].toUpperCase() + L[i].slice(1); return pg('p4l', 1 + k, `${rantai(...L)}. ${J} berperan sebagai…`, [P[i], ...P.filter((_, n) => n !== i)], `Urutan peran: produsen, konsumen I, konsumen II, konsumen III. ${J} ada di urutan ke-${i + 1}.`); }),
    baru('p4m', 2, r => { const [a, b, c] = pilih(r, [['kangkung', 'bekicot', 'bebek'], ['daun waru', 'ulat bulu', 'burung kutilang'], ['ganggang', 'siput', 'kepiting'], ['ubi', 'babi hutan', 'harimau']]), t = r(0, 1); return pg('p4m', 2, `${rantai(a, b, c)}. Kalau ${c} hilang, ${t ? a : b} paling mungkin…`, [t ? 'Berkurang' : 'Bertambah', t ? 'Bertambah' : 'Berkurang', 'Tetap sama'], t ? `${b[0].toUpperCase() + b.slice(1)} bertambah karena tidak ada pemangsanya, lalu memakan lebih banyak ${a}.` : `${b[0].toUpperCase() + b.slice(1)} kehilangan pemangsanya, jadi bertambah.`); }),
    baru('p4n', 3, r => { const n = r(3, 6), k = r(2, 4), h = pilih(r, [10, 15, 20, 25]); return isi('p4n', 3, `Seekor ular memangsa rata-rata ${k} tikus tiap minggu. Berapa tikus yang dimangsa ${n} ular dalam ${h} minggu?`, n * k * h, 'ekor', ['minggu', '%'], `tikus = banyak ular × tikus tiap minggu × banyak minggu\ntikus = ${n} × ${k} × ${h} = ${n * k * h} ekor`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 15, tujuan: ['Menghitung energi tiap tingkat trofik dengan aturan 10%', 'Membandingkan efisiensi perpindahan energi'],
  langkah: [
    langkah('Estafet botol air',
      bicara(['bot', 'Kita membawa 100 botol air. Tiap pos, pelarinya minum dulu.'], ['box', 'Sampai di garis akhir tinggal satu botol. Siapa yang menghabiskan?', 'sedih']),
      cek('Botol yang hilang di tiap pos dipakai untuk apa?', ['Diminum pelarinya sendiri supaya kuat', 'Dibuang', 'Disimpan untuk pelari berikutnya'], 'Rantai makanan juga begitu. Tiap makhluk hidup memakai sebagian besar energinya sendiri.', 'Pelari juga haus, kan?')),
    langkah('Piramida energi',
      alat('AliranEnergi', 'Ubah energi padinya. Berapa yang sampai ke elang?', { misi: { teks: 'Dengan aturan 10%, buat elang menerima 65 kJ.', hasil: 'Padinya harus menyimpan 65.000 kJ, seribu kali lipatnya.', e: 65000 } }),
      teks('Tiap tingkat pada piramida disebut **tingkat trofik**.')),
    langkah('Aturan 10%',
      ingat('Kira-kira hanya **10%** energi yang berpindah ke tingkat berikutnya. Sekitar **90%** dipakai untuk bernapas dan bergerak, lalu lepas sebagai **panas**.'),
      rumus('energi berikutnya = 10% × energi sebelumnya'),
      contoh('Di danau', rantai('Ganggang', 'udang', 'ikan gabus') + '. Ganggang menyimpan 24.000 kJ. Berapa energi yang diterima udang dan ikan gabus?', [
        ['energi udang = 10% × energi ganggang', 'energi udang = 10% × 24.000 kJ = 2.400 kJ'],
        ['energi gabus = 10% × energi udang', 'energi gabus = 10% × 2.400 kJ = 240 kJ', 'Mengalikan dengan 10% sama dengan membagi dengan 10.']
      ], 'Udang 2.400 kJ, ikan gabus 240 kJ'),
      cekAngka('Rumput menyimpan 7.500 kJ. Berapa energi yang diterima kambing yang memakannya?', 750, 'kJ', '10% dari 7.500 kJ.', 'Bagi 7.500 dengan 10.', 'energi berikutnya = 10% × energi sebelumnya\nenergi kambing = 10% × 7.500 kJ = 750 kJ')),
    langkah('Mundur ke produsen',
      contoh('Dari bangau ke fitoplankton', 'Bangau adalah konsumen tingkat II dan menerima 18 kJ. Berapa energi produsennya?', [
        ['energi sebelumnya = energi berikutnya / 10%', 'energi konsumen I = 18 kJ × 10 = 180 kJ', 'Dibagi 10% sama dengan dikali 10.'],
        ['', 'energi produsen = 180 kJ × 10 = 1.800 kJ']
      ], 'Produsennya menyimpan 1.800 kJ'),
      cek('Konsumen tingkat I menerima 420 kJ. Energi produsennya…', ['4.200 kJ', '42 kJ', '430 kJ'], 'Mundur satu tingkat berarti dikali 10.', 'Produsen ada di bawah, energinya harus lebih besar.')),
    langkah('Efisiensi',
      teks('Angka 10% itu **perkiraan**. Di alam bisa sedikit lebih atau kurang. Yang diukur disebut **efisiensi**.'),
      rumus('efisiensi = energi berikutnya / energi sebelumnya × 100%'),
      contoh('Kolam bandeng', 'Ganggang di kolam menyimpan 16.000 kJ, bandeng menerima 2.240 kJ. Berapa efisiensinya?', [['efisiensi = energi berikutnya / energi sebelumnya × 100%', 'efisiensi = 2.240 / 16.000 × 100% = 14%']], 'Efisiensinya 14%'),
      cekAngka('Di padang rumput, rumput menyimpan 12.000 kJ dan rusa menerima 1.080 kJ. Berapa efisiensinya?', 9, '%', '1.080 / 12.000 × 100% = 9%.', 'Yang di atas dibagi yang di bawah, lalu dikali 100%.', 'efisiensi = energi berikutnya / energi sebelumnya × 100%\nefisiensi = 1.080 / 12.000 × 100% = 9%')),
    langkah('Kenapa elang hanya sedikit?',
      teks('Karena energinya makin sedikit di atas, jumlah pemangsa puncak juga sedikit. Satu keluarga elang memerlukan wilayah yang sangat luas.'),
      cek('Dengan padi yang sama banyak, siapa yang bisa memberi makan lebih banyak orang?', ['Orang yang langsung makan nasi', 'Orang yang makan ayam yang diberi padi'], 'Kalau padinya dimakan ayam dulu, sebagian besar energinya sudah habis dipakai ayam.', 'Setiap naik satu tingkat, energinya tinggal berapa persen?')),
    langkah('Ringkasan',
      catat('**energi berikutnya = 10% × energi sebelumnya**. Mundur satu tingkat: dikali 10.', 'Sekitar 90% dipakai untuk hidup dan lepas sebagai panas.', '**efisiensi = energi berikutnya / energi sebelumnya × 100%**', 'Piramida energi selalu menyempit ke atas. Karena itu pemangsa puncak hanya sedikit.'))
  ],
  latihan: [
    isi('p5a', 1, 'Pakan ternak menyimpan 9.000 kJ. Dengan aturan 10%, berapa energi yang diterima sapi yang memakannya?', 900, 'kJ', ['%', 'kg'], 'energi berikutnya = 10% × energi sebelumnya\nenergi sapi = 10% × 9.000 kJ = 900 kJ'),
    pg('p5b', 1, rantai('Eceng gondok', 'ikan koan', 'berang-berang') + '. Eceng gondok menyimpan 36.000 kJ. Energi yang diterima berang-berang…', ['360 kJ', '3.600 kJ', '36 kJ', '32.400 kJ'], 'energi ikan koan = 10% × 36.000 kJ = 3.600 kJ\nenergi berang-berang = 10% × 3.600 kJ = 360 kJ'),
    bs('p5c', 1, 'Energi yang tidak berpindah ke tingkat berikutnya musnah.', false, 'Energi tidak musnah. Sebagian besar berubah menjadi panas yang lepas ke lingkungan.'),
    pg('p5d', 1, 'Bagian piramida energi yang paling lebar ditempati oleh…', ['Produsen', 'Konsumen I', 'Pemangsa puncak', 'Pengurai'], 'Produsen menyimpan energi paling banyak, jadi letaknya di dasar.'),
    isi('p5e', 2, 'Konsumen tingkat II di sebuah kolam menerima 57 kJ. Berapa energi produsennya menurut aturan 10%?', 5700, 'kJ', ['%', 'kg'], 'energi konsumen I = 57 kJ × 10 = 570 kJ\nenergi produsen = 570 kJ × 10 = 5.700 kJ'),
    isi('p5f', 2, 'Lamun menyimpan 45.000 kJ, duyung menerima 4.950 kJ. Berapa efisiensinya?', 11, '%', [], 'efisiensi = energi berikutnya / energi sebelumnya × 100%\nefisiensi = 4.950 / 45.000 × 100% = 11%'),
    pg('p5g', 2, 'Mana yang efisiensinya paling besar?', ['Rawa', 'Kebun', 'Sabana', 'Ketiganya sama'], 'Rawa: 2.600 / 20.000 × 100% = 13%\nKebun: 1.500 / 15.000 × 100% = 10%\nSabana: 2.800 / 35.000 × 100% = 8%\nAngka yang paling besar belum tentu paling efisien.', { tabel: [['Ekosistem', 'Produsen (kJ)', 'Konsumen I (kJ)'], ['Rawa', '20.000', '2.600'], ['Kebun', '15.000', '1.500'], ['Sabana', '35.000', '2.800']], tabelPolos: true }),
    urut('p5h', 1, 'Urutkan dari yang menerima energi paling banyak.', ['Rumput laut', 'Bulu babi', 'Ikan buntal', 'Hiu macan'], 'Energi paling besar ada pada produsen, lalu berkurang di tiap tingkat.'),
    pg('p5i', 2, 'Rantai makanan jarang lebih dari lima tingkat karena…', ['Energi di tingkat atas tinggal sangat sedikit', 'Hewannya tidak mau dimakan', 'Tumbuhannya terlalu banyak', 'Penguraiannya terlalu cepat'], 'Tiap naik satu tingkat hanya sekitar sepersepuluh yang tersisa.'),
    pg('p5j', 3, 'Seekor kucing memakan 2.000 kJ makanan. 1.700 kJ dipakai untuk bernapas, bergerak, dan menjaga suhu tubuh. Yang tersimpan di tubuhnya…', ['15%', '85%', '30%', '17%'], 'tersimpan = 2.000 kJ − 1.700 kJ = 300 kJ\npersentase = 300 / 2.000 × 100% = 15%'),
    isi('p5k', 3, 'Untuk hidup sehari, seekor burung laut perlu 480 kJ. Burung itu konsumen tingkat III. Berapa energi produsen yang diperlukan menurut aturan 10%?', 480000, 'kJ', ['%', 'kg'], 'Mundur tiga tingkat, jadi dikali 10 tiga kali.\nenergi konsumen II = 480 kJ × 10 = 4.800 kJ\nenergi konsumen I = 4.800 kJ × 10 = 48.000 kJ\nenergi produsen = 48.000 kJ × 10 = 480.000 kJ'),
    baru('p5l', 1, r => { const e = r(12, 95) * 100; return isi('p5l', 1, `Tumbuhan di sebuah kebun menyimpan ${angka(e)} kJ. Dengan aturan 10%, berapa energi yang diterima ulat yang memakannya?`, e / 10, 'kJ', ['%', 'kg'], `energi berikutnya = 10% × energi sebelumnya\nenergi ulat = 10% × ${angka(e)} kJ = ${angka(e / 10)} kJ`); }),
    baru('p5m', 2, r => { const x = r(13, 97), e = (x % 5 ? x : x + 1) * 1000; return isi('p5m', 2, `Fitoplankton menyimpan ${angka(e)} kJ. Dengan aturan 10%, berapa energi yang diterima konsumen tingkat II?`, e / 100, 'kJ', ['%', 'kg'], `energi konsumen I = 10% × ${angka(e)} kJ = ${angka(e / 10)} kJ\nenergi konsumen II = 10% × ${angka(e / 10)} kJ = ${angka(e / 100)} kJ`); }),
    baru('p5n', 2, r => { const p = pilih(r, [7, 9, 11, 12, 13, 14, 15]), e = r(6, 40) * 1000, b = e * p / 100; return isi('p5n', 2, `Produsen di sebuah telaga menyimpan ${angka(e)} kJ. Konsumen I menerima ${angka(b)} kJ. Berapa efisiensinya?`, p, '%', [], `efisiensi = energi berikutnya / energi sebelumnya × 100%\nefisiensi = ${angka(b)} / ${angka(e)} × 100% = ${p}%`); })
  ]
};

// ═══ Pertemuan 6 ═══
const P6 = {
  menit: 14, tujuan: ['Menjelaskan daur air, karbon, dan nitrogen', 'Menghitung CO₂ yang diserap dan dilepas'],
  langkah: [
    langkah('Air yang sama',
      bicara(['box', 'Air yang kuminum ini baru, kan?', 'senang'], ['bot', 'Mungkin dulu pernah diminum dinosaurus.']),
      cek('Mengapa air di Bumi tidak habis walaupun terus dipakai?', ['Air berputar terus, tidak hilang', 'Air selalu dibuat baru di awan', 'Air datang dari luar angkasa'], 'Air hanya berpindah tempat dan berubah wujud. Itulah **daur air**.', 'Ke mana perginya air dari jemuran yang mengering?')),
    langkah('Ikuti setetes air',
      alat('JelajahAir', 'Pilih nama proses yang memindahkan tetes air ke tempat berikutnya.', { misi: { teks: 'Antar tetesnya sampai kembali ke udara lewat daun.', hasil: 'Satu putaran selesai. Airnya kembali ke awan dan mulai lagi.' } }),
      tabel([['Proses', 'Artinya'], ['Evaporasi', 'air laut, danau, dan sungai menguap'], ['Kondensasi', 'uap air menjadi titik air, membentuk awan'], ['Presipitasi', 'air jatuh sebagai hujan'], ['Infiltrasi', 'air hujan meresap ke dalam tanah'], ['Transpirasi', 'air menguap dari daun tumbuhan']])),
    langkah('Kalau tanahnya disemen',
      teks('Hujan yang jatuh di hutan sebagian besar **meresap**. Di halaman bersemen, air langsung **mengalir di permukaan** dan menuju selokan.'),
      cek('Mengapa daerah yang banyak bersemen lebih mudah banjir?', ['Infiltrasinya kecil', 'Evaporasinya besar', 'Hujannya lebih asin'], 'Air yang tidak bisa meresap berkumpul di permukaan.', 'Ke mana perginya air kalau tidak bisa masuk ke tanah?')),
    langkah('Daur karbon',
      banding(['Menyerap CO₂', 'petrol', '**Fotosintesis** oleh tumbuhan dan ganggang'], ['Melepas CO₂', 'karang', '**Pernapasan** semua makhluk hidup', '**Pembusukan** oleh pengurai', '**Pembakaran** bensin, sampah, dan hutan']),
      cekLain({ ...pasang('', 1, 'Pasangkan kegiatan dengan akibatnya pada CO₂ di udara.', [['Menanam pohon trembesi', 'berkurang'], ['Membakar daun kering', 'bertambah']], 'Pohon menyerap CO₂, pembakaran melepasnya.'), ya: 'Pohon menyerap CO₂, pembakaran melepasnya.', tidak: 'Mana yang memerlukan CO₂ untuk membuat makanan?' })),
    langkah('Pohon melawan motor',
      alat('PohonMotor', 'Seimbangkan CO₂ yang dilepas motor dengan yang diserap pohon.', { misi: { teks: 'Ada 6 motor. Berapa pohon supaya timbangannya seimbang?', hasil: '45 pohon. 6 × 150 kg = 900 kg, sama dengan 45 × 20 kg.', m: 6 } }),
      rumus('CO₂ terserap = banyak pohon × serapan tiap pohon'),
      cekAngka('Sekolah menanam 35 pohon. Satu pohon menyerap sekitar 20 kg CO₂ per tahun. Berapa yang terserap dalam setahun?', 700, 'kg', '35 × 20 = 700 kg setiap tahun.', 'Kalikan banyak pohon dengan 20 kg.', 'CO₂ terserap = banyak pohon × serapan tiap pohon\nCO₂ terserap = 35 × 20 kg = 700 kg')),
    langkah('Pabrik pupuk di akar kacang',
      teks('Sekitar 78% udara adalah **nitrogen**, tetapi tumbuhan tidak bisa mengambilnya langsung. Bakteri **Rhizobium** di bintil akar kacang-kacangan **mengikat nitrogen** menjadi zat yang bisa diserap.'),
      cek('Sesudah panen jagung, petani menanam kedelai. Tujuannya…', ['Menambah nitrogen di tanah', 'Menghabiskan air tanah', 'Mengurangi cahaya'], 'Kedelai termasuk kacang-kacangan, akarnya punya bintil berisi Rhizobium.', 'Tanaman apa yang akarnya punya bintil?')),
    langkah('Ringkasan',
      catat('**Daur air:** evaporasi, kondensasi, presipitasi, infiltrasi, dan transpirasi.', '**Daur karbon:** fotosintesis menyerap CO₂. Pernapasan, pembusukan, dan pembakaran melepasnya.', '**Daur nitrogen:** Rhizobium di akar kacang mengikat nitrogen dari udara.', 'Zat **berputar**, energi **mengalir satu arah**.'))
  ],
  latihan: [
    pasang('p6a', 1, 'Pasangkan kejadian dengan prosesnya.', [['Kaca jendela berembun pagi hari', 'kondensasi'], ['Jemuran mengering', 'evaporasi'], ['Hujan turun di Bukit Barisan', 'presipitasi'], ['Air masuk ke sumur resapan', 'infiltrasi']], 'Embun terbentuk dari uap yang mendingin. Jemuran kering karena airnya menguap.'),
    pg('p6b', 1, 'Tanaman ditutup plastik bening. Beberapa jam kemudian plastiknya basah di bagian dalam. Air itu berasal dari…', ['Transpirasi daun', 'Infiltrasi', 'Hujan', 'Plastiknya'], 'Daun melepas uap air, lalu uapnya mengembun di plastik.'),
    bs('p6c', 1, 'Tumbuhan juga melepas CO₂ karena tumbuhan bernapas.', true, 'Tumbuhan bernapas siang dan malam. Siang hari, yang diserap untuk fotosintesis lebih banyak daripada yang dilepas.'),
    pg('p6d', 1, 'Kegiatan yang menambah CO₂ di udara adalah…', ['Membuka lahan dengan membakar hutan', 'Menanam bakau', 'Bersepeda ke sekolah', 'Membuat kompos di lubang biopori'], 'Pembakaran melepas karbon yang tersimpan di kayu. Membuat kompos memang melepas sedikit CO₂, tetapi jauh lebih sedikit dan menyuburkan tanah.'),
    isi('p6e', 1, 'Di tepi jalan ditanam 65 pohon. Satu pohon menyerap sekitar 20 kg CO₂ per tahun. Berapa yang terserap dalam setahun?', 1300, 'kg', ['pohon', 'tahun'], 'CO₂ terserap = banyak pohon × serapan tiap pohon\nCO₂ terserap = 65 × 20 kg = 1.300 kg'),
    isi('p6f', 2, 'Sebuah mobil melepas 2.400 kg CO₂ per tahun. Berapa pohon yang diperlukan untuk menyerapnya kalau satu pohon menyerap 20 kg per tahun?', 120, 'pohon', ['kg', 'tahun'], 'banyak pohon = CO₂ mobil / serapan tiap pohon\nbanyak pohon = 2.400 kg / 20 kg = 120 pohon'),
    urut('p6g', 1, 'Urutkan perjalanan air mulai dari danau.', ['Air danau menguap', 'Uap menjadi awan', 'Hujan turun', 'Air meresap ke tanah'], 'Evaporasi, kondensasi, presipitasi, lalu infiltrasi.'),
    semua('p6h', 2, 'Pilih semua tanaman yang membantu menyuburkan tanah dengan nitrogen.', ['Kacang hijau', 'Kedelai', 'Lamtoro'], ['Jagung', 'Singkong'], 'Kacang hijau, kedelai, dan lamtoro termasuk kacang-kacangan. Akarnya punya bintil Rhizobium.'),
    pg('p6i', 2, 'Hujan 1.000 liter jatuh di halaman. Di tanah berumput 650 liter meresap, di halaman semen 80 liter. Selisih yang meresap…', ['570 liter', '730 liter', '650 liter', '350 liter'], 'selisih = 650 − 80 = 570 liter\nHalaman berumput menyimpan jauh lebih banyak air.'),
    pg('p6j', 2, 'Apa bedanya zat dan energi di ekosistem?', ['Zat berputar kembali, energi mengalir satu arah', 'Energi berputar kembali, zat habis', 'Keduanya habis', 'Keduanya berputar kembali'], 'Air, karbon, dan nitrogen dipakai lagi. Energi masuk dari Matahari dan akhirnya lepas sebagai panas.'),
    pg('p6k', 3, 'Kalau semua pengurai di hutan hilang, karbon dan nitrogen akan…', ['Tertahan di sisa makhluk hidup, tanah kehabisan hara', 'Bertambah di tanah', 'Berubah menjadi air', 'Tidak terpengaruh'], 'Pengurai mengembalikan zat dari daun dan bangkai ke tanah dan udara. Tanpa mereka, daurnya macet.'),
    baru('p6l', 1, r => { const n = r(12, 48) * 5; return isi('p6l', 1, `Desa menanam ${n} pohon. Satu pohon menyerap sekitar 20 kg CO₂ per tahun. Berapa yang terserap dalam setahun?`, n * 20, 'kg', ['pohon', 'tahun'], `CO₂ terserap = banyak pohon × serapan tiap pohon\nCO₂ terserap = ${n} × 20 kg = ${angka(n * 20)} kg`); }),
    baru('p6m', 2, r => { const n = r(2, 16), m = 150; const g = n * 2; return isi('p6m', 2, `${g} motor masing-masing melepas ${m} kg CO₂ per tahun. Berapa pohon yang diperlukan kalau satu pohon menyerap 20 kg per tahun?`, g * m / 20, 'pohon', ['kg', 'motor'], `CO₂ motor = ${g} × ${m} kg = ${angka(g * m)} kg\nbanyak pohon = CO₂ motor / serapan tiap pohon\nbanyak pohon = ${angka(g * m)} kg / 20 kg = ${g * m / 20} pohon`); }),
    baru('p6n', 2, r => { const t = pilih(r, [200, 400, 500, 800]), p = pilih(r, [35, 45, 55, 65, 70]); return isi('p6n', 2, `Dari ${t} liter hujan yang jatuh di kebun, ${t * p / 100} liter meresap. Berapa persen yang meresap?`, p, '%', [], `persentase = banyak bagian / banyak semua × 100%\npersentase = ${t * p / 100} / ${t} × 100% = ${p}%`); })
  ]
};

// ═══ Pertemuan 7 ═══
const P7 = {
  menit: 15, tujuan: ['Menilai kualitas air dari pH, oksigen, dan BOD', 'Mempertimbangkan solusi beserta keterbatasannya'],
  langkah: [
    langkah('Air jernih, ikannya mati',
      bicara(['box', 'Airnya kelihatan jernih, tapi ikannya mengambang.', 'sedih'], ['bot', 'Mata tidak cukup, Box. Kita ukur.']),
      cek('Apa yang paling mungkin membuat ikan mati di air yang jernih?', ['Oksigen di airnya terlalu sedikit', 'Airnya terlalu bening', 'Ikannya kedinginan'], 'Ikan bernapas dengan oksigen yang larut di air. Oksigen tidak tampak oleh mata.', 'Ikan bernapas dengan apa?')),
    langkah('Tiga angka',
      tabel([['Yang diukur', 'Air baik', 'Artinya'], ['pH', '6,5 sampai 8,5', 'terlalu asam atau tidak'], ['Oksigen terlarut', 'paling sedikit 6 mg/L', 'napas ikan'], ['BOD', 'paling banyak 3 mg/L', 'oksigen yang dihabiskan bakteri']]),
      ingat('Air disebut baik kalau **ketiganya** memenuhi syarat. Satu saja gagal, airnya bermasalah.'),
      cek('Air sumur: pH 7,1, oksigen 5,2 mg/L, BOD 2 mg/L. Air ini…', ['Belum memenuhi syarat, oksigennya kurang', 'Memenuhi semua syarat', 'Belum memenuhi syarat, pH-nya terlalu asam'], 'pH dan BOD baik, tetapi oksigennya di bawah 6 mg/L.', 'Periksa satu per satu. Mana yang tidak masuk batasnya?')),
    langkah('Sampah masuk ke sungai',
      alat('KualitasAir', 'Tambah atau kurangi sampah organiknya. Perhatikan tiga angka dan ikannya.', { misi: { teks: 'Cari sampah paling banyak yang airnya masih memenuhi semua syarat.', hasil: '2 gerobak. Lebih dari itu, oksigennya turun di bawah 6 mg/L.' } }),
      teks('Angka di alat ini contoh model. Sungai yang sebenarnya juga dipengaruhi arus dan luasnya.')),
    langkah('Mengapa oksigennya habis?',
      cekLain({ ...urut('', 2, 'Urutkan kejadiannya.', ['Sampah organik masuk ke sungai', 'Bakteri pengurai berkembang biak', 'Bakteri memakai banyak oksigen', 'Ikan kekurangan oksigen'], 'Yang menghabiskan oksigen adalah bakteri pengurai.'), ya: 'Bukan sampahnya yang menyerap oksigen, melainkan bakteri yang menguraikannya.', tidak: 'Mulai dari sampah yang masuk. Siapa yang menguraikannya?' }),
      ingat('**BOD tinggi** berarti banyak bahan organik. Akibatnya **oksigen terlarut turun**.')),
    langkah('Seberapa turun?',
      contoh('Hulu dan muara', 'Oksigen terlarut di hulu 7,5 mg/L, di muara 4,8 mg/L. Berapa persen turunnya?', [['perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%', 'perubahan (%) = (4,8 − 7,5) / 7,5 × 100% = −36%', 'Tanda minus artinya turun.']], 'Oksigennya turun 36%'),
      cekAngka('BOD naik dari 2 mg/L di hulu menjadi 9 mg/L di dekat pasar. Naik berapa persen?', 350, '%', 'Naik 7 mg/L dari 2 mg/L, jadi 350%.', 'Bagi kenaikannya dengan nilai awal, 2 mg/L.', 'perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%\nperubahan (%) = (9 − 2) / 2 × 100% = 350%')),
    langkah('Solusi punya batas',
      banding(['Tempat sampah terpilah di pasar', 'petrol', 'Murah dan cepat dipasang', 'Hanya berhasil kalau pedagangnya **disiplin**'], ['Instalasi pengolahan limbah', 'amber', 'Airnya disaring sebelum masuk sungai', 'Mahal dan perlu **dirawat terus**']),
      cek('Kincir air dipasang untuk menambah oksigen, tetapi limbah pasar tetap dibuang. Akibatnya…', ['BOD tetap tinggi, masalahnya belum selesai', 'Sungainya pulih selamanya', 'Limbahnya hilang'], 'Kincir mengobati gejalanya. Penyebabnya, bahan organik, tetap masuk.', 'Apakah kincir mengurangi sampah yang masuk?')),
    langkah('Ringkasan',
      lab('Periksa empat titik sungai dan uji BOD-nya, lalu susun rencana dengan dana terbatas.'),
      catat('Air baik: **pH 6,5 sampai 8,5**, **oksigen ≥ 6 mg/L**, **BOD ≤ 3 mg/L**. Harus ketiganya.', '**BOD** = oksigen yang dipakai bakteri untuk menguraikan bahan organik.', 'Sampah organik naik, BOD naik, oksigen turun, ikan berkurang.', 'Solusi yang baik mengatasi **penyebabnya**, dan setiap solusi punya keterbatasan.'))
  ],
  latihan: [
    pg('p7a', 1, 'Kertas indikator menunjukkan air parit berpH 4,5. Air itu bersifat…', ['Asam', 'Netral', 'Basa', 'Asin'], 'pH di bawah 7 asam, 7 netral, di atas 7 basa.'),
    pg('p7b', 1, 'Mana yang memenuhi semua syarat air baik?', ['Embung', 'Selokan', 'Kolam', 'Tidak ada'], 'Embung: pH 7,5, oksigen 6,8 mg/L, BOD 2 mg/L. Kolam oksigennya kurang dari 6 mg/L. Selokan gagal di ketiganya.', { tabel: [['Tempat', 'pH', 'Oksigen (mg/L)', 'BOD (mg/L)'], ['Embung', '7,5', '6,8', '2'], ['Kolam', '7,0', '5,5', '3'], ['Selokan', '5,9', '1,8', '14']], tabelPolos: true }),
    bs('p7c', 1, 'Air yang jernih pasti tidak tercemar.', false, 'Oksigen, pH, dan BOD tidak tampak oleh mata. Air jernih pun bisa tercemar.'),
    pasang('p7d', 1, 'Pasangkan bahan pencemar dengan sumbernya.', [['Sisa pupuk', 'sawah'], ['Sisa sayur dan ikan', 'pasar'], ['Air sabun', 'rumah tangga']], 'Tiap sumber memerlukan cara pencegahan yang berbeda.'),
    isi('p7e', 2, 'Oksigen terlarut turun dari 8 mg/L menjadi 3,6 mg/L. Turun berapa persen?', 55, '%', [], 'perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%\nperubahan (%) = (3,6 − 8) / 8 × 100% = −55%\nTanda minus artinya turun, jadi turun 55%.'),
    pg('p7f', 2, 'Sesudah warga berhenti membuang sampah dapur ke parit, BOD-nya turun dari 12 menjadi 3 mg/L. Oksigen terlarutnya paling mungkin…', ['Naik, karena bakterinya memakai lebih sedikit', 'Turun', 'Tetap', 'Menjadi nol'], 'Bahan organiknya berkurang, jadi bakteri pengurai memakai lebih sedikit oksigen.'),
    semua('p7g', 2, 'Pilih semua yang menurunkan BOD sungai.', ['Mengomposkan sisa sayur pasar', 'Mengolah limbah tahu sebelum dibuang'], ['Mengaduk air sungai dengan kincir', 'Menambah ikan'], 'BOD turun kalau bahan organik yang masuk berkurang. Kincir hanya menambah oksigen.'),
    pg('p7h', 2, 'Pupuk dari sawah masuk ke danau, ganggang tumbuh menutupi permukaannya, lalu banyak yang mati dan diuraikan. Akibatnya…', ['Oksigen turun dan ikan berkurang', 'Oksigen naik terus', 'Air menjadi asin', 'Ikan bertambah'], 'Penguraian ganggang yang mati menghabiskan oksigen. Peristiwa ini disebut eutrofikasi.'),
    pg('p7i', 2, 'Hewan air mana yang menjadi petunjuk bahwa sungainya bersih?', ['Larva capung batu yang hanya hidup di air beroksigen tinggi', 'Cacing merah yang tahan air kotor', 'Jentik nyamuk', 'Lalat'], 'Hewan yang tidak tahan pencemaran hanya ada di air bersih. Cacing merah justru banyak di air kotor.'),
    isi('p7j', 3, 'Sampel air berisi oksigen 8,2 mg/L. Sesudah 5 hari disimpan gelap, tersisa 3,7 mg/L. Berapa BOD-nya?', 4.5, 'mg/L', ['hari', '%'], 'BOD = oksigen awal − oksigen akhir\nBOD = 8,2 mg/L − 3,7 mg/L = 4,5 mg/L\nLebih dari 3 mg/L, jadi airnya tercemar bahan organik.'),
    pg('p7k', 3, 'Desa punya dana untuk satu tindakan. Data menunjukkan 80% bahan organiknya dari kandang ternak. Tindakan yang paling masuk akal…', ['Membuat penampung kotoran ternak menjadi biogas', 'Memasang papan "Jaga Kebersihan"', 'Menebar ikan baru', 'Mengecat jembatan'], 'Tangani penyumbang terbesarnya dulu. Biogas mengurangi kotoran yang masuk dan menghasilkan bahan bakar.'),
    baru('p7l', 1, r => { const a = r(70, 85) / 10, b = r(12, 65) / 10, d = Math.round((a - b) * 10) / 10; return isi('p7l', 1, `Oksigen dalam botol sampel ${angka(a)} mg/L. Sesudah 5 hari tersisa ${angka(b)} mg/L. Berapa BOD-nya?`, d, 'mg/L', ['hari', '%'], `BOD = oksigen awal − oksigen akhir\nBOD = ${angka(a)} mg/L − ${angka(b)} mg/L = ${angka(d)} mg/L`); }),
    baru('p7m', 2, r => { const [a, p] = pilih(r, [[8, 15], [8, 25], [8, 35], [8, 45], [7.5, 20], [7.5, 28], [7.5, 48], [7, 30], [7, 60]]), b = Math.round(a * (100 - p)) / 100; return isi('p7m', 2, `Oksigen terlarut di sebuah sungai turun dari ${angka(a)} mg/L menjadi ${angka(b)} mg/L. Turun berapa persen?`, p, '%', [], `perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%\nperubahan (%) = (${angka(b)} − ${angka(a)}) / ${angka(a)} × 100% = −${p}%\nTanda minus artinya turun, jadi turun ${p}%.`); }),
    baru('p7n', 2, r => { const g = r(0, 2), ph = g === 0 ? r(48, 61) / 10 : r(66, 79) / 10, o = g === 1 ? r(18, 55) / 10 : r(62, 79) / 10, b = g === 2 ? r(5, 13) : r(1, 3), N = ['pH-nya terlalu asam', 'Oksigennya kurang', 'BOD-nya terlalu tinggi']; return pg('p7n', 2, `Air sebuah parit: pH ${angka(ph)}, oksigen ${angka(o)} mg/L, BOD ${b} mg/L. Mengapa belum memenuhi syarat?`, [N[g], ...N.filter((_, i) => i !== g)], `Syaratnya pH 6,5 sampai 8,5, oksigen paling sedikit 6 mg/L, dan BOD paling banyak 3 mg/L.\n${N[g]}.`); })
  ]
};

// ═══ Pertemuan 8 ═══
const P8 = {
  menit: 13, tujuan: ['Menghitung dampak pengelolaan sampah', 'Merancang proyek dengan tujuan yang terukur'],
  langkah: [
    langkah('Tong sampah kelas',
      bicara(['box', 'Aku menimbang sampah kelas seminggu. Ternyata banyak sekali!', 'sedih'], ['bot', 'Sekarang kita punya angka. Dari angka, kita bisa membuat rencana.']),
      cek('Mengapa sampahnya perlu ditimbang sebelum membuat proyek?', ['Supaya bisa dibandingkan sebelum dan sesudahnya', 'Supaya tongnya bersih', 'Karena sampah itu berat'], 'Tanpa angka awal, kita hanya bisa bilang "rasanya berkurang".', 'Bagaimana cara membuktikan sampahnya memang berkurang?')),
    langkah('Bagian tiap jenis',
      teks('Contoh sebuah sekolah, sampah satu minggu: organik **48 kg**, plastik **20 kg**, kertas dan lainnya **12 kg**. Totalnya **80 kg**.'),
      contoh('Persentase organik', 'Berapa persen sampah organiknya?', [['persentase = banyak bagian / banyak semua × 100%', 'persentase organik = 48 / 80 × 100% = 60%']], 'Sampah organik 60%'),
      cekAngka('Berapa persen sampah plastiknya?', 25, '%', '20 / 80 × 100% = 25%.', 'Bagi 20 kg dengan totalnya, 80 kg.', 'persentase = banyak bagian / banyak semua × 100%\npersentase plastik = 20 / 80 × 100% = 25%')),
    langkah('Susun rencananya',
      alat('RencanaSampah', 'Atur berapa yang dikompos dan berapa yang disetor ke bank sampah.', { misi: { teks: 'Kurangi sampah yang dibuang tepat separuhnya.', hasil: 'Berkurang 40 kg dari 80 kg. Ada lebih dari satu cara mencapainya.' } }),
      teks('Mengomposkan sebagian organik lebih berpengaruh daripada mengumpulkan semua plastik, karena bagian organiknya paling besar.')),
    langkah('Hitung dampaknya',
      contoh('Kompos dan bank sampah', 'Dari 48 kg organik, 75% dikompos. Dari 20 kg plastik, 60% disetor. Berapa kg yang tidak dibuang?', [
        ['dikompos = persen × organik', 'dikompos = 75% × 48 kg = 36 kg'],
        ['disetor = persen × plastik', 'disetor = 60% × 20 kg = 12 kg'],
        ['', 'tidak dibuang = 36 kg + 12 kg = 48 kg', 'Itu 60% dari 80 kg.']
      ], '48 kg tidak jadi dibuang'),
      cekAngka('Bank sampah membeli plastik Rp2.200 per kg. Berapa rupiah hasil 15 kg?', 33000, 'rupiah', '15 × 2.200 = Rp33.000.', 'Kalikan massa dengan harga tiap kilogram.', 'hasil = massa × harga tiap kg\nhasil = 15 × 2.200 = 33.000 rupiah')),
    langkah('Tujuan yang terukur',
      banding(['Belum terukur', 'karang', '"Sekolah kita harus lebih bersih"', '"Mengurangi sampah sebanyak-banyaknya"'], ['Sudah terukur', 'petrol', '"Sampah plastik turun dari 20 kg menjadi 12 kg per minggu dalam 2 bulan"']),
      ingat('Tujuan yang terukur menyebut **apa**, **dari berapa ke berapa**, dan **sampai kapan**.'),
      cek('Tujuan mana yang terukur?', ['Kompos 30 kg per minggu sebelum akhir semester', 'Siswa lebih peduli lingkungan', 'Banyak pohon ditanam'], 'Ada benda, angka, dan batas waktunya.', 'Cari yang ada angka dan waktunya.')),
    langkah('Mulai dari mengurangi',
      teks('Urutan yang paling berpengaruh: **kurangi** dulu, lalu **pakai lagi**, baru **daur ulang**. Botol minum yang dibawa dari rumah mencegah sampah sebelum ada.'),
      cekLain({ ...urut('', 1, 'Urutkan dari yang paling mencegah sampah.', ['Membawa botol minum sendiri', 'Memakai ulang botol bekas untuk pot', 'Menyetor botol ke bank sampah', 'Membuang botol ke tong'], 'Mengurangi, memakai lagi, mendaur ulang, lalu membuang.'), ya: 'Mengurangi selalu lebih baik daripada mengolah yang sudah menjadi sampah.', tidak: 'Mana yang membuat sampahnya tidak pernah ada?' })),
    langkah('Ringkasan',
      catat('Timbang dulu, supaya hasilnya bisa **dibandingkan**.', '**persentase = banyak bagian / banyak semua × 100%**', 'Tangani dulu jenis sampah yang **bagiannya paling besar**.', 'Tujuan terukur: apa, dari berapa ke berapa, sampai kapan.', '**Kurangi, pakai lagi, daur ulang**, dengan urutan itu.'))
  ],
  latihan: [
    isi('p8a', 1, 'Kelas VII-3 menghasilkan 25 kg sampah, 9 kg di antaranya kertas. Berapa persen kertasnya?', 36, '%', [], 'persentase = banyak bagian / banyak semua × 100%\npersentase = 9 / 25 × 100% = 36%'),
    pg('p8b', 1, 'Yang paling cepat menjadi kompos adalah…', ['Kulit pisang dan daun', 'Botol plastik', 'Kaleng', 'Styrofoam'], 'Kulit pisang dan daun termasuk bahan organik yang mudah diuraikan.'),
    bs('p8c', 1, 'Mendaur ulang lebih baik daripada mencegah sampah.', false, 'Mendaur ulang tetap memerlukan energi dan air. Yang terbaik adalah tidak membuat sampahnya.'),
    pasang('p8d', 1, 'Pasangkan tindakan dengan jenisnya.', [['Menolak sedotan plastik', 'mengurangi'], ['Kaleng cat menjadi pot', 'memakai lagi'], ['Botol plastik dilebur menjadi ember', 'mendaur ulang']], 'Mengurangi mencegah sampah, memakai lagi memakai bendanya, mendaur ulang mengolah bahannya.'),
    isi('p8e', 2, 'Sampah plastik kantin turun dari 16 kg menjadi 10 kg per minggu. Turun berapa persen?', 37.5, '%', [], 'perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%\nperubahan (%) = (10 − 16) / 16 × 100% = −37,5%\nTanda minus artinya turun, jadi turun 37,5%.'),
    isi('p8f', 1, 'Dari 70 kg sampah organik, 80% dikompos. Berapa kg yang dikompos?', 56, 'kg', ['%', 'hari'], 'dikompos = persen × organik\ndikompos = 80% × 70 kg = 56 kg'),
    pg('p8g', 2, 'Sampah sekolah: organik 55%, plastik 25%, kertas 20%. Kalau hanya bisa memilih satu kegiatan, yang dampaknya paling besar…', ['Mengomposkan sampah organik', 'Menyetor plastik', 'Mengumpulkan kertas', 'Semuanya sama'], 'Bagian organik paling besar, jadi mengolahnya paling banyak mengurangi sampah.'),
    semua('p8h', 2, 'Pilih semua tujuan yang terukur.', ['Menanam 40 bibit sebelum 30 April', 'Sampah kelas turun 25% dalam sebulan'], ['Halaman menjadi asri', 'Semua orang sadar lingkungan'], 'Keduanya menyebut angka dan batas waktu, jadi bisa diperiksa tercapai atau tidak.'),
    pg('p8i', 2, 'Kelompokmu ingin membuktikan proyek komposnya berhasil. Data yang paling tepat dikumpulkan…', ['Massa sampah yang dibuang sebelum dan sesudah proyek', 'Banyaknya foto kegiatan', 'Pendapat ketua kelompok', 'Warna tempat komposnya'], 'Yang ingin dibuktikan adalah berkurangnya sampah, jadi itu yang harus ditimbang.'),
    isi('p8j', 3, 'Satu kelas membuang 6,5 kg sampah per minggu. Sekolah punya 14 kelas. Kira-kira berapa kg sampah seluruh kelas dalam 4 minggu?', 364, 'kg', ['kelas', 'minggu'], 'sampah seminggu = 6,5 kg × 14 = 91 kg\nsampah 4 minggu = 91 kg × 4 = 364 kg'),
    pg('p8k', 3, 'Sampah sekolah 60 kg per minggu, organiknya 35 kg. Kalau 80% organik dikompos, sampah yang dibuang tinggal…', ['32 kg', '28 kg', '12 kg', '48 kg'], 'dikompos = 80% × 35 kg = 28 kg\ndibuang = 60 kg − 28 kg = 32 kg'),
    baru('p8l', 1, r => { const t = pilih(r, [20, 25, 40, 50]), p = pilih(r, t === 25 ? [12, 24, 28, 44, 52] : t === 50 ? [18, 24, 38, 46, 54] : [15, 35, 45, 55, 65]), b = t * p / 100; return isi('p8l', 1, `Dari ${t} kg sampah, ${angka(b)} kg adalah ${pilih(r, ['kertas', 'plastik', 'sisa makanan'])}. Berapa persen?`, p, '%', [], `persentase = banyak bagian / banyak semua × 100%\npersentase = ${angka(b)} / ${t} × 100% = ${p}%`); }),
    baru('p8m', 2, r => { const m = r(6, 24), h = pilih(r, [1500, 1800, 2200, 2400, 3200]), w = r(2, 6); return isi('p8m', 2, `Bank sampah menerima ${m} kg botol plastik tiap minggu, dibeli Rp${angka(h)} per kg. Berapa rupiah hasilnya dalam ${w} minggu?`, m * h * w, 'rupiah', ['kg', 'minggu'], `hasil seminggu = ${m} × ${angka(h)} = ${angka(m * h)} rupiah\nhasil ${w} minggu = ${angka(m * h)} × ${w} = ${angka(m * h * w)} rupiah`); }),
    baru('p8n', 3, r => { const o = pilih(r, [20, 32, 36, 44, 52]), l = r(8, 28), p = pilih(r, [25, 50, 75]), k = o * p / 100; return isi('p8n', 3, `Sampah sekolah seminggu: organik ${o} kg dan lainnya ${l} kg. Kalau ${p}% organiknya dikompos, berapa kg yang tetap dibuang?`, o + l - k, 'kg', ['%', 'minggu'], `dikompos = ${p}% × ${o} kg = ${k} kg\ndibuang = ${o} kg + ${l} kg − ${k} kg = ${o + l - k} kg`); })
  ]
};

// ═══ Cek awal dan cek akhir: setara nomor demi nomor, dua soal tiap pertemuan ═══
const soalCek = (p, kunci, t, ...x) => ({ ...pg(kunci, t, ...x), p });
const cekAwal = [
  soalCek(1, 'a1', 1, 'Di tambak ada udang, ganggang, air payau, dan lumpur. Komponen abiotiknya…', ['Air payau dan lumpur', 'Udang dan ganggang', 'Ganggang dan lumpur', 'Udang dan air payau'], 'Air dan lumpur bukan makhluk hidup.'),
  soalCek(1, 'a2', 1, 'Semua kepiting bakau di sebuah muara membentuk…', ['Populasi', 'Komunitas', 'Ekosistem', 'Individu'], 'Satu jenis di satu tempat disebut populasi.'),
  soalCek(2, 'a3', 1, 'Lumut banyak di tembok utara yang lembap dan jarang di tembok yang kering. Faktor abiotik yang berpengaruh…', ['Kelembapan', 'Warna tembok', 'Banyaknya semut', 'Umur rumah'], 'Lumut memerlukan tempat yang lembap.'),
  soalCek(2, 'a4', 2, 'Untuk menguji pengaruh air pada pertumbuhan kangkung, yang dibedakan antarpot adalah…', ['Hanya banyak airnya', 'Air dan cahayanya', 'Jenis tanamannya', 'Semuanya'], 'Ubah satu faktor saja, supaya jelas penyebabnya.'),
  soalCek(3, 'a5', 1, 'Tali putri mengisap makanan dari tanaman teh. Interaksi ini…', ['Parasitisme', 'Mutualisme', 'Komensalisme', 'Kompetisi'], 'Tali putri untung, tanaman tehnya rugi.'),
  soalCek(3, 'a6', 2, 'Dua jenis tikus memakan biji yang sama. Jenis M bertambah, jenis N berkurang. Yang terjadi…', ['Kompetisi, M lebih unggul', 'M memangsa N', 'Mutualisme', 'Komensalisme'], 'Keduanya memperebutkan makanan yang sama.'),
  soalCek(4, 'a7', 1, rantai('Bayam', 'ulat', 'burung', 'kucing') + '. Konsumen tingkat II adalah…', ['Burung', 'Ulat', 'Bayam', 'Kucing'], 'Ulat konsumen I, burung konsumen II.'),
  soalCek(4, 'a8', 2, rantai('Rumput', 'kelinci', 'rubah') + '. Kalau rubah hilang, rumputnya…', ['Berkurang', 'Bertambah', 'Tetap', 'Berubah warna'], 'Kelinci bertambah dan memakan lebih banyak rumput.'),
  soalCek(5, 'a9', 1, 'Produsen menyimpan 52.000 kJ. Dengan aturan 10%, konsumen I menerima…', ['5.200 kJ', '520 kJ', '46.800 kJ', '520.000 kJ'], 'energi konsumen I = 10% × 52.000 kJ = 5.200 kJ'),
  soalCek(5, 'a10', 2, 'Produsen 25.000 kJ, konsumen I 3.500 kJ. Efisiensinya…', ['14%', '35%', '7%', '71%'], 'efisiensi = energi berikutnya / energi sebelumnya × 100%\nefisiensi = 3.500 / 25.000 × 100% = 14%'),
  soalCek(6, 'a11', 1, 'Uap air berubah menjadi titik-titik air di awan. Proses ini disebut…', ['Kondensasi', 'Evaporasi', 'Infiltrasi', 'Transpirasi'], 'Uap yang mendingin menjadi titik air disebut kondensasi.'),
  soalCek(6, 'a12', 2, '18 pohon masing-masing menyerap 20 kg CO₂ per tahun. Dalam setahun terserap…', ['360 kg', '38 kg', '180 kg', '900 kg'], 'CO₂ terserap = 18 × 20 kg = 360 kg'),
  soalCek(7, 'a13', 1, 'BOD air sungai tinggi. Artinya…', ['Banyak bahan organik yang diuraikan bakteri', 'Airnya sangat bersih', 'Oksigennya melimpah', 'Airnya asin'], 'Makin banyak bahan organik, makin banyak oksigen yang dipakai bakteri.'),
  soalCek(7, 'a14', 2, 'Oksigen terlarut turun dari 7,5 mg/L menjadi 4,5 mg/L. Penurunannya…', ['40%', '30%', '60%', '67%'], 'perubahan (%) = (4,5 − 7,5) / 7,5 × 100% = −40%\nTanda minus artinya turun.'),
  soalCek(8, 'a15', 1, 'Tujuan proyek yang terukur adalah…', ['Sampah plastik turun 5 kg per minggu sebelum Juni', 'Sekolah menjadi indah', 'Siswa rajin', 'Sampah jangan banyak'], 'Ada angka dan batas waktunya.'),
  soalCek(8, 'a16', 2, 'Dari 45 kg sampah organik, 60% dikompos. Yang dikompos…', ['27 kg', '18 kg', '60 kg', '15 kg'], 'dikompos = 60% × 45 kg = 27 kg')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Di gua ada kelelawar, jangkrik, batu kapur, dan air tetesan. Komponen abiotiknya…', ['Batu kapur dan air tetesan', 'Kelelawar dan jangkrik', 'Jangkrik dan batu kapur', 'Kelelawar dan air tetesan'], 'Batu dan air bukan makhluk hidup.'),
  soalCek(1, 'b2', 1, 'Ikan, udang, teratai, dan siput di sebuah kolam membentuk…', ['Komunitas', 'Populasi', 'Individu', 'Biosfer'], 'Beberapa jenis makhluk hidup di satu tempat disebut komunitas.'),
  soalCek(2, 'b3', 1, 'Ikan salmon hidup di air dingin dan mati di air 30 °C. Faktor abiotik yang membatasinya…', ['Suhu', 'Cahaya', 'Pemangsa', 'Warna air'], 'Suhu yang terlalu tinggi menghambat kegiatan tubuhnya.'),
  soalCek(2, 'b4', 2, 'Untuk menguji pengaruh cahaya pada kacang panjang, yang harus sama antarpot adalah…', ['Air, tanah, dan benihnya', 'Cahayanya', 'Tidak ada', 'Tinggi akhirnya'], 'Hanya cahaya yang dibedakan. Yang lain dibuat sama.'),
  soalCek(3, 'b5', 1, 'Kepiting pertapa menempati cangkang siput yang sudah kosong. Interaksi ini paling mirip…', ['Komensalisme', 'Parasitisme', 'Predasi', 'Kompetisi'], 'Kepiting untung. Siputnya sudah tidak ada, jadi tidak dirugikan.'),
  soalCek(3, 'b6', 2, 'Dua jenis burung memerlukan lubang pohon untuk bersarang, dan lubangnya terbatas. Jenis K bertambah, L berkurang. Yang terjadi…', ['Kompetisi, K lebih unggul', 'K memangsa L', 'Parasitisme', 'Mutualisme'], 'Keduanya memperebutkan lubang sarang.'),
  soalCek(4, 'b7', 1, rantai('Teh', 'wereng', 'laba-laba', 'cicak') + '. Konsumen tingkat II adalah…', ['Laba-laba', 'Wereng', 'Teh', 'Cicak'], 'Wereng konsumen I, laba-laba konsumen II.'),
  soalCek(4, 'b8', 2, rantai('Daun', 'jangkrik', 'kodok') + '. Kalau kodok hilang, daunnya…', ['Berkurang', 'Bertambah', 'Tetap', 'Menjadi pemangsa'], 'Jangkrik bertambah dan memakan lebih banyak daun.'),
  soalCek(5, 'b9', 1, 'Produsen menyimpan 68.000 kJ. Dengan aturan 10%, konsumen I menerima…', ['6.800 kJ', '680 kJ', '61.200 kJ', '680.000 kJ'], 'energi konsumen I = 10% × 68.000 kJ = 6.800 kJ'),
  soalCek(5, 'b10', 2, 'Produsen 32.000 kJ, konsumen I 3.840 kJ. Efisiensinya…', ['12%', '38%', '8%', '83%'], 'efisiensi = energi berikutnya / energi sebelumnya × 100%\nefisiensi = 3.840 / 32.000 × 100% = 12%'),
  soalCek(6, 'b11', 1, 'Air hujan masuk ke dalam tanah kebun. Proses ini disebut…', ['Infiltrasi', 'Kondensasi', 'Evaporasi', 'Presipitasi'], 'Meresapnya air ke dalam tanah disebut infiltrasi.'),
  soalCek(6, 'b12', 2, '27 pohon masing-masing menyerap 20 kg CO₂ per tahun. Dalam setahun terserap…', ['540 kg', '47 kg', '270 kg', '1.350 kg'], 'CO₂ terserap = 27 × 20 kg = 540 kg'),
  soalCek(7, 'b13', 1, 'Banyak sisa ikan dibuang ke sungai. Akibat pertamanya bagi air adalah…', ['BOD naik', 'BOD turun', 'Oksigen naik', 'Airnya membeku'], 'Bahan organik bertambah, jadi bakteri memakai lebih banyak oksigen untuk menguraikannya.'),
  soalCek(7, 'b14', 2, 'Oksigen terlarut turun dari 8 mg/L menjadi 5,2 mg/L. Penurunannya…', ['35%', '28%', '65%', '54%'], 'perubahan (%) = (5,2 − 8) / 8 × 100% = −35%\nTanda minus artinya turun.'),
  soalCek(8, 'b15', 1, 'Tujuan proyek yang terukur adalah…', ['Menghasilkan 20 kg kompos per minggu mulai Mei', 'Kelas tampak rapi', 'Lingkungan nyaman', 'Kompos dibuat banyak'], 'Ada angka dan waktunya.'),
  soalCek(8, 'b16', 2, 'Dari 75 kg sampah organik, 40% dikompos. Yang dikompos…', ['30 kg', '45 kg', '40 kg', '35 kg'], 'dikompos = 40% × 75 kg = 30 kg')
];

// ═══ Kartu ingat (ditambahkan di belakang 11 kartu topik ekologi) ═══
const kartu = [
  ['Biotik dan abiotik', 'Biotik makhluk hidup. Abiotik benda tak hidup: air, tanah, cahaya, suhu, udara.'],
  ['Urutan organisasi kehidupan', 'Individu, populasi, komunitas, ekosistem, bioma, biosfer.'],
  ['Kepadatan', 'Banyak individu dibagi luas. Contoh: 68 ekor / 4 m² = 17 ekor/m².'],
  ['Cacing suka tanah lembap', 'Karena bernapas lewat kulit yang harus tetap lembap.'],
  ['Percobaan yang adil', 'Ubah satu faktor saja, samakan yang lain.'],
  ['Predasi', 'Pemangsa memakan mangsanya. Contoh: elang dan ular.'],
  ['Parasit dan pemangsa', 'Parasit mengambil sedikit demi sedikit, inangnya tetap hidup. Pemangsa memakan mangsanya.'],
  ['Pemangsa hilang', 'Mangsanya bertambah, lalu makanan mangsa itu berkurang.'],
  ['Jaring makanan yang rumit', 'Lebih stabil, karena pemangsa punya pilihan makanan lain.'],
  ['Mundur satu tingkat trofik', 'Energinya dikali 10. Konsumen I 420 kJ, produsennya 4.200 kJ.'],
  ['90% energi ke mana?', 'Dipakai untuk bernapas dan bergerak, lalu lepas sebagai panas.'],
  ['Efisiensi', 'Energi berikutnya / energi sebelumnya × 100%.'],
  ['Evaporasi dan transpirasi', 'Evaporasi dari laut, danau, sungai. Transpirasi dari daun.'],
  ['Yang melepas CO₂', 'Pernapasan, pembusukan, dan pembakaran.'],
  ['Rhizobium', 'Bakteri di bintil akar kacang yang mengikat nitrogen dari udara.'],
  ['Zat dan energi', 'Zat berputar kembali. Energi mengalir satu arah.'],
  ['Syarat air baik', 'pH 6,5 sampai 8,5. Oksigen paling sedikit 6 mg/L. BOD paling banyak 3 mg/L.'],
  ['BOD', 'Oksigen yang dipakai bakteri untuk menguraikan bahan organik. Tinggi berarti tercemar.'],
  ['Urutan mengurangi sampah', 'Kurangi, pakai lagi, daur ulang.']
];

// ═══ Tanya Bot: pertanyaan yang paling sering. Pilihan pertama selalu yang benar, urutannya diacak saat ditampilkan ═══
const tanya = [
  { tanya: 'Apa bedanya populasi dan komunitas?', alur: [
    { bot: 'Di kandang ada 12 ayam saja. Ada berapa jenis hewan?', opsi: ['Satu jenis', 'Dua belas jenis'], ya: 'Satu jenis berarti populasi.', tidak: 'Ada 12 ekor, tetapi semuanya ayam.' },
    { bot: 'Sekarang bebek dan kambing ikut masuk. Gabungan semuanya…', opsi: ['Komunitas', 'Populasi'], ya: 'Beberapa populasi hidup bersama.', tidak: 'Jenisnya sudah lebih dari satu.' }
  ], tutup: 'Populasi satu jenis, komunitas beberapa jenis. Ditambah tanah, air, dan cahayanya, menjadi ekosistem.' },
  { tanya: 'Daun kering itu biotik atau abiotik?', alur: [
    { bot: 'Daun kering masih tumbuh dan bernapas?', opsi: ['Tidak', 'Masih'], ya: 'Betul, sudah mati.', tidak: 'Sel-selnya sudah mati, jadi tidak tumbuh lagi.' },
    { bot: 'Tetapi asalnya dari…', opsi: ['Makhluk hidup', 'Batuan'], ya: 'Karena itu disebut bahan organik.', tidak: 'Daun berasal dari pohon.' }
  ], tutup: 'Daun kering disebut bahan organik: sisa makhluk hidup. Di pengamatan petak, tulis sebagai sisa biotik supaya jelas.' },
  { tanya: 'Kenapa panah rantai makanan mengarah ke yang memakan?', alur: [
    { bot: 'Kamu makan sepiring nasi. Energinya pindah dari mana ke mana?', opsi: ['Dari nasi ke kamu', 'Dari kamu ke nasi'], ya: 'Nah, itulah arah panahnya.', tidak: 'Sesudah makan, siapa yang jadi bertenaga?' }
  ], tutup: 'Panah menunjukkan arah energi, dari yang dimakan ke yang memakan. Bukan "siapa memakan siapa" dari kiri.' },
  { tanya: 'Anggrek dan benalu sama-sama menempel. Kok namanya berbeda?', alur: [
    { bot: 'Anggrek mendapat air dari udara dan hujan. Pohonnya kehilangan sesuatu?', opsi: ['Tidak', 'Ya, makanannya'], ya: 'Jadi komensalisme.', tidak: 'Akar anggrek hanya menempel di kulit batang.' },
    { bot: 'Akar benalu menembus batang dan mengambil airnya. Pohonnya…', opsi: ['Rugi', 'Biasa saja'], ya: 'Jadi parasitisme.', tidak: 'Air dan mineralnya diambil, jadi pohonnya kekurangan.' }
  ], tutup: 'Yang menentukan akibatnya bagi pohon. Anggrek hanya menumpang, benalu mengambil.' },
  { tanya: 'Kalau ular berbahaya, kenapa tidak ditangkap semua saja?', alur: [
    { bot: 'Ular sawah paling banyak memakan…', opsi: ['Tikus', 'Padi'], ya: 'Tepat.', tidak: 'Ular pemakan daging, bukan tumbuhan.' },
    { bot: 'Tanpa ular, tikusnya…', opsi: ['Bertambah', 'Ikut hilang'], ya: 'Lalu padinya yang habis.', tidak: 'Tidak ada lagi yang memangsanya.' }
  ], tutup: 'Ular ikut menjaga panen. Yang dilakukan: jaga jarak, pakai sepatu bot, dan panggil orang yang ahli kalau ular masuk rumah.' },
  { tanya: 'Energi yang 90% itu hilang ke mana?', alur: [
    { bot: 'Sesudah berlari, badanmu terasa…', opsi: ['Hangat', 'Dingin'], ya: 'Itu energi yang lepas sebagai panas.', tidak: 'Coba lari di tempat satu menit.' },
    { bot: 'Panas itu bisa dimakan hewan lain?', opsi: ['Tidak', 'Bisa'], ya: 'Karena itu tidak ikut berpindah.', tidak: 'Panasnya menyebar ke udara, tidak tersimpan sebagai makanan.' }
  ], tutup: 'Dipakai untuk hidup, lalu lepas sebagai panas. Energinya tidak musnah, hanya tidak bisa dimakan lagi.' },
  { tanya: 'Kenapa 10% itu sama dengan dibagi 10?', alur: [
    { bot: '10% artinya 10 dari setiap…', opsi: ['100', '10'], ya: 'Betul, persen artinya per seratus.', tidak: 'Persen artinya per seratus.' },
    { bot: 'Jadi 10% dari 600 kJ adalah…', opsi: ['60 kJ', '6 kJ', '590 kJ'], ya: 'Sama dengan 600 dibagi 10.', tidak: '600 punya enam ratusan. Dari tiap ratusan ambil 10.' }
  ], tutup: '10 per 100 sama dengan 1 per 10. Jadi naik satu tingkat dibagi 10, mundur satu tingkat dikali 10.' },
  { tanya: 'BOD tinggi itu bagus atau jelek?', alur: [
    { bot: 'BOD mengukur oksigen yang…', opsi: ['Dihabiskan bakteri', 'Tersedia untuk ikan'], ya: 'Nah, dihabiskan.', tidak: 'Yang tersedia untuk ikan namanya oksigen terlarut.' },
    { bot: 'Kalau yang dihabiskan banyak, sisa untuk ikan…', opsi: ['Sedikit', 'Banyak'], ya: 'Jadi BOD tinggi jelek.', tidak: 'Oksigennya sudah terpakai bakteri.' }
  ], tutup: 'BOD tinggi berarti banyak kotoran organik. Yang bagus: oksigen terlarut tinggi, BOD rendah.' },
  { tanya: 'Tumbuhan bernapas juga? Bukannya fotosintesis?', alur: [
    { bot: 'Malam hari tidak ada cahaya. Fotosintesisnya…', opsi: ['Berhenti', 'Tetap jalan'], ya: 'Tetapi tumbuhannya tetap hidup.', tidak: 'Fotosintesis perlu cahaya.' },
    { bot: 'Supaya tetap hidup, sel tumbuhan harus…', opsi: ['Bernapas terus', 'Tidur total'], ya: 'Siang dan malam.', tidak: 'Sel yang berhenti bernapas akan mati.' }
  ], tutup: 'Tumbuhan melakukan keduanya. Bernapas siang malam, berfotosintesis hanya saat ada cahaya.' },
  { tanya: 'Kenapa air laut asin tapi hujannya tawar?', alur: [
    { bot: 'Air garam dijemur sampai kering. Garamnya…', opsi: ['Tertinggal', 'Ikut menguap'], ya: 'Hanya airnya yang menguap.', tidak: 'Coba di rumah. Ada bubuk putih yang tersisa.' }
  ], tutup: 'Yang menguap hanya airnya. Garam tertinggal di laut, jadi awan dan hujannya tawar.' }
];

export default {
  id: 'ipa7-6', pertemuan: [P1, P2, P3, P4, P5, P6, P7, P8], cekAwal, cekAkhir, kartu, tanya,
  alat: { PetakTemuan, TanggaOrganisasi, CacingLembap, UntungRugi, JaringSawah, AliranEnergi, JelajahAir, PohonMotor, KualitasAir, RencanaSampah }
};
