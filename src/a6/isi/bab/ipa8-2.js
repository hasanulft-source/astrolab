// IPA VIII, Bab 2: Sistem Pernapasan dan Ekskresi pada Manusia. Isi permanen untuk siswa: materi enam pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Angkanya sengaja berbeda dari asesmen. Alat uji/isi-bab.mjs memeriksa hitungan dan kemiripannya.
import { DadaNapas, NeracaAir, SaringGinjal, Spirometer } from '../../alat/tubuh';
import { SaluranNapas } from '../../alat/sehat';
import { HitungNapas } from '../../alat/hidup';
import { Pilah } from '../../alat/ukur';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, ingat, isi, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const bukan = (r, buat, tolak) => { let x; do x = buat(r); while (tolak(x)); return x; }, b = x => +x.toFixed(6);

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 11, tujuan: ['Mengurutkan organ pernapasan dan tugasnya', 'Membedakan menarik dan membuang napas'],
  langkah: [
    langkah('Dada naik turun',
      bicara(['box', 'Dadaku membesar karena udaranya masuk dan mendorong.', 'biasa'], ['bot', 'Terbalik. Dadanya membesar dulu, baru udaranya masuk. Kubuktikan sebentar lagi.']),
      cek('Otot utama yang bekerja saat kita bernapas adalah…', ['Diafragma', 'Otot lengan', 'Otot jantung'], '**Diafragma** adalah otot lebar di bawah paru-paru.', 'Letaknya di bawah paru-paru, membatasi dada dan perut.')),
    langkah('Jalan udara',
      tabel([['Organ', 'Tugasnya'], ['Hidung', 'menyaring, menghangatkan, melembapkan'], ['Faring', 'persimpangan udara dan makanan'], ['Laring', 'tempat pita suara'], ['Trakea', 'batang tenggorok, bercincin tulang rawan'], ['Bronkus', 'cabang ke paru kanan dan kiri'], ['Alveolus', 'tempat O₂ dan CO₂ bertukar']]),
      cekLain({ ...urut('', 1, 'Urutkan jalan udara dari luar.', ['Hidung', 'Faring', 'Laring', 'Trakea', 'Bronkus'], 'Hidung, faring, laring, trakea, bronkus, lalu alveolus.'), ya: 'Sesudah bronkus, udara sampai di alveolus.', tidak: 'Laring tempat pita suara, letaknya di atas trakea.' })),
    langkah('Lewat hidung lebih baik',
      teks('Rambut dan lendir hidung menangkap debu. Pembuluh darahnya menghangatkan udara. Mulut tidak punya keduanya.'),
      cek('Saat menelan, makanan tidak masuk ke trakea karena ada…', ['Katup epiglotis', 'Pita suara', 'Bronkus'], 'Epiglotis menutup laring saat menelan. Kalau kita makan sambil tertawa, bisa tersedak.', 'Ada katup yang menutup saat menelan.')),
    langkah('Menarik dan membuang napas',
      alat('DadaNapas', 'Tukar gerakannya. Perhatikan diafragma dan tulang rusuknya.', { misi: { teks: 'Lihat kedua gerakan.', hasil: 'Rongga membesar, tekanannya turun, udara masuk. Rongga mengecil, tekanannya naik, udara keluar.' } }),
      banding(['Menarik napas', 'petrol', 'Diafragma **turun**', 'Rongga dada membesar', 'Tekanan di paru turun'], ['Membuang napas', 'amber', 'Diafragma **naik**', 'Rongga dada mengecil', 'Tekanan di paru naik'])),
    langkah('Kenapa udaranya masuk?',
      cek('Udara masuk ke paru-paru karena…', ['Tekanan di paru lebih kecil daripada di luar', 'Hidung mengisap udara', 'Udara di luar lebih dingin'], 'Udara selalu mengalir dari tekanan besar ke tekanan kecil.', 'Ingat ban bocor: udaranya mengalir dari mana ke mana?')),
    langkah('Pertukaran di alveolus',
      teks('Paru-paru punya sekitar 480 juta **alveolus**. Dindingnya satu lapis sel dan dikelilingi kapiler. O₂ masuk ke darah, CO₂ keluar.'),
      cek('Alveolus sangat banyak dan kecil supaya…', ['Permukaan tempat bertukar gas luas', 'Paru-paru ringan', 'Udaranya hangat'], 'Kalau dibentangkan, luasnya hampir satu lapangan badminton.', 'Sama seperti vili di usus halus.')),
    langkah('Gangguan pernapasan',
      tabel([['Gangguan', 'Yang terjadi'], ['Asma', 'saluran napas menyempit'], ['Pneumonia', 'alveolus terisi cairan'], ['TBC', 'infeksi bakteri di paru'], ['Bronkitis', 'bronkus meradang']]),
      awas('Batuk lebih dari dua minggu perlu diperiksa di puskesmas. Sesak berat adalah keadaan darurat.')),
    langkah('Ringkasan',
      catat('Hidung, faring, laring, trakea, bronkus, **alveolus**.', '**Tarik napas**: diafragma turun, rongga membesar, tekanan turun, udara masuk.', '**Buang napas**: semuanya kebalikannya.', 'O₂ dan CO₂ bertukar di alveolus.'))
  ],
  latihan: [
    pg('p1a', 1, 'Tempat O₂ masuk ke dalam darah adalah…', ['Alveolus', 'Trakea', 'Bronkus', 'Laring'], 'Dindingnya sangat tipis dan dikelilingi kapiler.'),
    urut('p1b', 1, 'Urutkan yang terjadi saat menarik napas.', ['Diafragma turun', 'Rongga dada membesar', 'Tekanan di paru turun', 'Udara masuk'], 'Ototnya bergerak dulu, udaranya mengikuti.'),
    pasang('p1c', 1, 'Pasangkan organ dengan cirinya.', [['Trakea', 'bercincin tulang rawan'], ['Laring', 'ada pita suara'], ['Hidung', 'punya rambut dan lendir'], ['Alveolus', 'gelembung kecil']], 'Cincin tulang rawan menjaga trakea tetap terbuka.'),
    bs('p1d', 1, 'Saat membuang napas, diafragma turun.', false, 'Saat membuang napas, diafragma naik dan melengkung.'),
    pg('p1e', 2, 'Pita suara Dara bengkak karena terlalu banyak berteriak. Bagian yang sakit adalah…', ['Laring', 'Faring', 'Trakea', 'Bronkus'], 'Pita suara ada di laring. Suaranya menjadi serak.'),
    semua('p1f', 1, 'Pilih semua keuntungan bernapas lewat hidung.', ['Udaranya disaring', 'Udaranya dihangatkan', 'Udaranya dilembapkan'], ['Udaranya berubah menjadi O₂ murni'], 'Isi udaranya tetap, hanya lebih bersih, hangat, dan lembap.'),
    pg('p1g', 2, 'Pada model paru dari botol, balon di dalamnya mengembang saat karet bagian bawah ditarik. Karet itu menggambarkan…', ['Diafragma', 'Tulang rusuk', 'Trakea', 'Alveolus'], 'Karet ditarik ke bawah, ruangnya membesar, tekanannya turun, udara masuk ke balon.'),
    pg('p1h', 2, 'Pada pneumonia, alveolus terisi cairan. Penderitanya sesak karena…', ['Tempat O₂ bertukar berkurang', 'Diafragmanya hilang', 'Pita suaranya menutup', 'Hidungnya tersumbat'], 'O₂ sulit menembus cairan untuk sampai ke darah.'),
    bs('p1i', 2, 'Udara yang kita buang masih mengandung oksigen.', true, 'Hanya sebagian O₂ yang diambil. Karena itu napas buatan bisa menolong orang.'),
    pg('p1j', 3, 'Di puncak gunung tekanan udaranya lebih kecil. Akibatnya bagi pendaki…', ['O₂ yang masuk tiap tarikan napas lebih sedikit, jadi napasnya lebih cepat', 'Paru-parunya bertambah banyak', 'Udaranya tidak mengandung O₂', 'Diafragmanya berhenti bekerja'], 'Persentase O₂-nya hampir sama, tetapi udaranya lebih renggang.'),
    isi('p1k', 2, 'Udara di hidung 28 °C dan sampai di alveolus menjadi 37 °C. Berapa kenaikan suhunya?', 9, '°C', ['%', 'mL'], 'kenaikan = 37 °C − 28 °C = 9 °C'),
    baru('p1l', 1, r => { const a = r(18, 34); return isi('p1l', 1, `Udara di luar ${a} °C. Di dalam paru-paru suhunya menjadi 37 °C. Berapa kenaikan suhunya?`, 37 - a, '°C', ['%', 'mL'], `kenaikan = 37 °C − ${a} °C = ${37 - a} °C`); }),
    baru('p1m', 1, r => { const [o, t] = pilih(r, [['Hidung', 'menyaring udara'], ['Laring', 'menghasilkan suara'], ['Alveolus', 'tempat O₂ dan CO₂ bertukar'], ['Diafragma', 'mengubah volume rongga dada'], ['Epiglotis', 'menutup laring saat menelan']]), S = ['Hidung', 'Laring', 'Alveolus', 'Diafragma', 'Epiglotis'].filter(x => x !== o).slice(0, 3); return pg('p1m', 1, `Bagian yang tugasnya ${t} adalah…`, [o, ...S], `${o} tugasnya ${t}.`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 11, tujuan: ['Mengukur frekuensi napas', 'Menghitung persen kenaikan sesudah beraktivitas'],
  langkah: [
    langkah('Kejar-kejaran dengan ayam',
      bicara(['box', 'Habis mengejar ayam nenek, napasku pendek dan cepat sekali!', 'senang'], ['bot', 'Ototmu menagih oksigen. Kita ukur tagihannya.']),
      teks('**Frekuensi napas** adalah banyak napas dalam satu menit. Satu napas = satu tarikan dan satu embusan.')),
    langkah('Ukur napasmu sendiri',
      alat('HitungNapas', 'Pilih keadaannya, tekan mulai, lalu ketuk tiap menarik napas.', { misi: { teks: 'Ukur saat duduk dan sesudah melompat.', hasil: 'Bandingkan dengan temanmu. Hasil tiap orang wajar berbeda.' } }),
      ingat('Remaja yang sedang tenang biasanya bernapas 12 sampai 20 kali/menit.')),
    langkah('Dari 30 detik ke 1 menit',
      rumus('f = n / t', ['f', 'frekuensi napas', 'kali/menit'], ['n', 'banyak napas', 'kali'], ['t', 'waktu', 'menit']),
      cekAngka('Dalam 30 s, Rahmat bernapas 9 kali. Berapa frekuensi napasnya?', 18, 'kali/menit', '30 s = 0,5 menit, jadi 9 / 0,5 = 18.', '1 menit berisi dua kali 30 s.', 'f = n / t\nf = 9 / 0,5 = 18 kali/menit')),
    langkah('Berapa persen naiknya?',
      contoh('Napas Aisyah', 'Frekuensi napas Aisyah naik dari 15 menjadi 36 kali/menit sesudah lompat tali. Berapa persen naiknya?', [['kenaikan = (akhir − awal) / awal × 100%', 'kenaikan = (36 − 15) / 15 × 100% = 140%', 'Lebih dari dua kali lipat.']], '140%'),
      cekAngka('Napas Teuku naik dari 20 menjadi 33 kali/menit. Berapa persen naiknya?', 65, '%', '13 / 20 = 0,65.', 'Hitung selisihnya, lalu bagi dengan frekuensi awal.', 'kenaikan = (33 − 20) / 20 × 100% = 65%')),
    langkah('Kenapa harus lebih cepat?',
      teks('Otot memakai O₂ untuk mengubah glukosa menjadi energi. Hasil sampingnya CO₂ dan air. Makin keras ototnya bekerja, makin banyak CO₂ yang harus dibuang.'),
      cek('Otak mengetahui kita perlu bernapas lebih cepat terutama dari…', ['Kadar CO₂ di darah yang naik', 'Suara detak jantung', 'Kulit yang berkeringat'], 'Bukan dari O₂ yang turun. CO₂ yang naik memberi tanda lebih dulu.', 'Zat apa yang menumpuk saat otot bekerja keras?')),
    langkah('Membaca data',
      tabel([['Kegiatan', 'Napas tiap menit'], ['Tidur', '12'], ['Duduk', '17'], ['Jalan cepat', '26'], ['Lari', '44']]),
      cekAngka('Dari tabel itu, berapa selisih frekuensi napas saat lari dan saat duduk?', 27, 'kali/menit', '44 − 17 = 27.', 'Kurangkan kedua angkanya.', 'selisih = 44 − 17 = 27 kali/menit')),
    langkah('Ringkasan',
      catat('**f = n / t**, satuannya kali/menit.', 'Hitung 30 s, lalu kalikan 2.', 'Saat beraktivitas, CO₂ naik dan otak mempercepat napas.', '**kenaikan = (akhir − awal) / awal × 100%**'))
  ],
  latihan: [
    isi('p2a', 1, 'Dalam 30 s, seorang siswa bernapas 13 kali. Berapa frekuensi napasnya?', 26, 'kali/menit', ['%', 'mL'], 'f = n / t\nf = 13 / 0,5 = 26 kali/menit'),
    isi('p2b', 1, 'Dalam 3 menit tercatat 57 kali bernapas. Berapa frekuensi napasnya?', 19, 'kali/menit', ['%', 'mL'], 'f = n / t\nf = 57 / 3 = 19 kali/menit'),
    isi('p2c', 2, 'Frekuensi napas naik dari 16 menjadi 28 kali/menit. Berapa persen naiknya?', 75, '%', ['kali/menit', 'mL'], 'kenaikan = (28 − 16) / 16 × 100% = 75%'),
    bs('p2d', 1, 'Satu tarikan dan satu embusan dihitung dua napas.', false, 'Satu tarikan dan satu embusan adalah satu napas.'),
    urut('p2e', 1, 'Urutkan kegiatan dari yang napasnya paling lambat.', ['Tidur', 'Duduk menulis', 'Berjalan', 'Berlari'], 'Makin berat kegiatannya, makin banyak O₂ yang diperlukan.'),
    pg('p2f', 2, 'Siapa yang persen kenaikan napasnya paling besar?', ['Yusuf', 'Intan', 'Hana', 'Semuanya sama'], 'Yusuf (30 − 15) / 15 = 100%\nIntan (34 − 20) / 20 = 70%\nHana (27 − 18) / 18 = 50%', { tabel: [['Nama', 'Duduk', 'Sesudah lari'], ['Yusuf', '15', '30'], ['Intan', '20', '34'], ['Hana', '18', '27']], tabelPolos: true }),
    isi('p2g', 2, 'Rata-rata dari 17, 19, dan 21 kali/menit adalah…', 19, 'kali/menit', ['%', 's'], 'rata-rata = (17 + 19 + 21) / 3 = 19 kali/menit'),
    semua('p2h', 1, 'Pilih semua yang harus sama supaya perbandingan dua siswa adil.', ['Lama berlarinya', 'Lama menghitungnya', 'Jarak larinya'], ['Warna bajunya'], 'Yang berbeda hanya siswanya.'),
    pg('p2i', 2, 'Sesudah lari, napas Hafiz kembali tenang dalam 3 menit, napas Reza dalam 7 menit. Kesimpulan yang paling hati-hati…', ['Hafiz pulih lebih cepat pada percobaan ini', 'Reza pasti sakit', 'Hafiz tidak memerlukan O₂', 'Reza bernapas lebih baik'], 'Satu percobaan belum cukup untuk menilai kesehatan seseorang.'),
    isi('p2j', 3, 'Napas seseorang naik 80% menjadi 36 kali/menit. Berapa frekuensi awalnya?', 20, 'kali/menit', ['%', 'mL'], 'akhir = 1,8 × awal\nawal = 36 / 1,8 = 20 kali/menit'),
    pg('p2k', 1, 'Hasil samping saat sel mengubah glukosa dan O₂ menjadi energi adalah…', ['CO₂ dan air', 'O₂ dan garam', 'Protein', 'Nitrogen'], 'CO₂ dibuang lewat paru-paru.'),
    baru('p2l', 1, r => { const n = bukan(r, r => r(7, 26), x => [9, 13, 14].includes(x)); return isi('p2l', 1, `Dalam 30 s tercatat ${n} kali bernapas. Berapa frekuensi napasnya?`, n * 2, 'kali/menit', ['%', 'mL'], `f = n / t\nf = ${n} / 0,5 = ${n * 2} kali/menit`); }),
    baru('p2m', 2, r => { const { a, p } = bukan(r, r => ({ a: pilih(r, [15, 16, 18, 20, 24]), p: r(4, 13) * 10 }), ({ a, p }) => !Number.isInteger(a * p / 100)), z = a + a * p / 100; return isi('p2m', 2, `Frekuensi napas naik dari ${a} menjadi ${z} kali/menit sesudah naik tangga. Berapa persen naiknya?`, p, '%', ['kali/menit', 'mL'], `kenaikan = (${z} − ${a}) / ${a} × 100% = ${p}%`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 12, tujuan: ['Membedakan volume tidal, cadangan, dan residu', 'Menghitung kapasitas vital, kapasitas total, dan ventilasi'],
  langkah: [
    langkah('Lomba meniup balon',
      bicara(['box', 'Balonku lebih besar dari balonmu. Aku menarik napas dalam sekali!', 'senang'], ['bot', 'Kamu memakai cadanganmu. Napas biasa hanya memakai sebagian kecil paru-paru.']),
      cek('Napas biasa saat duduk memasukkan kira-kira…', ['Setengah liter udara', 'Lima liter udara', 'Satu sendok udara'], 'Itulah **volume tidal**.', 'Kira-kira sebotol kecil air minum.')),
    langkah('Alat pengukur napas',
      alat('Spirometer', 'Coba ketiga cara bernapas.', { misi: { teks: 'Lihat ketiga volumenya.', hasil: 'Biasa 450 mL, tambahan tarik 2.550 mL, tambahan buang 1.000 mL. Sisanya selalu tertinggal.' } })),
    langkah('Nama-namanya',
      tabel([['Nama', 'Artinya'], ['Volume tidal (VT)', 'keluar masuk saat napas biasa'], ['Cadangan inspirasi (VCI)', 'tambahan kalau menarik kuat'], ['Cadangan ekspirasi (VCE)', 'tambahan kalau membuang kuat'], ['Volume residu (VR)', 'selalu tersisa di paru']]),
      cek('Paru-paru tidak pernah kosong, karena ada…', ['Volume residu', 'Volume tidal', 'Cadangan inspirasi'], 'Sisa udara ini menjaga alveolus tidak mengempis.', 'Residu artinya sisa.')),
    langkah('Kapasitas vital',
      rumus('KV = VT + VCI + VCE', ['KV', 'kapasitas vital', 'mL'], ['VT', 'volume tidal', 'mL'], ['VCI', 'cadangan inspirasi', 'mL'], ['VCE', 'cadangan ekspirasi', 'mL']),
      contoh('Dari alat tadi', 'VT 450 mL, VCI 2.550 mL, dan VCE 1.000 mL. Berapa kapasitas vitalnya?', [['KV = VT + VCI + VCE', 'KV = 450 + 2.550 + 1.000 = 4.000 mL']], '4.000 mL'),
      cekAngka('VT 400 mL, VCI 2.300 mL, VCE 900 mL. Berapa kapasitas vitalnya?', 3600, 'mL', '400 + 2.300 + 900 = 3.600.', 'Jumlahkan ketiganya.', 'KV = 400 + 2.300 + 900 = 3.600 mL')),
    langkah('Kapasitas total',
      rumus('KT = KV + VR', ['KT', 'kapasitas total', 'mL'], ['VR', 'volume residu', 'mL']),
      cekAngka('KV 3.600 mL dan VR 1.050 mL. Berapa kapasitas totalnya?', 4650, 'mL', '3.600 + 1.050 = 4.650.', 'Tambahkan udara yang selalu tersisa.', 'KT = 3.600 + 1.050 = 4.650 mL')),
    langkah('Udara dalam satu menit',
      teks('**Ventilasi** adalah volume udara yang dihirup dalam satu menit.'),
      rumus('V = f × VT', ['V', 'ventilasi', 'mL/menit'], ['f', 'frekuensi napas', 'kali/menit'], ['VT', 'volume tidal', 'mL']),
      cekAngka('Frekuensi napas 18 kali/menit dan volume tidalnya 400 mL. Berapa ventilasinya?', 7200, 'mL/menit', '18 × 400 = 7.200.', 'Kalikan banyak napas dengan isi tiap napas.', 'V = f × VT\nV = 18 × 400 = 7.200 mL/menit')),
    langkah('Apa yang memengaruhinya?',
      cekLain({ ...semua('', 1, 'Pilih semua yang memengaruhi kapasitas vital.', ['Tinggi badan', 'Latihan olahraga', 'Kebiasaan merokok'], ['Warna rambut'], 'Umur dan jenis kelamin juga berpengaruh.'), ya: 'Orang yang rajin berenang dan berlari cenderung lebih besar.', tidak: 'Tiga di antaranya berpengaruh.' }),
      awas('Asap rokok merusak dinding alveolus. Yang sudah rusak tidak pulih kembali.')),
    langkah('Ringkasan',
      catat('**KV = VT + VCI + VCE**', '**KT = KV + VR**', '**V = f × VT**', 'Volume residu selalu tersisa, jadi paru-paru tidak pernah kosong.'))
  ],
  latihan: [
    isi('p3a', 1, 'VT 480 mL, VCI 2.700 mL, dan VCE 1.020 mL. Berapa kapasitas vitalnya?', 4200, 'mL', ['mL/menit', '%'], 'KV = VT + VCI + VCE\nKV = 480 + 2.700 + 1.020 = 4.200 mL'),
    isi('p3b', 1, 'Kapasitas vital 3.900 mL dan volume residunya 1.150 mL. Berapa kapasitas totalnya?', 5050, 'mL', ['mL/menit', '%'], 'KT = KV + VR\nKT = 3.900 + 1.150 = 5.050 mL'),
    isi('p3c', 1, 'Frekuensi napas 22 kali/menit dan volume tidal 420 mL. Berapa ventilasinya?', 9240, 'mL/menit', ['mL', '%'], 'V = f × VT\nV = 22 × 420 = 9.240 mL/menit'),
    pasang('p3d', 1, 'Pasangkan nama dengan artinya.', [['Volume tidal', 'napas biasa'], ['Cadangan inspirasi', 'tambahan saat menarik kuat'], ['Volume residu', 'selalu tersisa']], 'Ketiganya bersama cadangan ekspirasi membentuk kapasitas total.'),
    bs('p3e', 1, 'Dengan membuang napas sekuat-kuatnya, paru-paru menjadi kosong.', false, 'Masih tersisa volume residu, sekitar satu liter lebih.'),
    isi('p3f', 2, 'Kapasitas vital 4.100 mL, VT 500 mL, dan VCE 1.050 mL. Berapa cadangan inspirasinya?', 2550, 'mL', ['mL/menit', '%'], 'VCI = KV − VT − VCE\nVCI = 4.100 − 500 − 1.050 = 2.550 mL'),
    isi('p3g', 2, 'Ventilasi seseorang 8.100 mL/menit dan frekuensi napasnya 18 kali/menit. Berapa volume tidalnya?', 450, 'mL', ['mL/menit', 'kali/menit'], 'VT = V / f\nVT = 8.100 / 18 = 450 mL'),
    pg('p3h', 2, 'Kapasitas vital siapa yang paling besar?', ['Salma', 'Ridho', 'Fatih', 'Sama semua'], 'Ridho 450 + 2.500 + 950 = 3.900 mL\nSalma 400 + 2.800 + 1.000 = 4.200 mL\nFatih 500 + 2.400 + 1.100 = 4.000 mL', { tabel: [['Nama', 'VT', 'VCI', 'VCE'], ['Ridho', '450', '2.500', '950'], ['Salma', '400', '2.800', '1.000'], ['Fatih', '500', '2.400', '1.100']], tabelPolos: true }),
    pg('p3i', 1, 'Meniup lilin sekuat mungkin sesudah napas biasa memakai…', ['Cadangan ekspirasi', 'Cadangan inspirasi', 'Volume residu', 'Kapasitas total'], 'Ekspirasi artinya membuang napas.'),
    isi('p3j', 3, 'Volume tidal 500 mL, tetapi 150 mL di antaranya hanya sampai di saluran napas. Berapa mL udara segar yang sampai di alveolus dalam 1 menit, kalau frekuensinya 17 kali/menit?', 5950, 'mL', ['%', 'kali/menit'], 'udara segar tiap napas = 500 − 150 = 350 mL\nudara segar tiap menit = 17 × 350 = 5.950 mL'),
    semua('p3k', 2, 'Pilih semua yang benar tentang atlet renang yang rajin berlatih.', ['Kapasitas vitalnya cenderung besar', 'Napasnya saat istirahat cenderung lambat', 'Otot pernapasannya kuat'], ['Paru-parunya tidak punya volume residu'], 'Semua orang punya volume residu.'),
    baru('p3l', 1, r => { const a = r(35, 60) * 10, c = r(20, 32) * 100, d = r(16, 24) * 50; return isi('p3l', 1, `VT ${a} mL, VCI ${angka(c)} mL, dan VCE ${angka(d)} mL. Berapa kapasitas vitalnya?`, a + c + d, 'mL', ['mL/menit', '%'], `KV = ${a} + ${angka(c)} + ${angka(d)} = ${angka(a + c + d)} mL`); }),
    baru('p3m', 1, r => { const { f, v } = bukan(r, r => ({ f: r(12, 40), v: r(35, 60) * 10 }), ({ f, v }) => (v === 500 && [14, 16, 20].includes(f)) || (v === 450 && f === 20) || (v === 420 && f === 22) || (v === 400 && f === 18) || (v === 480 && f === 15)); return isi('p3m', 1, `Frekuensi napas ${f} kali/menit dan volume tidal ${v} mL. Berapa ventilasinya?`, f * v, 'mL/menit', ['mL', '%'], `V = f × VT\nV = ${f} × ${v} = ${angka(f * v)} mL/menit`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 12, tujuan: ['Menjelaskan tiga tahap pembentukan urine', 'Membaca hasil tes urine'],
  langkah: [
    langkah('Pabrik penyaring',
      bicara(['box', 'Aku minum air putih. Kok keluarnya kuning?', 'biasa'], ['bot', 'Ginjalmu menitipkan sampah di dalamnya. Tugasnya menyaring seluruh darahmu berkali-kali sehari.']),
      teks('**Ekskresi** adalah membuang sisa metabolisme. Organnya **ginjal, kulit, paru-paru, dan hati**.'),
      cek('Buang air besar bukan ekskresi, karena feses adalah…', ['Sisa makanan yang tidak dicerna', 'Sisa metabolisme sel', 'Hasil saringan darah'], 'Membuang sisa pencernaan disebut **defekasi**.', 'Apakah feses pernah masuk ke dalam sel tubuh?')),
    langkah('Di dalam ginjal',
      tabel([['Tahap', 'Tempat', 'Hasilnya'], ['Filtrasi', 'glomerulus', 'urine primer'], ['Reabsorpsi', 'tubulus proksimal', 'urine sekunder'], ['Augmentasi', 'tubulus distal', 'urine sesungguhnya']]),
      alat('SaringGinjal', 'Geser tahapnya. Hitung butir mana yang berpindah.', { misi: { teks: 'Lihat ketiga tahapnya.', hasil: 'Protein tidak pernah lewat. Glukosa diserap kembali semuanya. Urea dibuang.' } })),
    langkah('Jalan keluarnya',
      cekLain({ ...urut('', 1, 'Urutkan jalan urine.', ['Ginjal', 'Ureter', 'Kandung kemih', 'Uretra'], 'Ginjal, ureter, kandung kemih, uretra.'), ya: 'Kandung kemih menampungnya sampai penuh.', tidak: 'Ureter menghubungkan ginjal dengan kandung kemih.' })),
    langkah('Tes urine',
      tabel([['Yang diuji', 'Alatnya', 'Kalau positif'], ['Glukosa', 'Benedict, dipanaskan', 'biru menjadi hijau sampai merah bata'], ['Protein', 'Biuret', 'biru menjadi ungu'], ['Klorida', 'perak nitrat', 'endapan putih']]),
      cek('Urine seseorang berubah ungu saat ditetesi Biuret. Dugaannya, yang terganggu adalah tahap…', ['Filtrasi', 'Reabsorpsi', 'Augmentasi'], 'Protein seharusnya tertahan di glomerulus. Hasil ini perlu diperiksa ulang oleh dokter.', 'Di tahap mana protein seharusnya tertahan?')),
    langkah('Menghitung ureanya',
      contoh('Isi urine', 'Seseorang mengeluarkan 1.200 g urine sehari. Kadar ureanya 2,5%. Berapa massa ureanya?', [['massa urea = kadar × massa urine', 'massa urea = 2,5% × 1.200 = 30 g']], '30 g'),
      cekAngka('Dari 1.400 g urine, 95% adalah air. Berapa massa airnya?', 1330, 'g', '0,95 × 1.400 = 1.330.', 'Ubah 95% menjadi 0,95.', 'massa air = 95% × 1.400 = 1.330 g')),
    langkah('Hampir semua diserap kembali',
      cekAngka('Ginjal menyaring 160 L sehari, tetapi urinenya hanya 1,6 L. Berapa persen yang menjadi urine?', 1, '%', '1,6 / 160 = 0,01. Yang 99% diserap kembali.', 'Bagi volume urine dengan volume yang disaring.', 'persen urine = 1,6 / 160 × 100% = 1%'),
      ingat('Kalau tidak ada reabsorpsi, kita harus minum lebih dari 150 L sehari.')),
    langkah('Merawat ginjal',
      teks('**Batu ginjal** terbentuk dari garam mineral yang mengendap. Minum cukup dan tidak menahan buang air kecil membantu mencegahnya.'),
      cek('Warna urine pagi kuning tua. Yang sebaiknya dilakukan lebih dulu…', ['Minum air putih yang cukup', 'Mengurangi minum', 'Minum obat apa saja'], 'Biasanya warnanya kembali kuning muda. Kalau tetap gelap atau merah, periksakan.', 'Kuning tua biasanya tanda kurang apa?')),
    langkah('Ringkasan',
      catat('**Filtrasi** menyaring, **reabsorpsi** mengambil kembali, **augmentasi** menambah zat sisa.', 'Urine sehat tidak mengandung glukosa dan protein.', 'Benedict untuk **glukosa**, Biuret untuk **protein**.', 'Ginjal, ureter, kandung kemih, uretra.'))
  ],
  latihan: [
    pasang('p4a', 1, 'Pasangkan tahap dengan yang terjadi.', [['Filtrasi', 'darah disaring'], ['Reabsorpsi', 'zat berguna diserap kembali'], ['Augmentasi', 'zat sisa ditambahkan']], 'Urutannya sama dengan urutan di tabel.'),
    isi('p4b', 1, 'Urine 1.300 g mengandung urea 2%. Berapa massa ureanya?', 26, 'g', ['%', 'L'], 'massa urea = 2% × 1.300 = 26 g'),
    pg('p4c', 1, 'Zat yang seharusnya diserap kembali seluruhnya oleh ginjal adalah…', ['Glukosa', 'Urea', 'Asam urat', 'Garam'], 'Karena itu urine sehat tidak manis.'),
    bs('p4d', 1, 'Urine primer masih mengandung glukosa.', true, 'Urine primer belum melewati tahap reabsorpsi.'),
    pg('p4e', 2, 'Tiga urine dites dengan Benedict dan Biuret. Mana yang diduga mengandung protein tetapi tidak mengandung glukosa?', ['Q', 'P', 'R', 'P dan R'], 'Biuret ungu berarti ada protein. Benedict tetap biru berarti tidak ada glukosa.', { tabel: [['Urine', 'Benedict', 'Biuret'], ['P', 'merah bata', 'biru'], ['Q', 'biru', 'ungu'], ['R', 'biru', 'biru']], tabelPolos: true }),
    pg('p4f', 2, 'Urine yang positif mengandung glukosa paling mungkin berkaitan dengan…', ['Diabetes melitus', 'Asma', 'Anemia', 'Sembelit'], 'Kadar gula darah yang terlalu tinggi tidak semuanya bisa diserap kembali. Kepastiannya dari pemeriksaan dokter.'),
    isi('p4g', 2, 'Ginjal menyaring 175 L sehari dan urinenya 1,4 L. Berapa liter yang diserap kembali?', 173.6, 'L', ['%', 'g'], 'yang diserap kembali = 175 − 1,4 = 173,6 L'),
    urut('p4h', 1, 'Urutkan terbentuknya urine.', ['Urine primer', 'Urine sekunder', 'Urine sesungguhnya'], 'Hasil filtrasi, reabsorpsi, lalu augmentasi.'),
    semua('p4i', 1, 'Pilih semua yang termasuk ekskresi.', ['Mengeluarkan urine', 'Mengeluarkan CO₂ lewat napas', 'Berkeringat'], ['Buang air besar'], 'Buang air besar adalah defekasi, membuang sisa pencernaan.'),
    isi('p4j', 3, 'Dari 180 mL darah yang masuk ke ginjal tiap 10 s, 20% cairannya tersaring. Berapa mL yang tersaring dalam 1 menit?', 216, 'mL', ['L', '%'], 'tersaring tiap 10 s = 20% × 180 = 36 mL\ntersaring tiap menit = 36 × 6 = 216 mL'),
    pg('p4k', 3, 'Seseorang tidak minum seharian dan berkeringat banyak. Urinenya sedikit dan pekat, karena…', ['Ginjal menyerap kembali lebih banyak air', 'Ginjal berhenti menyaring', 'Ureanya hilang lewat keringat seluruhnya', 'Kandung kemihnya mengecil'], 'Tubuh menghemat air, sementara urea tetap harus dibuang.'),
    baru('p4l', 1, r => { const { m, k } = bukan(r, r => ({ m: r(10, 20) * 100, k: pilih(r, [1.5, 2, 2.5, 3]) }), ({ m, k }) => (m === 1500 && k === 2) || (m === 1300 && k === 2)); return isi('p4l', 1, `Urine ${angka(m)} g mengandung urea ${angka(k)}%. Berapa massa ureanya?`, b(m * k / 100), 'g', ['%', 'L'], `massa urea = ${angka(k)}% × ${angka(m)} = ${angka(b(m * k / 100))} g`); }),
    baru('p4m', 1, r => { const s = bukan(r, r => r(150, 190), x => [160, 170, 175, 180].includes(x)), u = r(11, 20) / 10; return isi('p4m', 1, `Ginjal menyaring ${s} L sehari dan urinenya ${angka(u)} L. Berapa liter yang diserap kembali?`, b(s - u), 'L', ['%', 'g'], `yang diserap kembali = ${s} − ${angka(u)} = ${angka(b(s - u))} L`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 11, tujuan: ['Menjelaskan peran kulit, hati, dan paru-paru dalam ekskresi', 'Menghitung neraca air tubuh'],
  langkah: [
    langkah('Kulit bukan hanya bungkus',
      bicara(['box', 'Upacara tadi keringatku sampai menetes. Tubuhku bocor!', 'sedih'], ['bot', 'Itu pendinginmu. Kalau tidak berkeringat, suhu tubuhmu naik terus.']),
      teks('**Kelenjar keringat** mengambil air, garam, dan sedikit urea dari darah. Saat menguap, keringat membawa kalor dari kulit.'),
      cek('Keringat mendinginkan tubuh karena…', ['Penguapan memerlukan kalor dari kulit', 'Keringat keluar dalam keadaan dingin', 'Garamnya dingin'], 'Karena itu kipas angin terasa sejuk: keringatnya lebih cepat menguap.', 'Ingat pelajaran perubahan wujud: menguap menyerap apa?')),
    langkah('Hati membuang racun',
      teks('**Hati** mengubah amonia yang beracun menjadi **urea**. Hati juga merombak sel darah merah tua. Hasilnya zat warna **bilirubin** di empedu.'),
      cek('Mata dan kulit tampak kuning pada penyakit kuning, karena…', ['Bilirubin menumpuk di darah', 'Terlalu banyak makan wortel', 'Ureanya habis'], 'Itu tanda hati atau saluran empedunya terganggu, jadi harus diperiksa.', 'Zat warna apa yang dibuat hati?')),
    langkah('Siapa membuang apa?',
      alat('Pilah', 'Zat ini terutama dibuang lewat organ apa?', { sebut: 'Zat', kotak: ['Paru-paru', 'Ginjal', 'Kulit', 'Hati'], isi: [
        ['CO₂', 0, 'Dibuang tiap kali kita membuang napas.'],
        ['Urea dalam urine', 1, 'Disaring dari darah.'],
        ['Keringat', 2, 'Berisi air, garam, dan sedikit urea.'],
        ['Zat warna empedu', 3, 'Berasal dari sel darah merah tua.'],
        ['Uap air di embusan napas', 0, 'Terlihat saat kita mengembus cermin.']
      ], misi: { teks: 'Cocokkan kelima zat.', hasil: 'Empat organ bekerja sama membuang sisa metabolisme.' } })),
    langkah('Neraca air',
      teks('Air yang masuk harus sama dengan yang keluar. Selain keringat dan urine, air keluar lewat napas dan feses.'),
      alat('NeracaAir', 'Atur air minum dan keringatnya sampai seimbang.', { misi: { teks: 'Keringat 1.500 mL sesudah olahraga. Minumlah sampai neracanya seimbang.', hasil: 'Tubuh perlu paling sedikit 1.550 mL air minum hari itu, supaya ginjal tetap bisa membuang urea.' } })),
    langkah('Menghitungnya',
      contoh('Hari yang terik', 'Air masuk 2.900 mL. Keluar lewat keringat 900 mL, napas 350 mL, dan feses 100 mL. Berapa urinenya kalau seimbang?', [['urine = masuk − keringat − napas − feses', 'urine = 2.900 − 900 − 350 − 100 = 1.550 mL']], '1.550 mL'),
      cekAngka('Air keluar 2.450 mL. Air dari makanan 850 mL. Berapa yang harus diminum supaya seimbang?', 1600, 'mL', '2.450 − 850 = 1.600.', 'Yang masuk harus sama dengan yang keluar.', 'air minum = 2.450 − 850 = 1.600 mL')),
    langkah('Merawat organ ekskresi',
      cekLain({ ...semua('', 1, 'Pilih semua kebiasaan yang merawat organ ekskresi.', ['Minum cukup air', 'Tidak menahan buang air kecil', 'Mandi sesudah berkeringat'], ['Minum obat tanpa aturan'], 'Obat dirombak hati dan dibuang ginjal, jadi harus sesuai aturan.'), ya: 'Sederhana, tetapi berlaku seumur hidup.', tidak: 'Tiga di antaranya baik. Satu lagi memberatkan hati dan ginjal.' }),
      awas('Obat penurun nyeri dan panas pun punya batas. Ikuti aturan di kemasan atau petugas kesehatan.')),
    langkah('Ringkasan',
      catat('**Kulit** membuang keringat dan mendinginkan tubuh.', '**Hati** mengubah amonia menjadi urea dan menghasilkan bilirubin.', '**Paru-paru** membuang CO₂ dan uap air.', 'Neraca air: **air masuk = air keluar**.'))
  ],
  latihan: [
    pasang('p5a', 1, 'Pasangkan organ dengan yang dibuangnya.', [['Paru-paru', 'CO₂'], ['Ginjal', 'urine'], ['Kulit', 'keringat'], ['Hati', 'empedu']], 'Keempatnya organ ekskresi.'),
    isi('p5b', 1, 'Air masuk 2.700 mL. Keluar lewat keringat 650 mL, napas 380 mL, dan feses 120 mL. Berapa urinenya kalau seimbang?', 1550, 'mL', ['%', 'g'], 'urine = 2.700 − 650 − 380 − 120 = 1.550 mL'),
    pg('p5c', 1, 'Organ yang mengubah amonia menjadi urea adalah…', ['Hati', 'Ginjal', 'Kulit', 'Paru-paru'], 'Ginjal hanya membuangnya.'),
    bs('p5d', 1, 'Pada hari yang panas, urine kita biasanya lebih banyak.', false, 'Air banyak keluar sebagai keringat, jadi urinenya lebih sedikit.'),
    isi('p5e', 2, 'Dari 2.500 mL air yang keluar, 1.400 mL berupa urine. Berapa persen?', 56, '%', ['mL', 'g'], 'persen = 1.400 / 2.500 × 100% = 56%'),
    semua('p5f', 1, 'Pilih semua isi keringat.', ['Air', 'Garam', 'Sedikit urea'], ['Glukosa dalam jumlah besar'], 'Karena mengandung garam, keringat terasa asin.'),
    pg('p5g', 2, 'Sesudah berolahraga lama, Nadhif kehilangan 1.200 mL keringat. Cara mengganti yang paling baik…', ['Minum sedikit-sedikit tetapi sering', 'Tidak minum sampai besok', 'Minum minuman bersoda sebanyak-banyaknya', 'Hanya membasahi wajah'], 'Tubuh menyerap air sedikit demi sedikit.'),
    urut('p5h', 2, 'Urutkan perjalanan urea.', ['Protein dirombak sel', 'Hati mengubah amonia menjadi urea', 'Darah membawa urea ke ginjal', 'Urea keluar bersama urine'], 'Hati membuat, darah mengantar, ginjal membuang.'),
    pg('p5i', 2, 'Kipas angin membuat tubuh yang berkeringat terasa sejuk, karena…', ['Keringatnya lebih cepat menguap', 'Udaranya menjadi lebih dingin', 'Keringatnya berhenti', 'Kulitnya menutup'], 'Suhu ruangannya tetap sama. Yang bertambah cepat penguapannya.'),
    isi('p5j', 3, 'Penguapan 1 g keringat menyerap 2.400 J kalor. Berapa kJ yang diserap 250 g keringat?', 600, 'kJ', ['g', 'mL'], 'Q = 250 × 2.400 = 600.000 J\n600.000 J = 600 kJ'),
    pg('p5k', 3, 'Pada data berikut, siapa yang kekurangan air?', ['Dimas', 'Ulfa', 'Bagas', 'Tidak ada'], 'Dimas masuk 1.900 mL dan keluar 2.350 mL, jadi kurang 450 mL.', { tabel: [['Nama', 'Masuk (mL)', 'Keluar (mL)'], ['Ulfa', '2.400', '2.400'], ['Dimas', '1.900', '2.350'], ['Bagas', '2.600', '2.550']], tabelPolos: true }),
    baru('p5l', 1, r => { const k = r(6, 14) * 50, n = r(7, 9) * 50, f = r(2, 3) * 50 + 20, u = r(22, 34) * 50, m = k + n + f + u; return isi('p5l', 1, `Air masuk ${angka(m)} mL. Keluar lewat keringat ${k} mL, napas ${n} mL, dan feses ${f} mL. Berapa urinenya kalau seimbang?`, u, 'mL', ['%', 'g'], `urine = ${angka(m)} − ${k} − ${n} − ${f} = ${angka(u)} mL`); }),
    baru('p5m', 1, r => { const { t, p } = bukan(r, r => ({ t: pilih(r, [2000, 2400, 2500, 3000]), p: r(8, 13) * 5 }), ({ t, p }) => t * p / 100 === 1500), u = t * p / 100; return isi('p5m', 1, `Dari ${angka(t)} mL air yang keluar, ${angka(u)} mL berupa urine. Berapa persen?`, p, '%', ['mL', 'g'], `persen = ${angka(u)} / ${angka(t)} × 100% = ${p}%`); })
  ]
};

// ═══ Pertemuan 6 ═══
const P6 = {
  menit: 12, tujuan: ['Menghubungkan gangguan pernapasan dan ekskresi dengan penyebabnya', 'Menjelaskan dampak rokok dengan data', 'Menyusun kebiasaan sehat beserta alasannya'],
  langkah: [
    langkah('Asap di sore hari',
      bicara(['box', 'Tetangga membakar sampah. Dadaku jadi sesak!', 'sedih'], ['bot', 'Masuk dulu dan tutup jendelanya. Asap membuat saluran napas meradang.']),
      cek('Saluran napas yang meradang menjadi…', ['Bengkak dan menyempit', 'Lebih lebar', 'Lebih pendek'], 'Lendirnya juga bertambah, jadi udaranya makin susah lewat.', 'Bayangkan hidungmu saat pilek.')),
    langkah('Sedikit menyempit, sangat terasa',
      alat('SaluranNapas', 'Kecilkan diameternya dan lihat luas jalan udaranya.', { misi: { teks: 'Buat diameternya setengah dari semula.', hasil: 'Diameternya setengah, luas jalannya tinggal seperempat. Karena itu sesaknya sangat terasa.' } }),
      cek('Pada asma, yang menyempit adalah…', ['Bronkus dan cabang-cabangnya', 'Lubang hidung', 'Kerongkongan'], 'Kerongkongan itu jalan makanan.', 'Saluran mana yang membawa udara ke paru-paru?')),
    langkah('Kenali gangguannya',
      tabel([['Gangguan', 'Yang terjadi', 'Penyebab'], ['Asma', 'bronkus menyempit saat kambuh', 'debu, asap, udara dingin'], ['Emfisema', 'dinding alveolus rusak', 'terutama rokok'], ['Tuberkulosis', 'paru-paru diserang bakteri', 'menular lewat udara'], ['Batu ginjal', 'zat mengendap menjadi batu', 'antara lain kurang minum'], ['Gagal ginjal', 'saringan ginjal rusak', 'antara lain diabetes dan tekanan darah tinggi']]),
      alat('Pilah', 'Bagian mana yang terganggu?', { sebut: 'Gangguan', kotak: ['Saluran napas', 'Alveolus', 'Ginjal dan saluran kemih'], isi: [
        ['Asma', 0, 'Bronkus menyempit saat kambuh.'],
        ['Emfisema', 1, 'Dinding alveolus rusak dan tidak pulih lagi.'],
        ['Batu ginjal', 2, 'Endapan bisa menyumbat ureter.'],
        ['Bronkitis', 0, 'Bronkus meradang.'],
        ['Pneumonia', 1, 'Alveolus terisi cairan.'],
        ['Infeksi saluran kemih', 2, 'Bakteri masuk lewat uretra.']
      ], misi: { teks: 'Cocokkan keenam gangguan.', hasil: 'Tahu bagian yang terganggu memudahkan kita menebak gejalanya.' } })),
    langkah('Apa kata data tentang rokok?',
      teks('**Data rekaan** kapasitas vital tiga orang yang umur dan tinggi badannya sama.'),
      tabel([['Batang tiap hari', 'Kapasitas vital'], ['0', '4.800 mL'], ['10', '4.200 mL'], ['20', '3.600 mL']]),
      cekAngka('Berapa persen kapasitas vital orang yang merokok 20 batang lebih kecil daripada yang tidak merokok?', 25, '%', 'Selisihnya 1.200 dari 4.800.', 'Bagi selisihnya dengan yang tidak merokok.', 'persen = (4.800 − 3.600) / 4.800 × 100% = 25%'),
      awas('Orang di dekat perokok ikut menghirup asapnya. Tidak ada jumlah asap rokok yang aman.')),
    langkah('Saat ginjal melemah',
      contoh('Saringan yang rusak', 'Ginjal sehat menyaring 120 mL darah tiap menit. Ginjal Pak Umar hanya 18 mL tiap menit. Berapa persen kemampuannya?', [['persen = {hasil | normal} × 100%', 'persen = 18 / 120 × 100% = 15%']], '15%'),
      cekAngka('Ginjal lain menyaring 30 mL tiap menit. Berapa persen dari 120 mL?', 25, '%', '30 / 120 = 0,25.', 'Bandingkan dengan 120.', 'persen = 30 / 120 × 100% = 25%'),
      teks('Kalau kemampuannya sangat kecil, darahnya dibersihkan dengan mesin **cuci darah** atau ginjalnya diganti lewat transplantasi.')),
    langkah('Menjaga keduanya',
      cekLain({ ...semua('', 1, 'Pilih semua kebiasaan yang menjaga paru-paru dan ginjal.', ['Tidak merokok', 'Minum cukup air', 'Memakai masker saat berdebu'], ['Menahan buang air kecil'], 'Menahan buang air kecil memudahkan bakteri berkembang.'), ya: 'Semua bisa dimulai hari ini.', tidak: 'Tiga di antaranya baik. Satu lagi mengundang infeksi.' }),
      awas('Sesak berat, bibir kebiruan, atau urine berdarah harus segera diperiksa petugas kesehatan. Nomor darurat 119.')),
    langkah('Ringkasan',
      catat('**Asma**: bronkus menyempit. **Emfisema**: alveolus rusak.', '**Batu ginjal**: endapan. **Gagal ginjal**: saringannya rusak.', 'Diameter saluran setengah, luasnya tinggal **seperempat**.', 'Tidak merokok, cukup minum, dan tidak menahan buang air kecil.'))
  ],
  latihan: [
    pasang('p6a', 1, 'Pasangkan gangguan dengan yang terjadi.', [['Asma', 'bronkus menyempit'], ['Emfisema', 'dinding alveolus rusak'], ['Batu ginjal', 'zat mengendap di ginjal'], ['Gagal ginjal', 'saringan ginjal rusak']], 'Dua gangguan pernapasan dan dua gangguan ekskresi.'),
    pg('p6b', 1, 'Tuberkulosis menular lewat…', ['Udara saat penderita batuk', 'Berjabat tangan', 'Air minum yang jernih', 'Keturunan'], 'Bakterinya melayang bersama percikan batuk. Pengobatannya harus sampai tuntas.'),
    bs('p6c', 1, 'Asma menular kalau kita duduk di dekat penderitanya.', false, 'Asma bukan penyakit menular. Saluran napasnya terlalu peka.'),
    isi('p6d', 2, 'Kapasitas vital Rafi turun dari 4.000 mL menjadi 3.400 mL karena sering merokok. Berapa persen turunnya?', 15, '%', ['mL', 'L'], 'turun = (4.000 − 3.400) / 4.000 × 100% = 15%'),
    isi('p6e', 2, 'Ginjal sehat menyaring 120 mL tiap menit. Ginjal seorang pasien menyaring 42 mL tiap menit. Berapa persen kemampuannya?', 35, '%', ['mL', 'menit'], 'persen = 42 / 120 × 100% = 35%'),
    semua('p6f', 1, 'Pilih semua yang bisa memicu asma kambuh.', ['Debu', 'Asap', 'Bulu hewan pada orang yang peka'], ['Minum air putih'], 'Pemicunya berbeda pada tiap orang.'),
    pg('p6g', 2, 'Pada emfisema, luas permukaan alveolus berkurang. Akibatnya…', ['Oksigen yang masuk ke darah lebih sedikit', 'Napas menjadi lebih lambat dan dalam', 'Urinenya bertambah', 'Suaranya hilang'], 'Pertukaran gas terjadi di permukaan alveolus.'),
    pg('p6h', 2, 'Data tiga orang ditunjukkan tabel. Siapa yang paling mungkin terkena batu ginjal?', ['Tari', 'Uda', 'Vino', 'Ketiganya sama'], 'Tari paling sedikit minum dan urinenya paling pekat.', { tabel: [['Nama', 'Air minum sehari', 'Warna urine'], ['Tari', '700 mL', 'kuning tua'], ['Uda', '2.000 mL', 'kuning muda'], ['Vino', '1.800 mL', 'kuning muda']], tabelPolos: true }),
    isi('p6i', 3, 'Diameter saluran napas 8 mm menyempit menjadi 4 mm. Luas jalannya tinggal berapa persen dari semula?', 25, '%', ['mm', 'mL'], 'persen = (4 × 4) / (8 × 8) × 100% = 25%'),
    urut('p6j', 2, 'Urutkan cara rokok merusak paru-paru.', ['Asap rokok terhirup', 'Rambut getar di saluran napas rusak', 'Kotoran dan lendir menumpuk', 'Paru-paru lebih mudah terinfeksi'], 'Rambut getar bertugas mendorong kotoran keluar.'),
    isi('p6k', 2, 'Cuci darah dilakukan 3 kali seminggu, tiap kali 5 jam. Berapa jam dalam 4 minggu?', 60, 'jam', ['kali', 'minggu'], 'waktu = 3 × 5 × 4 = 60 jam'),
    baru('p6l', 1, r => { const { n, p } = bukan(r, r => ({ n: pilih(r, [100, 120]), p: r(3, 18) * 5 }), ({ n, p }) => n === 120 && [15, 25, 35].includes(p)), h = n * p / 100; return isi('p6l', 1, `Ginjal sehat menyaring ${n} mL tiap menit. Ginjal seorang pasien menyaring ${h} mL tiap menit. Berapa persen kemampuannya?`, p, '%', ['mL', 'menit'], `persen = ${h} / ${n} × 100% = ${p}%`); }),
    baru('p6m', 2, r => { const { a, p } = bukan(r, r => ({ a: r(9, 13) * 400, p: r(2, 8) * 5 }), ({ a, p }) => (a === 4000 && p === 15) || (a === 4800 && p === 25)), c = a * (100 - p) / 100; return isi('p6m', 2, `Kapasitas vital seorang perokok turun dari ${angka(a)} mL menjadi ${angka(c)} mL. Berapa persen turunnya?`, p, '%', ['mL', 'L'], `turun = (${angka(a)} − ${angka(c)}) / ${angka(a)} × 100% = ${p}%`); })
  ]
};

// ═══ Cek awal dan cek akhir: setara nomor demi nomor ═══
const soalCek = (p, ...a) => ({ ...pg(...a), p });
const cekAwal = [
  soalCek(1, 'a1', 1, 'Saat menarik napas, diafragma…', ['Turun', 'Naik', 'Diam', 'Mengecil'], 'Rongga dada menjadi lebih besar.'),
  soalCek(1, 'a2', 1, 'Pertukaran O₂ dan CO₂ terjadi di…', ['Alveolus', 'Trakea', 'Hidung', 'Laring'], 'Dindingnya satu lapis sel.'),
  soalCek(2, 'a3', 1, 'Dalam 30 s bernapas 8 kali. Frekuensinya…', ['16 kali/menit', '8 kali/menit', '4 kali/menit', '24 kali/menit'], 'f = 8 / 0,5 = 16 kali/menit'),
  soalCek(2, 'a4', 2, 'Napas naik dari 20 menjadi 32 kali/menit. Naiknya…', ['60%', '12%', '37,5%', '160%'], 'kenaikan = (32 − 20) / 20 × 100% = 60%'),
  soalCek(3, 'a5', 2, 'VT 400 mL, VCI 2.500 mL, VCE 800 mL. Kapasitas vitalnya…', ['3.700 mL', '2.900 mL', '3.300 mL', '4.500 mL'], 'KV = 400 + 2.500 + 800 = 3.700 mL'),
  soalCek(3, 'a6', 1, 'Udara yang selalu tersisa di paru-paru disebut…', ['Volume residu', 'Volume tidal', 'Kapasitas vital', 'Cadangan inspirasi'], 'Tidak bisa dikeluarkan walaupun membuang napas sekuatnya.'),
  soalCek(4, 'a7', 1, 'Tahap pertama pembentukan urine adalah…', ['Filtrasi', 'Reabsorpsi', 'Augmentasi', 'Defekasi'], 'Terjadi di glomerulus.'),
  soalCek(4, 'a8', 1, 'Pereaksi untuk menguji glukosa dalam urine adalah…', ['Benedict', 'Biuret', 'Yodium', 'Air kapur'], 'Biru menjadi hijau sampai merah bata kalau ada glukosa.'),
  soalCek(4, 'a9', 2, 'Urine 1.100 g mengandung urea 2%. Massa ureanya…', ['22 g', '2,2 g', '220 g', '55 g'], 'massa urea = 2% × 1.100 = 22 g'),
  soalCek(5, 'a10', 1, 'Organ yang mengeluarkan keringat adalah…', ['Kulit', 'Hati', 'Ginjal', 'Paru-paru'], 'Lewat kelenjar keringat.'),
  soalCek(5, 'a11', 2, 'Air masuk 2.300 mL dan air keluar selain urine 900 mL. Urinenya kalau seimbang…', ['1.400 mL', '3.200 mL', '900 mL', '2.300 mL'], 'urine = 2.300 − 900 = 1.400 mL'),
  soalCek(6, 'a12', 1, 'Gangguan yang membuat bronkus menyempit saat kambuh adalah…', ['Asma', 'Batu ginjal', 'Emfisema', 'Diabetes'], 'Pemicunya antara lain debu dan asap.'),
  soalCek(6, 'a13', 2, 'Kapasitas vital turun dari 5.000 mL menjadi 4.000 mL. Turunnya…', ['20%', '25%', '80%', '1.000%'], 'turun = (5.000 − 4.000) / 5.000 × 100% = 20%')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Saat membuang napas, rongga dada…', ['Mengecil', 'Membesar', 'Tetap', 'Menghilang'], 'Diafragma naik dan tulang rusuk turun.'),
  soalCek(1, 'b2', 1, 'Pita suara terletak di…', ['Laring', 'Faring', 'Bronkus', 'Alveolus'], 'Laring disebut juga pangkal tenggorok.'),
  soalCek(2, 'b3', 1, 'Dalam 30 s bernapas 11 kali. Frekuensinya…', ['22 kali/menit', '11 kali/menit', '5,5 kali/menit', '33 kali/menit'], 'f = 11 / 0,5 = 22 kali/menit'),
  soalCek(2, 'b4', 2, 'Napas naik dari 16 menjadi 40 kali/menit. Naiknya…', ['150%', '24%', '60%', '250%'], 'kenaikan = (40 − 16) / 16 × 100% = 150%'),
  soalCek(3, 'b5', 2, 'VT 500 mL, VCI 2.600 mL, VCE 900 mL. Kapasitas vitalnya…', ['4.000 mL', '3.100 mL', '3.500 mL', '5.100 mL'], 'KV = 500 + 2.600 + 900 = 4.000 mL'),
  soalCek(3, 'b6', 1, 'Udara yang keluar masuk saat napas biasa disebut…', ['Volume tidal', 'Volume residu', 'Kapasitas total', 'Cadangan ekspirasi'], 'Kira-kira setengah liter.'),
  soalCek(4, 'b7', 1, 'Glukosa diserap kembali ke darah pada tahap…', ['Reabsorpsi', 'Filtrasi', 'Augmentasi', 'Ekspirasi'], 'Terjadi di tubulus proksimal.'),
  soalCek(4, 'b8', 1, 'Pereaksi untuk menguji protein dalam urine adalah…', ['Biuret', 'Benedict', 'Yodium', 'Air kapur'], 'Biru menjadi ungu kalau ada protein.'),
  soalCek(4, 'b9', 2, 'Urine 1.600 g mengandung urea 2%. Massa ureanya…', ['32 g', '3,2 g', '320 g', '80 g'], 'massa urea = 2% × 1.600 = 32 g'),
  soalCek(5, 'b10', 1, 'Organ yang menghasilkan bilirubin dari sel darah merah tua adalah…', ['Hati', 'Kulit', 'Ginjal', 'Jantung'], 'Bilirubin memberi warna pada empedu.'),
  soalCek(5, 'b11', 2, 'Air masuk 2.800 mL dan air keluar selain urine 1.100 mL. Urinenya kalau seimbang…', ['1.700 mL', '3.900 mL', '1.100 mL', '2.800 mL'], 'urine = 2.800 − 1.100 = 1.700 mL'),
  soalCek(6, 'b12', 1, 'Gangguan yang merusak dinding alveolus adalah…', ['Emfisema', 'Asma', 'Batu ginjal', 'Infeksi saluran kemih'], 'Penyebab utamanya rokok.'),
  soalCek(6, 'b13', 2, 'Kapasitas vital turun dari 4.400 mL menjadi 3.300 mL. Turunnya…', ['25%', '33%', '75%', '1.100%'], 'turun = (4.400 − 3.300) / 4.400 × 100% = 25%')
];

// ═══ Kartu ingat (ditambahkan di belakang kartu topik tubuh) ═══
const kartu = [
  ['Diafragma', 'Otot di bawah paru-paru. Turun saat menarik napas, naik saat membuang.'],
  ['Kenapa udara masuk?', 'Rongga dada membesar, tekanannya lebih kecil daripada di luar.'],
  ['Jalan udara', 'Hidung, faring, laring, trakea, bronkus, alveolus.'],
  ['Laring', 'Tempat pita suara. Ditutup epiglotis saat menelan.'],
  ['Trakea', 'Bercincin tulang rawan supaya selalu terbuka.'],
  ['Frekuensi napas', 'f = n / t. Hitung 30 s, lalu kalikan 2.'],
  ['Napas normal remaja', '12 sampai 20 kali/menit saat tenang.'],
  ['Tanda untuk bernapas cepat', 'Kadar CO₂ di darah naik, bukan O₂ yang habis.'],
  ['Kapasitas vital', 'KV = VT + VCI + VCE'],
  ['Kapasitas total', 'KT = KV + VR'],
  ['Ventilasi', 'V = f × VT. Contoh: 18 × 400 = 7.200 mL/menit.'],
  ['Filtrasi', 'Penyaringan darah di glomerulus. Hasilnya urine primer.'],
  ['Reabsorpsi', 'Zat berguna diserap kembali. Hasilnya urine sekunder.'],
  ['Augmentasi', 'Zat sisa ditambahkan di tubulus distal.'],
  ['Jalan urine', 'Ginjal, ureter, kandung kemih, uretra.'],
  ['Benedict dan Biuret', 'Benedict untuk glukosa, Biuret untuk protein.'],
  ['Hati', 'Mengubah amonia menjadi urea, menghasilkan bilirubin.'],
  ['Keringat', 'Air, garam, sedikit urea. Mendinginkan tubuh saat menguap.'],
  ['Ekskresi dan defekasi', 'Ekskresi membuang sisa metabolisme, defekasi sisa pencernaan.'],
  ['Neraca air', 'Air yang masuk sama dengan air yang keluar.'],
  ['Asma', 'Bronkus menyempit saat kambuh. Tidak menular.'],
  ['Emfisema', 'Dinding alveolus rusak, terutama karena rokok.'],
  ['Batu ginjal', 'Zat dalam urine mengendap. Cegah dengan cukup minum.'],
  ['Cuci darah', 'Mesin yang menyaring darah saat ginjal tidak mampu lagi.'],
  ['Saluran menyempit', 'Diameternya setengah, luas jalannya tinggal seperempat.']
];

// ═══ Tanya Bot: pilihan pertama selalu yang benar, urutannya diacak saat ditampilkan ═══
const tanya = [
  { tanya: 'Dada membesar karena udara masuk, kan?', alur: [
    { bot: 'Tutup hidung dan mulutmu, lalu coba besarkan dada. Bisa sedikit?', opsi: ['Bisa', 'Tidak bisa sama sekali'], ya: 'Padahal udaranya tidak masuk.', tidak: 'Coba lagi pelan-pelan. Dadamu tetap bergerak sedikit.' },
    { bot: 'Jadi yang terjadi lebih dulu…', opsi: ['Dada membesar', 'Udara masuk'], ya: 'Lalu tekanannya turun dan udara mengalir masuk.', tidak: 'Tadi dadanya bergerak tanpa udara baru.' }
  ], tutup: 'Otot membesarkan rongga dada, tekanan di paru turun, barulah udara mengalir masuk.' },
  { tanya: 'Kenapa kita menguap?', alur: [
    { bot: 'Kamu paling sering menguap saat…', opsi: ['Mengantuk atau bosan', 'Berlari'], ya: 'Dan bisa menular.', tidak: 'Pelari jarang menguap.' },
    { bot: 'Dulu orang mengira menguap karena kurang O₂. Kalau benar, pelari harusnya…', opsi: ['Sering menguap', 'Tidak pernah menguap'], ya: 'Kenyataannya tidak. Jadi dugaan itu lemah.', tidak: 'Pelari memerlukan banyak O₂, kan?' }
  ], tutup: 'Penyebab pastinya belum disepakati. Dugaan yang banyak diteliti: membantu otak tetap waspada dan mendinginkannya.' },
  { tanya: 'Bisa tidak berhenti bernapas dengan sengaja?', alur: [
    { bot: 'Sesudah beberapa saat menahan napas, dorongan untuk bernapas menjadi…', opsi: ['Makin kuat', 'Hilang'], ya: 'CO₂ di darahmu menumpuk.', tidak: 'Ingat terakhir kali kamu mencobanya sebentar.' },
    { bot: 'Yang akhirnya memaksamu bernapas adalah…', opsi: ['Otak', 'Hidung'], ya: 'Bagian yang bekerja otomatis.', tidak: 'Pusat pengaturnya di kepala.' }
  ], tutup: 'Tidak bisa. Otak memaksa kita bernapas saat CO₂ naik. Lomba menahan napas di air berbahaya, jadi jangan dilakukan.' },
  { tanya: 'Cegukan itu apa?', alur: [
    { bot: 'Saat cegukan, bagian yang tersentak adalah…', opsi: ['Diafragma', 'Lengan'], ya: 'Ia mengerut tiba-tiba.', tidak: 'Rasakan di bawah dadamu.' },
    { bot: 'Bunyi "hik" berasal dari udara yang mendadak tertahan di…', opsi: ['Laring', 'Lambung'], ya: 'Pita suaranya menutup cepat.', tidak: 'Tempat bunyi dibuat di mana?' }
  ], tutup: 'Diafragma mengerut tanpa disengaja, lalu pita suara menutup mendadak. Biasanya hilang sendiri.' },
  { tanya: 'Kenapa urine kadang bening, kadang kuning tua?', alur: [
    { bot: 'Sirup dituangi banyak air. Warnanya…', opsi: ['Memudar', 'Makin pekat'], ya: 'Zat warnanya sama, airnya lebih banyak.', tidak: 'Bayangkan es sirup yang kebanyakan air.' },
    { bot: 'Jadi kalau urinemu kuning tua, biasanya kamu…', opsi: ['Kurang minum', 'Kebanyakan minum'], ya: 'Tubuhmu sedang menghemat air.', tidak: 'Airnya sedikit, jadi warnanya pekat.' }
  ], tutup: 'Zat warnanya hampir tetap tiap hari. Yang berubah banyak airnya. Vitamin tertentu juga bisa membuatnya kuning terang.' },
  { tanya: 'Kenapa glukosa disaring keluar, lalu diambil lagi?', alur: [
    { bot: 'Kamu mengosongkan seluruh isi tas untuk membuang sampahnya. Bukunya…', opsi: ['Dimasukkan lagi', 'Ikut dibuang'], ya: 'Yang tertinggal hanya sampahnya.', tidak: 'Sayang bukunya.' },
    { bot: 'Di ginjal, yang seperti buku adalah…', opsi: ['Glukosa', 'Urea'], ya: 'Masih berguna, jadi diserap kembali.', tidak: 'Urea itulah sampahnya.' }
  ], tutup: 'Saringan ginjal memilih menurut ukuran, bukan manfaat. Yang kecil lewat semua, lalu yang berguna diambil lagi.' },
  { tanya: 'Apa bedanya ureter dan uretra?', alur: [
    { bot: 'Dari ginjal, urine mengalir dulu ke kandung kemih lewat…', opsi: ['Ureter', 'Uretra'], ya: 'Jumlahnya dua, satu dari tiap ginjal.', tidak: 'Yang ini di bagian atas.' },
    { bot: 'Dari kandung kemih ke luar tubuh lewat…', opsi: ['Uretra', 'Ureter'], ya: 'Jumlahnya satu.', tidak: 'Tinggal yang satu lagi.' }
  ], tutup: 'Ureter: ginjal ke kandung kemih. Uretra: kandung kemih ke luar. Cara ingat: menurut abjad, ureter lebih dulu daripada uretra.' },
  { tanya: 'Kapasitas vital dan kapasitas total bedanya apa?', alur: [
    { bot: 'Sesudah membuang napas sekuatnya, paru-parumu…', opsi: ['Masih berisi udara', 'Kosong'], ya: 'Itu volume residu.', tidak: 'Kalau kosong, alveolusnya mengempis.' },
    { bot: 'Kapasitas yang ikut menghitung sisa itu adalah…', opsi: ['Kapasitas total', 'Kapasitas vital'], ya: 'KT = KV + VR.', tidak: 'Yang vital hanya udara yang bisa kamu gerakkan.' }
  ], tutup: 'Kapasitas vital: udara yang bisa keluar masuk. Kapasitas total: ditambah udara yang selalu tersisa.' },
  { tanya: 'Kenapa saat dingin jadi sering buang air kecil?', alur: [
    { bot: 'Saat dingin, keringat kita…', opsi: ['Sedikit', 'Banyak'], ya: 'Airnya harus keluar lewat jalan lain.', tidak: 'Kita berkeringat saat panas.' },
    { bot: 'Jalan lain itu adalah…', opsi: ['Ginjal', 'Hati'], ya: 'Jadi urinenya bertambah.', tidak: 'Organ mana yang membuat urine?' }
  ], tutup: 'Keringat berkurang, jadi neraca air dijaga dengan membuang lebih banyak urine. Pembuluh di kulit yang menyempit juga ikut berpengaruh.' },
  { tanya: 'Feses kok bukan ekskresi?', alur: [
    { bot: 'Kulit jagung yang tidak tercerna pernah masuk ke dalam sel?', opsi: ['Tidak pernah', 'Pernah'], ya: 'Ia hanya lewat di saluran cerna.', tidak: 'Ia keluar masih utuh, kan?' },
    { bot: 'Ekskresi membuang sisa dari…', opsi: ['Kerja sel', 'Makanan yang tidak dicerna'], ya: 'Seperti CO₂ dan urea.', tidak: 'Itu namanya defekasi.' }
  ], tutup: 'Ekskresi membuang sisa metabolisme sel. Feses sebagian besar sisa pencernaan, jadi disebut defekasi. Zat warna empedu di dalamnya memang hasil ekskresi hati.' },
  { tanya: 'Kalau berhenti merokok, paru-parunya pulih?', alur: [
    { bot: 'Rambut getar yang lumpuh karena asap. Kalau asapnya berhenti…', opsi: ['Berangsur bekerja lagi', 'Hilang selamanya'], ya: 'Kotorannya mulai bisa didorong keluar.', tidak: 'Sebagian besar masih bisa pulih.' },
    { bot: 'Dinding alveolus yang sudah rusak karena emfisema…', opsi: ['Tidak kembali seperti semula', 'Tumbuh lagi dalam sehari'], ya: 'Karena itu mencegah jauh lebih baik.', tidak: 'Kerusakan itu menetap.' }
  ], tutup: 'Sebagian pulih, sebagian tidak. Rambut getar dan batuknya membaik, tetapi alveolus yang rusak menetap. Makin cepat berhenti, makin banyak yang selamat.' }
];

export default {
  id: 'ipa8-2', pertemuan: [P1, P2, P3, P4, P5, P6], cekAwal, cekAkhir, kartu, tanya,
  alat: { DadaNapas, HitungNapas, Spirometer, SaringGinjal, Pilah, NeracaAir, SaluranNapas }
};
