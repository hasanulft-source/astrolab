// IPA VII, Bab 6: bekal mengajar tiap pertemuan dan paket tugas T1–T4. Hanya diunduh aplikasi guru.
// Paketnya dibuat dari berkas Excel di folder perangkat ajar dengan uji/buat-paket.py.
import paket from './ipa7-6.tugas.json';

const bekal = [
  {
    perangkat: 'LKPD 6.1, 3 JP', video: 'Episode 12, Box Jadi Penjaga Petak', siapkan: 'Tali rafia 4 m, 4 pasak atau lidi, penggaris, kaca pembesar kalau ada',
    inti: 'Ekosistem adalah komunitas beserta lingkungan abiotiknya. Populasi satu jenis, komunitas beberapa jenis.',
    alur: [['Pemantik', '10 menit', 'Episode 12, lalu tanya: betulkah petaknya kosong?'], ['Petak', '45 menit', 'LKPD bagian A di halaman, 20 sampai 25 menit di luar. Separuh kelompok di tempat teduh, separuh di tempat terik.'], ['Golongkan', '25 menit', 'Beri tanda biotik atau abiotik, hitung jenisnya.'], ['Tangga organisasi', '25 menit', 'Bagian B memakai contoh dari petak masing-masing.'], ['Penutup', '15 menit', 'Bandingkan petak teduh dan terik, lalu tebakan tentang cacing.']],
    miskonsepsi: [['Batu dan air bukan bagian ekosistem.', 'Tanya: kalau airnya diangkat semua, apa yang terjadi pada cacingnya?'], ['Populasi artinya banyak makhluk hidup.', 'Tekankan satu jenis. Rumput, semut, dan cacing adalah tiga populasi.'], ['Ekosistem harus luas.', 'Petak satu meter persegi dan akuarium juga ekosistem.']],
    tanya: [['Daun kering biotik atau abiotik?', 'Sisa makhluk hidup, disebut bahan organik. Terima keduanya asal alasannya jelas.'], ['Manusia termasuk ekosistem?', 'Ya, manusia komponen biotik dan pengaruhnya besar.'], ['Bakteri tidak kelihatan, ditulis tidak?', 'Boleh ditulis sebagai dugaan, dengan bukti seperti daun yang membusuk.']],
    atas: 'Hitung kepadatan tiap jenis, lalu perkirakan banyaknya semut di seluruh halaman. Bahas mengapa perkiraannya bisa meleset.', bawah: 'Beri daftar gambar yang tinggal diberi tanda centang sebelum menulis sendiri.'
  },
  {
    perangkat: 'LKPD 6.2, 2 JP', video: 'Episode 13, Box Mencari Cacing', siapkan: 'Penggaris, pensil warna',
    inti: 'Faktor abiotik menentukan siapa yang bisa hidup dan seberapa banyak. Kesimpulan harus disertai dua angka.',
    alur: [['Pemantik', '8 menit', 'Episode 13. Mengapa tidak ada cacing di lapangan?'], ['Gambar', '25 menit', 'LKPD bagian A, grafik cacing terhadap kelembapan.'], ['Hitung', '20 menit', 'Rata-rata dan perbandingan antarpetak.'], ['Simpulkan', '17 menit', 'Tulis kesimpulan dengan dua angka, tukar dengan teman untuk diperiksa.'], ['Penutup', '10 menit', 'Kasus cabai di tanah asam. Terbitkan T1.']],
    miskonsepsi: [['Makin basah selalu makin baik.', 'Tanah yang tergenang kekurangan udara. Cacing justru keluar ke permukaan sesudah hujan deras.'], ['Dua hal yang berubah bersama pasti sebab dan akibat.', 'Kelembapan dan suhu tanah berubah bersama. Tanya, mana sebabnya?'], ['Sumbu grafik boleh ditukar sesukanya.', 'Yang memengaruhi di sumbu mendatar, yang diukur di sumbu tegak.']],
    tanya: [['Kenapa cacing keluar sesudah hujan?', 'Rongga tanah terisi air sehingga udaranya kurang.'], ['pH tanah diukur dengan apa?', 'Kertas indikator pada air rendaman tanah, atau alat pH tanah.'], ['Kapur dari mana?', 'Kapur pertanian. Bukan kapur tulis, karena sebagian kapur tulis sekarang dari gips.']],
    atas: 'Rancang percobaan yang memisahkan pengaruh suhu dan kelembapan.', bawah: 'Sediakan kerangka kalimat: Makin …, makin …. Buktinya di petak … ada …, sedangkan di petak … ada ….'
  },
  {
    perangkat: 'LKPD 6.3 atau versi Lab, 3 JP', video: 'Episode 14, Box dan Tetangga-tetangganya', siapkan: 'Lab Sawah di komputer atau HP, satu berdua',
    inti: 'Untuk menentukan interaksi, tanyakan akibatnya bagi kedua pihak. Kompetisi terlihat di data sebagai satu naik dan satu turun.',
    alur: [['Pemantik', '10 menit', 'Episode 14. Siapa untung, siapa rugi?'], ['Jenis interaksi', '35 menit', 'LKPD bagian A atau Lab Sawah bagian pertama.'], ['Grafik', '35 menit', 'Bagian B, dua garis rumput P dan Q.'], ['Hitung', '25 menit', 'Persentase perubahan keduanya.'], ['Penutup', '15 menit', 'Prediksi bulan berikutnya, lalu tebakan tentang ular.']],
    miskonsepsi: [['Semua yang menempel di pohon adalah parasit.', 'Bandingkan akar anggrek dan akar benalu.'], ['Pada kompetisi yang menang untung.', 'Tanpa pesaing, pemenangnya akan tumbuh lebih banyak lagi. Jadi keduanya rugi.'], ['Rumput P memakan rumput Q.', 'Keduanya produsen. Yang diperebutkan cahaya, air, dan hara.']],
    tanya: [['Manusia dan kucing peliharaan interaksinya apa?', 'Bisa dianggap mutualisme: kucing mendapat makan, manusia mendapat teman dan pengusir tikus.'], ['Komensalisme benar-benar nol akibatnya?', 'Sering kali ada akibat kecil. Kita menulis nol kalau tidak terukur.'], ['Kenapa benalu tetap hijau?', 'Benalu berfotosintesis, tetapi air dan mineralnya diambil dari inang.']],
    atas: 'Cari satu makhluk hidup yang punya tiga jenis interaksi berbeda, misalnya semut.', bawah: 'Pakai tanda +, 0, dan − dulu sebelum menyebut istilahnya.'
  },
  {
    perangkat: 'LKPD 6.4 atau versi Lab, 2 JP', video: 'Episode 15, Sawah Pak Tani', siapkan: 'Lab Sawah bagian kedua, atau kartu nama organisme dan tali',
    inti: 'Kalau satu makhluk hidup hilang, mangsanya bertambah dan pemangsanya berkurang. Jaring yang rumit lebih stabil.',
    alur: [['Pemantik', '8 menit', 'Episode 15. Apakah menangkap semua tikus menyelesaikan masalah?'], ['Susun jaring', '25 menit', 'LKPD bagian A. Panah dari yang dimakan ke yang memakan.'], ['Prediksi', '30 menit', 'Bagian B, akibat ular turun 80%.'], ['Penutup', '17 menit', 'Usul pengendalian tikus. Terbitkan T2.']],
    miskonsepsi: [['Panah menunjuk ke makanannya.', 'Baca panah sebagai "energinya pindah ke".'], ['Kalau satu hilang, hanya tetangganya yang terpengaruh.', 'Telusuri sampai padi. Ular tidak makan padi, tetapi panennya ikut turun.'], ['Pengurai ada di ujung rantai saja.', 'Pengurai menguraikan sisa dari semua tingkat.']],
    tanya: [['Bagaimana kalau ada dua jawaban prediksi?', 'Bisa. Katak berkurang mangsanya tetapi juga berkurang pemangsanya. Nilai alasannya.'], ['Burung hantu benar-benar dipakai petani?', 'Ya, di banyak daerah petani memasang rumah burung hantu di sawah.'], ['Elang di Aceh masih ada?', 'Masih, terutama dekat hutan. Tanyakan siapa yang pernah melihatnya.']],
    atas: 'Tambahkan dua organisme ke jaring itu, lalu jelaskan apakah ekosistemnya menjadi lebih stabil.', bawah: 'Mulai dari satu rantai lurus dengan kartu dan tali, baru ditambah cabang.'
  },
  {
    perangkat: 'LKPD 6.5, 3 JP', video: 'Episode 16, Estafet Energi', siapkan: 'Sepuluh botol kecil atau gelas berisi air untuk memperagakan estafet',
    inti: 'Sekitar 10% energi berpindah ke tingkat berikutnya, sisanya dipakai hidup dan lepas sebagai panas.',
    alur: [['Pemantik', '10 menit', 'Episode 16 atau peragaan estafet air.'], ['Aturan 10%', '35 menit', 'LKPD bagian A, satu rumus tiap langkah.'], ['Piramida', '30 menit', 'Bagian B, gambar batang bersusun dengan angkanya.'], ['Efisiensi', '30 menit', 'Tiga ekosistem, urutkan dari yang tertinggi.'], ['Penutup', '15 menit', 'Mengapa elang jauh lebih sedikit daripada tikus?']],
    miskonsepsi: [['Energi yang tidak berpindah musnah.', 'Pegang tengkukmu sesudah berlari. Energinya lepas sebagai panas.'], ['Elang menerima 10% dari padi.', 'Hitung satu tingkat demi satu tingkat: 10%, 1%, lalu 0,1%.'], ['Efisiensi besar berarti energinya besar.', 'Bandingkan 2.600 dari 20.000 dengan 2.800 dari 35.000.']],
    tanya: [['Kenapa pas 10%?', 'Itu rata-rata kasar dari banyak pengamatan. Di alam kira-kira 5% sampai 20%.'], ['Pengurai dapat energi dari mana?', 'Dari sisa semua tingkat, yang tidak ikut dimakan.'], ['Lebih hemat makan sayur?', 'Dari sisi energi, ya. Untuk gizi tetap perlu sumber protein yang cukup.']],
    atas: 'Berapa luas sawah yang diperlukan satu elang kalau tiap meter persegi menghasilkan 15 kJ padi sehari? Biarkan siswa menentukan data yang kurang.', bawah: 'Gunakan 10.000 kJ dan pindahkan koma satu langkah tiap tingkat.'
  },
  {
    perangkat: 'LKPD 6.6, 2 JP', video: 'Episode 17, Perjalanan Setetes Air', siapkan: 'Plastik bening dan tali untuk membungkus ranting berdaun, dipasang sejak pagi',
    inti: 'Zat berputar terus: air, karbon, dan nitrogen. Fotosintesis menyerap CO₂, pernapasan dan pembakaran melepasnya.',
    alur: [['Pemantik', '8 menit', 'Episode 17. Buka plastik di ranting, dari mana airnya?'], ['Daur air', '20 menit', 'LKPD bagian A, lengkapi dan urutkan.'], ['Karbon dan nitrogen', '25 menit', 'Bagian B, menyerap atau melepas?'], ['Hitung', '17 menit', 'CO₂ yang diserap pohon sekolah.'], ['Penutup', '10 menit', 'Terbitkan T3, lalu tebakan cara memeriksa sungai.']],
    miskonsepsi: [['Tumbuhan hanya menyerap CO₂, tidak pernah melepasnya.', 'Tumbuhan bernapas siang dan malam.'], ['Awan adalah uap air.', 'Uap air tidak tampak. Awan tersusun dari titik air yang sangat kecil.'], ['Tumbuhan mengambil nitrogen dari udara lewat daun.', 'Diserap akar dalam bentuk zat terlarut, sesudah diikat bakteri.']],
    tanya: [['Angka 20 kg per pohon itu pasti?', 'Tidak. Bergantung jenis, umur, dan besarnya pohon. Di sini dipakai sebagai angka latihan.'], ['Bakteri itu bukannya bikin sakit?', 'Hanya sebagian kecil. Rhizobium dan pengurai sangat kita perlukan.'], ['Kenapa hutan yang dibakar masalah besar?', 'Karbon yang tersimpan puluhan tahun lepas sekaligus, dan penyerapnya hilang.']],
    atas: 'Hitung CO₂ dari motor yang parkir di sekolah selama setahun, lalu bandingkan dengan pohon yang ada.', bawah: 'Tempel kartu proses di gambar pemandangan besar sebelum mengisi tabel.'
  },
  {
    perangkat: 'LKPD 6.7 atau versi Lab, 3 JP', video: 'Episode 18, Box Jadi Dokter Sungai', siapkan: 'Kertas indikator, air keran, air selokan, air sabun, Lab Sungai',
    inti: 'Air baik kalau pH, oksigen, dan BOD ketiganya memenuhi syarat. Bakteri pengurai yang menghabiskan oksigen, bukan sampahnya langsung.',
    alur: [['Pemantik', '10 menit', 'Episode 18, berhenti sebelum angkanya disebut.'], ['Ukur pH', '20 menit', 'LKPD bagian A dengan tiga sampel. Baca warna sebelum kertasnya kering.'], ['Data sungai', '50 menit', 'Lab Sungai atau tabel bagian B. Titik 2 termasuk yang memenuhi syarat.'], ['Solusi', '25 menit', 'Bagian C, tiap solusi ditulis kelebihan dan keterbatasannya.'], ['Penutup', '15 menit', 'Tebak massa sampah sekolah per hari.']],
    miskonsepsi: [['Air jernih pasti bersih.', 'Ingat ikan yang mati di air jernih di Episode 18.'], ['Sampah menyerap oksigen.', 'Bakteri yang memakainya saat menguraikan sampah.'], ['BOD tinggi berarti oksigennya tinggi.', 'BOD adalah oksigen yang dihabiskan, jadi kebalikannya.']],
    tanya: [['Boleh minum air yang memenuhi tiga syarat ini?', 'Belum tentu. Syarat air minum jauh lebih banyak, termasuk bebas kuman.'], ['Kenapa sampelnya disimpan gelap?', 'Supaya tidak ada fotosintesis yang menambah oksigen.'], ['Plastik menaikkan BOD?', 'Hampir tidak, karena bakteri sulit menguraikannya. Bahayanya berbeda: menyumbat dan menjadi serpihan kecil.']],
    atas: 'Susun rencana dengan dana terbatas di Lab Sungai, lalu pertahankan di depan kelas.', bawah: 'Beri tabel dengan kolom "Memenuhi atau tidak" untuk tiap syarat, diisi satu per satu.'
  },
  {
    perangkat: 'LKPD 6.8, 2 JP', video: 'Episode 19, Box Menimbang Sampah', siapkan: 'Timbangan, data sampah kelas selama seminggu kalau sempat',
    inti: 'Proyek yang baik dimulai dari data, punya tujuan yang terukur, dan menangani bagian terbesar dulu.',
    alur: [['Pemantik', '8 menit', 'Episode 19. Jenis apa yang paling banyak?'], ['Hitung', '30 menit', 'LKPD bagian A dan B, persentase dan dampaknya.'], ['Rancang', '32 menit', 'Bagian C, tujuan harus memuat angka dan waktu.'], ['Penutup', '10 menit', 'Satu kelompok menyampaikan tujuannya, kelas memeriksa terukur atau tidak. Terbitkan T4.']],
    miskonsepsi: [['Daur ulang selalu solusi terbaik.', 'Tanya: lebih mudah mana, tidak memakai gelas plastik atau mengolahnya kembali?'], ['Tujuan yang bagus adalah yang besar.', 'Bandingkan "sekolah bebas sampah" dengan "plastik turun 5 kg dalam sebulan".'], ['Kompos selalu bau.', 'Bau muncul kalau terlalu basah dan kurang udara. Tambahkan daun kering dan aduk.']],
    tanya: [['Harga plastik di bank sampah berapa?', 'Berbeda tiap tempat dan waktu. Pakai angka di LKPD, atau tanyakan ke bank sampah terdekat.'], ['Apa saja yang tidak boleh dikompos?', 'Daging, minyak, dan plastik untuk kompos sederhana di sekolah.'], ['Kalau proyeknya gagal, nilainya jelek?', 'Tidak. Yang dinilai data, alasan, dan apa yang diperbaiki.']],
    atas: 'Bandingkan dua rencana dengan biaya yang sama, lalu pilih dengan alasan berupa angka.', bawah: 'Beri kerangka tujuan: … turun dari … menjadi … dalam waktu ….'
  }
];
export default { id: 'ipa7-6', bekal, paket };
