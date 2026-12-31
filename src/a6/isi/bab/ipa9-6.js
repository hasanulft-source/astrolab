// IPA IX, Bab 6: Isu-Isu Lingkungan. Isi permanen untuk siswa: materi lima pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
import { CadanganEnergi, JejakJalan, LumbungPangan, RumahJentik, SelimutBumi } from '../../alat/lingkungan';
import { Pilah } from '../../alat/ukur';
import { alat, angka, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, ingat, isi, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const bukan = (r, buat, tolak) => { let x; do x = buat(r); while (tolak(x)); return x; };

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 11, tujuan: ['Menjelaskan hubungan lingkungan dengan penyakit', 'Menghitung angka bebas jentik dan membaca data air'],
  langkah: [
    langkah('Nyamuk di gampong',
      bicara(['box', 'Tiga tetanggaku kena demam berdarah minggu ini. Nyamuknya datang dari mana, sih?', 'sedih'], ['bot', 'Mungkin dari ember di belakang rumah. Kita cari jentiknya.']),
      cek('Nyamuk Aedes aegypti bertelur di…', ['Air bersih yang tergenang', 'Air laut', 'Tanah kering'], 'Bak mandi, pot, dan kaleng bekas termasuk tempat kesukaannya.', 'Di mana jentik hidup?')),
    langkah('Lingkungan dan penyakit',
      tabel([['Keadaan lingkungan', 'Penyakit'], ['Air tergenang', 'demam berdarah'], ['Air minum tercemar tinja', 'diare'], ['Asap dan debu', 'ISPA'], ['Banjir bercampur kencing tikus', 'leptospirosis']]),
      cek('Memasak air sampai mendidih terutama mencegah…', ['Diare', 'Demam berdarah', 'ISPA'], 'Kuman di air mati saat direbus.', 'Penyakit mana yang masuk lewat minuman?')),
    langkah('Angka bebas jentik',
      rumus('ABJ = rumah bebas jentik / rumah diperiksa × 100%'),
      alat('RumahJentik', 'Ada 20 rumah. Geser banyak rumah yang sudah melakukan 3M.', { misi: { p: 95, teks: 'Capai angka bebas jentik paling sedikit 95%.', hasil: 'Satu rumah saja yang tersisa sudah membuat angkanya tinggal 95%. Semua harus ikut.' } }),
      ingat('**3M**: menguras, menutup, dan mendaur ulang barang yang bisa menampung air.')),
    langkah('Hitung sendiri',
      contoh('Dusun Barat', 'Dari 80 rumah yang diperiksa, 12 rumah berjentik. Berapa ABJ-nya?', [['bebas = diperiksa − berjentik', 'bebas = 80 − 12 = 68 rumah'], ['ABJ = bebas / diperiksa × 100%', 'ABJ = 68 / 80 × 100% = 85%', 'Belum mencapai 95%.']], '85%'),
      cekAngka('Dari 50 rumah, 4 rumah berjentik. Berapa persen ABJ-nya?', 92, '%', 'Masih kurang sedikit dari 95%.', 'Cari dulu rumah yang bebas jentik.', 'bebas = 50 − 4 = 46 rumah\nABJ = 46 / 50 × 100% = 92%')),
    langkah('Air yang aman',
      tabel([['Diperiksa', 'Air minum yang aman'], ['Bakteri E. coli', '0 dalam 100 mL'], ['pH', '6,5 sampai 8,5'], ['Bau dan rasa', 'tidak ada']]),
      cek('Air sumur tampak jernih, tetapi ada E. coli. Airnya…', ['Harus dimasak dulu', 'Aman karena jernih', 'Hanya aman untuk anak kecil'], 'E. coli menandakan air tercemar tinja. Jernih belum tentu aman.', 'Bakteri terlihat oleh mata?')),
    langkah('Ringkasan',
      catat('Lingkungan yang kotor membawa penyakit lewat air, udara, dan hewan.', '**ABJ = rumah bebas jentik / rumah diperiksa × 100%**, sasarannya 95%.', '3M dilakukan tiap minggu, sebelum jentik menjadi nyamuk.', 'Air jernih belum tentu aman diminum.'))
  ],
  latihan: [
    isi('p1a', 1, 'Dari 40 rumah yang diperiksa, 34 rumah bebas jentik. Berapa persen ABJ-nya?', 85, '%', ['rumah', 'ekor'], 'ABJ = 34 / 40 × 100% = 85%'),
    pasang('p1b', 1, 'Pasangkan penyakit dengan perantaranya.', [['Demam berdarah', 'Nyamuk Aedes'], ['Diare', 'Air dan makanan tercemar'], ['ISPA', 'Udara berasap']], 'Tiap jalur perlu cara pencegahan sendiri.'),
    isi('p1c', 2, 'Dari 120 rumah, 9 rumah berjentik. Berapa persen ABJ-nya?', 92.5, '%', ['rumah', 'ekor'], 'bebas = 120 − 9 = 111 rumah\nABJ = 111 / 120 × 100% = 92,5%'),
    semua('p1d', 1, 'Pilih semua yang termasuk 3M.', ['Menguras bak mandi', 'Menutup penampungan air', 'Mendaur ulang kaleng bekas'], ['Membakar sampah'], 'Membakar sampah justru mencemari udara.'),
    bs('p1e', 1, 'Air sumur yang jernih pasti aman diminum langsung.', false, 'Bakteri tidak terlihat oleh mata.'),
    isi('p1f', 2, 'Sasaran ABJ 95%. Di gampong dengan 200 rumah, paling sedikit berapa rumah harus bebas jentik?', 190, 'rumah', ['%', 'ekor'], 'bebas = 95% × 200 = 190 rumah'),
    pg('p1g', 2, 'Data air tiga sumur. Yang bisa diminum tanpa dimasak dilihat dari datanya…', ['Q', 'P', 'R', 'Ketiganya'], 'P mengandung E. coli. R terlalu asam.', { tabel: [['Sumur', 'E. coli dalam 100 mL', 'pH'], ['P', '12', '7,0'], ['Q', '0', '7,2'], ['R', '0', '5,1']], tabelPolos: true }),
    pg('p1h', 1, 'Bak mandi dikuras tiap minggu, karena telur nyamuk menjadi nyamuk dewasa dalam waktu…', ['Lebih dari seminggu', 'Satu jam', 'Satu tahun', 'Sehari'], 'Kira-kira 8 sampai 10 hari. Kalau dikuras tiap minggu, siklusnya terputus.'),
    urut('p1i', 1, 'Urutkan daur hidup nyamuk.', ['Telur', 'Jentik', 'Pupa', 'Nyamuk dewasa'], 'Tiga tahap pertama terjadi di air.'),
    pg('p1j', 2, 'Kasus DBD naik dari 8 menjadi 20 orang sesudah sebulan hujan. Kemungkinan sebabnya…', ['Genangan air bertambah', 'Udara lebih dingin membuat orang demam', 'Hujan membawa virus dari awan', 'Nyamuk mati semua'], 'Genangan menambah tempat bertelur.'),
    pg('p1k', 3, 'ABJ gampong P 90% dari 20 rumah yang diperiksa. ABJ gampong Q 88% dari 500 rumah. Kesimpulan yang paling hati-hati…', ['Data Q lebih mewakili, data P perlu diperiksa lebih banyak', 'P pasti lebih bersih', 'Q tidak perlu 3M', 'Keduanya sudah mencapai sasaran'], 'Dua rumah saja sudah mengubah ABJ P sebesar 10%. Contoh yang sedikit mudah meleset.'),
    baru('p1l', 1, r => { const { n, b } = bukan(r, r => ({ n: pilih(r, [20, 25, 40, 50, 80, 100, 200]), b: r(1, 15) }), ({ n, b }) => b >= n / 2 || (b * 1000 / n) % 1 || (n === 40 && b === 6) || (n === 50 && b === 4) || (n === 80 && b === 12)), z = (n - b) / n * 100; return isi('p1l', 1, `Dari ${n} rumah yang diperiksa, ${b} rumah berjentik. Berapa persen ABJ-nya?`, +z.toFixed(2), '%', ['rumah', 'ekor'], `bebas = ${n} − ${b} = ${n - b} rumah\nABJ = ${n - b} / ${n} × 100% = ${angka(z)}%`); }),
    baru('p1m', 2, r => { const { n, p } = bukan(r, r => ({ n: r(2, 20) * 20, p: pilih(r, [80, 85, 90, 95]) }), ({ n, p }) => n === 200 && p === 95); return isi('p1m', 2, `Sebuah gampong punya ${n} rumah dan ingin ABJ-nya ${p}%. Paling sedikit berapa rumah harus bebas jentik?`, n * p / 100, 'rumah', ['%', 'ekor'], `bebas = ${p}% × ${n} = ${n * p / 100} rumah`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 12, tujuan: ['Menjelaskan efek rumah kaca dan pemanasan global', 'Membaca data suhu dan CO₂'],
  langkah: [
    langkah('Mobil yang diparkir di lapangan',
      bicara(['box', 'Masuk mobil siang-siang rasanya seperti masuk oven. Padahal di luar tidak sepanas itu.', 'sedih'], ['bot', 'Cahaya bisa masuk lewat kaca, tetapi panasnya sulit keluar. Bumi juga punya "kaca" seperti itu.']),
      cek('"Kaca" Bumi itu adalah…', ['Gas di atmosfer', 'Lapisan es', 'Awan debu'], 'Namanya gas rumah kaca.', 'Apa yang menyelimuti Bumi?')),
    langkah('Efek rumah kaca',
      teks('Permukaan Bumi menyerap cahaya Matahari lalu memancarkan panas. **Gas rumah kaca** menahan sebagian panas itu. Tanpa gas ini, suhu rata-rata Bumi sekitar −18 °C.'),
      cek('Jadi efek rumah kaca itu sendiri…', ['Diperlukan makhluk hidup', 'Selalu merusak', 'Tidak ada pengaruhnya'], 'Masalahnya muncul kalau gasnya bertambah terlalu banyak.', 'Bisakah kita hidup di suhu −18 °C?')),
    langkah('Kalau selimutnya menebal',
      alat('SelimutBumi', 'Tambah CO₂ dan amati suhunya. Ini model yang disederhanakan.', { misi: { C: 560, teks: 'Buat CO₂ dua kali semula, yaitu 560 ppm.', hasil: 'Suhunya naik kira-kira 3 °C. Yang bertambah adalah panas yang kembali ke Bumi.' } }),
      ingat('Sebelum zaman pabrik, CO₂ sekitar 280 ppm. Sekarang lebih dari 420 ppm.'),
      cekAngka('CO₂ naik dari 280 ppm menjadi 420 ppm. Berapa persen kenaikannya?', 50, '%', 'Setengah lagi dari semula.', 'Bagi kenaikannya dengan nilai awal.', 'kenaikan = (420 − 280) / 280 × 100% = 50%')),
    langkah('Dari mana gasnya?',
      tabel([['Gas', 'Sumbernya'], ['CO₂', 'membakar bensin, batu bara, dan hutan'], ['Metana', 'ternak sapi, sawah, dan sampah busuk'], ['N₂O', 'pupuk nitrogen berlebih']]),
      cek('Menebang hutan menambah CO₂ di udara, karena…', ['Penyerap CO₂ berkurang', 'Pohon mengeluarkan metana', 'Tanahnya jadi dingin'], 'Kalau kayunya dibakar, CO₂ yang tersimpan juga lepas.', 'Apa yang diambil pohon saat fotosintesis?')),
    langkah('Akibatnya',
      cekLain({ ...semua('', 1, 'Pilih semua akibat pemanasan global.', ['Es di kutub mencair', 'Permukaan laut naik', 'Musim makin sulit ditebak'], ['Gempa bumi lebih sering']), ya: 'Gempa terjadi karena pergerakan lempeng, bukan karena iklim.', tidak: 'Salah satunya disebabkan lempeng bumi.' }),
      cekAngka('Permukaan laut naik 4 mm tiap tahun. Berapa cm kenaikannya dalam 25 tahun?', 10, 'cm', 'Cukup untuk membuat pantai yang landai mundur beberapa meter.', 'Kalikan dulu, lalu ubah mm ke cm.', 'kenaikan = 4 × 25 = 100 mm\nkenaikan = 100 / 10 = 10 cm')),
    langkah('Cuaca atau iklim?',
      banding(['Cuaca', 'petrol', 'Keadaan hari ini', 'Berubah tiap jam'], ['Iklim', 'amber', 'Rata-rata puluhan tahun', 'Berubah perlahan']),
      cek('"Hari ini dingin, berarti pemanasan global bohong." Kesalahannya…', ['Memakai cuaca sehari untuk menilai iklim', 'Suhunya salah dibaca', 'Hari dingin tidak ada'], 'Iklim dilihat dari rata-rata paling sedikit 30 tahun.', 'Data satu hari cukup untuk menilai puluhan tahun?')),
    langkah('Ringkasan',
      catat('Gas rumah kaca menahan panas supaya Bumi hangat.', 'Terlalu banyak gas: **pemanasan global**.', 'Sumber utama: bahan bakar fosil, hutan yang hilang, ternak, dan sampah.', 'Iklim dinilai dari data puluhan tahun.'))
  ],
  latihan: [
    pg('p2a', 1, 'Fungsi gas rumah kaca di atmosfer adalah…', ['Menahan sebagian panas', 'Memantulkan semua cahaya', 'Membuat hujan asam', 'Menyerap oksigen'], 'Karena itu malam hari di Bumi tidak membeku.'),
    semua('p2b', 1, 'Pilih semua gas rumah kaca.', ['CO₂', 'Metana', 'Uap air'], ['Oksigen'], 'Oksigen tidak menahan panas yang dipancarkan Bumi.'),
    isi('p2c', 1, 'CO₂ naik dari 400 ppm menjadi 420 ppm. Berapa persen kenaikannya?', 5, '%', ['ppm', '°C'], 'kenaikan = (420 − 400) / 400 × 100% = 5%'),
    isi('p2d', 2, 'Permukaan laut naik 4 mm tiap tahun. Berapa tahun sampai naik 30 cm?', 75, 'tahun', ['mm', 'cm'], '30 × 10 = 300 mm\nlama = 300 / 4 = 75 tahun'),
    bs('p2e', 1, 'Tanpa efek rumah kaca sama sekali, Bumi akan lebih nyaman ditinggali.', false, 'Suhunya turun sampai sekitar −18 °C.'),
    pg('p2f', 2, 'Data suhu rata-rata sebuah kota. Kenaikan tiap 10 tahun paling besar terjadi pada…', ['2010 ke 2020', '1990 ke 2000', '2000 ke 2010', 'Semuanya sama'], 'Kenaikannya 0,1 °C, 0,2 °C, lalu 0,4 °C.', { tabel: [['Tahun', 'Suhu (°C)'], ['1990', '26,5'], ['2000', '26,6'], ['2010', '26,8'], ['2020', '27,2']], tabelPolos: true }),
    pasang('p2g', 1, 'Pasangkan gas dengan salah satu sumbernya.', [['CO₂', 'Asap kendaraan'], ['Metana', 'Sampah yang membusuk'], ['N₂O', 'Pupuk berlebih']], 'Metana juga dihasilkan ternak sapi.'),
    urut('p2h', 1, 'Urutkan terjadinya efek rumah kaca.', ['Cahaya Matahari sampai ke permukaan Bumi', 'Permukaan Bumi menjadi hangat', 'Permukaan memancarkan panas', 'Gas rumah kaca menahan sebagian panas'], 'Sebagian panas yang tertahan kembali ke permukaan.'),
    pg('p2i', 2, 'Kalimat yang berbicara tentang iklim adalah…', ['Aceh rata-rata hujan lebat pada akhir tahun', 'Besok siang akan hujan', 'Tadi pagi berkabut', 'Hari ini 33 °C'], 'Iklim menyatakan rata-rata jangka panjang.'),
    isi('p2j', 2, 'Sebatang pohon menyerap 20 kg CO₂ tiap tahun. Berapa pohon yang diperlukan untuk menyerap 1.300 kg CO₂ dalam setahun?', 65, 'pohon', ['kg', 'tahun'], 'banyak = 1.300 / 20 = 65 pohon'),
    pg('p2k', 3, 'Es laut di kutub yang mencair membuat pemanasan makin cepat, karena…', ['Laut yang gelap menyerap lebih banyak cahaya daripada es', 'Es menghasilkan CO₂', 'Laut menjadi lebih asin', 'Matahari menjadi lebih dekat'], 'Es putih memantulkan cahaya. Begitu hilang, penggantinya permukaan yang menyerap.'),
    baru('p2l', 1, r => { const { a, t } = bukan(r, r => ({ a: r(3, 6), t: r(2, 12) * 5 }), ({ a, t }) => (a === 4 && t === 25) || (a === 5 && t === 30)); return isi('p2l', 1, `Permukaan laut di sebuah pantai naik ${a} mm tiap tahun. Berapa cm kenaikannya dalam ${t} tahun?`, a * t / 10, 'cm', ['mm', 'tahun'], `kenaikan = ${a} × ${t} = ${a * t} mm\nkenaikan = ${a * t} / 10 = ${angka(a * t / 10)} cm`); }),
    baru('p2m', 2, r => { const { p, n } = bukan(r, r => ({ p: r(2, 5) * 5, n: r(4, 60) * 5 }), ({ p, n }) => p === 20 && n === 65); return isi('p2m', 2, `Sebatang pohon menyerap ${p} kg CO₂ tiap tahun. Berapa pohon yang diperlukan untuk menyerap ${angka(p * n)} kg CO₂ dalam setahun?`, n, 'pohon', ['kg', 'tahun'], `banyak = ${angka(p * n)} / ${p} = ${n} pohon`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 10, tujuan: ['Menjelaskan sebab dan akibat krisis energi', 'Menghitung umur cadangan dan penghematan'],
  langkah: [
    langkah('Antre di pom bensin',
      bicara(['bot', 'Antrean solar tadi pagi sampai ke jalan raya. Menurutmu kenapa?', 'biasa'], ['box', 'Yang mau banyak, yang ada sedikit!', 'sedih']),
      teks('**Krisis energi** terjadi kalau kebutuhan energi lebih besar daripada yang tersedia, atau harganya tidak terjangkau.')),
    langkah('Umur cadangan',
      rumus('umur cadangan = cadangan / pemakaian tiap tahun'),
      contoh('Batu bara', 'Cadangannya 600 juta ton, dipakai 30 juta ton tiap tahun. Cukup berapa tahun?', [['umur = cadangan / pemakaian', 'umur = 600 / 30 = 20 tahun']], '20 tahun'),
      cekAngka('Cadangan gas 240 satuan, dipakai 16 satuan tiap tahun. Cukup berapa tahun?', 15, 'tahun', 'Dengan syarat pemakaiannya tetap.', 'Bagi cadangan dengan pemakaian.', 'umur = 240 / 16 = 15 tahun')),
    langkah('Memperpanjang umurnya',
      alat('CadanganEnergi', 'Ubah kebutuhan dan bagian energi terbarukannya.', { misi: { P: 30, t: 50, teks: 'Kebutuhannya tetap 30 juta ton. Buat cadangannya cukup paling sedikit 50 tahun.', hasil: 'Kalau 60% diganti energi terbarukan, batu baranya tinggal 12 juta ton setahun.' } }),
      cek('Pemakaian batu bara dikurangi setengah. Umur cadangannya…', ['Menjadi dua kali', 'Menjadi setengah', 'Tetap'], 'Pembaginya setengah, hasilnya dua kali.', 'Coba 600 / 15.')),
    langkah('Kenapa bisa krisis?',
      cekLain({ ...semua('', 1, 'Pilih semua penyebab krisis energi.', ['Penduduk bertambah', 'Bergantung pada satu sumber', 'Pemakaian yang boros'], ['Banyak panel surya dipasang'], 'Panel surya menambah pasokan.'), ya: 'Karena itu sumber energinya perlu beragam.', tidak: 'Satu pilihan justru mengurangi krisis.' }),
      cek('Kalau solar langka, yang ikut terdampak pertama kali di pesisir…', ['Nelayan tidak bisa melaut', 'Ikan di laut habis', 'Air laut surut'], 'Harga ikan lalu naik. Satu masalah merambat ke yang lain.', 'Siapa yang memakai solar di sana?')),
    langkah('Hemat itu sumber energi juga',
      tabel([['Kebiasaan', 'Hemat tiap hari'], ['Lampu dimatikan siang hari', '0,2 kWh'], ['Cabut charger dan TV', '0,1 kWh'], ['AC dinaikkan ke 25 °C', '0,7 kWh']]),
      cekAngka('Satu rumah melakukan ketiganya. Berapa kWh hematnya dalam 30 hari?', 30, 'kWh', 'Dikalikan ribuan rumah, jumlahnya besar.', 'Jumlahkan dulu hemat sehari.', 'sehari = 0,2 + 0,1 + 0,7 = 1 kWh\nhemat = 1 × 30 = 30 kWh')),
    langkah('Ringkasan',
      catat('Krisis energi: kebutuhan melebihi yang tersedia.', '**Umur cadangan = cadangan / pemakaian tiap tahun**.', 'Jalan keluarnya: hemat, sumber beragam, energi terbarukan.', 'Energi yang dihemat tidak perlu dibangkitkan.'))
  ],
  latihan: [
    isi('p3a', 1, 'Cadangan minyak 450 juta ton, dipakai 25 juta ton tiap tahun. Cukup berapa tahun?', 18, 'tahun', ['ton', '%'], 'umur = 450 / 25 = 18 tahun'),
    isi('p3b', 2, 'Cadangan 800 juta ton, dipakai 40 juta ton tiap tahun. Pemakaiannya dikurangi 50%. Cukup berapa tahun?', 40, 'tahun', ['ton', '%'], 'pemakaian = 50% × 40 = 20 juta ton\numur = 800 / 20 = 40 tahun'),
    pg('p3c', 1, 'Krisis energi terjadi saat…', ['Kebutuhan lebih besar daripada yang tersedia', 'Energi yang tersedia berlebihan', 'Semua orang memakai sepeda', 'Matahari terbenam'], 'Harga yang tidak terjangkau juga termasuk.'),
    semua('p3d', 1, 'Pilih semua cara mengurangi risiko krisis energi.', ['Memakai sumber yang beragam', 'Mengembangkan energi terbarukan', 'Menghemat pemakaian'], ['Menambah alat yang boros'], 'Alat boros menambah kebutuhan.'),
    isi('p3e', 1, 'Sebuah rumah menghemat 0,6 kWh tiap hari. Berapa kWh dalam 30 hari?', 18, 'kWh', ['W', 'hari'], 'hemat = 0,6 × 30 = 18 kWh'),
    isi('p3f', 2, 'Sekolah memakai 500 kWh pada Januari dan 420 kWh pada Februari. Berapa persen penurunannya?', 16, '%', ['kWh', 'W'], 'penurunan = (500 − 420) / 500 × 100% = 16%'),
    bs('p3g', 1, 'Kalau cadangan cukup 20 tahun pada pemakaian sekarang, cadangan itu pasti habis tepat 20 tahun lagi.', false, 'Pemakaian bisa naik atau turun, dan cadangan baru bisa ditemukan.'),
    pg('p3h', 2, 'Data sumber listrik dua daerah. Yang paling berisiko kalau batu bara langka…', ['Daerah P', 'Daerah Q', 'Sama saja', 'Tidak ada yang berisiko'], 'P bergantung 90% pada satu sumber.', { tabel: [['Sumber', 'Daerah P', 'Daerah Q'], ['Batu bara', '90%', '40%'], ['Air', '5%', '35%'], ['Matahari dan lainnya', '5%', '25%']], tabelPolos: true }),
    pasang('p3i', 1, 'Pasangkan masalah dengan jalan keluarnya.', [['Bensin boros karena macet', 'Angkutan umum'], ['Lampu menyala siang hari', 'Jendela dan cahaya alami'], ['Bergantung pada batu bara', 'Panel surya dan air']], 'Tiap masalah punya jalan keluar yang berbeda.'),
    urut('p3j', 2, 'Urutkan rambatan akibat langkanya solar.', ['Solar langka', 'Truk pengangkut berkurang', 'Pasokan sayur di pasar turun', 'Harga sayur naik'], 'Energi berhubungan dengan pangan dan harga barang.'),
    isi('p3k', 3, 'Cadangan 600 juta ton. Tahun ini dipakai 30 juta ton. Berapa persen yang harus diganti energi terbarukan supaya cukup 80 tahun?', 75, '%', ['ton', 'tahun'], 'pemakaian = 600 / 80 = 7,5 juta ton\ndiganti = (30 − 7,5) / 30 × 100% = 75%'),
    baru('p3l', 1, r => { const { u, p } = bukan(r, r => ({ u: r(8, 60), p: r(2, 12) * 5 }), ({ u, p }) => (u === 18 && p === 25) || (u === 20 && (p === 30 || p === 40)) || (u === 16 && p === 35)); return isi('p3l', 1, `Cadangan batu bara ${angka(u * p)} juta ton, dipakai ${p} juta ton tiap tahun. Cukup berapa tahun?`, u, 'tahun', ['ton', '%'], `umur = ${angka(u * p)} / ${p} = ${u} tahun`); }),
    baru('p3m', 2, r => { const { a, k } = bukan(r, r => ({ a: r(2, 16) * 50, k: r(1, 8) * 5 }), ({ a, k }) => (a * k / 100) % 1), z = a - a * k / 100; return isi('p3m', 2, `Pemakaian listrik sebuah kantor turun dari ${angka(a)} kWh menjadi ${angka(z)} kWh. Berapa persen penurunannya?`, k, '%', ['kWh', 'W'], `penurunan = (${angka(a)} − ${angka(z)}) / ${angka(a)} × 100% = ${k}%`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 11, tujuan: ['Menjelaskan faktor ketersediaan pangan', 'Membandingkan pangan yang tersedia dengan yang diperlukan'],
  langkah: [
    langkah('Sawah jadi ruko',
      bicara(['box', 'Sawah dekat sekolah sekarang jadi deretan ruko. Nasi kita nanti dari mana?', 'sedih'], ['bot', 'Pertanyaan bagus untuk dihitung. Kita bandingkan yang ada dengan yang diperlukan.']),
      teks('**Ketersediaan pangan** berarti makanan yang cukup, bergizi, aman, dan terjangkau untuk semua orang.')),
    langkah('Hitung kebutuhannya',
      contoh('Beras satu gampong', 'Misalkan tiap orang makan 100 kg beras setahun. Berapa ton untuk 2.000 orang?', [['perlu = orang × beras tiap orang', 'perlu = 2.000 × 100 = 200.000 kg'], ['1 ton = 1.000 kg', 'perlu = 200.000 / 1.000 = 200 ton']], '200 ton'),
      cekAngka('Tiap hektare sawah memberi 3 ton beras setahun. Berapa ton dari 50 ha?', 150, 'ton', 'Belum cukup untuk 2.000 orang.', 'Kalikan luas dengan hasil tiap hektare.', 'hasil = 50 × 3 = 150 ton')),
    langkah('Lumbung',
      alat('LumbungPangan', 'Luas sawah tetap 80 ha dan penduduk 2.200 orang. Atur sampai berasnya cukup.', { misi: { L: 80, N: 2200, teks: 'Dengan 80 ha dan 2.200 orang, buat berasnya cukup.', hasil: 'Tidak perlu sawah baru. Mengurangi beras yang terbuang sudah menutup kekurangannya.' } }),
      cek('Cara menambah pangan tanpa membuka hutan adalah…', ['Mengurangi makanan yang terbuang', 'Menebang hutan', 'Menambah penduduk'], 'Kehilangan terjadi saat panen, angkut, simpan, dan di piring kita.', 'Lihat penggeser ketiga di alat.')),
    langkah('Apa yang mengancam?',
      alat('Pilah', 'Ancaman atau jalan keluar?', { sebut: 'Contoh', kotak: ['Ancaman', 'Jalan keluar'], isi: [
        ['Sawah menjadi perumahan', 0, 'Luas panen berkurang.'], ['Benih tahan kekeringan', 1, 'Tetap panen saat hujan kurang.'], ['Musim yang berubah', 0, 'Petani sulit menentukan waktu tanam.'], ['Makan sagu, ubi, dan jagung', 1, 'Tidak bergantung pada beras saja.'], ['Hama yang kebal pestisida', 0, 'Panen bisa gagal.'], ['Gudang yang kering dan rapat', 1, 'Gabah tidak cepat rusak.']], misi: { teks: 'Kelompokkan keenam contohnya.', hasil: 'Ancaman datang dari lahan, iklim, dan hama. Jalan keluarnya juga ada di ketiganya.' } })),
    langkah('Rantai makanan pendek lebih hemat',
      teks('Hanya sekitar 10% energi yang berpindah ke tingkat makan berikutnya. Karena itu daging memerlukan pakan dan lahan lebih banyak daripada tempe.'),
      cekAngka('Rumput menyimpan 8.000 kkal. Kira-kira berapa kkal yang sampai ke sapi?', 800, 'kkal', 'Sisanya dipakai bergerak dan menjadi panas.', 'Ambil 10%.', 'energi = 10% × 8.000 = 800 kkal')),
    langkah('Ringkasan',
      catat('Pangan harus cukup, bergizi, aman, dan terjangkau.', 'Tersedia = luas × hasil tiap hektare, dikurangi yang terbuang.', 'Ancaman: lahan menyusut, iklim berubah, hama, makanan terbuang.', 'Pangan beragam membuat kita tidak bergantung pada satu bahan.'))
  ],
  latihan: [
    isi('p4a', 1, 'Tiap hektare memberi 3 ton beras setahun. Berapa ton dari 70 ha?', 210, 'ton', ['ha', 'orang'], 'hasil = 70 × 3 = 210 ton'),
    isi('p4b', 1, 'Misalkan tiap orang memerlukan 100 kg beras setahun. Berapa ton untuk 1.500 orang?', 150, 'ton', ['ha', 'orang'], 'perlu = 1.500 × 100 = 150.000 kg\nperlu = 150.000 / 1.000 = 150 ton'),
    isi('p4c', 2, 'Panen 240 ton, 15% di antaranya rusak. Berapa ton yang bisa dimakan?', 204, 'ton', ['%', 'ha'], 'rusak = 15% × 240 = 36 ton\nsisa = 240 − 36 = 204 ton'),
    pg('p4d', 1, 'Yang termasuk penganekaragaman pangan adalah…', ['Mengganti sebagian nasi dengan ubi', 'Makan nasi lebih banyak', 'Menanam satu jenis padi saja', 'Membuang sisa makanan'], 'Kalau panen padi gagal, masih ada bahan lain.'),
    semua('p4e', 1, 'Pilih semua yang mengancam ketersediaan pangan.', ['Kekeringan panjang', 'Sawah menjadi bangunan', 'Serangan hama'], ['Saluran irigasi diperbaiki'], 'Irigasi yang baik menambah hasil panen.'),
    bs('p4f', 1, 'Makanan yang dibuang tidak memengaruhi lingkungan, karena akan membusuk sendiri.', false, 'Sampah makanan yang membusuk menghasilkan metana, dan air serta pupuk yang dipakai ikut terbuang.'),
    isi('p4g', 2, 'Satu keluarga membuang 0,3 kg makanan tiap hari. Berapa kg dalam 30 hari?', 9, 'kg', ['ton', 'g'], 'terbuang = 0,3 × 30 = 9 kg'),
    pg('p4h', 2, 'Data luas sawah dan penduduk sebuah kecamatan. Kesimpulan yang tepat…', ['Sawah untuk tiap orang makin sempit', 'Hasil panen pasti naik', 'Penduduknya berkurang', 'Sawahnya bertambah'], 'Tahun 2000: 600 / 3.000 = 0,2 ha tiap orang. Tahun 2020: 400 / 5.000 = 0,08 ha tiap orang.', { tabel: [['Tahun', 'Sawah (ha)', 'Penduduk (orang)'], ['2000', '600', '3.000'], ['2020', '400', '5.000']], tabelPolos: true }),
    pasang('p4i', 1, 'Pasangkan masalah dengan teknologinya.', [['Lahan sempit', 'Hidroponik'], ['Hama', 'Benih tahan hama'], ['Ikan cepat busuk', 'Lemari es dan pengasapan']], 'Teknologi dipilih menurut masalahnya.'),
    isi('p4j', 2, 'Energi pada jagung 12.000 kkal. Kira-kira 10% sampai ke ayam. Berapa kkal?', 1200, 'kkal', ['kg', '%'], 'energi = 10% × 12.000 = 1.200 kkal'),
    isi('p4k', 3, 'Penduduk 2.700 orang, tiap orang 100 kg beras setahun. Hasil 3 ton tiap hektare, 10% terbuang. Paling sedikit berapa hektare sawah yang diperlukan?', 100, 'ha', ['ton', 'orang'], 'perlu = 2.700 × 100 / 1.000 = 270 ton\nbersih tiap ha = 90% × 3 = 2,7 ton\nluas = 270 / 2,7 = 100 ha'),
    baru('p4l', 1, r => { const { L, h } = bukan(r, r => ({ L: r(2, 20) * 10, h: pilih(r, [2.5, 3, 3.5, 4]) }), ({ L, h }) => h === 3 && (L === 70 || L === 50)); return isi('p4l', 1, `Tiap hektare memberi ${angka(h)} ton beras setahun. Berapa ton dari ${L} ha?`, L * h, 'ton', ['ha', 'orang'], `hasil = ${L} × ${angka(h)} = ${angka(L * h)} ton`); }),
    baru('p4m', 2, r => { const { P, k } = bukan(r, r => ({ P: r(3, 30) * 20, k: r(1, 6) * 5 }), ({ P, k }) => (P === 240 && k === 15) || (P === 180 && k === 20)), q = P * k / 100; return isi('p4m', 2, `Panen ${P} ton, ${k}% di antaranya rusak. Berapa ton yang bisa dimakan?`, P - q, 'ton', ['%', 'ha'], `rusak = ${k}% × ${P} = ${angka(q)} ton\nsisa = ${P} − ${angka(q)} = ${angka(P - q)} ton`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 11, tujuan: ['Merancang aksi lingkungan berdasarkan data', 'Mengukur hasil aksi dan melaporkannya'],
  langkah: [
    langkah('Mau mulai dari mana?',
      bicara(['box', 'Masalahnya banyak sekali. Aku mau menyelamatkan Bumi sekarang juga!', 'senang'], ['bot', 'Mulai dari satu masalah di dekatmu, lalu ukur. Kalau tidak diukur, kita tidak tahu berhasil atau tidak.']),
      cekLain({ ...urut('', 1, 'Urutkan langkah membuat aksi.', ['Menemukan masalah', 'Mengumpulkan data awal', 'Menjalankan aksi', 'Mengumpulkan data lagi', 'Membandingkan dan melapor'], 'Data awal diambil sebelum aksinya dimulai.'), ya: 'Tanpa data awal, tidak ada yang bisa dibandingkan.', tidak: 'Kapan data pertama harus diambil?' })),
    langkah('Mengukur jejak perjalanan',
      alat('JejakJalan', 'Pilih kendaraan dan jaraknya. Angkanya perkiraan untuk satu orang.', { misi: { s: 6, m: 10, teks: 'Jaraknya 6 km. Cari kendaraan bermesin yang CO₂-nya paling banyak 10 kg sebulan.', hasil: 'Angkot 6 kg sebulan. Mobil sendirian 30 kg, lima kali lebih banyak.' } }),
      cekAngka('Motor mengeluarkan 90 g CO₂ tiap km. Pergi pulang 8 km. Berapa g CO₂ sehari?', 720, 'g', 'Hampir 1 kg tiap hari.', 'Kalikan dengan jaraknya.', 'massa = 90 × 8 = 720 g')),
    langkah('Menimbang sampah',
      contoh('Kantin sekolah', 'Sebelum aksi, kantin menghasilkan 25 kg sampah plastik seminggu. Sesudah siswa membawa botol sendiri, menjadi 16 kg. Berapa persen turunnya?', [['turun = (awal − akhir) / awal × 100%', 'turun = (25 − 16) / 25 × 100% = 36%']], '36%'),
      cekAngka('Sampah kelas turun dari 8 kg menjadi 5 kg seminggu. Berapa persen turunnya?', 37.5, '%', 'Lebih dari sepertiga.', 'Selisihnya dibagi nilai awal.', 'turun = (8 − 5) / 8 × 100% = 37,5%')),
    langkah('Tujuan yang bisa diukur',
      banding(['Kabur', 'petrol', '"Mengurangi sampah"', '"Lebih peduli lingkungan"'], ['Terukur', 'amber', '"Sampah plastik kantin turun 30% dalam 4 minggu"', 'Ada angka, tempat, dan waktu']),
      cek('Tujuan yang bisa diukur adalah…', ['ABJ RT 3 naik dari 80% ke 95% dalam sebulan', 'Kampung menjadi bersih', 'Warga makin sadar'], 'Ada angka awal, angka tujuan, tempat, dan waktu.', 'Mana yang punya angka dan waktu?')),
    langkah('Jujur membaca hasil',
      teks('Sampah turun minggu ini. Bisa jadi karena aksimu, bisa juga karena sekolah libur dua hari. Periksa dulu sebelum menyimpulkan.'),
      cek('Supaya bandingannya adil, minggu sebelum dan sesudah aksi harus…', ['Sama banyak hari sekolahnya', 'Diambil dari sekolah berbeda', 'Diperkirakan saja'], 'Kalau tidak sama, hitung rata-rata tiap hari sekolah.', 'Apa yang bisa membuat jumlah sampah berbeda?')),
    langkah('Menyampaikan',
      cekLain({ ...semua('', 1, 'Pilih semua yang perlu ada dalam laporan aksi.', ['Masalah dan data awal', 'Yang dilakukan', 'Data sesudahnya dalam tabel atau grafik'], ['Nama teman yang membuang sampah']), ya: 'Bagian yang tidak berhasil juga perlu ditulis, supaya bisa diperbaiki.', tidak: 'Laporan bukan untuk mempermalukan orang.' })),
    langkah('Ringkasan',
      catat('Aksi: temukan masalah, ukur, lakukan, ukur lagi, laporkan.', '**Turun (%) = (awal − akhir) / awal × 100%**.', 'Tujuan yang baik punya angka, tempat, dan waktu.', 'Pastikan bandingannya adil sebelum menyimpulkan.'))
  ],
  latihan: [
    isi('p5a', 1, 'Sampah plastik turun dari 40 kg menjadi 28 kg. Berapa persen turunnya?', 30, '%', ['kg', 'hari'], 'turun = (40 − 28) / 40 × 100% = 30%'),
    pg('p5b', 1, 'Data yang harus diambil sebelum aksi dimulai adalah…', ['Data awal masalahnya', 'Foto bersama', 'Data hasil aksi', 'Daftar hadiah'], 'Tanpa itu hasilnya tidak bisa dibandingkan.'),
    isi('p5c', 1, 'Mobil mengeluarkan 200 g CO₂ tiap km. Berapa g CO₂ untuk perjalanan 7 km?', 1400, 'g', ['km', 'kg'], 'massa = 200 × 7 = 1.400 g'),
    isi('p5d', 2, 'Angkot mengeluarkan 40 g CO₂ tiap km untuk satu orang. Jarak pergi pulang 5 km, 25 hari sekolah. Berapa kg CO₂ sebulan?', 5, 'kg', ['g', 'km'], 'sehari = 40 × 5 = 200 g\nsebulan = 200 × 25 = 5.000 g\nsebulan = 5.000 / 1.000 = 5 kg'),
    pg('p5e', 1, 'Tujuan yang paling jelas untuk diukur…', ['Air keran bocor di toilet dari 5 menjadi 0 dalam 2 minggu', 'Toilet lebih baik', 'Semua orang hemat air', 'Air digunakan secukupnya'], 'Ada angka awal, angka akhir, dan waktunya.'),
    isi('p5f', 2, 'Keran menetes 50 mL tiap menit. Berapa liter air terbuang dalam sehari (24 jam)?', 72, 'L', ['mL', 'jam'], 'sehari = 24 × 60 = 1.440 menit\nterbuang = 1.440 × 50 = 72.000 mL\nterbuang = 72.000 / 1.000 = 72 L'),
    bs('p5g', 1, 'Kalau hasil aksi tidak sesuai harapan, datanya sebaiknya tidak dilaporkan.', false, 'Data itu menunjukkan apa yang perlu diperbaiki.'),
    pg('p5h', 2, 'Data sampah kantin. Minggu ke-2 ada libur 2 hari dari 5 hari sekolah. Kesimpulan yang adil…', ['Tiap hari sekolah, sampahnya sama saja', 'Aksinya berhasil menurunkan 40%', 'Sampahnya bertambah', 'Datanya pasti salah'], 'Minggu 1: 20 / 5 = 4 kg tiap hari. Minggu 2: 12 / 3 = 4 kg tiap hari.', { tabel: [['Minggu', 'Sampah (kg)', 'Hari sekolah'], ['1', '20', '5'], ['2', '12', '3']], tabelPolos: true }),
    pasang('p5i', 1, 'Pasangkan sampah dengan perlakuannya.', [['Sisa sayur', 'Dibuat kompos'], ['Botol plastik', 'Dikumpulkan untuk didaur ulang'], ['Baterai bekas', 'Dipisahkan sebagai limbah berbahaya']], 'Baterai mengandung logam berat, jangan dicampur.'),
    urut('p5j', 1, 'Urutkan dari yang paling baik untuk mengurangi sampah.', ['Tidak memakai barang sekali pakai', 'Memakai ulang', 'Mendaur ulang', 'Membuang ke TPA'], 'Sampah terbaik adalah yang tidak pernah ada.'),
    isi('p5k', 3, 'Satu siswa memakai 2 botol plastik tiap hari sekolah. Sekolah punya 300 siswa. Kalau 40% siswa membawa botol sendiri, berapa botol yang dihindari dalam 20 hari?', 4800, 'botol', ['siswa', 'kg'], 'siswa = 40% × 300 = 120 siswa\nsehari = 120 × 2 = 240 botol\nseluruhnya = 240 × 20 = 4.800 botol'),
    baru('p5l', 1, r => { const { a, k } = bukan(r, r => ({ a: r(2, 15) * 20, k: r(1, 14) * 5 }), ({ a, k }) => a === 40 && k === 30), z = a - a * k / 100; return isi('p5l', 1, `Sampah sekolah turun dari ${a} kg menjadi ${angka(z)} kg sebulan. Berapa persen turunnya?`, k, '%', ['kg', 'hari'], `turun = (${a} − ${angka(z)}) / ${a} × 100% = ${k}%`); }),
    baru('p5m', 2, r => { const { e, s } = bukan(r, r => ({ e: pilih(r, [40, 90, 200]), s: r(1, 12) * 2 }), ({ e, s }) => (e === 200 && s === 6) || (e === 40 && s === 6) || (e === 90 && s === 4)), g = e * s * 25; return isi('p5m', 2, `Sebuah kendaraan mengeluarkan ${e} g CO₂ tiap km untuk satu orang. Jarak pergi pulang ${s} km, 25 hari sekolah. Berapa kg CO₂ sebulan?`, g / 1000, 'kg', ['g', 'km'], `sehari = ${e} × ${s} = ${angka(e * s)} g\nsebulan = ${angka(e * s)} × 25 = ${angka(g)} g\nsebulan = ${angka(g)} / 1.000 = ${angka(g / 1000)} kg`); })
  ]
};

const cekAwal = [
  pg('a1', 2, 'Dari 10 rumah, 8 bebas jentik nyamuk. Persentase rumah yang bebas jentik…', ['80%', '8%', '20%', '2%'], '8 / 10 × 100% = 80%', { p: 1 }),
  pg('a2', 1, 'Gas yang bertambah karena pembakaran bensin dan ikut memanaskan Bumi…', ['CO₂', 'O₂', 'Helium', 'Nitrogen'], 'CO₂ menahan panas di atmosfer.', { p: 2 }),
  pg('a3', 2, 'Cadangan 100 ton dipakai 5 ton tiap tahun. Cukup untuk…', ['20 tahun', '500 tahun', '95 tahun', '5 tahun'], 'umur = 100 / 5 = 20 tahun', { p: 3 }),
  pg('a4', 1, 'Yang mengancam ketersediaan pangan…', ['Sawah berubah menjadi bangunan', 'Benih unggul', 'Irigasi yang baik', 'Gudang yang kering'], 'Luas tanamnya berkurang.', { p: 4 }),
  pg('a5', 2, 'Sampah turun dari 10 kg menjadi 8 kg. Turunnya…', ['20%', '2%', '80%', '25%'], 'turun = (10 − 8) / 10 × 100% = 20%', { p: 5 })
];
const cekAkhir = [
  pg('z1', 2, 'Dari 25 rumah, 24 bebas jentik. ABJ-nya…', ['96%', '24%', '4%', '100%'], 'ABJ = 24 / 25 × 100% = 96%', { p: 1 }),
  pg('z2', 1, 'Pemanasan global terjadi karena…', ['Gas rumah kaca bertambah', 'Matahari mendekat', 'Gempa bumi', 'Laut makin asin'], 'Panas yang tertahan makin banyak.', { p: 2 }),
  pg('z3', 2, 'Cadangan 300 juta ton, dipakai 12 juta ton tiap tahun. Cukup untuk…', ['25 tahun', '36 tahun', '288 tahun', '12 tahun'], 'umur = 300 / 12 = 25 tahun', { p: 3 }),
  pg('z4', 1, 'Mengganti sebagian nasi dengan ubi dan sagu termasuk…', ['Penganekaragaman pangan', 'Pemborosan pangan', 'Alih fungsi lahan', 'Pengawetan'], 'Supaya tidak bergantung pada satu bahan.', { p: 4 }),
  pg('z5', 2, 'Sampah turun dari 50 kg menjadi 35 kg. Turunnya…', ['30%', '15%', '70%', '43%'], 'turun = (50 − 35) / 50 × 100% = 30%', { p: 5 })
];

const kartu = [
  ['Angka bebas jentik', 'Rumah bebas jentik / rumah diperiksa × 100%. Sasarannya 95%.'],
  ['3M', 'Menguras, menutup, dan mendaur ulang.'],
  ['E. coli di air', 'Tanda air tercemar tinja. Air minum harus 0 dalam 100 mL.'],
  ['Efek rumah kaca', 'Gas di atmosfer menahan sebagian panas Bumi.'],
  ['Gas rumah kaca', 'CO₂, metana, N₂O, dan uap air.'],
  ['Pemanasan global', 'Suhu rata-rata Bumi naik karena gas rumah kaca bertambah.'],
  ['Cuaca dan iklim', 'Cuaca keadaan hari ini, iklim rata-rata puluhan tahun.'],
  ['Umur cadangan', 'Cadangan / pemakaian tiap tahun.'],
  ['Krisis energi', 'Kebutuhan energi lebih besar daripada yang tersedia.'],
  ['Ketersediaan pangan', 'Cukup, bergizi, aman, dan terjangkau.'],
  ['Persen penurunan', '(awal − akhir) / awal × 100%'],
  ['Tujuan yang terukur', 'Punya angka, tempat, dan waktu.']
];

const tanya = [
  { tanya: 'Kenapa fogging saja tidak cukup untuk DBD?', alur: [
    { bot: 'Asap fogging membunuh…', opsi: ['Nyamuk dewasa', 'Jentik di air'], ya: 'Jentiknya masih hidup di dalam air.', tidak: 'Asapnya tidak masuk ke dalam air.' },
    { bot: 'Beberapa hari kemudian jentik itu…', opsi: ['Menjadi nyamuk baru', 'Mati sendiri'], ya: 'Jadi masalahnya kembali.', tidak: 'Selama ada air, ia terus tumbuh.' }
  ], tutup: 'Fogging hanya untuk keadaan darurat. Yang memutus siklusnya adalah 3M tiap minggu.' },
  { tanya: 'Efek rumah kaca itu dari gedung kaca, ya?', alur: [
    { bot: 'Gedung kaca di kota mengeluarkan CO₂ dari kacanya?', opsi: ['Tidak', 'Ya'], ya: 'Kaca hanya benda padat biasa.', tidak: 'Kaca tidak mengeluarkan gas.' },
    { bot: 'Kata "rumah kaca" berasal dari…', opsi: ['Rumah untuk menanam sayur', 'Gedung kantor'], ya: 'Udara di dalamnya tetap hangat.', tidak: 'Petani di negara dingin memakainya untuk tanaman.' }
  ], tutup: 'Itu perumpamaan. Yang menahan panas adalah gas di atmosfer, bukan gedung.' },
  { tanya: 'Lubang ozon yang bikin Bumi panas?', alur: [
    { bot: 'Lapisan ozon menahan…', opsi: ['Sinar ultraviolet', 'Panas Bumi'], ya: 'Kalau berlubang, risiko kanker kulit naik.', tidak: 'Itu tugas gas rumah kaca.' },
    { bot: 'Pemanasan global terutama disebabkan…', opsi: ['CO₂ yang bertambah', 'Ozon yang berlubang'], ya: 'Dua masalah yang berbeda.', tidak: 'Lihat lagi alat selimut Bumi.' }
  ], tutup: 'Lubang ozon soal sinar ultraviolet. Pemanasan global soal panas yang tertahan. Sebabnya berbeda.' },
  { tanya: 'Naik 1 °C kan cuma sedikit?', alur: [
    { bot: 'Suhu tubuhmu naik dari 37 °C ke 39 °C. Rasanya…', opsi: ['Demam', 'Biasa saja'], ya: 'Dua derajat saja sudah mengganggu.', tidak: 'Itu sudah demam.' },
    { bot: 'Kenaikan rata-rata seluruh Bumi berarti panas tambahannya…', opsi: ['Sangat banyak', 'Hampir tidak ada'], ya: 'Lautan sebesar itu ikut menghangat.', tidak: 'Bayangkan memanaskan seluruh lautan 1 °C.' }
  ], tutup: 'Rata-rata naik 1 °C membuat hari yang sangat panas, hujan lebat, dan kekeringan lebih sering.' },
  { tanya: 'Kalau cadangan cukup 20 tahun, kenapa belum habis dari dulu?', alur: [
    { bot: 'Cadangan baru bisa ditemukan?', opsi: ['Bisa', 'Tidak'], ya: 'Angkanya lalu bertambah.', tidak: 'Pencarian tambang terus berjalan.' },
    { bot: 'Kalau pemakaian ikut naik, umurnya…', opsi: ['Memendek', 'Memanjang'], ya: 'Jadi angkanya selalu dihitung ulang.', tidak: 'Pembaginya membesar.' }
  ], tutup: 'Itu perkiraan pada pemakaian saat ini. Tetap saja jumlahnya terbatas, jadi penggantinya harus disiapkan.' },
  { tanya: 'Satu orang hemat, memang ada gunanya?', alur: [
    { bot: 'Satu rumah hemat 1 kWh sehari. Kota punya 60.000 rumah. Semuanya hemat…', opsi: ['60.000 kWh', '1 kWh'], ya: 'Setiap hari.', tidak: 'Kalikan dengan banyak rumah.' },
    { bot: 'Kebiasaan satu orang di rumah biasanya…', opsi: ['Ditiru yang lain', 'Tidak terlihat'], ya: 'Jadi pengaruhnya lebih dari satu orang.', tidak: 'Adikmu meniru siapa?' }
  ], tutup: 'Sendirian kecil, bersama-sama besar. Aturan dan pilihan pemerintah serta perusahaan juga menentukan.' }
];

export default {
  id: 'ipa9-6', pertemuan: [P1, P2, P3, P4, P5], cekAwal, cekAkhir, kartu, tanya,
  alat: { RumahJentik, SelimutBumi, CadanganEnergi, LumbungPangan, Pilah, JejakJalan }
};
