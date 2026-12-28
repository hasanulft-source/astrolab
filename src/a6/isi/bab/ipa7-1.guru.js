// IPA VII, Bab 1: bekal mengajar tiap pertemuan dan paket tugas 1.1–1.5. Hanya diunduh aplikasi guru.
// Paketnya dibuat dari berkas Excel di folder perangkat ajar dengan uji/buat-paket1.py.
import paket from './ipa7-1.tugas.json';

const bekal = [
  {
    perangkat: 'Anchor Sheet P1, 3 JP', video: 'AstroLab X, bab1-p1-bench', siapkan: 'Paku berkarat dan paku baru, kecambah, gambar pelangi',
    inti: 'Sains adalah cara mencari penjelasan dengan bukti. Lima cabangnya memakai cara kerja yang sama.',
    alur: [['Pembuka', '15 menit', 'Edarkan paku. Siswa mengisi kolom tebakan Bagian A untuk enam kejadian.'], ['Menebak', '35 menit', 'Bahas paku berkarat, tulis dugaan beserta alasannya.'], ['Membuka jawaban', '40 menit', 'Buka penjelasan satu per satu, tandai tebakan yang meleset.'], ['Memberi nama', '20 menit', 'Kenalkan lima cabang, isi Bagian C.'], ['Penutup', '10 menit', 'Cara sains dan bukan cara sains. Terbitkan T1.']],
    miskonsepsi: [['Sains itu hafalan fakta.', 'Tanyakan "dari mana kita tahu?" setiap kali siswa menyebut fakta.'], ['Tebakan salah berarti bodoh.', 'Puji alasan yang jelas, bukan tebakan yang benar.'], ['Satu kejadian hanya milik satu cabang.', 'Tempe: jamurnya biologi, perubahan zatnya kimia.']],
    tanya: [['IPA dan sains sama?', 'IPA adalah nama mata pelajarannya. Sains adalah cara kerjanya.'], ['Ramalan bintang termasuk astronomi?', 'Tidak. Astronomi mempelajari benda langit dengan pengamatan. Ramalan bintang disebut astrologi dan tidak teruji.'], ['Kenapa harus menulis tebakan dulu?', 'Supaya kelihatan cara berpikirmu sebelum tahu jawabannya.']],
    atas: 'Cari satu kejadian yang bisa dijelaskan tiga cabang sekaligus.', bawah: 'Mulai dari tiga kejadian saja, pilih di antara fisika, biologi, dan ilmu bumi.'
  },
  {
    perangkat: 'LKPD Pengukuran dan Konversi Satuan, 2 JP', video: 'AstroLab X, bab1-p2-bench', siapkan: 'Penggaris tiap siswa, pensil, tangga satuan di karton',
    inti: 'Mulai dari garis nol, mata tegak lurus, baca garis kecil 0,1 cm, tulis satuannya.',
    alur: [['Pembuka', '10 menit', 'Bagikan penggaris. Cari garis nolnya, bukan ujung plastiknya.'], ['Menebak', '15 menit', 'Kasus Dita dan Rian, tulis dugaannya.'], ['Membaca skala', '25 menit', 'Lima pembacaan, temukan nilai satu garis kecil.'], ['Tangga satuan', '20 menit', 'Naik dibagi 10, turun dikali 10. Kerjakan enam soal bersama.'], ['Penutup', '10 menit', 'Sisa soal konversi di rumah. Terbitkan T2.']],
    miskonsepsi: [['Mulai dari ujung plastik.', 'Tumpuk dua penggaris yang berbeda, ujungnya sama tetapi nolnya tidak.'], ['Garis kecil dihitung mulai dari angka besarnya.', 'Angka besar adalah garis ke-0. Hitung sambil menyebut nol.'], ['Naik tangga dikali.', 'Satuan membesar, angkanya mengecil. 1.000 m hanya 1 km.']],
    tanya: [['Kenapa ada inci di penggaris?', 'Satuan lama yang masih dipakai beberapa negara. 1 inci = 2,54 cm.'], ['Kalau ujungnya di antara dua garis kecil?', 'Pilih garis yang paling dekat. Lebih teliti lagi perlu jangka sorong.'], ['Kenapa dam dan hm jarang dipakai?', 'Sehari-hari cukup m dan km, tetapi keduanya membuat tangganya mudah dihitung.']],
    atas: 'Ukur tebal satu lembar kertas dengan penggaris. (Ukur 100 lembar, lalu dibagi 100.)', bawah: 'Pakai penggaris kertas besar 1 m, geser jari sambil menghitung garis kecilnya.'
  },
  {
    perangkat: 'Anchor Sheet P3, 3 JP', video: 'AstroLab X, bab1-p3-bench', siapkan: 'Jangka sorong tiap kelompok, kelereng, baut, cincin',
    inti: 'Hasil jangka sorong = skala utama ditambah garis nonius × 0,1 mm.',
    alur: [['Pembuka', '15 menit', 'Edarkan alatnya, cari lima bagiannya.'], ['Menebak', '15 menit', 'Mengapa penggaris sulit untuk kelereng?'], ['Skala utama', '30 menit', 'Tutup dulu noniusnya. Baca milimeter utuhnya saja.'], ['Skala nonius', '35 menit', 'Cari garis yang paling lurus, lengkapi tabelnya.'], ['Penutup', '25 menit', 'Memilih alat ukur. Terbitkan T3.']],
    miskonsepsi: [['Yang dibaca garis nonius ke-10.', 'Angka 10 menandai ujung skalanya. Yang dibaca hanya garis yang segaris.'], ['Jangka sorong selalu lebih baik.', 'Coba mengukur meja dengan jangka sorong 15 cm.'], ['Rahang dijepit sekuat mungkin.', 'Benda lunak akan gepeng dan alatnya bisa bengkok.']],
    tanya: [['Kalau dua garis kelihatan sama lurus?', 'Ambil salah satu. Selisihnya hanya 0,1 mm, wajar untuk alat ini.'], ['Kenapa ada yang ketelitiannya 0,05 mm?', 'Noniusnya punya 20 garis. Kalikan nomor garisnya dengan 0,05 mm.'], ['Alatnya tidak menunjuk nol saat dirapatkan?', 'Catat selisihnya, lalu kurangkan dari setiap hasil.']],
    atas: 'Hitung volume baut dari diameter dan panjangnya, anggap berbentuk tabung.', bawah: 'Bacakan skala utamanya bersama, siswa hanya mencari garis noniusnya.'
  },
  {
    perangkat: 'LKPD Hipotesis, 2 JP', video: 'AstroLab X, bab1-p4-bench', siapkan: 'Dua gelas, air panas suam dan air dingin, gula',
    inti: 'Hipotesis punya arah dan alasan, bisa diukur, dan bisa terbukti salah.',
    alur: [['Pembuka', '10 menit', 'Dua gelas dan gula di meja. Isi Bagian A, empat syarat.'], ['Memilih dugaan', '15 menit', 'Empat dugaan tentang gula larut, pilih dan beri alasan.'], ['Peragaan', '15 menit', 'Larutkan gulanya, cocokkan dengan dugaan. Air panasnya guru yang menuang.'], ['Menulis', '30 menit', 'Dugaan untuk kecambah, saling periksa dengan teman sebangku.'], ['Penutup', '10 menit', 'Baca dua dugaan yang alasannya paling jelas.']],
    miskonsepsi: [['Hipotesis harus benar.', 'Simpan satu contoh dugaan yang meleset dari penelitian terkenal.'], ['Hipotesis sama dengan pertanyaan.', 'Pertanyaan diakhiri tanda tanya. Hipotesis adalah jawaban sementaranya.'], ['Kata "mungkin" membuatnya ilmiah.', 'Justru membuatnya tidak bisa dibantah. Minta satu arah saja.']],
    tanya: [['Kalau alasannya salah?', 'Boleh. Nanti datanya yang menunjukkan.'], ['Boleh dua hipotesis?', 'Boleh, asal diuji satu per satu.'], ['Apa bedanya dengan teori?', 'Teori sudah diuji berkali-kali dan menjelaskan banyak kejadian.']],
    atas: 'Tulis hipotesis tandingan, lalu tentukan data seperti apa yang memenangkannya.', bawah: 'Sediakan kartu kalimat: kalau, maka, karena. Siswa menyusunnya.'
  },
  {
    perangkat: 'Anchor Sheet P5, 3 JP', video: 'AstroLab X, bab1-p5-bench', siapkan: 'Dua gelas tahan panas, 200 mL air dan minyak, dua termometer, dua pembakar yang sama, kacamata pelindung',
    inti: 'Satu variabel bebas, satu variabel terikat, sisanya dibuat sama.',
    alur: [['Pembuka', '10 menit', 'Kenali alat di meja guru, isi Bagian A.'], ['Dugaan', '10 menit', 'Mana yang lebih cepat panas? Tulis sebelum api menyala.'], ['Peragaan', '35 menit', 'Suhu dicatat tiap menit. Minyak jangan melewati 80 °C, siswa berdiri 1 m dari meja.'], ['Olah data', '30 menit', 'Hitung kenaikan dan bandingkan.'], ['Curang atau adil', '25 menit', 'Bagian E, bahas yang jawabannya terbelah.'], ['Penutup', '10 menit', 'Terbitkan T4.']],
    miskonsepsi: [['Variabel kontrol adalah yang mengontrol percobaan.', 'Sebut saja "yang dibuat sama".'], ['Dibuat sama berarti tidak penting.', 'Justru sangat penting. Ubah satu, kesimpulannya runtuh.'], ['Variabel terikat hanya boleh suhu.', 'Apa pun yang diukur sebagai akibat, sesuai percobaannya.']],
    tanya: [['Kenapa minyak lebih cepat panas?', 'Kalor jenisnya lebih kecil. Kita bahas di Bab III.'], ['Kalau mau menguji dua hal sekaligus?', 'Buat lebih banyak gelas, supaya tiap pasangan hanya beda satu hal.'], ['Kalau minyaknya terbakar?', 'Jangan disiram air. Matikan api, lalu tutup dengan tutup panci atau kain basah.']],
    atas: 'Rancang percobaan empat gelas untuk menguji jenis zat dan volume sekaligus.', bawah: 'Pakai tiga pertanyaan: apa yang dibedakan, apa yang diukur, apa yang disamakan.'
  },
  {
    perangkat: 'LKPD Rancang dan Tanam Kecambah, 2 JP', video: 'AstroLab X, bab1-p6-bench', siapkan: 'Kacang hijau 20 biji, kapas, 2 wadah bekas, label, spidol tiap kelompok',
    inti: 'Rancangan yang baik bisa ditiru orang lain dan hanya membedakan satu hal.',
    alur: [['Bahan', '8 menit', 'Bagikan dan periksa bahannya.'], ['Pilih satu', '12 menit', 'Cahaya atau air. Tulis perbedaannya.'], ['Periksa', '15 menit', 'Bagian C, curang atau adil, sebelum menanam.'], ['Menanam', '30 menit', 'Centang tiap langkah sesudah dikerjakan.'], ['Penutup', '15 menit', 'Bagi tugas menyiram dan mencatat sampai Senin.']],
    miskonsepsi: [['Makin banyak air makin baik.', 'Kapas yang tergenang membuat biji busuk karena kekurangan udara.'], ['Biji yang lebih besar dipilih untuk wadah sendiri.', 'Acak bijinya, supaya kedua wadah setara.'], ['Hari libur tidak perlu dicatat.', 'Tulis "tidak diamati". Kosong tanpa keterangan membingungkan.']],
    tanya: [['Boleh dibawa pulang?', 'Boleh, asal kedua wadahnya dibawa bersama.'], ['Kalau tidak tumbuh?', 'Catat. Itu juga data, lalu cari penyebabnya.'], ['Kenapa harus lima hari?', 'Kacang hijau mulai jelas perbedaannya pada hari ketiga sampai kelima.']],
    atas: 'Tambahkan wadah ketiga di tempat remang, lalu perkirakan hasilnya.', bawah: 'Beri rancangan setengah jadi, siswa mengisi tiga variabelnya.'
  },
  {
    perangkat: 'Anchor Sheet P7, 3 JP', video: 'AstroLab X, bab1-p7-bench', siapkan: 'Wadah kecambah hasil lima hari, penggaris, kalkulator',
    inti: 'Rata-rata mewakili seluruh data. Kesimpulan menyebut angka dan hanya tentang yang diukur.',
    alur: [['Aturan mengukur', '15 menit', 'Pangkal batang di garis nol, akar tidak ikut.'], ['Ukur', '30 menit', 'Tiga kecambah tiap wadah, catat apa adanya.'], ['Rata-rata', '35 menit', 'Bagian C, lalu gambar batangnya.'], ['Bandingkan', '25 menit', 'Tulis hasil semua kelompok di papan. Apakah arahnya sama?'], ['Penutup', '15 menit', 'Kesimpulan yang menyebut angka.']],
    miskonsepsi: [['Pembaginya selalu dua atau sepuluh.', 'Pembaginya sebanyak data yang dijumlahkan.'], ['Data aneh dihapus.', 'Lingkari dan beri keterangan.'], ['Lebih tinggi berarti lebih sehat.', 'Bandingkan warna dan tebal batangnya.']],
    tanya: [['Kenapa yang gelap lebih tinggi?', 'Batangnya memanjang mencari cahaya. Namanya etiolasi.'], ['Angka kelompok kami beda sendiri?', 'Periksa dulu cara mengukurnya. Kalau sudah benar, tulis apa adanya.'], ['Boleh memakai lebih dari tiga kecambah?', 'Lebih baik lagi. Pembaginya ikut berubah.']],
    atas: 'Hitung rata-rata seluruh kelas, lalu bandingkan dengan kelompokmu.', bawah: 'Pakai tumpukan kancing: ratakan tiga tumpukan sampai sama tinggi.'
  },
  {
    perangkat: 'LKPD Menceritakan Hasil, 2 JP', video: 'AstroLab X, bab1-p8-bench', siapkan: 'Anchor Sheet P7 yang sudah terisi, kertas laporan',
    inti: 'Laporan yang baik bisa ditiru orang lain, datanya berupa tabel, dan kesimpulannya menjawab tujuan.',
    alur: [['Bandingkan', '12 menit', 'Dua contoh laporan di layar, catat bedanya.'], ['Menulis', '35 menit', 'Tujuh bagian dengan data kelompok sendiri.'], ['Bertukar', '15 menit', 'Beri saran: bagian, masalah, perbaikan.'], ['Memperbaiki', '10 menit', 'Tulis apa yang diubah dan mengapa.'], ['Penutup', '8 menit', 'Kumpulkan portofolio Bab I. Terbitkan T5.']],
    miskonsepsi: [['Data berupa cerita.', 'Tutup teksnya, tanyakan "berapa cm?". Kalau tidak terjawab, belum berupa data.'], ['Kesimpulan mengulang hipotesis.', 'Kesimpulan ditulis dari tabel, jadi buka tabelnya saat menulis.'], ['Saran itu mengejek.', 'Beri contoh kalimat yang menyebut perbaikannya.']],
    tanya: [['Berapa halaman laporannya?', 'Satu halaman cukup, asal ketujuh bagiannya ada.'], ['Dugaan kami salah, nilainya turun?', 'Tidak. Yang dinilai alasannya dan kejujuran datanya.'], ['Boleh diketik?', 'Boleh. Tabelnya tetap harus rapi dan bersatuan.']],
    atas: 'Tambahkan grafik batang dan satu usulan percobaan lanjutan.', bawah: 'Sediakan kerangka kalimat untuk tiap bagian, siswa mengisi titik-titiknya.'
  }
];

export default { id: 'ipa7-1', bekal, paket };
