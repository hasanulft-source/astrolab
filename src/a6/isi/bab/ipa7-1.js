// IPA VII, Bab 1: Hakikat Ilmu Sains dan Metode Ilmiah. Isi permanen untuk siswa: materi delapan pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Angkanya sengaja berbeda dari tugas 1.1 sampai 1.5. Alat uji/isi-bab.mjs memeriksa hitungan dan kemiripannya.
import { BacaMistar, JangkaSorong, PercobaanAdil, Pilah, PosisiMata, RataTiga, SusunDugaan } from '../../alat/ukur';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, grafik, ingat, isi, lab, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const bulat = (x, d = 1) => Math.round(x * 10 ** d) / 10 ** d;

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 12, tujuan: ['Menjelaskan cara kerja sains', 'Mengenali lima cabang IPA dari kejadian sehari-hari'],
  langkah: [
    langkah('Kenapa pagarnya cokelat?',
      bicara(['box', 'Pagar rumahku berubah cokelat. Pasti ada yang mengecat malam-malam!', 'sedih'], ['bot', 'Itu dugaan, Box. Bagaimana cara memeriksanya?']),
      cek('Langkah mana yang paling membantu memeriksa dugaan Box?', ['Menggosok bagian cokelat dan membandingkannya dengan pagar baru', 'Menanyakan pendapat orang terbanyak', 'Mengecat ulang pagarnya'], 'Box mencari bukti, bukan mencari orang yang setuju.', 'Mana yang menghasilkan bukti?')),
    langkah('Apa itu sains?',
      teks('**Sains** adalah cara mencari penjelasan tentang alam berdasarkan **bukti**. Isinya bukan hanya kumpulan fakta, tetapi juga **cara** mendapatkannya.'),
      banding(['Cara sains', 'petrol', 'Mengamati, lalu menduga', '**Menguji** dugaannya', 'Mau berubah kalau buktinya lain'], ['Bukan cara sains', 'karang', 'Percaya karena katanya begitu', 'Menyimpan hasil yang tidak cocok', 'Memilih yang disukai saja'])),
    langkah('Urutan kerjanya',
      cekLain({ type: 'urut', pertanyaan: 'Susun cara kerja sains untuk kejadian pagar cokelat.', urutan: ['Melihat pagar berubah warna', 'Menduga penyebabnya air hujan', 'Menguji besi kering dan besi basah', 'Membandingkan hasilnya', 'Menarik kesimpulan'], ya: 'Mengamati, menduga, menguji, mengolah data, lalu menyimpulkan.', tidak: 'Mulai dari yang dilihat. Kesimpulan selalu paling akhir.' }),
      ingat('Urutannya: **mengamati, menduga, menguji, mengolah data, menyimpulkan**. Kalau dugaannya meleset, kembali ke langkah menduga.')),
    langkah('Lima cabang IPA',
      tabel([['Cabang', 'Yang dipelajari', 'Contoh'], ['Fisika', 'gerak, panas, cahaya, listrik', 'bayangan, setrika'], ['Kimia', 'zat dan perubahannya', 'sabun, karat'], ['Biologi', 'makhluk hidup', 'daun, bakteri'], ['Ilmu Bumi', 'batuan, laut, cuaca', 'gempa, hujan'], ['Astronomi', 'benda langit', 'Bulan, planet']])),
    langkah('Masuk cabang mana?',
      alat('Pilah', 'Baca kejadiannya, lalu pilih cabang yang paling tepat.', {
        kotak: ['Fisika', 'Kimia', 'Biologi', 'Ilmu Bumi', 'Astronomi'],
        isi: [['Sendok tampak patah di dalam gelas air', 0, 'Cahaya membelok saat keluar dari air. Itu fisika.', 'Yang menipu mata kita adalah cahaya.'], ['Asap keluar dari puncak Seulawah Agam', 3, 'Gunung api dipelajari ilmu bumi.', 'Ini tentang gunung.'], ['Cabai kecil tumbuh menjadi cabai merah', 2, 'Pertumbuhan makhluk hidup dipelajari biologi.', 'Cabai itu makhluk hidup.'], ['Bintang jatuh terlihat pada malam hari', 4, 'Bintang jatuh adalah batuan dari luar angkasa yang terbakar di atmosfer.', 'Asalnya dari luar angkasa.'], ['Cuka dicampur soda kue menghasilkan gelembung', 1, 'Terbentuk gas karbon dioksida, zat yang baru.', 'Ada zat baru yang terbentuk.']],
        misi: { teks: 'Tempatkan kelima kejadian.', hasil: 'Semua cabang memakai cara kerja yang sama. Yang berbeda hanya apa yang dipelajari.' } })),
    langkah('Satu kejadian, dua cabang',
      teks('Banyak kejadian dipelajari lebih dari satu cabang. Tempe dibuat dari kedelai oleh **jamur** (biologi), dan zat di dalam kedelainya **berubah** (kimia).'),
      cek('Ilmuwan meneliti bakteri di dalam danau kawah gunung api. Cabang yang bekerja sama…', ['Biologi dan ilmu bumi', 'Astronomi dan fisika', 'Kimia dan astronomi'], 'Bakterinya makhluk hidup, kawahnya bagian dari Bumi.', 'Sebutkan dua hal yang diteliti: bakteri dan kawah.')),
    langkah('Aman saat bekerja',
      awas('Di laboratorium: **jangan mencicipi** bahan apa pun, jangan mencium langsung dari mulut botol, ikat rambut panjang, dan **langsung lapor** kalau ada yang pecah atau tumpah.', 'Penting'),
      cek('Ada cairan bening tanpa label di meja lab. Yang benar…', ['Melapor kepada guru dan tidak menyentuhnya', 'Mencicipi sedikit untuk memastikan itu air', 'Membuangnya ke wastafel'], 'Cairan bening belum tentu air.', 'Kamu tahu isinya apa?')),
    langkah('Ringkasan',
      catat('**Sains** = cara mencari penjelasan tentang alam berdasarkan bukti.', 'Urutannya: mengamati, menduga, menguji, mengolah data, menyimpulkan.', 'Lima cabang IPA: **fisika, kimia, biologi, ilmu bumi, astronomi**.', 'Dugaan yang meleset bukan kegagalan. Itu juga hasil.'))
  ],
  latihan: [
    pg('p1a', 1, 'Termometer di dapur menunjukkan suhu air panas yang makin turun. Kejadian ini terutama dipelajari oleh…', ['Fisika', 'Biologi', 'Astronomi', 'Ilmu Bumi'], 'Suhu dan perpindahan panas termasuk fisika.'),
    pasang('p1b', 1, 'Pasangkan pertanyaan dengan cabang yang menjawabnya.', [['Mengapa daun putri malu menutup?', 'Biologi'], ['Mengapa magnet menarik paku?', 'Fisika'], ['Mengapa Mars tampak merah?', 'Astronomi'], ['Mengapa sabun mengangkat minyak?', 'Kimia']], 'Lihat apa yang dipelajari: makhluk hidup, gaya, benda langit, atau zat.'),
    bs('p1c', 1, 'Ilmuwan boleh mengubah pendapatnya kalau ada bukti baru.', true, 'Justru itu kekuatan sains. Pendapatnya mengikuti bukti.'),
    pg('p1d', 1, 'Kegiatan yang termasuk mengamati adalah…', ['Mencatat warna langit setiap sore', 'Menebak cuaca besok tanpa melihat langit', 'Menyimpulkan bahwa besok pasti hujan', 'Membaca ramalan bintang'], 'Mengamati berarti memakai indra atau alat, lalu mencatat apa adanya.'),
    urut('p1e', 1, 'Lampu belajar Nisa mati. Susun cara kerjanya.', ['Lampu tidak menyala', 'Menduga bohlamnya putus', 'Mengganti dengan bohlam lain', 'Melihat apakah menyala', 'Menyimpulkan penyebabnya'], 'Mengamati, menduga, menguji, melihat hasil, lalu menyimpulkan.'),
    semua('p1f', 2, 'Pilih semua kejadian yang dipelajari ilmu bumi.', ['Tanah longsor sesudah hujan lebat', 'Terbentuknya pasir di pantai', 'Tsunami tahun 2004'], ['Gerhana bulan', 'Pertumbuhan lumut di batu'], 'Ilmu bumi mempelajari batuan, tanah, laut, dan cuaca. Gerhana termasuk astronomi, lumut termasuk biologi.'),
    pg('p1g', 2, 'Raka menduga kucingnya sakit karena makanannya basi. Langkah berikutnya yang paling tepat…', ['Memeriksa makanan dan memperhatikan kucing yang tidak memakannya', 'Langsung menyimpulkan makanannya beracun', 'Mengganti kucingnya', 'Menulis dugaan itu sebagai fakta'], 'Dugaan harus diuji dulu dengan mencari bukti.'),
    bs('p1h', 2, 'Hasil percobaan yang tidak sesuai dugaan sebaiknya tidak ditulis.', false, 'Tetap ditulis apa adanya. Hasil yang mengejutkan sering membuka penemuan baru.'),
    pg('p1i', 2, 'Kalimat yang berisi hasil pengamatan, bukan pendapat, adalah…', ['Air di ember itu bersuhu 29 °C', 'Air di ember itu segar', 'Air di ember itu terlalu panas', 'Air di ember itu paling nyaman'], 'Hasil pengamatan bisa diperiksa orang lain dan hasilnya sama.'),
    pg('p1j', 2, 'Mengapa beberapa ilmuwan mengulang percobaan ilmuwan lain?', ['Untuk memastikan hasilnya sama kalau dikerjakan orang lain', 'Karena tidak percaya kepada siapa pun', 'Supaya terlihat sibuk', 'Karena percobaan pertama selalu salah'], 'Bukti makin kuat kalau hasilnya bisa diulang.'),
    pg('p1k', 3, 'Iklan berkata, "Air ini menyembuhkan semua penyakit, sudah terbukti pada tetangga saya." Mengapa ini belum cara sains?', ['Hanya satu cerita, tidak diuji dan tidak dibandingkan', 'Karena airnya terlalu murah', 'Karena tetangganya bukan ilmuwan', 'Karena air tidak dipelajari sains'], 'Satu cerita belum cukup. Perlu banyak orang, pembanding, dan pengukuran.'),
    baru('p1l', 1, r => { const [t, k, a] = pilih(r, [['Pelangi muncul di dekat air terjun', 'Fisika', 'Cahaya terurai oleh titik air.'], ['Susu kedelai menggumpal setelah diberi cuka', 'Kimia', 'Zatnya berubah oleh asam.'], ['Ayam mengerami telurnya', 'Biologi', 'Ayam makhluk hidup.'], ['Abu gunung api menutupi desa', 'Ilmu Bumi', 'Gunung api bagian dari Bumi.'], ['Planet Jupiter terlihat terang sebelum subuh', 'Astronomi', 'Jupiter benda langit.'], ['Balon menempel di dinding setelah digosok', 'Fisika', 'Penyebabnya listrik statis.'], ['Akar bakau tumbuh ke atas lumpur', 'Biologi', 'Bakau makhluk hidup.'], ['Kembang api berwarna hijau saat terbakar', 'Kimia', 'Zat yang terbakar menentukan warnanya.']]); return pg('p1l', 1, `${t}. Cabang IPA yang paling tepat…`, [k, ...['Fisika', 'Kimia', 'Biologi', 'Ilmu Bumi', 'Astronomi'].filter(x => x !== k).slice(0, 3)], `${a} Jadi termasuk ${k.toLowerCase()}.`); }),
    baru('p1m', 1, r => { const [t, k] = pilih(r, [['Mencatat jumlah semut setiap jam', 'Mengamati'], ['"Mungkin semutnya datang karena gula"', 'Menduga'], ['Menaruh gula di satu piring dan garam di piring lain', 'Menguji'], ['"Semut lebih banyak datang ke gula, 24 ekor banding 2 ekor"', 'Menyimpulkan'], ['Melihat warna daun berubah tiap minggu', 'Mengamati'], ['"Mungkin daunnya kuning karena kurang air"', 'Menduga'], ['Menyiram satu pot dan membiarkan pot lain kering', 'Menguji']]); return pg('p1m', 1, `${t}. Ini termasuk langkah…`, [k, ...['Mengamati', 'Menduga', 'Menguji', 'Menyimpulkan'].filter(x => x !== k)], `Ini langkah ${k.toLowerCase()}. Urutannya: mengamati, menduga, menguji, mengolah data, menyimpulkan.`); }),
    baru('p1n', 2, r => { const [a, b] = pilih(r, [['Kelereng ini bergaris tengah 16 mm', 'Kelereng ini cantik'], ['Daun ini panjangnya 11 cm', 'Daun ini lebih sejuk dipandang'], ['Ada 32 kursi di kelas', 'Kelas ini terlalu ramai'], ['Batu ini tenggelam di air', 'Batu ini membawa keberuntungan'], ['Suara bel terdengar pukul 07.30', 'Suara bel mengganggu']]), [c, d] = pilih(r, [['Lagu itu enak didengar', 'Warna biru paling bagus'], ['Makanan itu tidak enak', 'Sepatu itu keren'], ['Film itu membosankan', 'Taman itu indah']]); return pg('p1n', 2, 'Mana yang bisa diperiksa siapa saja dengan mengamati atau mengukur?', [a, b, c, d], `"${a}" bisa diperiksa dan hasilnya sama. Yang lain pendapat.`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 14, tujuan: ['Membaca skala penggaris sampai garis kecilnya', 'Mengubah satuan panjang'],
  langkah: [
    langkah('Bukunya muat atau tidak?',
      bicara(['box', 'Laciku tiga jengkal. Meja barunya juga tiga jengkal. Pas!', 'senang'], ['bot', 'Jengkal siapa, Box? Tangan pedagangnya lebih besar.']),
      cek('Masalah mengukur dengan jengkal adalah…', ['Panjang jengkal tiap orang berbeda', 'Jengkal terlalu panjang', 'Jengkal tidak bisa dihitung'], 'Karena itu dipakai satuan baku yang sama untuk semua orang.', 'Bandingkan jengkalmu dengan jengkal ayahmu.')),
    langkah('Besaran, satuan, alat',
      teks('**Mengukur** berarti membandingkan sesuatu dengan **satuan** yang sudah disepakati. Yang bisa diukur disebut **besaran**.'),
      tabel([['Besaran', 'Satuan SI', 'Alat ukur'], ['Panjang', 'meter (m)', 'penggaris, meteran'], ['Massa', 'kilogram (kg)', 'timbangan, neraca'], ['Waktu', 'sekon (s)', 'stopwatch'], ['Suhu', 'kelvin (K)', 'termometer']]),
      cek('"25 kg" ditulis di karung beras. Besarannya adalah…', ['Massa', 'Kilogram', '25'], 'Massa besarannya, kilogram satuannya, 25 angkanya.', 'Besaran adalah apa yang diukur, bukan satuannya.')),
    langkah('Membaca garis kecil',
      alat('BacaMistar', 'Geser ujung pensilnya. Kaca pembesar memperlihatkan garis kecilnya.', { misi: { teks: 'Buat pensil yang panjangnya 8,6 cm.', hasil: '8 cm lebih 6 garis kecil. Tiap garis kecil 0,1 cm.', mm: 86 } }),
      rumus('hasil = angka utama + garis kecil × 0,1 cm'),
      contoh('Penghapus', 'Ujung penghapus melewati angka 3, lalu 9 garis kecil lagi. Berapa panjangnya?', [['hasil = angka utama + garis kecil × 0,1 cm', 'hasil = 3 cm + 9 × 0,1 cm = 3,9 cm']], '3,9 cm'),
      cekAngka('Ujung klip melewati angka 4, lalu 2 garis kecil lagi. Berapa panjangnya?', 4.2, 'cm', '4 cm ditambah 0,2 cm.', 'Tiap garis kecil 0,1 cm. Dua garis berarti berapa?', 'hasil = 4 cm + 2 × 0,1 cm = 4,2 cm')),
    langkah('Tidak mulai dari nol',
      alat('BacaMistar', 'Sekarang ujung kirinya juga bisa digeser.', { geser: true, misi: { teks: 'Ujung kiri di 2 cm. Buat panjang bendanya 7,5 cm.', hasil: 'Ujung kanannya di 9,5 cm. Panjangnya 9,5 cm dikurangi 2 cm.', mm: 75, a: 20 } }),
      rumus('panjang = angka ujung kanan − angka ujung kiri'),
      awas('Ujung plastik penggaris **bukan** garis nol. Garis nolnya sedikit masuk ke dalam.')),
    langkah('Mata harus tegak lurus',
      alat('PosisiMata', 'Benda ini tebal, jadi ujungnya tidak menempel pada skala. Geser matanya.', { misi: { teks: 'Cari posisi mata yang bacaannya benar.', hasil: 'Tegak lurus di atas ujung benda. Terbaca 8,0 cm.' } }),
      ingat('Kesalahan baca karena posisi mata disebut **paralaks**.'),
      cek('Kalau mata terlalu ke kiri, bacaannya menjadi…', ['Lebih besar', 'Lebih kecil', 'Tetap benar'], 'Garis pandangnya jatuh lebih ke kanan.', 'Lihat garis merah di alat tadi jatuh ke arah mana.')),
    langkah('Tangga satuan panjang',
      tabel([['Satuan', 'Dalam meter'], ['km', '1.000 m'], ['hm', '100 m'], ['dam', '10 m'], ['m', '1 m'], ['dm', '0,1 m'], ['cm', '0,01 m'], ['mm', '0,001 m']]),
      ingat('Turun 1 anak tangga **dikali 10**. Naik 1 anak tangga **dibagi 10**.'),
      contoh('Lari pagi', 'Budi berlari 3.600 m. Berapa km?', [['jarak (km) = jarak (m) / 1.000', 'jarak = 3.600 / 1.000 = 3,6 km', 'Dari m ke km naik 3 anak tangga.']], '3,6 km'),
      cekAngka('Pita sepanjang 2,7 m. Berapa cm?', 270, 'cm', 'Turun 2 anak tangga, jadi dikali 100.', 'Dari m ke cm turun berapa anak tangga?', 'panjang (cm) = panjang (m) × 100\npanjang = 2,7 × 100 = 270 cm')),
    langkah('Angkanya masuk akal?',
      cek('Rina mengukur panjang meja belajar dan menulis "120". Yang harus diperbaiki…', ['Satuannya belum ditulis', 'Angkanya harus dibulatkan', 'Tidak ada yang salah'], '120 cm wajar, 120 m tidak mungkin. Tanpa satuan, orang lain tidak tahu.', '120 apa?'),
      teks('Sesudah menghitung, bandingkan dengan benda yang kamu kenal. Tinggi pintu sekitar **2 m**, lebar kuku kelingking sekitar **1 cm**.')),
    langkah('Ringkasan',
      catat('**hasil = angka utama + garis kecil × 0,1 cm**', 'Tidak mulai dari nol: **panjang = angka ujung kanan − angka ujung kiri**.', 'Mata tegak lurus, supaya tidak ada kesalahan **paralaks**.', 'Turun 1 anak tangga dikali 10, naik 1 anak tangga dibagi 10.', 'Hasil pengukuran = **angka + satuan**.'))
  ],
  latihan: [
    isi('p2a', 1, 'Ujung sebuah paku melewati angka 5, lalu 7 garis kecil lagi. Berapa panjangnya?', 5.7, 'cm', ['mm', 'm'], 'hasil = angka utama + garis kecil × 0,1 cm\nhasil = 5 cm + 7 × 0,1 cm = 5,7 cm'),
    pg('p2b', 1, 'Yang termasuk satuan adalah…', ['Sekon', 'Waktu', 'Stopwatch', 'Suhu'], 'Waktu dan suhu besaran, stopwatch alat ukur.'),
    isi('p2c', 1, 'Lidi diletakkan dari angka 3 sampai angka 11. Berapa panjangnya?', 8, 'cm', ['mm', 'm'], 'panjang = angka ujung kanan − angka ujung kiri\npanjang = 11 cm − 3 cm = 8 cm'),
    pasang('p2d', 1, 'Pasangkan yang diukur dengan alatnya.', [['Massa telur', 'timbangan'], ['Lama berlari', 'stopwatch'], ['Lebar lapangan', 'meteran gulung'], ['Panas badan', 'termometer']], 'Pilih alat sesuai besaran dan ukuran bendanya.'),
    isi('p2e', 1, 'Jarak rumah ke masjid 850 m. Berapa km?', .85, 'km', ['hm', 'cm'], 'jarak (km) = jarak (m) / 1.000\njarak = 850 / 1.000 = 0,85 km'),
    bs('p2f', 1, 'Hasil "9" tanpa satuan sudah cukup untuk melaporkan panjang buku.', false, '9 cm dan 9 m sangat berbeda. Satuan wajib ditulis.'),
    isi('p2g', 2, 'Sedotan diletakkan dari angka 1,5 sampai angka 10,2. Berapa panjangnya?', 8.7, 'cm', ['mm', 'm'], 'panjang = angka ujung kanan − angka ujung kiri\npanjang = 10,2 cm − 1,5 cm = 8,7 cm'),
    pg('p2h', 2, 'Tiga siswa membaca benda yang sama: 6,2 cm, 6,2 cm, dan 6,8 cm. Penyebab yang paling mungkin untuk 6,8 cm…', ['Matanya tidak tegak lurus', 'Bendanya memanjang', 'Penggarisnya mengerut', 'Dua yang lain menyontek'], 'Bendanya sama, jadi yang berbeda adalah cara membacanya.'),
    urut('p2i', 2, 'Urutkan dari yang paling pendek.', ['45 mm', '6 cm', '0,5 m', '0,002 km'], '45 mm = 0,045 m\n6 cm = 0,06 m\n0,5 m\n0,002 km = 2 m'),
    semua('p2j', 2, 'Pilih semua yang panjangnya sama dengan 3 m.', ['300 cm', '0,3 dam', '3.000 mm'], ['0,03 km', '30 cm'], '3 m = 300 cm\n3 m = 3.000 mm\n0,3 dam = 3 m\nSedangkan 0,03 km = 30 m.'),
    isi('p2k', 3, 'Pagar kebun panjangnya 0,24 hm. Tiang dipasang tiap 3 m, mulai dari ujung ke ujung. Berapa banyak tiangnya?', 9, 'tiang', [], 'panjang (m) = panjang (hm) × 100\npanjang = 0,24 × 100 = 24 m\nbanyak jarak = 24 / 3 = 8\nbanyak tiang = 8 + 1 = 9 tiang'),
    baru('p2l', 1, r => { const u = r(3, 14), g = r(u === 9 ? 3 : 1, 9), h = bulat(u + g / 10); return isi('p2l', 1, `Ujung sebuah benda melewati angka ${u}, lalu ${g} garis kecil lagi. Berapa panjangnya?`, h, 'cm', ['mm', 'm'], `hasil = angka utama + garis kecil × 0,1 cm\nhasil = ${u} cm + ${g} × 0,1 cm = ${angka(h, 1)} cm`); }),
    baru('p2m', 1, r => { const [a, b, k] = pilih(r, [['m', 'cm', 100], ['km', 'm', 1000], ['cm', 'mm', 10], ['hm', 'm', 100], ['dam', 'm', 10], ['m', 'mm', 1000]]), v = pilih(r, [1.4, 2.3, 3.8, 4.6, 5.9, 7.2, 8.1, 12, 16]), h = bulat(v * k, 3); return isi('p2m', 1, `Ubah ${angka(v)} ${a} menjadi ${b}.`, h, b, [a], `Dari ${a} ke ${b} turun ${Math.log10(k)} anak tangga, jadi dikali ${angka(k)}.\nhasil = ${angka(v)} × ${angka(k)} = ${angka(h)} ${b}`); }),
    baru('p2n', 2, r => { const a = r(5, 45) / 10, p = r(21, 88) / 10, b = bulat(a + p), h = bulat(p); return isi('p2n', 2, `Sebuah benda diletakkan dari angka ${angka(a, 1)} sampai angka ${angka(b, 1)}. Berapa panjangnya?`, h, 'cm', ['mm', 'm'], `panjang = angka ujung kanan − angka ujung kiri\npanjang = ${angka(b, 1)} cm − ${angka(a, 1)} cm = ${angka(h, 1)} cm`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 13, tujuan: ['Membaca skala utama dan skala nonius', 'Memilih alat ukur sesuai ketelitiannya'],
  langkah: [
    langkah('Kelereng yang bandel',
      bicara(['box', 'Kelerengnya menggelinding terus! Penggarisku bilang antara 1 dan 2.', 'sedih'], ['bot', 'Kita jepit saja, Box. Namanya jangka sorong.']),
      cek('Mengapa penggaris kurang cocok untuk diameter kelereng?', ['Tepinya melengkung, jadi ujungnya sulit dilihat', 'Kelereng terlalu berat', 'Penggaris hanya untuk kertas'], 'Rahang jangka sorong menjepit tepat di kedua sisinya.', 'Coba bayangkan menempelkan kelereng ke penggaris.')),
    langkah('Bagian-bagiannya',
      tabel([['Bagian', 'Gunanya'], ['Rahang luar', 'menjepit, untuk diameter luar dan tebal'], ['Rahang dalam', 'meregang, untuk diameter dalam cincin'], ['Ekor', 'mengukur kedalaman tabung'], ['Skala utama', 'membaca milimeter utuh'], ['Skala nonius', 'membaca persepuluhan milimeter']]),
      cek('Lebar lubang sebuah botol diukur dengan…', ['Rahang dalam', 'Rahang luar', 'Ekor'], 'Rahang dalam diregangkan sampai menyentuh dinding lubang.', 'Alatnya masuk ke lubang, lalu dilebarkan.')),
    langkah('Dua skala',
      alat('JangkaSorong', 'Geser rahangnya sampai menjepit kelereng. Tekan Garis lurus untuk melihat garis nonius yang segaris.', { misi: { teks: 'Buat hasilnya 31,7 mm.', hasil: 'Skala utama 31 mm, garis nonius ke-7 yang segaris.', v: 317 } }),
      ingat('Baca **skala utama** di kiri angka 0 nonius. Lalu cari **garis nonius yang segaris** dengan garis di atasnya.')),
    langkah('Rumusnya',
      rumus('hasil = skala utama + garis nonius × 0,1 mm'),
      contoh('Tutup pena', 'Skala utama 11 mm, garis nonius ke-8 segaris. Berapa hasilnya?', [['hasil = skala utama + garis nonius × 0,1 mm', 'hasil = 11 mm + 8 × 0,1 mm = 11,8 mm']], '11,8 mm'),
      cekAngka('Skala utama 24 mm, garis nonius ke-5 segaris. Berapa hasilnya?', 24.5, 'mm', '24 mm ditambah 0,5 mm.', 'Lima dikali 0,1 mm berapa?', 'hasil = 24 mm + 5 × 0,1 mm = 24,5 mm')),
    langkah('Dari mm ke cm',
      contoh('Diameter pipa', 'Diameter pipa 33,6 mm. Berapa cm?', [['panjang (cm) = panjang (mm) / 10', 'diameter = 33,6 / 10 = 3,36 cm']], '3,36 cm'),
      cek('Hasil 9,3 mm sama dengan…', ['0,93 cm', '93 cm', '9,03 cm'], '9,3 / 10 = 0,93 cm.', 'Dari mm ke cm naik satu anak tangga.')),
    langkah('Alat yang tepat',
      tabel([['Alat', 'Ketelitian', 'Cocok untuk'], ['Meteran gulung', '1 mm', 'ruangan, tinggi badan'], ['Penggaris', '1 mm', 'buku, pensil'], ['Jangka sorong', '0,1 mm', 'baut, cincin, kelereng'], ['Mikrometer', '0,01 mm', 'kertas, kawat']]),
      teks('**Ketelitian** adalah ukuran paling kecil yang bisa dibaca alat. Makin kecil angkanya, makin teliti alatnya.'),
      cek('Untuk mengukur tebal selembar uang kertas, sekitar 0,1 mm, alat terbaik…', ['Mikrometer sekrup', 'Penggaris', 'Meteran gulung'], 'Tebalnya terlalu tipis untuk penggaris, dan mikrometer bisa membaca 0,01 mm.', 'Cari ketelitian yang lebih kecil dari benda itu.')),
    langkah('Merawat alat',
      awas('Jepit benda **pelan**, jangan ditekan kuat. Sesudah dipakai, lap sampai kering dan simpan di kotaknya dengan rahang sedikit terbuka.'),
      teks('Sebelum mengukur, rapatkan rahangnya dulu. Garis nol nonius harus segaris dengan nol skala utama. Kalau tidak, catat selisihnya.')),
    langkah('Ringkasan',
      lab('Jepit kelereng, baut, dan cincin dengan jangka sorong tiga dimensi, lalu cari pasak yang pas.'),
      catat('**hasil = skala utama + garis nonius × 0,1 mm**', 'Skala utama dibaca di kiri angka 0 nonius.', 'Ketelitian: penggaris 1 mm, jangka sorong 0,1 mm, mikrometer 0,01 mm.', 'Rahang luar menjepit, rahang dalam meregang, ekor mengukur kedalaman.'))
  ],
  latihan: [
    isi('p3a', 1, 'Skala utama 18 mm, garis nonius ke-3 segaris. Berapa hasilnya?', 18.3, 'mm', ['cm', 'm'], 'hasil = skala utama + garis nonius × 0,1 mm\nhasil = 18 mm + 3 × 0,1 mm = 18,3 mm'),
    pg('p3b', 1, 'Bagian yang dipakai untuk mengukur kedalaman tutup botol adalah…', ['Ekor', 'Rahang luar', 'Rahang dalam', 'Skala nonius'], 'Ekornya keluar dari ujung alat saat rahang dibuka.'),
    isi('p3c', 1, 'Diameter baut 12,4 mm. Berapa cm?', 1.24, 'cm', ['m', 'km'], 'panjang (cm) = panjang (mm) / 10\ndiameter = 12,4 / 10 = 1,24 cm'),
    bs('p3d', 1, 'Mikrometer sekrup lebih teliti daripada jangka sorong.', true, 'Ketelitian mikrometer 0,01 mm, jangka sorong 0,1 mm.'),
    pg('p3e', 1, 'Skala utama dibaca pada garis yang berada…', ['Tepat di kiri angka 0 nonius', 'Tepat di kanan angka 10 nonius', 'Di ujung kanan alat', 'Di rahang dalam'], 'Itu milimeter utuh terakhir yang sudah terlewati.'),
    isi('p3f', 2, 'Jangka sorong menunjukkan 7,9 mm. Garis nonius ke berapa yang segaris?', 9, 'garis', [], 'garis nonius = (hasil − skala utama) / 0,1\ngaris nonius = (7,9 − 7) / 0,1 = 9\nJadi garis ke-9.'),
    pg('p3g', 2, 'Diameter luar cincin 22,5 mm dan diameter dalamnya 18,9 mm. Tebal logam di satu sisi…', ['1,8 mm', '3,6 mm', '41,4 mm', '20,7 mm'], 'tebal = (diameter luar − diameter dalam) / 2\ntebal = (22,5 − 18,9) / 2 = 1,8 mm'),
    pasang('p3h', 1, 'Pasangkan benda dengan alat yang paling tepat.', [['Lebar pintu kelas', 'meteran gulung'], ['Panjang pensil', 'penggaris'], ['Diameter mur', 'jangka sorong'], ['Tebal rambut', 'mikrometer sekrup']], 'Pilih dari ukuran benda dan ketelitian yang diperlukan.'),
    urut('p3i', 2, 'Urutkan dari yang paling teliti.', ['Mikrometer sekrup', 'Jangka sorong', 'Penggaris'], 'Ketelitiannya 0,01 mm, 0,1 mm, dan 1 mm.'),
    semua('p3j', 2, 'Pilih semua hasil yang mungkin dari jangka sorong berketelitian 0,1 mm.', ['14,6 mm', '20,0 mm', '3,1 mm'], ['14,63 mm', '9,257 mm'], 'Paling kecil 0,1 mm, jadi hanya satu angka di belakang koma.'),
    isi('p3k', 3, 'Saat rahang dirapatkan, jangka sorong menunjukkan 0,2 mm. Lalu sebuah koin terbaca 24,9 mm. Berapa diameter koin sebenarnya?', 24.7, 'mm', ['cm', 'm'], 'diameter = bacaan − kesalahan nol\ndiameter = 24,9 mm − 0,2 mm = 24,7 mm'),
    baru('p3l', 1, r => { const u = r(16, 90), n = r(1, 9), h = bulat(u + n / 10); return isi('p3l', 1, `Skala utama ${u} mm, garis nonius ke-${n} segaris. Berapa hasilnya?`, h, 'mm', ['cm', 'm'], `hasil = skala utama + garis nonius × 0,1 mm\nhasil = ${u} mm + ${n} × 0,1 mm = ${angka(h, 1)} mm`); }),
    baru('p3m', 2, r => { const u = r(2, 9), g = r(0, 9), n = r(1, 9), mm = bulat(u * 10 + g + n / 10), h = bulat(mm / 10, 2); return isi('p3m', 2, `Skala utama ${u * 10 + g} mm, garis nonius ke-${n} segaris. Berapa hasilnya dalam cm?`, h, 'cm', ['mm', 'm'], `hasil = ${u * 10 + g} mm + ${n} × 0,1 mm = ${angka(mm, 1)} mm\npanjang (cm) = panjang (mm) / 10\nhasil = ${angka(mm, 1)} / 10 = ${angka(h, 2)} cm`); }),
    baru('p3n', 2, r => { const d = r(80, 300) / 10, t = r(8, 30) / 10, l = bulat(d + 2 * t); return isi('p3n', 2, `Diameter luar pipa ${angka(l, 1)} mm, diameter dalamnya ${angka(d, 1)} mm. Berapa tebal dindingnya?`, bulat(t), 'mm', ['cm', 'm'], `tebal = (diameter luar − diameter dalam) / 2\ntebal = (${angka(l, 1)} − ${angka(d, 1)}) / 2 = ${angka(t, 1)} mm`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 11, tujuan: ['Membedakan hipotesis dari tebakan', 'Menyusun hipotesis yang bisa diuji'],
  langkah: [
    langkah('Mungkin iya, mungkin tidak',
      bicara(['bot', 'Garam lebih cepat larut di air panas atau dingin?'], ['box', 'Mungkin panas, mungkin dingin, tergantung nasib!', 'senang']),
      cek('Mengapa jawaban Box tidak bisa diuji?', ['Hasil apa pun akan dianggap cocok', 'Kalimatnya terlalu panjang', 'Box belum pernah melihat garam'], 'Dugaan yang selalu benar tidak memberi tahu apa-apa.', 'Kalau panas lebih cepat, Box benar. Kalau dingin lebih cepat?')),
    langkah('Hipotesis',
      teks('**Hipotesis** adalah dugaan yang disertai alasan dan **bisa diuji**. Syaratnya empat.'),
      tabel([['Syarat', 'Maksudnya'], ['Ada arahnya', 'lebih cepat, lebih tinggi, lebih banyak'], ['Ada alasannya', 'memakai kata "karena"'], ['Bisa diukur', 'ada angka dan satuannya'], ['Bisa terbukti salah', 'ada hasil yang membantahnya']])),
    langkah('Susun dugaanmu',
      alat('SusunDugaan', 'Pilih isi dugaannya. Lampunya menyala kalau syaratnya terpenuhi.', { misi: { teks: 'Nyalakan keempat lampu.', hasil: 'Ada arah, ada alasan, bisa diukur, dan bisa terbukti salah.' } })),
    langkah('Kerangka yang mudah dipakai',
      ingat('"**Kalau** [yang diubah], **maka** [yang diukur] akan [arahnya], **karena** [alasan]."'),
      contoh('Balon di kulkas', 'Susun hipotesis tentang balon yang dimasukkan ke kulkas.', [['', 'Kalau balon didinginkan, maka kelilingnya akan mengecil.', 'Yang diubah suhunya, yang diukur kelilingnya.'], ['', 'Karena udara di dalamnya menyusut saat dingin.', 'Alasannya masuk akal.']], 'Kalau balon didinginkan, maka kelilingnya mengecil, karena udara di dalamnya menyusut'),
      cek('Bagian "yang diukur" pada hipotesis balon adalah…', ['Keliling balon', 'Suhu kulkas', 'Warna balon'], 'Kelilingnya bisa diukur dalam cm.', 'Apa yang berubah sebagai akibatnya?')),
    langkah('Pendapat tidak bisa diuji',
      cek('Mana yang bisa diuji?', ['Baju hitam lebih cepat kering daripada baju putih', 'Baju hitam lebih keren daripada baju putih', 'Baju hitam lebih cocok untuk pesta'], 'Lama keringnya bisa diukur dalam menit.', 'Mana yang bisa diukur dengan alat?'),
      awas('Kata **bagus, enak, cocok, terbaik** biasanya tanda pendapat. Ganti dengan sesuatu yang bisa diukur.')),
    langkah('Kalau meleset?',
      bicara(['box', 'Dugaanku salah. Aku hapus saja, ya?', 'sedih'], ['bot', 'Jangan. Tulis apa adanya. Sekarang kita tahu satu hal yang tidak benar.']),
      cek('Hipotesis yang tidak sesuai data sebaiknya…', ['Tetap ditulis, lalu dijelaskan', 'Dihapus dari laporan', 'Diganti supaya cocok dengan hasil'], 'Mengganti dugaan setelah tahu hasilnya berarti tidak jujur.', 'Apakah orang lain masih bisa belajar kalau dihapus?')),
    langkah('Ringkasan',
      catat('**Hipotesis** = dugaan beralasan yang bisa diuji.', 'Empat syarat: ada arah, ada alasan, bisa diukur, bisa terbukti salah.', 'Kerangka: **kalau … maka … karena …**', 'Hipotesis yang meleset tetap ditulis apa adanya.'))
  ],
  latihan: [
    pg('p4a', 1, 'Manakah yang merupakan hipotesis?', ['Lampu kuning menarik lebih banyak laron daripada lampu biru, karena mirip cahaya api', 'Laron itu menjijikkan', 'Lampu mana yang disukai laron?', 'Mungkin laron datang, mungkin tidak'], 'Ada arah, ada alasan, dan jumlah laronnya bisa dihitung.'),
    bs('p4b', 1, 'Hipotesis harus selalu terbukti benar.', false, 'Hipotesis boleh meleset. Yang penting bisa diuji.'),
    pg('p4c', 1, '"Es krim cokelat paling enak." Mengapa bukan hipotesis?', ['Enak adalah pendapat, tidak bisa diukur dengan alat', 'Kalimatnya terlalu pendek', 'Es krim bukan bagian IPA', 'Cokelat sudah pasti enak'], 'Tiap orang bisa berbeda, dan tidak ada satuannya.'),
    pasang('p4d', 2, 'Pasangkan dugaan dengan kekurangannya.', [['"Es akan mencair."', 'tidak ada arah atau pembanding'], ['"Es di piring logam lebih cepat mencair."', 'tidak ada alasannya'], ['"Piring logam lebih bagus."', 'tidak bisa diukur']], 'Hipotesis lengkap: es di piring logam lebih cepat mencair, karena logam cepat menghantarkan panas.'),
    pg('p4e', 1, 'Kata yang menandai alasan pada hipotesis adalah…', ['karena', 'mungkin', 'semoga', 'biasanya'], 'Sesudah kata "karena", kita menjelaskan mengapa dugaan itu masuk akal.'),
    pg('p4f', 2, 'Putri ingin menguji: "Bola yang dijatuhkan lebih tinggi memantul lebih tinggi." Yang harus diukur…', ['Tinggi pantulan dalam cm', 'Warna bola', 'Nama pelempar', 'Harga bola'], 'Yang diukur adalah akibatnya, yaitu tinggi pantulan.'),
    pg('p4g', 2, 'Hasil yang membantah hipotesis "tanaman yang diberi musik tumbuh lebih tinggi" adalah…', ['Tanaman tanpa musik ternyata lebih tinggi', 'Tanaman dengan musik lebih tinggi', 'Musiknya terlalu keras', 'Potnya berwarna sama'], 'Karena bisa dibantah oleh data, hipotesis ini memenuhi syarat keempat.'),
    urut('p4h', 1, 'Susun menjadi hipotesis yang utuh.', ['Kalau cucian dijemur di tempat berangin,', 'maka waktu keringnya lebih singkat,', 'karena uap air di sekitarnya cepat terbawa pergi.'], 'Kalau, maka, karena.'),
    semua('p4i', 2, 'Pilih semua yang bisa diukur dengan alat.', ['Lama gula larut', 'Tinggi pantulan bola', 'Suhu air di dalam termos'], ['Indahnya warna bunga', 'Rasa bosan'], 'Lama dalam sekon, tinggi dalam cm, suhu dalam °C.'),
    bs('p4j', 2, '"Mobil merah lebih cepat panas daripada mobil putih di bawah matahari, karena warna gelap lebih banyak menyerap cahaya." Dugaan ini bisa diuji.', true, 'Ukur suhu di dalam keduanya sesudah waktu yang sama.'),
    pg('p4k', 3, 'Manakah perbaikan terbaik untuk "Pupuk itu bagus untuk cabai"?', ['Cabai yang diberi pupuk berbuah lebih banyak, karena mendapat lebih banyak zat hara', 'Pupuk itu sangat bagus untuk cabai', 'Cabai pasti suka pupuk', 'Pupuk mungkin bagus, mungkin tidak'], 'Kata "bagus" diganti banyaknya buah, yang bisa dihitung, dan ditambah alasan.'),
    baru('p4l', 1, r => { const [a, b, c] = pilih(r, [['Kerupuk di wadah terbuka lebih cepat melempem, karena menyerap uap air dari udara', 'Kerupuk itu renyah sekali', 'Apakah kerupuk bisa melempem?'], ['Roti di kulkas lebih lama berjamur, karena jamur tumbuh lambat saat dingin', 'Roti dingin tidak enak', 'Kapan roti berjamur?'], ['Layang-layang lebar terbang lebih tinggi, karena gaya angkatnya lebih besar', 'Layang-layang lebar lebih gagah', 'Mengapa layang-layang terbang?'], ['Lilin pendek lebih cepat padam di dalam gelas kecil, karena oksigennya sedikit', 'Lilin itu romantis', 'Berapa harga lilin?']]); return pg('p4l', 1, 'Di antara kalimat ini, mana yang termasuk hipotesis?', [a, b, c, 'Mungkin berubah, mungkin tidak'], 'Ada arah, ada alasan, dan hasilnya bisa diukur.'); }),
    baru('p4m', 2, r => { const [t, u, s] = pilih(r, [['Makin panas airnya, makin cepat teh larut warnanya', 'Lama air berubah warna', 'sekon'], ['Ban yang dipompa penuh menggelinding lebih jauh', 'Jarak menggelinding', 'm'], ['Kacang yang direndam lebih cepat bertunas', 'Lama sampai muncul tunas', 'jam'], ['Gelas tertutup lebih lama menahan panas', 'Suhu air sesudah 30 menit', '°C'], ['Karung yang basah lebih berat', 'Massa karung', 'kg']]); return pg('p4m', 2, `"${t}." Yang harus diukur untuk mengujinya…`, [`${u}, dalam ${s}`, 'Pendapat teman sekelas', 'Warna alatnya', 'Hari saat percobaan'], `Yang diukur adalah akibatnya: ${u.toLowerCase()}, satuannya ${s}.`); }),
    baru('p4n', 2, r => { const [t, k] = pilih(r, [['"Air garam mendidih."', 'Tidak ada pembandingnya'], ['"Kucing putih lebih lucu daripada kucing hitam."', 'Tidak bisa diukur'], ['"Sepeda kecil lebih lambat."', 'Tidak ada alasannya'], ['"Mungkin tumbuh, mungkin tidak, tergantung keadaan."', 'Tidak bisa terbukti salah'], ['"Lagu itu terbaik untuk belajar."', 'Tidak bisa diukur'], ['"Tisu tebal menyerap lebih banyak air."', 'Tidak ada alasannya']]); return pg('p4n', 2, `${t} Kekurangan utamanya…`, [k, ...['Tidak ada pembandingnya', 'Tidak bisa diukur', 'Tidak ada alasannya', 'Tidak bisa terbukti salah'].filter(x => x !== k)], `${k}. Hipotesis lengkap punya arah, alasan, bisa diukur, dan bisa terbukti salah.`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 13, tujuan: ['Menentukan variabel bebas, terikat, dan kontrol', 'Menilai apakah sebuah percobaan adil'],
  langkah: [
    langkah('Lomba yang curang',
      bicara(['box', 'Aku menang! Minyakku panas duluan daripada airmu!', 'senang'], ['bot', 'Apimu besar, apiku kecil. Itu lomba api, bukan lomba minyak.']),
      cek('Mengapa kemenangan Box belum membuktikan apa-apa?', ['Ada dua hal yang berbeda: zatnya dan apinya', 'Minyak tidak boleh dipanaskan', 'Termometernya terlalu pendek'], 'Bisa jadi yang membuatnya cepat panas adalah apinya.', 'Selain zatnya, apa lagi yang berbeda?')),
    langkah('Buat percobaannya adil',
      alat('PercobaanAdil', 'Tekan untuk membedakan atau menyamakan sesuatu pada kedua gelas.', { macam: 0, awal: [1, 1, 1, 0], misi: { teks: 'Buat percobaan yang hanya menguji jenis zat.', hasil: 'Hanya jenis zatnya yang berbeda. Volume, api, dan suhu awalnya sama.', i: 0 } })),
    langkah('Tiga jenis variabel',
      teks('**Variabel** adalah hal yang bisa berubah atau dibedakan dalam percobaan.'),
      tabel([['Variabel', 'Artinya', 'Pada percobaan tadi'], ['Bebas', 'yang sengaja dibedakan', 'jenis zat'], ['Terikat', 'yang diukur hasilnya', 'suhu tiap menit'], ['Kontrol', 'yang dibuat sama', 'volume, api, suhu awal']]),
      ingat('Bebas: **apa yang kubedakan?** Terikat: **apa yang kuukur?** Kontrol: **apa yang kusamakan?**')),
    langkah('Coba cari sendiri',
      contoh('Payung dan panas', 'Apakah payung hitam lebih panas di bawahnya daripada payung putih? Tentukan variabelnya.', [['', 'Bebas: warna payung', 'Itu yang sengaja dibedakan.'], ['', 'Terikat: suhu udara di bawah payung, dalam °C', 'Itu yang diukur.'], ['', 'Kontrol: ukuran payung, jenis kain, tempat, dan lama dijemur', 'Semua dibuat sama.']], 'Satu bebas, satu terikat, banyak kontrol'),
      cek('Dari judul "Pengaruh panjang tali terhadap lama satu ayunan", variabel bebasnya…', ['Panjang tali', 'Lama satu ayunan', 'Berat bandul'], 'Sesudah kata "pengaruh" biasanya variabel bebas.', 'Mana yang sengaja dibedakan?'),
      cek('Lalu variabel terikatnya…', ['Lama satu ayunan', 'Panjang tali', 'Warna tali'], 'Sesudah kata "terhadap" biasanya variabel terikat.', 'Mana yang diukur dengan stopwatch?')),
    langkah('Membaca hasilnya',
      tabel([['Menit', '0', '1', '2', '3', '4'], ['Air (°C)', '27', '32', '37', '42', '47'], ['Minyak (°C)', '27', '37', '47', '57', '67']]),
      grafik({ x: 'waktu (menit)', y: 'suhu (°C)', xMaks: 4, yMaks: 80, xTiap: 1, yTiap: 20, garis: [{ p: [[0, 27], [1, 32], [2, 37], [3, 42], [4, 47]], w: 'petrol', nama: 'air' }, { p: [[0, 27], [1, 37], [2, 47], [3, 57], [4, 67]], w: 'karang', nama: 'minyak' }], label: 'Suhu minyak naik lebih curam daripada suhu air' }),
      cekAngka('Berapa kenaikan suhu minyak dalam 4 menit?', 40, '°C', '67 dikurangi 27.', 'Suhu akhir dikurangi suhu awal.', 'kenaikan suhu = suhu akhir − suhu awal\nkenaikan suhu = 67 °C − 27 °C = 40 °C')),
    langkah('Berapa kali lebih cepat?',
      contoh('Membandingkan', 'Dalam 4 menit suhu air naik 20 °C, minyak naik 40 °C. Berapa kali lebih cepat minyak?', [['perbandingan = kenaikan minyak / kenaikan air', 'perbandingan = 40 / 20 = 2 kali']], 'Minyak 2 kali lebih cepat panas'),
      awas('Berani menyimpulkan ini karena volume, api, dan suhu awalnya **sama**. Kalau tidak, angka 2 kali itu tidak ada artinya.')),
    langkah('Ringkasan',
      catat('**Variabel bebas** = yang dibedakan. Hanya **satu**.', '**Variabel terikat** = yang diukur.', '**Variabel kontrol** = yang dibuat sama. Biasanya banyak.', 'Judul "Pengaruh **A** terhadap **B**": A bebas, B terikat.', 'Percobaan **adil** kalau hanya satu hal yang dibedakan.'))
  ],
  latihan: [
    pg('p5a', 1, 'Percobaan: es batu dibungkus kain, koran, dan plastik, lalu dilihat mana yang paling lama habis. Variabel bebasnya…', ['Jenis pembungkus', 'Lama es habis', 'Besar es batu', 'Suhu ruangan'], 'Pembungkusnya yang sengaja dibedakan.'),
    pg('p5b', 1, 'Pada percobaan es batu tadi, variabel terikatnya…', ['Lama sampai es habis', 'Jenis pembungkus', 'Warna kain', 'Tempat menaruh es'], 'Yang diukur dengan jam atau stopwatch.'),
    semua('p5c', 1, 'Masih percobaan es batu. Pilih semua yang harus dibuat sama.', ['Massa es', 'Tempat meletakkan es', 'Tebal pembungkus'], ['Jenis pembungkus', 'Lama es habis'], 'Variabel kontrol adalah semua yang bisa ikut memengaruhi hasil, selain yang sedang diuji.'),
    bs('p5d', 1, 'Dalam percobaan yang adil, variabel bebasnya hanya satu.', true, 'Kalau dua, kita tidak tahu mana penyebabnya.'),
    isi('p5e', 1, 'Suhu air 26 °C. Sesudah 6 menit menjadi 53 °C. Berapa kenaikan suhunya?', 27, '°C', ['menit'], 'kenaikan suhu = suhu akhir − suhu awal\nkenaikan suhu = 53 °C − 26 °C = 27 °C'),
    pg('p5f', 2, 'Dimas menguji kertas pesawat. Pesawat A dari kertas tebal dilempar pelan, pesawat B dari kertas tipis dilempar kuat. Yang harus diperbaiki…', ['Kekuatan lemparannya disamakan', 'Kertasnya disamakan', 'Pelemparnya diganti', 'Warnanya dibedakan'], 'Yang diuji jenis kertas, jadi cara melemparnya harus sama.'),
    pasang('p5g', 1, 'Pengaruh lama perendaman terhadap banyaknya biji yang bertunas. Pasangkan.', [['Lama perendaman', 'variabel bebas'], ['Banyak biji bertunas', 'variabel terikat'], ['Jenis biji', 'variabel kontrol']], 'Dibedakan, diukur, dan dibuat sama.'),
    isi('p5h', 2, 'Dalam 5 menit, pasir naik 35 °C dan air naik 14 °C. Berapa kali lebih besar kenaikan suhu pasir?', 2.5, 'kali', ['°C'], 'perbandingan = kenaikan pasir / kenaikan air\nperbandingan = 35 / 14 = 2,5 kali'),
    pg('p5i', 2, 'Judul yang cocok untuk percobaan: tiga merek sabun, gelembungnya diukur dalam cm.', ['Pengaruh merek sabun terhadap tinggi gelembung', 'Pengaruh tinggi gelembung terhadap merek sabun', 'Pengaruh air terhadap sabun', 'Sabun mana yang paling wangi'], 'Pengaruh variabel bebas terhadap variabel terikat.'),
    bs('p5j', 2, 'Dua gelas yang sama-sama dipanaskan selama 8 menit berarti percobaannya curang.', false, 'Lama pemanasan yang sama justru membuatnya adil. Itu variabel kontrol.'),
    pg('p5k', 3, 'Siswa menguji pengaruh cahaya pada jamur roti. Roti 1 di lemari gelap dan kering, roti 2 di jendela dan disemprot air. Jamur lebih banyak di roti 2. Kesimpulan yang benar…', ['Belum bisa disimpulkan, karena air dan cahayanya sama-sama berbeda', 'Cahaya membuat jamur tumbuh cepat', 'Gelap membuat roti awet', 'Air tidak berpengaruh'], 'Ada dua hal yang dibedakan. Bisa jadi airnya yang membuat jamur tumbuh.'),
    baru('p5l', 1, r => { const [a, b, k] = pilih(r, [['jumlah gula', 'tinggi roti mengembang', 'suhu oven'], ['tinggi jatuh bola', 'tinggi pantulan', 'jenis bola'], ['luas permukaan wadah', 'lama air menguap', 'volume air'], ['jenis tanah', 'banyak air yang meresap', 'massa tanah'], ['banyak baterai', 'terang lampu', 'jenis lampu'], ['panjang sayap pesawat kertas', 'jarak terbang', 'jenis kertas']]), m = r(0, 2), N = ['bebas', 'terikat', 'kontrol']; return pg('p5l', 1, `"Pengaruh ${a} terhadap ${b}." Dalam percobaan ini, ${[a, b, k][m]} adalah variabel…`, [N[m], N[(m + 1) % 3], N[(m + 2) % 3]], `Bebas: ${a}. Terikat: ${b}. Kontrol: ${k}, dan hal lain yang dibuat sama.`); }),
    baru('p5m', 1, r => { const a = r(24, 32), n = r(9, 48); return isi('p5m', 1, `Suhu minyak dari ${a} °C menjadi ${a + n} °C. Berapa kenaikan suhunya?`, n, '°C', ['menit'], `kenaikan suhu = suhu akhir − suhu awal\nkenaikan suhu = ${a + n} °C − ${a} °C = ${n} °C`); }),
    baru('p5n', 2, r => { const k = pilih(r, [1.5, 2, 2.5, 3, 4]), b = r(3, 11) * 2, a = b * k; return isi('p5n', 2, `Dalam waktu yang sama, suhu besi naik ${angka(a)} °C dan suhu air naik ${b} °C. Berapa kali kenaikan suhu besi dibanding air?`, k, 'kali', ['°C'], `perbandingan = kenaikan besi / kenaikan air\nperbandingan = ${angka(a)} / ${b} = ${angka(k)} kali`); })
  ]
};

// ═══ Pertemuan 6 ═══
const P6 = {
  menit: 12, tujuan: ['Merancang percobaan yang adil', 'Menyiapkan tabel pengamatan sebelum mulai'],
  langkah: [
    langkah('Dua wadah kecambah',
      bicara(['bot', 'Kita tanam kacang hijau di dua wadah. Apa yang mau dibedakan?'], ['box', 'Semuanya! Biar seru!', 'senang']),
      cek('Kalau semuanya dibedakan, apa masalahnya?', ['Tidak tahu apa yang membuat hasilnya berbeda', 'Kacangnya tidak mau tumbuh', 'Wadahnya tidak cukup'], 'Pilih satu saja. Sisanya disamakan.', 'Ingat aturan percobaan yang adil.')),
    langkah('Rancang wadahnya',
      alat('PercobaanAdil', 'Atur kedua wadah. Hanya satu hal yang boleh berbeda.', { macam: 1, awal: [0, 1, 1, 0], misi: { teks: 'Rancang percobaan tentang pengaruh cahaya.', hasil: 'Hanya cahayanya yang berbeda. Air, banyak biji, dan medianya sama.', i: 0 } })),
    langkah('Isi rancangan',
      tabel([['Bagian', 'Contoh'], ['Pertanyaan', 'Apakah cahaya memengaruhi tinggi kecambah?'], ['Hipotesis', 'Kalau gelap, maka lebih tinggi, karena batangnya mencari cahaya'], ['Bebas', 'terang dan gelap'], ['Terikat', 'tinggi kecambah (cm)'], ['Kontrol', 'jenis biji, air, kapas, waktu'], ['Alat bahan', '2 wadah, kapas, 20 biji, penggaris'], ['Jadwal', 'diamati tiap hari pukul 10.00']]),
      cek('Mengapa jadwal pengamatan perlu ditulis sejak awal?', ['Supaya jarak antarpengamatan selalu sama', 'Supaya guru senang', 'Supaya kecambahnya tahu'], 'Tumbuh sehari tidak bisa dibandingkan dengan tumbuh dua hari.', 'Apa akibatnya kalau kadang pagi, kadang malam?')),
    langkah('Mengapa banyak biji?',
      teks('Satu biji bisa saja memang lemah sejak awal. Dengan **banyak biji**, hasilnya tidak ditentukan oleh kebetulan. Ini disebut **pengulangan**.'),
      contoh('Menghitung kebutuhan', 'Ada 3 wadah. Tiap wadah 8 biji, dan percobaannya diulang 2 kali. Berapa biji yang diperlukan?', [['banyak biji = wadah × biji tiap wadah × ulangan', 'banyak biji = 3 × 8 × 2 = 48 biji']], '48 biji'),
      cekAngka('Ada 4 wadah, tiap wadah 6 biji, diulang 3 kali. Berapa biji yang diperlukan?', 72, 'biji', '4 × 6 × 3 = 72 biji.', 'Kalikan ketiga angkanya.', 'banyak biji = 4 × 6 × 3 = 72 biji')),
    langkah('Langkah kerja yang bisa diikuti',
      banding(['Kurang jelas', 'karang', '"Siram secukupnya"', '"Taruh di tempat terang"', '"Tunggu sampai tumbuh"'], ['Jelas', 'petrol', '"Siram 10 mL tiap pukul 07.00"', '"Taruh di jendela sebelah timur"', '"Amati selama 5 hari"']),
      cek('Kalimat langkah kerja yang paling bisa ditiru orang lain…', ['Rendam biji dalam 100 mL air selama 6 jam', 'Rendam biji sampai cukup', 'Rendam biji semalaman kalau sempat'], 'Ada ukuran dan waktunya.', 'Mana yang memuat angka dan satuan?')),
    langkah('Siapkan tabelnya dulu',
      teks('Tabel dibuat **sebelum** percobaan mulai. Kolomnya sudah berisi nama besaran dan **satuannya**, tinggal diisi angka.'),
      tabel([['Hari', 'Wadah 1 (cm)', 'Wadah 2 (cm)', 'Disiram?'], ['Kamis', '', '', ''], ['Jumat', '', '', ''], ['Sabtu', '', '', '']]),
      awas('Lupa menyiram atau lupa mencatat? **Tulis apa adanya**. Mengarang angka lebih buruk daripada kolom yang kosong.')),
    langkah('Ringkasan',
      catat('Rancangan memuat: pertanyaan, hipotesis, variabel, alat dan bahan, langkah, jadwal.', 'Hanya **satu** hal yang dibedakan.', '**Pengulangan** membuat hasil tidak bergantung pada kebetulan.', 'Langkah kerja memuat angka dan satuan supaya bisa ditiru.', 'Tabel disiapkan sebelum mulai. Data ditulis apa adanya.'))
  ],
  latihan: [
    urut('p6a', 1, 'Susun urutan merancang percobaan.', ['Menulis pertanyaan', 'Menulis hipotesis', 'Menentukan variabel', 'Menulis langkah kerja', 'Menyiapkan tabel data'], 'Pertanyaan dulu, tabel disiapkan sebelum percobaan dimulai.'),
    isi('p6b', 1, 'Tiap wadah berisi 12 biji, ada 5 wadah. Berapa biji seluruhnya?', 60, 'biji', ['wadah'], 'banyak biji = wadah × biji tiap wadah\nbanyak biji = 5 × 12 = 60 biji'),
    pg('p6c', 1, 'Pertanyaan yang bisa dijawab dengan percobaan sederhana…', ['Apakah air garam menghambat tumbuhnya kecambah?', 'Apakah kecambah itu bahagia?', 'Siapa penemu kecambah?', 'Mengapa kecambah harus ada?'], 'Bisa diuji dengan dua wadah dan bisa diukur hasilnya.'),
    bs('p6d', 1, 'Kalau satu hari lupa mengamati, angkanya boleh diisi dengan kira-kira.', false, 'Kosongkan dan beri catatan. Angka karangan merusak seluruh data.'),
    pg('p6e', 1, 'Wadah 1 disiram air biasa, wadah 2 disiram air teh. Yang harus sama adalah…', ['Banyaknya air yang disiramkan', 'Jenis airnya', 'Hasil akhirnya', 'Nama kelompoknya'], 'Yang diuji jenis air, jadi banyaknya harus sama.'),
    pg('p6f', 2, 'Kelompok Sari memakai 1 biji di tiap wadah. Biji di wadah 2 busuk. Akibatnya…', ['Tidak ada data wadah 2, dan tidak tahu itu kebetulan atau bukan', 'Percobaannya tetap lengkap', 'Wadah 1 pasti menang', 'Wadah 2 dianggap 0 cm'], 'Karena itu diperlukan banyak biji di tiap wadah.'),
    semua('p6g', 2, 'Pilih semua langkah kerja yang sudah jelas.', ['Panaskan 150 mL air sampai 60 °C', 'Ukur tinggi batang setiap pukul 08.00', 'Celupkan kertas selama 20 s'], ['Tambahkan sedikit cuka', 'Tunggu agak lama'], 'Langkah yang jelas memuat angka, satuan, atau waktu.'),
    isi('p6h', 2, 'Kecambah disiram 15 mL setiap hari selama 6 hari, untuk 4 wadah. Berapa mL air yang diperlukan?', 360, 'mL', ['biji'], 'banyak air = air tiap hari × hari × wadah\nbanyak air = 15 × 6 × 4 = 360 mL'),
    pasang('p6i', 2, 'Pasangkan kesalahan dengan akibatnya.', [['Biji tiap wadah hanya satu', 'hasilnya bisa kebetulan'], ['Dua hal dibedakan sekaligus', 'penyebabnya tidak diketahui'], ['Waktu mengukur berubah-ubah', 'pertumbuhannya sulit dibandingkan']], 'Tiap aturan punya alasannya sendiri.'),
    pg('p6j', 2, 'Kepala kolom tabel yang paling lengkap…', ['Tinggi batang (cm)', 'Tinggi', 'cm', 'Hasil'], 'Ada nama besaran dan satuannya.'),
    pg('p6k', 3, 'Aisyah menguji pengaruh air garam. Pembanding terbaik untuk wadah air garam 5% adalah…', ['Wadah yang sama persis, disiram air biasa sebanyak itu juga', 'Wadah tanpa air sama sekali', 'Wadah berisi jagung', 'Wadah yang ditaruh di tempat gelap'], 'Pembanding berbeda satu hal saja, yaitu garamnya. Wadah seperti ini disebut kontrol.'),
    baru('p6l', 1, r => { const w = r(2, 6), b = r(5, 15), u = r(2, 4), h = w * b * u; return isi('p6l', 1, `Ada ${w} wadah, tiap wadah ${b} biji, percobaannya diulang ${u} kali. Berapa biji yang diperlukan?`, h, 'biji', ['wadah'], `banyak biji = wadah × biji tiap wadah × ulangan\nbanyak biji = ${w} × ${b} × ${u} = ${h} biji`); }),
    baru('p6m', 1, r => { const [a, b, c] = pilih(r, [['pengaruh jenis media tanam', 'media: kapas dan pasir', 'media'], ['pengaruh banyaknya air', 'air: 5 mL dan 20 mL', 'air'], ['pengaruh suhu tempat', 'tempat: kulkas dan meja', 'suhu tempat'], ['pengaruh perendaman biji', 'biji direndam dan tidak direndam', 'perendaman']]); return pg('p6m', 1, `Untuk menguji ${a} pada kecambah, yang dibedakan adalah…`, [b, 'jenis biji dan banyak airnya', 'waktu pengamatannya', 'semua hal di kedua wadah'], `Hanya ${c} yang dibedakan. Yang lain dibuat sama.`); }),
    baru('p6n', 2, r => { const m = r(4, 12) * 5, h = r(4, 9), w = r(2, 5), T = m * h * w; return isi('p6n', 2, `Tiap wadah disiram ${m} mL sehari. Ada ${w} wadah dan percobaannya ${h} hari. Berapa mL air seluruhnya?`, T, 'mL', ['biji'], `banyak air = air tiap hari × hari × wadah\nbanyak air = ${m} × ${h} × ${w} = ${angka(T)} mL`); })
  ]
};

// ═══ Pertemuan 7 ═══
const P7 = {
  menit: 14, tujuan: ['Menghitung rata-rata dan selisih', 'Menarik kesimpulan dari angka'],
  langkah: [
    langkah('Hari panen data',
      bicara(['box', 'Kecambahku paling tinggi 15 cm! Wadahku menang!', 'senang'], ['bot', 'Itu satu kecambah, Box. Dua temannya hanya 4 cm.']),
      cek('Cara yang adil untuk mewakili satu wadah…', ['Memakai rata-rata semua kecambah yang diukur', 'Memakai yang paling tinggi', 'Memakai yang paling mudah diukur'], 'Rata-rata memperhitungkan semuanya.', 'Bagaimana dengan dua kecambah lainnya?')),
    langkah('Mengukur dengan cara yang sama',
      cekLain({ type: 'pg', pertanyaan: 'Tinggi kecambah diukur dari…', opsi: ['Pangkal batang di atas kapas sampai ujungnya', 'Ujung akar sampai ujung daun', 'Dasar wadah sampai ujung daun'], jawaban: 0, ya: 'Akarnya tidak ikut. Semua kecambah diukur dengan cara yang sama.', tidak: 'Yang ditanya tinggi batangnya, bukan panjang seluruhnya.' }),
      ingat('Angka 0 penggaris tepat di pangkal batang, mata tegak lurus, hasilnya ditulis dengan satuan.')),
    langkah('Rata-rata',
      rumus('rata-rata = jumlah data / banyak data'),
      alat('RataTiga', 'Ubah tinggi ketiga kecambah. Perhatikan garis rata-ratanya.', { misi: { teks: 'Buat rata-ratanya 7 cm, dengan salah satu kecambah setinggi 2 cm.', hasil: 'Jumlahnya harus 21 cm. Satu yang pendek menarik rata-ratanya turun.', r: 7, ada: 2 } }),
      contoh('Wadah gelap', 'Tinggi tiga kecambah: 10 cm, 11,5 cm, dan 13 cm. Berapa rata-ratanya?', [['rata-rata = jumlah data / banyak data', 'rata-rata = (10 + 11,5 + 13) / 3 = 11,5 cm']], '11,5 cm'),
      cekAngka('Empat kecambah: 5 cm, 6 cm, 6 cm, dan 9 cm. Berapa rata-ratanya?', 6.5, 'cm', 'Jumlahnya 26 cm, dibagi 4.', 'Jumlahkan semuanya. Berapa banyak datanya?', 'rata-rata = jumlah data / banyak data\nrata-rata = (5 + 6 + 6 + 9) / 4 = 6,5 cm')),
    langkah('Kalau satu jauh berbeda',
      teks('Kadang ada satu angka yang jauh dari yang lain. **Tetap tulis**, lalu cari penyebabnya: salah ukur, bijinya rusak, atau memang begitu.'),
      cek('Data: 8 cm, 9 cm, 9 cm, dan 1 cm. Langkah yang jujur…', ['Mencatat 1 cm dan menulis bahwa bijinya busuk', 'Mengganti 1 cm menjadi 8 cm', 'Menghapus baris itu tanpa keterangan'], 'Pembaca berhak tahu apa yang terjadi.', 'Apa yang diharapkan orang yang membaca laporanmu?')),
    langkah('Membandingkan dua wadah',
      grafik({ x: 'hari', y: 'tinggi rata-rata (cm)', xMaks: 5, yMaks: 15, xTiap: 1, yTiap: 5, garis: [{ p: [[0, 0], [1, 1], [2, 3], [3, 6], [4, 9], [5, 12]], w: 'petrol', nama: 'gelap' }, { p: [[0, 0], [1, 1], [2, 2], [3, 3.5], [4, 5], [5, 7]], w: 'karang', nama: 'terang' }], label: 'Kecambah di tempat gelap tumbuh lebih tinggi daripada di tempat terang' }),
      contoh('Selisih', 'Hari ke-5, rata-rata wadah gelap 12 cm dan wadah terang 7 cm. Berapa selisihnya?', [['selisih = rata-rata besar − rata-rata kecil', 'selisih = 12 cm − 7 cm = 5 cm']], '5 cm')),
    langkah('Tinggi belum tentu sehat',
      banding(['Di tempat gelap', 'amber', 'Lebih tinggi, tetapi kurus', 'Pucat kekuningan', 'Mudah rebah'], ['Di tempat terang', 'petrol', 'Lebih pendek, tetapi kokoh', 'Daunnya hijau', 'Bisa membuat makanan sendiri']),
      cek('Kesimpulan yang didukung data adalah…', ['Di tempat gelap rata-rata lebih tinggi 5 cm', 'Kecambah gelap lebih sehat', 'Cahaya tidak dibutuhkan tanaman'], 'Hanya menyebut yang benar-benar diukur.', 'Kesehatan tidak diukur. Yang diukur apa?')),
    langkah('Ringkasan',
      catat('**rata-rata = jumlah data / banyak data**', 'Pembaginya sebanyak data yang diukur.', 'Data yang jauh berbeda tetap ditulis, beserta penyebabnya.', 'Kesimpulan menyebut **angka** dan hanya tentang yang diukur.'))
  ],
  latihan: [
    isi('p7a', 1, 'Tiga kecambah tingginya 3 cm, 7 cm, dan 11 cm. Berapa rata-ratanya?', 7, 'cm', ['m', 'mm'], 'rata-rata = jumlah data / banyak data\nrata-rata = (3 + 7 + 11) / 3 = 7 cm'),
    isi('p7b', 1, 'Rata-rata wadah A 10,4 cm, wadah B 6,7 cm. Berapa selisihnya?', 3.7, 'cm', ['m', 'mm'], 'selisih = 10,4 cm − 6,7 cm = 3,7 cm'),
    pg('p7c', 1, 'Lima kecambah diukur. Pembagi untuk menghitung rata-ratanya…', ['5', '3', '2', '10'], 'Pembaginya sebanyak data yang diukur.'),
    bs('p7d', 1, 'Rata-rata selalu sama dengan salah satu datanya.', false, 'Belum tentu. Rata-rata 4 cm dan 5 cm adalah 4,5 cm.'),
    isi('p7e', 2, 'Empat kali mengukur waktu jatuh kertas: 1,2 s, 1,4 s, 1,3 s, dan 1,5 s. Berapa rata-ratanya?', 1.35, 's', ['menit', 'cm'], 'rata-rata = jumlah data / banyak data\nrata-rata = (1,2 + 1,4 + 1,3 + 1,5) / 4 = 1,35 s'),
    pg('p7f', 2, 'Data kelompok A: 6, 6, 6 cm. Kelompok B: 1, 6, 11 cm. Pernyataan yang benar…', ['Rata-ratanya sama, tetapi data B lebih beragam', 'Rata-rata B lebih besar', 'Rata-rata A lebih besar', 'Data A pasti dikarang'], 'rata-rata A = (6 + 6 + 6) / 3 = 6 cm\nrata-rata B = (1 + 6 + 11) / 3 = 6 cm\nSebaran datanya yang berbeda.'),
    pg('p7g', 2, 'Kesimpulan terbaik dari: disiram tiap hari 8,2 cm, disiram dua hari sekali 5,1 cm.', ['Yang disiram tiap hari rata-rata lebih tinggi 3,1 cm', 'Air membuat tanaman bahagia', 'Yang jarang disiram pasti mati', 'Percobaannya berhasil'], 'selisih = 8,2 cm − 5,1 cm = 3,1 cm\nKesimpulannya menyebut angka.'),
    isi('p7h', 3, 'Rata-rata tiga kecambah 9 cm. Dua di antaranya 7 cm dan 8 cm. Berapa tinggi yang ketiga?', 12, 'cm', ['m', 'mm'], 'jumlah data = rata-rata × banyak data\njumlah = 9 × 3 = 27 cm\nketiga = 27 − 7 − 8 = 12 cm'),
    semua('p7i', 2, 'Pilih semua tindakan yang jujur terhadap data.', ['Menulis angka yang tidak sesuai harapan', 'Mengukur ulang kalau ragu, lalu mencatat keduanya', 'Memberi keterangan pada data yang hilang'], ['Membulatkan supaya hasilnya cocok', 'Menyalin angka kelompok lain'], 'Data ditulis apa adanya beserta keterangannya.'),
    pg('p7j', 2, 'Dua kelompok melakukan percobaan yang sama. Selisihnya 4 cm dan 5 cm, dan wadah gelap selalu lebih tinggi. Artinya…', ['Arah hasilnya sama, jadi kesimpulannya makin kuat', 'Salah satu pasti salah', 'Percobaannya harus dibatalkan', 'Cahaya tidak berpengaruh'], 'Angka boleh sedikit berbeda. Yang penting arahnya konsisten.'),
    isi('p7k', 3, 'Hari ke-2 rata-ratanya 2,5 cm, hari ke-6 menjadi 11,5 cm. Berapa rata-rata pertumbuhan tiap hari?', 2.25, 'cm/hari', ['cm', 'hari'], 'pertumbuhan tiap hari = pertambahan tinggi / lama\npertumbuhan = (11,5 − 2,5) / 4 = 2,25 cm/hari'),
    baru('p7l', 1, r => { const m = r(5, 11), a = r(1, 3), b = pilih(r, [0, 2]), H = [m - a, m + b, m + a - b]; return isi('p7l', 1, `Tiga kecambah tingginya ${H[0]} cm, ${H[1]} cm, dan ${H[2]} cm. Berapa rata-ratanya?`, m, 'cm', ['m', 'mm'], `rata-rata = jumlah data / banyak data\nrata-rata = (${H.join(' + ')}) / 3 = ${m} cm`); }),
    baru('p7m', 2, r => { const H = [r(4, 12), r(4, 12), r(4, 12), r(4, 12)], j = H.reduce((a, b) => a + b), h = j / 4; return isi('p7m', 2, `Empat kecambah tingginya ${H.slice(0, 3).join(' cm, ')} cm, dan ${H[3]} cm. Berapa rata-ratanya?`, h, 'cm', ['m', 'mm'], `rata-rata = jumlah data / banyak data\nrata-rata = (${H.join(' + ')}) / 4 = ${angka(h, 2)} cm`); }),
    baru('p7n', 2, r => { const a = r(71, 139) / 10, d = r(12, 48) / 10, b = bulat(a - d); return isi('p7n', 2, `Rata-rata wadah gelap ${angka(a, 1)} cm, wadah terang ${angka(b, 1)} cm. Berapa selisihnya?`, bulat(d), 'cm', ['m', 'mm'], `selisih = ${angka(a, 1)} cm − ${angka(b, 1)} cm = ${angka(d, 1)} cm`); })
  ]
};

// ═══ Pertemuan 8 ═══
const P8 = {
  menit: 11, tujuan: ['Menyusun laporan percobaan yang lengkap', 'Memberi saran yang berguna'],
  langkah: [
    langkah('Laporan satu kalimat',
      bicara(['box', 'Laporanku: "Kecambahnya tumbuh. Bagus. Tamat."', 'senang'], ['bot', 'Setinggi apa? Di mana? Kalau aku mau mengulanginya, bagaimana?']),
      cek('Laporan yang baik membuat pembacanya bisa…', ['Mengulangi percobaanmu', 'Mengagumi tulisan tanganmu', 'Menebak hasilnya'], 'Karena itu langkah dan datanya harus lengkap.', 'Untuk apa orang membaca laporan percobaan?')),
    langkah('Tujuh bagian',
      tabel([['Bagian', 'Isinya'], ['Judul', 'Pengaruh A terhadap B'], ['Tujuan', 'apa yang ingin diketahui'], ['Hipotesis', 'kalau, maka, karena'], ['Alat dan bahan', 'nama, jumlah, ukuran'], ['Cara kerja', 'langkah berurutan'], ['Data', 'tabel, rata-rata, satuan'], ['Kesimpulan', 'jawaban atas tujuan, dengan angka']]),
      cekLain({ type: 'urut', pertanyaan: 'Susun bagian laporan dari yang pertama.', urutan: ['Tujuan', 'Hipotesis', 'Alat dan bahan', 'Cara kerja', 'Data', 'Kesimpulan'], ya: 'Tujuan membuka, kesimpulan menjawabnya.', tidak: 'Hipotesis ditulis sebelum alat. Data baru ada sesudah cara kerja.' })),
    langkah('Sudah baik atau belum?',
      alat('Pilah', 'Baca potongan laporannya, lalu nilai.', {
        kotak: ['Sudah baik', 'Perlu diperbaiki'],
        isi: [['Tujuan: supaya dapat nilai', 1, 'Tujuan harus menyebut apa yang ingin diketahui, misalnya pengaruh cahaya pada tinggi kecambah.'], ['Bahan: 20 biji kacang hijau, kapas 10 g', 0, 'Jumlah dan ukurannya ada, jadi bisa ditiru.'], ['Data: kecambahnya lumayan tinggi', 1, '"Lumayan" bukan data. Tulis angkanya dalam tabel.'], ['Kesimpulan: gelap lebih tinggi 4,3 cm', 0, 'Menyebut arah dan angkanya.'], ['Cara kerja: siram secukupnya', 1, 'Secukupnya itu berapa? Tulis misalnya 10 mL tiap pagi.']],
        misi: { teks: 'Nilai kelima potongan laporan.', hasil: 'Yang baik selalu punya angka atau keterangan yang jelas.' } })),
    langkah('Kesimpulan menjawab tujuan',
      contoh('Menulis kesimpulan', 'Tujuannya: mengetahui pengaruh air garam pada tinggi kecambah. Rata-rata air biasa 9,6 cm, air garam 3,2 cm. Tulis kesimpulannya.', [['selisih = rata-rata besar − rata-rata kecil', 'selisih = 9,6 cm − 3,2 cm = 6,4 cm'], ['', 'Air garam menghambat pertumbuhan. Rata-ratanya lebih pendek 6,4 cm daripada air biasa.', 'Ada arah, ada angka, dan menjawab tujuannya.']], 'Air garam menghambat pertumbuhan, selisihnya 6,4 cm'),
      cek('Dugaan awalnya ternyata meleset. Di laporan…', ['Dugaannya tetap ditulis, lalu dijelaskan mengapa meleset', 'Dugaannya diganti supaya cocok', 'Bagian hipotesis dihapus'], 'Ini yang menunjukkan kamu jujur.', 'Boleh tidak mengubah tebakan sesudah tahu jawabannya?')),
    langkah('Mengapa bisa meleset?',
      teks('Bagian terakhir kesimpulan biasanya berisi **kemungkinan kesalahan** dan **saran**. Contohnya: "Pada hari ketiga wadah 2 lupa disiram. Percobaan berikutnya sebaiknya memakai jadwal tertulis."'),
      ingat('Menulis kelemahan percobaan **tidak menurunkan nilai**. Itu tanda kamu mengerti percobaanmu.')),
    langkah('Memberi saran',
      banding(['Saran yang berguna', 'petrol', '"Tabel datanya belum ada satuan. Tambahkan cm di kepala kolom."', 'Menyebut **bagian**, **masalah**, **perbaikan**'], ['Kurang berguna', 'karang', '"Bagus."', '"Jelek, ulang lagi."']),
      cek('Saran yang paling membantu…', ['"Di cara kerja belum ada banyak airnya. Tulis berapa mL."', '"Laporannya kurang menarik."', '"Sudah oke semua."'], 'Penulisnya langsung tahu apa yang harus diubah.', 'Mana yang menyebut bagian dan perbaikannya?')),
    langkah('Ringkasan',
      catat('Tujuh bagian: judul, tujuan, hipotesis, alat dan bahan, cara kerja, data, kesimpulan.', 'Data berupa **tabel** dengan satuan, bukan cerita.', 'Kesimpulan **menjawab tujuan** dan menyebut angka.', 'Hipotesis yang meleset tetap ditulis.', 'Saran yang baik: bagian, masalah, perbaikan.'))
  ],
  latihan: [
    pasang('p8a', 1, 'Pasangkan kalimat dengan bagian laporannya.', [['Kalau diberi pupuk, maka daunnya lebih banyak', 'hipotesis'], ['Pot plastik 2 buah, tanah 500 g', 'alat dan bahan'], ['Siram tiap pot 50 mL pada pukul 07.00', 'cara kerja'], ['Pot berpupuk rata-rata lebih banyak 6 daun', 'kesimpulan']], 'Lihat isinya: dugaan, benda, langkah, atau jawaban.'),
    pg('p8b', 1, 'Judul laporan yang paling jelas…', ['Pengaruh suhu air terhadap lama larutnya gula', 'Percobaan gula', 'Gula yang manis', 'Tugas IPA kelompok 3'], 'Menyebut variabel bebas dan variabel terikatnya.'),
    bs('p8c', 1, 'Kesimpulan boleh berisi hal yang tidak pernah diukur.', false, 'Kesimpulan hanya boleh berasal dari data.'),
    pg('p8d', 1, 'Rata-rata, tabel, dan grafik diletakkan pada bagian…', ['Data', 'Tujuan', 'Hipotesis', 'Alat dan bahan'], 'Semua hasil pengukuran masuk bagian data.'),
    urut('p8e', 2, 'Susun langkah kerja melarutkan garam.', ['Ukur 100 mL air dengan gelas ukur', 'Panaskan air sampai 50 °C', 'Masukkan 10 g garam', 'Aduk dan nyalakan stopwatch', 'Catat waktu saat garam habis larut'], 'Siapkan air dulu, garam dan stopwatch belakangan.'),
    pg('p8f', 2, 'Kelompok Hasan menulis: "Data: Hari Senin kami senang sekali karena kecambahnya sudah tumbuh." Sarannya…', ['Ganti dengan tabel tinggi kecambah dalam cm', 'Tambahkan foto kelompok', 'Pindahkan ke bagian hipotesis', 'Perpanjang ceritanya'], 'Data berupa angka. Perasaan bisa ditulis di tempat lain.'),
    semua('p8g', 2, 'Pilih semua yang harus ada di bagian alat dan bahan.', ['Jumlah biji', 'Volume air', 'Nama alat ukur'], ['Hasil pengukuran', 'Alasan dugaan'], 'Isinya apa saja yang dipakai dan berapa banyak.'),
    isi('p8h', 2, 'Rata-rata lama larut di air dingin 84 s, di air panas 35 s. Berapa selisih yang ditulis di kesimpulan?', 49, 's', ['menit', 'cm'], 'selisih = 84 s − 35 s = 49 s'),
    pg('p8i', 2, 'Tujuan: "Mengetahui kain mana yang paling cepat kering." Kesimpulan yang menjawabnya…', ['Kain katun paling cepat kering, 42 menit', 'Percobaannya menyenangkan', 'Kain dijemur di halaman', 'Ada tiga jenis kain'], 'Langsung menjawab pertanyaan di tujuan, dengan angkanya.'),
    bs('p8j', 1, 'Menuliskan kelemahan percobaan membuat laporan lebih bisa dipercaya.', true, 'Pembaca jadi tahu seberapa kuat hasilnya.'),
    pg('p8k', 3, 'Hipotesis: "Air panas membuat es mencair lebih lambat." Datanya menunjukkan sebaliknya. Kesimpulan yang tepat…', ['Hipotesis tidak sesuai data. Di air panas es mencair 3 menit lebih cepat', 'Hipotesis sesuai, datanya yang salah', 'Percobaan dibatalkan', 'Tidak ada kesimpulan'], 'Sebutkan bahwa dugaannya meleset, lalu tulis angkanya.'),
    baru('p8l', 1, r => { const [t, b] = pilih(r, [['"Untuk mengetahui pengaruh angin terhadap lama kain kering"', 'Tujuan'], ['"Kipas angin 1 buah, kain 20 cm × 20 cm 2 lembar"', 'Alat dan bahan'], ['"Kalau berangin, maka lebih cepat kering, karena uap airnya terbawa"', 'Hipotesis'], ['"Kain dengan kipas kering 18 menit lebih cepat"', 'Kesimpulan'], ['"Gantung kedua kain, lalu nyalakan kipas"', 'Cara kerja'], ['"Tabel lama kering: 25 menit dan 43 menit"', 'Data']]); return pg('p8l', 1, `${t} termasuk bagian…`, [b, ...['Tujuan', 'Hipotesis', 'Cara kerja', 'Data', 'Kesimpulan'].filter(x => x !== b).slice(0, 3)], `Ini isi bagian ${b.toLowerCase()}.`); }),
    baru('p8m', 2, r => { const a = r(52, 98) / 10, d = r(11, 39) / 10, b = bulat(a - d), [x, y] = pilih(r, [['diberi pupuk', 'tanpa pupuk'], ['air biasa', 'air sabun'], ['media tanah', 'media pasir']]); return isi('p8m', 2, `Rata-rata tinggi: ${x} ${angka(a, 1)} cm, ${y} ${angka(b, 1)} cm. Berapa selisih yang ditulis di kesimpulan?`, bulat(d), 'cm', ['m', 'mm'], `selisih = ${angka(a, 1)} cm − ${angka(b, 1)} cm = ${angka(d, 1)} cm`); }),
    baru('p8n', 2, r => { const [a, b, c] = pilih(r, [['Kepala tabelmu belum ada satuan. Tambahkan (cm)', 'Tabelmu kurang keren', 'Aku suka tabelmu'], ['Kesimpulanmu belum menyebut angka. Tulis selisihnya', 'Kesimpulanmu aneh', 'Kesimpulanmu lumayan'], ['Cara kerjamu belum menyebut lama perendaman. Tulis berapa jam', 'Cara kerjamu panjang', 'Cara kerjamu bagus sekali'], ['Judulmu belum menyebut yang diukur. Tambahkan "terhadap tinggi batang"', 'Judulmu biasa saja', 'Judulmu oke']]); return pg('p8n', 2, 'Saran mana yang paling berguna?', [`"${a}."`, `"${b}."`, `"${c}."`], 'Saran yang berguna menyebut bagian, masalah, dan perbaikannya.'); })
  ]
};

const soalCek = (p, kunci, t, ...x) => ({ ...pg(kunci, t, ...x), p });
const cekAwal = [
  soalCek(1, 'a1', 1, 'Cabang IPA yang mempelajari penyebab gunung meletus adalah…', ['Ilmu Bumi', 'Astronomi', 'Biologi', 'Kimia'], 'Gunung api bagian dari Bumi.'),
  soalCek(1, 'a2', 1, 'Sesudah menduga penyebab sebuah kejadian, langkah berikutnya…', ['Menguji dugaannya', 'Mengumumkan kesimpulan', 'Menghapus catatan', 'Mencari orang yang setuju'], 'Mengamati, menduga, menguji, mengolah data, menyimpulkan.'),
  soalCek(2, 'a3', 1, 'Ujung pensil melewati angka 6, lalu 3 garis kecil lagi. Panjangnya…', ['6,3 cm', '9 cm', '63 cm', '6,03 cm'], 'hasil = 6 cm + 3 × 0,1 cm = 6,3 cm'),
  soalCek(2, 'a4', 1, '1,9 km sama dengan…', ['1.900 m', '190 m', '19 m', '0,0019 m'], 'jarak (m) = jarak (km) × 1.000\njarak = 1,9 × 1.000 = 1.900 m'),
  soalCek(3, 'a5', 1, 'Skala utama 13 mm, garis nonius ke-4 segaris. Hasilnya…', ['13,4 mm', '17 mm', '134 mm', '13,04 mm'], 'hasil = 13 mm + 4 × 0,1 mm = 13,4 mm'),
  soalCek(3, 'a6', 2, 'Alat yang paling tepat untuk mengukur diameter dalam sebuah pipa kecil…', ['Jangka sorong', 'Penggaris', 'Meteran gulung', 'Stopwatch'], 'Rahang dalamnya bisa diregangkan di dalam pipa.'),
  soalCek(4, 'a7', 1, 'Manakah yang merupakan hipotesis?', ['Kain tipis lebih cepat kering daripada kain tebal, karena airnya lebih sedikit', 'Kain tipis lebih nyaman', 'Kain mana yang cepat kering?', 'Mungkin kering, mungkin tidak'], 'Ada arah, ada alasan, dan bisa diukur.'),
  soalCek(4, 'a8', 2, 'Dugaan "kopi panas itu nikmat" tidak bisa diuji karena…', ['Nikmat tidak bisa diukur dengan alat', 'Kopi berwarna hitam', 'Kalimatnya pendek', 'Tidak ada orang yang minum kopi'], 'Itu pendapat, bukan hipotesis.'),
  soalCek(5, 'a9', 1, '"Pengaruh lama menjemur terhadap massa kerupuk." Variabel bebasnya…', ['Lama menjemur', 'Massa kerupuk', 'Jenis kerupuk', 'Tempat menjemur'], 'Variabel bebas adalah yang sengaja dibedakan.'),
  soalCek(5, 'a10', 2, 'Percobaan disebut adil kalau…', ['Hanya satu hal yang dibedakan', 'Semua hal dibedakan', 'Hasilnya sama', 'Dilakukan dua orang'], 'Dengan begitu penyebabnya jelas.'),
  soalCek(6, 'a11', 1, 'Tiap wadah berisi 9 biji dan ada 7 wadah. Banyak biji yang diperlukan…', ['63 biji', '16 biji', '56 biji', '79 biji'], 'banyak biji = 7 × 9 = 63 biji'),
  soalCek(6, 'a12', 2, 'Langkah kerja yang paling jelas adalah…', ['Siram 25 mL setiap pukul 06.30', 'Siram secukupnya', 'Siram kalau sempat', 'Siram agak banyak'], 'Ada ukuran dan waktunya.'),
  soalCek(7, 'a13', 1, 'Tinggi tiga batang: 5 cm, 8 cm, dan 11 cm. Rata-ratanya…', ['8 cm', '24 cm', '11 cm', '5 cm'], 'rata-rata = (5 + 8 + 11) / 3 = 8 cm'),
  soalCek(7, 'a14', 2, 'Satu data jauh berbeda dari yang lain. Sikap yang benar…', ['Tetap ditulis dan dicari penyebabnya', 'Dihapus diam-diam', 'Diganti supaya mirip', 'Semua data dibuang'], 'Data ditulis apa adanya.'),
  soalCek(8, 'a15', 1, 'Bagian laporan yang berisi tabel hasil pengukuran adalah…', ['Data', 'Tujuan', 'Hipotesis', 'Judul'], 'Semua hasil pengukuran masuk bagian data.'),
  soalCek(8, 'a16', 2, 'Kesimpulan laporan yang baik…', ['Menjawab tujuan dan menyebut angka', 'Mengulang cara kerja', 'Berisi ucapan terima kasih', 'Selalu sama dengan dugaan'], 'Kesimpulan adalah jawaban yang berasal dari data.')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Cabang IPA yang mempelajari pertumbuhan jamur tiram adalah…', ['Biologi', 'Fisika', 'Ilmu Bumi', 'Astronomi'], 'Jamur termasuk makhluk hidup.'),
  soalCek(1, 'b2', 1, 'Langkah paling akhir dalam cara kerja sains adalah…', ['Menarik kesimpulan', 'Mengamati', 'Menduga', 'Menguji'], 'Mengamati, menduga, menguji, mengolah data, menyimpulkan.'),
  soalCek(2, 'b3', 1, 'Ujung sendok melewati angka 13, lalu 8 garis kecil lagi. Panjangnya…', ['13,8 cm', '21 cm', '138 cm', '13,08 cm'], 'hasil = 13 cm + 8 × 0,1 cm = 13,8 cm'),
  soalCek(2, 'b4', 1, '2,6 m sama dengan…', ['260 cm', '26 cm', '2.600 cm', '0,026 cm'], 'panjang (cm) = panjang (m) × 100\npanjang = 2,6 × 100 = 260 cm'),
  soalCek(3, 'b5', 1, 'Skala utama 36 mm, garis nonius ke-9 segaris. Hasilnya…', ['36,9 mm', '45 mm', '369 mm', '36,09 mm'], 'hasil = 36 mm + 9 × 0,1 mm = 36,9 mm'),
  soalCek(3, 'b6', 2, 'Alat yang paling tepat untuk mengukur kedalaman lubang baut…', ['Jangka sorong', 'Meteran gulung', 'Termometer', 'Timbangan'], 'Ekor jangka sorong bisa masuk ke lubang.'),
  soalCek(4, 'b7', 1, 'Manakah yang merupakan hipotesis?', ['Air di piring lebih cepat habis daripada di gelas, karena permukaannya lebih luas', 'Piring lebih indah daripada gelas', 'Mengapa air bisa habis?', 'Mungkin habis, mungkin tidak'], 'Ada arah, ada alasan, dan bisa diukur.'),
  soalCek(4, 'b8', 2, 'Dugaan "sepatu itu paling cocok untukku" tidak bisa diuji karena…', ['Cocok adalah pendapat, tidak ada alat ukurnya', 'Sepatunya mahal', 'Kalimatnya panjang', 'Sepatu bukan benda'], 'Itu pendapat, bukan hipotesis.'),
  soalCek(5, 'b9', 1, '"Pengaruh warna kain terhadap suhu di bawahnya." Variabel terikatnya…', ['Suhu di bawah kain', 'Warna kain', 'Tebal kain', 'Lama menjemur'], 'Variabel terikat adalah yang diukur.'),
  soalCek(5, 'b10', 2, 'Variabel kontrol dibuat sama supaya…', ['Penyebab perbedaan hasilnya jelas', 'Hasilnya selalu sama', 'Percobaannya cepat selesai', 'Alatnya hemat'], 'Kalau hanya satu yang berbeda, penyebabnya pasti itu.'),
  soalCek(6, 'b11', 1, 'Tiap wadah berisi 14 biji dan ada 6 wadah. Banyak biji yang diperlukan…', ['84 biji', '20 biji', '74 biji', '146 biji'], 'banyak biji = 6 × 14 = 84 biji'),
  soalCek(6, 'b12', 2, 'Tiap wadah sebaiknya diisi banyak biji supaya…', ['Hasilnya tidak bergantung pada kebetulan', 'Wadahnya terlihat penuh', 'Airnya cepat habis', 'Bijinya tidak kesepian'], 'Satu biji yang rusak tidak langsung merusak seluruh hasil.'),
  soalCek(7, 'b13', 1, 'Tinggi tiga batang: 6 cm, 10 cm, dan 14 cm. Rata-ratanya…', ['10 cm', '30 cm', '14 cm', '6 cm'], 'rata-rata = (6 + 10 + 14) / 3 = 10 cm'),
  soalCek(7, 'b14', 2, 'Kesimpulan yang didukung data adalah kesimpulan yang…', ['Hanya menyebut hal yang benar-benar diukur', 'Paling panjang', 'Disetujui teman', 'Sama dengan buku'], 'Yang tidak diukur tidak boleh disimpulkan.'),
  soalCek(8, 'b15', 1, 'Bagian laporan yang berisi langkah-langkah berurutan adalah…', ['Cara kerja', 'Data', 'Kesimpulan', 'Judul'], 'Orang lain mengulangi percobaanmu dari bagian ini.'),
  soalCek(8, 'b16', 2, 'Saran yang paling berguna untuk laporan teman…', ['"Tambahkan satuan di kolom kedua tabelmu"', '"Bagus"', '"Kurang menarik"', '"Ulangi semuanya"'], 'Menyebut bagian dan perbaikannya.')
];

// ═══ Kartu ingat (ditambahkan di belakang kartu topik metode ilmiah) ═══
const kartu = [
  ['Sains', 'Cara mencari penjelasan tentang alam berdasarkan bukti.'],
  ['Urutan kerja sains', 'Mengamati, menduga, menguji, mengolah data, menyimpulkan.'],
  ['Lima cabang IPA', 'Fisika, kimia, biologi, ilmu bumi, astronomi.'],
  ['Membaca penggaris', 'Angka utama ditambah garis kecil × 0,1 cm. Contoh: 4 cm + 2 × 0,1 cm = 4,2 cm.'],
  ['Tidak mulai dari nol', 'Angka ujung kanan dikurangi angka ujung kiri. Contoh: 9,5 cm − 2 cm = 7,5 cm.'],
  ['Paralaks', 'Kesalahan membaca karena mata tidak tegak lurus.'],
  ['Turun satu anak tangga', 'Dikali 10. Contoh: 2,7 m = 27 dm = 270 cm.'],
  ['Naik satu anak tangga', 'Dibagi 10. Contoh: 3.600 m = 3,6 km.'],
  ['Membaca jangka sorong', 'Skala utama ditambah garis nonius × 0,1 mm. Contoh: 11 mm + 8 × 0,1 mm = 11,8 mm.'],
  ['Rahang dalam', 'Mengukur diameter dalam, misalnya lubang cincin.'],
  ['Ekor jangka sorong', 'Mengukur kedalaman.'],
  ['Empat syarat hipotesis', 'Ada arah, ada alasan, bisa diukur, bisa terbukti salah.'],
  ['Kerangka hipotesis', 'Kalau … maka … karena …'],
  ['Percobaan yang adil', 'Hanya satu hal yang dibedakan. Yang lain dibuat sama.'],
  ['"Pengaruh A terhadap B"', 'A variabel bebas, B variabel terikat.'],
  ['Pengulangan', 'Memakai banyak contoh supaya hasilnya tidak kebetulan.'],
  ['Rata-rata', 'Jumlah data dibagi banyak data. Contoh: (4 + 7 + 10) / 3 = 7 cm.'],
  ['Data yang jauh berbeda', 'Tetap ditulis, lalu dicari penyebabnya.'],
  ['Tujuh bagian laporan', 'Judul, tujuan, hipotesis, alat dan bahan, cara kerja, data, kesimpulan.'],
  ['Kesimpulan', 'Menjawab tujuan, menyebut angka, dan hanya tentang yang diukur.'],
  ['Saran yang berguna', 'Menyebut bagian, masalah, dan perbaikannya.']
];

// ═══ Tanya Bot ═══
const tanya = [
  { tanya: 'Kenapa sains bisa berubah-ubah?', alur: [
    { bot: 'Dulu orang mengira penyakit datang dari bau busuk. Lalu mikroskop ditemukan. Apa yang terlihat?', opsi: ['Bakteri', 'Bau'], ya: 'Bukti baru muncul.', tidak: 'Mikroskop memperlihatkan benda kecil, bukan bau.' },
    { bot: 'Kalau buktinya baru, penjelasannya sebaiknya…', opsi: ['Diperbaiki', 'Dipertahankan saja'], ya: 'Itulah yang membuat sains makin tepat.', tidak: 'Mempertahankan yang keliru tidak menolong siapa pun.' }
  ], tutup: 'Sains berubah karena buktinya bertambah. Itu kekuatannya, bukan kelemahannya.' },
  { tanya: 'Kenapa penggaris bukan mulai dari ujungnya?', alur: [
    { bot: 'Ujung penggaris sering terbentur dan aus. Kalau nolnya tepat di ujung, hasilnya…', opsi: ['Bisa meleset', 'Selalu tepat'], ya: 'Karena itu nolnya digeser ke dalam.', tidak: 'Ujung yang aus membuat penggarisnya memendek.' }
  ], tutup: 'Cari garis 0, bukan ujung plastiknya. Kalau garis 0-nya rusak, mulai dari angka lain lalu kurangkan.' },
  { tanya: 'Kapan dikali 10, kapan dibagi 10?', alur: [
    { bot: '1 m isinya berapa cm?', opsi: ['100 cm', '0,01 cm'], ya: 'Satuannya mengecil, angkanya membesar.', tidak: 'Coba lihat penggaris panjang di kelas.' },
    { bot: 'Jadi kalau pindah ke satuan yang lebih kecil, angkanya…', opsi: ['Dikali', 'Dibagi'], ya: 'Turun tangga dikali.', tidak: 'Satuan kecil perlu lebih banyak untuk panjang yang sama.' }
  ], tutup: 'Ke satuan lebih kecil dikali 10 tiap anak tangga. Ke satuan lebih besar dibagi 10 tiap anak tangga.' },
  { tanya: 'Garis nonius mana yang harus dibaca?', alur: [
    { bot: 'Lihat semua garis nonius. Ada berapa yang lurus dengan garis di atasnya?', opsi: ['Biasanya satu', 'Semuanya'], ya: 'Yang itu yang dibaca.', tidak: 'Jarak garisnya sedikit berbeda, jadi hanya satu yang tepat segaris.' },
    { bot: 'Garis ke-6 segaris. Artinya ditambah…', opsi: ['0,6 mm', '6 mm'], ya: 'Karena tiap garis 0,1 mm.', tidak: 'Kalikan nomor garisnya dengan 0,1 mm.' }
  ], tutup: 'Cari garis nonius yang paling lurus dengan garis di atasnya, lalu nomornya dikali 0,1 mm.' },
  { tanya: 'Apa bedanya hipotesis dan tebakan?', alur: [
    { bot: '"Mungkin hujan." Ada alasannya?', opsi: ['Tidak ada', 'Ada'], ya: 'Jadi masih tebakan.', tidak: 'Cari kata "karena" di kalimatnya.' },
    { bot: '"Sore ini hujan, karena awannya gelap dan anginnya lembap." Bisa dicek nanti sore?', opsi: ['Bisa', 'Tidak bisa'], ya: 'Itu sudah dugaan yang bisa diuji.', tidak: 'Tunggu sampai sore, lalu lihat ke luar.' }
  ], tutup: 'Hipotesis punya alasan dan bisa diuji. Tebakan tidak perlu keduanya.' },
  { tanya: 'Bagaimana cara cepat mengenali variabel?', alur: [
    { bot: '"Pengaruh lama direbus terhadap empuknya kacang." Yang kamu atur sendiri…', opsi: ['Lama direbus', 'Empuknya kacang'], ya: 'Itu variabel bebas.', tidak: 'Empuknya kacang adalah akibat, bukan yang kamu atur.' },
    { bot: 'Yang kamu periksa hasilnya…', opsi: ['Empuknya kacang', 'Besar panci'], ya: 'Itu variabel terikat.', tidak: 'Besar panci dibuat sama, jadi variabel kontrol.' }
  ], tutup: 'Yang kuatur: bebas. Yang kuukur: terikat. Yang kusamakan: kontrol.' },
  { tanya: 'Kenapa variabel kontrol harus sama?', alur: [
    { bot: 'Dua anak lomba lari. Yang satu mulai 20 m di depan. Adil?', opsi: ['Tidak', 'Ya'], ya: 'Kita tidak tahu siapa yang benar-benar cepat.', tidak: 'Yang di depan menang karena tempat mulainya.' }
  ], tutup: 'Sama seperti lomba lari: garis mulainya harus sama, supaya yang dibandingkan memang kecepatannya.' },
  { tanya: 'Boleh tidak data yang aneh dibuang?', alur: [
    { bot: 'Kecambah ketiga hanya 1 cm, yang lain 9 cm. Kenapa bisa begitu?', opsi: ['Belum tahu, harus diperiksa', 'Pasti salah'], ya: 'Periksa bijinya dulu.', tidak: 'Kita belum tahu sebelum memeriksanya.' },
    { bot: 'Kalau dibuang diam-diam, pembaca laporanmu…', opsi: ['Tidak tahu yang sebenarnya', 'Tetap tahu'], ya: 'Itu tidak jujur.', tidak: 'Mereka hanya melihat yang kamu tulis.' }
  ], tutup: 'Tulis dulu. Kalau ada alasan kuat untuk tidak memakainya, tulis juga alasannya.' },
  { tanya: 'Kenapa kecambah di tempat gelap lebih tinggi?', alur: [
    { bot: 'Biji di dalam tanah yang gelap harus mencapai apa?', opsi: ['Cahaya', 'Akar'], ya: 'Jadi batangnya dipanjangkan dulu.', tidak: 'Tumbuhan membuat makanan dengan bantuan cahaya.' },
    { bot: 'Kecambah gelap yang tinggi itu warnanya…', opsi: ['Pucat', 'Hijau tua'], ya: 'Energinya habis untuk memanjang.', tidak: 'Zat hijau daun terbentuk kalau ada cahaya.' }
  ], tutup: 'Batangnya memanjang cepat untuk mencari cahaya. Tinggi, tetapi kurus dan pucat. Peristiwa ini disebut etiolasi.' },
  { tanya: 'Kesimpulanku beda dengan buku. Salah?', alur: [
    { bot: 'Datamu ditulis apa adanya?', opsi: ['Ya', 'Kuubah sedikit'], ya: 'Berarti kesimpulanmu jujur.', tidak: 'Kembalikan dulu ke angka aslinya.' },
    { bot: 'Sekarang cari penyebabnya. Yang paling sering…', opsi: ['Ada variabel yang tidak dibuat sama', 'Bukunya pasti salah'], ya: 'Periksa lagi percobaanmu.', tidak: 'Buku ditulis dari banyak percobaan. Periksa punyamu dulu.' }
  ], tutup: 'Tulis kesimpulan sesuai datamu, lalu jelaskan kemungkinan penyebab bedanya. Itu laporan yang baik.' }
];

export default {
  id: 'ipa7-1', pertemuan: [P1, P2, P3, P4, P5, P6, P7, P8], cekAwal, cekAkhir, kartu, tanya,
  alat: { Pilah, BacaMistar, PosisiMata, JangkaSorong, PercobaanAdil, SusunDugaan, RataTiga }
};
