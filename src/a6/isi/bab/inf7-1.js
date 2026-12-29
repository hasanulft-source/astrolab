// Informatika VII, Bab 1: Berpikir Komputasional. Isi permanen untuk siswa: materi lima pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Batas tuntas yang dipakai di sini 70, sama dengan di Astrolab.
import { AlurNilai, BagiTugas, BotLangkah, PolaKorek, RuteDekat, SaringInfo } from '../../alat/berpikir';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, ingat, isi, kode, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const ANAK = ['Nisa', 'Haikal', 'Zahra', 'Fahri', 'Aulia', 'Rizki', 'Cut Meurah', 'Ilham'];
const soalCek = (p, kunci, t, ...x) => ({ ...pg(kunci, t, ...x), p });

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 14, tujuan: ['Memecah masalah besar menjadi bagian kecil', 'Memperkirakan waktu pengerjaan tiap bagian'],
  langkah: [
    langkah('Bazar tinggal besok',
      bicara(['box', 'Semuanya belum siap! Aku harus mulai dari mana?', 'kaget'], ['bot', 'Jangan mulai dari "semuanya". Sebutkan satu per satu dulu.']),
      cek('Mengapa "menyiapkan bazar" terasa berat?', ['Di dalamnya ada banyak pekerjaan yang bercampur', 'Bazar selalu gagal', 'Pekerjaannya hanya satu'], 'Yang membuat bingung bukan sulitnya, tetapi campurannya.', 'Coba bayangkan apa saja yang harus ada di sebuah meja bazar.')),
    langkah('Pecah dulu',
      teks('Memecah masalah besar menjadi bagian kecil yang bisa dikerjakan disebut **dekomposisi**. Masalahnya tetap sama, hanya cara mengerjakannya yang jadi jelas.'),
      alat('BagiTugas', 'Pecah pekerjaannya, lalu tekan tugas untuk memindahkannya ke tim lain.', { misi: { teks: 'Bagi enam tugas supaya bazar siap dalam 95 menit.', hasil: 'Dikerjakan sendirian 190 menit. Dibagi rata, cukup 95 menit.' } })),
    langkah('Menghitung waktunya',
      rumus('waktu sendirian = jumlah waktu semua bagian'),
      rumus('waktu bersama = waktu bagian yang paling lama'),
      contoh('Membersihkan kelas', 'Menyapu 12 menit, mengelap jendela 18 menit, menyusun buku 10 menit. Berapa lama kalau dikerjakan satu orang? Berapa lama kalau tiga orang mengerjakannya bersamaan?', [
        ['waktu sendirian = jumlah waktu semua bagian', 'waktu sendirian = 12 menit + 18 menit + 10 menit = 40 menit'],
        ['waktu bersama = waktu bagian yang paling lama', 'waktu bersama = 18 menit', 'Yang menyapu dan menyusun buku sudah selesai lebih dulu, lalu menunggu yang mengelap.']
      ], 'Sendirian 40 menit, bertiga 18 menit'),
      cekAngka('Tiga bagian tugas perlu 25, 40, dan 15 menit. Berapa menit kalau dikerjakan satu orang?', 80, 'menit', '25 + 40 + 15 = 80 menit.', 'Satu orang mengerjakannya bergantian, jadi waktunya dijumlahkan.', 'waktu sendirian = 25 menit + 40 menit + 15 menit = 80 menit')),
    langkah('Ada yang harus menunggu',
      teks('Tidak semua bagian bisa dikerjakan bersamaan. Poster baru bisa ditempel **sesudah** dibuat. Bagian seperti ini waktunya tetap dijumlahkan walaupun orangnya banyak.'),
      cek('Mana yang **tidak** bisa dikerjakan bersamaan?', ['Mengecat papan dan menulis di atas cat yang kering', 'Membuat poster dan menyiapkan makanan', 'Mengatur meja dan mencatat harga'], 'Tulisannya harus menunggu catnya kering.', 'Cari pasangan yang salah satunya memerlukan hasil dari yang lain.')),
    langkah('Seberapa kecil dipecah?',
      banding(['Cukup kecil', 'petrol', 'Bisa dikerjakan satu orang', 'Jelas kapan selesainya', 'Bisa diperkirakan waktunya'], ['Masih terlalu besar', 'karang', '"Urus dekorasi"', '"Bereskan semuanya"', 'Orangnya masih bertanya mulai dari mana']),
      cek('Bagian mana yang sudah cukup kecil?', ['Membeli 3 lembar karton warna', 'Mengurus acara', 'Membuat kelas bagus'], 'Jelas apa yang dilakukan dan kapan selesainya.', 'Mana yang bisa langsung dikerjakan tanpa bertanya lagi?')),
    langkah('Pecah berlapis',
      tabel([['Masalah', 'Lapis 1', 'Lapis 2'], ['Buletin kelas', 'Tulisan', 'cari narasumber, wawancara, ketik'], ['', 'Gambar', 'potret, pilih, beri keterangan'], ['', 'Cetak', 'periksa ejaan, cetak, bagikan']]),
      ingat('Kalau sebuah bagian masih membingungkan, pecah lagi. Berhenti kalau sudah bisa langsung dikerjakan.')),
    langkah('Ringkasan',
      catat('**Dekomposisi**: memecah masalah besar menjadi bagian kecil.', '**waktu sendirian = jumlah waktu semua bagian**', '**waktu bersama = waktu bagian yang paling lama**, kalau tidak saling menunggu.', 'Bagian yang cukup kecil jelas apa yang dilakukan dan kapan selesai.'))
  ],
  latihan: [
    pg('p1a', 1, 'Zahra ingin membuat kebun kecil. Manakah yang termasuk dekomposisi?', ['Membaginya jadi menyiapkan tanah, membeli bibit, menanam, dan menjadwalkan penyiraman', 'Langsung menanam apa saja', 'Menunggu orang lain mengerjakannya', 'Memilih warna sepatu kebun'], 'Masalahnya dipecah menjadi bagian yang bisa dikerjakan satu per satu.'),
    isi('p1b', 1, 'Memotong kertas 8 menit, menempel 14 menit, mewarnai 20 menit. Berapa lama kalau dikerjakan satu orang?', 42, 'menit', [], 'waktu sendirian = 8 menit + 14 menit + 20 menit = 42 menit'),
    isi('p1c', 1, 'Tiga anak mengerjakan tugas berbeda secara bersamaan: 8, 14, dan 20 menit. Berapa menit sampai semuanya selesai?', 20, 'menit', [], 'waktu bersama = bagian yang paling lama = 20 menit'),
    bs('p1d', 1, 'Dekomposisi membuat masalahnya hilang.', false, 'Masalahnya tetap sama. Yang berubah cara mengerjakannya.'),
    semua('p1e', 1, 'Masalahnya "membuat video perkenalan kelas". Pilih semua yang termasuk bagiannya.', ['Menulis naskah', 'Merekam', 'Menyunting'], ['Membeli sepeda', 'Menghafal nama provinsi'], 'Naskah, rekaman, dan suntingan diperlukan untuk video. Dua lainnya tidak berhubungan.'),
    pasang('p1f', 1, 'Pasangkan masalah dengan salah satu bagiannya.', [['Pindah rumah', 'mengemas barang'], ['Lomba cerdas cermat', 'menyusun pertanyaan'], ['Jualan jus', 'menghitung modal buah']], 'Bagian harus menolong menyelesaikan masalahnya.'),
    pg('p1g', 2, 'Haikal memecah "belajar renang" menjadi: beli kacamata renang, latihan mengapung, latihan napas. Apa yang masih kurang?', ['Latihan gerakan kaki dan tangan', 'Memilih warna handuk', 'Menonton lomba lari', 'Mengganti nama akun'], 'Tanpa gerakan kaki dan tangan, ia belum bisa maju di air.'),
    urut('p1h', 2, 'Urutkan bagian pekerjaan yang saling menunggu ini.', ['Mengukur dinding', 'Memotong kertas hiasan sesuai ukuran', 'Menempelkannya'], 'Memotong memerlukan ukurannya, dan menempel memerlukan potongannya.'),
    isi('p1i', 2, 'Tugas A 30 menit, B 45 menit, C 25 menit. Dua orang: Fahri mengerjakan A dan C, Aulia mengerjakan B. Berapa menit sampai semuanya selesai?', 55, 'menit', [], 'waktu Fahri = 30 menit + 25 menit = 55 menit\nwaktu Aulia = 45 menit\nyang paling lama = 55 menit'),
    isi('p1j', 2, 'Sendirian perlu 120 menit. Dibagi dua sama banyak dan dikerjakan bersamaan. Berapa menit yang dihemat?', 60, 'menit', [], 'waktu berdua = 120 / 2 = 60 menit\nhemat = 120 menit − 60 menit = 60 menit'),
    pg('p1k', 3, 'Mengadon 20 menit, lalu memanggang 35 menit. Sambil itu, teman lain membuat krim 15 menit. Berapa waktu paling singkat sampai semuanya siap?', ['55 menit', '35 menit', '70 menit', '20 menit'], 'Memanggang harus menunggu adonan, jadi 20 menit + 35 menit = 55 menit\nKrim selesai dalam 15 menit sambil menunggu, jadi tidak menambah waktu.'),
    baru('p1l', 1, r => { const a = r(2, 6) * 5, b = r(2, 6) * 5, c = r(2, 6) * 5; return isi('p1l', 1, `${pilih(r, ANAK)} mengerjakan tiga bagian tugas: ${a}, ${b}, dan ${c} menit. Berapa lama kalau dikerjakan sendiri?`, a + b + c, 'menit', [], `waktu sendirian = ${a} menit + ${b} menit + ${c} menit = ${a + b + c} menit`); }),
    baru('p1m', 2, r => { const a = r(2, 5) * 10, b = r(2, 5) * 10, c = r(5, 9) * 10, m = Math.max(a + b, c); return isi('p1m', 2, `Tim 1 mengerjakan dua bagian: ${a} menit dan ${b} menit. Tim 2 mengerjakan satu bagian: ${c} menit. Berapa menit sampai semuanya selesai?`, m, 'menit', [], `waktu tim 1 = ${a} menit + ${b} menit = ${a + b} menit\nwaktu tim 2 = ${c} menit\nyang paling lama = ${m} menit`); }),
    baru('p1n', 3, r => { const n = pilih(r, [2, 3, 4]), t = pilih(r, [60, 120, 180, 240]); return isi('p1n', 3, `Pekerjaan ${t} menit dibagi rata untuk ${n} orang dan dikerjakan bersamaan. Berapa menit yang dihemat dibanding sendirian?`, t - t / n, 'menit', [], `waktu bersama = ${t} / ${n} = ${t / n} menit\nhemat = ${t} menit − ${t / n} menit = ${t - t / n} menit`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 14, tujuan: ['Menemukan pola berulang, bertumbuh, dan kesamaan', 'Memakai pola untuk memperkirakan yang berikutnya'],
  langkah: [
    langkah('Lampu hias yang mati',
      bicara(['box', 'Lampunya merah, kuning, hijau, merah, kuning, … yang keenam mati!'], ['bot', 'Warnanya hijau. Aku tidak melihatnya, aku melihat polanya.', 'senang']),
      cek('Lampu ke-7 warnanya…', ['Merah', 'Kuning', 'Hijau'], 'Sesudah tiga lampu, urutannya kembali ke awal.', 'Tulis urutannya dari lampu 1 sampai 7.')),
    langkah('Tiga macam pola',
      teks('**Pengenalan pola** berarti mencari kesamaan atau keteraturan, supaya kita tidak memulai dari nol setiap kali.'),
      tabel([['Pola', 'Artinya', 'Contoh'], ['Berulang', 'kembali ke awal', 'Sen, Sel, …, Min, Sen'], ['Bertumbuh', 'berubah teratur', '5, 9, 13, 17'], ['Kesamaan', 'cirinya sama', 'soal yang sama-sama mencari rata-rata']])),
    langkah('Segitiga dari korek api',
      alat('PolaKorek', 'Tambah segitiganya. Perhatikan berapa batang yang bertambah.', { misi: { teks: 'Buat 12 segitiga. Sebelum menggeser, tebak dulu batangnya.', hasil: '12 segitiga perlu 3 + 11 × 2 = 25 batang.' } }),
      ingat('Kalau polanya sudah ketemu, kamu tidak perlu menggambar semuanya. Cukup dihitung.')),
    langkah('Rumus pola yang bertambah tetap',
      rumus('suku ke-n = suku pertama + (n − 1) × beda'),
      contoh('Kursi yang bertambah', 'Baris pertama aula berisi 12 kursi, dan tiap baris di belakangnya bertambah 3 kursi. Berapa kursi di baris ke-9?', [
        ['beda = kursi yang bertambah tiap baris', 'beda = 3 kursi'],
        ['suku ke-n = suku pertama + (n − 1) × beda', 'baris ke-9 = 12 + (9 − 1) × 3 = 12 + 24 = 36 kursi', 'Dikurangi 1 karena baris pertama belum mendapat tambahan.']
      ], 'Baris ke-9 berisi 36 kursi'),
      cekAngka('Deret 4, 9, 14, 19, … Berapa suku ke-8?', 39, '', '4 + 7 × 5 = 39.', 'Bedanya 5. Dari suku ke-1 ke suku ke-8 ada berapa kali tambah?', 'suku ke-8 = 4 + (8 − 1) × 5 = 4 + 35 = 39')),
    langkah('Pola yang berulang',
      contoh('Hari ke-30', 'Hari ini Rabu. Hari apa 30 hari lagi?', [
        ['nama hari berulang tiap 7 hari', '30 = 4 × 7 + 2', 'Empat minggu penuh kembali ke Rabu, lalu sisa 2 hari.'], ['maju sebanyak sisanya', 'Rabu maju 2 hari = Jumat']
      ], '30 hari lagi hari Jumat'),
      cek('Hari ini Senin. 15 hari lagi hari…', ['Selasa', 'Senin', 'Rabu'], '15 = 2 × 7 + 1, jadi maju satu hari dari Senin.', 'Berapa minggu penuh di dalam 15 hari, dan berapa sisanya?')),
    langkah('Uji dulu polanya',
      awas('Pola dari dua data saja sering menipu. Deret 2, 4, … bisa berlanjut 6 (ditambah 2) atau 8 (dikali 2). Cek pada data berikutnya.'),
      cek('Dua kali memakai baju biru, dua kali nilainya bagus. Kesimpulan yang hati-hati…', ['Datanya terlalu sedikit untuk disebut pola', 'Baju biru membuat pintar', 'Nilai berikutnya pasti bagus'], 'Bisa saja kebetulan. Yang lebih masuk akal: ia belajar.', 'Apakah warna baju bisa memengaruhi jawaban ulangan?')),
    langkah('Ringkasan',
      catat('**Pengenalan pola**: mencari kesamaan atau keteraturan.', 'Macamnya: berulang, bertumbuh, dan kesamaan.', '**suku ke-n = suku pertama + (n − 1) × beda**', 'Uji polanya pada data lain sebelum dipakai.'))
  ],
  latihan: [
    isi('p2a', 1, 'Lanjutkan: 7, 13, 19, 25, …', 31, '', [], 'beda = 13 − 7 = 6\nberikutnya = 25 + 6 = 31'),
    isi('p2b', 1, 'Lanjutkan: 50, 44, 38, 32, …', 26, '', [], 'beda = 50 − 44 = 6, dan nilainya berkurang\nberikutnya = 32 − 6 = 26'),
    pg('p2c', 1, 'Pola manik: biru, putih, putih, biru, putih, putih, … Manik ke-10 berwarna…', ['Biru', 'Putih', 'Hijau', 'Tidak bisa ditentukan'], 'Polanya berulang tiap 3 manik. 10 = 3 × 3 + 1, jadi sama dengan manik pertama.'),
    pasang('p2d', 1, 'Pasangkan contoh dengan macam polanya.', [['Lampu lalu lintas', 'berulang'], ['Tabungan naik Rp5.000 tiap minggu', 'bertumbuh'], ['Ayam, bebek, dan itik sama-sama bertelur', 'kesamaan']], 'Lampu kembali ke awal, tabungan bertambah tetap, dan ketiga unggas punya ciri yang sama.'),
    isi('p2e', 2, 'Meja pertama cukup untuk 6 orang. Tiap meja yang disambung menambah 4 orang. Berapa orang untuk 7 meja?', 30, 'orang', [], 'banyak orang = 6 + (7 − 1) × 4 = 6 + 24 = 30 orang'),
    bs('p2f', 1, 'Kalau dua data pertama cocok dengan sebuah pola, polanya pasti benar.', false, 'Perlu lebih banyak data. Dua data bisa cocok dengan banyak pola.'),
    pg('p2g', 2, 'Hari ini Sabtu. Tugas dikumpulkan 20 hari lagi, yaitu hari…', ['Jumat', 'Sabtu', 'Kamis', 'Minggu'], '20 = 2 × 7 + 6\nSabtu maju 6 hari = Jumat'),
    semua('p2h', 2, 'Pilih semua deret yang bedanya tetap.', ['3, 8, 13, 18', '90, 80, 70, 60', '1, 2, 3, 4'], ['1, 3, 9, 27', '2, 3, 5, 8'], 'Tiga deret itu selalu bertambah atau berkurang sebanyak yang sama.'),
    isi('p2i', 2, 'Seekor bakteri membelah menjadi 2 tiap 20 menit. Mulai dari 1 bakteri, berapa jumlahnya sesudah 100 menit?', 32, 'bakteri', [], 'banyak pembelahan = 100 / 20 = 5 kali\njumlah = 2 × 2 × 2 × 2 × 2 = 32 bakteri'),
    pg('p2j', 2, 'Kemarin Ilham menyelesaikan soal keliling kolam. Hari ini soalnya keliling lapangan. Memakai cara yang sama disebut memanfaatkan…', ['Pola kesamaan', 'Dekomposisi', 'Pola berulang', 'Kebetulan'], 'Kedua masalah mirip, jadi caranya bisa dipakai lagi.'),
    isi('p2k', 3, 'Suku pertama sebuah pola 5, dan suku ke-6 adalah 40. Bedanya tetap. Berapa bedanya?', 7, '', [], 'dari suku ke-1 ke suku ke-6 ada 5 kali tambah\nbeda = (40 − 5) / 5 = 7'),
    baru('p2l', 1, r => { const a = r(2, 20), b = r(3, 9), L = [0, 1, 2, 3].map(i => a + i * b); return isi('p2l', 1, `Lanjutkan: ${L.join(', ')}, …`, a + 4 * b, '', [], `beda = ${L[1]} − ${L[0]} = ${b}\nberikutnya = ${L[3]} + ${b} = ${a + 4 * b}`); }),
    baru('p2m', 2, r => { const a = r(3, 15), b = r(2, 8), n = r(7, 15); return isi('p2m', 2, `Suku pertama ${a}, bedanya ${b}. Berapa suku ke-${n}?`, a + (n - 1) * b, '', [], `suku ke-${n} = ${a} + (${n} − 1) × ${b} = ${a} + ${(n - 1) * b} = ${a + (n - 1) * b}`); }),
    baru('p2n', 3, r => { const H = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'], h = r(0, 6), n = r(16, 40), s = n % 7, k = (h + s) % 7, O = [k, (k + 1) % 7, (k + 3) % 7, (k + 6) % 7]; return pg('p2n' + h + '-' + n, 3, `Hari ini ${H[h]}. ${n} hari lagi hari apa?`, O.map(i => H[i]), `${n} = ${Math.floor(n / 7)} × 7 + ${s}\n${H[h]} maju ${s} hari jatuh pada ${H[k]}.`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 14, tujuan: ['Memilih informasi yang penting sesuai tujuan', 'Memakai peta sederhana untuk mencari rute'],
  langkah: [
    langkah('Petunjuk yang kepanjangan',
      bicara(['box', 'Rumahku dekat pohon mangga, pagarnya biru, tetangganya punya kucing tiga, …', 'senang'], ['bot', 'Box, aku hanya perlu nama jalan dan nomornya.', 'biasa']),
      cek('Mengapa Bot tidak perlu tahu jumlah kucingnya?', ['Tidak menolongnya sampai ke rumah Box', 'Bot takut kucing', 'Kucingnya bisa bertambah'], 'Informasinya benar, tetapi tidak berguna untuk tujuan itu.', 'Tujuan Bot adalah menemukan rumah. Apakah kucing menolong?')),
    langkah('Menyaring',
      teks('**Abstraksi** adalah memilih informasi yang penting untuk tujuan tertentu, dan menyisihkan sisanya. Yang disisihkan bukan berarti salah, hanya belum diperlukan.'),
      alat('SaringInfo', 'Pilih informasi yang penting untuk tiap tujuan, lalu tekan Periksa.', { misi: { teks: 'Kerjakan kedua tujuannya.', hasil: 'Busnya sama, tetapi informasi pentingnya berbeda karena tujuannya berbeda.' } })),
    langkah('Satu pertanyaan pemandu',
      catat('Apa **tujuan**ku?', 'Kalau informasi ini kubuang, apakah jawabannya **berubah**?', 'Berubah: simpan. Tidak berubah: sisihkan.'),
      cek('Tujuannya menghitung ongkos pulang pergi. Mana yang harus disimpan?', ['Ongkos sekali jalan', 'Warna angkutan', 'Lagu yang diputar sopir'], 'Ongkos pulang pergi dihitung dari ongkos sekali jalan.', 'Informasi mana yang mengubah hasil hitungannya?')),
    langkah('Peta adalah abstraksi',
      teks('Peta ini tidak menggambar rumah, pohon, atau tikungan kecil. Yang tersisa hanya tempat penting, jalan, dan **jaraknya dalam meter**.'),
      alat('RuteDekat', 'Tekan tempat yang terhubung untuk berjalan dari rumah ke sekolah.', { misi: { teks: 'Coba beberapa rute sampai ketemu yang terpendek.', hasil: 'Rumah, Pasar, Jembatan, Sekolah: 1.050 m.' } })),
    langkah('Menghitung rute',
      rumus('jarak rute = jumlah jarak tiap ruas'),
      contoh('Lewat mana?', 'Dari rumah ke masjid 300 m, masjid ke lapangan 500 m, lapangan ke sekolah 400 m. Rute lain 1.050 m. Berapa selisihnya?', [
        ['jarak rute = jumlah jarak tiap ruas', 'jarak lewat masjid = 300 m + 500 m + 400 m = 1.200 m'],
        ['selisih = jarak terpanjang − jarak terpendek', 'selisih = 1.200 m − 1.050 m = 150 m']
      ], 'Lewat masjid 150 m lebih jauh'),
      cekAngka('Rute A: 250 m, 400 m, 150 m. Rute B: 350 m, 300 m. Berapa meter selisihnya?', 150, 'm', '800 − 650 = 150 m.', 'Jumlahkan dulu tiap rutenya.', 'rute A = 250 m + 400 m + 150 m = 800 m\nrute B = 350 m + 300 m = 650 m\nselisih = 800 m − 650 m = 150 m')),
    langkah('Abstraksi di sekitarmu',
      tabel([['Benda', 'Yang disimpan', 'Yang disisihkan'], ['Ikon tempat sampah', 'fungsi menghapus', 'cara komputer menghapus'], ['Jadwal pelajaran', 'hari, jam, mapel', 'isi pelajarannya'], ['Rambu jalan', 'arti perintahnya', 'penjelasan panjang']]),
      cek('Denah kelas untuk mengatur tempat duduk cukup memuat…', ['Letak meja dan nama siswa', 'Warna cat dan merek kipas', 'Tinggi langit-langit'], 'Itu yang dipakai untuk mengatur duduk.', 'Apa tujuan denahnya?')),
    langkah('Ringkasan',
      catat('**Abstraksi**: memilih informasi yang penting untuk suatu tujuan.', 'Tujuan berbeda, informasi penting berbeda.', 'Peta, ikon, dan jadwal adalah hasil abstraksi.', '**jarak rute = jumlah jarak tiap ruas**'))
  ],
  latihan: [
    semua('p3a', 1, 'Kamu mau membeli seragam olahraga untuk adik. Pilih semua informasi yang penting.', ['Ukuran badan adik', 'Harga', 'Warna yang diwajibkan sekolah'], ['Nama penjualnya', 'Cuaca hari ini'], 'Ukuran, harga, dan warna wajib menentukan seragam mana yang dibeli.'),
    pg('p3b', 1, 'Tujuannya memilih tempat berkemah yang aman. Informasi yang paling bisa disisihkan adalah…', ['Bentuk awan kemarin', 'Jarak ke sungai', 'Letak pos penjaga', 'Kemiringan tanah'], 'Awan kemarin tidak menentukan aman atau tidaknya tempat itu.'),
    bs('p3c', 1, 'Informasi yang penting untuk satu tujuan pasti penting untuk semua tujuan.', false, 'Warna bus tidak penting untuk naik, tetapi penting untuk menggambarnya.'),
    isi('p3d', 1, 'Rute ke pantai: 1,2 km, lalu 0,8 km, lalu 2,5 km. Berapa jaraknya?', 4.5, 'km', [], 'jarak rute = 1,2 km + 0,8 km + 2,5 km = 4,5 km'),
    pg('p3e', 1, 'Mengapa peta tidak menggambar setiap pohon?', ['Tidak diperlukan untuk menemukan jalan', 'Pohon tidak punya nama', 'Kertasnya mahal', 'Pohon selalu berpindah'], 'Peta menyisihkan yang tidak menolong tujuannya.'),
    pasang('p3f', 2, 'Pasangkan tujuan dengan informasi yang paling penting.', [['Menghubungi wali murid', 'nomor telepon'], ['Menyusun barisan upacara', 'tinggi badan'], ['Membagi kelompok piket', 'nama dan hari']], 'Informasi yang dipilih harus menolong tujuannya.'),
    isi('p3g', 2, 'Rute A 900 m. Rute B terdiri dari 350 m, 200 m, dan 270 m. Berapa meter rute B lebih pendek?', 80, 'm', [], 'rute B = 350 m + 200 m + 270 m = 820 m\nselisih = 900 m − 820 m = 80 m'),
    pg('p3h', 2, 'Soal: "Rizki, 13 tahun, berbaju hijau, membeli 4 pensil seharga Rp2.500 sebuah. Berapa ia membayar?" Informasi yang dipakai…', ['4 pensil dan Rp2.500', '13 tahun dan 4 pensil', 'Baju hijau dan Rp2.500', 'Semuanya'], 'bayar = 4 × Rp2.500 = Rp10.000\nUmur dan warna bajunya tidak mengubah hasil.'),
    pg('p3i', 2, 'Ikon amplop di HP adalah abstraksi karena…', ['Mewakili pesan tanpa menunjukkan cara kerjanya', 'Bentuknya bagus', 'Ukurannya kecil', 'Harus dibayar'], 'Kita cukup tahu fungsinya, tidak perlu tahu program di baliknya.'),
    urut('p3j', 2, 'Urutkan langkah melakukan abstraksi.', ['Menentukan tujuan', 'Mendaftar semua informasi', 'Memeriksa mana yang mengubah jawaban', 'Menyimpan yang penting saja'], 'Tujuan ditentukan dulu, karena tujuan yang menentukan mana yang penting.'),
    pg('p3k', 3, 'Rute lewat pasar 1.000 m tetapi macet, 25 menit. Rute lewat taman 1.300 m, 18 menit. Tujuannya sampai paling cepat. Informasi yang menentukan…', ['Waktu tempuh', 'Jarak', 'Nama tamannya', 'Banyak toko di pasar'], 'Tujuannya paling cepat, bukan paling dekat. Lewat taman lebih cepat 25 menit − 18 menit = 7 menit.'),
    baru('p3l', 1, r => { const a = r(2, 9) * 50, b = r(2, 9) * 50, c = r(2, 9) * 50; return isi('p3l', 1, `Rute terdiri dari tiga ruas: ${a} m, ${b} m, dan ${c} m. Berapa jaraknya?`, a + b + c, 'm', [], `jarak rute = ${a} m + ${b} m + ${c} m = ${angka(a + b + c)} m`); }),
    baru('p3m', 2, r => { const a = r(3, 9) * 50, b = r(3, 9) * 50, k = r(1, 6) * 50, c = a + b + k; return isi('p3m', 2, `Rute A ${angka(c)} m. Rute B: ${a} m lalu ${b} m. Berapa meter rute B lebih pendek?`, k, 'm', [], `rute B = ${a} m + ${b} m = ${angka(a + b)} m\nselisih = ${angka(c)} m − ${angka(a + b)} m = ${k} m`); }),
    baru('p3n', 3, r => { const d = pilih(r, [600, 900, 1200, 1500]), v = pilih(r, [50, 60, 75]), t = d / v; return isi('p3n', 3, `Rute terpendek ${angka(d)} m. ${pilih(r, ANAK)} berjalan ${v} m tiap menit. Berapa menit perjalanannya?`, t, 'menit', [], `waktu = jarak / kecepatan = ${angka(d)} / ${v} = ${angka(t)} menit`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 16, tujuan: ['Menyusun algoritma dengan langkah yang jelas', 'Membaca pseudocode dan diagram alir yang bercabang'],
  langkah: [
    langkah('Resep yang salah urut',
      bicara(['box', 'Aku sudah mengikuti resepnya: aduk teh, tuang air, masukkan gula, … kok aneh?', 'biasa'], ['bot', 'Kamu mengaduk sebelum ada airnya, Box.', 'senang']),
      cek('Apa yang salah?', ['Urutan langkahnya', 'Bahannya', 'Gelasnya'], 'Langkahnya sama, urutannya berbeda, hasilnya berbeda.', 'Bahan Box lengkap. Lihat langkah mana yang terlalu cepat.')),
    langkah('Algoritma',
      teks('**Algoritma** adalah urutan langkah yang jelas untuk menyelesaikan masalah. Algoritma yang baik punya empat ciri.'),
      catat('Ada **awal dan akhir**.', 'Tiap langkahnya **jelas**, tidak menimbulkan pertanyaan.', 'Ada **masukan** dan **keluaran**.', 'Langkahnya **bisa dilakukan**.'),
      cek('Langkah mana yang jelas untuk sebuah robot?', ['Panaskan 2 menit', 'Panaskan secukupnya', 'Panaskan sampai enak'], 'Robot tahu kapan berhenti.', 'Langkah mana yang hasilnya sama walaupun orangnya berbeda?')),
    langkah('Menulisnya: pseudocode',
      teks('**Pseudocode** menulis algoritma dengan kata sehari-hari yang rapi. Kata berhuruf besar adalah kata kuncinya.'),
      kode('Menentukan tuntas atau belum', 'MULAI', 'BACA nilai', 'JIKA nilai ≥ 70 MAKA', '  TULIS "Tuntas"', 'SELAIN ITU', '  TULIS "Penguatan"', 'SELESAI'),
      cek('Nilainya 70. Apa yang ditulis?', ['Tuntas', 'Penguatan', 'Tidak ada'], 'Tanda ≥ berarti lebih dari atau sama dengan. Nilai 70 memenuhi.', 'Baca lagi tandanya: lebih dari **atau sama dengan** 70.')),
    langkah('Menggambarnya: diagram alir',
      alat('AlurNilai', 'Ini pseudocode tadi dalam bentuk gambar. Atur nilainya, lalu jalankan.', { misi: { teks: 'Jalankan sampai kedua cabangnya pernah dilewati.', hasil: 'Satu algoritma, dua jalan. Yang menentukan adalah syaratnya.' } }),
      tabel([['Bentuk', 'Namanya', 'Gunanya'], ['Lonjong', 'terminal', 'mulai dan selesai'], ['Jajar genjang', 'masukan, keluaran', 'membaca, menampilkan'], ['Persegi panjang', 'proses', 'menghitung, mengerjakan'], ['Belah ketupat', 'keputusan', 'memilih Ya atau Tidak']])),
    langkah('Menghitung lewat algoritma',
      kode('Ongkos kirim', 'MULAI', 'BACA berat', 'JIKA berat ≤ 2 MAKA', '  HITUNG ongkos = 10.000', 'SELAIN ITU', '  HITUNG ongkos = 10.000 + (berat − 2) × 4.000', 'TULIS ongkos', 'SELESAI'),
      contoh('Paket 5 kg', 'Berat paketnya 5 kg, dan ongkosnya dalam rupiah. Berapa yang ditulis algoritma itu?', [
        ['periksa syaratnya: berat ≤ 2?', '5 ≤ 2 tidak benar, jadi ambil cabang SELAIN ITU'], ['ongkos = 10.000 + (berat − 2) × 4.000', 'ongkos = 10.000 + (5 − 2) × 4.000 = 10.000 + 12.000 = 22.000']
      ], 'Ongkosnya Rp22.000'),
      cekAngka('Berat paketnya 4 kg. Berapa rupiah ongkosnya?', 18000, 'rupiah', '10.000 + 2 × 4.000 = 18.000.', '4 lebih dari 2, jadi pakai cabang SELAIN ITU.', 'ongkos = 10.000 + (4 − 2) × 4.000 = 10.000 + 8.000 = 18.000')),
    langkah('Periksa di batasnya',
      awas('Kesalahan paling sering ada di batas. Selalu uji tiga nilai: tepat di batas, sedikit di bawah, dan sedikit di atas.'),
      cekLain({ type: 'urut', pertanyaan: 'Susun algoritma mengambil uang di mesin ATM.', urutan: ['Masukkan kartu', 'Ketik PIN', 'Pilih jumlah uang', 'Ambil uang dan kartu'], ya: 'Tiap langkah memerlukan hasil langkah sebelumnya.', tidak: 'Bisakah mesin mengeluarkan uang sebelum tahu siapa kamu?', pembahasan: 'Kartu dikenali dulu, lalu PIN, jumlah, dan terakhir uangnya diambil.' })),
    langkah('Ringkasan',
      catat('**Algoritma**: urutan langkah yang jelas untuk menyelesaikan masalah.', '**Pseudocode**: ditulis dengan kata. **Diagram alir**: digambar.', 'Belah ketupat selalu punya dua cabang: Ya dan Tidak.', '≥ berarti lebih dari atau sama dengan, ≤ berarti kurang dari atau sama dengan.', 'Uji algoritma di batas syaratnya.'))
  ],
  latihan: [
    urut('p4a', 1, 'Urutkan algoritma meminjam buku di perpustakaan.', ['Mencari bukunya di rak', 'Membawanya ke petugas', 'Petugas mencatat tanggal kembali', 'Membawa bukunya pulang'], 'Bukunya dicari dulu, dicatat, baru dibawa pulang.'),
    pasang('p4b', 1, 'Pasangkan bentuk dengan gunanya di diagram alir.', [['Lonjong', 'mulai dan selesai'], ['Belah ketupat', 'keputusan'], ['Persegi panjang', 'proses'], ['Jajar genjang', 'masukan dan keluaran']], 'Bentuknya sudah disepakati supaya semua orang membacanya sama.'),
    pg('p4c', 1, 'JIKA suhu > 30 MAKA nyalakan kipas. Suhunya 30 °C. Yang terjadi…', ['Kipas tidak menyala', 'Kipas menyala', 'Kipas rusak', 'Kipas menyala separuh'], '30 tidak lebih dari 30, jadi syaratnya tidak terpenuhi.'),
    bs('p4d', 1, 'Kotak keputusan di diagram alir punya satu jalan keluar saja.', false, 'Jalan keluarnya dua: Ya dan Tidak.'),
    pg('p4e', 1, 'Manakah langkah yang belum jelas?', ['Tunggu sebentar', 'Potong menjadi 4 bagian', 'Tuang 200 mL air', 'Aduk 10 kali'], '"Sebentar" bisa berarti lama yang berbeda bagi tiap orang.'),
    isi('p4f', 2, 'BACA harga. JIKA harga ≥ 50.000 MAKA HITUNG bayar = harga − 5.000. Harganya Rp62.000. Berapa rupiah bayarnya?', 57000, 'rupiah', [], '62.000 memenuhi syarat ≥ 50.000\nbayar = 62.000 − 5.000 = 57.000'),
    isi('p4g', 2, 'HITUNG luas = panjang × lebar, lalu TULIS luas. Masukannya panjang 14 cm dan lebar 9 cm. Berapa keluarannya?', 126, 'cm²', [], 'luas = 14 × 9 = 126'),
    semua('p4h', 2, 'Syaratnya nilai ≥ 70. Pilih nilai yang paling berguna untuk menguji batasnya.', ['69', '70', '71'], ['5', '100'], 'Kesalahan tanda ≥ dan > hanya terlihat di sekitar batasnya.'),
    pg('p4i', 2, 'Parkir motor Rp2.000 untuk jam pertama, lalu Rp1.000 tiap jam berikutnya. Rumus untuk lama lebih dari 1 jam…', ['2.000 + (jam − 1) × 1.000', '2.000 × jam', '3.000 × jam', '2.000 + jam × 1.000'], 'Jam pertama sudah dihitung Rp2.000, jadi yang dikali Rp1.000 hanya sisanya.'),
    pg('p4j', 2, 'Algoritma cuci tangan: MULAI, basahi tangan, gosok sabun 20 detik, bilas. Apa yang kurang?', ['SELESAI', 'Warna sabun', 'Nama pemakainya', 'Merek kerannya'], 'Algoritma harus punya akhir yang jelas.'),
    isi('p4k', 3, 'SET x = 3. ULANGI 4 kali: x = x × 2. Lalu TULIS x. Berapa keluarannya?', 48, '', [], 'ulangan 1: x = 3 × 2 = 6\nulangan 2: x = 6 × 2 = 12\nulangan 3: x = 12 × 2 = 24\nulangan 4: x = 24 × 2 = 48'),
    baru('p4l', 1, r => { const b = pilih(r, [60, 65, 70, 75, 80]), v = b + pilih(r, [-3, -1, 0, 1, 4]), ya = v >= b; return pg('p4l' + b + '-' + v, 1, `JIKA nilai ≥ ${b} MAKA TULIS "Hebat", SELAIN ITU TULIS "Coba lagi". Nilainya ${v}. Yang ditulis…`, ya ? ['Hebat', 'Coba lagi', 'Tidak ada'] : ['Coba lagi', 'Hebat', 'Tidak ada'], ya ? `${v} memenuhi syarat ≥ ${b}.` : `${v} kurang dari ${b}, jadi memakai cabang SELAIN ITU.`); }),
    baru('p4m', 2, r => { const j = r(3, 9), a = pilih(r, [2000, 3000, 5000]), b = pilih(r, [1000, 1500, 2000]); return isi('p4m', 2, `Sewa sepeda: HITUNG biaya = ${angka(a)} + (jam − 1) × ${angka(b)}. Lamanya ${j} jam. Berapa rupiah biayanya?`, a + (j - 1) * b, 'rupiah', [], `biaya = ${angka(a)} + (${j} − 1) × ${angka(b)} = ${angka(a)} + ${angka((j - 1) * b)} = ${angka(a + (j - 1) * b)}`); }),
    baru('p4n', 3, r => { const x = r(2, 9), b = r(2, 7), n = r(3, 6); return isi('p4n', 3, `SET x = ${x}. ULANGI ${n} kali: x = x + ${b}. Lalu TULIS x. Berapa keluarannya?`, x + n * b, '', [], `x bertambah ${b} sebanyak ${n} kali\nx = ${x} + ${n} × ${b} = ${x + n * b}`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 16, tujuan: ['Memakai empat pilar untuk satu masalah nyata', 'Menguji dan memperbaiki algoritma'],
  langkah: [
    langkah('Empat ujian, sepuluh jam',
      bicara(['box', 'Minggu depan ada empat ujian, dan waktuku hanya 10 jam!', 'kaget'], ['bot', 'Kita punya empat alat untuk menyelesaikannya.', 'senang']),
      cek('Apa yang sebaiknya dikerjakan lebih dulu?', ['Memecah masalahnya', 'Membuka buku mana saja', 'Menunda sampai besok'], 'Tahu bagiannya dulu, baru mengatur waktunya.', 'Ingat pertemuan pertama.')),
    langkah('Empat pilar',
      tabel([['Pilar', 'Pertanyaannya', 'Untuk ujian Box'], ['Dekomposisi', 'bagiannya apa saja?', 'IPA, Matematika, PPKn, Inggris'], ['Pola', 'mana yang mirip?', 'IPA dan Matematika sama-sama hitungan'], ['Abstraksi', 'apa yang penting?', 'bab yang belum dikuasai'], ['Algoritma', 'urutannya bagaimana?', 'yang paling sulit lebih dulu']]),
      cek('Box menulis: "warna sampul buku tidak perlu dicatat". Pilar yang ia pakai…', ['Abstraksi', 'Dekomposisi', 'Algoritma'], 'Ia menyisihkan yang tidak mengubah rencananya.', 'Pilar mana yang memilih informasi?')),
    langkah('Membagi waktu dengan angka',
      rumus('waktu tiap bagian = bobot / jumlah bobot × waktu tersedia'),
      contoh('Sepuluh jam untuk empat ujian', 'Box memberi bobot kesulitan: IPA 3, Matematika 4, PPKn 1, Inggris 2. Waktunya 10 jam. Berapa jam untuk Matematika?', [
        ['jumlah bobot = semua bobot dijumlahkan', 'jumlah bobot = 3 + 4 + 1 + 2 = 10'],
        ['waktu tiap bagian = bobot / jumlah bobot × waktu tersedia', 'waktu Matematika = 4 / 10 × 10 jam = 4 jam', 'Dengan cara yang sama: IPA 3 jam, PPKn 1 jam, Inggris 2 jam.']
      ], 'Matematika mendapat 4 jam'),
      cekAngka('Bobotnya 2, 3, dan 1. Waktunya 12 jam. Berapa jam untuk bagian yang bobotnya 3?', 6, 'jam', '3 / 6 × 12 jam = 6 jam.', 'Jumlah bobotnya 2 + 3 + 1.', 'jumlah bobot = 2 + 3 + 1 = 6\nwaktu = 3 / 6 × 12 jam = 6 jam')),
    langkah('Bot mengikuti perintahmu',
      alat('BotLangkah', 'Susun perintahnya, lalu jalankan. Bot menurut persis, termasuk kalau perintahnya salah.', { misi: { teks: 'Antar Bot ke bintang tanpa menabrak batu.', hasil: 'Rute dipecah, disaring, lalu disusun. Itu keempat pilarnya.' } })),
    langkah('Salah itu bagian dari caranya',
      teks('Mencari dan membetulkan kesalahan disebut **debugging**. Jangan menghapus semuanya. Cari langkah pertama yang hasilnya berbeda dari harapan, lalu betulkan di sana.'),
      cekLain({ type: 'urut', pertanyaan: 'Urutkan cara membetulkan algoritma.', urutan: ['Jalankan dari awal', 'Temukan langkah pertama yang salah', 'Betulkan langkah itu saja', 'Jalankan lagi untuk memeriksa'], ya: 'Satu perbaikan, lalu diuji lagi.', tidak: 'Bagaimana kamu tahu mana yang salah kalau belum dijalankan?', pembahasan: 'Jalankan, temukan, betulkan, lalu jalankan lagi.' })),
    langkah('Lebih dari satu jawaban',
      teks('Dua algoritma bisa sama-sama benar. Yang lebih **efisien** memerlukan langkah, waktu, atau tenaga yang lebih sedikit.'),
      cek('Rute A 8 perintah dan rute B 12 perintah, keduanya sampai. Mana yang lebih efisien?', ['Rute A', 'Rute B', 'Sama saja'], 'Hasilnya sama dengan langkah lebih sedikit.', 'Bandingkan banyak perintahnya.')),
    langkah('Ringkasan',
      catat('Empat pilar: **dekomposisi, pengenalan pola, abstraksi, algoritma**.', '**waktu tiap bagian = bobot / jumlah bobot × waktu tersedia**', '**Debugging**: mencari langkah pertama yang salah, lalu membetulkannya.', 'Algoritma yang efisien mencapai hasil yang sama dengan langkah lebih sedikit.'))
  ],
  latihan: [
    pasang('p5a', 1, 'Pasangkan kegiatan dengan pilarnya.', [['Membagi proyek menjadi lima tugas', 'dekomposisi'], ['Menyadari tiap Senin selalu ramai', 'pengenalan pola'], ['Hanya mencatat harga dan jumlah', 'abstraksi'], ['Menulis urutan kerjanya', 'algoritma']], 'Memecah, mencari keteraturan, menyaring, dan mengurutkan.'),
    isi('p5b', 1, 'Bobot tiga tugas 1, 2, dan 2. Waktunya 10 jam. Berapa jam untuk tugas yang bobotnya 1?', 2, 'jam', [], 'jumlah bobot = 1 + 2 + 2 = 5\nwaktu = 1 / 5 × 10 jam = 2 jam'),
    pg('p5c', 1, 'Mencari lalu membetulkan kesalahan dalam algoritma disebut…', ['Debugging', 'Abstraksi', 'Dekomposisi', 'Browsing'], 'Debugging berarti mencari dan membetulkan kesalahan.'),
    bs('p5d', 1, 'Untuk satu masalah hanya ada satu algoritma yang benar.', false, 'Bisa banyak. Kita memilih yang paling efisien.'),
    pg('p5e', 2, 'Bot menghadap ke utara. Sesudah PUTAR KANAN dua kali, Bot menghadap ke…', ['Selatan', 'Utara', 'Timur', 'Barat'], 'Putaran pertama ke timur, putaran kedua ke selatan.'),
    pg('p5f', 2, 'Kantin selalu antre panjang. Nisa mencatat antrean lima hari dan melihat yang terpanjang selalu saat istirahat pertama. Pilar yang ia pakai…', ['Pengenalan pola', 'Abstraksi', 'Algoritma', 'Dekomposisi'], 'Ia menemukan keteraturan dari data lima hari.'),
    isi('p5g', 2, 'Waktu 180 menit dibagi untuk tiga bagian dengan bobot 4, 3, dan 2. Berapa menit untuk bagian yang bobotnya 3?', 60, 'menit', [], 'jumlah bobot = 4 + 3 + 2 = 9\nwaktu = 3 / 9 × 180 menit = 60 menit'),
    urut('p5h', 2, 'Urutkan pemakaian keempat pilar untuk merencanakan perpisahan kelas.', ['Menulis bagian acaranya: tempat, makanan, hiburan', 'Melihat acara tahun lalu yang mirip', 'Memilih informasi yang diperlukan saja', 'Menyusun urutan kerjanya'], 'Dekomposisi, pola, abstraksi, lalu algoritma.'),
    pg('p5i', 2, 'Sebuah algoritma 10 langkah. Langkah 1 sampai 6 hasilnya benar, langkah 7 salah. Yang dilakukan…', ['Membetulkan langkah 7, lalu menjalankan lagi', 'Menghapus semuanya', 'Mengganti langkah 1', 'Menambah langkah 11'], 'Perbaiki tepat di langkah pertama yang salah.'),
    isi('p5j', 2, 'Rute A perlu 15 perintah, rute B 12 perintah. Berapa persen perintah yang dihemat rute B dibanding A?', 20, '%', [], 'selisih = 15 − 12 = 3\nhemat = 3 / 15 × 100% = 20%'),
    pg('p5k', 3, 'Bot menghadap ke timur: MAJU 3, PUTAR KIRI, MAJU 2, PUTAR KIRI, MAJU 1. Dari tempat awal, Bot berada…', ['2 petak ke timur, 2 petak ke utara', '4 petak ke timur, 2 petak ke utara', '3 petak ke timur, 1 petak ke utara', '2 petak ke timur, 2 petak ke selatan'], 'Maju 3 ke timur, berbelok ke utara maju 2, lalu berbelok ke barat maju 1.\nke timur = 3 − 1 = 2 petak'),
    baru('p5l', 1, r => { const b = pilih(r, [[1, 2, 3], [2, 3, 5], [1, 1, 2], [3, 4, 5]]), J = b[0] + b[1] + b[2], k = pilih(r, [2, 3, 5]), i = r(0, 2); return isi('p5l', 1, `Bobot tiga tugas ${b.join(', ').replace(/, (\d+)$/, ', dan $1')}. Waktunya ${J * k} jam. Berapa jam untuk tugas yang bobotnya ${b[i]}?`, b[i] * k, 'jam', [], `jumlah bobot = ${b.join(' + ')} = ${J}\nwaktu = ${b[i]} / ${J} × ${J * k} jam = ${b[i] * k} jam`); }),
    baru('p5m', 2, r => { const A = ['utara', 'timur', 'selatan', 'barat'], a = r(0, 3), k = r(1, 3), kanan = r(0, 1), z = (a + (kanan ? k : 4 - k)) % 4, U = s => s[0].toUpperCase() + s.slice(1); return pg('p5m' + a + k + kanan, 2, `Bot menghadap ke ${A[a]}. Sesudah PUTAR ${kanan ? 'KANAN' : 'KIRI'} ${k} kali, Bot menghadap ke…`, [0, 1, 2, 3].map(i => U(A[(z + i) % 4])), `Urutan putar kanan: utara, timur, selatan, barat, lalu kembali ke utara. Putar kiri sebaliknya.\nHasilnya ${A[z]}.`); }),
    baru('p5n', 3, r => { const a = pilih(r, [20, 25, 40, 50]), p = pilih(r, [20, 40, 60]), b = a - a * p / 100; return isi('p5n', 3, `Algoritma lama ${a} langkah, yang baru ${b} langkah. Berapa persen langkah yang dihemat?`, p, '%', [], `selisih = ${a} − ${b} = ${a - b} langkah\nhemat = ${a - b} / ${a} × 100% = ${p}%`); })
  ]
};

// ═══ Cek awal dan cek akhir ═══
const cekAwal = [
  soalCek(1, 'a1', 1, 'Memecah masalah besar menjadi bagian kecil disebut…', ['Dekomposisi', 'Abstraksi', 'Algoritma', 'Debugging'], 'Dekomposisi membuat pekerjaan besar bisa dikerjakan satu per satu.'),
  soalCek(1, 'a2', 2, 'Tiga tugas 10, 25, dan 15 menit dikerjakan tiga orang bersamaan. Selesainya dalam…', ['25 menit', '50 menit', '10 menit', '15 menit'], 'Yang menentukan adalah bagian yang paling lama, 25 menit.'),
  soalCek(2, 'a3', 1, 'Lanjutan 6, 11, 16, 21, … adalah', ['26', '25', '27', '31'], 'berikutnya = 21 + 5 = 26'),
  soalCek(2, 'a4', 2, 'Suku pertama 8 dan bedanya 3. Suku ke-10 adalah…', ['35', '38', '30', '80'], 'suku ke-10 = 8 + (10 − 1) × 3 = 8 + 27 = 35'),
  soalCek(3, 'a5', 1, 'Memilih informasi yang penting dan menyisihkan sisanya disebut…', ['Abstraksi', 'Dekomposisi', 'Pengenalan pola', 'Debugging'], 'Abstraksi menyaring informasi sesuai tujuan.'),
  soalCek(3, 'a6', 2, 'Rute A: 300 m dan 450 m. Rute B: 200 m, 250 m, dan 150 m. Yang lebih pendek…', ['B, selisihnya 150 m', 'A, selisihnya 150 m', 'B, selisihnya 50 m', 'Sama panjang'], 'rute A = 300 m + 450 m = 750 m\nrute B = 200 m + 250 m + 150 m = 600 m\nselisih = 750 m − 600 m = 150 m'),
  soalCek(4, 'a7', 1, 'Bentuk belah ketupat pada diagram alir dipakai untuk…', ['Keputusan', 'Mulai', 'Membaca masukan', 'Menghitung'], 'Dari belah ketupat keluar dua cabang: Ya dan Tidak.'),
  soalCek(4, 'a8', 2, 'JIKA umur ≥ 12 MAKA TULIS "Boleh", SELAIN ITU TULIS "Belum". Umurnya 12. Yang ditulis…', ['Boleh', 'Belum', 'Boleh dan Belum', 'Tidak ada'], '12 memenuhi syarat lebih dari atau sama dengan 12.'),
  soalCek(5, 'a9', 1, 'Mencari dan membetulkan kesalahan algoritma disebut…', ['Debugging', 'Indexing', 'Phishing', 'Abstraksi'], 'Cari langkah pertama yang salah, betulkan, lalu jalankan lagi.'),
  soalCek(5, 'a10', 2, 'Bobot dua tugas 3 dan 5, waktunya 16 jam. Untuk tugas yang bobotnya 5…', ['10 jam', '6 jam', '8 jam', '5 jam'], 'jumlah bobot = 3 + 5 = 8\nwaktu = 5 / 8 × 16 jam = 10 jam')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Membagi "membuat majalah" menjadi menulis, menggambar, dan mencetak adalah contoh…', ['Dekomposisi', 'Debugging', 'Abstraksi', 'Pengenalan pola'], 'Masalah besarnya dipecah menjadi tiga bagian.'),
  soalCek(1, 'b2', 2, 'Tiga tugas 30, 20, dan 35 menit dikerjakan tiga orang bersamaan. Selesainya dalam…', ['35 menit', '85 menit', '20 menit', '30 menit'], 'Yang menentukan adalah bagian yang paling lama, 35 menit.'),
  soalCek(2, 'b3', 1, 'Lanjutan 40, 36, 32, 28, … adalah', ['24', '26', '32', '20'], 'berikutnya = 28 − 4 = 24'),
  soalCek(2, 'b4', 2, 'Suku pertama 5 dan bedanya 6. Suku ke-9 adalah…', ['53', '59', '54', '45'], 'suku ke-9 = 5 + (9 − 1) × 6 = 5 + 48 = 53'),
  soalCek(3, 'b5', 1, 'Peta hanya menggambar jalan dan tempat penting. Ini contoh…', ['Abstraksi', 'Algoritma', 'Debugging', 'Dekomposisi'], 'Yang tidak menolong tujuannya disisihkan.'),
  soalCek(3, 'b6', 2, 'Rute A: 400 m, 150 m, dan 300 m. Rute B: 500 m dan 250 m. Yang lebih pendek…', ['B, selisihnya 100 m', 'A, selisihnya 100 m', 'B, selisihnya 250 m', 'Sama panjang'], 'rute A = 400 m + 150 m + 300 m = 850 m\nrute B = 500 m + 250 m = 750 m\nselisih = 850 m − 750 m = 100 m'),
  soalCek(4, 'b7', 1, 'Bentuk lonjong pada diagram alir dipakai untuk…', ['Mulai dan selesai', 'Keputusan', 'Proses', 'Panah'], 'Lonjong menandai awal dan akhir.'),
  soalCek(4, 'b8', 2, 'JIKA tinggi > 140 MAKA TULIS "Naik", SELAIN ITU TULIS "Tunggu". Tingginya 140 cm. Yang ditulis…', ['Tunggu', 'Naik', 'Naik dan Tunggu', 'Tidak ada'], '140 tidak lebih dari 140, jadi memakai cabang SELAIN ITU.'),
  soalCek(5, 'b9', 1, 'Sesudah menemukan langkah yang salah, yang dilakukan…', ['Membetulkannya lalu menjalankan lagi', 'Menghapus semuanya', 'Membiarkannya', 'Mengganti masalahnya'], 'Perbaikan harus diuji lagi.'),
  soalCek(5, 'b10', 2, 'Bobot dua tugas 2 dan 7, waktunya 18 jam. Untuk tugas yang bobotnya 7…', ['14 jam', '4 jam', '9 jam', '7 jam'], 'jumlah bobot = 2 + 7 = 9\nwaktu = 7 / 9 × 18 jam = 14 jam')
];

const kartu = [
  ['Berpikir komputasional', 'Cara menyelesaikan masalah secara teratur, dengan atau tanpa komputer.'],
  ['Empat pilar', 'Dekomposisi, pengenalan pola, abstraksi, algoritma.'],
  ['Dekomposisi', 'Memecah masalah besar menjadi bagian kecil yang bisa dikerjakan.'],
  ['Waktu kalau dikerjakan bersamaan', 'Sama dengan waktu bagian yang paling lama, selama tidak saling menunggu.'],
  ['Bagian yang cukup kecil', 'Jelas apa yang dilakukan, siapa yang mengerjakan, dan kapan selesai.'],
  ['Pengenalan pola', 'Mencari kesamaan atau keteraturan untuk memperkirakan yang berikutnya.'],
  ['Tiga macam pola', 'Berulang, bertumbuh, dan kesamaan.'],
  ['Suku ke-n', 'Suku pertama + (n − 1) × beda. Contoh: 4 + 7 × 5 = 39.'],
  ['Abstraksi', 'Memilih informasi yang penting untuk suatu tujuan.'],
  ['Pertanyaan pemandu abstraksi', 'Kalau informasi ini dibuang, apakah jawabannya berubah?'],
  ['Contoh abstraksi', 'Peta, ikon, jadwal pelajaran, rambu jalan.'],
  ['Algoritma', 'Urutan langkah yang jelas untuk menyelesaikan masalah.'],
  ['Pseudocode', 'Algoritma yang ditulis dengan kata sehari-hari dan kata kunci.'],
  ['Diagram alir', 'Algoritma yang digambar. Dalam bahasa Inggris: flowchart.'],
  ['Belah ketupat', 'Keputusan. Selalu punya cabang Ya dan Tidak.'],
  ['Lonjong dan jajar genjang', 'Lonjong: mulai dan selesai. Jajar genjang: masukan dan keluaran.'],
  ['Arti ≥ dan >', '≥ ikut menghitung batasnya, > tidak. Nilai 70 memenuhi ≥ 70, tetapi tidak > 70.'],
  ['Menguji algoritma', 'Coba nilai tepat di batas, sedikit di bawah, dan sedikit di atas.'],
  ['Debugging', 'Mencari langkah pertama yang salah, lalu membetulkannya.'],
  ['Efisien', 'Hasilnya sama dengan langkah, waktu, atau tenaga yang lebih sedikit.']
];

const tanya = [
  { tanya: 'Kenapa belajar ini kalau aku tidak mau jadi programmer?', alur: [
    { bot: 'Menyiapkan pesta ulang tahun perlu dibagi tugasnya?', opsi: ['Perlu', 'Tidak'], ya: 'Itu dekomposisi.', tidak: 'Coba bayangkan memesan kue, mengundang, dan menghias sekaligus.' },
    { bot: 'Berarti berpikir komputasional dipakai…', opsi: ['Di banyak pekerjaan', 'Hanya di depan komputer'], ya: 'Koki, dokter, dan panitia acara memakainya.', tidak: 'Pestanya tadi tidak memakai komputer, kan?' }
  ], tutup: 'Komputer hanya salah satu tempat memakainya. Cara berpikirnya berguna untuk masalah apa pun.' },
  { tanya: 'Sampai mana aku harus memecah masalah?', alur: [
    { bot: '"Urus makanan" sudah bisa langsung dikerjakan?', opsi: ['Belum jelas', 'Sudah'], ya: 'Orangnya masih bertanya: makanan apa, berapa?', tidak: 'Coba bayangkan kamu disuruh. Apa langkah pertamamu?' },
    { bot: '"Beli 40 kue sebelum pukul 9"?', opsi: ['Sudah cukup kecil', 'Masih terlalu besar'], ya: 'Berhenti di sini.', tidak: 'Jelas barangnya, jumlahnya, dan waktunya. Itu cukup.' }
  ], tutup: 'Berhenti memecah kalau orangnya bisa langsung bekerja tanpa bertanya lagi.' },
  { tanya: 'Kenapa rumusnya n − 1, bukan n?', alur: [
    { bot: 'Pada suku pertama, sudah berapa kali ditambah?', opsi: ['0 kali', '1 kali'], ya: 'Suku pertama masih asli.', tidak: 'Suku pertama itu titik mulainya, belum ditambah apa-apa.' },
    { bot: 'Kalau suku ke-5?', opsi: ['4 kali', '5 kali'], ya: 'Satu kurangnya dari nomornya.', tidak: 'Hitung lompatannya: 1 ke 2, 2 ke 3, 3 ke 4, 4 ke 5.' }
  ], tutup: 'Dari suku ke-1 ke suku ke-n ada n − 1 lompatan, jadi bedanya dikali n − 1.' },
  { tanya: 'Apa bedanya abstraksi dan dekomposisi?', alur: [
    { bot: 'Memotong kue menjadi 8 bagian. Kuenya berkurang?', opsi: ['Tidak', 'Ya'], ya: 'Semua bagiannya masih ada.', tidak: 'Kalau disatukan lagi, kuenya utuh.' },
    { bot: 'Menyaring teh dari ampasnya. Ada yang disisihkan?', opsi: ['Ada, ampasnya', 'Tidak ada'], ya: 'Yang diambil hanya yang diperlukan.', tidak: 'Ampasnya tertinggal di saringan.' }
  ], tutup: 'Dekomposisi itu memotong: semuanya tetap dipakai. Abstraksi itu menyaring: yang tidak perlu disisihkan.' },
  { tanya: 'Aku bingung ≥ dan >.', alur: [
    { bot: 'Syarat naik wahana: tinggi ≥ 120 cm. Tinggimu tepat 120 cm. Boleh?', opsi: ['Boleh', 'Tidak boleh'], ya: 'Garis kecil di bawahnya berarti "atau sama dengan".', tidak: 'Tanda ≥ dibaca lebih dari atau sama dengan.' },
    { bot: 'Kalau syaratnya > 120 cm?', opsi: ['Tidak boleh', 'Boleh'], ya: 'Harus lebih, walaupun sedikit.', tidak: '120 tidak lebih dari 120.' }
  ], tutup: '≥ mengikutsertakan batasnya, > tidak. Karena itu nilai tepat di batas harus selalu diuji.' },
  { tanya: 'Lebih baik pseudocode atau diagram alir?', alur: [
    { bot: 'Kamu mau menunjukkan jalannya kepada adik kelas. Lebih mudah…', opsi: ['Gambar', 'Tulisan'], ya: 'Cabangnya langsung terlihat.', tidak: 'Tulisan juga bisa, tetapi cabangnya lebih sulit dibayangkan.' },
    { bot: 'Kalau langkahnya 50?', opsi: ['Tulisan lebih ringkas', 'Gambar lebih ringkas'], ya: 'Gambarnya akan memakan banyak kertas.', tidak: 'Bayangkan menggambar 50 kotak dan panahnya.' }
  ], tutup: 'Isinya sama. Pakai gambar untuk yang pendek dan bercabang, tulisan untuk yang panjang.' },
  { tanya: 'Algoritmaku salah terus. Harus bagaimana?', alur: [
    { bot: 'Kamu tahu langkah ke berapa yang salah?', opsi: ['Belum', 'Sudah'], ya: 'Jalankan pelan-pelan, satu langkah satu langkah.', tidak: 'Bagus. Betulkan di sana saja.' },
    { bot: 'Sesudah membetulkan satu langkah, sebaiknya…', opsi: ['Jalankan lagi', 'Ganti lima langkah lain'], ya: 'Supaya tahu perbaikannya berhasil atau tidak.', tidak: 'Kalau banyak yang diganti sekaligus, kamu tidak tahu mana yang berpengaruh.' }
  ], tutup: 'Jalankan, temukan langkah pertama yang salah, betulkan satu, jalankan lagi. Programmer pun begitu setiap hari.' },
  { tanya: 'Kenapa Bot tetap menabrak padahal niatku benar?', alur: [
    { bot: 'Bot tahu niatmu?', opsi: ['Tidak', 'Tahu'], ya: 'Ia hanya tahu perintahnya.', tidak: 'Bot tidak bisa menebak isi pikiranmu.' },
    { bot: 'Sesudah PUTAR KIRI, "maju" berarti ke arah…', opsi: ['Hadapnya yang baru', 'Hadapnya yang lama'], ya: 'Arahnya selalu dilihat dari Bot.', tidak: 'Badannya sudah berputar, jadi majunya ikut berubah.' }
  ], tutup: 'Komputer menjalankan yang tertulis, bukan yang dimaksud. Bayangkan kamu berdiri di tempat Bot, lalu ikuti perintahmu.' }
];

export default {
  id: 'inf7-1', pertemuan: [P1, P2, P3, P4, P5], cekAwal, cekAkhir, kartu, tanya,
  alat: { BagiTugas, PolaKorek, SaringInfo, RuteDekat, AlurNilai, BotLangkah }
};
