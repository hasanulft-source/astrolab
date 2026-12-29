// IPA VII, Bab 3: bekal mengajar tiap pertemuan dan paket tugas T1–T4. Hanya diunduh aplikasi guru.
// Paketnya ditulis di uji/tulis-paket3.py, karena folder perangkat ajar Bab III tidak punya berkas Excel tugas.
import paket from './ipa7-3.tugas.json';

const bekal = [
  {
    perangkat: 'Anchor Sheet 3.1, 3 JP', video: '', siapkan: 'Tiga baskom (air es, air keran, air hangat di bawah 45 °C), termometer alkohol',
    inti: 'Tangan hanya merasakan perbedaan. Suhu diukur dengan termometer, skalanya Celsius, Fahrenheit, dan Kelvin.',
    alur: [['Urutkan', '15 menit', 'Enam benda dari yang paling dingin, Bagian A.'], ['Tiga baskom', '30 menit', 'Dua siswa mencoba bergantian, kelas mencatat rasanya.'], ['Termometer', '25 menit', 'Cara memegang, mencelupkan, dan membaca.'], ['Tiga skala', '30 menit', 'Isi titik beku dan titik didihnya.'], ['Penutup', '20 menit', 'Dua soal konversi yang mudah.']],
    miskonsepsi: [['Besi lebih dingin daripada kayu.', 'Ukur keduanya. Suhunya sama, besi hanya lebih cepat mengambil kalor.'], ['Suhu 0 °C berarti tidak punya panas.', 'Itu hanya titik beku air. Nol yang sebenarnya −273 °C.'], ['Ditulis derajat kelvin.', 'Kelvin adalah satuan, jadi tanpa lambang derajat.']],
    tanya: [['Fahrenheit dipakai di mana?', 'Sehari-hari di Amerika Serikat dan beberapa negara lain. Resep dan oven dari sana sering memakai °F.'], ['Termometer tembak bekerja bagaimana?', 'Menangkap radiasi yang dipancarkan permukaan benda.'], ['Raksa dan alkohol lebih baik yang mana?', 'Alkohol lebih aman untuk sekolah. Raksa beracun kalau pecah.']],
    atas: 'Buat termometer sendiri: sedotan bening, botol kecil, dan air berwarna. Beri dua titik acuan.', bawah: 'Pakai gambar tiga termometer berdampingan, siswa menarik garis mendatar.'
  },
  {
    perangkat: 'LKPD 3.1, 2 JP', video: '', siapkan: 'Termometer, gambar skala, kalkulator',
    inti: 'K = °C + 273. °F = 9/5 × °C + 32. °C = 5/9 × (°F − 32). Untuk membandingkan, samakan skalanya dulu.',
    alur: [['Membaca', '15 menit', 'Empat gambar termometer, dua Celsius dan dua Fahrenheit.'], ['Celsius dan Kelvin', '15 menit', 'Temukan bahwa selisihnya selalu 273.'], ['Celsius dan Fahrenheit', '25 menit', 'Perbandingan 180 banding 100 menjadi 9 banding 5, lalu geser 32. Kerjakan bolak-balik.'], ['Bandingkan', '15 menit', 'Urutkan tiga suhu dari skala berbeda.'], ['Penutup', '10 menit', 'Terbitkan T1.']],
    miskonsepsi: [['Dikali 5/9 dulu, baru dikurangi 32.', 'Coba dengan 212 °F. Hasilnya harus 100 °C.'], ['Kenaikan suhu 10 °C menjadi 283 K.', 'Itu kenaikan, bukan suhu. Naik 10 °C sama dengan naik 10 K.'], ['9/5 dan 5/9 tertukar.', 'Periksa dengan 100 °C dan 212 °F.']],
    tanya: [['Kenapa 273, bukan 273,15?', 'Dibulatkan. Nilai lengkapnya 273,15.'], ['Ada suhu yang angkanya sama?', 'Ada, −40 °C sama dengan −40 °F. Minta siswa membuktikannya di LKPD 3.1.'], ['Suhu tertinggi ada batasnya?', 'Tidak ada batas yang bisa kita temui. Inti Matahari sekitar 15 juta °C.']],
    atas: 'Rancang skala suhu sendiri dengan dua titik acuan, lalu buat rumus ubahnya ke Celsius.', bawah: 'Kerjakan tabel kelipatan: 5, 10, 15 °C menjadi 41, 50, 59 °F.'
  },
  {
    perangkat: 'Anchor Sheet 3.5, 3 JP', video: '', siapkan: 'Air panas dan air dingin, dua termometer, gelas, sendok logam',
    inti: 'Kalor adalah energi yang berpindah karena beda suhu, dari tinggi ke rendah, sampai suhunya sama.',
    alur: [['Pembuka', '15 menit', 'Soal konversi singkat, lalu "es mengirim dingin?"'], ['Suhu sama, kalor sama?', '25 menit', 'Segelas teh dan sepanci kuah, Bagian B.'], ['Arah', '30 menit', 'Tabel peristiwa di sekolah, Bagian C.'], ['Mencampur', '35 menit', 'Tebak suhu akhirnya, ukur, lalu bandingkan.'], ['Penutup', '15 menit', 'Luruskan dua kalimat keliru, Bagian D.']],
    miskonsepsi: [['Dingin berpindah.', 'Minta siswa mengulang kalimatnya dengan kata "kalor".'], ['Jaket menghasilkan panas.', 'Bungkus termometer dengan jaket. Angkanya tidak naik.'], ['Suhu campuran dijumlahkan.', 'Air 30 °C ditambah air 30 °C tetap 30 °C.']],
    tanya: [['Suhu campuran kami lebih rendah dari hitungan?', 'Sebagian kalor pergi ke gelas dan udara.'], ['Kalor bisa berpindah dari dingin ke panas?', 'Bisa kalau dipaksa dengan energi listrik, seperti di kulkas.'], ['Kenapa kopi di cangkir kecil cepat dingin?', 'Massanya sedikit, sedangkan permukaannya cukup luas.']],
    atas: 'Ramalkan suhu campuran tiga gelas air yang massanya berbeda.', bawah: 'Pakai panah dari kertas: tempel dari benda yang lebih panas ke yang lebih dingin.'
  },
  {
    perangkat: 'LKPD 3.5 dan LKPD 3.2, 2 JP', video: 'Kalor: Bot dan Box', siapkan: 'Video dengan jedanya, kalkulator',
    inti: 'Q = m × c × ΔT. Massa dalam kg, hasilnya joule.',
    alur: [['Video', '12 menit', 'Berhenti di dua jeda, isi lembarnya.'], ['Tiga data', '18 menit', 'Beda massa, beda kenaikan suhu, beda zat. Air 1 menit, minyak setengah menit.'], ['Rumus', '10 menit', 'Tulis rumus dan satuannya.'], ['Latihan', '30 menit', 'Satu soal dipandu, satu soal mandiri.'], ['Penutup', '10 menit', 'Tiket keluar. Terbitkan T2.']],
    miskonsepsi: [['Massa langsung dalam gram.', 'Tulis satuannya di baris hitungan, supaya kelihatan tidak cocok dengan J/kg°C.'], ['ΔT adalah suhu akhir.', 'Selalu tulis dua suhunya, lalu kurangkan.'], ['Kalor jenis besar berarti cepat panas.', 'Terbalik. Besar berarti perlu banyak kalor.']],
    tanya: [['Joule itu seberapa banyak?', 'Mengangkat sebutir apel 100 g setinggi 1 m kira-kira 1 J.'], ['Kalori di makanan sama?', '1 kalori sekitar 4,2 J. Yang di kemasan biasanya kilokalori.'], ['Kalau suhunya turun?', 'Rumusnya sama, artinya benda melepas kalor.']],
    atas: 'Hitung lama kompor 700 W mendidihkan 1 L air dari 27 °C.', bawah: 'Sediakan kotak bersusun untuk m, c, dan ΔT, siswa mengisi angkanya.'
  },
  {
    perangkat: 'Anchor Sheet 3.2b, 3 JP', video: '', siapkan: 'Sendok logam dan sendok kayu, air panas, lilin, pewarna makanan, lampu meja',
    inti: 'Konduksi lewat zat yang diam, konveksi lewat zat yang mengalir, radiasi tanpa zat perantara.',
    alur: [['Tiga peragaan', '35 menit', 'Sendok di air panas, tetes pewarna di air hangat, tangan di samping lampu.'], ['Tabel', '20 menit', 'Bagian A, zatnya ikut pindah atau tidak?'], ['Delapan contoh', '30 menit', 'Bagian B, tulis alasannya.'], ['Hitung', '25 menit', 'Bagian C, tiga soal kalor.'], ['Penutup', '10 menit', 'Pilih bahan untuk gagang dan dasar panci.']],
    miskonsepsi: [['Panas selalu naik.', 'Yang naik udara atau air yang panas. Kalor lewat konduksi bisa ke segala arah.'], ['Radiasi pasti berbahaya.', 'Cahaya dan hangatnya Matahari juga radiasi.'], ['Konveksi bisa terjadi di benda padat.', 'Partikelnya tidak bisa mengalir.']],
    tanya: [['Radiasi HP sama?', 'Sama-sama pancaran, tetapi energinya jauh lebih kecil daripada sinar X.'], ['Kenapa langit-langit dapur paling panas?', 'Udara panas dari kompor naik dan berkumpul di sana.'], ['Setrika uap termasuk apa?', 'Konduksi dari alasnya, ditambah kalor dari uap yang mengembun di kain.']],
    atas: 'Rancang kotak makan yang tahan panas 4 jam dari barang bekas.', bawah: 'Peragakan dengan mengoper buku: dioper, dibawa jalan, dan dilempar.'
  },
  {
    perangkat: 'LKPD 3.3, 2 JP', video: '', siapkan: 'Tabel koefisien muai, kalkulator, gambar sambungan rel',
    inti: 'Benda memuai karena jarak partikelnya bertambah. ΔL = L₀ × α × ΔT.',
    alur: [['Data', '10 menit', 'Tiga logam, hitung pertambahannya.'], ['Dugaan', '8 menit', 'Mengapa logam berbeda memuai berbeda?'], ['Koefisien', '22 menit', 'Hitung α besi, bandingkan dengan aluminium.'], ['Latihan', '25 menit', 'Pakai mm untuk panjangnya supaya angkanya mudah.'], ['Penutup', '15 menit', 'Celah rel. Terbitkan T3.']],
    miskonsepsi: [['Partikelnya membesar.', 'Gambar titik yang sama besar, jaraknya dijauhkan.'], ['10⁻⁶ membingungkan.', 'Tulis dulu sebagai 0,000012, baru dikenalkan bentuk pendeknya.'], ['Pemuaian selalu kelihatan.', 'Rel 10 m hanya bertambah beberapa milimeter.']],
    tanya: [['Rel sekarang banyak yang disambung las, kok aman?', 'Dipasang pada suhu tertentu dan dijepit kuat, sehingga gayanya ditahan bantalan.'], ['Semua benda memuai?', 'Hampir semua. Air di antara 0 °C dan 4 °C justru menyusut saat dipanaskan.'], ['Kenapa memakai mm?', 'Hasilnya kecil, jadi lebih mudah dibaca dalam mm.']],
    atas: 'Hitung celah untuk jembatan 80 m dengan suhu antara 20 °C dan 50 °C.', bawah: 'Kerjakan bertahap: panjang × kenaikan suhu dulu, baru dikali α.'
  },
  {
    perangkat: 'Anchor Sheet 3.3, 3 JP', video: '', siapkan: 'Stoples bertutup logam, balon, botol, air hangat, bimetal bekas penanak nasi kalau ada',
    inti: 'Pemuaian terjadi ke segala arah. β = 2 × α, γ = 3 × α. Bisa diatasi, bisa dimanfaatkan.',
    alur: [['Pembuka', '15 menit', 'Balon di mulut botol, botolnya direndam air hangat.'], ['Luas dan volume', '30 menit', 'Bagian A, dari satu arah ke tiga arah.'], ['Pemanfaatan', '30 menit', 'Bagian B, diatasi atau dimanfaatkan?'], ['Hitung', '30 menit', 'Bagian C, tiga soal.'], ['Penutup', '15 menit', 'Ke arah mana bimetal melengkung?']],
    miskonsepsi: [['Lubang mengecil saat dipanaskan.', 'Panaskan tutup stoples dengan air hangat, lalu buka.'], ['Bimetal melengkung ke arah logam yang memuai besar.', 'Yang lebih panjang berada di sisi luar lengkungan.'], ['Zat cair tidak memuai.', 'Lihat termometer.']],
    tanya: [['Kenapa gelas tipis lebih tahan air panas?', 'Kalornya cepat sampai ke sisi luar, jadi memuainya merata.'], ['Balon udara kenapa naik?', 'Udara panas di dalamnya lebih renggang daripada udara luar.'], ['Kawat gigi memanfaatkan pemuaian?', 'Beberapa memakai logam khusus yang bentuknya kembali pada suhu tubuh.']],
    atas: 'Hitung bensin yang tumpah dari tangki penuh yang dijemur.', bawah: 'Pakai dua pita kertas yang direkatkan. Tarik salah satunya, lihat arah lengkungnya.'
  },
  {
    perangkat: 'LKPD 3.4, 2 JP', video: '', siapkan: 'Termos, ceret listrik, kalkulator',
    inti: 'Efisiensi adalah bagian energi yang berguna. Sisanya pergi ke alat dan udara.',
    alur: [['Empat alat', '15 menit', 'Tentukan cara perpindahan kalornya.'], ['Termos', '12 menit', 'Bongkar bagiannya, apa yang dihambat?'], ['Efisiensi', '28 menit', 'Pemanas 1.000 W, langkah demi langkah.'], ['Rangkuman', '15 menit', 'Kesimpulan seluruh bab.'], ['Penutup', '10 menit', 'Terbitkan T4.']],
    miskonsepsi: [['Energi yang terbuang musnah.', 'Raba bagian luar ceret. Kalornya ada di sana.'], ['Watt adalah energi.', 'Watt adalah energi tiap sekon.'], ['Termos menghasilkan panas.', 'Isi dengan es, esnya tetap beku berjam-jam.']],
    tanya: [['Kompor induksi lebih hemat?', 'Ya, karena pancinya sendiri yang dipanaskan. Efisiensinya bisa sekitar 85%.'], ['Kenapa waktunya harus sekon?', '1 watt adalah 1 joule tiap sekon.'], ['Kulkas membuang kalor ke mana?', 'Ke udara di belakangnya. Karena itu bagian belakangnya hangat.']],
    atas: 'Bandingkan biaya merebus 2 L air dengan ceret listrik dan kompor gas.', bawah: 'Beri hitungan dengan tiga langkah kosong: energi masuk, kalor air, persen.'
  }
];

export default { id: 'ipa7-3', bekal, paket };
