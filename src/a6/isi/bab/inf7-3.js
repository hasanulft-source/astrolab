// Informatika VII, Bab 3: Literasi Informasi Digital. Isi permanen untuk siswa: materi lima pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Ceritanya sengaja berbeda dari lima kasus Biro Detektif dan dari Ujian Pangkat I. Kode gembok kasus tidak pernah ditulis di sini.
import { CekPesan, MesinCari, NilaiSumber, OlahData, Perayap, PilihLisensi } from '../../alat/digital';
import { Pilah } from '../../alat/ukur';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, ingat, isi, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const ANAK = ['Nisa', 'Haikal', 'Zahra', 'Fahri', 'Aulia', 'Rizki', 'Cut Meurah', 'Ilham'];
const soalCek = (p, kunci, t, ...x) => ({ ...pg(kunci, t, ...x), p });

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 15, tujuan: ['Membedakan data, informasi, dan pengetahuan', 'Mengolah angka menjadi informasi'],
  langkah: [
    langkah('Angka di secarik kertas',
      bicara(['box', '24, 31, 28, 35, 22. Aku menemukan kertas ini di dekat dispenser. Ini kode rahasia!', 'kaget'], ['bot', 'Mungkin hanya catatan, Box. Angkanya belum bercerita apa-apa.']),
      cek('Apa yang harus diketahui dulu supaya angka itu berguna?', ['Angka itu tentang apa dan kapan dicatat', 'Siapa yang tulisannya paling rapi', 'Berapa banyak angkanya saja'], 'Tanpa keterangan, angka hanya angka.', 'Bayangkan kamu menemukan tulisan "35". Umur? Harga? Suhu?')),
    langkah('Data',
      teks('Ternyata itu catatan banyaknya botol yang diisi ulang tiap hari, Senin sampai Jumat. Fakta yang baru dicatat dan **belum diolah** disebut **data**.'),
      teks('Data tidak selalu angka. Nama, jawaban angket, foto, dan suara rekaman juga data.')),
    langkah('Diolah menjadi informasi',
      alat('OlahData', 'Coba keempat cara mengolah. Perhatikan kalimat yang dihasilkan.', { misi: { teks: 'Coba keempat cara mengolah angka itu.', hasil: 'Satu kumpulan data bisa menghasilkan banyak informasi.' } }),
      ingat('**Informasi** adalah data yang sudah diolah sehingga punya arti.')),
    langkah('Naik satu tingkat lagi',
      tabel([['Tingkat', 'Contoh', 'Cirinya'], ['Data', '24, 31, 28, 35, 22', 'Baru dicatat'], ['Informasi', 'Paling ramai hari Kamis', 'Sudah diolah'], ['Pengetahuan', 'Galon kedua disiapkan tiap Kamis', 'Dipakai untuk memutuskan']]),
      cek('"Petugas menambah galon setiap Kamis supaya air tidak habis." Ini termasuk…', ['Pengetahuan', 'Data', 'Informasi'], 'Sudah berupa keputusan yang diambil dari informasi.', 'Apakah kalimat itu hanya angka, hasil olahan, atau sudah menjadi tindakan?')),
    langkah('Pilah enam contoh',
      alat('Pilah', 'Baca contohnya, lalu masukkan ke kotak yang tepat.', { sebut: 'Contoh', kotak: ['Data', 'Informasi', 'Pengetahuan'], isi: [
        ['36,5; 36,8; 38,9; 36,6', 0, 'Hanya deretan angka, belum ada artinya.'], ['Suhu tertinggi 38,9 °C, milik Rizki', 1, 'Sudah dibandingkan, jadi punya arti.'], ['Rizki dibawa ke UKS karena demam', 2, 'Informasinya dipakai untuk bertindak.'],
        ['Hadir, sakit, hadir, izin, hadir', 0, 'Catatan mentah dari daftar hadir.'], ['Kehadiran kelas minggu ini 92%', 1, 'Hasil menghitung dari daftar hadir.'], ['Jadwal piket ditukar saat banyak yang sakit', 2, 'Sudah menjadi keputusan.']
      ], misi: { teks: 'Masukkan keenam contoh ke kotaknya.', hasil: 'Betul semua. Tanyakan selalu: mentah, diolah, atau dipakai?' } })),
    langkah('Rata-rata dan persen',
      rumus('rata-rata = jumlah semua data / banyak data'), rumus('persen = bagian / seluruhnya × 100%'),
      contoh('Dispenser sekolah', 'Banyak botol yang diisi ulang: 24, 31, 28, 35, 22. Berapa rata-ratanya? Berapa persen yang diisi pada hari Kamis (35 botol)?', [
        ['rata-rata = jumlah semua data / banyak data', 'rata-rata = (24 + 31 + 28 + 35 + 22) / 5 = 140 / 5 = 28 botol/hari'],
        ['persen = bagian / seluruhnya × 100%', 'persen = 35 / 140 × 100% = 25%', '**Seluruhnya** itu jumlah seminggu, bukan rata-ratanya.']
      ], 'Rata-rata 28 botol/hari, dan 25% diisi pada hari Kamis'),
      cekAngka('Tamu UKS dalam empat hari: 6, 9, 4, dan 5 siswa. Berapa rata-ratanya?', 6, 'siswa/hari', '24 / 4 = 6 siswa/hari.', 'Jumlahkan keempatnya, lalu bagi 4.', 'rata-rata = jumlah semua data / banyak data\nrata-rata = (6 + 9 + 4 + 5) / 4 = 24 / 4 = 6 siswa/hari')),
    langkah('Bentuk konten digital',
      teks('Informasi disebarkan lewat **konten digital**. Ada empat bentuk utama: **teks, gambar, audio, dan video**. Satu unggahan bisa memuat beberapa bentuk sekaligus.'),
      cekLain({ type: 'pasang', pertanyaan: 'Pasangkan konten dengan bentuk utamanya.', kiri: ['Podcast', 'Infografik', 'Artikel berita'], kanan: ['Teks', 'Audio', 'Gambar'], jawaban: [1, 2, 0], ya: 'Podcast didengar, infografik dilihat, artikel dibaca.', tidak: 'Tanya: konten itu didengar, dilihat, atau dibaca?', pembahasan: 'Podcast didengar, infografik dilihat, artikel dibaca.' })),
    langkah('Ringkasan',
      catat('**Data**: fakta yang baru dicatat. **Informasi**: data yang sudah diolah. **Pengetahuan**: informasi yang dipakai untuk memutuskan.', '**rata-rata = jumlah semua data / banyak data**', '**persen = bagian / seluruhnya × 100%**', 'Bentuk konten digital: teks, gambar, audio, video.'))
  ],
  latihan: [
    pg('p1a', 1, 'Di buku tamu tertulis "Aulia, Fahri, Aulia, Ilham". Tulisan itu termasuk…', ['Data', 'Informasi', 'Pengetahuan', 'Hoaks'], 'Baru dicatat dan belum diolah. Kalau ditulis "Aulia datang paling sering", barulah menjadi informasi.'),
    pg('p1b', 1, 'Manakah yang sudah menjadi informasi?', ['Penjualan nasi gurih naik 20% dari bulan lalu', '12, 15, 9, 20', 'Merah, biru, biru, hijau', 'Rizki, Nisa, Zahra'], 'Ada perbandingan dan ada artinya. Tiga pilihan lain hanya catatan mentah.'),
    urut('p1c', 1, 'Urutkan dari yang paling mentah.', ['Mencatat tinggi 20 kecambah', 'Menghitung rata-rata tingginya', 'Memutuskan pupuk mana yang dipakai'], 'Data dicatat, diolah menjadi informasi, lalu dipakai sebagai pengetahuan.'),
    pasang('p1d', 1, 'Pasangkan dengan tingkatnya.', [['2,1 km; 1,4 km; 3,0 km', 'data'], ['Rumah Zahra paling jauh dari sekolah', 'informasi'], ['Zahra berangkat lebih pagi', 'pengetahuan']], 'Angka jarak masih mentah. Paling jauh berarti sudah dibandingkan. Berangkat lebih pagi adalah keputusan.'),
    bs('p1e', 1, 'Data selalu berbentuk angka.', false, 'Nama, warna, foto, dan rekaman suara juga data.'),
    semua('p1f', 2, 'Pilih semua yang termasuk konten audio.', ['Rekaman wawancara', 'Siaran radio lewat internet'], ['Poster digital', 'Komentar di grup'], 'Rekaman dan siaran radio didengar. Poster berupa gambar, komentar berupa teks.'),
    isi('p1g', 1, 'Lima anak membaca 12, 8, 15, 10, dan 20 halaman. Berapa rata-ratanya?', 13, 'halaman', [], 'rata-rata = jumlah semua data / banyak data\nrata-rata = (12 + 8 + 15 + 10 + 20) / 5 = 65 / 5 = 13 halaman'),
    isi('p1h', 2, 'Warna kesukaan 40 siswa: biru 18, hijau 12, merah 10. Berapa persen yang memilih biru?', 45, '%', [], 'persen = bagian / seluruhnya × 100%\npersen = 18 / 40 × 100% = 45%'),
    pg('p1i', 2, 'Haikal menulis "Rata-rata suhu kelas 29 °C". Informasi apa yang belum ada supaya orang lain tidak salah paham?', ['Kapan dan di kelas mana diukur', 'Warna termometernya', 'Nama merek kertasnya', 'Banyak kursi di kelas'], 'Informasi yang baik menyebut waktu dan tempatnya, supaya bisa diperiksa dan dibandingkan.'),
    pg('p1j', 2, 'Data keterlambatan seminggu: Senin 9, Selasa 3, Rabu 2, Kamis 3, Jumat 3. Informasi yang tepat adalah…', ['Hampir separuh keterlambatan terjadi hari Senin', 'Siswa selalu terlambat tiap hari', 'Rata-rata 9 siswa terlambat', 'Hari Rabu paling banyak terlambat'], 'jumlah = 9 + 3 + 2 + 3 + 3 = 20\npersen hari Senin = 9 / 20 × 100% = 45%'),
    pg('p1k', 3, 'Nilai rata-rata kelas A dan kelas B sama-sama 78. Kelas A: 77, 78, 79. Kelas B: 60, 78, 96. Pelajaran apa yang bisa diambil?', ['Rata-rata saja belum cukup, sebaran datanya juga perlu dilihat', 'Kedua kelas pasti sama persis', 'Rata-rata kelas B salah hitung', 'Data kelas A tidak berguna'], 'Kelas A: (77 + 78 + 79) / 3 = 78\nKelas B: (60 + 78 + 96) / 3 = 78\nRata-ratanya sama, tetapi kemampuan di kelas B jauh lebih beragam.'),
    baru('p1l', 1, r => { const m = r(14, 28), a = r(1, 6), b = r(1, 6), L = [m - a, m + b, m + a, m - b], J = m * 4; return isi('p1l', 1, `Pengunjung pameran kelas selama empat hari: ${L[0]}, ${L[1]}, ${L[2]}, dan ${L[3]} orang. Berapa rata-ratanya?`, m, 'orang/hari', [], `rata-rata = jumlah semua data / banyak data\nrata-rata = (${L.join(' + ')}) / 4 = ${J} / 4 = ${m} orang/hari`); }),
    baru('p1m', 2, r => { const n = pilih(r, [20, 25, 40, 50, 80]), p = pilih(r, [20, 40, 60, 80]), a = n * p / 100, h = pilih(r, ['membawa bekal', 'naik sepeda', 'punya kebun di rumah', 'suka membaca komik']); return isi('p1m', 2, `Dari ${n} siswa yang ditanya, ${a} siswa ${h}. Berapa persen?`, p, '%', [], `persen = bagian / seluruhnya × 100%\npersen = ${a} / ${n} × 100% = ${p}%`); }),
    baru('p1n', 3, r => { const x = r(18, 30), a = r(1, 5), b = r(2, 6), L = [x - a, x + b, x + a], z = x - b; return isi('p1n', 3, `Rata-rata pengunjung empat hari adalah ${x} orang/hari. Tiga hari pertama: ${L.join(', ')} orang. Berapa pengunjung hari keempat?`, z, 'orang', [], `jumlah semua data = rata-rata × banyak data\njumlah semua data = ${x} × 4 = ${x * 4} orang\nhari keempat = ${x * 4} − ${x * 4 - z} = ${z} orang`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 16, tujuan: ['Menjelaskan tiga tahap kerja mesin pencari', 'Memakai operator untuk menyaring hasil'],
  langkah: [
    langkah('Hasilnya kebanyakan',
      bicara(['box', 'Aku mengetik "tari". Hasilnya jutaan! Aku baca semuanya dulu, ya.', 'semangat'], ['bot', 'Itu perlu ratusan tahun, Box. Kita buat mesinnya bekerja lebih keras.']),
      cek('Menurutmu, dari mana mesin pencari menemukan halaman secepat itu?', ['Dari catatan yang sudah dibuat sebelumnya', 'Membaca seluruh internet saat kita mengetik', 'Bertanya ke pemilik situsnya'], 'Mesin pencari sudah punya katalog. Yang dicari katalognya, bukan seluruh internet.', 'Hasilnya muncul dalam sekejap. Mungkinkah semua halaman dibaca saat itu juga?')),
    langkah('Menjelajah dan mencatat',
      alat('Perayap', 'Tekan tombolnya sampai semua halaman yang bertautan dikunjungi.', { misi: { teks: 'Jelajahi semuanya, lalu cari kata kopi.', hasil: 'Ditemukan 3 halaman. Yang tidak punya tautan masuk tidak pernah tercatat.' } })),
    langkah('Tiga tahap',
      tabel([['Tahap', 'Yang dilakukan', 'Mirip dengan'], ['Crawling', 'Menjelajah halaman lewat tautan', 'Berkeliling ke semua rak'], ['Indexing', 'Mencatat kata tiap halaman', 'Menulis katalog'], ['Ranking', 'Mengurutkan yang paling cocok', 'Menaruh yang terbaik di depan']]),
      cekLain({ type: 'urut', pertanyaan: 'Urutkan kerja mesin pencari.', urutan: ['Menjelajah halaman', 'Mencatat ke indeks', 'Mengurutkan hasil'], ya: 'Crawling, indexing, lalu ranking.', tidak: 'Bisakah halaman dicatat kalau belum pernah dikunjungi?', pembahasan: 'Halaman dijelajahi dulu, dicatat, lalu diurutkan saat ada yang mencari.' })),
    langkah('Lima operator',
      teks('**Operator** adalah tanda khusus di kotak pencarian untuk menyaring hasil.'),
      tabel([['Operator', 'Gunanya'], ['"tari saman"', 'Kata-katanya harus berurutan persis'], ['-lirik', 'Membuang halaman yang memuat kata lirik'], ['site:go.id', 'Hanya dari situs berakhiran go.id'], ['filetype:pdf', 'Hanya berkas PDF'], ['saman OR seudati', 'Salah satunya boleh']]),
      awas('Tidak ada spasi sesudah tanda minus dan titik dua. Tulis **-lirik** dan **site:go.id**.')),
    langkah('Coba di mesin pencari mini',
      alat('MesinCari', 'Nyalakan operatornya satu per satu. Lihat halaman mana yang hilang.', { misi: { teks: 'Nisa butuh bacaan tentang tari saman, bukan toko kostum dan bukan lirik. Pakai tiga operator.', hasil: 'Tersisa 5 halaman, dan semuanya memang tentang tariannya.' } })),
    langkah('Berapa yang tersisa?',
      rumus('persen tersisa = hasil sesudah / hasil sebelum × 100%'),
      contoh('Mencari resep', 'Kata kunci "kuah pliek" memberi 4.000 hasil. Sesudah ditambah filetype:pdf, tersisa 120 hasil. Berapa persen yang tersisa?', [
        ['persen tersisa = hasil sesudah / hasil sebelum × 100%', 'persen tersisa = 120 / 4.000 × 100% = 3%'],
        ['persen tersaring = 100% − persen tersisa', 'persen tersaring = 100% − 3% = 97%', 'Bagian yang hilang adalah halaman yang tidak kita perlukan.']
      ], 'Tersisa 3%, jadi 97% tersaring'),
      cekAngka('Dari 500 hasil, tersisa 40 sesudah memakai tanda kutip. Berapa persen yang tersisa?', 8, '%', '40 / 500 × 100% = 8%.', 'Yang menjadi pembagi adalah hasil sebelum disaring.', 'persen tersisa = hasil sesudah / hasil sebelum × 100%\npersen tersisa = 40 / 500 × 100% = 8%')),
    langkah('Hasil teratas belum tentu benar',
      teks('Urutan hasil ditentukan oleh banyak hal: kecocokan kata, banyaknya tautan, dan kebaruan. Beberapa hasil paling atas malah **iklan** yang dibayar, biasanya bertanda "Bersponsor".'),
      cek('Hasil pertama bertanda "Bersponsor". Artinya…', ['Ada yang membayar supaya muncul di atas', 'Isinya pasti paling benar', 'Halamannya paling baru'], 'Letak di atas tidak sama dengan paling benar.', 'Mengapa sebuah perusahaan mau membayar mesin pencari?')),
    langkah('Ringkasan',
      catat('**Crawling** menjelajah, **indexing** mencatat, **ranking** mengurutkan.', '**"…"** frasa persis, **-kata** membuang, **site:** situs tertentu, **filetype:** jenis berkas.', '**persen tersisa = hasil sesudah / hasil sebelum × 100%**', 'Hasil teratas belum tentu paling benar.'))
  ],
  latihan: [
    pasang('p2a', 1, 'Pasangkan tahap dengan kegiatannya.', [['Crawling', 'mengikuti tautan ke halaman lain'], ['Indexing', 'mencatat kata ke katalog'], ['Ranking', 'menentukan urutan hasil']], 'Menjelajah, mencatat, lalu mengurutkan.'),
    pg('p2b', 1, 'Ilham ingin halaman yang memuat kata-kata kue timphan berurutan persis. Ia mengetik…', ['"kue timphan"', 'kue -timphan', 'site:kue timphan', 'kue OR timphan'], 'Tanda kutip membuat mesin mencari frasa yang persis sama.'),
    pg('p2c', 1, 'Aulia mencari gajah, tetapi yang muncul banyak tentang permainan bernama Gajah Lompat. Tambahan yang tepat adalah…', ['-permainan', '"permainan"', 'site:permainan', 'filetype:permainan'], 'Tanda minus membuang halaman yang memuat kata itu.'),
    bs('p2d', 1, 'Halaman yang belum pernah dikunjungi perayap tetap muncul di hasil pencarian.', false, 'Mesin pencari hanya mencari di indeksnya. Halaman yang belum dikunjungi belum tercatat.'),
    pg('p2e', 2, 'Kata kunci untuk mencari berkas PDF tentang cuci tangan dari situs pemerintah adalah…', ['cuci tangan site:go.id filetype:pdf', 'cuci tangan -go.id -pdf', '"cuci tangan pdf pemerintah"', 'cuci OR tangan OR pdf'], 'site: membatasi situsnya, filetype: membatasi jenis berkasnya.'),
    semua('p2f', 2, 'Pilih semua yang membuat hasil pencarian makin sedikit.', ['Menambah tanda kutip', 'Menambah filetype:pdf', 'Menambah -iklan'], ['Mengganti dengan kata yang lebih umum', 'Menambah OR dan kata lain'], 'OR dan kata yang umum justru memperbanyak hasil.'),
    isi('p2g', 1, 'Dari 200 hasil, tersisa 30 sesudah memakai operator. Berapa persen yang tersisa?', 15, '%', [], 'persen tersisa = hasil sesudah / hasil sebelum × 100%\npersen tersisa = 30 / 200 × 100% = 15%'),
    isi('p2h', 2, 'Hasil pencarian turun dari 8.000 menjadi 2.000. Berapa persen yang tersaring?', 75, '%', [], 'tersaring = 8.000 − 2.000 = 6.000\npersen tersaring = 6.000 / 8.000 × 100% = 75%'),
    pg('p2i', 2, 'Zahra mengetik "site: go.id banjir" dan hasilnya aneh. Penyebabnya…', ['Ada spasi sesudah titik dua', 'Kurang tanda kutip', 'Kata banjir terlalu pendek', 'site tidak boleh huruf kecil'], 'Operator ditulis menempel: site:go.id.'),
    pg('p2j', 2, 'Kata kunci mana yang paling cocok untuk tugas "penyebab banjir di Aceh Timur"?', ['penyebab banjir "Aceh Timur"', 'banjir', 'kenapa ya kok sering banjir terus', 'Aceh'], 'Kata intinya ada, dan nama daerahnya dikunci dengan tanda kutip.'),
    pg('p2k', 3, 'Pencarian A: rendang (900 hasil). Pencarian B: rendang -daging (150 hasil). Berapa halaman yang memuat kata rendang sekaligus daging?', ['750 halaman', '150 halaman', '1.050 halaman', '900 halaman'], 'Yang dibuang adalah halaman yang memuat keduanya.\n900 − 150 = 750 halaman'),
    baru('p2l', 1, r => { const a = pilih(r, [400, 500, 800, 1000, 2000]), p = pilih(r, [2, 4, 5, 10, 15, 20]), b = a * p / 100; return isi('p2l', 1, `Hasil pencarian berkurang dari ${angka(a)} menjadi ${angka(b)}. Berapa persen yang tersisa?`, p, '%', [], `persen tersisa = hasil sesudah / hasil sebelum × 100%\npersen tersisa = ${angka(b)} / ${angka(a)} × 100% = ${p}%`); }),
    baru('p2m', 2, r => { const o = pilih(r, [['-resep', 'membuang halaman yang memuat kata resep', ['mencari halaman resep saja', 'mencari frasa resep yang persis', 'mencari berkas bernama resep']], ['site:sch.id', 'hanya menampilkan situs berakhiran sch.id', ['membuang situs sekolah', 'mencari kata site dan sch', 'mencari berkas PDF sekolah']], ['filetype:pptx', 'hanya menampilkan berkas presentasi', ['membuang berkas presentasi', 'mencari situs bernama pptx', 'mencari frasa pptx yang persis']]]); return pg('p2m', 2, `${pilih(r, ANAK)} menambahkan ${o[0]} di kotak pencarian. Gunanya…`, [o[1][0].toUpperCase() + o[1].slice(1), ...o[2].map(x => x[0].toUpperCase() + x.slice(1))], `Operator ${o[0]} ${o[1]}.`); }),
    baru('p2n', 3, r => { const a = pilih(r, [2000, 4000, 5000]), p = pilih(r, [10, 20, 40]), q = pilih(r, [5, 10, 25]), b = a * p / 100, c = b * q / 100; return isi('p2n', 3, `Ada ${angka(a)} hasil. Tanda kutip menyisakan ${p}%. Dari sisanya, filetype:pdf menyisakan ${q}%. Berapa hasil akhirnya?`, c, 'hasil', [], `sesudah tanda kutip = ${p}% × ${angka(a)} = ${angka(b)} hasil\nsesudah filetype = ${q}% × ${angka(b)} = ${angka(c)} hasil`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 16, tujuan: ['Memeriksa sumber dengan lima pertanyaan CRAAP', 'Membandingkan sumber dari skornya'],
  langkah: [
    langkah('Dua jawaban berbeda',
      bicara(['box', 'Laut asin karena ikan paus menangis. Aku baca di internet, jadi pasti benar.', 'sedih'], ['bot', 'Siapa yang menulisnya, Box? Dan tahu dari mana?']),
      cek('Siapa yang boleh menerbitkan tulisan di internet?', ['Siapa saja, benar atau tidak', 'Hanya ahli', 'Hanya wartawan'], 'Karena itu kita sendiri yang harus memeriksanya.', 'Pernah melihat tulisan di media sosial yang ternyata salah?')),
    langkah('Lima pertanyaan CRAAP',
      tabel([['Huruf', 'Pertanyaannya'], ['C, kebaruan', 'Kapan ditulis atau diperbarui?'], ['R, kesesuaian', 'Menjawab pertanyaanku?'], ['A, penulis', 'Siapa yang menulis? Ahlikah?'], ['A, bukti', 'Ada data dan rujukannya?'], ['P, tujuan', 'Memberi tahu, atau menjual?']]),
      teks('Singkatannya dari bahasa Inggris: **C**urrency, **R**elevance, **A**uthority, **A**ccuracy, **P**urpose.')),
    langkah('Beri skor tiga sumber',
      alat('NilaiSumber', 'Pertanyaan kita: mengapa air laut asin? Baca sumbernya, lalu beri skor.', { misi: { teks: 'Nilai ketiga sumbernya sampai selesai.', hasil: 'Blog 2, museum 9, video 6. Museum yang paling layak dipakai.' } })),
    langkah('Dari skor ke persen',
      rumus('persen skor = skor / skor tertinggi × 100%'),
      contoh('Dua situs', 'Lima pertanyaan, tiap pertanyaan paling tinggi 2. Situs K mendapat 1, 2, 2, 1, 2. Berapa persen skornya?', [
        ['skor tertinggi = banyak pertanyaan × skor paling tinggi', 'skor tertinggi = 5 × 2 = 10'],
        ['persen skor = skor / skor tertinggi × 100%', 'persen skor = 8 / 10 × 100% = 80%', 'Skornya 1 + 2 + 2 + 1 + 2 = 8.']
      ], 'Skor situs K 80%'),
      cekAngka('Situs L mendapat 0, 2, 1, 1, dan 1. Berapa persen skornya?', 50, '%', '5 / 10 × 100% = 50%.', 'Jumlahkan skornya dulu, lalu bagi 10.', 'skor = 0 + 2 + 1 + 1 + 1 = 5\npersen skor = 5 / 10 × 100% = 50%')),
    langkah('Skor tinggi, tetapi tidak cocok',
      teks('Sumber yang bagus tetap bisa **tidak cocok** dengan pertanyaanmu. Situs resmi tentang harga garam bisa dipercaya, tetapi tidak menjawab mengapa laut asin.'),
      ingat('Periksa **kesesuaian** lebih dulu. Kalau skornya 0 di sana, cari sumber lain walaupun skor lainnya tinggi.')),
    langkah('Buka tab baru',
      teks('Pemeriksa fakta yang ahli tidak berlama-lama di satu situs. Mereka membuka tab baru dan bertanya: kata sumber lain, situs ini siapa? Cara ini disebut **membaca lateral**, artinya membaca ke samping.'),
      cek('Sebuah situs menulis "Kami lembaga paling tepercaya". Langkah terbaik…', ['Cari nama lembaga itu di sumber lain', 'Percaya, karena mereka sendiri yang menulis', 'Lihat apakah warnanya bagus'], 'Yang paling tahu jujur atau tidaknya bukan situs itu sendiri.', 'Kalau seseorang berkata "aku orang jujur", apakah itu cukup jadi bukti?')),
    langkah('Akhiran alamat memberi petunjuk',
      banding(['Lebih mudah ditelusuri', 'petrol', '**go.id** milik pemerintah', '**ac.id** milik perguruan tinggi', '**sch.id** milik sekolah'], ['Siapa saja bisa punya', 'amber', '**com** dan **id** untuk umum', 'Blog gratis', 'Akun media sosial']),
      awas('Akhiran hanya petunjuk awal. Situs berakhiran com pun bisa bagus, dan tetap harus diperiksa dengan lima pertanyaan tadi.')),
    langkah('Ringkasan',
      catat('**CRAAP**: kebaruan, kesesuaian, penulis, bukti, tujuan.', '**persen skor = skor / skor tertinggi × 100%**', 'Sumber bagus belum tentu cocok dengan pertanyaanmu.', '**Membaca lateral**: periksa sebuah situs lewat sumber lain.'))
  ],
  latihan: [
    pasang('p3a', 1, 'Pasangkan huruf dengan yang diperiksa.', [['Currency', 'kapan ditulis'], ['Authority', 'siapa penulisnya'], ['Purpose', 'untuk apa ditulis']], 'Currency tentang waktu, authority tentang penulis, purpose tentang tujuan.'),
    pg('p3b', 1, 'Artikel tentang aturan sepak bola ditulis tahun 2009. Yang paling perlu dicurigai adalah…', ['Kebaruannya', 'Kesesuaiannya', 'Panjang tulisannya', 'Ukuran hurufnya'], 'Aturan permainan bisa berubah. Cari versi yang lebih baru.'),
    pg('p3c', 1, 'Situs "Rambut Lebat 3 Hari" ditulis penjual sampo. Pertanyaan CRAAP yang paling bermasalah adalah…', ['Tujuan, karena ingin menjual', 'Kebaruan, karena terlalu baru', 'Kesesuaian, karena membahas rambut', 'Tidak ada yang bermasalah'], 'Penulisnya untung kalau kita percaya, jadi isinya perlu diperiksa lebih ketat.'),
    bs('p3d', 1, 'Kalau sebuah situs tampilannya bagus, isinya pasti benar.', false, 'Tampilan bisa dibuat siapa saja. Yang diperiksa penulis, bukti, dan tujuannya.'),
    isi('p3e', 1, 'Sebuah sumber mendapat skor 2, 1, 2, 2, dan 0. Berapa persen dari skor tertinggi 10?', 70, '%', [], 'skor = 2 + 1 + 2 + 2 + 0 = 7\npersen skor = 7 / 10 × 100% = 70%'),
    urut('p3f', 2, 'Urutkan dari skor CRAAP yang paling tinggi.', ['Skor 2, 2, 2, 1, 2', 'Skor 1, 2, 1, 2, 1', 'Skor 2, 1, 0, 1, 1', 'Skor 0, 2, 0, 0, 1'], 'Jumlahnya 9, 7, 5, dan 3.'),
    semua('p3g', 2, 'Pilih semua tanda sumber yang bisa ditelusuri.', ['Nama penulis dan lembaganya ditulis', 'Ada daftar rujukan', 'Ada tanggal terbit'], ['Hurufnya besar dan tebal', 'Banyak yang menyukainya'], 'Banyak yang suka bukan berarti benar. Nama, rujukan, dan tanggal bisa diperiksa.'),
    pg('p3h', 2, 'Tugas Fahri: "Berapa penduduk Banda Aceh sekarang?" Ia menemukan situs resmi yang bagus tentang sejarah kota. Sebaiknya…', ['Mencari sumber lain yang membahas jumlah penduduk', 'Memakainya karena situsnya resmi', 'Menebak dari tahun berdirinya', 'Memakai komentar warganet'], 'Sumbernya bisa dipercaya, tetapi tidak menjawab pertanyaan. Kesesuaiannya 0.'),
    pg('p3i', 2, 'Membaca lateral berarti…', ['Memeriksa sebuah situs lewat sumber lain', 'Membaca dari kanan ke kiri', 'Membaca judulnya saja', 'Membaca artikel yang sama dua kali'], 'Buka tab baru, lalu cari tahu siapa pembuatnya dan apa kata sumber lain.'),
    isi('p3j', 2, 'Zahra memakai 6 pertanyaan, tiap pertanyaan paling tinggi 3 poin. Sebuah situs mendapat 9 poin. Berapa persen?', 50, '%', [], 'skor tertinggi = 6 × 3 = 18\npersen skor = 9 / 18 × 100% = 50%'),
    pg('p3k', 3, 'Sumber M skornya 80%, sumber N 60%. Tetapi M tidak menyebut tahun, padahal tugasnya tentang harga beras bulan ini. Keputusan yang paling masuk akal…', ['Mencari tanggal M dulu atau mencari sumber lain yang baru', 'Memakai M karena skornya lebih tinggi', 'Memakai N tanpa memeriksa', 'Menggabungkan angkanya lalu dibagi dua'], 'Untuk harga bulan ini, kebaruan menentukan. Skor total tidak boleh menutupi satu kelemahan yang penting.'),
    baru('p3l', 1, r => { const S = Array.from({ length: 5 }, () => r(0, 2)), t = S.reduce((a, b) => a + b, 0) || 1, L = t === 1 && !S.some(x => x) ? [1, 0, 0, 0, 0] : S, j = L.reduce((a, b) => a + b, 0); return isi('p3l', 1, `Skor sebuah situs: ${L.join(', ')}. Berapa persen dari skor tertinggi 10?`, j * 10, '%', [], `skor = ${L.join(' + ')} = ${j}\npersen skor = ${j} / 10 × 100% = ${j * 10}%`); }),
    baru('p3m', 2, r => { const x = pilih(r, [['ditulis dokter gigi, ada rujukan, terbit tahun lalu', 'Layak dipakai, penulis dan buktinya jelas'], ['tanpa nama, tanpa tanggal, banyak iklan obat', 'Belum layak, penulis dan tujuannya bermasalah'], ['ditulis wartawan bernama, mengutip dua ahli, terbit bulan ini', 'Layak dipakai, penulis dan buktinya jelas'], ['akun anonim, hanya tangkapan layar', 'Belum layak, penulis dan tujuannya bermasalah']]), O = ['Layak dipakai, penulis dan buktinya jelas', 'Belum layak, penulis dan tujuannya bermasalah']; return pg('p3m', 2, `Sumber tentang sakit gigi: ${x[0]}. Penilaian yang tepat…`, [x[1], ...O.filter(o => o !== x[1]), 'Layak dipakai karena mudah ditemukan'], 'Periksa siapa penulisnya, apa buktinya, dan untuk apa ditulis.'); }),
    baru('p3n', 3, r => { const n = pilih(r, [4, 5, 10]), m = pilih(r, [2, 4, 5]), T = n * m, L = [20, 25, 40, 50, 60, 75, 80, 90].filter(p => Number.isInteger(T * p / 100)), p = L.length ? pilih(r, L) : 100, s = T * p / 100; return isi('p3n', 3, `Uji sumber memakai ${n} pertanyaan dengan skor paling tinggi ${m}. Sebuah situs mendapat ${p}%. Berapa skornya?`, s, 'poin', [], `skor tertinggi = ${n} × ${m} = ${T} poin\nskor = ${p}% × ${T} = ${s} poin`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 15, tujuan: ['Membedakan fakta, opini, dan hoaks', 'Memeriksa pesan sebelum menyebarkannya'],
  langkah: [
    langkah('Kantin tutup sebulan?',
      bicara(['box', 'Kantin ditutup sebulan! Aku sudah kirim ke dua belas grup!', 'kaget'], ['bot', 'Box, kantinnya buka. Aku baru saja lewat.', 'biasa']),
      cek('Apa kesalahan Box?', ['Menyebarkan sebelum memeriksa', 'Terlalu sering ke kantin', 'Hanya mengirim ke dua belas grup'], 'Sekali tersebar, kabar salah sulit ditarik lagi.', 'Kapan seharusnya Box memeriksa: sebelum atau sesudah menekan kirim?')),
    langkah('Tiga jenis pernyataan',
      banding(['Fakta', 'petrol', 'Bisa dibuktikan', 'Sama bagi semua orang', '"Kantin buka pukul 07.30."'], ['Opini', 'amber', 'Pendapat atau perasaan', 'Boleh berbeda', '"Bakso kantin paling enak."'], ['Hoaks', 'karang', 'Kabar bohong', 'Dibuat seolah-olah benar', '"Kantin ditutup sebulan!"']),
      ingat('Opini **bukan** hoaks. Orang boleh berpendapat. Yang berbahaya adalah kabar bohong yang menyamar sebagai fakta.')),
    langkah('Pilah pesannya',
      alat('Pilah', 'Isi grup kelas hari ini. Buktinya: kantin buka, dan lomba memang hari Sabtu.', { sebut: 'Pesan', kotak: ['Fakta', 'Opini', 'Hoaks'], isi: [
        ['Lomba kebersihan kelas hari Sabtu', 0, 'Cocok dengan pengumuman sekolah, jadi bisa dibuktikan.'], ['Lomba tahun ini pasti paling seru', 1, 'Seru atau tidaknya bergantung pada perasaan orang.'], ['Kantin ditutup sebulan', 2, 'Bertentangan dengan pengumuman sekolah.'],
        ['Pesan itu dikirim pukul 20.15', 0, 'Waktunya terlihat di layar.'], ['Pesan seperti itu menyebalkan', 1, 'Itu perasaan penulisnya.'], ['Yang tidak menyebarkan akan sial', 2, 'Ancaman supaya orang ikut menyebarkan. Tidak ada buktinya.']
      ], misi: { teks: 'Masukkan keenam pesan ke kotaknya.', hasil: 'Betul semua. Tanyakan: bisa dibuktikan atau tidak?' } })),
    langkah('Periksa dulu',
      alat('CekPesan', 'Pesan ini baru masuk. Periksa empat hal, lalu putuskan.', { misi: { teks: 'Periksa keempatnya, lalu pilih balasan terbaik.', hasil: 'Empat bukti sudah cukup untuk meluruskan dengan sopan.' } }),
      catat('**Tahan** dulu, jangan langsung menyebar.', '**Cek sumber resmi**.', '**Bandingkan** dengan sumber lain.', '**Periksa tanggal dan foto**.', 'Masih ragu? **Tanya guru atau orang tua.**')),
    langkah('Ciri yang patut dicurigai',
      teks('Hoaks sering memakai **huruf besar dan banyak tanda seru**, menyuruh **segera menyebarkan**, tidak menyebut **tanggal dan sumber**, serta membuat pembacanya **takut atau marah**.'),
      cekLain({ type: 'komplex', pertanyaan: 'Pilih semua tanda bahaya di pesan ini: "AWAS!!! Kata dokter, minum es bisa bikin buta. Kirim ke 20 orang!"', opsi: ['Huruf besar dan banyak tanda seru', 'Nama dokternya tidak disebut', 'Pesannya terlalu pendek', 'Menyuruh menyebarkan'], jawaban: [0, 1, 3], ya: 'Tiga tanda dalam satu pesan pendek.', tidak: 'Panjang pendeknya pesan bukan ukuran. Lihat sumber dan ajakannya.', pembahasan: 'Huruf besar, sumber yang tidak jelas, dan ajakan menyebarkan.' })),
    langkah('Media pers',
      teks('Media pers punya **redaksi**: orang-orang yang memeriksa berita sebelum terbit, dan nama penanggung jawabnya ditulis. Kalau salah, medianya wajib **meralat**. Akun penyebar kabar biasanya tidak punya semua itu.'),
      cek('Cara cepat mengetahui sebuah situs berita punya redaksi…', ['Membuka halaman "Redaksi" atau "Tentang Kami"', 'Menghitung pengikutnya', 'Melihat banyaknya iklan'], 'Di sana tertulis nama penanggung jawab dan alamatnya.', 'Di bagian mana sebuah situs biasanya memperkenalkan dirinya?')),
    langkah('Seberapa cepat menyebar?',
      contoh('Satu menjadi banyak', 'Satu orang mengirim kabar ke 4 orang. Tiap penerima mengirim lagi ke 4 orang yang berbeda. Berapa penerima baru pada putaran ketiga?', [
        ['penerima baru = penerima sebelumnya × 4', 'putaran 1: 1 × 4 = 4 orang'], ['', 'putaran 2: 4 × 4 = 16 orang'], ['', 'putaran 3: 16 × 4 = 64 orang', 'Kalau satu orang berhenti, semua cabang di belakangnya ikut berhenti.']
      ], '64 penerima baru, hanya dalam tiga putaran'),
      cekAngka('Kalau tiap orang mengirim ke 5 orang yang berbeda, berapa penerima baru pada putaran kedua?', 25, 'orang', '5 × 5 = 25 orang.', 'Putaran pertama 5 orang. Masing-masing mengirim lagi ke 5 orang.', 'putaran 1: 1 × 5 = 5 orang\nputaran 2: 5 × 5 = 25 orang')),
    langkah('Ringkasan',
      catat('**Fakta** bisa dibuktikan, **opini** pendapat, **hoaks** kabar bohong.', 'Tahan, cek sumber resmi, bandingkan, periksa tanggal dan foto, tanyakan.', '**Media pers** punya redaksi dan penanggung jawab.', 'Kalau terbukti salah, luruskan dengan sopan dan sertakan buktinya.'))
  ],
  latihan: [
    pasang('p4a', 1, 'Pasangkan dengan jenisnya. Pengumuman sekolah: ujian hari Rabu.', [['Ujian hari Rabu', 'fakta'], ['Ujian itu menegangkan', 'opini'], ['Ujian dibatalkan, sebarkan!', 'hoaks']], 'Hari ujian cocok dengan pengumuman. Menegangkan adalah perasaan. Dibatalkan bertentangan dengan pengumuman.'),
    pg('p4b', 1, 'Manakah yang berupa opini?', ['Seragam batik kita paling bagus', 'Seragam batik dipakai hari Kamis', 'Seragam batik berwarna hijau', 'Seragam batik dibagikan bulan Juli'], 'Paling bagus itu pendapat. Hari, warna, dan bulannya bisa dibuktikan.'),
    pg('p4c', 1, 'Kamu menerima pesan "Sekolah kebakaran!" dari nomor tak dikenal. Yang pertama dilakukan…', ['Menahan diri, lalu mengecek ke wali kelas', 'Meneruskan supaya semua tahu', 'Membalas dengan marah', 'Mengunggahnya ke status'], 'Tahan dulu, lalu cek ke orang yang pasti tahu.'),
    bs('p4d', 1, 'Pendapat yang tidak kita setujui berarti hoaks.', false, 'Pendapat boleh berbeda. Hoaks adalah kabar bohong yang dibuat seolah-olah fakta.'),
    semua('p4e', 2, 'Pilih semua yang bisa dibuktikan benar atau salahnya.', ['Tinggi menara itu 30 m', 'Hujan turun kemarin sore'], ['Hujan itu romantis', 'Menara itu kurang indah'], 'Tinggi bisa diukur dan hujan bisa dicek. Romantis dan indah adalah perasaan.'),
    urut('p4f', 1, 'Urutkan langkah memeriksa kabar.', ['Menahan diri untuk tidak menyebar', 'Mencari pengumuman resmi', 'Membandingkan dengan sumber lain', 'Meluruskan di grup dengan bukti'], 'Tahan dulu, kumpulkan bukti, baru berbicara.'),
    pg('p4g', 2, 'Foto banjir yang viral hari ini ternyata foto tahun 2015. Pesannya tetap menyesatkan karena…', ['Foto asli dipasang pada kejadian yang salah', 'Semua foto lama itu palsu', 'Banjir tidak boleh difoto', 'Fotonya tidak berwarna'], 'Fotonya asli, tetapi waktunya diganti. Karena itu tanggalnya perlu diperiksa.'),
    pg('p4h', 2, 'Yang membedakan media pers dari akun penyebar kabar adalah…', ['Ada redaksi dan penanggung jawabnya', 'Pengikutnya lebih banyak', 'Tidak pernah salah', 'Selalu memakai video'], 'Media pers juga bisa salah, tetapi ada yang bertanggung jawab dan wajib meralat.'),
    isi('p4i', 1, 'Dari 25 pesan yang diteruskan di grup, 7 terbukti hoaks. Berapa persen?', 28, '%', [], 'persen = bagian / seluruhnya × 100%\npersen = 7 / 25 × 100% = 28%'),
    isi('p4j', 2, 'Tiap orang meneruskan kabar ke 3 orang yang berbeda. Berapa penerima baru pada putaran keempat?', 81, 'orang', [], 'putaran 1: 1 × 3 = 3 orang\nputaran 2: 3 × 3 = 9 orang\nputaran 3: 9 × 3 = 27 orang\nputaran 4: 27 × 3 = 81 orang'),
    pg('p4k', 3, 'Balasan mana yang paling baik untuk meluruskan hoaks dari paman di grup keluarga?', ['"Paman, aku cek di situs dinas kesehatan, ternyata kabarnya tidak benar. Ini tautannya, ya."', '"Paman gampang sekali ditipu!"', '"HOAKS!!! JANGAN PERCAYA!!!"', '"Terserah Paman saja."'], 'Sopan, menyebut sumber resmi, dan memberi bukti yang bisa dibuka.'),
    baru('p4l', 1, r => { const n = pilih(r, [20, 25, 50]), p = pilih(r, [12, 16, 20, 24, 32, 40].filter(x => Number.isInteger(n * x / 100))), a = n * p / 100; return isi('p4l', 1, `${pilih(r, ANAK)} memeriksa ${n} kabar. Ternyata ${a} di antaranya hoaks. Berapa persen?`, p, '%', [], `persen = bagian / seluruhnya × 100%\npersen = ${a} / ${n} × 100% = ${p}%`); }),
    baru('p4m', 2, r => { const f = pilih(r, [['Jembatan itu selesai dibangun tahun 2019', 'Fakta', 'Tahun selesainya bisa dicek.'], ['Jembatan itu kelihatan menyeramkan', 'Opini', 'Menyeramkan adalah perasaan.'], ['Perpustakaan punya 1.200 buku', 'Fakta', 'Banyak bukunya bisa dihitung.'], ['Membaca buku lebih asyik daripada menonton', 'Opini', 'Tidak semua orang merasa begitu.'], ['Pertandingan dimulai pukul 16.00', 'Fakta', 'Jamnya bisa dicek di jadwal.'], ['Tim kita bermain kurang semangat', 'Opini', 'Semangat dinilai berbeda oleh tiap orang.']]); return pg('p4m', 2, `"${f[0]}." Pernyataan ini termasuk…`, [f[1], f[1] === 'Fakta' ? 'Opini' : 'Fakta', 'Hoaks'], f[2]); }),
    baru('p4n', 3, r => { const k = r(2, 5), n = k > 3 ? 3 : 4, H = Array.from({ length: n }, (_, i) => k ** (i + 1)), T = H.reduce((a, b) => a + b, 0); return isi('p4n', 3, `Tiap orang meneruskan kabar ke ${k} orang yang berbeda. Berapa jumlah semua penerima sesudah ${n} putaran?`, T, 'orang', [], `${H.map((h, i) => `putaran ${i + 1}: ${i ? H[i - 1] : 1} × ${k} = ${h} orang`).join('\n')}\njumlah = ${H.join(' + ')} = ${T} orang`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 16, tujuan: ['Memilih gambar sesuai lisensinya dan menulis sumbernya', 'Memberi nama berkas dengan rapi'],
  langkah: [
    langkah('Ada di internet, jadi gratis?',
      bicara(['box', 'Aku ambil foto ini dari internet untuk kaus jualan. Kan sudah ada di internet, berarti milik semua orang.', 'senang'], ['bot', 'Ada orang yang memotretnya, Box. Fotonya tetap milik dia.']),
      cek('Sebuah gambar tidak diberi keterangan apa pun. Artinya…', ['Tetap dilindungi hak cipta', 'Bebas dipakai siapa saja'], 'Hak cipta muncul sendiri begitu sebuah karya dibuat, walaupun tidak ditulis.', 'Kalau gambarmu dipakai orang tanpa izin, apakah kamu diam saja hanya karena lupa memberi nama?')),
    langkah('Lisensi Creative Commons',
      teks('Sebagian pembuat karya sengaja memberi izin lebih dulu. Izin itu ditulis dengan kode yang disebut lisensi **Creative Commons**, disingkat **CC**.'),
      tabel([['Kode', 'Artinya'], ['BY', 'Sebut nama pembuatnya'], ['NC', 'Tidak untuk mencari untung'], ['ND', 'Tidak boleh diubah'], ['SA', 'Hasil ubahannya memakai lisensi yang sama'], ['CC0', 'Bebas dipakai']])),
    langkah('Boleh atau tidak?',
      alat('PilihLisensi', 'Ubah dua saklarnya. Kotak merah berarti tidak boleh.', { misi: { teks: 'Box mau menjual kaus, dan gambarnya dipotong. Nyalakan keduanya, lalu tekan satu lisensi.', hasil: 'Hanya CC0, CC BY, dan CC BY-SA yang boleh.' } }),
      cek('Poster lomba kelas, gambarnya diberi tulisan. Lisensi yang **tidak** boleh dipakai…', ['CC BY-ND', 'CC BY', 'CC BY-NC'], 'Diberi tulisan berarti diubah, sedangkan ND melarangnya.', 'Lomba kelas tidak mencari untung. Tetapi gambarnya diapakan?')),
    langkah('Menulis sumber',
      rumus('"Judul" oleh Pembuat, Tahun, Lisensi, Situs'),
      contoh('Foto untuk mading', 'Foto "Pagi di Ulee Lheue" karya Mira, dibuat tahun 2025, lisensinya CC BY 4.0, diambil dari situs fotokita.id. Tulis sumbernya.', [
        ['', '"Pagi di Ulee Lheue" oleh Mira'], ['', '2025, CC BY 4.0'], ['', 'diambil dari fotokita.id']
      ], '"Pagi di Ulee Lheue" oleh Mira, 2025, CC BY 4.0, diambil dari fotokita.id'),
      awas('"Sumber: internet" atau "Sumber: Google" bukan sumber. Google hanya menunjukkan jalannya, bukan pembuat karyanya.')),
    langkah('Nama berkas yang rapi',
      teks('Berkas bernama **tugas fix banget (2).docx** sulit dicari bulan depan. Pakai pola yang sama untuk semua berkas.'),
      rumus('TAHUN-BULAN-TANGGAL_Kegiatan_Isi_Versi'),
      tabel([['Bagian', 'Contoh'], ['Tanggal', '2027-02-02'], ['Kegiatan', 'Mading'], ['Isi', 'FotoPantai'], ['Versi', 'v1']]),
      cek('Mengapa tahunnya ditulis paling depan?', ['Supaya berkasnya berurutan menurut waktu', 'Supaya namanya lebih panjang', 'Karena komputer hanya mengenal tahun'], 'Komputer mengurutkan nama dari huruf paling kiri. Tahun, bulan, lalu tanggal membuat urutannya tepat.', 'Kalau diurutkan menurut nama, huruf mana yang dibaca lebih dulu?')),
    langkah('Folder yang bercabang',
      teks('Kumpulkan berkas satu kegiatan ke dalam satu folder. Kalau isinya banyak, buat cabang di dalamnya: **Mading**, lalu di dalamnya **Foto**, **Tulisan**, dan **Hasil akhir**.'),
      cekAngka('Dari 20 gambar di folder mading, 7 tidak jelas lisensinya. Berapa persen yang aman dipakai?', 65, '%', '13 / 20 × 100% = 65%.', 'Hitung dulu berapa gambar yang lisensinya jelas.', 'gambar yang aman = 20 − 7 = 13\npersen = 13 / 20 × 100% = 65%')),
    langkah('Ringkasan',
      catat('Karya di internet tetap **milik pembuatnya**.', '**BY** sebut nama, **NC** tidak dijual, **ND** tidak diubah, **SA** lisensi sama, **CC0** bebas.', 'Sumber gambar: **"Judul" oleh Pembuat, Tahun, Lisensi, Situs**.', 'Nama berkas: **TAHUN-BULAN-TANGGAL_Kegiatan_Isi_Versi**.'))
  ],
  latihan: [
    pasang('p5a', 1, 'Pasangkan kode dengan artinya.', [['BY', 'sebut pembuatnya'], ['NC', 'tidak untuk mencari untung'], ['ND', 'tidak boleh diubah'], ['SA', 'pakai lisensi yang sama']], 'Attribution, NonCommercial, NoDerivatives, dan ShareAlike.'),
    pg('p5b', 1, 'Ikon berlisensi CC0 dipakai untuk undangan. Yang wajib dilakukan…', ['Tidak ada syarat', 'Membayar pembuatnya', 'Meminta izin tertulis', 'Membagikan undangannya'], 'CC0 berarti pembuatnya melepas haknya. Menyebut namanya tetap baik, tetapi tidak wajib.'),
    pg('p5c', 1, 'Nama berkas mana yang paling rapi?', ['2027-02-09_Pramuka_DaftarRegu_v1.xlsx', 'daftar regu yang benar.xlsx', 'Book1.xlsx', 'pramuka (3) final.xlsx'], 'Ada tanggal, kegiatan, isi, dan versinya. Tidak ada spasi dan tanda kurung.'),
    bs('p5d', 1, 'Menulis "sumber: Google" sudah cukup untuk sebuah gambar.', false, 'Google hanya mesin pencari. Tulis judul, pembuat, tahun, lisensi, dan situs asalnya.'),
    pg('p5e', 2, 'Koperasi siswa mencetak stiker untuk dijual, gambarnya dipakai apa adanya. Lisensi yang **boleh**…', ['CC BY-ND', 'CC BY-NC', 'CC BY-NC-SA', 'Tanpa keterangan'], 'Dijual berarti NC tidak boleh. Gambarnya tidak diubah, jadi ND masih boleh.'),
    semua('p5f', 2, 'Pilih semua yang termasuk mengubah gambar.', ['Memotong pinggirnya', 'Mengganti warnanya', 'Menambah tulisan di atasnya'], ['Menampilkannya apa adanya', 'Menulis nama pembuatnya di bawah'], 'Potong, ganti warna, dan tambah tulisan menghasilkan karya ubahan, jadi dilarang oleh ND.'),
    urut('p5g', 2, 'Berkas ini diurutkan menurut nama. Mana yang tampil lebih dulu?', ['2026-11-30_Drama_Naskah_v1', '2027-01-08_Drama_Naskah_v1', '2027-01-08_Drama_Naskah_v2', '2027-02-01_Drama_Poster_v1'], 'Tahun dibaca lebih dulu, lalu bulan, tanggal, dan versinya.'),
    pg('p5h', 2, 'Aulia mengubah gambar CC BY-SA untuk mading. Kewajibannya…', ['Menyebut pembuatnya dan memakai lisensi yang sama', 'Cukup menyebut situsnya', 'Tidak boleh memajangnya', 'Membayar setiap tahun'], 'BY berarti menyebut pembuat. SA berarti hasil ubahannya dibagikan dengan lisensi yang sama.'),
    isi('p5i', 1, 'Dari 40 gambar, 26 boleh diubah. Berapa persen?', 65, '%', [], 'persen = bagian / seluruhnya × 100%\npersen = 26 / 40 × 100% = 65%'),
    pg('p5j', 2, 'Sumber mana yang paling lengkap?', ['"Rencong Tua" oleh Hasan, 2024, CC BY 4.0, diambil dari pustakafoto.id', 'Foto oleh Hasan', 'pustakafoto.id', '"Rencong Tua", gambar bagus'], 'Ada judul, pembuat, tahun, lisensi, dan situsnya.'),
    pg('p5k', 3, 'Rizki memotret temannya, lalu temannya memakai foto itu sebagai sampul buku yang dijual, tanpa bertanya. Siapa yang seharusnya memberi izin?', ['Rizki, karena dia yang membuat fotonya', 'Tidak perlu izin karena mereka berteman', 'Toko bukunya', 'Orang yang mencetaknya'], 'Hak cipta foto ada pada pembuatnya, yaitu orang yang memotret. Orang yang wajahnya difoto juga sebaiknya diminta izinnya sebelum foto disebarkan.'),
    baru('p5l', 1, r => { const L = [['CC BY-NC', 'untuk brosur jualan', 'Tidak boleh, karena mencari untung'], ['CC BY-ND', 'dan diganti warnanya', 'Tidak boleh, karena diubah'], ['CC BY', 'untuk tugas dan diperkecil', 'Boleh, asal menyebut pembuatnya'], ['CC BY-NC', 'untuk tugas sekolah', 'Boleh, asal menyebut pembuatnya']], x = pilih(r, L), O = [...new Set(L.map(y => y[2]))]; return pg('p5l', 1, `Gambar berlisensi ${x[0]} dipakai ${x[1]}. Penilaiannya…`, [x[2], ...O.filter(o => o !== x[2])], 'NC melarang mencari untung, ND melarang mengubah, dan BY selalu meminta nama pembuatnya disebut.'); }),
    baru('p5m', 2, r => { const n = pilih(r, [20, 25, 40, 50]), p = pilih(r, [20, 40, 60, 80]), a = n * p / 100; return isi('p5m', 2, `Ada ${n} gambar. Sebanyak ${n - a} berlisensi NC, sisanya boleh dijual. Berapa persen yang boleh dijual?`, p, '%', [], `yang boleh dijual = ${n} − ${n - a} = ${a}\npersen = ${a} / ${n} × 100% = ${p}%`); }),
    baru('p5n', 3, r => { const b = r(1, 9), t = r(10, 28), k = pilih(r, ['Pramuka', 'Drama', 'Mading', 'Futsal']), i = pilih(r, ['Jadwal', 'Poster', 'Anggota']), v = r(1, 4), B = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September'][b - 1], J = `2027-0${b}-${t}_${k}_${i}_v${v}`; return pg('p5n', 3, `Berkas ${i.toLowerCase()} untuk kegiatan ${k}, dibuat ${t} ${B} 2027, versi ke-${v}. Nama berkas yang sesuai pola adalah…`, [J, `${t}-0${b}-2027_${k}_${i}_v${v}`, `${k}_${i}_2027-0${b}-${t}_v${v}`, `2027-0${b}-${t}_${i}_${k}_v${v}`], `Polanya TAHUN-BULAN-TANGGAL_Kegiatan_Isi_Versi, jadi ${J}.`); })
  ]
};

// ═══ Cek awal dan cek akhir: setara, tetapi angkanya berbeda ═══
const cekAwal = [
  soalCek(1, 'a1', 1, 'Tulisan "38, 41, 36, 40" tanpa keterangan termasuk…', ['Data', 'Informasi', 'Pengetahuan', 'Opini'], 'Baru dicatat dan belum diolah, jadi masih data.'),
  soalCek(1, 'a2', 2, 'Dari 30 siswa, 12 berjalan kaki ke sekolah. Persentasenya…', ['40%', '12%', '30%', '60%'], 'persen = 12 / 30 × 100% = 40%'),
  soalCek(2, 'a3', 1, 'Tahap mesin pencari yang mencatat kata tiap halaman disebut…', ['Indexing', 'Crawling', 'Ranking', 'Uploading'], 'Crawling menjelajah, indexing mencatat, ranking mengurutkan.'),
  soalCek(2, 'a4', 2, 'Untuk membuang halaman yang memuat kata harga, tambahkan…', ['-harga', '"harga"', 'site:harga', 'OR harga'], 'Tanda minus yang menempel pada katanya membuang halaman itu.'),
  soalCek(3, 'a5', 1, 'Huruf P pada CRAAP memeriksa…', ['Tujuan ditulisnya', 'Panjang tulisannya', 'Penulisnya', 'Penerbit kertasnya'], 'P berarti Purpose, tujuan.'),
  soalCek(3, 'a6', 2, 'Skor sebuah situs 2, 2, 1, 0, 1 dari skor tertinggi 10. Persentasenya…', ['60%', '6%', '50%', '75%'], 'skor = 2 + 2 + 1 + 0 + 1 = 6\npersen skor = 6 / 10 × 100% = 60%'),
  soalCek(4, 'a7', 1, '"Pantai itu tempat paling damai di dunia." Kalimat ini termasuk…', ['Opini', 'Fakta', 'Hoaks', 'Data'], 'Paling damai adalah perasaan penulisnya.'),
  soalCek(4, 'a8', 2, 'Kamu menerima kabar mengejutkan tanpa tanggal dan sumber. Langkah terbaik…', ['Menahan diri lalu mencari sumber resminya', 'Meneruskannya sambil bertanya', 'Menghapus semua grup', 'Memercayainya kalau dari teman'], 'Meneruskan sambil bertanya pun tetap menyebarkannya.'),
  soalCek(5, 'a9', 1, 'Lisensi yang melarang gambar diubah memuat kode…', ['ND', 'NC', 'BY', 'SA'], 'ND berarti NoDerivatives, tidak boleh diubah.'),
  soalCek(5, 'a10', 2, 'Gambar mana yang boleh dipotong lalu dicetak pada tas untuk dijual?', ['CC BY-SA', 'CC BY-NC', 'CC BY-ND', 'Tanpa keterangan lisensi'], 'Dijual berarti NC tidak boleh. Dipotong berarti ND tidak boleh.')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Manakah yang sudah menjadi informasi?', ['Rata-rata siswa tidur 7 jam', '7, 6, 8, 7', 'Biru, merah, biru', 'Nisa, Ilham, Zahra'], 'Rata-rata adalah hasil olahan. Yang lain masih mentah.'),
  soalCek(1, 'b2', 2, 'Dari 40 siswa, 14 memelihara kucing. Persentasenya…', ['35%', '14%', '40%', '65%'], 'persen = 14 / 40 × 100% = 35%'),
  soalCek(2, 'b3', 1, 'Tahap mesin pencari yang menjelajah halaman lewat tautan disebut…', ['Crawling', 'Indexing', 'Ranking', 'Printing'], 'Crawling menjelajah, indexing mencatat, ranking mengurutkan.'),
  soalCek(2, 'b4', 2, 'Supaya hasilnya hanya berkas PDF, tambahkan…', ['filetype:pdf', '-pdf', '"pdf"', 'site:pdf'], 'filetype: membatasi jenis berkasnya.'),
  soalCek(3, 'b5', 1, 'Huruf C pada CRAAP memeriksa…', ['Kebaruannya', 'Kecantikan tampilannya', 'Penulisnya', 'Banyak komentarnya'], 'C berarti Currency, kebaruan.'),
  soalCek(3, 'b6', 2, 'Skor sebuah situs 1, 2, 2, 2, 1 dari skor tertinggi 10. Persentasenya…', ['80%', '8%', '70%', '90%'], 'skor = 1 + 2 + 2 + 2 + 1 = 8\npersen skor = 8 / 10 × 100% = 80%'),
  soalCek(4, 'b7', 1, '"Gedung itu dibangun tahun 2018." Kalimat ini termasuk…', ['Fakta', 'Opini', 'Hoaks', 'Iklan'], 'Tahun pembangunannya bisa dibuktikan.'),
  soalCek(4, 'b8', 2, 'Sebuah kabar sudah terbukti salah. Tindakan terbaik di grup…', ['Meluruskan dengan sopan sambil menyertakan bukti', 'Diam supaya tidak ribut', 'Meneruskannya sebagai lelucon', 'Memarahi pengirimnya'], 'Teman lain perlu tahu yang benar, dan bukti membuat mereka percaya.'),
  soalCek(5, 'b9', 1, 'Lisensi yang melarang karya dipakai untuk mencari untung memuat kode…', ['NC', 'ND', 'BY', 'SA'], 'NC berarti NonCommercial.'),
  soalCek(5, 'b10', 2, 'Gambar mana yang boleh diberi tulisan untuk poster lomba (tidak dijual)?', ['CC BY-NC', 'CC BY-ND', 'Tanpa keterangan lisensi', 'Tidak ada yang boleh'], 'Tidak dijual, jadi NC boleh. Diberi tulisan berarti diubah, jadi ND tidak boleh.')
];

const kartu = [
  ['Data', 'Fakta yang baru dicatat dan belum diolah. Contoh: 24, 31, 28.'],
  ['Informasi', 'Data yang sudah diolah sehingga punya arti. Contoh: paling ramai hari Kamis.'],
  ['Pengetahuan', 'Informasi yang dipakai untuk memutuskan sesuatu.'],
  ['Empat bentuk konten digital', 'Teks, gambar, audio, dan video.'],
  ['Persen', 'bagian / seluruhnya × 100%. Contoh: 35 / 140 × 100% = 25%.'],
  ['Crawling', 'Perayap menjelajah halaman dengan mengikuti tautan.'],
  ['Indexing', 'Kata tiap halaman dicatat ke katalog, supaya cepat dicari.'],
  ['Ranking', 'Hasil diurutkan dari yang paling cocok.'],
  ['Tanda kutip di pencarian', '"tari saman" mencari kata yang berurutan persis.'],
  ['Tanda minus di pencarian', '-lirik membuang halaman yang memuat kata lirik. Tanpa spasi.'],
  ['site: dan filetype:', 'site:go.id untuk situs tertentu, filetype:pdf untuk jenis berkas tertentu.'],
  ['CRAAP', 'Kebaruan, kesesuaian, penulis, bukti, dan tujuan.'],
  ['Membaca lateral', 'Memeriksa sebuah situs lewat sumber lain, di tab yang baru.'],
  ['Fakta dan opini', 'Fakta bisa dibuktikan. Opini adalah pendapat, boleh berbeda.'],
  ['Hoaks', 'Kabar bohong yang dibuat seolah-olah benar.'],
  ['Langkah cek kabar', 'Tahan, cek sumber resmi, bandingkan, periksa tanggal dan foto, tanyakan.'],
  ['Media pers', 'Punya redaksi dan penanggung jawab, serta wajib meralat kalau salah.'],
  ['CC BY', 'Boleh dipakai asal menyebut nama pembuatnya.'],
  ['NC, ND, SA', 'NC tidak dijual, ND tidak diubah, SA memakai lisensi yang sama.'],
  ['Menulis sumber gambar', '"Judul" oleh Pembuat, Tahun, Lisensi, Situs.'],
  ['Nama berkas rapi', 'TAHUN-BULAN-TANGGAL_Kegiatan_Isi_Versi.']
];

const tanya = [
  { tanya: 'Bagaimana membedakan data dan informasi?', alur: [
    { bot: 'Aku tulis "5, 9, 7". Kamu bisa menceritakan sesuatu dari situ?', opsi: ['Belum bisa', 'Bisa'], ya: 'Karena masih mentah.', tidak: 'Coba tebak, itu tentang apa? Kita tidak tahu.' },
    { bot: 'Sekarang: "Rata-rata Nisa membaca 7 halaman tiap hari". Kali ini?', opsi: ['Sudah ada artinya', 'Sama saja'], ya: 'Karena sudah diolah dan diberi keterangan.', tidak: 'Sekarang kita tahu siapa, apa, dan berapa.' }
  ], tutup: 'Tanya: sudah diolah atau belum? Kalau belum, itu data. Kalau sudah punya arti, itu informasi.' },
  { tanya: 'Kenapa halaman baruku tidak muncul di mesin pencari?', alur: [
    { bot: 'Mesin pencari mencari di mana?', opsi: ['Di indeksnya', 'Di seluruh internet'], ya: 'Betul, di catatannya sendiri.', tidak: 'Kalau semuanya dibaca saat itu juga, hasilnya tidak akan secepat itu.' },
    { bot: 'Halamanmu bisa masuk indeks kalau sudah…', opsi: ['Dikunjungi perayap', 'Diberi warna bagus'], ya: 'Dan perayap datang lewat tautan.', tidak: 'Perayap tidak melihat warnanya.' }
  ], tutup: 'Halaman baru perlu waktu sampai dikunjungi. Tautan dari halaman lain mempercepatnya.' },
  { tanya: 'Apa bedanya tanda kutip dan tanpa tanda kutip?', alur: [
    { bot: 'Kamu mengetik kopi susu tanpa tanda kutip. Halaman "Susu Sapi dan Kebun Kopi" bisa muncul?', opsi: ['Bisa', 'Tidak'], ya: 'Karena kedua katanya ada, walaupun terpisah.', tidak: 'Tanpa kutip, letak katanya bebas.' },
    { bot: 'Kalau ditulis "kopi susu"?', opsi: ['Halaman itu hilang', 'Tetap muncul'], ya: 'Karena katanya tidak berurutan persis.', tidak: 'Tanda kutip menuntut urutan yang sama.' }
  ], tutup: 'Tanpa kutip: katanya ada. Dengan kutip: katanya ada dan berurutan persis.' },
  { tanya: 'Wikipedia boleh dipakai untuk tugas?', alur: [
    { bot: 'Siapa yang boleh menyunting Wikipedia?', opsi: ['Banyak orang', 'Hanya profesor'], ya: 'Karena itu isinya bisa berubah.', tidak: 'Hampir semua orang boleh ikut menyunting.' },
    { bot: 'Di bagian bawah artikelnya ada daftar…', opsi: ['Rujukan', 'Harga'], ya: 'Itu yang paling berguna.', tidak: 'Coba gulir ke paling bawah. Ada sumber-sumbernya.' }
  ], tutup: 'Bagus untuk mulai mengenal topiknya. Sesudah itu buka rujukannya, dan pakai sumber aslinya.' },
  { tanya: 'Sumber mana yang dipakai kalau isinya berbeda?', alur: [
    { bot: 'Yang satu tanpa nama, yang satu ditulis ahli dengan data. Mana yang didahulukan?', opsi: ['Yang ditulis ahli', 'Yang lebih seru'], ya: 'Penulis dan buktinya jelas.', tidak: 'Seru tidak sama dengan benar.' },
    { bot: 'Supaya lebih yakin, kita buka…', opsi: ['Sumber ketiga', 'Komentarnya'], ya: 'Kalau dua sumber tepercaya sependapat, kita makin yakin.', tidak: 'Komentar jarang disertai bukti.' }
  ], tutup: 'Nilai dengan CRAAP, lalu bandingkan dengan sumber ketiga.' },
  { tanya: 'Opini itu salah, ya?', alur: [
    { bot: '"Mi Aceh lebih enak daripada bakso." Bisa dibuktikan?', opsi: ['Tidak, tergantung selera', 'Bisa'], ya: 'Betul, dan itu tidak apa-apa.', tidak: 'Dengan alat apa kita mengukur enak?' },
    { bot: 'Jadi opini itu…', opsi: ['Boleh, asal tidak disebut fakta', 'Harus dihapus'], ya: 'Tepat.', tidak: 'Orang boleh punya pendapat.' }
  ], tutup: 'Opini bukan kesalahan. Yang keliru adalah menyebarkan opini seolah-olah fakta.' },
  { tanya: 'Kabarnya dari keluarga sendiri. Masih perlu dicek?', alur: [
    { bot: 'Keluargamu yang membuat kabarnya, atau meneruskan?', opsi: ['Meneruskan', 'Membuat sendiri'], ya: 'Jadi sumber aslinya orang lain.', tidak: 'Kalau ada tanda diteruskan, berarti dari orang lain.' },
    { bot: 'Orang baik bisa ikut tertipu?', opsi: ['Bisa', 'Tidak mungkin'], ya: 'Niatnya baik, kabarnya belum tentu.', tidak: 'Banyak hoaks menyebar lewat orang yang berniat baik.' }
  ], tutup: 'Yang dicek kabarnya, bukan orangnya. Sampaikan hasilnya dengan sopan.' },
  { tanya: 'Fotonya asli, kok bisa hoaks?', alur: [
    { bot: 'Foto banjir tahun 2015 dipasang dengan tulisan "banjir pagi ini". Fotonya asli?', opsi: ['Asli', 'Palsu'], ya: 'Fotonya memang pernah terjadi.', tidak: 'Fotonya sungguhan, hanya tahunnya berbeda.' },
    { bot: 'Yang bohong bagian mana?', opsi: ['Keterangan waktunya', 'Warna airnya'], ya: 'Itu yang menipu pembaca.', tidak: 'Baca lagi tulisannya.' }
  ], tutup: 'Foto lama dengan keterangan baru tetap menyesatkan. Coba pencarian gambar untuk melihat kapan fotonya muncul pertama kali.' },
  { tanya: 'Kalau untuk tugas sekolah, boleh ambil gambar apa saja?', alur: [
    { bot: 'Tugas sekolah termasuk mencari untung?', opsi: ['Tidak', 'Ya'], ya: 'Jadi gambar NC boleh dipakai.', tidak: 'Tugas tidak dijual.' },
    { bot: 'Nama pembuatnya tetap ditulis?', opsi: ['Ya', 'Tidak perlu'], ya: 'Itu cara menghargai karyanya.', tidak: 'Bayangkan karyamu dipakai orang lain tanpa namamu.' }
  ], tutup: 'Pilih gambar yang lisensinya jelas, lalu tulis sumbernya, termasuk untuk tugas.' },
  { tanya: 'Apa bedanya NC dan ND?', alur: [
    { bot: 'C pada NC dari kata commercial, berdagang. Jadi NC melarang…', opsi: ['Mencari untung', 'Mengubah gambar'], ya: 'Betul.', tidak: 'Kata kuncinya berdagang.' },
    { bot: 'D pada ND dari kata derivative, turunan atau ubahan. Jadi ND melarang…', opsi: ['Mengubah gambar', 'Menjual'], ya: 'Termasuk memotong dan menambah tulisan.', tidak: 'Turunan berarti karya baru dari karya lama.' }
  ], tutup: 'NC tentang uang, ND tentang perubahan.' }
];

export default {
  id: 'inf7-3', pertemuan: [P1, P2, P3, P4, P5], cekAwal, cekAkhir, kartu, tanya,
  alat: { OlahData, Pilah, Perayap, MesinCari, NilaiSumber, CekPesan, PilihLisensi }
};
