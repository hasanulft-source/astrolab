// IPA IX, Bab 2: Zat Aditif dan Zat Adiktif. Isi permanen untuk siswa: materi empat pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Zat adiktif dibahas untuk pencegahan: dampak, ketergantungan, cara menolak, dan tempat meminta tolong. Tidak ada cara pakai atau takaran.
import { BatasAsupan, BiayaRokok, GulaMinuman } from '../../alat/makanan';
import { Pilah } from '../../alat/ukur';
import { alat, angka, awas, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, ingat, isi, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const bukan = (r, buat, tolak) => { let x; do x = buat(r); while (tolak(x)); return x; };

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 10, tujuan: ['Mengelompokkan zat aditif menurut tugasnya', 'Membaca komposisi pada label makanan'],
  langkah: [
    langkah('Mi yang kuningnya mencolok',
      bicara(['box', 'Mi ini kuningnya terang sekali. Kunyitnya pasti sebaskom!', 'senang'], ['bot', 'Belum tentu kunyit. Coba balik bungkusnya dan baca komposisinya.']),
      teks('**Zat aditif** adalah zat yang ditambahkan ke makanan dengan tujuan tertentu, misalnya supaya awet, berwarna, atau lebih gurih.')),
    langkah('Lima tugas utama',
      tabel([['Jenis', 'Alami', 'Buatan'], ['Pewarna', 'kunyit, pandan', 'tartrazin'], ['Pemanis', 'gula, madu', 'sakarin, aspartam'], ['Pengawet', 'garam, gula', 'natrium benzoat'], ['Penyedap', 'bawang, terasi', 'MSG'], ['Pengental', 'agar-agar', 'CMC']]),
      cek('Ikan asin tahan lama karena garam…', ['Menarik air dari kuman', 'Membuat ikan berwarna', 'Menambah udara'], 'Tanpa air, kuman sulit hidup.', 'Kuman memerlukan apa untuk hidup?')),
    langkah('Pilah komposisinya',
      alat('Pilah', 'Alami atau buatan?', { sebut: 'Bahan', kotak: ['Alami', 'Buatan'], isi: [
        ['Daun pandan', 0, 'Memberi warna hijau dan wangi.'], ['Tartrazin', 1, 'Pewarna kuning buatan. Kodenya CI 19140.'], ['Kunyit', 0, 'Memberi warna kuning.'], ['Natrium benzoat', 1, 'Pengawet pada saus dan minuman.'], ['Gula aren', 0, 'Pemanis dari nira.'], ['Aspartam', 1, 'Pemanis buatan, jauh lebih manis daripada gula.']], misi: { teks: 'Kelompokkan keenam bahan.', hasil: 'Alami belum tentu boleh tanpa batas, buatan belum tentu berbahaya. Yang menentukan jenis dan takarannya.' } })),
    langkah('Yang dilarang',
      teks('Beberapa zat **bukan** untuk makanan, berapa pun banyaknya: **formalin**, **boraks**, dan pewarna tekstil **rodamin B**.'),
      tabel([['Zat', 'Tugas aslinya', 'Ciri makanan yang patut dicurigai'], ['Formalin', 'mengawetkan jenazah', 'tahu kenyal, tidak dihinggapi lalat'], ['Boraks', 'bahan pembersih', 'bakso sangat kenyal'], ['Rodamin B', 'pewarna kain', 'merah muda menyala, menempel di tangan']]),
      cek('Kerupuk berwarna merah muda menyala dan warnanya menempel di jari. Sebaiknya…', ['Tidak dimakan', 'Dicuci lalu dimakan', 'Digoreng lebih lama'], 'Ciri itu patut dicurigai. Kepastiannya lewat uji laboratorium.', 'Apa warna itu untuk makanan?')),
    langkah('Lebih manis, lebih sedikit',
      cekAngka('Sakarin kira-kira 300 kali lebih manis daripada gula. Untuk menggantikan 60 g gula, berapa g sakarin yang diperlukan?', .2, 'g', 'Karena itu takarannya harus sangat teliti.', 'Bagi 60 dengan 300.', 'massa = 60 / 300 = 0,2 g'),
      ingat('Cek **KLIK** sebelum membeli: **k**emasan, **l**abel, **i**zin edar, **k**edaluwarsa.')),
    langkah('Ringkasan',
      catat('Zat aditif punya tujuan: mewarnai, memaniskan, mengawetkan, menyedapkan, mengentalkan.', 'Bisa alami atau buatan. Yang penting jenis dan takarannya.', 'Formalin, boraks, dan rodamin B dilarang untuk makanan.', 'Biasakan membaca komposisi.'))
  ],
  latihan: [
    pasang('p1a', 1, 'Pasangkan zat dengan tugasnya.', [['Natrium benzoat', 'Pengawet'], ['Tartrazin', 'Pewarna'], ['MSG', 'Penyedap']], 'Ketiganya sering ditulis di komposisi.'),
    semua('p1b', 1, 'Pilih semua pewarna alami.', ['Kunyit', 'Daun pandan', 'Bunga telang'], ['Tartrazin'], 'Tartrazin pewarna buatan.'),
    pg('p1c', 1, 'Zat yang dilarang untuk makanan, walaupun sedikit…', ['Boraks', 'Garam', 'Natrium benzoat', 'MSG'], 'Boraks bahan pembersih, bukan bahan makanan.'),
    isi('p1d', 2, 'Aspartam kira-kira 200 kali lebih manis daripada gula. Untuk menggantikan 50 g gula, berapa g aspartam?', .25, 'g', ['mg', 'kg'], 'massa = 50 / 200 = 0,25 g'),
    bs('p1e', 1, 'Semua zat aditif buatan berbahaya, berapa pun takarannya.', false, 'Yang diizinkan sudah diuji dan punya batas aman.'),
    pg('p1f', 2, 'Urutan komposisi pada label ditulis dari yang paling banyak. Dari label ini, bahan terbanyak adalah…', ['Gula', 'Air', 'Perisa', 'Pengawet'], 'Gula ditulis pertama.', { tabel: [['Urutan', 'Komposisi'], ['1', 'Gula'], ['2', 'Air'], ['3', 'Perisa jeruk'], ['4', 'Natrium benzoat']], tabelPolos: true }),
    pg('p1g', 1, 'Buah dibuat manisan supaya lebih awet. Yang mengawetkan adalah…', ['Gula dalam jumlah banyak', 'Udara', 'Plastik pembungkus saja', 'Cahaya'], 'Gula menarik air dari kuman, seperti garam.'),
    isi('p1h', 1, 'Satu kemasan saus berisi 340 g. Pengawetnya 1 g tiap 1.000 g saus. Berapa g pengawetnya?', .34, 'g', ['mg', 'kg'], 'massa = 340 / 1.000 = 0,34 g'),
    pg('p1i', 2, 'Tahu tetap kenyal dan tidak busuk sesudah 4 hari di suhu ruang tanpa lalat yang hinggap. Yang patut dicurigai…', ['Formalin', 'Kunyit', 'Gula', 'Garam dapur'], 'Tahu segar biasanya rusak dalam 1 sampai 2 hari.'),
    urut('p1j', 1, 'Urutkan dari yang paling manis untuk massa yang sama.', ['Sukralosa (600 kali gula)', 'Sakarin (300 kali gula)', 'Aspartam (200 kali gula)', 'Gula'], 'Makin manis zatnya, makin sedikit yang diperlukan.'),
    pg('p1k', 3, 'Dua keripik sama rasanya. Keripik P tanpa pengawet, tahan 1 minggu. Keripik Q berpengawet sesuai aturan, tahan 6 bulan. Pendapat yang paling seimbang…', ['Keduanya aman, dipilih menurut kapan akan dimakan', 'Q pasti beracun', 'P pasti lebih bergizi', 'Tanggal kedaluwarsa tidak perlu dilihat'], 'Pengawet yang sesuai batas mencegah kuman tumbuh. P aman kalau dimakan sebelum rusak.'),
    baru('p1l', 1, r => { const [n, k] = pilih(r, [['Sakarin', 300], ['Aspartam', 200], ['Sukralosa', 600]]), m = bukan(r, r => r(1, 12) * 30, m => (k === 300 && (m === 60 || m === 90)) || (m / k * 1000) % 1); return isi('p1l', 1, `${n} kira-kira ${k} kali lebih manis daripada gula. Untuk menggantikan ${m} g gula, berapa g ${n.toLowerCase()}?`, +(m / k).toFixed(4), 'g', ['mg', 'kg'], `massa = ${m} / ${k} = ${angka(m / k, 3)} g`); }),
    baru('p1m', 2, r => { const { m, k } = bukan(r, r => ({ m: r(2, 20) * 50, k: r(1, 5) / 5 }), ({ m, k }) => (m * k / 10) % 1), g = m * k; return isi('p1m', 2, `Sebotol sirop berisi ${angka(m)} g. Pengawetnya ${angka(k)} g tiap 1.000 g sirop. Berapa mg pengawetnya?`, g, 'mg', ['g', 'kg'], `massa = ${angka(m)} / 1.000 × ${angka(k)} = ${angka(g / 1000, 3)} g\nmassa = ${angka(g / 1000, 3)} × 1.000 = ${angka(g)} mg`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 11, tujuan: ['Menghitung batas asupan harian', 'Menilai kandungan gula dari label'],
  langkah: [
    langkah('Boleh, tetapi seberapa banyak?',
      bicara(['bot', 'Pengawet di jajanan ini diizinkan. Berarti boleh makan sepuluh bungkus?', 'biasa'], ['box', 'Boleh! Eh… tidak, ya?', 'sedih']),
      teks('Tiap zat aditif punya **batas asupan harian**: banyaknya yang masih aman dimakan setiap hari seumur hidup.')),
    langkah('Menghitung batasmu',
      rumus('B = a × m', ['B', 'batas asupan sehari', 'mg'], ['a', 'batas tiap kg massa tubuh', 'mg/kg'], ['m', 'massa tubuh', 'kg']),
      contoh('Pengawet minuman', 'Misalkan batasnya 5 mg/kg. Berapa batas sehari untuk Naufal yang massanya 44 kg?', [['B = a × m', 'B = 5 × 44 = 220 mg']], '220 mg'),
      cekAngka('Batas suatu pewarna 7,5 mg/kg. Berapa batas untuk anak 20 kg?', 150, 'mg', 'Adikmu batasnya lebih kecil daripada kamu.', 'Kalikan dengan massa tubuhnya.', 'B = 7,5 × 20 = 150 mg')),
    langkah('Berapa bungkus?',
      alat('BatasAsupan', 'Misalkan batasnya 5 mg/kg dan tiap bungkus berisi 45 mg pengawet.', { misi: { m: 40, n: 4, teks: 'Untuk massa 40 kg, cari bungkus terbanyak yang belum melewati batas.', hasil: '4 bungkus berisi 180 mg, masih di bawah 200 mg. Bungkus kelima melewatinya.' } }),
      cek('Adik 20 kg makan jajanan yang sama banyak denganmu. Risikonya…', ['Lebih besar untuk adik', 'Sama saja', 'Lebih kecil untuk adik'], 'Batasnya hanya 100 mg.', 'Batas siapa yang lebih kecil?')),
    langkah('Gula juga dihitung',
      teks('Kementerian Kesehatan menganjurkan gula paling banyak **50 g sehari**, kira-kira 4 sendok makan.'),
      alat('GulaMinuman', 'Pilih minuman dan banyak gelasnya. Isi gulanya perkiraan.', { misi: { k: 3, teks: 'Pilih boba. Cari banyak gelas yang gulanya tidak lewat 50 g.', hasil: 'Satu gelas saja sudah 90% dari batas sehari. Belum termasuk gula dari makanan lain.' } }),
      cekAngka('Label botol 500 mL menulis gula 11 g tiap 100 mL. Berapa g gula sebotol?', 55, 'g', 'Sebotol sudah lewat batas 50 g.', '500 mL itu lima kali 100 mL.', 'gula = 500 / 100 × 11 = 55 g'),
      awas('Banyak label menulis "per sajian". Sebotol bisa berisi dua sajian, jadi angkanya harus dikalikan.')),
    langkah('Ringkasan',
      catat('**B = a × m**', 'Makin kecil massa tubuh, makin kecil batasnya.', 'Gula paling banyak 50 g sehari.', 'Periksa takaran saji sebelum membaca angka di label.'))
  ],
  latihan: [
    isi('p2a', 1, 'Batas suatu pengawet 5 mg/kg. Berapa batas sehari untuk siswa 48 kg?', 240, 'mg', ['kg', 'g'], 'B = 5 × 48 = 240 mg'),
    isi('p2b', 2, 'Batas suatu pemanis 40 mg/kg. Satu kaleng berisi 180 mg. Berapa kaleng batas sehari untuk orang 45 kg?', 10, 'kaleng', ['mg', 'kg'], 'B = 40 × 45 = 1.800 mg\nbanyak = 1.800 / 180 = 10 kaleng'),
    isi('p2c', 1, 'Minuman 350 mL mengandung gula 12 g tiap 100 mL. Berapa g gulanya?', 42, 'g', ['mL', 'mg'], 'gula = 350 / 100 × 12 = 42 g'),
    pg('p2d', 1, 'Dua orang memakan pengawet sama banyak. Yang lebih dulu melewati batas…', ['Yang massanya lebih kecil', 'Yang massanya lebih besar', 'Keduanya sama', 'Yang lebih tua'], 'Batasnya sebanding dengan massa tubuh.'),
    isi('p2e', 2, 'Label: 1 sajian = 200 mL, gula 18 g tiap sajian. Botolnya 600 mL. Berapa g gula sebotol?', 54, 'g', ['mL', 'mg'], 'banyak sajian = 600 / 200 = 3\ngula = 3 × 18 = 54 g'),
    bs('p2f', 1, 'Batas asupan harian adalah banyaknya zat yang harus dimakan setiap hari.', false, 'Itu batas paling banyak yang masih aman, bukan kebutuhan.'),
    pg('p2g', 2, 'Data gula tiap 100 mL. Minuman yang sebotolnya mengandung gula paling banyak…', ['Q', 'P', 'R', 'Ketiganya sama'], 'P: 250 / 100 × 12 = 30 g. Q: 600 / 100 × 8 = 48 g. R: 350 / 100 × 10 = 35 g.', { tabel: [['Minuman', 'Isi (mL)', 'Gula tiap 100 mL (g)'], ['P', '250', '12'], ['Q', '600', '8'], ['R', '350', '10']], tabelPolos: true }),
    isi('p2h', 1, 'Segelas teh manis mengandung 20 g gula. Berapa persen dari batas 50 g?', 40, '%', ['g', 'mg'], 'persen = 20 / 50 × 100% = 40%'),
    semua('p2i', 1, 'Pilih semua akibat terlalu banyak gula dalam waktu lama.', ['Gigi berlubang', 'Berat badan berlebih', 'Risiko diabetes tipe 2 naik'], ['Tinggi badan bertambah cepat'], 'Gula tidak membuat tubuh lebih tinggi.'),
    urut('p2j', 2, 'Urutkan cara menghitung bungkus yang masih aman.', ['Cari batas tiap kg massa tubuh', 'Kalikan dengan massa tubuh', 'Baca isi zat tiap bungkus', 'Bagi batas dengan isi tiap bungkus'], 'Hasilnya dibulatkan ke bawah supaya tidak melewati batas.'),
    isi('p2k', 3, 'Batas pengawet 5 mg/kg. Ihsan 36 kg sudah minum sebotol yang berisi 120 mg. Saus mengandung 15 mg tiap sendok. Berapa sendok lagi yang masih aman?', 4, 'sendok', ['mg', 'kg'], 'B = 5 × 36 = 180 mg\nsisa = 180 − 120 = 60 mg\nbanyak = 60 / 15 = 4 sendok'),
    baru('p2l', 1, r => { const { a, m } = bukan(r, r => ({ a: pilih(r, [2, 3, 4, 5, 7.5, 15]), m: r(15, 60) }), ({ a, m }) => (a === 5 && [42, 44, 48].includes(m)) || (a === 7.5 && m === 20)); return isi('p2l', 1, `Batas suatu zat aditif ${angka(a)} mg/kg. Berapa batas sehari untuk orang ${m} kg?`, a * m, 'mg', ['kg', 'g'], `B = ${angka(a)} × ${m} = ${angka(a * m)} mg`); }),
    baru('p2m', 2, r => { const { v, g } = bukan(r, r => ({ v: r(4, 15) * 50, g: r(4, 13) }), ({ v, g }) => (v === 350 && g === 12) || (v === 500 && g === 11) || (v === 450 && g === 10)); return isi('p2m', 2, `Minuman ${v} mL mengandung gula ${g} g tiap 100 mL. Berapa g gulanya?`, v * g / 100, 'g', ['mL', 'mg'], `gula = ${v} / 100 × ${g} = ${angka(v * g / 100)} g`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 11, tujuan: ['Menjelaskan zat adiktif dan ketergantungan', 'Menjelaskan dampaknya pada tubuh'],
  langkah: [
    langkah('Mirip namanya, beda artinya',
      bicara(['box', 'Aditif dan adiktif itu sama, kan? Cuma beda satu huruf.', 'biasa'], ['bot', 'Bedanya besar. Yang satu ditambahkan ke makanan, yang satu membuat orang ketagihan.']),
      teks('**Zat adiktif** adalah zat yang membuat pemakainya **ketergantungan**. Tubuh atau pikirannya sulit berhenti.')),
    langkah('Bagaimana orang bisa ketergantungan?',
      teks('Zat adiktif membuat otak melepaskan **dopamin**, zat rasa senang, terlalu banyak. Lama-lama otak menyesuaikan diri, sehingga tanpa zat itu ia merasa gelisah.'),
      cekLain({ ...urut('', 1, 'Urutkan terjadinya ketergantungan.', ['Mencoba karena penasaran atau diajak', 'Otak terbiasa dengan zatnya', 'Perlu lebih banyak untuk rasa yang sama', 'Gelisah dan sakit kalau tidak memakai'], 'Otak remaja lebih mudah terbiasa.'), ya: 'Karena itu cara paling aman adalah tidak pernah memulai.', tidak: 'Dimulai dari mencoba.' })),
    langkah('Tiga kelompok',
      tabel([['Kelompok', 'Contoh', 'Aturan'], ['Bukan narkotika', 'nikotin, kafein, alkohol', 'dibatasi umur dan tempat'], ['Narkotika', 'ganja, heroin, sabu', 'dilarang, kecuali obat dari dokter'], ['Psikotropika', 'obat tidur tertentu', 'hanya dengan resep']]),
      cek('Morfin dipakai di rumah sakit untuk nyeri berat. Artinya…', ['Boleh hanya dengan pengawasan dokter', 'Boleh dibeli siapa saja', 'Tidak membuat ketergantungan'], 'Zatnya sama, yang membedakan alasan dan pengawasannya.', 'Siapa yang menentukan pemakaiannya?')),
    langkah('Dampaknya',
      tabel([['Zat', 'Dampak'], ['Nikotin', 'jantung berdebar, pembuluh darah menyempit'], ['Alkohol', 'reaksi lambat, hati rusak'], ['Narkotika', 'otak rusak, henti napas, kematian'], ['Kafein berlebih', 'sulit tidur, berdebar']]),
      cek('Pengemudi yang minum alkohol berbahaya karena…', ['Waktu reaksinya lebih lama', 'Matanya lebih tajam', 'Tenaganya bertambah'], 'Ingat Bab 1: terlambat 1 sekon pada 20 m/s berarti 20 m lebih jauh.', 'Apa pengaruhnya pada saraf?'),
      cekAngka('Waktu reaksi naik dari 0,2 s menjadi 0,5 s karena alkohol. Motor melaju 12 m/s. Berapa meter tambahan jaraknya?', 3.6, 'm', 'Kira-kira sepanjang satu mobil.', 'Kalikan selisih waktunya dengan kelajuan.', 'selisih = 0,5 − 0,2 = 0,3 s\ntambahan = 12 × 0,3 = 3,6 m')),
    langkah('Bisa ditolong',
      teks('Ketergantungan adalah gangguan kesehatan yang bisa diobati. Orang yang mengalaminya perlu bantuan, bukan ejekan.'),
      ingat('Bicara dengan orang tua, guru BK, atau puskesmas. Layanan BNN: **184**.'),
      cek('Temanmu mengaku pernah memakai obat terlarang dan takut. Yang paling membantu…', ['Menemaninya bicara dengan orang dewasa yang dipercaya', 'Menyebarkannya di grup kelas', 'Berpura-pura tidak mendengar'], 'Makin cepat ditolong, makin mudah pulih.', 'Siapa yang bisa memberi bantuan nyata?')),
    langkah('Ringkasan',
      catat('**Aditif** ditambahkan ke makanan, **adiktif** membuat ketergantungan.', 'Otak terbiasa, lalu meminta lebih banyak.', 'Kelompoknya: bukan narkotika, narkotika, psikotropika.', 'Ketergantungan bisa ditolong. Mintalah bantuan lebih awal.'))
  ],
  latihan: [
    pg('p3a', 1, 'Zat adiktif adalah zat yang…', ['Menimbulkan ketergantungan', 'Mengawetkan makanan', 'Mewarnai makanan', 'Menambah vitamin'], 'Zat aditif yang ditambahkan ke makanan.'),
    pasang('p3b', 1, 'Pasangkan zat dengan tempat ditemukannya.', [['Nikotin', 'Rokok'], ['Kafein', 'Kopi dan teh'], ['Alkohol', 'Minuman keras']], 'Ketiganya memengaruhi saraf.'),
    bs('p3c', 1, 'Zat aditif dan zat adiktif berarti sama.', false, 'Aditif ditambahkan ke makanan, adiktif membuat ketergantungan.'),
    pg('p3d', 1, 'Zat di otak yang memberi rasa senang dan dikacaukan oleh zat adiktif adalah…', ['Dopamin', 'Insulin', 'Hemoglobin', 'Keratin'], 'Pelepasannya jadi berlebihan.'),
    semua('p3e', 1, 'Pilih semua tanda yang perlu diperhatikan pada teman yang mungkin butuh bantuan.', ['Menarik diri dari teman', 'Nilai turun tiba-tiba', 'Sering meminjam uang tanpa alasan jelas'], ['Rajin berolahraga'], 'Tanda ini belum tentu karena zat adiktif. Ajak bicara baik-baik, jangan langsung menuduh.'),
    isi('p3f', 2, 'Waktu reaksi naik dari 0,25 s menjadi 0,65 s. Mobil melaju 15 m/s. Berapa meter tambahan jaraknya?', 6, 'm', ['s', 'm/s'], 'selisih = 0,65 − 0,25 = 0,4 s\ntambahan = 15 × 0,4 = 6 m'),
    pg('p3g', 2, 'Data rekaan: umur pertama kali mencoba dan persen yang menjadi ketergantungan. Kesimpulannya…', ['Makin muda mencoba, makin besar risikonya', 'Umur tidak berpengaruh', 'Makin tua makin besar risikonya', 'Semua yang mencoba pasti ketergantungan'], 'Angka paling besar ada pada umur paling muda.', { tabel: [['Umur mencoba', 'Menjadi ketergantungan'], ['di bawah 15 tahun', '40%'], ['15–17 tahun', '25%'], ['di atas 20 tahun', '10%']], tabelPolos: true }),
    pg('p3h', 1, 'Obat psikotropika boleh dipakai kalau…', ['Diresepkan dokter dan diminum sesuai aturan', 'Dibeli dari teman', 'Dosisnya ditambah sendiri', 'Disimpan untuk teman yang lain'], 'Obat orang lain tidak boleh dipakai.'),
    urut('p3i', 2, 'Urutkan langkah menolong teman yang bercerita tentang masalahnya.', ['Dengarkan tanpa menghakimi', 'Tanyakan apakah ia aman sekarang', 'Ajak menemui orang dewasa yang dipercaya', 'Tetap menjadi temannya'], 'Kamu tidak harus menyelesaikannya sendiri.'),
    isi('p3j', 2, 'Tubuh mengeluarkan kafein sampai tinggal setengahnya dalam 5 jam. Kopi pukul 15.00 mengandung 120 mg. Berapa mg yang tersisa pukul 01.00?', 30, 'mg', ['jam', 'g'], 'lama = 10 jam, jadi menjadi setengah sebanyak 2 kali\nsisa = 120 / (2 × 2) = 30 mg'),
    pg('p3k', 3, 'Seseorang berkata, "Kakekku merokok sampai umur 80, jadi rokok tidak berbahaya." Kelemahan alasannya…', ['Satu orang tidak bisa mewakili semua perokok', 'Kakeknya pasti tidak merokok', 'Umur 80 masih muda', 'Rokok zaman dulu tidak berasap'], 'Bahayanya terlihat kalau ribuan perokok dibandingkan dengan ribuan bukan perokok.'),
    baru('p3l', 1, r => { const { v, d } = bukan(r, r => ({ v: r(5, 25), d: r(2, 9) / 10 }), ({ v, d }) => (v === 12 && d === .3) || (v === 15 && d === .4) || (v === 18 && d === .4)); return isi('p3l', 1, `Karena mengantuk, waktu reaksi pengemudi bertambah ${angka(d)} s. Mobilnya melaju ${v} m/s. Berapa meter tambahan jaraknya?`, +(v * d).toFixed(1), 'm', ['s', 'm/s'], `tambahan = ${v} × ${angka(d)} = ${angka(v * d)} m`); }),
    baru('p3m', 2, r => { const { a, n } = bukan(r, r => ({ a: r(3, 20) * 8, n: r(1, 3) }), ({ a, n }) => a === 120 && n === 2); return isi('p3m', 2, `Kafein di tubuh tinggal setengah tiap 5 jam. Mula-mula ${a} mg. Berapa mg yang tersisa sesudah ${5 * n} jam?`, a / 2 ** n, 'mg', ['jam', 'g'], `${5 * n} / 5 = ${n} kali menjadi setengah\nsisa = ${a} / ${2 ** n} = ${angka(a / 2 ** n)} mg`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 11, tujuan: ['Menilai dampak dan biaya rokok dengan data', 'Berlatih menolak ajakan'],
  langkah: [
    langkah('Satu batang saja, katanya',
      bicara(['bot', 'Kakak kelas menawarimu rokok. "Satu batang saja, biar keren." Apa jawabmu?', 'biasa'], ['box', 'Aku kotak. Sudah keren dari sananya!', 'senang']),
      teks('Asap rokok berisi ribuan zat kimia. Puluhan di antaranya bisa memicu kanker.')),
    langkah('Tiga zat yang perlu dikenal',
      tabel([['Zat', 'Akibatnya'], ['Nikotin', 'ketergantungan, pembuluh darah menyempit'], ['Tar', 'menempel di paru-paru, memicu kanker'], ['Karbon monoksida', 'mengikat hemoglobin, darah kekurangan oksigen']]),
      cek('Perokok lebih cepat terengah saat berlari, antara lain karena…', ['Sebagian hemoglobin terikat karbon monoksida', 'Paru-parunya bertambah besar', 'Darahnya bertambah banyak'], 'Ingat Bab 1 kelas VIII: hemoglobin seharusnya mengangkut O₂.', 'Zat mana yang merebut tempat oksigen?')),
    langkah('Kalau cuma vape?',
      cek('Rokok elektrik tidak menghasilkan tar. Berarti…', ['Tetap berisiko, karena umumnya berisi nikotin', 'Aman untuk remaja', 'Sama dengan uap air'], 'Cairannya juga menghasilkan zat lain yang mengiritasi paru-paru. Pengaruh jangka panjangnya masih diteliti.', 'Zat apa yang membuat ketagihan?'),
      cek('Orang yang tidak merokok tetapi menghirup asapnya disebut…', ['Perokok pasif', 'Perokok aktif', 'Bukan siapa-siapa'], 'Bayi dan anak di rumah ikut berisiko sakit pernapasan.', 'Ia tidak merokok, tetapi terkena asapnya.')),
    langkah('Hitung uangnya',
      alat('BiayaRokok', 'Misalkan sebungkus Rp30.000.', { misi: { b: 1, t: 6, teks: 'Hitung 1 bungkus sehari selama 6 bulan.', hasil: 'Rp5.400.000. Cukup untuk membeli laptop.' } }),
      cekAngka('Seorang ayah merokok 12 batang sehari. Tiap batang Rp2.000. Berapa rupiah habis dalam 30 hari?', 720000, 'rupiah', 'Bisa untuk uang jajan tiga anak.', 'Hitung dulu biaya sehari.', 'sehari = 12 × 2.000 = 24.000 rupiah\nsebulan = 24.000 × 30 = 720.000 rupiah')),
    langkah('Cara menolak',
      tabel([['Cara', 'Contoh'], ['Tegas', '"Tidak, aku tidak merokok."'], ['Beri alasan', '"Aku lagi latihan bola."'], ['Alihkan', '"Beli es yuk, aku haus."'], ['Pergi', 'pindah ke tempat lain']]),
      cek('Sudah menolak, tetapi terus dipaksa. Yang terbaik…', ['Pergi dan ceritakan ke orang dewasa', 'Mencoba sedikit supaya berhenti', 'Membalas dengan memukul'], 'Teman yang baik menerima kata tidak.', 'Mana yang membuatmu aman?'),
      ingat('Ingin berhenti merokok? Layanan Kemenkes gratis di **0800-177-6565**, Senin sampai Sabtu, 08.00–16.00.')),
    langkah('Ringkasan',
      catat('Nikotin membuat ketagihan, tar merusak paru-paru, CO merebut hemoglobin.', 'Vape tetap berisiko.', 'Perokok pasif ikut terkena dampaknya.', 'Menolak itu boleh, dan bisa dilatih.'))
  ],
  latihan: [
    pasang('p4a', 1, 'Pasangkan zat dalam rokok dengan akibatnya.', [['Nikotin', 'Ketergantungan'], ['Tar', 'Kanker paru-paru'], ['Karbon monoksida', 'Darah kekurangan oksigen']], 'Ketiganya masuk sekaligus dalam tiap isapan.'),
    isi('p4b', 1, 'Sebungkus rokok Rp30.000 habis tiap 2 hari. Berapa rupiah dalam 30 hari?', 450000, 'rupiah', ['bungkus', 'hari'], 'banyak = 30 / 2 = 15 bungkus\nbiaya = 15 × 30.000 = 450.000 rupiah'),
    bs('p4c', 1, 'Orang yang tidak merokok tidak akan terkena dampak asap rokok di rumahnya.', false, 'Perokok pasif juga menghirup zat berbahayanya.'),
    isi('p4d', 2, 'Perokok mengisap 16 batang sehari. Berapa batang dalam setahun (365 hari)?', 5840, 'batang', ['hari', 'rupiah'], 'banyak = 16 × 365 = 5.840 batang'),
    pg('p4e', 1, 'Kalimat penolakan yang jelas adalah…', ['"Tidak, terima kasih. Aku tidak merokok."', '"Nanti saja kalau tidak ada guru."', '"Terserah kalian."', '"Sedikit saja, ya."'], 'Singkat, jelas, dan tidak membuka peluang.'),
    pg('p4f', 2, 'Data rekaan kemampuan paru-paru pada umur 45 tahun. Kesimpulan yang tepat…', ['Berhenti merokok memperlambat penurunannya', 'Merokok menambah kemampuan paru-paru', 'Berhenti tidak ada gunanya', 'Semua orang sama'], 'Yang berhenti berada di antara keduanya, jadi berhenti tetap menolong.', { tabel: [['Kelompok', 'Udara sekali tiup (L)'], ['Tidak pernah merokok', '3,6'], ['Berhenti sejak umur 30', '3,3'], ['Masih merokok', '2,6']], tabelPolos: true }),
    isi('p4g', 2, 'Dari 250 siswa, 8% pernah mencoba vape. Berapa siswa?', 20, 'siswa', ['%', 'batang'], 'banyak = 8% × 250 = 20 siswa'),
    semua('p4h', 1, 'Pilih semua keuntungan berhenti merokok.', ['Napas lebih lega', 'Uang bisa ditabung', 'Risiko sakit jantung berkurang'], ['Tidak perlu tidur lagi'], 'Keuntungannya mulai terasa dalam hitungan hari sampai minggu.'),
    pg('p4i', 1, 'Hemoglobin yang terikat karbon monoksida tidak bisa mengangkut…', ['Oksigen', 'Gula', 'Hormon', 'Garam'], 'Akibatnya jantung bekerja lebih keras.'),
    urut('p4j', 1, 'Urutkan langkah menghadapi ajakan yang memaksa.', ['Katakan tidak dengan jelas', 'Ulangi sekali lagi', 'Tinggalkan tempatnya', 'Ceritakan ke orang dewasa'], 'Keselamatanmu lebih penting daripada tidak enak hati.'),
    isi('p4k', 3, 'Ibu Rahma membujuk suaminya mengurangi rokok dari 20 menjadi 5 batang sehari. Tiap batang Rp2.000. Berapa hari sampai penghematannya cukup untuk membeli sepeda Rp1.800.000?', 60, 'hari', ['rupiah', 'batang'], 'hemat = (20 − 5) × 2.000 = 30.000 rupiah tiap hari\nlama = 1.800.000 / 30.000 = 60 hari'),
    baru('p4l', 1, r => { const { n, h } = bukan(r, r => ({ n: r(4, 24), h: pilih(r, [1500, 2000, 2500]) }), ({ n, h }) => (n === 12 && h === 2000) || (n === 10 && h === 2500)); return isi('p4l', 1, `Seseorang merokok ${n} batang sehari. Tiap batang Rp${angka(h)}. Berapa rupiah habis dalam 30 hari?`, n * h * 30, 'rupiah', ['batang', 'hari'], `sehari = ${n} × ${angka(h)} = ${angka(n * h)} rupiah\nsebulan = ${angka(n * h)} × 30 = ${angka(n * h * 30)} rupiah`); }),
    baru('p4m', 2, r => { const { N, k } = bukan(r, r => ({ N: r(3, 20) * 50, k: r(2, 12) }), ({ N, k }) => (N * k / 100) % 1 || (N === 250 && k === 8) || (N === 400 && k === 5)); return isi('p4m', 2, `Dari ${angka(N)} siswa, ${k}% pernah mencoba rokok. Berapa siswa yang tidak pernah mencoba?`, N - N * k / 100, 'siswa', ['%', 'batang'], `pernah = ${k}% × ${angka(N)} = ${N * k / 100} siswa\ntidak pernah = ${angka(N)} − ${N * k / 100} = ${angka(N - N * k / 100)} siswa`); })
  ]
};

const cekAwal = [
  pg('a1', 1, 'Zat yang ditambahkan supaya makanan tahan lama disebut…', ['Pengawet', 'Pewarna', 'Pemanis', 'Penyedap'], 'Contohnya garam dan natrium benzoat.', { p: 1 }),
  pg('a2', 2, 'Batas suatu zat 5 mg/kg. Untuk orang 30 kg, batasnya…', ['150 mg', '35 mg', '6 mg', '25 mg'], 'B = 5 × 30 = 150 mg', { p: 2 }),
  pg('a3', 1, 'Zat yang membuat orang sulit berhenti memakainya disebut zat…', ['Adiktif', 'Aditif', 'Gizi', 'Mineral'], 'Artinya menimbulkan ketergantungan.', { p: 3 }),
  pg('a4', 1, 'Zat dalam rokok yang membuat ketagihan adalah…', ['Nikotin', 'Oksigen', 'Vitamin C', 'Garam'], 'Vape umumnya juga mengandung nikotin.', { p: 4 })
];
const cekAkhir = [
  pg('z1', 1, 'Yang dilarang dipakai pada makanan adalah…', ['Formalin', 'Garam', 'Kunyit', 'Agar-agar'], 'Formalin bukan bahan makanan.', { p: 1 }),
  pg('z2', 2, 'Minuman 400 mL dengan gula 10 g tiap 100 mL mengandung gula…', ['40 g', '10 g', '4 g', '400 g'], 'gula = 400 / 100 × 10 = 40 g', { p: 2 }),
  pg('z3', 1, 'Seseorang gelisah kalau tidak memakai suatu zat. Ini tanda…', ['Ketergantungan', 'Kekurangan gizi', 'Pertumbuhan', 'Alergi'], 'Otaknya sudah terbiasa dengan zat itu.', { p: 3 }),
  pg('z4', 1, 'Karbon monoksida dari rokok berbahaya karena…', ['Mengikat hemoglobin', 'Membuat gigi putih', 'Menambah oksigen', 'Membuat tulang panjang'], 'Oksigen jadi kehilangan tempat.', { p: 4 })
];

const kartu = [
  ['Zat aditif', 'Ditambahkan ke makanan dengan tujuan tertentu.'],
  ['Zat adiktif', 'Menimbulkan ketergantungan.'],
  ['Pewarna buatan', 'Contoh: tartrazin. Yang alami: kunyit, pandan.'],
  ['Pengawet', 'Contoh: garam, gula, natrium benzoat.'],
  ['Dilarang untuk makanan', 'Formalin, boraks, rodamin B.'],
  ['Batas asupan harian', 'B = a × m. a dalam mg/kg, m massa tubuh.'],
  ['Batas gula', '50 g sehari, kira-kira 4 sendok makan.'],
  ['Takaran saji', 'Sebotol bisa berisi lebih dari satu sajian. Kalikan angkanya.'],
  ['Dopamin', 'Zat rasa senang di otak yang dikacaukan zat adiktif.'],
  ['Zat dalam rokok', 'Nikotin membuat ketagihan, tar memicu kanker, CO mengikat hemoglobin.'],
  ['Perokok pasif', 'Tidak merokok tetapi menghirup asapnya.'],
  ['Tempat meminta bantuan', 'BNN 184. Berhenti merokok 0800-177-6565.']
];

const tanya = [
  { tanya: 'MSG bikin bodoh, ya?', alur: [
    { bot: 'Tomat dan keju mengandung glutamat, zat yang sama dengan MSG. Apakah tomat membuat bodoh?', opsi: ['Tidak', 'Ya'], ya: 'Glutamat ada di banyak makanan.', tidak: 'Orang memakan tomat setiap hari.' },
    { bot: 'Yang tetap perlu dijaga dari MSG adalah…', opsi: ['Banyaknya, karena mengandung natrium', 'Warnanya'], ya: 'Sama seperti garam.', tidak: 'MSG tidak berwarna mencolok.' }
  ], tutup: 'Belum ada bukti MSG membuat bodoh. Pakai secukupnya karena menambah natrium.' },
  { tanya: 'Yang alami pasti aman?', alur: [
    { bot: 'Gula aren itu alami. Boleh dimakan 200 g sehari?', opsi: ['Tidak', 'Boleh'], ya: 'Tetap lewat batas 50 g.', tidak: 'Batas gulanya tetap berlaku.' },
    { bot: 'Jamur liar beracun itu alami atau buatan?', opsi: ['Alami', 'Buatan'], ya: 'Jadi alami tidak selalu aman.', tidak: 'Jamur liar tumbuh sendiri di alam.' }
  ], tutup: 'Alami atau buatan bukan ukuran aman. Yang dilihat adalah jenis zat dan takarannya.' },
  { tanya: 'Minuman "tanpa gula" kok tetap manis?', alur: [
    { bot: 'Rasa manis hanya berasal dari gula?', opsi: ['Tidak', 'Ya'], ya: 'Ada pemanis buatan.', tidak: 'Ingat sakarin dan aspartam.' },
    { bot: 'Aspartam 200 kali lebih manis. Jadi yang dipakai…', opsi: ['Sedikit sekali', 'Sama banyaknya'], ya: 'Karena itu hampir tidak ada kalorinya.', tidak: 'Kalau sama banyak, rasanya terlalu manis.' }
  ], tutup: 'Manisnya dari pemanis buatan atau stevia. Baca komposisinya.' },
  { tanya: 'Kenapa kopi boleh padahal adiktif?', alur: [
    { bot: 'Ketergantungan kafein dibanding heroin…', opsi: ['Jauh lebih ringan', 'Sama berat'], ya: 'Biasanya hanya pusing satu dua hari.', tidak: 'Bahayanya sangat berbeda.' },
    { bot: 'Untuk remaja, terlalu banyak kafein mengganggu…', opsi: ['Tidur', 'Warna kulit'], ya: 'Padahal remaja perlu tidur 8 sampai 10 jam.', tidak: 'Ingat, kafein membuat sulit tidur.' }
  ], tutup: 'Aturannya mengikuti besarnya risiko. Untuk remaja kopi dan minuman energi tetap perlu dibatasi.' },
  { tanya: 'Vape lebih aman, jadi boleh dong?', alur: [
    { bot: 'Lebih sedikit tar berarti tidak ada risiko?', opsi: ['Tidak', 'Ya'], ya: 'Nikotin dan zat lainnya masih ada.', tidak: 'Risiko lain masih ada.' },
    { bot: 'Otak remaja terhadap nikotin…', opsi: ['Lebih mudah ketagihan', 'Kebal'], ya: 'Otaknya masih berkembang.', tidak: 'Justru lebih peka.' }
  ], tutup: 'Untuk yang tidak pernah merokok, pilihan paling aman adalah tidak memakai keduanya.' }
];

export default {
  id: 'ipa9-2', pertemuan: [P1, P2, P3, P4], cekAwal, cekAkhir, kartu, tanya,
  alat: { Pilah, BatasAsupan, GulaMinuman, BiayaRokok }
};
