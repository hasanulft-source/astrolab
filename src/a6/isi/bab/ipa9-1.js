// IPA IX, Bab 1: Sistem Koordinasi dan Homeostasis Tubuh Manusia. Isi permanen untuk siswa: materi lima pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
import { GulaDarah, JalurSaraf, PenggarisJatuh, PupilMata, SuhuTubuh } from '../../alat/koordinasi';
import { Pilah } from '../../alat/ukur';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, ingat, isi, lab, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const bukan = (r, buat, tolak) => { let x; do x = buat(r); while (tolak(x)); return x; };

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 11, tujuan: ['Menjelaskan bagian sistem saraf dan neuron', 'Menghitung waktu rambat impuls'],
  langkah: [
    langkah('Pesan yang sangat cepat',
      bicara(['box', 'Jempol kakiku terantuk meja. Sakitnya langsung terasa di kepala!', 'sedih'], ['bot', 'Pesannya baru saja menempuh hampir dua meter dari jempol ke otakmu.']),
      cek('Pesan itu dibawa oleh…', ['Sel saraf', 'Sel darah merah', 'Tulang'], 'Pesan di sel saraf berupa sinyal listrik kecil, namanya **impuls**.', 'Sel mana yang khusus menghantarkan rangsang?')),
    langkah('Neuron',
      tabel([['Bagian neuron', 'Tugasnya'], ['Dendrit', 'menerima impuls'], ['Badan sel', 'mengolah impuls'], ['Akson', 'meneruskan impuls'], ['Selubung mielin', 'mempercepat rambatannya'], ['Sinapsis', 'celah tempat pesan diserahkan ke sel berikutnya']]),
      cekLain({ ...urut('', 1, 'Urutkan jalan impuls di satu neuron.', ['Dendrit', 'Badan sel', 'Akson', 'Sinapsis'], 'Masuk dari dendrit, keluar lewat ujung akson.'), ya: 'Arahnya selalu satu jalur.', tidak: 'Mulai dari bagian yang menerima.' })),
    langkah('Pusat dan tepi',
      banding(['Saraf pusat', 'petrol', 'Otak', 'Sumsum tulang belakang'], ['Saraf tepi', 'amber', 'Saraf sensorik: membawa kabar ke pusat', 'Saraf motorik: membawa perintah ke otot']),
      tabel([['Bagian otak', 'Tugasnya'], ['Otak besar', 'berpikir, mengingat, bergerak'], ['Otak kecil', 'keseimbangan'], ['Batang otak', 'napas dan denyut jantung']]),
      cek('Berjalan di atas balok sempit terutama mengandalkan…', ['Otak kecil', 'Batang otak', 'Sumsum tulang belakang'], 'Otak kecil mengatur keseimbangan dan kehalusan gerak.', 'Bagian mana yang menjaga keseimbangan?')),
    langkah('Secepat apa?',
      rumus('t = s / v', ['t', 'waktu rambat', 's'], ['s', 'panjang jalur', 'm'], ['v', 'kelajuan impuls', 'm/s']),
      contoh('Dari kaki ke otak', 'Impuls merambat 80 m/s sepanjang 1,6 m. Berapa lama sampainya?', [['t = s / v', 't = 1,6 / 80 = 0,02 s']], '0,02 s'),
      cekAngka('Impuls merambat 50 m/s sepanjang 1 m. Berapa sekon?', .02, 's', 'Kedipan mata saja sekitar 0,3 s.', 'Bagi jarak dengan kelajuannya.', 't = 1 / 50 = 0,02 s'),
      ingat('Impuls yang paling cepat mencapai 120 m/s. Yang membawa nyeri tumpul hanya sekitar 1 m/s. Karena itu rasa berdenyut datang belakangan.')),
    langkah('Otak yang lapar',
      teks('Massa otak hanya sekitar 2% massa tubuh, tetapi memakai sekitar 20% energinya.'),
      cekAngka('Energi harian seorang siswa 2.000 kkal. Berapa kkal yang dipakai otaknya?', 400, 'kkal', 'Sarapan membantu otakmu bekerja.', 'Ambil 20%.', 'energi = 20% × 2.000 = 400 kkal'),
      awas('Neuron yang rusak sulit pulih. Pakai helm setiap naik motor.')),
    langkah('Ringkasan',
      catat('Neuron: dendrit menerima, akson meneruskan.', 'Pusat: otak dan sumsum tulang belakang.', 'Sensorik membawa kabar, motorik membawa perintah.', '**t = s / v**'))
  ],
  latihan: [
    pasang('p1a', 1, 'Pasangkan bagian neuron dengan tugasnya.', [['Dendrit', 'Menerima impuls'], ['Akson', 'Meneruskan impuls'], ['Mielin', 'Mempercepat impuls']], 'Mielin membungkus akson seperti lapisan kabel.'),
    pg('p1b', 1, 'Saraf yang membawa perintah dari pusat ke otot adalah…', ['Saraf motorik', 'Saraf sensorik', 'Dendrit', 'Reseptor'], 'Motorik berhubungan dengan gerak.'),
    isi('p1c', 1, 'Impuls merambat 60 m/s sepanjang 1,2 m. Berapa sekon?', .02, 's', ['m', 'm/s'], 't = 1,2 / 60 = 0,02 s'),
    isi('p1d', 2, 'Impuls menempuh 0,9 m dalam 0,01 s. Berapa kelajuannya?', 90, 'm/s', ['s', 'm'], 'v = s / t\nv = 0,9 / 0,01 = 90 m/s'),
    pg('p1e', 1, 'Bagian yang mengatur napas saat kamu tidur adalah…', ['Batang otak', 'Otak kecil', 'Otak besar', 'Saraf motorik'], 'Batang otak bekerja tanpa kita perintah.'),
    bs('p1f', 1, 'Sumsum tulang belakang termasuk sistem saraf pusat.', true, 'Bersama otak.'),
    semua('p1g', 2, 'Setelah terbentur, seseorang sulit berjalan lurus tetapi masih bisa berbicara dan mengingat. Pilih semua yang sesuai.', ['Otak kecilnya mungkin terganggu', 'Ia perlu diperiksa dokter'], ['Otak besarnya pasti rusak seluruhnya', 'Jantungnya berhenti'], 'Keseimbangan diatur otak kecil. Benturan kepala selalu perlu diperiksa.'),
    pg('p1h', 2, 'Data kelajuan impuls tiga serabut. Kesimpulan yang tepat…', ['Mielin dan serabut tebal mempercepat impuls', 'Mielin memperlambat impuls', 'Tebal serabut tidak berpengaruh', 'Semua serabut sama cepat'], 'Bandingkan yang bermielin dengan yang tidak, lalu bandingkan tebalnya.', { tabel: [['Serabut', 'Tebal (µm)', 'Kelajuan (m/s)'], ['Bermielin', '15', '90'], ['Bermielin', '5', '30'], ['Tanpa mielin', '1', '1']], tabelPolos: true }),
    isi('p1i', 1, 'Massa tubuh 50 kg dan massa otak 2% darinya. Berapa kg massa otaknya?', 1, 'kg', ['g', '%'], 'm = 2% × 50 = 1 kg'),
    urut('p1j', 1, 'Urutkan perjalanan kabar "ada bau gosong" sampai kamu mematikan kompor.', ['Reseptor di hidung', 'Saraf sensorik', 'Otak', 'Saraf motorik', 'Otot tangan'], 'Kabar masuk lewat sensorik, perintah keluar lewat motorik.'),
    isi('p1k', 3, 'Jalur sepanjang 1 m dilewati dua impuls. Nyeri tajam merambat 20 m/s, nyeri tumpul 1 m/s. Berapa sekon jarak waktu sampainya?', .95, 's', ['m', 'm/s'], 't tajam = 1 / 20 = 0,05 s\nt tumpul = 1 / 1 = 1 s\nselisih = 1 − 0,05 = 0,95 s'),
    baru('p1l', 1, r => { const { v, t } = bukan(r, r => ({ v: r(4, 12) * 10, t: r(1, 5) / 100 }), ({ v, t }) => v * t > 2 || (t === .02 && [50, 60, 80].includes(v))), s = +(v * t).toFixed(2); return isi('p1l', 1, `Impuls merambat ${v} m/s sepanjang ${angka(s)} m. Berapa sekon?`, t, 's', ['m', 'm/s'], `t = ${angka(s)} / ${v} = ${angka(t)} s`); }),
    baru('p1m', 2, r => { const { v, t } = bukan(r, r => ({ v: r(3, 12) * 10, t: pilih(r, [.01, .02, .025, .005]) }), ({ v, t }) => v * t > 2 || (v === 90 && t === .01)), s = +(v * t).toFixed(3); return isi('p1m', 2, `Impuls menempuh ${angka(s, 3)} m dalam ${angka(t, 3)} s. Berapa kelajuannya?`, v, 'm/s', ['s', 'm'], `v = s / t\nv = ${angka(s, 3)} / ${angka(t, 3)} = ${v} m/s`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 12, tujuan: ['Membedakan gerak sadar dan refleks', 'Mengukur dan mengolah data waktu reaksi'],
  langkah: [
    langkah('Tangan yang lebih cepat dari otak',
      bicara(['box', 'Aku menyentuh panci panas. Tanganku tertarik dulu, baru aku teriak!', 'sedih'], ['bot', 'Perintahnya datang dari tempat yang lebih dekat daripada otak.']),
      cek('Perintah menarik tangan itu datang dari…', ['Sumsum tulang belakang', 'Otak besar', 'Otot tangan'], 'Jalurnya lebih pendek, jadi lebih cepat.', 'Bagian pusat mana yang lebih dekat dengan tangan?')),
    langkah('Dua jalur',
      alat('JalurSaraf', 'Ikuti jalur refleks, lalu jalur sadar.', { misi: { teks: 'Ikuti kedua jalur sampai otot.', hasil: 'Refleks hanya lewat sumsum tulang belakang. Gerak sadar harus mampir ke otak.' } }),
      alat('Pilah', 'Refleks atau sadar?', { sebut: 'Gerak', kotak: ['Refleks', 'Sadar'], isi: [
        ['Berkedip saat ada debu', 0, 'Terjadi sebelum kamu berpikir.'], ['Menulis nama', 1, 'Kamu yang memutuskan gerakannya.'], ['Bersin', 0, 'Sulit ditahan, terjadi sendiri.'], ['Menangkap bola', 1, 'Mata melihat, otak memperkirakan, lalu tangan bergerak.'], ['Kaki terangkat saat lutut diketuk', 0, 'Dokter memakainya untuk memeriksa saraf.']], misi: { teks: 'Kelompokkan kelima gerakan.', hasil: 'Refleks melindungi tubuh dengan cepat. Gerak sadar bisa dipilih.' } })),
    langkah('Ukur reaksimu',
      alat('PenggarisJatuh', 'Ketuk Mulai, lalu ketuk Tangkap begitu penggarisnya jatuh.', { misi: { teks: 'Lakukan sampai tiga kali tertangkap.', hasil: 'Rata-rata tiga percobaan lebih dapat dipercaya daripada satu.' } }),
      tabel([['Jarak jatuh', 'Waktu reaksi'], ['5 cm', '0,10 s'], ['10 cm', '0,14 s'], ['15 cm', '0,17 s'], ['20 cm', '0,20 s'], ['30 cm', '0,25 s']]),
      cek('Jarak jatuh 20 cm waktunya 0,20 s. Jarak 10 cm…', ['0,14 s, bukan setengahnya', '0,10 s, tepat setengahnya', '0,40 s'], 'Penggarisnya makin lama makin cepat, jadi jarak dan waktu tidak sebanding.', 'Baca tabelnya, jangan ditebak.')),
    langkah('Merata-ratakan',
      contoh('Data Zahra', 'Waktu reaksi Zahra 0,22 s, 0,19 s, 0,18 s, 0,21 s. Berapa rata-ratanya?', [['rata-rata = jumlah / banyak data', 'rata-rata = (0,22 + 0,19 + 0,18 + 0,21) / 4 = 0,2 s']], '0,2 s'),
      cekAngka('Data Dafa 240 ms, 210 ms, dan 180 ms. Berapa ms rata-ratanya?', 210, 'ms', '1.000 ms sama dengan 1 s.', 'Jumlahkan, lalu bagi tiga.', 'rata-rata = (240 + 210 + 180) / 3 = 210 ms')),
    langkah('Kenapa penting di jalan?',
      contoh('Motor 40 km/jam', 'Motor melaju 11 m/s. Waktu reaksi pengendara 0,7 s. Berapa jauh motor melaju sebelum rem ditekan?', [['s = v × t', 's = 11 × 0,7 = 7,7 m']], '7,7 m'),
      cek('Mengantuk atau melihat HP membuat waktu reaksi…', ['Lebih lama', 'Lebih singkat', 'Tetap'], 'Jaraknya jadi jauh lebih panjang.', 'Perhatianmu terbagi.')),
    langkah('Ringkasan',
      catat('Refleks: reseptor, sensorik, **sumsum tulang belakang**, motorik, otot.', 'Gerak sadar melewati **otak**.', 'Waktu reaksi diukur berulang lalu dirata-ratakan.', 'Kurang tidur dan HP memperpanjang waktu reaksi.'))
  ],
  latihan: [
    urut('p2a', 1, 'Urutkan jalur gerak refleks.', ['Reseptor', 'Saraf sensorik', 'Sumsum tulang belakang', 'Saraf motorik', 'Otot'], 'Tidak menunggu keputusan otak.'),
    semua('p2b', 1, 'Pilih semua gerak refleks.', ['Berkedip saat ada debu', 'Menarik kaki saat menginjak paku', 'Bersin'], ['Mengetik pesan'], 'Mengetik direncanakan oleh otak.'),
    isi('p2c', 1, 'Waktu reaksi Hana 0,25 s, 0,21 s, dan 0,2 s. Berapa rata-ratanya?', .22, 's', ['m', 'cm'], 'rata-rata = (0,25 + 0,21 + 0,2) / 3 = 0,22 s'),
    isi('p2d', 2, 'Motor melaju 15 m/s. Waktu reaksi pengendaranya 0,8 s. Berapa meter motor melaju sebelum rem ditekan?', 12, 'm', ['s', 'm/s'], 's = 15 × 0,8 = 12 m'),
    bs('p2e', 1, 'Pada gerak refleks, otak tidak pernah tahu apa yang terjadi.', false, 'Kabarnya sampai ke otak juga, hanya sedikit terlambat. Karena itu sakitnya terasa.'),
    pg('p2f', 2, 'Data rata-rata waktu reaksi satu kelas. Kesimpulan yang sesuai…', ['Kurang tidur memperlambat reaksi', 'Tidur tidak berpengaruh', 'Kurang tidur mempercepat reaksi', 'Tidur 8 jam membuat sakit'], 'Makin sedikit tidurnya, makin besar waktu reaksinya.', { tabel: [['Lama tidur (jam)', 'Waktu reaksi (ms)'], ['8', '210'], ['6', '245'], ['4', '310']], tabelPolos: true }),
    pg('p2g', 2, 'Supaya percobaan penggaris jatuh adil, yang harus dibuat sama adalah…', ['Letak jari pada angka 0', 'Nama siswanya', 'Warna bajunya', 'Hasil tangkapannya'], 'Kalau jarinya mulai dari angka berbeda, jaraknya tidak bisa dibandingkan.'),
    isi('p2h', 1, 'Waktu reaksi 0,18 s sama dengan berapa ms?', 180, 'ms', ['s', 'm'], 't = 0,18 × 1.000 = 180 ms'),
    isi('p2i', 2, 'Sesudah latihan seminggu, waktu reaksi Fira turun dari 250 ms menjadi 200 ms. Berapa persen turunnya?', 20, '%', ['ms', 's'], 'turun = (250 − 200) / 250 × 100% = 20%'),
    pasang('p2j', 1, 'Pasangkan gerak dengan pusat pengaturnya.', [['Refleks lutut', 'Sumsum tulang belakang'], ['Memilih jawaban', 'Otak besar'], ['Berdiri satu kaki', 'Otak kecil']], 'Tiap gerak punya pusat yang berbeda.'),
    isi('p2k', 3, 'Mobil melaju 20 m/s. Pengemudi biasa bereaksi 0,7 s. Sambil membuka HP menjadi 1,6 s. Berapa meter tambahan jaraknya?', 18, 'm', ['s', 'm/s'], 'selisih waktu = 1,6 − 0,7 = 0,9 s\ntambahan = 20 × 0,9 = 18 m'),
    baru('p2l', 1, r => { const { m, d, e } = bukan(r, r => ({ m: r(18, 30) * 10, d: r(1, 4) * 10, e: r(0, 4) * 10 }), ({ m, d, e }) => (m === 210 && d === 30 && e === 0) || (m === 200 && d === 30)), L = [m + d, m + e, m - d - e]; return isi('p2l', 1, `Tiga data waktu reaksi: ${L.join(' ms, ')} ms. Berapa ms rata-ratanya?`, m, 'ms', ['s', 'cm'], `rata-rata = (${L.join(' + ')}) / 3 = ${m} ms`); }),
    baru('p2m', 2, r => { const { v, t } = bukan(r, r => ({ v: r(5, 25), t: r(5, 15) / 10 }), ({ v, t }) => (v === 15 && t === .8) || (v === 11 && t === .7)); return isi('p2m', 2, `Kendaraan melaju ${v} m/s. Waktu reaksi pengemudinya ${angka(t)} s. Berapa meter kendaraan melaju sebelum rem ditekan?`, +(v * t).toFixed(1), 'm', ['s', 'm/s'], `s = ${v} × ${angka(t)} = ${angka(v * t)} m`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 11, tujuan: ['Menjelaskan cara kerja alat indra', 'Memakai data untuk menjaga mata dan telinga'],
  langkah: [
    langkah('Lima pintu masuk',
      bicara(['bot', 'Tutup matamu. Apa saja yang masih bisa kamu ketahui tentang ruangan ini?', 'biasa'], ['box', 'Ada kipas bunyi, bau kapur, dan kursiku keras!', 'senang']),
      tabel([['Indra', 'Yang ditangkap'], ['Mata', 'cahaya'], ['Telinga', 'getaran bunyi'], ['Hidung', 'zat di udara'], ['Lidah', 'zat terlarut'], ['Kulit', 'tekanan, suhu, nyeri']]),
      cek('Makanan hambar saat pilek, karena…', ['Bau tidak sampai ke reseptor hidung', 'Lidahnya hilang rasa selamanya', 'Makanannya basi'], 'Sebagian besar rasa makanan sebenarnya berasal dari baunya.', 'Indra apa yang terganggu saat pilek?')),
    langkah('Pupil, si pengatur cahaya',
      alat('PupilMata', 'Ubah cahayanya dan lihat pupilnya.', { misi: { teks: 'Coba kelima keadaan cahaya.', hasil: 'Gelap: pupil melebar. Terang: pupil mengecil supaya mata tidak silau.' } }),
      cek('Mengatur lebar pupil termasuk gerak…', ['Refleks', 'Sadar', 'Rencana'], 'Kamu tidak pernah menyuruhnya.', 'Pernahkah kamu memerintah pupilmu?')),
    langkah('Mata yang perlu bantuan',
      tabel([['Keadaan', 'Bayangan jatuh', 'Kacamata'], ['Rabun jauh', 'di depan retina', 'lensa cekung'], ['Rabun dekat', 'di belakang retina', 'lensa cembung']]),
      cek('Tulisan di papan buram, tetapi buku jelas. Kacamatanya…', ['Lensa cekung', 'Lensa cembung', 'Kaca datar'], 'Itu rabun jauh.', 'Yang sulit dilihat jauh atau dekat?'),
      ingat('Aturan 20-20-20: tiap 20 menit menatap layar, lihat benda sejauh 20 kaki (6 m) selama 20 detik.')),
    langkah('Telinga dan batas amannya',
      teks('Bunyi menggetarkan gendang telinga, lalu tiga tulang kecil, lalu rambut halus di **koklea**. Rambut halus yang rusak tidak tumbuh lagi.'),
      tabel([['Keras bunyi', 'Batas aman sehari'], ['85 dB', '8 jam'], ['88 dB', '4 jam'], ['91 dB', '2 jam'], ['94 dB', '1 jam']]),
      cek('Dari tabel, tiap bunyi naik 3 dB, batas amannya…', ['Menjadi setengah', 'Berkurang 3 jam', 'Tetap'], 'Jadi 97 dB hanya aman 30 menit.', 'Bandingkan 8, 4, 2, 1.'),
      cekAngka('Kalau polanya sama, berapa menit batas aman bunyi 100 dB?', 15, 'menit', 'Konser dan earphone keras bisa mencapai itu.', 'Mulai dari 94 dB, 60 menit. Bagi dua, lalu bagi dua lagi.', '94 dB ke 100 dB naik 6 dB, jadi dibagi dua sebanyak 2 kali.\nbatas = 60 / (2 × 2) = 15 menit')),
    langkah('Lidah dan kulit',
      cek('Pernyataan yang benar tentang lidah…', ['Semua bagiannya bisa mengecap kelima rasa', 'Ujungnya hanya untuk manis', 'Tengahnya hanya untuk asin'], 'Peta rasa di lidah adalah salah paham lama yang sudah dibantah.', 'Coba letakkan garam di ujung lidahmu.'),
      cek('Ujung jari lebih peka daripada punggung, karena…', ['Reseptornya lebih rapat', 'Kulitnya lebih tebal', 'Jarinya lebih kecil'], 'Karena itu huruf Braille dibaca dengan ujung jari.', 'Banyak reseptor di tiap cm² tidak sama.')),
    langkah('Ringkasan',
      lab('Ukur pupil, cari titik jauh Hana dan Naufal, lalu pilihkan kacamata yang pas.'),
      catat('Tiap indra punya reseptor sendiri. Yang mengartikan adalah **otak**.', 'Pupil mengecil saat terang, melebar saat gelap.', 'Rabun jauh lensa cekung, rabun dekat lensa cembung.', 'Naik 3 dB, batas aman jadi setengah.'))
  ],
  latihan: [
    pasang('p3a', 1, 'Pasangkan indra dengan rangsangnya.', [['Mata', 'Cahaya'], ['Telinga', 'Getaran'], ['Hidung', 'Zat di udara']], 'Tiap reseptor hanya menanggapi rangsang tertentu.'),
    pg('p3b', 1, 'Saat masuk ke kamar gelap, pupil akan…', ['Melebar', 'Mengecil', 'Tetap', 'Tertutup'], 'Supaya lebih banyak cahaya masuk.'),
    urut('p3c', 1, 'Urutkan jalan bunyi di telinga.', ['Lubang telinga', 'Gendang telinga', 'Tulang pendengaran', 'Koklea', 'Saraf ke otak'], 'Getaran diubah menjadi impuls di koklea.'),
    pg('p3d', 1, 'Rabun jauh dibantu dengan…', ['Lensa cekung', 'Lensa cembung', 'Lensa datar', 'Cermin cekung'], 'Lensa cekung menggeser bayangan ke belakang sampai tepat di retina.'),
    isi('p3e', 2, 'Batas aman bunyi 91 dB adalah 2 jam sehari. Tiap naik 3 dB batasnya setengah. Berapa menit batas aman bunyi 97 dB?', 30, 'menit', ['jam', 'dB'], '2 jam = 120 menit\nNaik 6 dB, jadi dibagi dua sebanyak 2 kali.\nbatas = 120 / (2 × 2) = 30 menit'),
    bs('p3f', 1, 'Rambut halus di koklea yang rusak akan tumbuh lagi sesudah istirahat.', false, 'Kerusakannya menetap. Karena itu telinga harus dijaga sejak muda.'),
    pg('p3g', 2, 'Hasil uji dua titik di kulit. Bagian yang paling peka…', ['Ujung jari', 'Lengan', 'Punggung', 'Semuanya sama'], 'Makin kecil jarak yang masih terasa sebagai dua titik, makin peka.', { tabel: [['Bagian', 'Jarak terkecil yang terasa dua titik (mm)'], ['Ujung jari', '2'], ['Lengan', '35'], ['Punggung', '40']], tabelPolos: true }),
    isi('p3h', 2, 'Garis tengah pupil naik dari 2 mm menjadi 8 mm. Luasnya sebanding dengan kuadrat garis tengah. Berapa kali luasnya?', 16, 'kali', ['mm', 'cm'], 'garis tengah = 8 / 2 = 4 kali\nluas = 4 × 4 = 16 kali'),
    semua('p3i', 1, 'Pilih semua kebiasaan yang menjaga indra.', ['Menurunkan volume earphone', 'Memakai kacamata pelindung saat mengelas', 'Mengistirahatkan mata dari layar'], ['Mengorek telinga dengan benda tajam'], 'Benda tajam bisa merobek gendang telinga.'),
    pg('p3j', 1, 'Yang mengartikan rangsang menjadi "ini bau durian" adalah…', ['Otak', 'Hidung', 'Udara', 'Sumsum tulang belakang'], 'Hidung hanya menangkap dan mengirim kabarnya.'),
    pg('p3k', 3, 'Seseorang memindahkan tangan dari air es ke air biasa dan merasa hangat. Tangan lain dari air hangat ke air yang sama merasa dingin. Kesimpulannya…', ['Kulit menilai perubahan suhu, bukan angka suhunya', 'Suhu air berubah-ubah', 'Kulit setepat termometer', 'Tangan kiri lebih peka'], 'Karena itu suhu harus diukur dengan termometer.'),
    baru('p3l', 1, r => { const [k, a] = bukan(r, r => [r(0, 3), r(1, 3)], ([k, a]) => k + a > 5 || (a === 2 && k > 0)), d = 85 + 3 * k, j = 8 / 2 ** k; return isi('p3l', 1, `Batas aman bunyi ${d} dB adalah ${angka(j)} jam sehari. Tiap naik 3 dB batasnya setengah. Berapa menit batas aman bunyi ${d + 3 * a} dB?`, j * 60 / 2 ** a, 'menit', ['jam', 'dB'], `${angka(j)} × 60 = ${angka(j * 60)} menit\nbatas = ${angka(j * 60)} / ${2 ** a} = ${angka(j * 60 / 2 ** a)} menit`); }),
    baru('p3m', 2, r => { const { a, k } = bukan(r, r => ({ a: r(2, 4), k: pilih(r, [1.5, 2, 2.5, 3]) }), ({ a, k }) => a * k > 9); return isi('p3m', 2, `Garis tengah pupil naik dari ${a} mm menjadi ${angka(a * k)} mm. Luasnya sebanding dengan kuadrat garis tengah. Berapa kali luasnya?`, k * k, 'kali', ['mm', 'cm'], `garis tengah = ${angka(a * k)} / ${a} = ${angka(k)} kali\nluas = ${angka(k)} × ${angka(k)} = ${angka(k * k)} kali`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 11, tujuan: ['Menjelaskan kelenjar dan hormon', 'Menjelaskan pengaturan gula darah dari grafik'],
  langkah: [
    langkah('Pesan lewat darah',
      bicara(['box', 'Waktu dikejar angsa, jantungku berdebar sampai lima menit sesudahnya!', 'sedih'], ['bot', 'Itu kerja adrenalin. Ia beredar bersama darah, jadi hilangnya juga perlahan.']),
      banding(['Saraf', 'petrol', 'Lewat neuron', 'Sangat cepat', 'Sebentar'], ['Hormon', 'amber', 'Lewat darah', 'Lebih lambat', 'Lebih lama'])),
    langkah('Siapa mengeluarkan apa?',
      tabel([['Kelenjar', 'Hormon', 'Tugasnya'], ['Hipofisis', 'hormon pertumbuhan', 'mengatur tumbuh'], ['Tiroid', 'tiroksin', 'mengatur metabolisme'], ['Pankreas', 'insulin, glukagon', 'mengatur gula darah'], ['Anak ginjal', 'adrenalin', 'menyiapkan tubuh saat bahaya'], ['Testis dan ovarium', 'testosteron, estrogen', 'mengatur pubertas']]),
      cek('Garam dapur diberi yodium supaya…', ['Tiroid bisa membuat tiroksin', 'Rasanya lebih asin', 'Pankreas membuat insulin'], 'Kekurangan yodium bisa membuat tiroid membesar, namanya gondok.', 'Kelenjar apa yang memerlukan yodium?')),
    langkah('Insulin membuka pintu',
      teks('Sesudah makan, gula darah naik. Pankreas mengeluarkan **insulin**, yang membuka "pintu" sel supaya gula masuk. Saat gula darah turun, **glukagon** melepaskan gula simpanan dari hati.'),
      alat('GulaDarah', 'Ikuti gula darah selama 3 jam, dengan dan tanpa insulin yang bekerja baik.', { misi: { teks: 'Ikuti kedua keadaan sampai menit ke-180.', hasil: 'Insulin yang bekerja menurunkan gula darah dalam 2 sampai 3 jam. Tanpanya, gula tetap tinggi.' } })),
    langkah('Membaca angkanya',
      cekAngka('Gula darah naik dari 90 mg/dL menjadi 135 mg/dL. Berapa persen kenaikannya?', 50, '%', 'Naik sesudah makan itu wajar. Yang penting turun lagi.', 'Bagi kenaikannya dengan nilai awal.', 'kenaikan = (135 − 90) / 90 × 100% = 50%'),
      cek('Pada **diabetes**, yang terganggu adalah…', ['Pembuatan atau kerja insulin', 'Pembuatan adrenalin', 'Kerja tiroid'], 'Tipe 1: insulinnya hampir tidak dibuat. Tipe 2: selnya kurang menanggapi insulin.', 'Hormon apa yang memasukkan gula ke sel?'),
      ingat('Diabetes tipe 1 bukan karena banyak makan manis. Jangan mengejek teman yang harus menyuntikkan insulin.')),
    langkah('Hormon dan remaja',
      cek('Hormon pertumbuhan paling banyak keluar saat…', ['Tidur nyenyak', 'Bermain game tengah malam', 'Makan permen'], 'Remaja dianjurkan tidur 8 sampai 10 jam.', 'Kapan tubuh memperbaiki diri?')),
    langkah('Ringkasan',
      catat('Hormon dibuat kelenjar dan beredar bersama darah.', '**Insulin** menurunkan gula darah, **glukagon** menaikkannya.', 'Adrenalin menyiapkan tubuh saat bahaya, tiroksin mengatur metabolisme.', 'Saraf cepat dan sebentar, hormon lebih lambat dan lama.'))
  ],
  latihan: [
    pasang('p4a', 1, 'Pasangkan hormon dengan tugasnya.', [['Insulin', 'Menurunkan gula darah'], ['Adrenalin', 'Mempercepat denyut jantung'], ['Tiroksin', 'Mengatur metabolisme']], 'Glukagon berlawanan dengan insulin.'),
    pg('p4b', 1, 'Hormon sampai ke organ tujuannya lewat…', ['Darah', 'Saraf', 'Udara', 'Tulang'], 'Karena itu pengaruhnya lebih lambat daripada saraf.'),
    pg('p4c', 2, 'Kamu belum makan sejak pagi. Hormon yang bekerja menaikkan gula darahmu…', ['Glukagon', 'Insulin', 'Estrogen', 'Tiroksin'], 'Glukagon melepaskan gula simpanan dari hati.'),
    isi('p4d', 1, 'Gula darah turun dari 150 mg/dL menjadi 105 mg/dL. Berapa persen turunnya?', 30, '%', ['mg/dL', 'menit'], 'turun = (150 − 105) / 150 × 100% = 30%'),
    bs('p4e', 1, 'Orang kurus tidak mungkin terkena diabetes.', false, 'Tipe 1 bisa terjadi pada siapa saja, dan faktor keturunan juga berpengaruh.'),
    isi('p4f', 2, 'Gula darah turun dari 180 mg/dL menjadi 120 mg/dL dalam 40 menit. Berapa mg/dL turunnya tiap menit?', 1.5, 'mg/dL', ['menit', '%'], 'laju = (180 − 120) / 40 = 1,5 mg/dL tiap menit'),
    pg('p4g', 2, 'Data gula darah sesudah minum larutan gula. Yang perlu diperiksa lebih lanjut oleh dokter…', ['Q', 'P', 'R', 'Tidak ada'], 'P dan R kembali mendekati awal. Q tetap tinggi sesudah 120 menit.', { tabel: [['Orang', 'Menit 0', 'Menit 60', 'Menit 120'], ['P', '88', '135', '98'], ['Q', '140', '245', '230'], ['R', '92', '128', '95']], tabelPolos: true }),
    semua('p4h', 1, 'Pilih semua tubuh yang disiapkan adrenalin.', ['Denyut jantung lebih cepat', 'Napas lebih cepat', 'Pupil melebar'], ['Mengantuk'], 'Tubuh disiapkan untuk lari atau melawan.'),
    pg('p4i', 1, 'Gondok karena kekurangan yodium berhubungan dengan kelenjar…', ['Tiroid', 'Pankreas', 'Anak ginjal', 'Ovarium'], 'Tiroid memerlukan yodium untuk membuat tiroksin.'),
    urut('p4j', 1, 'Urutkan kejadian sesudah makan nasi.', ['Pati dicerna menjadi gula', 'Gula darah naik', 'Pankreas mengeluarkan insulin', 'Gula masuk ke sel', 'Gula darah turun'], 'Begitu gula darah turun, insulin ikut berkurang.'),
    pg('p4k', 3, 'Kalau pankreas terlalu banyak mengeluarkan insulin, gejala yang paling mungkin…', ['Lemas dan gemetar karena gula darah terlalu rendah', 'Gula darah naik terus', 'Tulang memanjang', 'Pendengaran menajam'], 'Insulin memasukkan gula ke sel. Kalau berlebihan, darah kekurangan gula dan otak kekurangan energi.'),
    baru('p4l', 1, r => { const { a, k } = bukan(r, r => ({ a: r(8, 10) * 10, k: r(1, 6) * 10 }), ({ a, k }) => a === 90 && k === 50); return isi('p4l', 1, `Gula darah naik dari ${a} mg/dL menjadi ${angka(a + a * k / 100)} mg/dL. Berapa persen kenaikannya?`, k, '%', ['mg/dL', 'menit'], `kenaikan = (${angka(a + a * k / 100)} − ${a}) / ${a} × 100% = ${k}%`); }),
    baru('p4m', 2, r => { const { z, l, t } = bukan(r, r => ({ z: r(18, 26) * 5, l: r(2, 8) / 4, t: r(2, 6) * 10 }), ({ l, t }) => (l * t) % 1 || (l === 1.5 && t === 40)), a = z + l * t; return isi('p4m', 2, `Gula darah turun dari ${a} mg/dL menjadi ${z} mg/dL dalam ${t} menit. Berapa mg/dL turunnya tiap menit?`, l, 'mg/dL', ['menit', '%'], `laju = (${a} − ${z}) / ${t} = ${angka(l)} mg/dL tiap menit`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 11, tujuan: ['Menjelaskan homeostasis dan umpan balik', 'Membaca data suhu, air, dan denyut tubuh'],
  langkah: [
    langkah('Suhu tubuh yang keras kepala',
      bicara(['bot', 'Di luar 34 °C, di dalam mal 20 °C. Berapa suhu tubuhmu di kedua tempat itu?', 'biasa'], ['box', 'Hampir sama? Kok bisa?', 'senang']),
      teks('**Homeostasis** adalah usaha tubuh menjaga keadaan dalamnya tetap seimbang, walaupun keadaan luarnya berubah.')),
    langkah('Saat panas dan dingin',
      alat('SuhuTubuh', 'Ubah suhu udara. Lihat apa yang dilakukan tubuh.', { misi: { teks: 'Coba suhu 34 °C atau lebih, lalu 14 °C atau kurang.', hasil: 'Panas: berkeringat dan pembuluh melebar. Dingin: menggigil dan pembuluh menyempit.' } }),
      cek('Keringat mendinginkan tubuh karena…', ['Menguap sambil mengambil panas', 'Airnya dingin', 'Menutup pori-pori'], 'Karena itu di udara lembap kita lebih gerah. Keringatnya sulit menguap.', 'Ingat pelajaran kalor: menguap memerlukan…')),
    langkah('Umpan balik',
      tabel([['Tahap', 'Contoh pada suhu'], ['Reseptor', 'merasakan suhu naik'], ['Pusat pengatur', 'hipotalamus di otak'], ['Pelaksana', 'kelenjar keringat'], ['Hasil', 'suhu turun lagi']]),
      cek('Cara kerjanya mirip…', ['AC yang mati sendiri saat ruangan sudah dingin', 'Lampu yang selalu menyala', 'Air terjun'], 'Begitu keadaannya kembali biasa, perintahnya berhenti. Ini disebut **umpan balik negatif**.', 'Mana yang mengatur dirinya sendiri?')),
    langkah('Menjaga air',
      tabel([['Keadaan', 'Yang dilakukan tubuh'], ['Kurang air', 'haus, urine sedikit dan pekat'], ['Banyak minum', 'urine banyak dan jernih']]),
      cekAngka('Selama olahraga, massa Bagas turun dari 50 kg menjadi 49,2 kg karena berkeringat. Berapa mL air yang perlu diganti? (1 kg air = 1.000 mL)', 800, 'mL', 'Kira-kira empat gelas.', 'Cari selisih massanya.', 'selisih = 50 − 49,2 = 0,8 kg\nair = 0,8 × 1.000 = 800 mL'),
      cekAngka('Selisih 0,8 kg itu berapa persen dari 50 kg?', 1.6, '%', 'Kehilangan 2% sudah menurunkan konsentrasi.', 'Bagi dengan massa awal.', 'persen = 0,8 / 50 × 100% = 1,6%')),
    langkah('Kalau keseimbangannya gagal',
      cekLain({ ...pasang('', 1, 'Pasangkan keadaan dengan yang terganggu.', [['Demam', 'Suhu tubuh'], ['Dehidrasi', 'Kadar air'], ['Diabetes', 'Gula darah']], 'Ketiganya gangguan keseimbangan.'), ya: 'Tubuh yang sehat terus-menerus mengembalikan ketiganya.', tidak: 'Apa yang naik atau turun pada tiap keadaan?' }),
      awas('Pusing, kulit panas dan kering, serta bingung di bawah terik bisa berarti serangan panas. Pindahkan ke tempat teduh, dinginkan tubuhnya, dan cari pertolongan medis.')),
    langkah('Ringkasan',
      catat('**Homeostasis** menjaga suhu, air, dan gula darah.', 'Panas: berkeringat. Dingin: menggigil.', 'Umpan balik negatif: perubahan dilawan sampai kembali seimbang.', 'Saraf dan hormon bekerja bersama.'))
  ],
  latihan: [
    pg('p5a', 1, 'Homeostasis berarti…', ['Menjaga keadaan dalam tubuh tetap seimbang', 'Tubuh selalu bertambah tinggi', 'Suhu udara dibuat tetap', 'Berhenti bernapas saat tidur'], 'Contohnya suhu, air, dan gula darah.'),
    pasang('p5b', 1, 'Pasangkan keadaan dengan tanggapan tubuh.', [['Kepanasan', 'Berkeringat'], ['Kedinginan', 'Menggigil'], ['Kurang air', 'Merasa haus']], 'Ketiganya mengembalikan keseimbangan.'),
    isi('p5c', 1, 'Massa pelari turun dari 60 kg menjadi 58,8 kg. Berapa mL air yang hilang? (1 kg air = 1.000 mL)', 1200, 'mL', ['kg', '%'], 'selisih = 60 − 58,8 = 1,2 kg\nair = 1,2 × 1.000 = 1.200 mL'),
    isi('p5d', 2, 'Massa pemain bola 55 kg. Ia kehilangan 1,1 kg air. Berapa persen massanya yang hilang?', 2, '%', ['kg', 'mL'], 'persen = 1,1 / 55 × 100% = 2%'),
    bs('p5e', 1, 'Menggigil menghasilkan panas karena otot bergerak cepat.', true, 'Otot yang bekerja menghasilkan panas.'),
    urut('p5f', 1, 'Urutkan umpan balik saat suhu tubuh naik.', ['Reseptor merasakan suhu naik', 'Hipotalamus memberi perintah', 'Kelenjar keringat bekerja', 'Keringat menguap', 'Suhu tubuh turun'], 'Begitu suhu kembali biasa, perintahnya berkurang.'),
    isi('p5g', 2, 'Menguapkan 1 g keringat mengambil panas sekitar 2.400 J. Berapa kJ panas yang diambil 50 g keringat?', 120, 'kJ', ['g', '°C'], 'panas = 50 × 2.400 = 120.000 J\npanas = 120.000 / 1.000 = 120 kJ'),
    pg('p5h', 2, 'Data urine satu siswa dalam sehari. Waktu ia paling kekurangan air…', ['Sesudah olahraga', 'Pagi', 'Malam', 'Sama sepanjang hari'], 'Urine paling sedikit dan paling pekat menandakan tubuh menahan air.', { tabel: [['Waktu', 'Volume (mL)', 'Warna kuning'], ['Pagi', '300', 'sedang'], ['Sesudah olahraga', '90', 'tua'], ['Malam', '350', 'muda']], tabelPolos: true }),
    semua('p5i', 1, 'Pilih semua yang dijaga lewat homeostasis.', ['Suhu tubuh', 'Kadar gula darah', 'Kadar air'], ['Warna rambut'], 'Warna rambut tidak naik turun setiap saat.'),
    pg('p5j', 2, 'Di udara yang sangat lembap, kita lebih mudah kepanasan karena…', ['Keringat sulit menguap', 'Keringat tidak keluar', 'Matahari lebih dekat', 'Darah berhenti mengalir'], 'Tanpa penguapan, panasnya tidak terbuang.'),
    pg('p5k', 3, 'Saat demam, seseorang bisa menggigil padahal suhunya 39 °C, karena…', ['Patokan suhu di otaknya dinaikkan, jadi ia merasa kedinginan', 'Termometernya rusak', 'Darahnya membeku', 'Kelenjar keringatnya hilang'], 'Hipotalamus menaikkan patokannya untuk melawan kuman. Tubuh lalu menambah panas sampai patokan itu.'),
    baru('p5l', 1, r => { const { m, d } = bukan(r, r => ({ m: r(40, 65), d: r(3, 15) / 10 }), ({ m, d }) => (m === 60 && d === 1.2) || (m === 50 && d === .8) || (m === 52 && d === .9)); return isi('p5l', 1, `Massa atlet turun dari ${m} kg menjadi ${angka(m - d)} kg karena berkeringat. Berapa mL air yang hilang? (1 kg air = 1.000 mL)`, Math.round(d * 1000), 'mL', ['kg', '%'], `selisih = ${m} − ${angka(m - d)} = ${angka(d)} kg\nair = ${angka(d)} × 1.000 = ${angka(d * 1000)} mL`); }),
    baru('p5m', 2, r => { const { m, k } = bukan(r, r => ({ m: r(8, 14) * 5, k: r(2, 6) / 2 }), ({ m, k }) => m === 55 && k === 2), d = +(m * k / 100).toFixed(3); return isi('p5m', 2, `Massa seorang pelari ${m} kg. Ia kehilangan ${angka(d, 3)} kg air. Berapa persen massanya yang hilang?`, k, '%', ['kg', 'mL'], `persen = ${angka(d, 3)} / ${m} × 100% = ${angka(k)}%`); })
  ]
};

const cekAwal = [
  pg('a1', 1, 'Pusat pengatur tubuh yang ada di dalam tengkorak adalah…', ['Otak', 'Jantung', 'Lambung', 'Ginjal'], 'Otak termasuk sistem saraf pusat.', { p: 1 }),
  pg('a2', 1, 'Menarik tangan dari benda panas tanpa berpikir disebut gerak…', ['Refleks', 'Sadar', 'Lurus', 'Rencana'], 'Terjadi sangat cepat untuk melindungi tubuh.', { p: 2 }),
  pg('a3', 2, 'Batas aman 85 dB adalah 8 jam. Tiap naik 3 dB batasnya setengah. Batas aman 88 dB…', ['4 jam', '5 jam', '16 jam', '2 jam'], '8 / 2 = 4 jam', { p: 3 }),
  pg('a4', 1, 'Zat pengatur yang dibawa darah disebut…', ['Hormon', 'Impuls', 'Enzim', 'Vitamin'], 'Hormon dibuat oleh kelenjar.', { p: 4 }),
  pg('a5', 1, 'Tubuh berkeringat saat panas supaya…', ['Suhunya turun', 'Kulitnya wangi', 'Massanya bertambah', 'Darahnya mengental'], 'Penguapan keringat membuang panas.', { p: 5 })
];
const cekAkhir = [
  pg('z1', 1, 'Bagian neuron yang menerima impuls adalah…', ['Dendrit', 'Akson', 'Mielin', 'Sinapsis'], 'Akson yang meneruskannya.', { p: 1 }),
  pg('z2', 1, 'Pusat gerak refleks saat menginjak paku adalah…', ['Sumsum tulang belakang', 'Otak besar', 'Otak kecil', 'Otot kaki'], 'Jalurnya tidak menunggu otak.', { p: 2 }),
  pg('z3', 2, 'Batas aman 94 dB adalah 1 jam. Batas aman 97 dB…', ['30 menit', '2 jam', '57 menit', '15 menit'], '60 / 2 = 30 menit', { p: 3 }),
  pg('z4', 1, 'Hormon yang menurunkan gula darah…', ['Insulin', 'Glukagon', 'Adrenalin', 'Tiroksin'], 'Insulin memasukkan gula ke dalam sel.', { p: 4 }),
  pg('z5', 1, 'Saat kedinginan, pembuluh darah di kulit…', ['Menyempit', 'Melebar', 'Menghilang', 'Pecah'], 'Supaya panas tidak banyak keluar.', { p: 5 })
];

const kartu = [
  ['Neuron', 'Dendrit menerima, badan sel mengolah, akson meneruskan.'],
  ['Saraf pusat', 'Otak dan sumsum tulang belakang.'],
  ['Saraf sensorik dan motorik', 'Sensorik membawa kabar ke pusat, motorik membawa perintah ke otot.'],
  ['Bagian otak', 'Besar untuk berpikir, kecil untuk keseimbangan, batang untuk napas dan denyut.'],
  ['Gerak refleks', 'Reseptor, sensorik, sumsum tulang belakang, motorik, otot.'],
  ['Waktu rambat impuls', 't = s / v'],
  ['Pupil', 'Mengecil saat terang, melebar saat gelap.'],
  ['Batas aman bunyi', '85 dB 8 jam. Tiap naik 3 dB menjadi setengah.'],
  ['Insulin dan glukagon', 'Insulin menurunkan gula darah, glukagon menaikkannya.'],
  ['Adrenalin', 'Dari anak ginjal. Menyiapkan tubuh saat bahaya.'],
  ['Tiroksin', 'Dari tiroid, memerlukan yodium. Mengatur metabolisme.'],
  ['Homeostasis', 'Menjaga keadaan dalam tubuh tetap seimbang.'],
  ['Umpan balik negatif', 'Perubahan dilawan sampai kembali ke keadaan semula.']
];

const tanya = [
  { tanya: 'Benar tidak kita cuma pakai 10% otak?', alur: [
    { bot: 'Saat tidur, otakmu masih mengatur napas?', opsi: ['Ya', 'Tidak'], ya: 'Jadi tidak pernah benar-benar berhenti.', tidak: 'Kalau berhenti, kamu tidak bernapas.' },
    { bot: 'Kalau 90% otak tidak dipakai, luka kecil di otak seharusnya…', opsi: ['Tidak terasa', 'Berbahaya'], ya: 'Padahal luka kecil saja sering mengganggu. Jadi anggapan itu keliru.', tidak: 'Ya, nyatanya berbahaya. Kalau 90% tidak dipakai, seharusnya tidak terasa.' }
  ], tutup: 'Semua bagian otak dipakai, hanya tidak semuanya paling aktif pada saat yang sama.' },
  { tanya: 'Kenapa sakitnya terasa sesudah tangan ditarik?', alur: [
    { bot: 'Jalur mana yang lebih pendek dari tangan?', opsi: ['Sampai sumsum tulang belakang', 'Sampai otak'], ya: 'Jadi perintah menarik keluar dari sana dulu.', tidak: 'Otak ada lebih jauh di atas.' },
    { bot: 'Rasa sakit disadari di…', opsi: ['Otak', 'Tangan'], ya: 'Kabarnya baru sampai sedikit kemudian.', tidak: 'Tangan hanya mengirim kabarnya.' }
  ], tutup: 'Tangan ditarik oleh sumsum tulang belakang. Otak baru menerima kabarnya sesudah itu.' },
  { tanya: 'Peta rasa di lidah salah, ya?', alur: [
    { bot: 'Coba letakkan garam di ujung lidah. Asinnya terasa?', opsi: ['Terasa', 'Tidak'], ya: 'Padahal menurut peta lama, ujung hanya untuk manis.', tidak: 'Coba lagi dengan garam yang dibasahi.' },
    { bot: 'Jadi tiap bagian lidah bisa mengecap…', opsi: ['Semua rasa', 'Satu rasa saja'], ya: 'Hanya sedikit berbeda kepekaannya.', tidak: 'Percobaan garam tadi membantahnya.' }
  ], tutup: 'Manis, asin, asam, pahit, dan umami bisa dikecap di semua bagian lidah.' },
  { tanya: 'Makan gula banyak langsung kena diabetes?', alur: [
    { bot: 'Diabetes terjadi karena gangguan…', opsi: ['Insulin', 'Lidah'], ya: 'Entah kurang dibuat atau kurang ditanggapi.', tidak: 'Lidah hanya mengecap.' },
    { bot: 'Kelebihan berat badan dan kurang gerak bertahun-tahun membuat risiko tipe 2…', opsi: ['Naik', 'Turun'], ya: 'Minuman manis ikut menambahnya.', tidak: 'Selnya makin sulit menanggapi insulin.' }
  ], tutup: 'Tidak langsung. Tetapi kebiasaan minum manis menaikkan risiko tipe 2. Tipe 1 punya sebab yang berbeda.' },
  { tanya: 'Kenapa minum es saat panas tetap berkeringat?', alur: [
    { bot: 'Sebagian besar panasmu dibuang lewat…', opsi: ['Penguapan keringat', 'Es di perut'], ya: 'Esnya hanya membantu sedikit.', tidak: 'Segelas es menyerap sedikit panas saja.' },
    { bot: 'Air yang kamu minum dipakai untuk…', opsi: ['Membuat keringat lagi', 'Menghentikan keringat'], ya: 'Karena itu minum penting saat panas.', tidak: 'Tubuh justru perlu air untuk berkeringat.' }
  ], tutup: 'Air dingin menyegarkan, tetapi pendingin utamanya tetap penguapan keringat. Minumlah cukup.' },
  { tanya: 'Hormon hanya ada pada remaja, ya?', alur: [
    { bot: 'Bayi perlu mengatur gula darah?', opsi: ['Perlu', 'Tidak'], ya: 'Insulin bekerja sejak lahir.', tidak: 'Bayi juga makan dan memakai gula.' },
    { bot: 'Yang berubah besar saat pubertas adalah…', opsi: ['Hormon estrogen dan testosteron', 'Semua hormon baru muncul'], ya: 'Jumlahnya naik.', tidak: 'Banyak hormon sudah ada sejak bayi.' }
  ], tutup: 'Hormon bekerja sepanjang hidup. Saat remaja, sebagian jumlahnya naik cepat.' }
];

export default {
  id: 'ipa9-1', pertemuan: [P1, P2, P3, P4, P5], cekAwal, cekAkhir, kartu, tanya,
  alat: { JalurSaraf, Pilah, PenggarisJatuh, PupilMata, GulaDarah, SuhuTubuh }
};
