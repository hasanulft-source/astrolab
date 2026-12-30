// Kartu ingat per topik: [depan, balik]. Rumus ditulis lengkap dengan satuannya dan satu contoh angka.
export const KARTU = {
  ilmiah: [
    ['Hipotesis', 'Dugaan sementara yang bisa diuji dengan percobaan.'],
    ['Variabel bebas', 'Yang sengaja kamu ubah. Contoh: banyaknya air untuk tiap tanaman.'],
    ['Variabel terikat', 'Yang kamu ukur sebagai akibatnya. Contoh: tinggi tanaman.'],
    ['Variabel kontrol', 'Yang dibuat sama terus supaya perbandingannya adil. Contoh: jenis tanah.'],
    ['Besaran pokok', 'Panjang (m), massa (kg), waktu (s), suhu (K), kuat arus (A), jumlah zat (mol), intensitas cahaya (cd).'],
    ['Besaran turunan', 'Disusun dari besaran pokok. Contoh: kecepatan, dari panjang (m) dan waktu (s).'],
    ['Ketelitian mistar', '1 mm. Jangka sorong 0,1 mm, mikrometer sekrup 0,01 mm.'],
    ['Membaca gelas ukur', 'Mata sejajar permukaan air. Baca bagian bawah lengkungannya.'],
    ['Kesimpulan', 'Jawaban atas dugaanmu yang berasal dari data, bukan dari pendapat.']
  ],
  zat: [
    ['Massa jenis', 'ρ = m / V. Contoh: 54 g / 20 cm³ = 2,7 g/cm³, itu aluminium.'],
    ['Terapung', 'Massa jenis benda lebih kecil dari cairannya. Es 0,92 g/cm³ terapung di air 1 g/cm³.'],
    ['Partikel zat padat', 'Rapat dan teratur, hanya bergetar di tempat. Bentuk dan volumenya tetap.'],
    ['Partikel zat cair', 'Berdekatan tapi bisa bergeser. Volumenya tetap, bentuknya ikut wadah.'],
    ['Partikel gas', 'Berjauhan dan bebas bergerak. Bentuk dan volumenya ikut wadah.'],
    ['Mengembun', 'Gas menjadi cair sambil melepas kalor. Contoh: titik air di luar gelas es.'],
    ['Menyublim', 'Padat langsung menjadi gas. Contoh: kapur barus yang makin kecil.'],
    ['Perubahan fisika', 'Tidak ada zat baru. Contoh: es mencair, gula larut.'],
    ['Perubahan kimia', 'Ada zat baru. Contoh: kertas terbakar, besi berkarat.']
  ],
  kalor: [
    ['Suhu', 'Ukuran panas atau dinginnya benda. Satuan SI-nya kelvin (K).'],
    ['Kalor', 'Energi panas yang berpindah dari suhu tinggi ke suhu rendah. Satuannya joule (J).'],
    ['°C ke K', 'K = °C + 273. Contoh: 27 °C = 300 K.'],
    ['°C ke °F', '°F = 9/5 × °C + 32. Contoh: 9/5 × 50 + 32 = 122 °F.'],
    ['Kalor untuk menaikkan suhu', 'Q = m × c × ΔT. Air 2 kg naik 10 °C: 2 × 4.200 × 10 = 84.000 J.'],
    ['Kalor untuk melebur', 'Q = m × L. Suhunya tetap selama zat melebur.'],
    ['Konduksi', 'Kalor merambat tanpa zatnya ikut pindah. Contoh: ujung sendok logam ikut panas.'],
    ['Konveksi', 'Kalor terbawa aliran zat. Contoh: air mendidih, angin laut.'],
    ['Radiasi', 'Kalor dipancarkan, tidak butuh perantara. Contoh: panas Matahari.'],
    ['Muai panjang', 'ΔL = L₀ × α × ΔT. Karena itu sambungan rel diberi celah.']
  ],
  gerak: [
    ['Jarak', 'Panjang seluruh lintasan. 3 m ke timur lalu 4 m ke utara: jaraknya 7 m.'],
    ['Perpindahan', 'Garis lurus dari awal ke akhir beserta arahnya. 3 m ke timur lalu 4 m ke utara: 5 m.'],
    ['Kelajuan', 'v = s / t. Contoh: 100 m / 20 s = 5 m/s.'],
    ['km/jam ke m/s', 'Bagi 3,6. Contoh: 72 km/jam = 20 m/s.'],
    ['Percepatan', 'a = Δv / t. Dari 0 ke 10 m/s dalam 5 s: 2 m/s².'],
    ['Hukum I Newton', 'Resultan gaya nol: yang diam tetap diam, yang bergerak tetap lurus dengan kecepatan tetap.'],
    ['Hukum II Newton', 'a = F / m. Contoh: 20 N / 2 kg = 10 m/s².'],
    ['Hukum III Newton', 'Aksi dan reaksi sama besar, berlawanan arah, dan bekerja pada dua benda yang berbeda.'],
    ['Resultan gaya', 'Searah dijumlahkan, berlawanan dikurangkan. 8 N ke kanan dan 3 N ke kiri: 5 N ke kanan.'],
    ['Berat', 'w = m × g. Massa 5 kg di Bumi: 5 × 10 = 50 N.']
  ],
  klasifikasi: [
    ['Ciri makhluk hidup', 'Bernapas, bergerak, tumbuh, berkembang biak, peka rangsang, perlu makan, mengeluarkan zat sisa.'],
    ['Urutan takson hewan', 'Kingdom, filum, kelas, ordo, famili, genus, spesies.'],
    ['Nama ilmiah', 'Genus huruf besar, spesies huruf kecil, dicetak miring. Contoh: Oryza sativa, padi.'],
    ['Monera', 'Satu sel, tanpa membran inti. Contoh: bakteri.'],
    ['Protista', 'Kebanyakan satu sel, punya membran inti. Contoh: amuba, paramesium.'],
    ['Fungi', 'Tidak punya klorofil, menyerap makanan dari luar. Contoh: jamur tempe.'],
    ['Plantae', 'Punya klorofil dan dinding sel, membuat makanan sendiri.'],
    ['Vertebrata', 'Punya tulang belakang: ikan, amfibi, reptil, burung, mamalia.'],
    ['Kunci dikotom', 'Pasangan pernyataan yang menuntunmu ke satu nama makhluk hidup.']
  ],
  ekologi: [
    ['Populasi', 'Kumpulan makhluk hidup sejenis di tempat dan waktu yang sama.'],
    ['Komunitas', 'Kumpulan populasi yang berbeda di satu tempat.'],
    ['Ekosistem', 'Makhluk hidup dan benda tak hidup yang saling memengaruhi di satu tempat.'],
    ['Produsen', 'Membuat makanan sendiri lewat fotosintesis. Contoh: padi.'],
    ['Pengurai', 'Menguraikan sisa makhluk hidup jadi unsur hara. Contoh: bakteri dan jamur.'],
    ['Mutualisme', 'Dua-duanya untung. Contoh: lebah dan bunga.'],
    ['Komensalisme', 'Satu untung, satu tidak terpengaruh. Contoh: anggrek di batang pohon.'],
    ['Parasitisme', 'Satu untung, satu rugi. Contoh: benalu dan pohon inangnya.'],
    ['Kompetisi', 'Berebut sumber yang sama, jadi dua-duanya rugi.'],
    ['Arah panah rantai makanan', 'Dari yang dimakan ke yang memakan, mengikuti aliran energinya.'],
    ['Energi di rantai makanan', 'Kira-kira 10% sampai ke tingkat berikutnya. 1.000 J di padi menjadi 100 J di belalang.']
  ],
  bumi: [
    ['Rotasi Bumi', 'Berputar pada porosnya, sekali tiap 24 jam. Akibatnya siang dan malam.'],
    ['15° tiap jam', '360° / 24 jam = 15°. Ini dasar pembagian zona waktu.'],
    ['Revolusi Bumi', 'Mengelilingi Matahari dalam sekitar 365¼ hari.'],
    ['Penyebab musim', 'Sumbu Bumi miring 23,5°, bukan jaraknya ke Matahari.'],
    ['Satu siklus fase Bulan', 'Sekitar 29,5 hari, dari bulan baru ke bulan baru.'],
    ['Gerhana matahari', 'Urutannya Matahari, Bulan, Bumi. Terjadi saat bulan baru.'],
    ['Gerhana bulan', 'Urutannya Matahari, Bumi, Bulan. Terjadi saat purnama.'],
    ['Pasang purnama', 'Pasang paling tinggi, saat bulan baru dan saat purnama.'],
    ['Planet berbatu', 'Merkurius, Venus, Bumi, Mars.'],
    ['Planet raksasa', 'Jupiter, Saturnus, Uranus, Neptunus.']
  ],
  sel: [
    ['Sel', 'Bagian terkecil makhluk hidup yang masih menjalankan fungsi hidup.'],
    ['Membran sel', 'Mengatur zat yang masuk dan keluar sel.'],
    ['Inti sel', 'Mengatur kegiatan sel dan menyimpan DNA.'],
    ['Mitokondria', 'Tempat respirasi sel, menghasilkan energi.'],
    ['Ribosom', 'Tempat membuat protein.'],
    ['Kloroplas', 'Tempat fotosintesis. Ada di sel tumbuhan, tidak ada di sel hewan.'],
    ['Dinding sel', 'Membuat sel tumbuhan kaku. Sel hewan tidak punya.'],
    ['Perbesaran mikroskop', 'Okuler × objektif. Contoh: 10 × 40 = 400 kali.'],
    ['Prokariotik', 'Sel tanpa membran inti. Contoh: bakteri.'],
    ['Sel, jaringan, organ', 'Kumpulan sel sejenis membentuk jaringan, kumpulan jaringan membentuk organ.']
  ],
  tubuh: [
    ['Jalur makanan', 'Mulut, kerongkongan, lambung, usus halus, usus besar, anus.'],
    ['Amilase', 'Enzim di mulut. Mengubah pati menjadi gula yang lebih sederhana.'],
    ['Pepsin', 'Enzim di lambung. Memecah protein.'],
    ['Vili usus halus', 'Lipatan kecil yang memperluas permukaan, supaya sari makanan cepat terserap.'],
    ['Bilik kiri jantung', 'Memompa darah ke seluruh tubuh, jadi ototnya paling tebal.'],
    ['Peredaran darah besar', 'Bilik kiri, seluruh tubuh, serambi kanan.'],
    ['Peredaran darah kecil', 'Bilik kanan, paru-paru, serambi kiri.'],
    ['Alveolus', 'Gelembung kecil di paru-paru, tempat oksigen dan karbon dioksida bertukar.'],
    ['Ginjal', 'Menyaring darah dan membentuk urine.'],
    ['Denyut nadi', 'Hitung 15 detik, lalu kali 4. Contoh: 18 × 4 = 72 denyut per menit.']
  ],
  usaha: [
    ['Usaha', 'W = F × s. Contoh: 50 N × 4 m = 200 J.'],
    ['Energi kinetik', 'Ek = ½ × m × v². Contoh: ½ × 2 kg × (3 m/s)² = 9 J.'],
    ['Energi potensial', 'Ep = m × g × h. Contoh: 2 kg × 10 m/s² × 5 m = 100 J.'],
    ['Daya', 'P = W / t. Contoh: 200 J / 4 s = 50 W.'],
    ['Tuas', 'w × lb = F × lk. Lengan kuasa makin panjang, gayanya makin kecil.'],
    ['Keuntungan mekanis', 'KM = w / F. Contoh: 300 N / 100 N = 3.'],
    ['Katrol tetap', 'KM = 1. Gayanya sama besar, yang berubah arahnya.'],
    ['Katrol bebas', 'KM = 2. Gayanya separuh, talinya ditarik dua kali lebih panjang.'],
    ['Bidang miring', 'KM = s / h. Makin landai, makin ringan.']
  ],
  saraf: [
    ['Neuron', 'Sel saraf. Dendrit menerima, akson meneruskan.'],
    ['Gerak refleks', 'Reseptor, saraf sensorik, sumsum tulang belakang, saraf motorik, otot.'],
    ['Insulin', 'Hormon pankreas yang menurunkan gula darah.'],
    ['Homeostasis', 'Menjaga keadaan dalam tubuh tetap seimbang.']
  ],
  aditif: [
    ['Zat aditif', 'Ditambahkan ke makanan dengan tujuan tertentu, dalam takaran yang diatur.'],
    ['Zat adiktif', 'Membuat ketergantungan. Contohnya nikotin.'],
    ['Batas asupan', 'B = a × m. Contoh: 5 mg/kg × 40 kg = 200 mg sehari.']
  ],
  reproduksi: [
    ['Fertilisasi', 'Bertemunya sel sperma dan sel telur, terjadi di tuba falopi.'],
    ['Ovulasi', 'Lepasnya sel telur dari ovarium.'],
    ['Plasenta', 'Tempat pertukaran makanan, O₂, dan sisa antara ibu dan janin.']
  ],
  warisan: [
    ['Genotipe', 'Susunan gen, misalnya Kk.'],
    ['Fenotipe', 'Sifat yang tampak, misalnya biji kuning.'],
    ['Kk × Kk', 'Fenotipe 3 : 1, genotipe 1 : 2 : 1.'],
    ['Fermentasi', 'Mikroba mengubah gula tanpa oksigen. Contoh: tape, roti, yoghurt.']
  ],
  listrik: [
    ['Hukum Ohm', 'V = I × R. Contoh: 0,5 A × 12 Ω = 6 V.'],
    ['Rangkaian seri', 'Arusnya sama, tegangannya terbagi.'],
    ['Rangkaian paralel', 'Tegangannya sama, arusnya terbagi.'],
    ['Daya listrik', 'P = V × I. Contoh: 220 V × 2 A = 440 W.'],
    ['Energi listrik', 'W = P × t. Contoh: 0,5 kW × 4 jam = 2 kWh.']
  ],
  isu: [
    ['Gas rumah kaca', 'CO₂, metana, dan uap air. Menahan panas di atmosfer.'],
    ['Energi terbarukan', 'Tidak habis dipakai: matahari, angin, air, panas bumi.'],
    ['3M', 'Menguras, menutup, dan mendaur ulang tempat yang bisa menampung air.']
  ],
  tekanan: [
    ['Tekanan', 'P = F / A. Contoh: 60 N / 0,2 m² = 300 Pa.'],
    ['Runcing dan lebar', 'Paku runcing supaya tekanannya besar. Ban traktor lebar supaya tekanannya kecil.'],
    ['Tekanan hidrostatik', 'Ph = ρ × g × h. Air sedalam 2 m: 1.000 × 10 × 2 = 20.000 Pa.'],
    ['Hukum Pascal', 'Tekanan zat cair di ruang tertutup diteruskan ke segala arah sama besar.'],
    ['Dongkrak hidrolik', 'F₂ = F₁ × (A₂ / A₁). Luasnya 20 kali, gayanya juga 20 kali.'],
    ['Bejana berhubungan', 'Permukaan zat cair sejenis selalu sama tinggi, apa pun bentuk bejananya.'],
    ['Hukum Archimedes', 'Gaya apung sama dengan berat zat cair yang didesak. FA = ρ × g × V.'],
    ['Terapung, melayang, tenggelam', 'Bandingkan massa jenis benda dengan zat cairnya: lebih kecil, sama, lebih besar.'],
    ['Tekanan udara', 'Makin tinggi tempatnya, makin kecil tekanan udaranya.'],
    ['Hukum Boyle', 'Pada suhu tetap, P₁ × V₁ = P₂ × V₂.']
  ],
  gelombang: [
    ['Frekuensi', 'f = n / t. Contoh: 20 getaran / 10 s = 2 Hz.'],
    ['Periode', 'T = t / n, atau T = 1 / f. Contoh: 1 / 2 Hz = 0,5 s.'],
    ['Cepat rambat gelombang', 'v = λ × f. Contoh: 2 m × 170 Hz = 340 m/s.'],
    ['Gelombang transversal', 'Arah getar tegak lurus arah rambat. Contoh: gelombang tali.'],
    ['Gelombang longitudinal', 'Arah getar searah arah rambat. Contoh: bunyi.'],
    ['Yang bisa didengar manusia', '20 Hz sampai 20.000 Hz.'],
    ['Mengukur kedalaman laut', 's = v × t / 2. Dibagi 2 karena bunyinya pergi dan pulang.'],
    ['Hukum pemantulan', 'Sudut datang sama dengan sudut pantul.'],
    ['Pembiasan', 'Cahaya berbelok saat masuk ke zat yang berbeda, karena lajunya berubah.']
  ],
  tanah: [
    ['Humus', 'Sisa makhluk hidup yang sudah terurai. Membuat tanah gelap dan subur.'],
    ['Porositas', 'V air / V tanah × 100%. Ruang kosong di dalam tanah untuk air dan udara.'],
    ['Pasir dan liat', 'Pasir cepat meloloskan air, liat lambat.'],
    ['pH tanah', 'Di bawah 7 asam, 7 netral, di atas 7 basa. Kebanyakan sayur suka 6 sampai 7.'],
    ['Cacing tanah', 'Membuat lubang, sehingga udara dan air mudah masuk.'],
    ['Infiltrasi dan limpasan', 'Infiltrasi meresap ke tanah, limpasan mengalir di permukaan.'],
    ['Jejak karbon', 'Jumlah kegiatan × faktor emisi. Motor 10 km: 10 × 0,1 = 1 kg CO₂.'],
    ['Persen penurunan', '(awal − akhir) / awal × 100%. Contoh: 200 menjadi 150 berarti turun 25%.'],
    ['Terasering', 'Lahan bertingkat di lereng supaya air melambat dan tanah tidak hanyut.']
  ],
  unsur: [
    ['Unsur', 'Zat murni yang tidak bisa diurai lagi dengan reaksi kimia biasa. Contoh: Fe, O, Au.'],
    ['Senyawa', 'Gabungan dua unsur atau lebih dengan perbandingan tetap. Contoh: H₂O, NaCl.'],
    ['Campuran homogen', 'Merata, batasnya tidak terlihat. Contoh: larutan gula.'],
    ['Campuran heterogen', 'Bagiannya masih terlihat. Contoh: air dan pasir.'],
    ['Filtrasi', 'Memisahkan padatan dari cairan dengan saringan.'],
    ['Distilasi', 'Memisahkan zat dari perbedaan titik didihnya.'],
    ['Kromatografi', 'Memisahkan zat dari perbedaan kecepatan merambatnya. Contoh: tinta spidol.'],
    ['Skala pH', 'Di bawah 7 asam, 7 netral, di atas 7 basa.'],
    ['Kadar larutan', 'Kadar = massa zat terlarut / massa larutan × 100%. 10 g dalam 200 g larutan: 5%.']
  ],
  lempeng: [
    ['Lapisan Bumi', 'Dari luar ke dalam: kerak, mantel, inti luar, inti dalam.'],
    ['Litosfer', 'Kerak dan bagian atas mantel yang padat, terpecah menjadi lempeng.'],
    ['Batas konvergen', 'Dua lempeng saling mendekat. Contoh: sebelah barat Sumatra.'],
    ['Batas divergen', 'Dua lempeng saling menjauh. Contoh: tengah Samudra Atlantik.'],
    ['Batas transform', 'Dua lempeng bergesekan mendatar.'],
    ['Hiposentrum', 'Pusat gempa di dalam Bumi. Titik di permukaan tepat di atasnya disebut episentrum.'],
    ['Magnitudo', 'Naik 1 angka berarti getaran yang terekam 10 kali lebih besar.'],
    ['Seismograf', 'Alat yang merekam getaran gempa.'],
    ['Tanda tsunami', 'Gempa kuat atau lama, lalu air laut surut tiba-tiba. Langsung ke tempat tinggi.']
  ],
  berpikir: [
    ['Dekomposisi', 'Memecah masalah besar menjadi bagian yang lebih kecil.'],
    ['Pengenalan pola', 'Mencari kesamaan dengan masalah yang pernah kamu selesaikan.'],
    ['Abstraksi', 'Mengambil yang penting, membuang yang tidak perlu.'],
    ['Algoritma', 'Langkah yang berurutan dan jelas untuk menyelesaikan masalah.'],
    ['Pola bilangan 3, 7, 11, 15', 'Selalu ditambah 4, jadi berikutnya 19.'],
    ['Syarat algoritma yang baik', 'Langkahnya jelas, urut, dan pasti berhenti.']
  ],
  data: [
    ['=SUM(B2:B6)', 'Menjumlahkan isi sel B2 sampai B6.'],
    ['=AVERAGE(B2:B6)', 'Rata-rata: jumlahnya dibagi banyaknya angka.'],
    ['=MAX(B2:B6)', 'Nilai paling besar di rentang itu. Kebalikannya =MIN.'],
    ['=COUNT(B2:B6)', 'Banyaknya sel yang berisi angka. Teks tidak dihitung.'],
    ['Alamat sel C5', 'Kolom C, baris 5. Kolom selalu disebut dulu.'],
    ['Rentang A1:B3', 'Dua kolom × tiga baris = 6 sel.'],
    ['Diagram batang', 'Cocok untuk membandingkan. Contoh: nilai tiap kelas.'],
    ['Diagram garis', 'Cocok untuk perubahan dari waktu ke waktu. Contoh: suhu tiap jam.'],
    ['Diagram lingkaran', 'Cocok untuk bagian dari keseluruhan. Jumlahnya 100%.'],
    ['Data yang bisa dipercaya', 'Lengkap, akurat, satuannya sama, dan jelas sumbernya.']
  ],
  algoritma: [
    ['Runtunan', 'Perintah dijalankan satu per satu dari atas ke bawah.'],
    ['Percabangan', 'JIKA syaratnya benar kerjakan A, kalau tidak kerjakan B.'],
    ['Perulangan', 'x = 3, lalu ULANGI 4 KALI x = x + 2. Hasilnya 3 + 4 × 2 = 11.'],
    ['Variabel', 'Tempat menyimpan nilai yang bisa berubah.'],
    ['x = x + 1', 'Ambil nilai x sekarang, tambah 1, lalu simpan lagi di x.'],
    ['Bug', 'Kesalahan di program. Mencari dan memperbaikinya disebut debugging.'],
    ['Tabel lacak', 'Catatan nilai tiap variabel di setiap langkah.'],
    ['Diagram alir: belah ketupat', 'Dipakai untuk pertanyaan yang jawabannya ya atau tidak.']
  ],
  jaringan: [
    ['LAN', 'Jaringan di area kecil, misalnya satu sekolah.'],
    ['WAN', 'Jaringan di area luas, antarkota atau antarnegara.'],
    ['Router', 'Meneruskan data dari satu jaringan ke jaringan lain.'],
    ['Alamat IP', 'Nomor pengenal perangkat di jaringan.'],
    ['Bandwidth', 'Banyaknya data yang bisa lewat tiap detik. Contoh: 20 Mbps.'],
    ['Peramban', 'Aplikasi untuk membuka situs. Contoh: Chrome, Safari.'],
    ['8 Mb = 1 MB', 'Satu byte berisi 8 bit. Berkas 10 MB lewat 20 Mbps butuh 4 detik.']
  ],
  dampak: [
    ['Jejak digital', 'Semua yang kamu tinggalkan di internet. Sulit dihapus sepenuhnya.'],
    ['Hoaks', 'Kabar bohong. Cek sumber, tanggal, dan berita lain sebelum membagikan.'],
    ['Phishing', 'Pura-pura jadi pihak resmi untuk mencuri kata sandi.'],
    ['Kata sandi kuat', 'Panjang, tidak mudah ditebak, dan berbeda di tiap akun.'],
    ['Hak cipta', 'Karya orang lain dipakai dengan izin dan menyebut pembuatnya.'],
    ['Perundungan daring', 'Simpan buktinya, jangan dibalas, lalu ceritakan ke guru atau orang tua.']
  ],
  komputer: [
    ['CPU', 'Memproses semua perintah.'],
    ['RAM', 'Ingatan sementara. Isinya hilang saat komputer mati.'],
    ['Penyimpanan (SSD, HDD)', 'Menyimpan berkas secara tetap.'],
    ['Perangkat masukan', 'Papan ketik, tetikus, kamera, mikrofon.'],
    ['Perangkat keluaran', 'Monitor, printer, pengeras suara.'],
    ['1 byte', '8 bit.'],
    ['1 KB', '1.024 byte.'],
    ['Sistem operasi', 'Mengatur perangkat keras dan aplikasi. Contoh: Windows, Android, ChromeOS.']
  ]
};
