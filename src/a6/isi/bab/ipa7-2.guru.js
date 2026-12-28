// IPA VII, Bab 2: bekal mengajar tiap pertemuan dan paket tugas T1–T4. Hanya diunduh aplikasi guru.
// Paketnya ditulis di uji/tulis-paket2.py, karena folder perangkat ajar Bab II tidak punya berkas Excel tugas.
import paket from './ipa7-2.tugas.json';

const bekal = [
  {
    perangkat: 'Anchor Sheet 2.1, 3 JP', video: '', siapkan: 'Es batu, air, balon, kerikil, suntikan tanpa jarum',
    inti: 'Sifat padat, cair, dan gas dijelaskan oleh jarak dan gerak partikelnya.',
    alur: [['Pembuka', '15 menit', 'Enam benda di meja, isi kolom tebakan Bagian A.'], ['Kelompokkan', '30 menit', 'Bentuk tetap atau tidak, volume tetap atau tidak.'], ['Suntikan', '20 menit', 'Tekan suntikan berisi udara, lalu berisi air. Mana yang bisa?'], ['Model partikel', '35 menit', 'Hubungkan sifat dengan susunan partikelnya, Bagian D.'], ['Penutup', '20 menit', 'Tebakan tentang es yang meleleh, Bagian C.']],
    miskonsepsi: [['Gas tidak punya massa.', 'Timbang balon kempis dan balon berisi udara dengan timbangan digital 0,01 g.'], ['Pasir itu cair karena bisa dituang.', 'Lihat satu butirnya, bentuknya tetap.'], ['Di antara partikel ada udara.', 'Di antara partikel kosong. Udara sendiri tersusun atas partikel.']],
    tanya: [['Plasma itu wujud keempat?', 'Ya, gas yang sangat panas sampai bermuatan listrik. Contohnya petir dan Matahari.'], ['Agar-agar padat atau cair?', 'Campuran: jaringan padat yang menahan banyak air. Sehari-hari digolongkan padat.'], ['Seberapa kecil partikel air?', 'Dalam setetes air ada lebih dari satu miliar triliun partikel.']],
    atas: 'Jelaskan mengapa udara yang dimampatkan terasa makin sulit ditekan.', bawah: 'Peragakan dengan badan: berdiri rapat, berdesakan sambil bergeser, lalu berlari bebas.'
  },
  {
    perangkat: 'LKPD 2.1, 2 JP', video: '', siapkan: 'Gelas ukur, es batu, timbangan digital, spidol',
    inti: 'Saat wujud berubah, massa dan jumlah partikel tetap. Yang berubah jarak antarpartikel, jadi volumenya.',
    alur: [['Fenomena', '10 menit', 'Tunjukkan es di gelas ukur, tandai permukaannya.'], ['Dugaan', '10 menit', 'Massa dan volume: naik, turun, atau tetap?'], ['Olah data', '30 menit', 'LKPD bagian C.'], ['Gambar', '15 menit', 'Tiga kotak, jumlah titiknya harus sama.'], ['Penutup', '15 menit', 'Kesimpulan. Terbitkan T1.']],
    miskonsepsi: [['Volume berkurang berarti ada zat yang hilang.', 'Timbang lagi. Massanya tidak berubah.'], ['Partikel gas lebih besar.', 'Ukurannya sama, yang membesar jaraknya.'], ['Semua zat memuai saat membeku.', 'Air pengecualian. Kebanyakan zat menyusut.']],
    tanya: [['Kenapa permukaan airnya tidak turun?', 'Es yang mengapung sudah mendesak air sebanyak massanya. Yang hilang hanya bagian yang menyembul.'], ['Es di kutub mencair, laut naik?', 'Yang membuat naik terutama es di daratan, seperti di Greenland, bukan es yang mengapung.'], ['Kenapa es berongga?', 'Partikel air mengikat empat tetangganya dalam susunan terbuka.']],
    atas: 'Perkirakan volume es dari 460 g air, dengan massa jenis es 0,92 g/cm³.', bawah: 'Pakai kancing: tata 12 kancing rapat, lalu renggang. Hitung jumlahnya.'
  },
  {
    perangkat: 'Anchor Sheet 2.2, 3 JP', video: '', siapkan: 'Es batu, kapur barus, cermin kecil, air hangat, kipas tangan',
    inti: 'Ada enam perubahan wujud. Tiga menyerap kalor, tiga melepas kalor.',
    alur: [['Pembuka', '15 menit', 'Cermin di atas air hangat. Dari mana titik airnya?'], ['Enam kejadian', '35 menit', 'Tebak dari wujud apa ke wujud apa, Bagian A.'], ['Diagram', '30 menit', 'Beri nama enam panahnya, Bagian B.'], ['Kalor', '25 menit', 'Tetes alkohol di punggung tangan. Kenapa dingin?'], ['Penutup', '15 menit', 'Tebakan suhu es yang dipanaskan, Bagian C.']],
    miskonsepsi: [['Titik air di gelas merembes dari dalam.', 'Isi gelas dengan sirup merah dingin. Titik airnya tetap bening.'], ['Asap putih di atas ceret adalah uap.', 'Uap air tidak terlihat. Yang putih titik air yang sudah mengembun.'], ['Membeku menyerap dingin.', 'Tidak ada "dingin" yang berpindah. Kalornya yang keluar.']],
    tanya: [['Menguap dan mendidih bedanya apa?', 'Menguap di permukaan pada suhu berapa pun, mendidih di seluruh bagian pada titik didih.'], ['Mengkristal sama dengan deposisi?', 'Ya. Buku lain ada yang menyebut deposisi atau menghablur.'], ['Kenapa luka bakar karena uap lebih parah?', 'Uapnya mengembun di kulit dan melepas banyak kalor.']],
    atas: 'Jelaskan cara kerja kulkas dari menguap dan mengembun.', bawah: 'Pakai kartu wujud dan kartu panah, tempel di papan.'
  },
  {
    perangkat: 'LKPD 2.2, 2 JP', video: '', siapkan: 'Es batu, termometer, panci kecil, pembakar, penggaris, kertas berpetak',
    inti: 'Selama wujud berubah, suhunya tetap. Terlihat sebagai bagian datar pada grafik.',
    alur: [['Data', '8 menit', 'Baca data pemanasan es dari −6 °C.'], ['Dugaan', '7 menit', 'Di menit berapa suhunya mogok?'], ['Grafik', '30 menit', 'Beri titik satu per satu, hubungkan.'], ['Olah data', '20 menit', 'Tandai dua bagian datar dan namai perubahannya.'], ['Penutup', '15 menit', 'Titik leleh dan titik didih. Terbitkan T2.']],
    miskonsepsi: [['Suhu tetap karena apinya mengecil.', 'Apinya sama. Lihat esnya makin sedikit.'], ['Api besar membuat air mendidih lebih panas.', 'Ukur suhunya dengan api kecil dan api besar.'], ['Bagian datar berarti percobaannya gagal.', 'Justru itu bagian yang paling penting.']],
    tanya: [['Kenapa di data menit ke-5 suhunya sudah 2 °C?', 'Esnya habis di antara menit ke-4 dan ke-5.'], ['Air kita mendidih di 99 °C, salah?', 'Tidak. Tekanan udara dan ketelitian termometer membuat hasilnya sedikit berbeda.'], ['Kalau airnya diberi garam?', 'Titik didihnya naik sedikit, titik bekunya turun.']],
    atas: 'Bandingkan panjang dua bagian datarnya. Mengapa mendidih lebih lama daripada mencair?', bawah: 'Sediakan grafik dengan sumbu yang sudah diberi angka.'
  },
  {
    perangkat: 'Anchor Sheet 2.3, 3 JP', video: '', siapkan: 'Kertas, korek (guru), cuka, soda kue, gula, paku berkarat, kacamata pelindung',
    inti: 'Perubahan kimia menghasilkan zat baru, perubahan fisika tidak.',
    alur: [['Pembuka', '15 menit', 'Kertas disobek dan kertas dibakar oleh guru. Apa bedanya?'], ['Delapan peristiwa', '35 menit', 'Tebak golongannya, tulis alasannya.'], ['Tanda kimia', '35 menit', 'Cuka dan soda kue di gelas. Catat yang terlihat dan terasa.'], ['Pola', '20 menit', 'Bagian B, temukan pertanyaan kuncinya.'], ['Penutup', '15 menit', 'Tebakan tentang massa, Bagian C.']],
    miskonsepsi: [['Tidak bisa kembali berarti kimia.', 'Pecahkan kapur tulis. Tidak kembali, tetapi tetap kapur.'], ['Larut berarti hilang.', 'Uapkan air gula di sendok, gulanya muncul lagi.'], ['Semua gelembung tanda kimia.', 'Air mendidih dan soda yang dibuka juga bergelembung.']],
    tanya: [['Mencampur cat termasuk apa?', 'Fisika. Warnanya bercampur, zatnya tetap.'], ['Kenapa apel menjadi cokelat?', 'Zat di dalam apel bereaksi dengan oksigen dengan bantuan enzim. Termasuk kimia.'], ['Campuran cuka dan soda kue berbahaya?', 'Tidak, asal botolnya tidak ditutup rapat. Gasnya bisa membuat botol meletup.']],
    atas: 'Rancang cara membuktikan bahwa gas dari cuka dan soda kue adalah karbon dioksida.', bawah: 'Mulai dari empat peristiwa saja, dua fisika dan dua kimia yang jelas.'
  },
  {
    perangkat: 'LKPD 2.3, 2 JP', video: '', siapkan: 'Timbangan digital, gula batu dan gula halus, air dingin dan air hangat, stopwatch',
    inti: 'Massa kekal di wadah tertutup. Di tempat terbuka, massa terukur bisa naik atau turun.',
    alur: [['Data massa', '10 menit', 'Empat peristiwa, hitung selisihnya.'], ['Dugaan', '8 menit', 'Dari mana tambahan massa paku?'], ['Olah data', '20 menit', 'LKPD bagian C dan kesimpulan.'], ['Melarutkan', '30 menit', 'Percobaan satu variabel: suhu, ukuran, atau pengadukan.'], ['Penutup', '12 menit', 'Terbitkan T3.']],
    miskonsepsi: [['Karat mengurangi massa besi.', 'Tunjukkan data 8,2 g menjadi 8,7 g.'], ['Massa abu sama dengan massa kayu.', 'Sebagian besar pergi sebagai gas yang tidak terlihat.'], ['Mengaduk menambah kelarutan.', 'Hanya mempercepat. Banyak gula yang bisa larut tetap sama.']],
    tanya: [['Bagaimana menimbang asap?', 'Bakar di wadah tertutup, timbang seluruh wadahnya.'], ['Siapa yang menemukan hukum ini?', 'Antoine Lavoisier, pada akhir abad ke-18.'], ['Paku galvanis tidak berkarat?', 'Lapisan sengnya melindungi besi dari air dan oksigen.']],
    atas: 'Hitung persentase perubahan massa keempat peristiwa, lalu urutkan.', bawah: 'Pakai satu tabel selisih yang sudah berisi rumusnya.'
  },
  {
    perangkat: 'Anchor Sheet 2.4, 3 JP', video: '', siapkan: 'Baskom air, kayu, batu, lilin, kubus logam seukuran, telur, garam',
    inti: 'Massa jenis adalah massa tiap satuan volume, dan menentukan terapung atau tenggelam.',
    alur: [['Tebak', '15 menit', 'Empat benda seukuran. Mana yang tenggelam?'], ['Buktikan', '15 menit', 'Masukkan satu per satu.'], ['Rumus', '25 menit', 'ρ = m / V, mulai dari arti satuannya.'], ['Latihan', '45 menit', 'Bagian C, lalu soal cincin emas.'], ['Penutup', '20 menit', 'Telur di air tawar dan di air garam.']],
    miskonsepsi: [['Benda berat tenggelam.', 'Bandingkan batang pisang dan sebutir pasir.'], ['Massa jenis berubah kalau dipotong.', 'Hitung dua potongan dari benda yang sama.'], ['Benda berongga selalu ringan.', 'Yang turun massa jenis rata-ratanya, bukan massanya.']],
    tanya: [['Kenapa g/cm³ menjadi kg/m³ dikali 1.000?', '1 m³ berisi 1.000.000 cm³, dan 1 kg berisi 1.000 g. Hasil baginya 1.000.'], ['Kapal selam bisa turun dan naik?', 'Tangkinya diisi air supaya turun, diisi udara supaya naik.'], ['Tubuh kita berapa?', 'Sekitar 0,98 g/cm³, jadi hampir melayang di air tawar.']],
    atas: 'Hitung volume rongga udara yang diperlukan supaya 540 g aluminium terapung.', bawah: 'Gunakan benda bervolume 10 cm³ semua, supaya pembagiannya mudah.'
  },
  {
    perangkat: 'LKPD 2.4 Praktikum, 2 JP', video: '', siapkan: 'Timbangan, gelas ukur 100 mL, 3 sampai 4 benda kecil, tisu, benang',
    inti: 'Volume benda tak beraturan diukur dari kenaikan air. Massa jenis dipakai mengenali zatnya.',
    alur: [['Prosedur', '10 menit', 'Peragakan satu benda sampai selesai.'], ['Mengukur', '35 menit', 'Timbang kering dulu, baru celupkan.'], ['Menghitung', '15 menit', 'Massa jenis dan ramalan, lalu uji.'], ['Olah data', '10 menit', 'Bandingkan dengan tabel, cari penyebab selisihnya.'], ['Penutup', '10 menit', 'Kesimpulan seluruh bab. Terbitkan T4.']],
    miskonsepsi: [['Yang dicatat volume akhirnya.', 'Selalu kurangi volume awalnya.'], ['Membaca di tepi atas air.', 'Baca bagian bawah lengkungannya dengan mata sejajar.'], ['Hasil yang beda dari tabel berarti gagal.', 'Selisih sampai 5% wajar. Tulis penyebabnya.']],
    tanya: [['Bendanya tidak muat di gelas ukur?', 'Pakai gelas berpancuran, tampung air yang tumpah lalu ukur.'], ['Bendanya larut di air?', 'Ganti dengan minyak goreng, karena gula tidak larut di dalamnya.'], ['Gelembung di permukaan bendanya?', 'Ketuk pelan gelas ukurnya sampai gelembungnya lepas.']],
    atas: 'Ukur juga dengan jangka sorong untuk benda beraturan, bandingkan kedua hasilnya.', bawah: 'Beri tabel dengan kolom rumus, kerjakan benda pertama bersama.'
  }
];

export default { id: 'ipa7-2', bekal, paket };
