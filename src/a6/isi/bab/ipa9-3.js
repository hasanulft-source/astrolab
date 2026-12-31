// IPA IX, Bab 3: Sistem Reproduksi Manusia. Isi permanen untuk siswa: materi lima pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Ditulis seperti buku pelajaran: nama organ, tugasnya, dan cara menjaga kesehatan. Gambarnya bagan dan grafik.
import { JalurOrgan, JaninTumbuh, KalenderSiklus, LajuTinggi } from '../../alat/kembang';
import { Pilah } from '../../alat/ukur';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, ingat, isi, langkah, pasang, pg, pilih, semua, tabel, teks, urut } from './susun';

const bukan = (r, buat, tolak) => { let x; do x = buat(r); while (tolak(x)); return x; };

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 10, tujuan: ['Menjelaskan perubahan saat pubertas', 'Menyebutkan organ reproduksi laki-laki dan tugasnya'],
  langkah: [
    langkah('Kenapa tinggi kita berbeda?',
      bicara(['box', 'Tahun lalu aku lebih tinggi dari Zahra. Sekarang dia yang menunduk melihatku!', 'sedih'], ['bot', 'Tunggu saja. Waktu tumbuh cepat tiap orang tidak sama.']),
      teks('**Pubertas** adalah masa tubuh anak berubah menjadi tubuh dewasa. Pemicunya hormon dari otak, lalu testosteron pada laki-laki dan estrogen pada perempuan.')),
    langkah('Kapan tumbuh paling cepat?',
      alat('LajuTinggi', 'Geser umurnya. Cari puncak kedua garis.', { misi: { teks: 'Temukan umur saat tiap garis paling tinggi.', hasil: 'Rata-rata perempuan sekitar 12 tahun, laki-laki sekitar 14 tahun.' } }),
      cek('Teman laki-lakimu umur 13 tahun masih pendek. Kemungkinan besar…', ['Puncak pertumbuhannya belum tiba', 'Ia tidak akan tumbuh lagi', 'Ia pasti sakit'], 'Itu rata-rata. Tiap orang bisa lebih awal atau lebih lambat.', 'Lihat puncak garis biru.'),
      cekAngka('Tinggi Dafa 148 cm pada umur 13 tahun dan 157 cm pada umur 14 tahun. Berapa cm pertambahannya dalam setahun?', 9, 'cm', 'Itu masa tumbuh paling cepatnya.', 'Cari selisihnya.', 'pertambahan = 157 − 148 = 9 cm')),
    langkah('Perubahan yang wajar',
      banding(['Laki-laki', 'petrol', 'Suara membesar', 'Tumbuh jakun dan kumis', 'Bahu melebar', 'Mulai mimpi basah'], ['Perempuan', 'amber', 'Payudara tumbuh', 'Pinggul melebar', 'Mulai menstruasi']),
      cekLain({ ...semua('', 1, 'Pilih semua yang bisa dialami laki-laki dan perempuan.', ['Jerawat', 'Tumbuh rambut di ketiak', 'Perasaan mudah berubah'], ['Tumbuh jakun yang menonjol'], 'Jakun yang menonjol umumnya pada laki-laki.'), ya: 'Semuanya wajar. Tidak perlu saling mengejek.', tidak: 'Satu di antaranya khas laki-laki.' })),
    langkah('Organ reproduksi laki-laki',
      alat('JalurOrgan', 'Ikuti jalurnya dari 1 sampai 5.', { jalur: 'sperma', misi: { teks: 'Buka kelima bagiannya.', hasil: 'Dibuat di testis, dimatangkan di epididimis, lalu keluar lewat uretra.' } }),
      cek('Testis berada di luar rongga perut karena sel sperma perlu suhu…', ['Sedikit lebih rendah dari suhu tubuh', 'Lebih tinggi dari suhu tubuh', '0 °C'], 'Kira-kira 2 °C lebih rendah. Kantong pembungkusnya disebut skrotum.', 'Apa bedanya di dalam dan di luar perut?')),
    langkah('Ringkasan',
      catat('**Pubertas** dipicu hormon. Waktunya berbeda pada tiap orang.', '**Testis** membuat sel sperma dan testosteron.', 'Jalurnya: testis, epididimis, vas deferens, uretra.', 'Perubahan tubuh itu wajar. Kalau bingung, tanyakan kepada orang dewasa yang kamu percaya.'))
  ],
  latihan: [
    pasang('p1a', 1, 'Pasangkan bagian dengan tugasnya.', [['Testis', 'Membuat sel sperma'], ['Epididimis', 'Mematangkan sel sperma'], ['Vas deferens', 'Menyalurkan sel sperma']], 'Urutannya sama dengan jalur sel sperma.'),
    pg('p1b', 1, 'Hormon utama yang mengatur pubertas laki-laki adalah…', ['Testosteron', 'Insulin', 'Tiroksin', 'Adrenalin'], 'Dibuat di testis.'),
    urut('p1c', 1, 'Urutkan jalur sel sperma.', ['Testis', 'Epididimis', 'Vas deferens', 'Uretra'], 'Cairan dari vesikula seminalis dan prostat ditambahkan sebelum sampai ke uretra.'),
    isi('p1d', 1, 'Tinggi Zahra 150 cm. Setahun sebelumnya 143,5 cm. Berapa cm pertambahannya?', 6.5, 'cm', ['kg', 'tahun'], 'pertambahan = 150 − 143,5 = 6,5 cm'),
    bs('p1e', 1, 'Semua remaja mengalami pubertas pada umur yang sama.', false, 'Umumnya antara 8 sampai 14 tahun, dan tiap orang berbeda.'),
    pg('p1f', 2, 'Data tinggi Irfan. Pertumbuhan paling cepat terjadi pada umur…', ['13–14 tahun', '12–13 tahun', '14–15 tahun', 'Sama cepat'], 'Pertambahannya 5 cm, 9 cm, lalu 6 cm.', { tabel: [['Umur', 'Tinggi (cm)'], ['12', '142'], ['13', '147'], ['14', '156'], ['15', '162']], tabelPolos: true }),
    isi('p1g', 2, 'Suhu tubuh 37 °C. Suhu testis 2,5 °C lebih rendah. Berapa °C?', 34.5, '°C', ['cm', '%'], 'T = 37 − 2,5 = 34,5 °C'),
    semua('p1h', 1, 'Pilih semua kebiasaan yang membantu tubuh tumbuh.', ['Tidur cukup', 'Makan protein dan sayur', 'Berolahraga'], ['Begadang tiap malam'], 'Hormon pertumbuhan banyak keluar saat tidur nyenyak.'),
    pg('p1i', 1, 'Mimpi basah pada remaja laki-laki adalah tanda…', ['Tubuhnya mulai membuat sel sperma', 'Penyakit ginjal', 'Kurang minum', 'Kelelahan mata'], 'Hal yang wajar saat pubertas.'),
    pg('p1j', 2, 'Seorang teman diejek karena suaranya pecah. Tanggapan yang paling baik…', ['Bilang bahwa itu wajar dan minta berhenti mengejek', 'Ikut menirukan suaranya', 'Merekamnya', 'Menjauhinya'], 'Pita suaranya sedang memanjang. Semua orang melewati perubahannya sendiri.'),
    isi('p1k', 3, 'Tinggi 140 cm pada umur 12 tahun menjadi 161 cm pada umur 15 tahun. Berapa cm rata-rata pertambahannya tiap tahun?', 7, 'cm', ['tahun', 'kg'], 'rata-rata = (161 − 140) / 3 = 7 cm'),
    baru('p1l', 1, r => { const { a, d } = bukan(r, r => ({ a: r(130, 160), d: r(4, 20) / 2 }), ({ a, d }) => a === 148 && d === 9); return isi('p1l', 1, `Tinggi seorang remaja ${a} cm. Setahun kemudian ${angka(a + d)} cm. Berapa cm pertambahannya?`, d, 'cm', ['kg', 'tahun'], `pertambahan = ${angka(a + d)} − ${a} = ${angka(d)} cm`); }),
    baru('p1m', 2, r => { const { a, n, d } = bukan(r, r => ({ a: r(130, 145), n: r(2, 4), d: r(4, 8) }), ({ a, n, d }) => a === 140 && n === 3 && d === 7), u = 11 + (a % 2); return isi('p1m', 2, `Tinggi ${a} cm pada umur ${u} tahun menjadi ${a + n * d} cm pada umur ${u + n} tahun. Berapa cm rata-rata pertambahannya tiap tahun?`, d, 'cm', ['tahun', 'kg'], `rata-rata = (${a + n * d} − ${a}) / ${n} = ${d} cm`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 10, tujuan: ['Menyebutkan organ reproduksi perempuan dan tugasnya', 'Membandingkan sel sperma dan sel telur'],
  langkah: [
    langkah('Sel terbesar dan terkecil',
      bicara(['bot', 'Sel telur manusia hampir bisa dilihat tanpa mikroskop. Sel sperma termasuk yang paling kecil.', 'biasa'], ['box', 'Kenapa ukurannya jauh berbeda?', 'senang']),
      teks('Sel telur membawa bekal makanan untuk hari-hari pertama. Sel sperma harus ringan supaya bisa bergerak jauh.')),
    langkah('Organ reproduksi perempuan',
      alat('JalurOrgan', 'Ikuti dari 1 sampai 5.', { jalur: 'telur', misi: { teks: 'Buka kelima bagiannya.', hasil: 'Sel telur lepas dari ovarium, ditangkap tuba falopi, lalu menuju rahim.' } }),
      cek('Tempat janin tumbuh adalah…', ['Rahim', 'Ovarium', 'Tuba falopi'], 'Dinding rahim menebal untuk menyiapkannya.', 'Bagian mana yang berdinding tebal?')),
    langkah('Membandingkan dua sel',
      tabel([['', 'Sel sperma', 'Sel telur'], ['Dibuat di', 'testis', 'ovarium'], ['Ukuran', '0,05 mm', '0,1 mm'], ['Bisa bergerak', 'ya, dengan ekor', 'tidak'], ['Jumlah', 'jutaan tiap hari', 'biasanya satu tiap bulan'], ['Kromosom', '23', '23']]),
      cek('Kromosom sel kelamin hanya 23, supaya saat bertemu jumlahnya…', ['Kembali 46', 'Menjadi 23', 'Menjadi 92'], 'Setengah dari ibu, setengah dari ayah.', 'Jumlahkan keduanya.')),
    langkah('Berapa sel telur?',
      teks('Perempuan lahir dengan persediaan sel telur. Sejak pubertas, biasanya satu sel telur lepas tiap siklus.'),
      cekAngka('Kalau satu sel telur lepas tiap bulan dari umur 13 sampai 50 tahun, berapa sel telur seluruhnya?', 444, 'sel', 'Jauh lebih sedikit daripada persediaannya.', 'Cari dulu berapa tahun, lalu kalikan 12.', 'lama = 50 − 13 = 37 tahun\nbanyak = 37 × 12 = 444 sel')),
    langkah('Menjaga kebersihan',
      cekLain({ ...semua('', 1, 'Pilih semua kebiasaan yang baik.', ['Mengganti pakaian dalam tiap hari', 'Membasuh dari depan ke belakang', 'Memakai pakaian dalam yang menyerap keringat'], ['Memakai handuk bersama teman']), ya: 'Berlaku untuk laki-laki dan perempuan.', tidak: 'Kuman bisa berpindah lewat handuk.' }),
      ingat('Gatal, nyeri, atau keputihan yang berbau dan berwarna perlu diperiksakan ke puskesmas. Tidak perlu malu.')),
    langkah('Ringkasan',
      catat('**Ovarium** membuat sel telur, estrogen, dan progesteron.', 'Pembuahan terjadi di **tuba falopi**, janin tumbuh di **rahim**.', 'Sel sperma dan sel telur masing-masing membawa 23 kromosom.', 'Kebersihan organ reproduksi dijaga setiap hari.'))
  ],
  latihan: [
    pasang('p2a', 1, 'Pasangkan organ dengan tugasnya.', [['Ovarium', 'Membuat sel telur'], ['Tuba falopi', 'Tempat pembuahan'], ['Rahim', 'Tempat janin tumbuh']], 'Letaknya berurutan.'),
    pg('p2b', 1, 'Hormon yang dibuat ovarium adalah…', ['Estrogen dan progesteron', 'Insulin dan glukagon', 'Testosteron saja', 'Adrenalin'], 'Keduanya mengatur siklus menstruasi.'),
    isi('p2c', 1, 'Garis tengah sel telur 0,1 mm dan panjang sel sperma 0,05 mm. Berapa kali lebih besar sel telur?', 2, 'kali', ['mm', 'sel'], 'perbandingan = 0,1 / 0,05 = 2 kali'),
    urut('p2d', 1, 'Urutkan jalan sel telur yang tidak dibuahi.', ['Ovarium', 'Tuba falopi', 'Rahim', 'Vagina'], 'Ia keluar bersama lapisan dinding rahim saat menstruasi.'),
    bs('p2e', 1, 'Sel telur bergerak dengan ekor seperti sel sperma.', false, 'Sel telur didorong rambut halus di tuba falopi.'),
    isi('p2f', 2, 'Perempuan mulai menstruasi umur 12 tahun dan berhenti umur 48 tahun. Kalau tiap tahun ada 13 siklus, berapa siklus seluruhnya?', 468, 'siklus', ['tahun', 'hari'], 'lama = 48 − 12 = 36 tahun\nbanyak = 36 × 13 = 468 siklus'),
    pg('p2g', 2, 'Sel telur jauh lebih besar daripada sel sperma karena…', ['Membawa cadangan makanan', 'Harus berenang jauh', 'Kromosomnya lebih banyak', 'Ada lebih banyak jumlahnya'], 'Kromosom keduanya sama, 23.'),
    pg('p2h', 1, 'Sel kelamin manusia memiliki kromosom sebanyak…', ['23', '46', '92', '2'], 'Setengah dari sel tubuh.'),
    semua('p2i', 1, 'Pilih semua organ reproduksi perempuan.', ['Ovarium', 'Rahim', 'Tuba falopi'], ['Epididimis'], 'Epididimis bagian dari organ laki-laki.'),
    pg('p2j', 2, 'Data persediaan sel telur. Kesimpulan yang tepat…', ['Persediaannya berkurang terus sejak lahir', 'Persediaannya bertambah saat pubertas', 'Jumlahnya tetap', 'Habis saat umur 10 tahun'], 'Sel telur baru umumnya tidak dibuat lagi sesudah lahir.', { tabel: [['Umur', 'Perkiraan sel telur'], ['Lahir', '1.000.000'], ['Pubertas', '300.000'], ['37 tahun', '25.000']], tabelPolos: true }),
    pg('p2k', 3, 'Kedua tuba falopi seseorang tersumbat. Akibat yang paling mungkin…', ['Sel sperma dan sel telur tidak bisa bertemu', 'Ovarium berhenti membuat hormon', 'Rahimnya hilang', 'Menstruasinya langsung berhenti'], 'Ovarium dan rahimnya masih bekerja, jadi menstruasi tetap terjadi.'),
    baru('p2l', 1, r => { const { a, b } = bukan(r, r => ({ a: r(10, 15), b: r(45, 55) }), ({ a, b }) => (a === 13 && b === 50)); return isi('p2l', 1, `Kalau satu sel telur lepas tiap bulan dari umur ${a} sampai ${b} tahun, berapa sel telur seluruhnya?`, (b - a) * 12, 'sel', ['tahun', 'hari'], `lama = ${b} − ${a} = ${b - a} tahun\nbanyak = ${b - a} × 12 = ${(b - a) * 12} sel`); }),
    baru('p2m', 2, r => { const { a, b, n } = bukan(r, r => ({ a: r(11, 15), b: r(45, 53), n: r(11, 14) }), ({ a, b, n }) => a === 12 && b === 48 && n === 13); return isi('p2m', 2, `Seorang perempuan mulai menstruasi umur ${a} tahun dan berhenti umur ${b} tahun. Kalau tiap tahun ada ${n} siklus, berapa siklus seluruhnya?`, (b - a) * n, 'siklus', ['tahun', 'hari'], `lama = ${b} − ${a} = ${b - a} tahun\nbanyak = ${b - a} × ${n} = ${(b - a) * n} siklus`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 11, tujuan: ['Menjelaskan tahap siklus menstruasi', 'Menghitung dan membaca data siklus'],
  langkah: [
    langkah('Kalender di dinding kamar',
      bicara(['bot', 'Kakak menandai kalendernya tiap bulan. Ternyata ada polanya.', 'biasa'], ['box', 'Seperti jadwal piket?', 'senang']),
      teks('**Siklus menstruasi** dihitung dari hari pertama menstruasi sampai sehari sebelum menstruasi berikutnya. Umumnya 21 sampai 35 hari.')),
    langkah('Empat bagian',
      tabel([['Bagian', 'Yang terjadi'], ['Menstruasi', 'lapisan dinding rahim luruh'], ['Sel telur matang', 'estrogen naik, dinding rahim menebal lagi'], ['Ovulasi', 'sel telur lepas dari ovarium'], ['Dinding tebal', 'progesteron menjaga dinding rahim tetap tebal']]),
      cek('Kalau sel telur tidak dibuahi, dinding rahim yang tebal akan…', ['Luruh menjadi menstruasi', 'Terus menebal', 'Berubah menjadi sel telur'], 'Karena tidak ada janin yang perlu ditampung.', 'Bagian pertama siklus berikutnya apa?')),
    langkah('Mencari hari ovulasi',
      teks('Ovulasi terjadi kira-kira **14 hari sebelum** menstruasi berikutnya. Jadi perkiraan harinya: panjang siklus dikurangi 14.'),
      alat('KalenderSiklus', 'Ubah panjang siklusnya dan lihat hari ovulasinya.', { misi: { P: 32, teks: 'Buat siklus 32 hari.', hasil: 'Ovulasinya sekitar hari ke-18. Tidak selalu hari ke-14.' } }),
      cekAngka('Siklus Hana 30 hari. Ovulasinya kira-kira hari ke berapa?', 16, 'hari', 'Hanya perkiraan, karena siklus bisa berubah-ubah.', 'Kurangi 14.', 'hari ovulasi = 30 − 14 = 16'),
      awas('Perkiraan ini sering meleset, terutama pada remaja. Jangan dijadikan patokan untuk hal lain.')),
    langkah('Merata-ratakan siklus',
      contoh('Catatan Cindy', 'Empat siklus Cindy: 27, 31, 29, dan 33 hari. Berapa rata-ratanya?', [['rata-rata = jumlah / banyak data', 'rata-rata = (27 + 31 + 29 + 33) / 4 = 30 hari']], '30 hari'),
      cek('Siklus tidak teratur pada dua tahun pertama…', ['Umumnya wajar', 'Pasti penyakit', 'Berarti hamil'], 'Hormonnya masih menyesuaikan. Periksakan kalau berhenti lebih dari 3 bulan atau sangat nyeri.', 'Tubuhnya baru mulai belajar.')),
    langkah('Zat besi yang hilang',
      teks('Darah yang keluar membawa zat besi. Karena itu remaja putri lebih mudah **anemia**: lemas, pucat, sulit berkonsentrasi.'),
      cekAngka('Program sekolah memberi 1 tablet tambah darah tiap minggu. Berapa tablet dalam setahun (52 minggu)?', 52, 'tablet', 'Jangan diminum bersama teh, karena penyerapan zat besinya berkurang.', 'Satu tablet untuk tiap minggu.', 'banyak = 1 × 52 = 52 tablet'),
      ingat('Kalau temanmu tembus di kelas, bantu diam-diam. Pinjamkan jaket dan antar ke UKS.')),
    langkah('Ringkasan',
      catat('Siklus dihitung dari hari pertama menstruasi, umumnya 21–35 hari.', 'Perkiraan ovulasi: **panjang siklus − 14**.', 'Dinding rahim luruh kalau sel telur tidak dibuahi.', 'Remaja putri perlu cukup zat besi.'))
  ],
  latihan: [
    urut('p3a', 1, 'Urutkan siklus dari hari pertama.', ['Menstruasi', 'Sel telur baru matang', 'Ovulasi', 'Dinding rahim tetap tebal'], 'Lalu kembali ke menstruasi.'),
    isi('p3b', 1, 'Siklus Jihan 26 hari. Perkiraan ovulasinya hari ke berapa?', 12, 'hari', ['minggu', 'kali'], 'hari ovulasi = 26 − 14 = 12'),
    isi('p3c', 1, 'Tiga siklus: 28, 32, dan 27 hari. Berapa rata-ratanya?', 29, 'hari', ['minggu', 'kali'], 'rata-rata = (28 + 32 + 27) / 3 = 29 hari'),
    pg('p3d', 1, 'Ovulasi adalah…', ['Lepasnya sel telur dari ovarium', 'Luruhnya dinding rahim', 'Bertemunya sperma dan sel telur', 'Tumbuhnya janin'], 'Biasanya satu sel telur tiap siklus.'),
    pg('p3e', 2, 'Menstruasi terakhir dimulai 5 Maret. Siklusnya 28 hari. Menstruasi berikutnya diperkirakan tanggal…', ['2 April', '5 April', '28 Maret', '19 Maret'], '5 + 28 = 33. Maret hanya 31 hari, jadi 33 − 31 = 2 April.'),
    bs('p3f', 1, 'Olahraga ringan tidak boleh dilakukan saat menstruasi.', false, 'Justru bisa mengurangi nyeri, kalau badannya merasa kuat.'),
    pg('p3g', 2, 'Catatan siklus tiga siswi SMA. Yang paling teratur…', ['Q', 'P', 'R', 'Ketiganya sama'], 'Selisih terbesar Q hanya 1 hari. P 9 hari, R 13 hari.', { tabel: [['Siswi', 'Siklus 1', 'Siklus 2', 'Siklus 3'], ['P', '26', '35', '29'], ['Q', '29', '30', '29'], ['R', '22', '35', '27']], tabelPolos: true }),
    semua('p3h', 1, 'Pilih semua makanan yang kaya zat besi.', ['Hati ayam', 'Bayam', 'Daging merah'], ['Teh manis'], 'Teh justru mengurangi penyerapan zat besi.'),
    isi('p3i', 2, 'Kadar hemoglobin normal remaja putri paling sedikit 12 g/dL. Hasil periksa 9 g/dL. Berapa persen kekurangannya dari 12?', 25, '%', ['g/dL', 'hari'], 'kekurangan = (12 − 9) / 12 × 100% = 25%'),
    pg('p3j', 1, 'Pembalut sebaiknya diganti tiap 4 sampai 6 jam supaya…', ['Kuman tidak berkembang', 'Siklusnya lebih pendek', 'Darahnya berhenti', 'Tidak perlu mandi'], 'Tempat yang lembap disukai kuman.'),
    pg('p3k', 3, 'Siklus seseorang berubah-ubah antara 25 dan 35 hari. Perkiraan hari ovulasinya…', ['Antara hari ke-11 dan ke-21', 'Selalu hari ke-14', 'Selalu hari ke-30', 'Tidak pernah terjadi'], '25 − 14 = 11 dan 35 − 14 = 21. Rentangnya lebar, jadi perkiraannya lemah.'),
    baru('p3l', 1, r => { const P = bukan(r, r => r(21, 35), P => [26, 30, 32].includes(P)); return isi('p3l', 1, `Panjang siklus ${P} hari. Perkiraan ovulasinya hari ke berapa?`, P - 14, 'hari', ['minggu', 'kali'], `hari ovulasi = ${P} − 14 = ${P - 14}`); }),
    baru('p3m', 2, r => { const { m, a, b } = bukan(r, r => ({ m: r(26, 32), a: r(1, 4), b: r(0, 3) }), ({ m, a, b }) => m === 29 && a === 3 && b === 1), L = [m - a, m + a + b, m - b]; return isi('p3m', 2, `Tiga siklus: ${L.join(', ')} hari. Berapa hari rata-ratanya?`, m, 'hari', ['minggu', 'kali'], `rata-rata = (${L.join(' + ')}) / 3 = ${m} hari`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 11, tujuan: ['Menjelaskan pembuahan sampai kelahiran', 'Membaca data pertumbuhan janin'],
  langkah: [
    langkah('Dari satu sel',
      bicara(['box', 'Dulu aku sebesar apa waktu pertama kali ada?', 'biasa'], ['bot', 'Sebesar titik di akhir kalimat ini. Satu sel saja.']),
      teks('**Pembuahan** atau fertilisasi adalah bertemunya inti sel sperma dengan inti sel telur di tuba falopi. Hasilnya satu sel bernama **zigot**.')),
    langkah('Perjalanan minggu pertama',
      cekLain({ ...urut('', 1, 'Urutkan yang terjadi sesudah pembuahan.', ['Zigot', 'Embrio yang membelah', 'Menempel di dinding rahim', 'Janin'], 'Menempelnya disebut implantasi, sekitar satu minggu sesudah pembuahan.'), ya: 'Sesudah 8 minggu, embrio disebut janin.', tidak: 'Mulai dari satu sel.' }),
      cekAngka('Zigot membelah menjadi 2, lalu 4, dan seterusnya. Berapa sel sesudah 5 kali membelah?', 32, 'sel', '2, 4, 8, 16, 32.', 'Kalikan dua sebanyak lima kali.', 'banyak = 2 × 2 × 2 × 2 × 2 = 32 sel')),
    langkah('Yang menjaga janin',
      tabel([['Bagian', 'Tugasnya'], ['Plasenta', 'tempat pertukaran makanan, O₂, dan sisa'], ['Tali pusar', 'menghubungkan janin dengan plasenta'], ['Air ketuban', 'melindungi dari benturan dan menjaga suhu']]),
      cek('Ibu hamil tidak boleh merokok karena zatnya…', ['Menembus plasenta sampai ke janin', 'Hanya sampai di paru-paru ibu', 'Disaring habis oleh air ketuban'], 'Bayinya berisiko lahir dengan berat rendah.', 'Lewat mana janin mendapat makanan?')),
    langkah('Tumbuh di dalam rahim',
      alat('JaninTumbuh', 'Geser umur kehamilannya.', { misi: { teks: 'Ikuti sampai minggu ke-40.', hasil: 'Massanya bertambah paling banyak pada tiga bulan terakhir.' } }),
      cekAngka('Massa janin 1.000 g pada minggu ke-28 dan 2.600 g pada minggu ke-36. Berapa g rata-rata pertambahannya tiap minggu?', 200, 'g', 'Karena itu gizi ibu sangat penting di akhir kehamilan.', 'Selisih massa dibagi selisih minggu.', 'rata-rata = (2.600 − 1.000) / (36 − 28) = 200 g')),
    langkah('Lahir dan sesudahnya',
      teks('Kehamilan berlangsung sekitar 40 minggu dihitung dari hari pertama menstruasi terakhir. Lahir sebelum 37 minggu disebut **prematur**.'),
      cek('Makanan terbaik untuk bayi sampai umur 6 bulan…', ['ASI saja', 'Bubur nasi', 'Air gula'], 'ASI mengandung gizi dan zat kekebalan dari ibu.', 'Apa yang disiapkan tubuh ibu untuk bayinya?'),
      cek('Kehamilan pada umur remaja lebih berisiko karena…', ['Tubuh ibunya sendiri masih tumbuh', 'Remaja lebih kuat', 'Janinnya tumbuh lebih cepat'], 'Risikonya anemia, tekanan darah tinggi, dan bayi prematur. Sekolah dan masa depannya juga terganggu.', 'Siapa saja yang memerlukan gizi saat itu?')),
    langkah('Ringkasan',
      catat('Pembuahan di tuba falopi menghasilkan **zigot**.', 'Zigot, embrio, lalu janin sesudah 8 minggu.', '**Plasenta** menukar makanan, O₂, dan sisa.', 'Kehamilan sekitar 40 minggu.'))
  ],
  latihan: [
    pg('p4a', 1, 'Pembuahan terjadi di…', ['Tuba falopi', 'Ovarium', 'Rahim', 'Vagina'], 'Hasilnya lalu bergerak menuju rahim.'),
    pasang('p4b', 1, 'Pasangkan bagian dengan tugasnya.', [['Plasenta', 'Pertukaran zat'], ['Air ketuban', 'Melindungi dari benturan'], ['Tali pusar', 'Penghubung janin dan plasenta']], 'Ketiganya bekerja selama kehamilan.'),
    isi('p4c', 1, 'Kehamilan 40 minggu sama dengan berapa hari?', 280, 'hari', ['bulan', 'minggu'], 'lama = 40 × 7 = 280 hari'),
    isi('p4d', 2, 'Panjang janin 25 cm pada minggu ke-20 dan 37 cm pada minggu ke-28. Berapa cm rata-rata pertambahannya tiap minggu?', 1.5, 'cm', ['g', 'minggu'], 'rata-rata = (37 − 25) / (28 − 20) = 1,5 cm'),
    urut('p4e', 1, 'Urutkan dari yang paling awal.', ['Zigot', 'Embrio', 'Janin', 'Bayi lahir'], 'Embrio disebut janin sesudah 8 minggu.'),
    bs('p4f', 1, 'Darah ibu dan darah janin bercampur di plasenta.', false, 'Zatnya yang bertukar lewat dinding tipis. Darahnya tidak bercampur.'),
    pg('p4g', 2, 'Data massa bayi lahir. Yang termasuk berat lahir rendah (kurang dari 2.500 g)…', ['Q', 'P', 'R', 'Tidak ada'], 'Hanya Q yang di bawah 2.500 g.', { tabel: [['Bayi', 'Massa (g)', 'Umur kehamilan (minggu)'], ['P', '3.200', '39'], ['Q', '2.100', '35'], ['R', '2.700', '38']], tabelPolos: true }),
    semua('p4h', 1, 'Pilih semua yang baik untuk ibu hamil.', ['Memeriksakan kehamilan', 'Makan bergizi', 'Minum tablet tambah darah'], ['Menghirup asap rokok'], 'Zat dalam asap rokok menembus plasenta.'),
    isi('p4i', 2, 'Zigot membelah 6 kali. Berapa sel hasilnya?', 64, 'sel', ['kali', 'minggu'], 'banyak = 2 × 2 × 2 × 2 × 2 × 2 = 64 sel'),
    pg('p4j', 2, 'Kembar identik berasal dari…', ['Satu zigot yang terpisah menjadi dua', 'Dua sel telur yang berbeda', 'Dua ibu', 'Satu sel sperma tanpa sel telur'], 'Karena itu gennya hampir sama. Dari dua sel telur lahir kembar yang tidak identik.'),
    isi('p4k', 3, 'Massa bayi lahir 3.000 g. Pada bulan pertama bertambah 800 g, bulan kedua 900 g. Berapa persen pertambahannya dibanding saat lahir, dibulatkan ke satuan?', 57, '%', ['g', 'bulan'], 'pertambahan = 800 + 900 = 1.700 g\npersen = 1.700 / 3.000 × 100% ≈ 57%'),
    baru('p4l', 1, r => { const n = bukan(r, r => r(5, 39), n => n === 34); return isi('p4l', 1, `Umur kehamilan seorang ibu ${n} minggu. Kalau lamanya 40 minggu, berapa hari lagi perkiraan lahirnya?`, (40 - n) * 7, 'hari', ['bulan', 'minggu'], `sisa = 40 − ${n} = ${40 - n} minggu\nsisa = ${40 - n} × 7 = ${(40 - n) * 7} hari`); }),
    baru('p4m', 2, r => { const { a, k, n, w } = bukan(r, r => ({ a: r(8, 14) * 100, k: r(12, 24) * 10, n: r(4, 10), w: r(26, 29) }), ({ a, k, n }) => (a === 1000 && k === 200 && n === 8) || (a === 1200 && k === 180 && n === 5)); return isi('p4m', 2, `Massa janin ${angka(a)} g pada minggu ke-${w} dan ${angka(a + k * n)} g pada minggu ke-${w + n}. Berapa g rata-rata pertambahannya tiap minggu?`, k, 'g', ['cm', 'minggu'], `rata-rata = (${angka(a + k * n)} − ${angka(a)}) / (${w + n} − ${w}) = ${k} g`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 11, tujuan: ['Menjelaskan cara menjaga kesehatan reproduksi', 'Menjaga batas tubuh diri sendiri dan orang lain'],
  langkah: [
    langkah('Tubuhmu, aturanmu',
      bicara(['bot', 'Kalau ada yang menyentuhmu dan kamu tidak nyaman, siapa yang berhak berkata berhenti?', 'biasa'], ['box', 'Aku! Walaupun dia lebih besar dari aku.', 'senang']),
      teks('Bagian tubuh yang tertutup pakaian dalam adalah **bagian pribadi**. Tidak ada orang yang boleh menyentuh, memotret, atau memintamu menunjukkannya. Pemeriksaan dokter pun dijelaskan dulu dan didampingi.')),
    langkah('Kalau terjadi',
      tabel([['Langkah', 'Artinya'], ['Katakan tidak', 'dengan jelas, boleh berteriak'], ['Pergi', 'ke tempat yang ada orang'], ['Ceritakan', 'ke orang dewasa yang kamu percaya, sampai ada yang menolong']]),
      cek('Seseorang menyuruhmu merahasiakan sentuhan yang membuatmu tidak nyaman. Sebaiknya…', ['Tetap ceritakan', 'Menyimpannya sendiri', 'Menunggu sampai lulus'], 'Rahasia seperti itu tidak wajib dijaga. Itu bukan salahmu.', 'Rahasia itu menguntungkan siapa?'),
      ingat('Layanan **SAPA 129** menerima laporan kekerasan pada anak. Telepon 129 atau WhatsApp 08111-129-129.')),
    langkah('Penyakit menular seksual',
      tabel([['Penyakit', 'Penyebab', 'Keterangan'], ['Sifilis', 'bakteri', 'bisa diobati antibiotik'], ['Gonore', 'bakteri', 'bisa diobati antibiotik'], ['HIV', 'virus', 'dikendalikan obat seumur hidup'], ['HPV', 'virus', 'ada vaksinnya']]),
      teks('HIV menyerang sel pertahanan tubuh. Penularannya lewat hubungan seksual, jarum bekas, darah, dan dari ibu ke bayi.'),
      cek('Berjabat tangan dan makan bersama orang dengan HIV…', ['Tidak menularkan', 'Pasti menularkan', 'Menularkan kalau hujan'], 'Jadi tidak ada alasan menjauhinya.', 'Apakah ada darah yang berpindah?')),
    langkah('Mencegah',
      cekLain({ ...semua('', 1, 'Pilih semua cara mencegahnya bagi remaja.', ['Tidak melakukan hubungan seksual', 'Tidak memakai jarum bergantian', 'Vaksin HPV sesuai jadwal'], ['Menjauhi teman yang sakit']), ya: 'Vaksin HPV mencegah sebagian besar kanker serviks.', tidak: 'Menjauhi orang sakit tidak mencegah dan menyakiti perasaannya.' }),
      cekAngka('Di sebuah sekolah ada 60 siswi kelas 6. Yang sudah divaksin HPV 54. Berapa persen?', 90, '%', 'Makin banyak yang divaksin, makin sedikit penularannya.', 'Bagi yang divaksin dengan jumlah seluruhnya.', 'persen = 54 / 60 × 100% = 90%')),
    langkah('Di dunia maya juga',
      cek('Orang yang baru kamu kenal di gim meminta fotomu yang pribadi. Yang tepat…', ['Tolak, blokir, dan ceritakan ke orang dewasa', 'Kirim satu saja', 'Minta fotonya dulu'], 'Foto yang sudah terkirim tidak bisa ditarik lagi.', 'Bisakah kamu memastikan siapa dia?'),
      awas('Kalau ada yang mengancam dengan fotomu, jangan membayar dan jangan menghapus bukti. Segera beri tahu orang dewasa.')),
    langkah('Ringkasan',
      catat('Bagian pribadi milikmu. Berani berkata **tidak**, pergi, dan bercerita.', 'Penyakit menular seksual dicegah, sebagian bisa diobati.', 'HIV tidak menular lewat jabat tangan atau makan bersama.', 'Bantuan: orang tua, guru, puskesmas, dan **SAPA 129**.'))
  ],
  latihan: [
    urut('p5a', 1, 'Urutkan yang dilakukan saat ada sentuhan yang membuatmu tidak nyaman.', ['Katakan tidak dengan jelas', 'Pergi ke tempat yang aman', 'Ceritakan ke orang dewasa yang dipercaya'], 'Kalau orang pertama tidak percaya, ceritakan ke orang lain.'),
    pg('p5b', 1, 'HIV menyerang…', ['Sel pertahanan tubuh', 'Tulang', 'Rambut', 'Gigi'], 'Tubuh jadi sulit melawan penyakit lain.'),
    pasang('p5c', 1, 'Pasangkan penyakit dengan penyebabnya.', [['Sifilis', 'Bakteri'], ['HIV', 'Virus']], 'Antibiotik hanya bekerja pada bakteri.'),
    bs('p5d', 1, 'HIV menular lewat gigitan nyamuk.', false, 'Virusnya tidak bertahan dan tidak berkembang di tubuh nyamuk.'),
    isi('p5e', 1, 'Dari 80 siswi, 68 sudah menerima vaksin HPV. Berapa persen?', 85, '%', ['siswi', 'dosis'], 'persen = 68 / 80 × 100% = 85%'),
    semua('p5f', 1, 'Pilih semua kebiasaan yang menjaga kesehatan reproduksi.', ['Menjaga kebersihan setiap hari', 'Tidak merokok', 'Memeriksakan diri kalau ada keluhan'], ['Memakai obat tanpa bertanya ke tenaga kesehatan'], 'Obat yang salah bisa memperburuk keluhannya.'),
    pg('p5g', 2, 'Data rekaan penularan HIV menurut kegiatan. Yang tidak berisiko…', ['Makan bersama', 'Memakai jarum bergantian', 'Transfusi darah yang tidak diperiksa', 'Semuanya berisiko'], 'Pada makan bersama tidak ada darah atau cairan tubuh lain yang berpindah.', { tabel: [['Kegiatan', 'Kasus menular dari 1.000 kejadian'], ['Makan bersama', '0'], ['Jarum bergantian', '6'], ['Transfusi tanpa diperiksa', '920']], tabelPolos: true }),
    pg('p5h', 1, 'Seorang teman bercerita bahwa ia disentuh orang dan merasa takut. Yang pertama kamu katakan…', ['"Aku percaya kamu. Ini bukan salahmu."', '"Kamu pasti salah pakai baju."', '"Jangan bilang siapa-siapa."', '"Ah, bercanda itu."'], 'Lalu ajak ia bercerita ke orang dewasa yang bisa menolong.'),
    isi('p5i', 2, 'Target vaksin HPV 90% dari 240 siswi. Yang sudah divaksin 180. Berapa siswi lagi yang perlu divaksin?', 36, 'siswi', ['%', 'dosis'], 'target = 90% × 240 = 216 siswi\nkurang = 216 − 180 = 36 siswi'),
    pg('p5j', 2, 'Orang dengan HIV yang minum obat teratur…', ['Bisa hidup sehat dan bekerja seperti biasa', 'Harus dikurung', 'Pasti meninggal dalam setahun', 'Sembuh sesudah seminggu'], 'Obatnya menekan jumlah virus, dan diminum seumur hidup.'),
    pg('p5k', 3, 'Sebuah iklan menulis: "Ramuan ini menyembuhkan semua penyakit kelamin dalam 3 hari. Terbukti pada 5 orang!" Alasan paling kuat untuk meragukannya…', ['Contohnya terlalu sedikit dan tidak ada pembandingnya', 'Iklannya memakai huruf besar', 'Harganya murah', 'Ramuannya berwarna hijau'], 'Penyebabnya ada yang bakteri dan ada yang virus, jadi satu obat untuk semuanya juga tidak masuk akal.'),
    baru('p5l', 1, r => { const { n, k } = bukan(r, r => ({ n: r(4, 30) * 10, k: r(12, 19) * 5 }), ({ n, k }) => (n * k / 100) % 1 || (n === 60 && k === 90) || (n === 80 && k === 85)); return isi('p5l', 1, `Dari ${n} siswi, ${n * k / 100} sudah menerima vaksin HPV. Berapa persen?`, k, '%', ['siswi', 'dosis'], `persen = ${n * k / 100} / ${n} × 100% = ${k}%`); }),
    baru('p5m', 2, r => { const { n, t, d } = bukan(r, r => ({ n: r(5, 30) * 20, t: pilih(r, [80, 90, 95]), d: r(5, 40) }), ({ n, t, d }) => (n === 240 && t === 90) || d >= n * t / 100), T = n * t / 100; return isi('p5m', 2, `Target vaksin HPV ${t}% dari ${n} siswi. Yang sudah divaksin ${T - d}. Berapa siswi lagi yang perlu divaksin?`, d, 'siswi', ['%', 'dosis'], `target = ${t}% × ${n} = ${T} siswi\nkurang = ${T} − ${T - d} = ${d} siswi`); })
  ]
};

const cekAwal = [
  pg('a1', 1, 'Masa tubuh anak berubah menjadi tubuh dewasa disebut…', ['Pubertas', 'Balita', 'Lansia', 'Hibernasi'], 'Pemicunya hormon.', { p: 1 }),
  pg('a2', 1, 'Tempat janin tumbuh adalah…', ['Rahim', 'Lambung', 'Paru-paru', 'Ginjal'], 'Dindingnya tebal dan bisa meregang.', { p: 2 }),
  pg('a3', 2, 'Tiga siklus: 28, 30, dan 32 hari. Rata-ratanya…', ['30 hari', '28 hari', '90 hari', '32 hari'], 'rata-rata = (28 + 30 + 32) / 3 = 30 hari', { p: 3 }),
  pg('a4', 1, 'Lama kehamilan manusia sekitar…', ['40 minggu', '4 minggu', '80 minggu', '12 minggu'], 'Kira-kira 9 bulan.', { p: 4 }),
  pg('a5', 1, 'Ada yang menyentuh bagian pribadimu. Kamu harus…', ['Berkata tidak, pergi, dan bercerita', 'Diam saja', 'Merahasiakannya', 'Menunggu besok'], 'Itu bukan salahmu.', { p: 5 })
];
const cekAkhir = [
  pg('z1', 1, 'Sel sperma dibuat di…', ['Testis', 'Prostat', 'Uretra', 'Epididimis'], 'Epididimis tempat pematangannya.', { p: 1 }),
  pg('z2', 1, 'Sel telur dibuat di…', ['Ovarium', 'Rahim', 'Tuba falopi', 'Serviks'], 'Ovarium juga membuat estrogen.', { p: 2 }),
  pg('z3', 2, 'Panjang siklus 33 hari. Perkiraan ovulasinya hari ke…', ['19', '14', '33', '47'], 'hari ovulasi = 33 − 14 = 19', { p: 3 }),
  pg('z4', 1, 'Pertukaran makanan dan sisa antara ibu dan janin terjadi di…', ['Plasenta', 'Air ketuban', 'Ovarium', 'Serviks'], 'Dihubungkan oleh tali pusar.', { p: 4 }),
  pg('z5', 1, 'HIV dapat menular lewat…', ['Jarum suntik yang dipakai bergantian', 'Berjabat tangan', 'Makan bersama', 'Gigitan nyamuk'], 'Karena ada darah yang berpindah.', { p: 5 })
];

const kartu = [
  ['Pubertas', 'Masa tubuh anak menjadi dewasa. Dipicu hormon.'],
  ['Testis', 'Membuat sel sperma dan testosteron.'],
  ['Jalur sel sperma', 'Testis, epididimis, vas deferens, uretra.'],
  ['Ovarium', 'Membuat sel telur, estrogen, dan progesteron.'],
  ['Tuba falopi', 'Tempat pembuahan.'],
  ['Rahim', 'Tempat janin tumbuh.'],
  ['Siklus menstruasi', 'Dari hari pertama menstruasi sampai sebelum menstruasi berikutnya. Umumnya 21–35 hari.'],
  ['Perkiraan ovulasi', 'Panjang siklus − 14. Sering meleset pada remaja.'],
  ['Zigot, embrio, janin', 'Satu sel, lalu membelah, lalu disebut janin sesudah 8 minggu.'],
  ['Plasenta', 'Tempat pertukaran makanan, O₂, dan sisa.'],
  ['HIV', 'Virus yang menyerang sel pertahanan tubuh. Tidak menular lewat jabat tangan.'],
  ['Batas tubuh', 'Katakan tidak, pergi, ceritakan. SAPA 129.']
];

const tanya = [
  { tanya: 'Aku belum pubertas, padahal temanku sudah. Normal?', alur: [
    { bot: 'Umur mulai pubertas pada tiap orang…', opsi: ['Berbeda-beda', 'Harus sama'], ya: 'Rentangnya beberapa tahun.', tidak: 'Lihat teman-temanmu, tingginya saja berbeda.' },
    { bot: 'Kapan perlu bertanya ke dokter?', opsi: ['Kalau belum ada tanda sampai 13–14 tahun', 'Kalau berbeda sebulan dengan teman'], ya: 'Biasanya tetap baik-baik saja, tetapi layak diperiksa.', tidak: 'Beda sebulan itu sangat biasa.' }
  ], tutup: 'Biasanya normal. Kalau sampai umur 13 (perempuan) atau 14 (laki-laki) belum ada tandanya, periksakan supaya tenang.' },
  { tanya: 'Kenapa jerawatku banyak sekali?', alur: [
    { bot: 'Saat pubertas, hormon membuat kelenjar minyak…', opsi: ['Lebih banyak bekerja', 'Berhenti'], ya: 'Porinya lebih mudah tersumbat.', tidak: 'Wajahmu lebih berminyak atau lebih kering?' },
    { bot: 'Memencet jerawat membuatnya…', opsi: ['Meradang dan berbekas', 'Cepat hilang'], ya: 'Jadi tahan tanganmu.', tidak: 'Kuman dari jari justru masuk.' }
  ], tutup: 'Cuci muka dua kali sehari dengan sabun lembut dan jangan dipencet. Kalau parah, dokter bisa membantu.' },
  { tanya: 'Kenapa anak laki-laki atau perempuan bukan ditentukan ibu?', alur: [
    { bot: 'Kromosom kelamin di sel telur selalu…', opsi: ['X', 'Y'], ya: 'Ibu hanya punya X.', tidak: 'Perempuan XX, jadi tidak punya Y.' },
    { bot: 'Sel sperma membawa…', opsi: ['X atau Y', 'X saja'], ya: 'Yang sampai lebih dulu menentukan.', tidak: 'Laki-laki XY.' }
  ], tutup: 'Yang menentukan adalah sel sperma yang membuahi. Peluangnya kira-kira separuh-separuh. Lebih lengkapnya ada di Bab 4.' },
  { tanya: 'Boleh keramas saat menstruasi?', alur: [
    { bot: 'Air di kepala berhubungan dengan rahim?', opsi: ['Tidak', 'Ya'], ya: 'Keduanya tidak tersambung.', tidak: 'Coba ingat letak keduanya.' },
    { bot: 'Menjaga kebersihan saat menstruasi itu…', opsi: ['Lebih penting', 'Dilarang'], ya: 'Supaya nyaman dan terhindar dari kuman.', tidak: 'Kuman suka tempat yang lembap.' }
  ], tutup: 'Boleh. Mandi dan keramas seperti biasa. Air hangat bahkan bisa mengurangi nyeri.' },
  { tanya: 'Aku malu bertanya soal ini. Ke siapa, ya?', alur: [
    { bot: 'Pertanyaan tentang tubuh sendiri itu…', opsi: ['Wajar', 'Memalukan'], ya: 'Semua orang pernah bingung.', tidak: 'Tubuhmu milikmu, wajar ingin tahu.' },
    { bot: 'Sumber yang paling bisa dipercaya…', opsi: ['Orang tua, guru, atau puskesmas', 'Kolom komentar'], ya: 'Mereka bisa menjawab dan menjaga ceritamu.', tidak: 'Di sana banyak yang asal menjawab.' }
  ], tutup: 'Mulai dari satu orang dewasa yang kamu percaya. Boleh ditulis di kertas kalau sulit diucapkan.' }
];

export default {
  id: 'ipa9-3', pertemuan: [P1, P2, P3, P4, P5], cekAwal, cekAkhir, kartu, tanya,
  alat: { LajuTinggi, JalurOrgan, KalenderSiklus, JaninTumbuh, Pilah }
};
