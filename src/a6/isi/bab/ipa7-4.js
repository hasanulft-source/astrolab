// IPA VII, Bab 4: Gerak dan Gaya. Isi permanen untuk siswa: materi enam pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Angkanya sengaja berbeda dari tugas T1 sampai T4 dan dari ulangan. Alat uji/isi-bab.mjs memeriksa hitungan dan kemiripannya.
import { DuaGrafik, DuaSkala, GasRem, HentiHitung, JalanGrafik, Lomba, PetaJarak } from '../../alat/gerak';
import { BusRem, LemariGesek, SalingDorong, TarikTambang, Timbang, TroliGaya } from '../../alat/gaya';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, gambar, gambarGrafik, grafik, ingat, isi, kira, lab, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, tiga, urut } from './susun';

const ANAK = ['Nisa', 'Haikal', 'Zahra', 'Fahri', 'Aulia', 'Rizki', 'Cut Meurah', 'Ilham'], bukan = (r, buat, tolak) => { let x; do x = buat(r); while (tolak(x)); return x; };

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 15, tujuan: ['Membedakan jarak dan perpindahan', 'Menghitung kelajuan rata-rata'],
  langkah: [
    langkah('Siapa yang lebih cepat?',
      bicara(['box', 'Aku lari 120 meter ke kantin. Bot cuma 80 meter. Jelas aku lebih cepat!', 'senang'], ['bot', 'Kamu memang lari lebih jauh. Lebih cepat? Belum tentu.']),
      cek('Supaya tahu siapa yang lebih cepat, apa lagi yang harus diketahui?', ['Lama larinya', 'Berat badannya', 'Lebar jalannya'], 'Lebih jauh tidak sama dengan lebih cepat. Kita perlu tahu waktunya juga. Nanti kita hitung.', 'Yang dibandingkan jarak tempuhnya dan berapa lama menempuhnya.')),
    langkah('Seberapa jauh?',
      teks('Kata **jauh** ternyata punya dua ukuran yang sering tertukar: **jarak** dan **perpindahan**. Coba lihat bedanya sendiri.'),
      alat('PetaJarak', 'Geser Box ke kanan dan ke kiri. Perhatikan dua angka di bawahnya.', { misi: { teks: 'Buat jaraknya 14 m, tetapi perpindahannya hanya 6 m.', hasil: 'Jarak 14 m, perpindahan 6 m. Box berbalik di tengah jalan.', jarak: 14, pindah: 6 } })),
    langkah('Jarak dan perpindahan',
      banding(['Jarak', 'petrol', 'Panjang **seluruh lintasan** yang dilalui', 'Tidak punya arah', 'Selama kamu bergerak, angkanya terus bertambah'], ['Perpindahan', 'amber', 'Garis lurus dari **titik awal** ke **titik akhir**', 'Selalu disebut beserta **arahnya**', 'Bisa 0 m walaupun kamu sudah capek']),
      cek('Sari berjalan dari rumah ke warung sejauh 150 m, lalu pulang lagi ke rumah. Perpindahan Sari…', ['0 m', '150 m', '300 m'], 'Titik akhirnya sama dengan titik awalnya, jadi perpindahannya 0 m. Jaraknya tetap 300 m.', 'Lihat titik awal dan titik akhirnya saja. Sari berhenti di mana?')),
    langkah('Berbalik di tengah jalan',
      contoh('Helm yang jatuh', 'Nisa bersepeda 90 m ke utara, lalu berbalik 35 m ke selatan mengambil helmnya yang jatuh. Berapa jarak dan perpindahannya?', [
        ['jarak = lintasan 1 + lintasan 2', 'jarak = 90 m + 35 m = 125 m', 'Jarak menghitung semua lintasan, ke mana pun arahnya.'],
        ['perpindahan = posisi akhir − posisi awal', 'perpindahan = 55 m − 0 m = 55 m', 'Dari 90 m, Nisa mundur 35 m, jadi ia berhenti 55 m di utara titik awal.']
      ], 'Jarak 125 m, perpindahan 55 m ke utara')),
    langkah('Sekarang, seberapa cepat',
      teks('**Kelajuan** memberi tahu seberapa jauh benda bergerak **setiap satu satuan waktu**. Kelajuan 3 m/s artinya setiap 1 sekon bergerak 3 m.'),
      alat('Lomba', 'Tekan Mulai, lalu catat jarak dan waktu keduanya.', {}, true),
      rumus('v = s / t', ['v', 'kelajuan', 'm/s atau km/jam'], ['s', 'jarak', 'm atau km'], ['t', 'waktu', 's atau jam']),
      cekAngka('Box menempuh 120 m dalam 80 s. Berapa kelajuannya?', 1.5, 'm/s', 'Kelajuan Bot 80 m / 40 s = 2 m/s. Ternyata **Bot lebih cepat**, walaupun jaraknya lebih pendek.', 'Jarak dibagi waktu: 120 m / 80 s.', 'v = s / t\nv = 120 m / 80 s = 1,5 m/s\nBot 80 m / 40 s = 2 m/s, jadi Bot lebih cepat.')),
    langkah('Waktu berhenti ikut dihitung',
      teks('Dalam 80 s itu, Box sempat berhenti 20 s karena uangnya jatuh. Waktu itu tetap dihitung, sebab yang kita cari **kelajuan rata-rata** seluruh perjalanan.'),
      rumus('kelajuan rata-rata = jarak total / waktu total'),
      alat('HentiHitung', 'Labi-labi menempuh 12 km. Ubah lama berhentinya, lihat apa yang terjadi pada kelajuan rata-ratanya.', { misi: { teks: 'Tanpa berhenti, rata-ratanya 30 km/jam. Berapa menit berhentinya supaya tinggal separuh?', hasil: 'Berhenti 24 menit. Waktunya jadi dua kali, kelajuan rata-ratanya jadi separuh.', x: 24 } })),
    langkah('Hitung perjalanan Haikal',
      contoh('Bersepeda ke Ulee Lheue', 'Haikal menempuh 8 km dalam 0,6 jam, beristirahat 0,2 jam, lalu menempuh 4 km lagi dalam 0,2 jam. Berapa kelajuan rata-ratanya?', [
        ['jarak total = jarak 1 + jarak 2', 'jarak total = 8 km + 4 km = 12 km', 'Waktu beristirahat, jaraknya tidak bertambah.'],
        ['waktu total = waktu jalan + waktu berhenti', 'waktu total = 0,6 jam + 0,2 jam + 0,2 jam = 1 jam', 'Waktu istirahat tetap masuk.'],
        ['v = jarak total / waktu total', 'v = 12 km / 1 jam = 12 km/jam']
      ], 'Kelajuan rata-rata 12 km/jam'),
      awas('Jangan merata-ratakan kelajuannya. Selalu **jarak total dibagi waktu total**.'),
      cek('Ibu naik becak 6 km dalam 10 menit, berhenti 5 menit di pasar, lalu 3 km lagi dalam 5 menit. Waktu total untuk menghitung kelajuan rata-ratanya…', ['20 menit', '15 menit', '10 menit'], '10 + 5 + 5 = 20 menit. Berhentinya ikut dihitung.', 'Jumlahkan semua waktunya, termasuk waktu berhenti.')),
    langkah('Ringkasan',
      catat('**Jarak** = panjang seluruh lintasan. Tidak punya arah.', '**Perpindahan** = garis lurus dari titik awal ke titik akhir, disebut arahnya. Kembali ke titik awal berarti 0 m.', '**v = s / t**. Satuannya m/s atau km/jam.', '**Kelajuan rata-rata** = jarak total / waktu total. Waktu berhenti ikut dihitung.'))
  ],
  latihan: [
    pg('p1a', 1, 'Andi berjalan 45 m ke timur, lalu berbalik 15 m ke barat. Jarak dan perpindahan Andi adalah…', ['60 m dan 30 m ke timur', '30 m dan 60 m ke timur', '60 m dan 60 m ke timur', '30 m dan 30 m ke barat'], 'jarak = lintasan 1 + lintasan 2\njarak = 45 m + 15 m = 60 m\nAndi berhenti 45 m − 15 m = 30 m di timur titik awal, jadi perpindahannya 30 m ke timur.'),
    bs('p1b', 1, 'Perpindahan sebuah benda bisa lebih besar daripada jarak yang ditempuhnya.', false, 'Perpindahan paling besar sama dengan jaraknya, yaitu saat benda bergerak lurus tanpa berbalik. Tidak pernah lebih.'),
    pg('p1c', 1, 'Aulia berlari 5 putaran mengelilingi taman yang kelilingnya 150 m dan berhenti tepat di tempat ia mulai. Jarak dan perpindahannya adalah…', ['750 m dan 0 m', '150 m dan 0 m', '750 m dan 750 m', '0 m dan 750 m'], 'jarak = banyak putaran × keliling\njarak = 5 × 150 m = 750 m\nTitik akhirnya sama dengan titik awal, jadi perpindahannya 0 m.'),
    isi('p1d', 1, 'Kapal nelayan menempuh 36 km dalam 3 jam. Berapa kelajuan rata-ratanya?', 12, 'km/jam', ['m/s', 'km'], 'v = s / t\nv = 36 km / 3 jam = 12 km/jam'),
    isi('p1e', 1, 'Seekor semut berjalan 90 cm dalam 45 s. Berapa kelajuannya?', 2, 'cm/s', ['m/s', 'cm'], 'v = s / t\nv = 90 cm / 45 s = 2 cm/s'),
    pg('p1f', 2, 'Tiga anak berlari di lapangan. Siapa yang paling cepat?', ['Bima', 'Aulia', 'Cici', 'Ketiganya sama cepat'], 'v = s / t\nAulia 200 m / 50 s = 4 m/s\nBima 150 m / 30 s = 5 m/s\nCici 240 m / 80 s = 3 m/s\nBima paling cepat, walaupun jaraknya paling pendek.', { tabel: [['Nama', 'Jarak (m)', 'Waktu (s)'], ['Aulia', '200', '50'], ['Bima', '150', '30'], ['Cici', '240', '80']], tabelPolos: true }),
    isi('p1g', 3, 'Mobil menempuh 45 km dalam 0,75 jam, berhenti 0,25 jam, lalu menempuh 15 km dalam 0,5 jam. Berapa kelajuan rata-ratanya?', 40, 'km/jam', ['m/s', 'km'], 'jarak total = jarak 1 + jarak 2\njarak total = 45 km + 15 km = 60 km\nwaktu total = waktu jalan + waktu berhenti\nwaktu total = 0,75 jam + 0,25 jam + 0,5 jam = 1,5 jam\nv = jarak total / waktu total\nv = 60 km / 1,5 jam = 40 km/jam'),
    semua('p1h', 2, 'Pilih semua pernyataan yang benar tentang jarak dan perpindahan.', ['Perpindahan selalu disertai arah', 'Kembali ke titik awal membuat perpindahannya nol', 'Keduanya sama besar kalau benda bergerak lurus tanpa berbalik'], ['Jarak berkurang saat kita berbalik arah'], 'Jarak tidak pernah berkurang. Saat berbalik, lintasannya justru bertambah panjang.'),
    urut('p1i', 2, 'Urutkan dari yang paling lambat.', ['Kura-kura, 1 m dalam 10 s', 'Pejalan kaki, 30 m dalam 25 s', 'Ayam, 6 m dalam 3 s', 'Kucing, 40 m dalam 5 s'], 'v = s / t\nKura-kura 0,1 m/s, pejalan kaki 1,2 m/s, ayam 2 m/s, dan kucing 8 m/s.'),
    pasang('p1j', 2, 'Pasangkan perjalanan dengan kelajuannya.', [['40 m dalam 8 s', '5 m/s'], ['90 m dalam 10 s', '9 m/s'], ['36 m dalam 12 s', '3 m/s']], 'v = s / t\n40 m / 8 s = 5 m/s\n90 m / 10 s = 9 m/s\n36 m / 12 s = 3 m/s'),
    pg('p1k', 2, 'Angkot A dan angkot B menempuh jarak yang sama. A tiba dalam 20 menit, B dalam 30 menit. Pernyataan yang tepat adalah…', ['Kelajuan rata-rata A lebih besar', 'Kelajuan rata-rata B lebih besar', 'Kelajuan rata-ratanya sama', 'Perpindahan A lebih besar'], 'Jaraknya sama, waktu A lebih singkat. Makin singkat waktunya, makin besar kelajuannya.'),
    baru('p1l', 1, r => { const { v, t } = bukan(r, r => ({ v: r(2, 9), t: r(3, 12) * 5 }), ({ v, t }) => v * t === 120 || v * t === 300), n = pilih(r, ANAK); return isi('p1l', 1, `${n} bersepeda sejauh ${angka(v * t)} m dalam waktu ${t} s. Berapa kelajuannya?`, v, 'm/s', ['km/jam', 'm'], `v = s / t\nv = ${angka(v * t)} m / ${t} s = ${v} m/s`); }),
    baru('p1m', 2, r => { const { a, b } = bukan(r, r => ({ a: r(6, 18) * 5, b: r(1, 5) * 5 }), ({ a, b }) => a <= b || (a === 50 && b === 20)), [z] = pilih(r, [['utara'], ['timur'], ['barat'], ['selatan']]), n = pilih(r, ANAK); return isi('p1m', 2, `${n} berjalan ${a} m ke ${z}, lalu berbalik arah sejauh ${b} m. Berapa besar perpindahannya?`, a - b, 'm', ['m/s', 's'], `perpindahan = posisi akhir − posisi awal\nperpindahan = (${a} m − ${b} m) − 0 m = ${a - b} m\nArahnya ke ${z}. Jaraknya ${a} m + ${b} m = ${a + b} m.`); }),
    baru('p1n', 3, r => { const [t1, th, t2] = pilih(r, [[0.5, 0.5, 1], [1, 0.5, 0.5], [1.5, 0.5, 1], [0.8, 0.2, 1]]), T = t1 + th + t2, v = bukan(r, r => r(4, 12) * 5, x => x === 30), s = Math.round(v * T * 10) / 10, s1 = Math.round(s * 0.6), s2 = Math.round((s - s1) * 10) / 10; return isi('p1n', 3, `Minibus menempuh ${angka(s1)} km dalam ${angka(t1)} jam, berhenti ${angka(th)} jam, lalu menempuh ${angka(s2)} km dalam ${angka(t2)} jam. Berapa kelajuan rata-ratanya?`, v, 'km/jam', ['m/s', 'km'], `jarak total = jarak 1 + jarak 2\njarak total = ${angka(s1)} km + ${angka(s2)} km = ${angka(s)} km\nwaktu total = waktu jalan + waktu berhenti\nwaktu total = ${angka(t1)} jam + ${angka(th)} jam + ${angka(t2)} jam = ${angka(T)} jam\nv = jarak total / waktu total\nv = ${angka(s)} km / ${angka(T)} jam = ${v} km/jam`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 12, tujuan: ['Mengubah km/jam dan m/menit ke m/s', 'Membandingkan kelajuan dengan satuan yang sama'],
  langkah: [
    langkah('63 lawan 19',
      bicara(['box', 'Motor Bang Din 63 km/jam. Kuda pacu 19 m/s. Jelas 63 lebih besar dari 19. Motornya menang!', 'senang'], ['bot', 'Coba lihat lagi satuannya.']),
      cek('Adil tidak, membandingkan 63 dan 19 begitu saja?', ['Tidak adil, satuannya berbeda', 'Adil, keduanya sama-sama kelajuan'], 'Seperti membandingkan 63 cm dengan 19 m. Angkanya lebih besar, bendanya belum tentu.', 'Bayangkan 63 cm dan 19 m. Mana yang lebih panjang?')),
    langkah('Satu kelajuan, dua angka',
      teks('Kelajuan yang sama bisa ditulis dengan dua angka, tergantung satuannya. Garis kuning di tengah menunjuk kelajuan yang **sama** di dua skala.'),
      alat('DuaSkala', 'Geser skalanya ke kiri dan ke kanan.', { misi: { teks: 'Cari 45 km/jam di skala atas. Berapa m/s di skala bawah?', hasil: '45 km/jam sama dengan 12,5 m/s.', v: 12.5 } })),
    langkah('Dari mana angka 3,6?',
      teks('1 km sama dengan **1.000 m**. 1 jam sama dengan 60 menit, tiap menit 60 s, jadi 1 jam sama dengan **3.600 s**.'),
      contoh('Membongkar km/jam', 'Berapa m/s kelajuan 1 km/jam?', [
        ['1 km/jam = 1.000 m / 3.600 s', '1 km/jam = 1 / 3,6 m/s', '1.000 dan 3.600 sama-sama dibagi 1.000.']
      ], 'km/jam ke m/s dibagi 3,6'),
      ingat('**km/jam ke m/s dibagi 3,6.** Kebalikannya, m/s ke km/jam **dikali 3,6**.')),
    langkah('Coba ke m/s',
      contoh('Bus antarkota', 'Sebuah bus melaju 81 km/jam. Berapa m/s?', [['v (m/s) = v (km/jam) / 3,6', 'v = 81 / 3,6 = 22,5 m/s']], '81 km/jam = 22,5 m/s'),
      cekAngka('Sekarang motor Bang Din. Berapa m/s kelajuan 63 km/jam?', 17.5, 'm/s', 'Motornya 17,5 m/s, kuda pacunya 19 m/s. **Kudanya lebih cepat** 1,5 m/s.', 'Dari km/jam ke m/s dibagi 3,6. Hitung 63 / 3,6.', 'v (m/s) = v (km/jam) / 3,6\nv = 63 / 3,6 = 17,5 m/s\nKuda pacu 19 m/s, jadi kudanya lebih cepat 1,5 m/s.')),
    langkah('Kembali ke km/jam',
      contoh('Angin di pantai', 'Angin di Pantai Lampuuk bertiup 12 m/s. Berapa km/jam?', [['v (km/jam) = v (m/s) × 3,6', 'v = 12 × 3,6 = 43,2 km/jam']], '12 m/s = 43,2 km/jam'),
      ingat('Untuk kelajuan yang sama, angka dalam km/jam **selalu lebih besar** daripada angka dalam m/s. Kalau hasilmu sebaliknya, arahnya terbalik.', 'Cara mengecek.'),
      cek('Budi menulis 6 m/s = 1,67 km/jam. Menurutmu…', ['Terbalik, harusnya dikali 3,6', 'Sudah betul', 'Harusnya dibagi 60'], '6 × 3,6 = 21,6 km/jam. Angka km/jam memang harus lebih besar.', 'Angka km/jam harus lebih besar atau lebih kecil daripada angka m/s?')),
    langkah('Meter per menit',
      teks('Yang ini lebih mudah. Satu menit sama dengan 60 s, jadi m/menit ke m/s tinggal **dibagi 60**.'),
      contoh('Jalan ke sekolah', 'Putri berjalan 84 m setiap menit. Berapa m/s?', [['v (m/s) = v (m/menit) / 60', 'v = 84 / 60 = 1,4 m/s']], '84 m/menit = 1,4 m/s'),
      cekAngka('Perahu motor bergerak 420 m/menit. Berapa m/s?', 7, 'm/s', '420 / 60 = 7 m/s.', 'Satu menit 60 s. Bagi 420 dengan 60.', 'v (m/s) = v (m/menit) / 60\nv = 420 / 60 = 7 m/s')),
    langkah('Siapa paling cepat?',
      teks('Untuk mengurutkan, samakan dulu semuanya ke m/s. Baru dibandingkan.'),
      cekLain({ ...urut('', 2, 'Urutkan dari yang paling cepat.', ['Burung merpati, 20 m/s', 'Mobil bak, 63 km/jam', 'Anjing, 660 m/menit'], 'Merpati 20 m/s\nMobil bak 63 / 3,6 = 17,5 m/s\nAnjing 660 / 60 = 11 m/s'), ya: 'Merpati 20 m/s, mobil bak 17,5 m/s, anjing 11 m/s.', tidak: 'Ubah dulu 63 km/jam dan 660 m/menit ke m/s.' })),
    langkah('Ringkasan',
      catat('Kelajuan hanya boleh dibandingkan kalau **satuannya sama**.', 'km/jam ke m/s: **dibagi 3,6**. m/s ke km/jam: **dikali 3,6**.', 'm/menit ke m/s: **dibagi 60**.', 'Cara mengecek: angka km/jam selalu lebih besar daripada angka m/s.'))
  ],
  latihan: [
    isi('p2a', 1, 'Sepeda listrik melaju 27 km/jam. Berapa m/s?', 7.5, 'm/s', ['km/jam', 'm/menit'], 'v (m/s) = v (km/jam) / 3,6\nv = 27 / 3,6 = 7,5 m/s'),
    isi('p2b', 1, 'Kereta melaju 126 km/jam. Berapa m/s?', 35, 'm/s', ['km/jam', 'm/menit'], 'v (m/s) = v (km/jam) / 3,6\nv = 126 / 3,6 = 35 m/s'),
    isi('p2c', 1, 'Seekor kucing berlari 11 m/s. Berapa km/jam?', 39.6, 'km/jam', ['m/s', 'm/menit'], 'v (km/jam) = v (m/s) × 3,6\nv = 11 × 3,6 = 39,6 km/jam', 0.05),
    pg('p2d', 1, 'Kelajuan 2,5 m/s sama dengan…', ['9 km/jam', '0,69 km/jam', '25 km/jam', '150 km/jam'], 'v (km/jam) = v (m/s) × 3,6\nv = 2,5 × 3,6 = 9 km/jam'),
    isi('p2e', 1, 'Seorang anak berlari kecil 150 m setiap menit. Berapa m/s?', 2.5, 'm/s', ['km/jam', 'm/menit'], 'v (m/s) = v (m/menit) / 60\nv = 150 / 60 = 2,5 m/s'),
    bs('p2f', 2, 'Kelajuan 40 km/jam lebih besar daripada 12 m/s.', false, 'v (km/jam) = v (m/s) × 3,6\nv = 12 × 3,6 = 43,2 km/jam\nJadi 12 m/s sedikit lebih cepat.'),
    pasang('p2g', 2, 'Pasangkan kelajuan yang sama.', [['45 km/jam', '12,5 m/s'], ['9 km/jam', '2,5 m/s'], ['81 km/jam', '22,5 m/s']], 'Semuanya dibagi 3,6.\n45 / 3,6 = 12,5\n9 / 3,6 = 2,5\n81 / 3,6 = 22,5'),
    urut('p2h', 3, 'Urutkan dari yang paling lambat.', ['Sepeda, 240 m/menit', 'Perahu, 27 km/jam', 'Kucing, 8 m/s', 'Motor, 45 km/jam'], 'Samakan ke m/s: sepeda 240 / 60 = 4 m/s, perahu 27 / 3,6 = 7,5 m/s, kucing 8 m/s, motor 45 / 3,6 = 12,5 m/s.'),
    semua('p2i', 3, 'Pilih semua yang nilainya sama dengan 12,5 m/s.', ['45 km/jam', '750 m/menit'], ['3,47 km/jam', '125 m/menit'], '12,5 × 3,6 = 45 km/jam\n12,5 × 60 = 750 m/menit'),
    pg('p2j', 3, 'Rambu di depan sekolah bertuliskan 30 km/jam. Sebuah motor melaju 9 m/s. Motor itu…', ['Melanggar, 9 m/s sama dengan 32,4 km/jam', 'Tidak melanggar, 9 lebih kecil dari 30', 'Tidak melanggar, 9 m/s sama dengan 2,5 km/jam', 'Tidak bisa ditentukan'], 'v (km/jam) = v (m/s) × 3,6\nv = 9 × 3,6 = 32,4 km/jam\nBatasnya 30 km/jam, jadi motornya terlalu cepat.'),
    kira('p2k', 2, 'Tanpa kalkulator, 100 km/jam itu kira-kira berapa m/s?', 28, 'm/s', { maks: 100 }, 'v (m/s) = v (km/jam) / 3,6\nv = 100 / 3,6 = 27,8 m/s\nCara cepat: bagi 4 dulu dapat 25, lalu tambah sedikit.'),
    baru('p2l', 1, r => { const [b, maks] = pilih(r, [['Sebuah truk', 9], ['Sebuah kereta', 13], ['Seekor elang yang menukik', 18], ['Sebuah mobil pikap', 11]]), n = bukan(r, r => r(3, maks), x => [4, 5, 6, 8, 10, 12].includes(x)), km = n * 9, v = n * 2.5; return isi('p2l', 1, `${b} melaju ${km} km/jam. Berapa m/s?`, v, 'm/s', ['km/jam', 'm/menit'], `v (m/s) = v (km/jam) / 3,6\nv = ${km} / 3,6 = ${angka(v)} m/s`); }),
    baru('p2m', 2, r => { const [b, maks] = pilih(r, [['Seekor kuda', 19], ['Sebuah perahu cepat', 24], ['Seekor kijang', 22], ['Angin kencang', 19]]), v = bukan(r, r => r(b === 'Angin kencang' ? 11 : 3, maks), x => [5, 8, 10, 15, 20, 25].includes(x)); return isi('p2m', 2, `${b} bergerak ${v} m/s. Berapa km/jam?`, Math.round(v * 36) / 10, 'km/jam', ['m/s', 'm/menit'], `v (km/jam) = v (m/s) × 3,6\nv = ${v} × 3,6 = ${angka(v * 3.6, 1)} km/jam`, 0.05); }),
    baru('p2n', 1, r => { const [b, min, maks] = pilih(r, [[pilih(r, ANAK) + ' naik sepeda dan', 2, 8], ['Sebuah perahu motor', 3, 13], ['Sebuah sepeda motor', 7, 16]]), n = bukan(r, r => r(min, maks), x => [5, 6, 9, 15].includes(x)), m = n * 60; return isi('p2n', 1, `${b} menempuh ${angka(m)} m setiap menit. Berapa m/s?`, n, 'm/s', ['km/jam', 'm/menit'], `v (m/s) = v (m/menit) / 60\nv = ${angka(m)} / 60 = ${n} m/s`); })
  ]
};

// ═══ Pertemuan 3 ═══
const G3 = { y: 'jarak (m)', xMaks: 10, yMaks: 12, xTiap: 2, yTiap: 2 };
const P3 = {
  menit: 16, tujuan: ['Membaca dan menggambar grafik jarak terhadap waktu', 'Menghitung jarak dengan s = v × t'],
  langkah: [
    langkah('Bot mencatat, Box berjalan',
      teks('Box berjalan di koridor dengan langkah yang sama terus. Setiap 2 s, Bot mencatat sudah berapa meter.'),
      tabel([['Waktu (s)', 0, 2, 4, 6, 8, 10], ['Jarak (m)', 0, 3, 6, 9, 12, 15]]),
      cekAngka('Setiap 2 s, jarak Box bertambah berapa meter?', 3, 'm', 'Selalu 3 m. Artinya kelajuannya tetap: 3 m / 2 s = 1,5 m/s.', 'Bandingkan dua angka yang bersebelahan di baris jarak.', 'pertambahan jarak = 6 m − 3 m = 3 m\nDi selang yang lain pun hasilnya 3 m.')),
    langkah('Gerak lurus beraturan',
      teks('Gerak pada lintasan **lurus** dengan kecepatan **tetap** disebut **gerak lurus beraturan** atau **GLB**. Cirinya, dalam selang waktu yang sama jaraknya bertambah sama besar.'),
      ingat('**Kelajuan** dihitung dari jarak dan tidak punya arah. **Kecepatan** dihitung dari perpindahan, jadi punya arah. Untuk gerak lurus tanpa berbalik, besarnya sama.', 'Kelajuan atau kecepatan?'),
      alat('JalanGrafik', 'Pilih cara berjalan Box, tekan Mulai jalan, lalu ganti caranya sambil jalan.', { misi: { teks: 'Buat garis yang naik, lalu mendatar, lalu naik lagi.', hasil: 'Garis mendatar muncul saat Box diam. Jaraknya tidak bertambah.', gagal: 'Mulai dengan berjalan, tekan Diam di tengah, lalu jalan lagi.' } })),
    langkah('Cara membaca garisnya',
      tiga('jarak', ['naik', 'Miring lurus', 'Kecepatan tetap (GLB)', 'petrol'], ['datar', 'Mendatar', 'Diam', 'amber'], ['lengkung', 'Melengkung naik', 'Makin cepat', 'karang']),
      grafik({ ...G3, garis: [{ p: [[0, 0], [4, 8], [7, 8], [10, 11]], w: 'petrol' }], label: 'Grafik naik dari 0 sampai 4 sekon, mendatar sampai 7 sekon, lalu naik lagi' }),
      cek('Lihat grafik di atas. Apa yang terjadi antara 4 s dan 7 s?', ['Bendanya diam', 'Bendanya bergerak dengan kecepatan tetap', 'Bendanya berjalan mundur'], 'Selama 3 s itu jaraknya tetap 8 m. Bendanya tidak ke mana-mana.', 'Antara 4 s dan 7 s, apakah jaraknya bertambah?')),
    langkah('Makin curam, makin cepat',
      grafik({ ...G3, garis: [{ p: [[0, 0], [4, 10]], w: 'petrol', nama: 'A' }, { p: [[0, 0], [8, 12]], w: 'karang', nama: 'B' }], label: 'Garis A melewati 4 sekon dan 10 meter. Garis B melewati 8 sekon dan 12 meter' }),
      contoh('Kelajuan dari grafik', 'Garis A melewati titik (0 s, 0 m) dan (4 s, 10 m). Berapa kelajuannya?', [['v = pertambahan jarak / pertambahan waktu', 'v = (10 m − 0 m) / (4 s − 0 s) = 2,5 m/s']], 'Kelajuan A 2,5 m/s'),
      cekAngka('Garis B melewati (0 s, 0 m) dan (8 s, 12 m). Berapa kelajuannya?', 1.5, 'm/s', 'A 2,5 m/s dan B 1,5 m/s. Garis yang lebih **curam** memang lebih cepat.', 'Pertambahan jaraknya 12 m, pertambahan waktunya 8 s.', 'v = pertambahan jarak / pertambahan waktu\nv = 12 m / 8 s = 1,5 m/s')),
    langkah('Mencari jaraknya',
      contoh('Membalik rumus', 'Kelajuannya tetap dan waktunya diketahui. Bagaimana mencari jaraknya?', [['v = s / t', 'v × t = s', 'Kedua ruas dikali t.']], 's = v × t'),
      contoh('Kapal cepat ke Balohan', 'Kapal melaju tetap 13 m/s selama 5 menit. Berapa jarak yang ditempuh?', [
        ['t (s) = t (menit) × 60', 't = 5 × 60 = 300 s', 'Kelajuannya dalam m/s, jadi waktunya harus dalam sekon.'],
        ['s = v × t', 's = 13 m/s × 300 s = 3.900 m']
      ], '3.900 m, sama dengan 3,9 km'),
      awas('Samakan satuannya dulu. m/s berpasangan dengan **sekon**, km/jam berpasangan dengan **jam**.')),
    langkah('Gambar grafiknya',
      cekLain({ ...gambar('', 2, 'Rini bersepeda dengan kelajuan tetap 4 m/s. Tarik tiap titik ke jaraknya.', [[0, 0], [1, 4], [2, 8], [3, 12], [4, 16]], { y: 'Jarak (m)', langkah: 2, maks: 20 }, 's = v × t\nTiap 1 s jaraknya bertambah 4 m: 0, 4, 8, 12, 16 m.'), ya: 'Titik-titiknya membentuk garis lurus miring, tanda GLB.', tidak: 'Tiap 1 s jaraknya bertambah 4 m. Mulai dari 0 m.' })),
    langkah('Tiru grafiknya',
      teks('Garis kuning ini dibuat Bot. Bacalah dulu: kapan pelan, kapan diam, kapan cepat? Lalu suruh Box menirunya.'),
      alat('JalanGrafik', 'Pilih cara berjalan yang pertama, tekan Mulai jalan, lalu ganti di waktu yang tepat.', { target: [[0, 0], [4, 4], [6, 4], [10, 12]], misi: { teks: 'Ikuti garis kuning sampai 10 s.', hasil: 'Pelan 4 s, diam 2 s, cepat 4 s. Kamu sudah bisa membaca grafik.', gagal: 'Landai berarti pelan, mendatar berarti diam, curam berarti cepat.' } })),
    langkah('Kalau garisnya melengkung',
      teks('Kadang jaraknya bertambah **makin banyak** tiap sekon. Garisnya melengkung ke atas, artinya kecepatannya berubah.'),
      tabel([['Waktu (s)', 0, 1, 2, 3, 4], ['Jarak (m)', 0, 2, 8, 18, 32]]),
      cek('Apakah gerak di tabel ini GLB?', ['Bukan, pertambahan jaraknya makin besar', 'Ya, jaraknya terus bertambah', 'Ya, selang waktunya sama'], 'Pertambahannya 2, 6, 10, lalu 14 m. Kecepatannya berubah, dan itu yang dibahas di pertemuan berikutnya.', 'Hitung pertambahan jaraknya tiap 1 s. Apakah selalu sama?')),
    langkah('Ringkasan',
      catat('**GLB** = lintasan lurus, kecepatan tetap. Dalam selang waktu yang sama, jaraknya bertambah sama besar.', 'Grafik jarak terhadap waktu: miring lurus = kecepatan tetap, mendatar = diam, makin curam = makin cepat.', '**s = v × t**. Satuannya harus berpasangan: m/s dengan s.'))
  ],
  latihan: [
    pg('p3a', 1, 'Posisi sebuah mainan dicatat setiap 2 s. Gerak dan kecepatannya adalah…', ['GLB, 3,5 m/s', 'GLB, 7 m/s', 'Dipercepat, 3,5 m/s²', 'Diam'], 'v = pertambahan jarak / pertambahan waktu\nv = 7 m / 2 s = 3,5 m/s\nPertambahannya selalu 7 m, jadi geraknya GLB.', { tabel: [['Waktu (s)', '0', '2', '4', '6'], ['Posisi (m)', '0', '7', '14', '21']], tabelPolos: true }),
    pg('p3b', 1, 'Grafik jarak terhadap waktu seekor kucing mendatar di 12 m, dari 3 s sampai 8 s. Artinya kucing itu…', ['Diam selama 5 s', 'Berlari 12 m/s selama 5 s', 'Makin cepat selama 5 s', 'Kembali ke titik awal'], 'Selama 8 s − 3 s = 5 s, jaraknya tetap 12 m. Kucingnya diam.'),
    isi('p3c', 1, 'Rusa berlari dengan kecepatan tetap 14 m/s selama 25 s. Berapa jarak yang ditempuh?', 350, 'm', ['m/s', 'km'], 's = v × t\ns = 14 m/s × 25 s = 350 m'),
    isi('p3d', 2, 'Sepeda listrik melaju tetap 6 m/s selama 3 menit. Berapa jarak yang ditempuh?', 1080, 'm', ['m/s', 'km'], 't (s) = t (menit) × 60\nt = 3 × 60 = 180 s\ns = v × t\ns = 6 m/s × 180 s = 1.080 m'),
    isi('p3e', 3, 'Seorang pejalan kaki bergerak tetap 1,2 m/s. Berapa lama ia menempuh 90 m?', 75, 's', ['m/s', 'menit'], 's = v × t\nKedua ruas dibagi v.\nt = s / v\nt = 90 m / 1,2 m/s = 75 s'),
    gambar('p3f', 2, 'Troli bergerak dengan kecepatan tetap 2,5 m/s. Gambar grafik jaraknya.', [[0, 0], [2, 5], [4, 10], [6, 15], [8, 20]], { y: 'Jarak (m)', langkah: 5, maks: 25 }, 's = v × t\nTiap 2 s jaraknya bertambah 2,5 m/s × 2 s = 5 m.'),
    pg('p3g', 2, 'Lihat grafiknya. Pernyataan yang benar adalah…', ['P lebih cepat, kelajuannya 4 m/s', 'Q lebih cepat, kelajuannya 2,5 m/s', 'P dan Q sama cepat', 'P lebih cepat, kelajuannya 40 m/s'], 'v = pertambahan jarak / pertambahan waktu\nP 40 m / 10 s = 4 m/s\nQ 25 m / 10 s = 2,5 m/s\nGaris P lebih curam, jadi P lebih cepat.', { gambar: gambarGrafik({ y: 'jarak (m)', xMaks: 10, yMaks: 50, xTiap: 2, yTiap: 10, garis: [{ p: [[0, 0], [10, 40]], nama: 'P' }, { p: [[0, 0], [10, 25]], nama: 'Q' }] }) }),
    bs('p3h', 2, 'Pada grafik jarak terhadap waktu, garis yang lebih panjang berarti bendanya lebih cepat.', false, 'Yang menentukan kemiringannya, bukan panjangnya. Makin curam, makin cepat.'),
    semua('p3i', 1, 'Pilih semua ciri gerak lurus beraturan.', ['Lintasannya lurus', 'Kecepatannya tetap', 'Grafik jarak terhadap waktunya garis lurus miring'], ['Jaraknya bertambah makin besar tiap sekon'], 'Kalau jaraknya bertambah makin besar tiap sekon, kecepatannya berubah. Itu bukan GLB.'),
    pasang('p3j', 1, 'Pasangkan bentuk grafik jarak terhadap waktu dengan artinya.', [['Garis mendatar', 'Diam'], ['Garis lurus miring', 'Kecepatan tetap'], ['Garis makin curam', 'Makin cepat']], 'Lihat pertambahan jaraknya: tidak ada berarti diam, sama besar berarti tetap, makin besar berarti makin cepat.'),
    pg('p3k', 3, 'Lihat grafik perjalanan Zahra. Berapa kelajuannya pada 5 s pertama?', ['3 m/s', '1,5 m/s', '15 m/s', '5 m/s'], 'v = pertambahan jarak / pertambahan waktu\nv = (15 m − 0 m) / (5 s − 0 s) = 3 m/s\nSesudah itu Zahra diam, jadi tidak ikut dihitung.', { gambar: gambarGrafik({ y: 'jarak (m)', xMaks: 10, yMaks: 20, xTiap: 1, yTiap: 5, garis: [{ p: [[0, 0], [5, 15], [10, 15]] }] }) }),
    baru('p3l', 1, r => { const { v, t } = bukan(r, r => ({ v: r(3, 16), t: r(3, 12) * 5 }), ({ v, t }) => (v === 8 && t === 30) || (v === 25 && t === 40)), b = pilih(r, ['Motor', 'Perahu', 'Labi-labi', 'Kijang']); return isi('p3l', 1, `${b} bergerak dengan kecepatan tetap ${v} m/s selama ${t} s. Berapa jarak yang ditempuh?`, v * t, 'm', ['m/s', 'km'], `s = v × t\ns = ${v} m/s × ${t} s = ${angka(v * t)} m`); }),
    baru('p3m', 2, r => { const { v, m } = bukan(r, r => ({ v: r(2, 18), m: r(2, 6) }), ({ v, m }) => (v === 12 && m === 2) || (v === 15 && m === 2) || (v === 5 && m === 3)); return isi('p3m', 2, `Bus melaju tetap ${v} m/s selama ${m} menit. Berapa meter jarak yang ditempuh?`, v * m * 60, 'm', ['m/s', 'km'], `t (s) = t (menit) × 60\nt = ${m} × 60 = ${m * 60} s\ns = v × t\ns = ${v} m/s × ${m * 60} s = ${angka(v * m * 60)} m`); }),
    baru('p3n', 2, r => { const v = r(2, 9), t1 = r(1, 3), t2 = t1 + r(2, 5); return isi('p3n', 2, `Garis grafik jarak terhadap waktu melewati titik (${t1} s, ${v * t1} m) dan (${t2} s, ${v * t2} m). Berapa kelajuannya?`, v, 'm/s', ['m', 'm/s²'], `v = pertambahan jarak / pertambahan waktu\nv = (${v * t2} m − ${v * t1} m) / (${t2} s − ${t1} s) = ${v} m/s`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 16, tujuan: ['Menghitung percepatan dan perlambatan', 'Membaca grafik kecepatan terhadap waktu'],
  langkah: [
    langkah('Dua labi-labi',
      teks('Dua labi-labi sama-sama berangkat dari diam sampai melaju 10 m/s. Labi-labi biru perlu **5 s**, labi-labi kuning perlu **10 s**.'),
      cek('Mana yang kecepatannya bertambah lebih banyak setiap sekon?', ['Biru, bertambah 2 m/s tiap sekon', 'Kuning, bertambah 1 m/s tiap sekon', 'Sama saja, sama-sama sampai 10 m/s'], '10 / 5 = 2 m/s tiap sekon. Yang kuning hanya 10 / 10 = 1 m/s tiap sekon.', 'Bagi pertambahan kecepatannya dengan lama waktunya.')),
    langkah('Percepatan',
      teks('Perubahan kecepatan **setiap sekon** disebut **percepatan**. Satuannya m/s tiap s, ditulis **m/s²**. Percepatan 3 m/s² artinya tiap 1 s kecepatannya bertambah 3 m/s.'),
      tabel([['Waktu (s)', 0, 1, 2, 3, 4], ['Kecepatan (m/s)', 0, 3, 6, 9, 12]]),
      alat('GasRem', 'Tahan Gas untuk menambah kecepatan, tahan Rem untuk mengurangi.', { misi: { teks: 'Buat garisnya naik, lalu mendatar, lalu turun sampai 0.', hasil: 'Naik karena gas, mendatar karena kecepatannya tetap, turun karena rem.' } })),
    langkah('Menghitungnya',
      rumus('a = (v akhir − v awal) / t', ['a', 'percepatan', 'm/s²'], ['v', 'kecepatan', 'm/s'], ['t', 'lama perubahannya', 's']),
      contoh('Menambah gas', 'Motor yang melaju 5 m/s menambah gas sampai 17 m/s dalam 4 s. Berapa percepatannya?', [['a = (v akhir − v awal) / t', 'a = (17 m/s − 5 m/s) / 4 s = 12 m/s / 4 s = 3 m/s²', 'Yang dibagi **perubahan** kecepatannya, bukan kecepatan akhirnya.']], 'Percepatan 3 m/s²'),
      cekAngka('Bus dari keadaan diam mencapai 14 m/s dalam 7 s. Berapa percepatannya?', 2, 'm/s²', '(14 − 0) / 7 = 2 m/s².', 'Diam artinya v awal = 0 m/s.', 'a = (v akhir − v awal) / t\na = (14 m/s − 0 m/s) / 7 s = 2 m/s²')),
    langkah('Kalau direm',
      contoh('Sepeda berhenti', 'Sepeda yang melaju 9 m/s direm sampai berhenti dalam 6 s. Berapa percepatannya?', [['a = (v akhir − v awal) / t', 'a = (0 m/s − 9 m/s) / 6 s = −1,5 m/s²', 'Berhenti artinya v akhir = 0 m/s.']], 'Percepatan −1,5 m/s², perlambatannya 1,5 m/s²'),
      teks('Untuk benda yang bergerak maju, tanda minus artinya kecepatannya **berkurang**. Besarnya disebut **perlambatan** dan ditulis tanpa minus.'),
      cek('Motor yang sedang maju punya percepatan −2 m/s². Artinya…', ['Kecepatannya berkurang 2 m/s tiap sekon', 'Motornya bergerak mundur', 'Motornya diam'], 'Motornya masih maju, hanya makin pelan.', 'Percepatan bercerita tentang perubahan kecepatan, bukan tentang arah motornya.')),
    langkah('Membaca grafik kecepatan',
      tiga('kecepatan', ['naik', 'Naik', 'Dipercepat', 'petrol'], ['datar', 'Mendatar', 'Kecepatan tetap', 'amber'], ['turun', 'Turun', 'Diperlambat', 'karang']),
      awas('Garis mendatar di grafik **jarak** artinya diam. Garis mendatar di grafik **kecepatan** artinya kecepatannya tetap, bendanya terus bergerak. Lihat dulu sumbu tegaknya.'),
      alat('DuaGrafik', 'Gerak yang sama di dua grafik. Jalankan, atau geser waktunya.', {}, true),
      cek('Grafik kecepatan terhadap waktu mendatar di 8 m/s. Bendanya…', ['Bergerak dengan kecepatan tetap 8 m/s', 'Diam', 'Dipercepat 8 m/s²'], 'Kecepatannya tidak berubah, jadi percepatannya 0 m/s².', 'Sumbu tegaknya kecepatan, bukan jarak.')),
    langkah('Mencari kecepatan akhir',
      contoh('Membalik rumus', 'Percepatan dan waktunya diketahui. Bagaimana mencari kecepatan akhirnya?', [
        ['a = (v akhir − v awal) / t', 'a × t = v akhir − v awal', 'Kedua ruas dikali t.'],
        ['v awal + a × t = v akhir', '', 'Lalu kedua ruas ditambah v awal.']
      ], 'v akhir = v awal + a × t'),
      contoh('Mobil menyalip', 'Mobil melaju 6 m/s, lalu dipercepat 2,5 m/s² selama 4 s. Berapa kecepatan akhirnya?', [['v akhir = v awal + a × t', 'v akhir = 6 m/s + 2,5 m/s² × 4 s = 6 m/s + 10 m/s = 16 m/s']], 'Kecepatan akhir 16 m/s'),
      cekAngka('Troli dari keadaan diam dipercepat 1,5 m/s² selama 6 s. Berapa kecepatan akhirnya?', 9, 'm/s', '0 + 1,5 × 6 = 9 m/s.', 'v awal = 0 m/s. Kalikan percepatan dengan waktunya.', 'v akhir = v awal + a × t\nv akhir = 0 m/s + 1,5 m/s² × 6 s = 9 m/s')),
    langkah('Jarak dari grafik kecepatan',
      teks('Kalau kecepatannya tetap, jaraknya v × t. Di grafik kecepatan, itu sama dengan **luas persegi panjang** di bawah garisnya.'),
      grafik({ y: 'kecepatan (m/s)', xMaks: 6, yMaks: 10, xTiap: 1, yTiap: 2, garis: [{ p: [[0, 7], [5, 7]], w: 'amber' }], daerah: [[0, 0], [0, 7], [5, 7], [5, 0]], tulis: [[2.5, 3.2, 'luas = jarak']], label: 'Grafik kecepatan mendatar di 7 meter per sekon selama 5 sekon' }),
      cekAngka('Berapa jarak yang ditempuh di grafik ini?', 35, 'm', '7 m/s × 5 s = 35 m.', 'Tinggi persegi panjangnya 7 m/s, lebarnya 5 s.', 's = v × t\ns = 7 m/s × 5 s = 35 m')),
    langkah('Ringkasan',
      lab('Setir labi-labi menyusuri Banda Aceh, baca speedometernya, lalu gambar grafiknya.'),
      catat('**Percepatan** = perubahan kecepatan tiap sekon. Satuannya m/s².', '**a = (v akhir − v awal) / t**. Hasil minus artinya diperlambat, bukan mundur.', 'Grafik kecepatan: naik = dipercepat, mendatar = kecepatan tetap, turun = diperlambat.', '**v akhir = v awal + a × t**'))
  ],
  latihan: [
    isi('p4a', 1, 'Kereta dari keadaan diam mencapai 21 m/s dalam 14 s. Berapa percepatannya?', 1.5, 'm/s²', ['m/s', 'm'], 'a = (v akhir − v awal) / t\na = (21 m/s − 0 m/s) / 14 s = 1,5 m/s²'),
    isi('p4b', 1, 'Kecepatan motor bertambah dari 4 m/s menjadi 16 m/s dalam 6 s. Berapa percepatannya?', 2, 'm/s²', ['m/s', 'm'], 'a = (v akhir − v awal) / t\na = (16 m/s − 4 m/s) / 6 s = 2 m/s²'),
    isi('p4c', 2, 'Mobil yang melaju 25 m/s direm sampai berhenti dalam 10 s. Berapa besar perlambatannya?', 2.5, 'm/s²', ['m/s', 'm'], 'a = (v akhir − v awal) / t\na = (0 m/s − 25 m/s) / 10 s = −2,5 m/s²\nBesar perlambatannya ditulis tanpa minus, 2,5 m/s².'),
    pg('p4d', 2, 'Kecepatan sebuah benda dicatat setiap sekon. Jenis geraknya adalah…', ['Dipercepat 4 m/s²', 'GLB 4 m/s', 'Diperlambat 4 m/s²', 'Dipercepat 15 m/s²'], 'a = (v akhir − v awal) / t\na = (15 m/s − 3 m/s) / 3 s = 4 m/s²\nTiap sekon kecepatannya bertambah 4 m/s.', { tabel: [['Waktu (s)', '0', '1', '2', '3'], ['Kecepatan (m/s)', '3', '7', '11', '15']], tabelPolos: true }),
    isi('p4e', 2, 'Perahu yang melaju 2 m/s dipercepat 0,5 m/s² selama 8 s. Berapa kecepatan akhirnya?', 6, 'm/s', ['m/s²', 'm'], 'v akhir = v awal + a × t\nv akhir = 2 m/s + 0,5 m/s² × 8 s = 6 m/s'),
    pg('p4f', 2, 'Grafik kecepatan sebuah motor mendatar di 13 m/s selama 20 s. Jarak yang ditempuh adalah…', ['260 m', '0 m', '33 m', '0,65 m'], 'Kecepatannya tetap, jadi jaraknya bisa langsung dihitung.\ns = v × t\ns = 13 m/s × 20 s = 260 m'),
    bs('p4g', 1, 'Benda yang percepatannya 0 m/s² pasti diam.', false, 'Percepatan nol artinya kecepatannya tidak berubah. Bendanya bisa diam, bisa juga bergerak dengan kecepatan tetap.'),
    pasang('p4h', 1, 'Pasangkan bentuk grafik kecepatan terhadap waktu dengan geraknya.', [['Garis naik', 'Dipercepat'], ['Garis mendatar', 'Kecepatan tetap'], ['Garis turun', 'Diperlambat']], 'Naik berarti kecepatannya bertambah, mendatar berarti tetap, turun berarti berkurang.'),
    gambar('p4i', 3, 'Mobil dari keadaan diam dipercepat 2 m/s² selama 4 s, lalu kecepatannya tetap sampai 6 s. Gambar grafik kecepatannya.', [[0, 0], [2, 4], [4, 8], [6, 8]], { y: 'Kecepatan (m/s)', langkah: 2, maks: 10 }, 'v akhir = v awal + a × t\nPada 2 s kecepatannya 2 × 2 = 4 m/s, pada 4 s menjadi 8 m/s.\nSesudah itu tetap 8 m/s, jadi garisnya mendatar.'),
    pg('p4j', 3, 'Labi-labi A melaju dari 0 m/s menjadi 12 m/s dalam 8 s. Labi-labi B dari 5 m/s menjadi 11 m/s dalam 3 s. Percepatan yang lebih besar dimiliki…', ['B, 2 m/s²', 'A, 1,5 m/s²', 'A, 12 m/s²', 'B, 11 m/s²'], 'a = (v akhir − v awal) / t\nA (12 m/s − 0 m/s) / 8 s = 1,5 m/s²\nB (11 m/s − 5 m/s) / 3 s = 2 m/s²'),
    semua('p4k', 2, 'Pilih semua yang percepatannya tidak nol.', ['Motor mulai berangkat dari lampu merah', 'Sepeda direm menjelang simpang'], ['Mobil melaju lurus dengan kecepatan tetap', 'Buku diam di atas meja'], 'Percepatan ada kalau kecepatannya berubah, entah bertambah atau berkurang.'),
    baru('p4l', 1, r => { const { a, t, v0 } = bukan(r, r => ({ a: r(1, 6), t: r(2, 9), v0: r(0, 6) * 2 }), ({ a, t, v0 }) => v0 + a * t > 30 || (v0 === 0 && [15, 20, 24, 18, 12].includes(a * t)) || v0 === 10), v1 = v0 + a * t; return isi('p4l', 1, v0 ? `Kecepatan motor bertambah dari ${v0} m/s menjadi ${v1} m/s dalam ${t} s. Berapa percepatannya?` : `${v1 < 10 ? 'Sepeda' : 'Motor'} dari keadaan diam mencapai ${v1} m/s dalam ${t} s. Berapa percepatannya?`, a, 'm/s²', ['m/s', 'm'], `a = (v akhir − v awal) / t\na = (${v1} m/s − ${v0} m/s) / ${t} s = ${a} m/s²`); }),
    baru('p4m', 2, r => { const { a, t } = bukan(r, r => ({ a: r(2, 6), t: r(2, 9) }), ({ a, t }) => a * t > 28 || [16, 18, 20, 24, 15].includes(a * t)); return isi('p4m', 2, `Bus yang melaju ${a * t} m/s direm sampai berhenti dalam ${t} s. Berapa besar perlambatannya?`, a, 'm/s²', ['m/s', 'm'], `a = (v akhir − v awal) / t\na = (0 m/s − ${a * t} m/s) / ${t} s = −${a} m/s²\nBesar perlambatannya ${a} m/s².`); }),
    baru('p4n', 3, r => { const { v0, a, t } = bukan(r, r => ({ v0: r(1, 9), a: r(1, 5), t: r(3, 8) }), ({ v0, a, t }) => v0 + a * t > 30); return isi('p4n', 3, `Mobil melaju ${v0} m/s, lalu dipercepat ${a} m/s² selama ${t} s. Berapa kecepatan akhirnya?`, v0 + a * t, 'm/s', ['m/s²', 'm'], `v akhir = v awal + a × t\nv akhir = ${v0} m/s + ${a} m/s² × ${t} s = ${v0 + a * t} m/s`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 18, tujuan: ['Menghitung dengan F = m × a dan w = m × g', 'Mengenali pasangan aksi dan reaksi'],
  langkah: [
    langkah('Troli kantin',
      bicara(['box', 'Troli kosong didorong sedikit saja langsung melaju. Troli penuh galon? Susah sekali!', 'sedih'], ['bot', 'Padahal doronganmu sama. Apanya yang berbeda?']),
      cek('Yang membuat troli penuh lebih sulit dipercepat adalah…', ['Massanya lebih besar', 'Rodanya lebih banyak', 'Lantainya lebih licin'], 'Dorongannya sama, massanya berbeda. Sekarang kita ukur pengaruhnya.', 'Bandingkan troli kosong dengan troli yang berisi galon.')),
    langkah('Tarik trolinya',
      alat('TroliGaya', 'Ubah gaya dan massanya, lalu tarik. Titik di lantai muncul tiap seperempat sekon. Makin renggang, makin cepat.', { misi: { teks: 'Atur supaya percepatannya tepat 4 m/s².', hasil: 'Tepat 4 m/s². Ada beberapa pasangan yang bisa, misalnya 8 N dan 2 kg.', a: 4 } })),
    langkah('Dua pola',
      teks('Massa dibuat tetap **3 kg**, gayanya diubah:'),
      tabel([['Gaya (N)', 3, 6, 9, 12], ['Percepatan (m/s²)', 1, 2, 3, 4]]),
      teks('Gaya dibuat tetap **24 N**, massanya diubah:'),
      tabel([['Massa (kg)', 2, 4, 6, 8], ['Percepatan (m/s²)', 12, 6, 4, 3]]),
      cek('Gayanya tetap, massanya dijadikan 2 kali. Percepatannya…', ['Menjadi separuh', 'Menjadi 2 kali', 'Tetap'], 'Lihat 2 kg ke 4 kg: percepatannya dari 12 menjadi 6 m/s².', 'Lihat tabel kedua. Dari 2 kg ke 4 kg, percepatannya dari 12 menjadi berapa?')),
    langkah('Hukum II Newton',
      teks('Percepatan **sebanding dengan gaya** dan **berbanding terbalik dengan massa**. F di sini gaya total pada benda.'),
      rumus('a = F / m', ['a', 'percepatan', 'm/s²'], ['F', 'gaya total', 'N'], ['m', 'massa', 'kg']),
      ingat('Kalau kedua ruas dikali m, bentuknya menjadi **F = m × a**. Dari situ, 1\u00a0N\u00a0= 1\u00a0kg\u00a0× 1\u00a0m/s².'),
      contoh('Gerobak', 'Gerobak bermassa 15 kg ditarik dengan gaya total 45 N. Berapa percepatannya?', [['a = F / m', 'a = 45 N / 15 kg = 3 m/s²']], 'Percepatan 3 m/s²'),
      contoh('Mencari massa', 'Gaya total 35 N membuat sebuah peti dipercepat 2,5 m/s². Berapa massanya?', [['F = m × a', 'F / a = m', 'Kedua ruas dibagi a.'], ['m = F / a', 'm = 35 N / 2,5 m/s² = 14 kg']], 'Massa 14 kg'),
      cekAngka('Koper 9 kg harus dipercepat 2 m/s². Berapa gaya total yang diperlukan?', 18, 'N', '9 × 2 = 18 N.', 'Pakai bentuk F = m × a.', 'F = m × a\nF = 9 kg × 2 m/s² = 18 N')),
    langkah('Massa dan berat itu beda',
      alat('Timbang', 'Pindahkan tasnya ke Bulan dan Mars. Mana angka yang berubah?', { misi: { teks: 'Bawa tasnya ke Bulan, lalu buat beratnya 8 N.', hasil: 'Massa 5 kg, beratnya 8 N di Bulan. Di Bumi beratnya 50 N.', tempat: 'Bulan', m: 5 } }),
      banding(['Massa', 'petrol', 'Banyaknya zat di dalam benda', 'Satuannya **kg**', 'Sama di mana pun'], ['Berat', 'amber', 'Gaya tarik gravitasi pada benda', 'Satuannya **N**', 'Berubah kalau gravitasinya berubah'])),
    langkah('Menghitung berat',
      rumus('w = m × g', ['w', 'berat', 'N'], ['m', 'massa', 'kg'], ['g', 'percepatan gravitasi', 'Bumi 10 N/kg, Bulan 1,6 N/kg']),
      contoh('Tas sekolah', 'Tas sekolah bermassa 4,5 kg. Berapa beratnya di Bumi dan di Bulan?', [
        ['w = m × g', 'w Bumi = 4,5 kg × 10 N/kg = 45 N'],
        ['w = m × g', 'w Bulan = 4,5 kg × 1,6 N/kg = 7,2 N', 'Massanya tetap 4,5 kg di kedua tempat.']
      ], 'Di Bumi 45 N, di Bulan 7,2 N'),
      cekAngka('Semangka bermassa 6 kg. Berapa beratnya di Bumi?', 60, 'N', '6 × 10 = 60 N. Timbangan di pasar menulis 6 kg, itu **massanya**.', 'Kalikan massanya dengan 10 N/kg.', 'w = m × g\nw = 6 kg × 10 N/kg = 60 N')),
    langkah('Aksi dan reaksi',
      alat('SalingDorong', 'Box dan Bot berdiri di papan luncur, lalu saling dorong. Ubah massanya dan bandingkan.', { misi: { teks: 'Buat percepatan Bot dua kali percepatan Box.', hasil: 'Massa Box dua kali massa Bot. Gayanya tetap sama besar.', kali: 2 } }),
      teks('**Hukum III Newton:** kalau benda A memberi gaya pada B, benda B memberi gaya pada A. Keduanya **sama besar**, **berlawanan arah**, dan bekerja pada **dua benda yang berbeda**.'),
      cek('Lampu tergantung diam. Berat lampu menarik ke bawah, tali menarik lampu ke atas. Keduanya…', ['Bukan aksi dan reaksi, karena sama-sama bekerja pada lampu', 'Aksi dan reaksi, karena sama besar dan berlawanan arah'], 'Aksi dan reaksi selalu pada dua benda. Pasangan tarikan tali pada lampu adalah tarikan lampu pada tali.', 'Kedua gaya itu bekerja pada benda apa saja?')),
    langkah('Ringkasan',
      lab('Tarik troli sungguhan dengan neraca pegas, lalu temukan sendiri a = F / m.'),
      catat('**Hukum II Newton: a = F / m** atau F = m × a. F adalah gaya total.', 'Gaya 2 kali membuat percepatan 2 kali. Massa 2 kali membuat percepatan separuh.', '**Massa** (kg) sama di mana pun. **Berat** (N) = **m × g**, bergantung pada gravitasi.', '**Hukum III Newton:** aksi dan reaksi sama besar, berlawanan arah, pada dua benda yang berbeda.'))
  ],
  latihan: [
    { ...pg('p5a', 1, 'Troli bermassa 2,5 kg ditarik dengan gaya 10 N di lantai licin. Percepatannya adalah…', ['4 m/s²', '25 m/s²', '0,25 m/s²', '12,5 m/s²'], 'a = F / m\na = 10 N / 2,5 kg = 4 m/s²') },
    isi('p5b', 1, 'Motor dan pengendaranya bermassa 160 kg dipercepat 1,5 m/s². Berapa gaya totalnya?', 240, 'N', ['kg', 'm/s²'], 'F = m × a\nF = 160 kg × 1,5 m/s² = 240 N'),
    isi('p5c', 2, 'Gaya total 63 N membuat sebuah kotak dipercepat 9 m/s². Berapa massanya?', 7, 'kg', ['N', 'm/s²'], 'F = m × a\nKedua ruas dibagi a.\nm = F / a\nm = 63 N / 9 m/s² = 7 kg'),
    pg('p5d', 2, 'Gaya pada sebuah gerobak tetap, tetapi massanya dijadikan 3 kali. Percepatannya menjadi…', ['Sepertiga dari semula', '3 kali dari semula', '9 kali dari semula', 'Sama seperti semula'], 'a = F / m\nMassa berbanding terbalik dengan percepatan. Massa 3 kali, percepatan sepertiga.'),
    isi('p5e', 1, 'Karung beras bermassa 25 kg. Berapa beratnya di Bumi? (g = 10 N/kg)', 250, 'N', ['kg', 'm/s²'], 'w = m × g\nw = 25 kg × 10 N/kg = 250 N'),
    isi('p5f', 1, 'Sebuah batu bermassa 12 kg ada di Bulan. Berapa beratnya di sana? (g = 1,6 N/kg)', 19.2, 'N', ['kg', 'm/s²'], 'w = m × g\nw = 12 kg × 1,6 N/kg = 19,2 N', 0.05),
    pg('p5g', 1, 'Kotak alat dibawa dari Bumi ke Mars. Yang berubah adalah…', ['Beratnya', 'Massanya', 'Massa dan beratnya', 'Tidak ada'], 'Massa adalah banyaknya zat, jadi tetap. Gravitasi Mars lebih kecil, jadi beratnya berkurang.'),
    bs('p5h', 1, 'Saat kamu mendorong tembok, tembok mendorongmu dengan gaya yang sama besar.', true, 'Itu Hukum III Newton. Aksi pada tembok, reaksi pada tanganmu.'),
    pasang('p5i', 2, 'Pasangkan aksi dengan reaksinya.', [['Palu memukul paku ke bawah', 'Paku mendorong palu ke atas'], ['Balon menyemburkan udara ke belakang', 'Udara mendorong balon ke depan'], ['Kaki pelari mendorong tanah ke belakang', 'Tanah mendorong kaki ke depan']], 'Tukar saja bendanya. Kalau A mendorong B, reaksinya B mendorong A ke arah sebaliknya.'),
    semua('p5j', 2, 'Pilih semua yang benar tentang pasangan aksi dan reaksi.', ['Besarnya sama', 'Arahnya berlawanan', 'Bekerja pada dua benda yang berbeda'], ['Terjadinya bergantian, aksi dulu baru reaksi'], 'Aksi dan reaksi muncul bersamaan, tidak bergantian.'),
    isi('p5k', 3, 'Gerobak 30 kg berisi muatan 20 kg ditarik sehingga percepatannya 0,8 m/s². Berapa gaya totalnya?', 40, 'N', ['kg', 'm/s²'], 'massa total = massa gerobak + massa muatan\nmassa total = 30 kg + 20 kg = 50 kg\nF = m × a\nF = 50 kg × 0,8 m/s² = 40 N'),
    baru('p5l', 1, r => { const { m, a } = bukan(r, r => ({ m: r(3, 20), a: r(2, 9) }), ({ m, a }) => (m === 4 && a === 5) || (m === 6 && a === 4) || (m === 3 && a === 5) || (m === 5 && a === 4)); return isi('p5l', 1, `Kotak bermassa ${m} kg ditarik dengan gaya total ${m * a} N. Berapa percepatannya?`, a, 'm/s²', ['N', 'kg'], `a = F / m\na = ${m * a} N / ${m} kg = ${a} m/s²`); }),
    baru('p5m', 2, r => { const { m, a } = bukan(r, r => ({ m: r(4, 40), a: r(1, 8) / 2 }), ({ m, a }) => (m === 8 && a === 1.5) || (m === 3 && a === 2.5) || (m === 2 && a === 1.5)); return isi('p5m', 2, `Sepeda dan pengendaranya bermassa ${m + 20} kg dipercepat ${angka(a)} m/s². Berapa gaya totalnya?`, (m + 20) * a, 'N', ['kg', 'm/s²'], `F = m × a\nF = ${m + 20} kg × ${angka(a)} m/s² = ${angka((m + 20) * a)} N`); }),
    baru('p5n', 1, r => { const [t, g] = pilih(r, [['Bumi', 10], ['Bulan', 1.6], ['Mars', 3.7]]), m = bukan(r, r => r(2, 30), x => t === 'Bulan' && [70, 40, 50, 30].includes(x)); return isi('p5n', 1, `Sebuah benda bermassa ${m} kg berada di ${t}. Berapa beratnya? (g = ${angka(g)} N/kg)`, Math.round(m * g * 10) / 10, 'N', ['kg', 'm/s²'], `w = m × g\nw = ${m} kg × ${angka(g)} N/kg = ${angka(m * g, 1)} N`, 0.05); })
  ]
};
P5.latihan[0].adegan = { jenis: 'troli', massa: 2.5, gaya: 10, a: P5.latihan[0].opsi.map(o => Number(o.replace(' m/s²', '').replace(',', '.'))) };

// ═══ Pertemuan 6 ═══
const P6 = {
  menit: 16, tujuan: ['Menghitung resultan gaya dan gaya gesek', 'Menjelaskan Hukum I Newton'],
  langkah: [
    langkah('Tarik tambang',
      bicara(['box', 'Aku menarik 65 newton!', 'senang'], ['bot', 'Aku 50 newton, ke arah sebaliknya.']),
      cek('Talinya bergerak ke arah siapa?', ['Box', 'Bot', 'Tidak bergerak'], 'Gaya Box lebih besar. Seberapa kuat tarikannya? Kita cari selisihnya.', 'Bandingkan 65 N dengan 50 N.')),
    langkah('Resultan gaya',
      alat('TarikTambang', 'Atur kedua tarikan, lalu mulai.', { misi: { teks: 'Buat talinya diam, padahal keduanya tetap menarik.', hasil: 'Kedua gaya sama besar dan berlawanan arah. Resultannya 0 N.' } }),
      teks('**Resultan** adalah gabungan semua gaya pada satu benda. Gaya yang **searah dijumlahkan**. Gaya yang **berlawanan dikurangkan**, dan arahnya mengikuti gaya yang lebih besar.'),
      contoh('Box lawan Bot', 'Box menarik 65 N ke kanan, Bot menarik 50 N ke kiri. Berapa resultannya?', [['R = F besar − F kecil', 'R = 65 N − 50 N = 15 N', 'Arahnya ke kanan, mengikuti Box.']], 'Resultan 15 N ke kanan'),
      cekAngka('Dua anak mendorong meja ke arah yang sama, 28 N dan 34 N. Berapa resultannya?', 62, 'N', 'Searah berarti dijumlahkan: 28 + 34 = 62 N.', 'Arahnya sama. Dijumlahkan atau dikurangkan?', 'R = F 1 + F 2\nR = 28 N + 34 N = 62 N')),
    langkah('Lemari yang keras kepala',
      teks('Kamu mendorong lemari, lemarinya diam. Ke mana gayamu? Ada yang melawan: **gaya gesek** antara lemari dan lantai. Arahnya selalu melawan gerak atau dorongannya.'),
      alat('LemariGesek', 'Tambah dorongannya sedikit demi sedikit. Perhatikan gaya geseknya.', { misi: [{ teks: 'Cari dorongan paling kecil yang membuat lemarinya bergeser.', hasil: 'Lemari baru bergeser sesudah dorongannya lebih dari 120 N.' }, { teks: 'Selagi bergerak, atur dorongannya supaya kecepatannya tetap.', hasil: 'Dorongan 100 N sama dengan gesekannya. Resultannya 0 N, kecepatannya tetap.' }] }),
      cek('Lemari ini didorong 80 N dan tetap diam. Besar gaya geseknya…', ['80 N', '0 N', '120 N'], 'Selama lemari diam, gesekannya persis sama besar dengan doronganmu.', 'Kalau lemarinya diam, resultannya harus 0 N.')),
    langkah('Kalau bendanya bergerak',
      contoh('Peti di gudang', 'Peti bermassa 15 kg didorong 75 N. Gaya geseknya 30 N. Berapa percepatannya?', [
        ['R = F dorong − F gesek', 'R = 75 N − 30 N = 45 N', 'Gesekannya melawan, jadi dikurangkan.'],
        ['a = R / m', 'a = 45 N / 15 kg = 3 m/s²', 'Yang membuat dipercepat adalah gaya totalnya.']
      ], 'Percepatan 3 m/s²'),
      cekAngka('Kotak 10 kg didorong 55 N, gaya geseknya 35 N. Berapa percepatannya?', 2, 'm/s²', '(55 − 35) / 10 = 2 m/s².', 'Cari resultannya dulu, baru dibagi massa.', 'R = F dorong − F gesek\nR = 55 N − 35 N = 20 N\na = R / m\na = 20 N / 10 kg = 2 m/s²')),
    langkah('Bus yang direm mendadak',
      alat('BusRem', 'Jalankan busnya, tunggu sampai lancar, lalu rem mendadak. Perhatikan badan Box.', {}, true),
      teks('**Hukum I Newton:** kalau resultan gayanya nol, benda yang diam **tetap diam** dan benda yang bergerak **tetap bergerak lurus dengan kecepatan tetap**. Sifat mempertahankan keadaan ini disebut **kelembaman** atau **inersia**. Makin besar massanya, makin besar kelembamannya.'),
      cek('Motor direm mendadak, kotak bekal di atas jok terlempar ke depan. Penyebabnya…', ['Kotaknya mempertahankan gerak majunya', 'Ada gaya yang mendorong kotak ke depan', 'Kotaknya lebih ringan daripada motor'], 'Motornya berhenti karena rem. Kotaknya tidak ikut direm, jadi terus maju.', 'Sebelum direm, kotaknya sedang bergerak ke mana?')),
    langkah('Kecepatan tetap, gayanya seimbang',
      teks('Banyak yang mengira benda bergerak pasti punya gaya total. Padahal, kalau **kecepatannya tetap**, resultannya nol. Dorongannya hanya mengimbangi gesekan.'),
      cek('Gerobak ditarik 110 N dan bergerak dengan kecepatan tetap. Gaya geseknya…', ['110 N', '0 N', '55 N'], 'Kecepatan tetap berarti a = 0, jadi resultannya 0 N. Gesekannya harus 110 N juga.', 'Kecepatan tetap artinya percepatannya berapa? Lalu resultannya berapa?')),
    langkah('Gesekan, kawan atau lawan?',
      teks('Kadang gesekan kita perlukan, kadang mengganggu. Karena itu ada yang sengaja diperbesar, ada yang diperkecil.'),
      cekLain({ ...pasang('', 1, 'Pasangkan benda dengan tujuannya.', [['Telapak sandal dibuat bergerigi', 'Memperbesar gesekan'], ['Rel pintu geser diberi pelumas', 'Memperkecil gesekan'], ['Roda memakai bola-bola baja', 'Memperkecil gesekan']], 'Sandal perlu mencengkeram lantai. Pintu dan roda justru harus mudah bergerak.'), ya: 'Sandal perlu mencengkeram, pintu dan roda perlu mudah bergerak.', tidak: 'Tanyakan: benda ini harus mencengkeram atau harus mudah bergeser? Satu jawaban boleh dipakai dua kali.' })),
    langkah('Ringkasan',
      catat('**Resultan:** gaya searah dijumlahkan, gaya berlawanan dikurangkan.', '**Gaya gesek** melawan gerak. Selama benda diam, besarnya sama dengan dorongannya.', '**a = (F dorong − F gesek) / m**', '**Hukum I Newton:** resultan nol, yang diam tetap diam, yang bergerak tetap lurus dengan kecepatan tetap.'))
  ],
  latihan: [
    isi('p6a', 1, 'Sebuah gerobak ditarik 48 N ke kanan dan 31 N ke kiri. Berapa besar resultannya?', 17, 'N', ['kg', 'm/s²'], 'R = F besar − F kecil\nR = 48 N − 31 N = 17 N\nArahnya ke kanan.'),
    pg('p6b', 2, 'Dua anak menarik tambang ke kiri dengan gaya 30 N dan 25 N. Seorang anak menarik ke kanan 60 N. Resultannya adalah…', ['5 N ke kanan', '5 N ke kiri', '115 N ke kanan', '55 N ke kiri'], 'F kiri = 30 N + 25 N = 55 N\nR = F besar − F kecil\nR = 60 N − 55 N = 5 N\nArahnya ke kanan, mengikuti yang lebih besar.'),
    isi('p6c', 2, 'Peti bermassa 20 kg didorong 95 N. Gaya geseknya 45 N. Berapa percepatannya?', 2.5, 'm/s²', ['N', 'kg'], 'R = F dorong − F gesek\nR = 95 N − 45 N = 50 N\na = R / m\na = 50 N / 20 kg = 2,5 m/s²'),
    isi('p6d', 1, 'Rak buku didorong 64 N dan bergerak dengan kecepatan tetap. Berapa gaya geseknya?', 64, 'N', ['kg', 'm/s²'], 'Kecepatan tetap berarti percepatannya 0, jadi resultannya 0 N.\nF gesek = F dorong\nGaya geseknya 64 N, arahnya berlawanan dengan dorongan.'),
    pg('p6e', 1, 'Lemari didorong 70 N dan tidak bergerak. Pernyataan yang benar adalah…', ['Gaya geseknya 70 N', 'Gaya geseknya 0 N', 'Gaya geseknya lebih dari 70 N', 'Dorongannya hilang'], 'Lemarinya diam, jadi resultannya 0 N. Gaya geseknya sama besar dengan dorongannya, 70 N.'),
    bs('p6f', 2, 'Benda yang sedang bergerak pasti punya resultan gaya.', false, 'Kalau kecepatannya tetap dan lintasannya lurus, resultannya nol. Resultan hanya ada kalau geraknya berubah.'),
    pg('p6g', 1, 'Debu rontok saat karpet dipukul. Karpetnya bergerak, debunya tertinggal. Ini contoh…', ['Hukum I Newton', 'Hukum II Newton', 'Hukum III Newton', 'Gaya gravitasi'], 'Debunya cenderung tetap diam. Itu kelembaman, isi Hukum I Newton.'),
    semua('p6h', 2, 'Pilih semua yang gesekannya perlu diperbesar.', ['Ban motor di jalan basah', 'Genggaman tangan pada raket'], ['Engsel jendela', 'Poros kipas angin'], 'Ban dan genggaman harus mencengkeram. Engsel dan poros harus mudah berputar, jadi gesekannya diperkecil.'),
    urut('p6i', 2, 'Urutkan langkah menghitung percepatan benda yang didorong di lantai kasar.', ['Gambar dorongan dan gaya geseknya', 'Hitung resultan gayanya', 'Bagi resultan dengan massa', 'Tulis hasilnya dengan satuan m/s²'], 'Resultannya harus dicari dulu, karena yang dibagi massa adalah gaya total.'),
    isi('p6j', 3, 'Dua orang mendorong mobil mogok 800 kg ke depan, 350 N dan 370 N. Gaya geseknya 240 N. Berapa percepatannya?', 0.6, 'm/s²', ['N', 'kg'], 'F dorong = F 1 + F 2\nF dorong = 350 N + 370 N = 720 N\nR = F dorong − F gesek\nR = 720 N − 240 N = 480 N\na = R / m\na = 480 N / 800 kg = 0,6 m/s²', 0.005),
    pasang('p6k', 2, 'Pasangkan peristiwa dengan hukumnya.', [['Koin tetap di tempat saat kartu di bawahnya disentil', 'Hukum I Newton'], ['Gerobak kosong lebih mudah dipercepat', 'Hukum II Newton'], ['Perenang menolak dinding kolam lalu meluncur', 'Hukum III Newton']], 'Hukum I tentang mempertahankan keadaan, Hukum II tentang gaya, massa, dan percepatan, Hukum III tentang aksi dan reaksi.'),
    baru('p6l', 1, r => { const { a, b } = bukan(r, r => ({ a: r(20, 95), b: r(10, 60) }), ({ a, b }) => a - b < 5 || (a === 70 && b === 45) || (a === 50 && b === 35) || (a === 60 && b === 45)), [k, l] = r(0, 1) ? ['kanan', 'kiri'] : ['kiri', 'kanan']; return isi('p6l', 1, `Sebuah kotak ditarik ${a} N ke ${k} dan ${b} N ke ${l}. Berapa besar resultannya?`, a - b, 'N', ['kg', 'm/s²'], `R = F besar − F kecil\nR = ${a} N − ${b} N = ${a - b} N\nArahnya ke ${k}.`); }),
    baru('p6m', 2, r => { const { m, a, g } = bukan(r, r => ({ m: r(4, 25), a: r(1, 6), g: r(2, 12) * 5 }), ({ m, a, g }) => (m === 6 && a === 4 && g === 16) || (m === 4 && a === 5 && g === 10) || (m === 5 && a === 4 && g === 15) || (m === 8 && a === 4)), F = m * a + g; return isi('p6m', 2, `Peti bermassa ${m} kg didorong ${F} N. Gaya geseknya ${g} N. Berapa percepatannya?`, a, 'm/s²', ['N', 'kg'], `R = F dorong − F gesek\nR = ${F} N − ${g} N = ${F - g} N\na = R / m\na = ${F - g} N / ${m} kg = ${a} m/s²`); }),
    baru('p6n', 3, r => { const m = r(2, 12) * 5, a = r(1, 4), F = m * a + r(3, 12) * 5; return isi('p6n', 3, `Meja bermassa ${m} kg didorong ${F} N sehingga dipercepat ${a} m/s². Berapa gaya geseknya?`, F - m * a, 'N', ['kg', 'm/s²'], `R = m × a\nR = ${m} kg × ${a} m/s² = ${m * a} N\nF gesek = F dorong − R\nF gesek = ${F} N − ${m * a} N = ${F - m * a} N`); })
  ]
};

// ═══ Cek awal dan cek akhir: setara nomor demi nomor, dua soal tiap pertemuan ═══
const soalCek = (p, ...a) => ({ ...pg(...a), p });
const cekAwal = [
  soalCek(1, 'a1', 1, 'Wati berjalan 70 m ke barat, lalu berbalik 25 m ke timur. Perpindahannya adalah…', ['45 m ke barat', '95 m ke barat', '45 m ke timur', '70 m ke barat'], 'perpindahan = posisi akhir − posisi awal\nWati berhenti 70 m − 25 m = 45 m di barat titik awal.'),
  soalCek(1, 'a2', 2, 'Truk menempuh 50 km dalam 1 jam, berhenti 1 jam, lalu menempuh 50 km lagi dalam 2 jam. Kelajuan rata-ratanya adalah…', ['25 km/jam', '33 km/jam', '50 km/jam', '100 km/jam'], 'v = jarak total / waktu total\nv = 100 km / 4 jam = 25 km/jam\nWaktu berhentinya ikut dihitung.'),
  soalCek(2, 'a3', 1, 'Kelajuan 99 km/jam sama dengan…', ['27,5 m/s', '356,4 m/s', '9,9 m/s', '99 m/s'], 'v (m/s) = v (km/jam) / 3,6\nv = 99 / 3,6 = 27,5 m/s'),
  soalCek(2, 'a4', 2, 'Mana yang paling cepat?', ['14 m/s', '45 km/jam', '600 m/menit', 'Ketiganya sama cepat'], 'Samakan ke m/s: 45 / 3,6 = 12,5 m/s dan 600 / 60 = 10 m/s. Yang paling cepat 14 m/s.'),
  soalCek(3, 'a5', 1, 'Grafik jarak terhadap waktu seorang anak naik selama 5 s, lalu mendatar selama 3 s. Selama 3 s itu, anak tersebut…', ['Diam', 'Berjalan dengan kecepatan tetap', 'Berjalan makin cepat', 'Berjalan mundur'], 'Garis mendatar berarti jaraknya tidak bertambah. Anak itu diam.'),
  soalCek(3, 'a6', 2, 'Perahu melaju tetap 3 m/s selama 2,5 menit. Jarak yang ditempuh adalah…', ['450 m', '7,5 m', '75 m', '180 m'], 't = 2,5 × 60 = 150 s\ns = v × t\ns = 3 m/s × 150 s = 450 m'),
  soalCek(4, 'a7', 1, 'Kecepatan mobil bertambah dari 8 m/s menjadi 20 m/s dalam 6 s. Percepatannya adalah…', ['2 m/s²', '3,3 m/s²', '12 m/s²', '4,7 m/s²'], 'a = (v akhir − v awal) / t\na = (20 m/s − 8 m/s) / 6 s = 2 m/s²'),
  soalCek(4, 'a8', 1, 'Grafik kecepatan terhadap waktu mendatar di 6 m/s. Benda itu…', ['Bergerak dengan kecepatan tetap', 'Diam', 'Dipercepat', 'Diperlambat'], 'Sumbu tegaknya kecepatan. Garis mendatar berarti kecepatannya tetap 6 m/s.'),
  soalCek(5, 'a9', 1, 'Gaya total 36 N bekerja pada benda bermassa 8 kg. Percepatannya adalah…', ['4,5 m/s²', '288 m/s²', '0,22 m/s²', '28 m/s²'], 'a = F / m\na = 36 N / 8 kg = 4,5 m/s²'),
  soalCek(5, 'a10', 2, 'Kotak bermassa 15 kg dibawa ke Bulan (g = 1,6 N/kg). Massa dan beratnya di sana adalah…', ['15 kg dan 24 N', '24 kg dan 15 N', '2,4 kg dan 24 N', '15 kg dan 150 N'], 'w = m × g\nw = 15 kg × 1,6 N/kg = 24 N\nMassanya tetap 15 kg.'),
  soalCek(6, 'a11', 2, 'Peti 10 kg didorong 48 N, gaya geseknya 18 N. Percepatannya adalah…', ['3 m/s²', '4,8 m/s²', '6,6 m/s²', '30 m/s²'], 'R = F dorong − F gesek\nR = 48 N − 18 N = 30 N\na = R / m\na = 30 N / 10 kg = 3 m/s²'),
  soalCek(6, 'a12', 1, 'Sepeda berhenti mendadak, tas di keranjang depannya terlempar ke depan. Penyebabnya adalah…', ['Tas cenderung mempertahankan geraknya', 'Rem mendorong tas ke depan', 'Tas lebih berat daripada sepeda', 'Gravitasi menarik tas ke depan'], 'Itu kelembaman. Sepedanya direm, tasnya tidak, jadi tasnya terus maju.')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Yusuf berlari 110 m ke utara, lalu berbalik 40 m ke selatan. Perpindahannya adalah…', ['70 m ke utara', '150 m ke utara', '70 m ke selatan', '110 m ke utara'], 'perpindahan = posisi akhir − posisi awal\nYusuf berhenti 110 m − 40 m = 70 m di utara titik awal.'),
  soalCek(1, 'b2', 2, 'Bus wisata menempuh 36 km dalam 0,5 jam, berhenti 0,5 jam, lalu menempuh 44 km dalam 1 jam. Kelajuan rata-ratanya adalah…', ['40 km/jam', '53 km/jam', '58 km/jam', '80 km/jam'], 'v = jarak total / waktu total\nv = 80 km / 2 jam = 40 km/jam\nWaktu berhentinya ikut dihitung.'),
  soalCek(2, 'b3', 1, 'Kelajuan 117 km/jam sama dengan…', ['32,5 m/s', '421,2 m/s', '11,7 m/s', '117 m/s'], 'v (m/s) = v (km/jam) / 3,6\nv = 117 / 3,6 = 32,5 m/s'),
  soalCek(2, 'b4', 2, 'Mana yang paling cepat?', ['81 km/jam', '21 m/s', '1.200 m/menit', 'Ketiganya sama cepat'], 'Samakan ke m/s: 81 / 3,6 = 22,5 m/s dan 1.200 / 60 = 20 m/s. Yang paling cepat 81 km/jam.'),
  soalCek(3, 'b5', 1, 'Grafik jarak terhadap waktu seekor kucing naik selama 4 s, mendatar selama 6 s, lalu naik lagi. Selama 6 s itu, kucing tersebut…', ['Diam', 'Berlari dengan kecepatan tetap', 'Berlari makin cepat', 'Berlari mundur'], 'Garis mendatar berarti jaraknya tidak bertambah. Kucingnya diam.'),
  soalCek(3, 'b6', 2, 'Kereta barang melaju tetap 12 m/s selama 1,5 menit. Jarak yang ditempuh adalah…', ['1.080 m', '18 m', '108 m', '720 m'], 't = 1,5 × 60 = 90 s\ns = v × t\ns = 12 m/s × 90 s = 1.080 m'),
  soalCek(4, 'b7', 1, 'Kecepatan motor bertambah dari 6 m/s menjadi 18 m/s dalam 8 s. Percepatannya adalah…', ['1,5 m/s²', '2,25 m/s²', '12 m/s²', '3 m/s²'], 'a = (v akhir − v awal) / t\na = (18 m/s − 6 m/s) / 8 s = 1,5 m/s²'),
  soalCek(4, 'b8', 1, 'Grafik kecepatan terhadap waktu naik sampai 11 m/s, lalu mendatar. Pada bagian mendatar, benda itu…', ['Bergerak dengan kecepatan tetap', 'Diam', 'Dipercepat', 'Diperlambat'], 'Sumbu tegaknya kecepatan. Garis mendatar berarti kecepatannya tetap 11 m/s.'),
  soalCek(5, 'b9', 1, 'Gaya total 42 N bekerja pada benda bermassa 12 kg. Percepatannya adalah…', ['3,5 m/s²', '504 m/s²', '0,29 m/s²', '30 m/s²'], 'a = F / m\na = 42 N / 12 kg = 3,5 m/s²'),
  soalCek(5, 'b10', 2, 'Batu bermassa 25 kg dibawa ke Bulan (g = 1,6 N/kg). Massa dan beratnya di sana adalah…', ['25 kg dan 40 N', '40 kg dan 25 N', '4 kg dan 40 N', '25 kg dan 250 N'], 'w = m × g\nw = 25 kg × 1,6 N/kg = 40 N\nMassanya tetap 25 kg.'),
  soalCek(6, 'b11', 2, 'Gerobak 16 kg ditarik 60 N, gaya geseknya 20 N. Percepatannya adalah…', ['2,5 m/s²', '3,75 m/s²', '5 m/s²', '40 m/s²'], 'R = F tarik − F gesek\nR = 60 N − 20 N = 40 N\na = R / m\na = 40 N / 16 kg = 2,5 m/s²'),
  soalCek(6, 'b12', 1, 'Mobil pikap direm mendadak, galon di baknya bergeser ke depan. Penyebabnya adalah…', ['Galon cenderung mempertahankan geraknya', 'Rem mendorong galon ke depan', 'Galon lebih berat daripada pikap', 'Gravitasi menarik galon ke depan'], 'Itu kelembaman. Pikapnya direm, galonnya terus maju.')
];

// ═══ Kartu ingat (ditambahkan di belakang 10 kartu topik gerak) ═══
const kartu = [
  ['Kembali ke titik awal', 'Perpindahannya 0 m, berapa pun jaraknya.'],
  ['Kelajuan rata-rata', 'Jarak total dibagi waktu total. Waktu berhenti ikut dihitung.'],
  ['m/s ke km/jam', 'Dikali 3,6. Contoh: 12 m/s = 43,2 km/jam.'],
  ['m/menit ke m/s', 'Dibagi 60. Contoh: 420 m/menit = 7 m/s.'],
  ['GLB', 'Gerak lurus beraturan: lintasan lurus, kecepatan tetap.'],
  ['Grafik jarak: garis mendatar', 'Bendanya diam. Jaraknya tidak bertambah.'],
  ['Grafik jarak: makin curam', 'Bendanya makin cepat.'],
  ['Jarak pada GLB', 's = v × t. Contoh: 14 m/s × 25 s = 350 m.'],
  ['Arti 3 m/s²', 'Tiap 1 s kecepatannya bertambah 3 m/s.'],
  ['Percepatan bertanda minus', 'Kecepatannya berkurang. Untuk benda yang sedang maju, bukan berarti mundur.'],
  ['Grafik kecepatan: garis mendatar', 'Kecepatannya tetap. Bendanya terus bergerak.'],
  ['Kecepatan akhir', 'v akhir = v awal + a × t. Contoh: 6 + 2,5 × 4 = 16 m/s.'],
  ['Massa dijadikan 2 kali', 'Kalau gayanya tetap, percepatannya menjadi separuh.'],
  ['1 N', 'Gaya yang membuat benda 1 kg dipercepat 1 m/s².'],
  ['Massa dan berat', 'Massa (kg) tetap di mana pun. Berat (N) bergantung pada gravitasi.'],
  ['Berat di Bulan', 'g Bulan 1,6 N/kg. Tas 5 kg beratnya 8 N.'],
  ['Syarat aksi dan reaksi', 'Sama besar, berlawanan arah, dan pada dua benda yang berbeda.'],
  ['Gaya gesek saat benda diam', 'Sama besar dengan dorongannya, jadi resultannya 0 N.'],
  ['Kecepatan tetap', 'Resultan gayanya 0 N. Dorongan sama dengan gesekan.'],
  ['Kelembaman', 'Kecenderungan benda mempertahankan keadaan geraknya. Makin besar massa, makin besar.']
];

// ═══ Tanya Bot: pertanyaan yang paling sering. Pilihan pertama selalu yang benar, urutannya diacak saat ditampilkan ═══
const tanya = [
  { tanya: 'Kenapa perpindahan bisa nol padahal sudah capek berlari?', alur: [
    { bot: 'Bayangkan kamu lari satu putaran lapangan. Mulainya di gerbang. Berhentinya di mana?', opsi: ['Di gerbang lagi', 'Di seberang lapangan'], ya: 'Nah, titik awal dan titik akhirnya sama.', tidak: 'Satu putaran penuh. Kembali ke tempat mulai, kan?' },
    { bot: 'Perpindahan hanya melihat dua titik itu. Kalau tempatnya sama, seberapa jauh kamu pindah?', opsi: ['0 m', 'Sepanjang satu putaran'], ya: 'Betul, 0 m.', tidak: 'Itu jaraknya. Perpindahan hanya melihat titik awal dan titik akhir.' }
  ], tutup: 'Yang membuat capek itu jaraknya. Perpindahan hanya bertanya, kamu berakhir seberapa jauh dari tempat mulai.' },
  { tanya: 'Kenapa waktu berhenti harus ikut dihitung?', alur: [
    { bot: 'Kamu berangkat pukul 07.00 dan sampai pukul 07.30, sempat berhenti 10 menit. Perjalananmu berapa menit?', opsi: ['30 menit', '20 menit'], ya: 'Iya, dari berangkat sampai tiba.', tidak: 'Lihat jam berangkat dan jam tibanya.' },
    { bot: 'Kelajuan rata-rata bercerita tentang seluruh perjalanan itu. Jadi yang dipakai…', opsi: ['Waktu total', 'Waktu bergerak saja'], ya: 'Tepat.', tidak: 'Kalau hanya waktu bergerak, itu bukan seluruh perjalanannya.' }
  ], tutup: 'Kelajuan rata-rata = jarak total / waktu total. Kalau waktu berhentinya lupa, hasilnya jadi terlalu besar.' },
  { tanya: 'Kenapa km/jam ke m/s dibagi 3,6, bukan dikali?', alur: [
    { bot: 'Mobil 36 km/jam menempuh 36.000 m dalam satu jam. Satu jam itu berapa sekon?', opsi: ['3.600 s', '60 s', '360 s'], ya: 'Betul, 60 × 60.', tidak: 'Satu jam 60 menit, tiap menit 60 s.' },
    { bot: 'Dalam satu sekon saja, jaraknya pasti…', opsi: ['Jauh lebih pendek', 'Sama', 'Lebih panjang'], ya: 'Karena itu angkanya mengecil.', tidak: 'Satu sekon jauh lebih singkat daripada satu jam.' }
  ], tutup: '1.000 / 3.600 sama dengan 1 / 3,6. Jadi ke m/s dibagi 3,6 dan angkanya mengecil. Kalau angkamu membesar, arahnya terbalik.' },
  { tanya: 'Garis mendatar itu diam atau kecepatan tetap?', alur: [
    { bot: 'Dua-duanya bisa. Yang menentukan apa yang tertulis di sumbu tegaknya. Kalau sumbu tegaknya jarak dan garisnya mendatar, jaraknya…', opsi: ['Tidak bertambah', 'Bertambah terus'], ya: 'Jaraknya tetap, berarti bendanya diam.', tidak: 'Mendatar artinya angkanya itu-itu saja.' },
    { bot: 'Kalau sumbu tegaknya kecepatan, dan garisnya mendatar di 8 m/s?', opsi: ['Bergerak tetap 8 m/s', 'Diam'], ya: 'Betul. Kecepatannya yang tidak berubah.', tidak: 'Angka yang tetap itu kecepatannya, 8 m/s. Berarti bendanya bergerak.' }
  ], tutup: 'Sebelum membaca grafik, baca dulu sumbu tegaknya. Jarak yang mendatar berarti diam, kecepatan yang mendatar berarti kecepatannya tetap.' },
  { tanya: 'Percepatan minus itu artinya mundur?', alur: [
    { bot: 'Motor maju 10 m/s, lalu direm. Sesaat kemudian kecepatannya 6 m/s. Motornya masih maju?', opsi: ['Masih maju, lebih pelan', 'Sudah mundur'], ya: 'Betul. Arahnya tetap, kecepatannya berkurang.', tidak: '6 m/s masih ke arah yang sama. Hanya lebih pelan.' },
    { bot: 'Perubahan kecepatannya 6 − 10. Hasilnya…', opsi: ['−4 m/s', '4 m/s'], ya: 'Dari situ tanda minusnya.', tidak: 'Kecepatan akhir dikurangi kecepatan awal: 6 − 10.' }
  ], tutup: 'Minus muncul karena kecepatannya berkurang. Untuk benda yang sedang maju, itu artinya diperlambat.' },
  { tanya: 'Apa bedanya massa dan berat?', alur: [
    { bot: 'Kamu membawa sekantong beras 5 kg ke Bulan. Berasnya berkurang?', opsi: ['Tidak, tetap sama banyak', 'Ya, jadi lebih sedikit'], ya: 'Isinya tetap, jadi massanya tetap 5 kg.', tidak: 'Tidak ada yang tumpah. Berasnya tetap sebanyak tadi.' },
    { bot: 'Gravitasi Bulan lebih lemah. Mengangkat kantong itu di sana terasa…', opsi: ['Lebih ringan', 'Lebih berat', 'Sama'], ya: 'Karena beratnya lebih kecil.', tidak: 'Tarikan Bulan pada berasnya lebih lemah daripada tarikan Bumi.' }
  ], tutup: 'Massa itu banyaknya isi, satuannya kg. Berat itu seberapa kuat gravitasi menariknya, satuannya N. w = m × g.' },
  { tanya: 'Aksi dan reaksi sama besar, kok bendanya tetap bisa bergerak?', alur: [
    { bot: 'Kamu mendorong gerobak. Aksinya bekerja pada gerobak. Reaksinya bekerja pada apa?', opsi: ['Pada tanganmu', 'Pada gerobak juga'], ya: 'Nah, bendanya berbeda.', tidak: 'Reaksi adalah dorongan gerobak kepada yang mendorongnya.' },
    { bot: 'Gaya hanya bisa saling meniadakan kalau…', opsi: ['Bekerja pada benda yang sama', 'Besarnya sama'], ya: 'Tepat sekali.', tidak: 'Sama besar saja belum cukup. Lihat bendanya.' }
  ], tutup: 'Aksi dan reaksi ada pada dua benda yang berbeda, jadi tidak saling meniadakan. Gerobak bergerak karena gaya pada gerobak itu sendiri.' },
  { tanya: 'Lemari didorong tidak bergerak. Gayanya hilang ke mana?', alur: [
    { bot: 'Lemarinya diam. Berarti percepatannya berapa?', opsi: ['0 m/s²', 'Sebesar dorongannya'], ya: 'Betul.', tidak: 'Kecepatannya tidak berubah dari 0. Jadi percepatannya…' },
    { bot: 'Kalau percepatannya nol, resultan gayanya juga nol. Berarti ada gaya lain yang…', opsi: ['Sama besar dan berlawanan arah', 'Lebih besar daripada dorongan'], ya: 'Itulah gaya gesek.', tidak: 'Kalau lebih besar, lemarinya malah terdorong balik ke arahmu.' }
  ], tutup: 'Gayamu tidak hilang. Gaya gesek melawannya dengan besar yang sama, jadi resultannya 0 N.' },
  { tanya: 'Benda yang bergerak pasti ada gaya yang mendorongnya?', alur: [
    { bot: 'Pesawat ruang angkasa sudah jauh dari planet mana pun, mesinnya dimatikan. Menurutmu pesawatnya…', opsi: ['Terus melaju lurus', 'Pelan-pelan berhenti'], ya: 'Betul. Tidak ada yang mengubah geraknya.', tidak: 'Untuk berhenti pun perlu gaya. Di sana tidak ada gesekan udara.' },
    { bot: 'Kalau begitu, kenapa bola di lapangan akhirnya berhenti?', opsi: ['Karena gaya gesek', 'Karena gayanya habis'], ya: 'Gesekan yang membuatnya makin pelan.', tidak: 'Gaya tidak disimpan di dalam bola. Ada yang memperlambatnya dari luar.' }
  ], tutup: 'Gaya bukan syarat untuk bergerak. Gaya diperlukan untuk mengubah gerak. Itu isi Hukum I Newton.' },
  { tanya: 'Kenapa penumpang terdorong ke depan saat bus direm?', alur: [
    { bot: 'Sebelum direm, bus melaju 15 m/s. Penumpangnya bergerak berapa?', opsi: ['15 m/s juga', '0 m/s'], ya: 'Mereka bergerak bersama busnya.', tidak: 'Dilihat dari pinggir jalan, penumpangnya ikut melaju bersama bus.' },
    { bot: 'Yang direm hanya busnya. Badan penumpang cenderung…', opsi: ['Tetap bergerak maju', 'Langsung berhenti'], ya: 'Karena itu badannya condong ke depan.', tidak: 'Tidak ada rem di badan penumpang.' }
  ], tutup: 'Tidak ada yang mendorong penumpang ke depan. Badannya hanya mempertahankan gerak majunya. Itu sebabnya sabuk pengaman penting.' }
];

export default {
  id: 'ipa7-4', pertemuan: [P1, P2, P3, P4, P5, P6], cekAwal, cekAkhir, kartu, tanya,
  alat: { PetaJarak, Lomba, HentiHitung, DuaSkala, JalanGrafik, GasRem, DuaGrafik, TroliGaya, Timbang, SalingDorong, TarikTambang, LemariGesek, BusRem }
};
