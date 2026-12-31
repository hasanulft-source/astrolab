// IPA VIII, Bab 2: bekal mengajar tiap pertemuan dan paket tugas T1–T3. Hanya diunduh aplikasi guru.
// Paketnya ditulis di uji/tulis-paket8.py, karena folder perangkat ajar Bab II tidak punya berkas Excel tugas.
import paket from './ipa8-2.tugas.json';

const bekal = [
  {
    perangkat: 'Anchor Sheet 2.1', video: '', siapkan: 'Botol plastik dipotong, dua balon, sedotan, plastisin, cermin kecil',
    inti: 'Rongga dada membesar lebih dulu, tekanannya turun, baru udara masuk.',
    alur: [['Fenomena', '10 menit', 'Letakkan tangan di dada dan perut. Mana yang bergerak lebih dulu?'], ['Urutan organ', '25 menit', 'Tebakan, lalu lengkapi fungsinya.'], ['Model paru', '35 menit', 'Buat model dari botol. Tarik karet bagian bawahnya.'], ['Tabel', '30 menit', 'Bandingkan menarik dan membuang napas.'], ['Penutup', '20 menit', 'Tebakan frekuensi napas sesudah berlari.']],
    miskonsepsi: [['Paru-paru punya otot sendiri.', 'Pada model, balonnya diam. Yang ditarik karet bawahnya.'], ['Kita menghirup O₂ saja.', 'Udara berisi 78% nitrogen. O₂ hanya sekitar seperlimanya.'], ['Kita mengembuskan CO₂ saja.', 'Sebagian besar tetap nitrogen, dan masih ada O₂.']],
    tanya: [['Kenapa hidung tersumbat bergantian?', 'Pembuluh di dalam hidung melebar bergantian secara alami.'], ['Mendengkur itu apa?', 'Jaringan lunak di tenggorok bergetar saat udara lewat.'], ['Paru kanan dan kiri sama?', 'Tidak. Kanan tiga gelambir, kiri dua, karena ada tempat untuk jantung.']],
    atas: 'Jelaskan mengapa balon pada model tidak mengembang kalau botolnya bocor.', bawah: 'Beri kartu organ dan minta siswa berbaris menurut urutan jalan udara.'
  },
  {
    perangkat: 'LKPD 2.1', video: '', siapkan: 'Stopwatch, lapangan atau lorong, tabel data',
    inti: 'Frekuensi napas naik saat beraktivitas, karena CO₂ harus cepat dibuang.',
    alur: [['Dugaan', '8 menit', 'Berapa kali napasmu sesudah lari di tempat 1 menit?'], ['Ukur tenang', '12 menit', 'Hitung 30 s, ulangi dua kali.'], ['Ukur sesudah aktif', '20 menit', 'Lari di tempat 1 menit, langsung hitung.'], ['Olah data', '25 menit', 'Frekuensi, selisih, dan persen kenaikan.'], ['Penutup', '15 menit', 'Gambar grafik pemulihan. Terbitkan T1.']],
    miskonsepsi: [['Napas cepat karena O₂ di udara berkurang.', 'Udaranya sama. Yang berubah kebutuhan ototmu.'], ['Persen kenaikan dibagi nilai akhir.', 'Selalu dibagi nilai awal.'], ['Yang napasnya paling cepat paling sehat.', 'Lihat juga seberapa cepat ia kembali tenang.']],
    tanya: [['Kenapa hasilnya berbeda tiap kali diukur?', 'Napas mudah berubah kalau diperhatikan. Karena itu diukur berulang lalu dirata-rata.'], ['Apa itu utang oksigen?', 'O₂ tambahan sesudah olahraga untuk memulihkan otot.'], ['Kenapa atlet lebih lambat?', 'Volume tiap napasnya lebih besar.']],
    atas: 'Bandingkan kemiringan grafik pemulihan dua siswa dan artikan.', bawah: 'Satu siswa bernapas, temannya menghitung dengan melihat bahu. Siswa yang punya asma menjadi pencatat.'
  },
  {
    perangkat: 'Anchor Sheet 2.2', video: '', siapkan: 'Botol 5 L bertanda, baskom air, selang bersih dengan sedotan sekali pakai untuk tiap siswa',
    inti: 'Paru-paru tidak pernah kosong. Kapasitas vital hanya udara yang bisa kita gerakkan.',
    alur: [['Fenomena', '10 menit', 'Embuskan napas sekuatnya. Benar-benar kosong?'], ['Ukur', '35 menit', 'Tiup lewat selang ke botol terbalik berisi air, baca airnya yang terdesak.'], ['Istilah', '25 menit', 'Lengkapi tabel VT, VCI, VCE, VR.'], ['Hitung', '35 menit', 'KV, KT, dan ventilasi.'], ['Penutup', '15 menit', 'Terbitkan T2.']],
    miskonsepsi: [['Kapasitas vital sama dengan isi paru-paru.', 'Masih ada volume residu.'], ['VT dan V sama.', 'VT isi satu napas, V isi satu menit.'], ['Kapasitas besar berarti pasti sehat.', 'Tinggi badan dan umur juga memengaruhi.']],
    tanya: [['Berapa rekor menahan napas?', 'Tidak perlu ditiru. Menahan napas di air bisa membuat pingsan tanpa tanda.'], ['Merokok mengurangi apa?', 'Alveolus rusak, jadi luas permukaan bertukar gas berkurang.'], ['Kenapa ada volume residu?', 'Supaya alveolus tidak mengempis dan mudah mengembang lagi.']],
    atas: 'Hitung udara segar yang sampai di alveolus kalau 150 mL tiap napas tertahan di saluran.', bawah: 'Gambar batang tegak berwarna untuk keempat volume, lalu jumlahkan dari gambar.'
  },
  {
    perangkat: 'Anchor Sheet 2.3 dan LKPD 2.3', video: '', siapkan: 'Saringan teh, air bercampur pasir dan pewarna, kartu hasil uji urine. Pakai larutan tiruan, bukan urine siswa',
    inti: 'Ginjal menyaring, mengambil kembali yang berguna, lalu menambahkan zat sisa.',
    alur: [['Fenomena', '10 menit', 'Saring campuran pasir dan pewarna. Mana yang lolos?'], ['Tiga tahap', '30 menit', 'Hubungkan dengan filtrasi, reabsorpsi, augmentasi.'], ['Uji tiruan', '25 menit', 'Baca warna Benedict dan Biuret dari kartu.'], ['Hitung', '25 menit', 'Massa urea dan persen urine.'], ['Penutup', '10 menit', 'Jalan urine dari ginjal sampai uretra.']],
    miskonsepsi: [['Urine dibuat di kandung kemih.', 'Kandung kemih hanya menampung.'], ['Semua yang disaring dibuang.', 'Kira-kira 99% airnya diserap kembali.'], ['Feses hasil ekskresi.', 'Feses sisa pencernaan, tidak pernah masuk ke sel.']],
    tanya: [['Kenapa urine kuning?', 'Ada urobilin, berasal dari sel darah merah tua yang dirombak.'], ['Orang bisa hidup dengan satu ginjal?', 'Bisa, asal ginjal itu sehat dan dijaga.'], ['Cuci darah itu apa?', 'Mesin menggantikan tugas menyaring saat ginjal rusak.']],
    atas: 'Dari dua hasil uji, tentukan tahap yang terganggu dan alasannya.', bawah: 'Gunakan kelereng besar dan manik kecil dengan ayakan sebagai model penyaringan.'
  },
  {
    perangkat: 'Anchor Sheet 2.3 (bagian kulit, hati, dan paru-paru)', video: '', siapkan: 'Kapas, alkohol 70% (guru), cermin kecil, gelas ukur, kipas tangan',
    inti: 'Air yang masuk dan keluar harus seimbang, dan empat organ berbagi tugas membuang sisa.',
    alur: [['Fenomena', '10 menit', 'Oleskan air di punggung tangan lalu kipasi. Kenapa sejuk?'], ['Pembagian tugas', '20 menit', 'Cocokkan zat dengan organ yang membuangnya.'], ['Neraca air', '30 menit', 'Hitung urine dari data air masuk dan keluar.'], ['Kasus', '20 menit', 'Upacara yang terik: siapa yang kekurangan air?'], ['Penutup', '20 menit', 'Terbitkan T3 dan cek akhir bab.']],
    miskonsepsi: [['Keringat keluar untuk membuang kotoran saja.', 'Tugas utamanya mendinginkan tubuh.'], ['Hati bukan organ ekskresi.', 'Hati membuat urea dan membuang bilirubin.'], ['Makin banyak minum makin sehat.', 'Secukupnya. Terlalu banyak sekaligus bisa berbahaya.']],
    tanya: [['Kenapa keringat berbau?', 'Bakteri di kulit mengurai isinya. Keringat baru hampir tidak berbau.'], ['Harus 8 gelas sehari?', 'Itu patokan kasar. Kebutuhannya berubah menurut cuaca dan kegiatan.'], ['Oralit dibuat dari apa?', 'Gula, garam, dan air dengan takaran tertentu. Pakai kemasan dari apotek supaya takarannya tepat.']],
    atas: 'Hitung kalor yang dibuang 300 g keringat, dengan 2.400 J tiap gram.', bawah: 'Gambar ember dengan keran masuk dan keluar untuk menggambarkan neraca air.'
  },
  {
    perangkat: 'LKPD 2.4 Gangguan Pernapasan dan Ekskresi', video: '', siapkan: 'Tiga balon yang sama, sedotan 12 mm, 6 mm, dan 3 mm, selotip, stopwatch, pita ukur',
    inti: 'Saluran yang sedikit menyempit sangat mengurangi udara, dan kebiasaan sehari-hari menentukan umur paru-paru dan ginjal.',
    alur: [['Fenomena', '10 menit', 'Kenapa asap pembakaran sampah membuat sesak?'], ['Percobaan balon', '35 menit', 'Ukur waktu balon mengempis lewat tiga sedotan.'], ['Kenali gangguan', '20 menit', 'Pasangkan gangguan, bagian yang terkena, dan penyebabnya.'], ['Olah data', '30 menit', 'Grafik kapasitas vital dan persen kemampuan ginjal.'], ['Rencana sehat', '25 menit', 'Tiga kebiasaan beserta cara mengukurnya.']],
    miskonsepsi: [['Asma menular.', 'Tidak. Saluran napasnya terlalu peka.'], ['Rokok elektrik hanya uap air.', 'Isinya nikotin dan zat lain, jadi tetap berisiko.'], ['Sakit ginjal selalu terasa sakit di pinggang.', 'Banyak yang tidak bergejala sampai kerusakannya berat.']],
    tanya: [['Asma bisa sembuh?', 'Biasanya tidak hilang sama sekali, tetapi bisa dikendalikan dengan obat dan menjauhi pemicunya.'], ['TBC bisa sembuh?', 'Bisa, asal obatnya diminum sampai tuntas menurut petugas kesehatan.'], ['Orang bisa menyumbangkan ginjal?', 'Bisa. Satu ginjal yang sehat cukup untuk hidup.']],
    atas: 'Buktikan dengan hitungan bahwa diameter sepertiga membuat luasnya sepersembilan.', bawah: 'Pakai kartu gambar organ, lalu tempelkan nama gangguannya. Jangan meminta siswa menceritakan penyakit keluarganya.'
  }
];

export default { id: 'ipa8-2', bekal, paket };
