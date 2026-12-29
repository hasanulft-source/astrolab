// Informatika VII, Bab 4: bekal mengajar tiap pertemuan dan paket tugas T1–T4. Hanya diunduh aplikasi guru.
// Paketnya ditulis di uji/tulis-paket-inf4.py. Kunci kasus dan kode gembok tetap di Panduan Kepala Biro, tidak di sini.
import paket from './inf7-4.tugas.json';

const bekal = [
  {
    perangkat: 'Kasus 07, 3 JP', siapkan: 'Berkas kasus tiap tim, kertas tempel dua warna',
    inti: 'Yang sudah tersebar tidak bisa ditarik kembali. Unggahan diperiksa sebelum dikirim, bukan sesudahnya.',
    alur: [['Pemantik', '10 menit', 'Satu siswa membisikkan kalimat ke tiga teman, dan seterusnya. Lalu minta ditarik kembali.'], ['Konsep', '20 menit', 'Alat sebar unggahan di proyektor, lalu bedakan jejak aktif dan pasif.'], ['Kasus 07', '65 menit', 'Tim memeriksa linimasa rekaan. Tegaskan: hanya akun rekaan, tidak membuka akun teman.'], ['Tulis ulang', '15 menit', 'Tiap siswa mengubah satu komentar kasar menjadi santun di kertas tempel.'], ['Penutup', '10 menit', 'Empat pertanyaan sebelum unggah disalin ke buku. Terbitkan T1.']],
    miskonsepsi: [['Akun yang dikunci pasti aman.', 'Pengikutnya tetap bisa menangkap layar.'], ['Bercanda tidak perlu dipikirkan.', 'Tanya: siapa yang menentukan lucu, penulis atau yang menerimanya?'], ['Jejak digital selalu buruk.', 'Tunjukkan karya dan prestasi yang justru menolong.']],
    tanya: [['Boleh membuat akun tanpa nama asli?', 'Boleh untuk menjaga data diri, asal tidak dipakai menyakiti atau menipu orang.'], ['Umur berapa boleh punya media sosial?', 'Tiap layanan punya batas umur sendiri, dan pemerintah juga mengaturnya. Cek aturan yang berlaku bersama orang tua.'], ['Kalau fotonya diunggah orang lain?', 'Minta dengan sopan untuk dihapus. Kalau ditolak, laporkan ke layanannya dan beri tahu orang dewasa.']],
    atas: 'Buat panduan satu halaman untuk adik kelas tentang apa yang aman dan tidak aman diunggah.', bawah: 'Sediakan kartu unggahan yang dipindahkan ke tiga kotak sebelum menghitung persennya.'
  },
  {
    perangkat: 'Kasus 08, 3 JP', siapkan: 'Berkas kasus, penggaris, catatan waktu layar siswa bagi yang bersedia',
    inti: 'Keputusan soal layar diambil dari data. Target yang baik memakai angka dan bisa dicek.',
    alur: [['Pemantik', '10 menit', 'Siswa menebak waktu layarnya kemarin, lalu mencocokkan dengan catatan HP. Datanya tidak perlu dibacakan.'], ['Konsep', '15 menit', 'Rata-rata, menit ke jam, dan pengurangan persen.'], ['Kasus 08', '65 menit', 'Hitung total dan rata-rata, gambar diagram batang, lalu susun rencananya.'], ['Coba batas', '20 menit', 'Alat waktu layar di Astrolab. Batas mana yang paling berpengaruh?'], ['Penutup', '10 menit', 'Tulis satu aturan pribadi yang terukur. Terbitkan T2.']],
    miskonsepsi: [['Detoks berarti tidak memakai HP sama sekali.', 'Tekankan kata terukur. Belajar dan menghubungi keluarga tetap boleh.'], ['2,5 jam sama dengan 2 jam 5 menit.', 'Setengah jam itu 30 menit, jadi 2 jam 30 menit.'], ['Turun 20% berarti dikurangi 20 menit.', 'Hitung dulu 20% dari rata-ratanya.']],
    tanya: [['Bapak berapa jam?', 'Kalau bersedia, tunjukkan data Bapak. Siswa lebih percaya pada contoh.'], ['Kalau dipakai untuk tugas, dihitung juga?', 'Dicatat, tetapi dipisahkan menurut gunanya.'], ['Kalau tidak punya HP?', 'Pakai data dari kasus. Jangan meminta siswa menjelaskan mengapa tidak punya.']],
    atas: 'Bandingkan dua rencana detoks: mana yang menghemat waktu lebih banyak dalam sebulan?', bawah: 'Pakai rata-rata yang bulat, misalnya 100 atau 200 menit, supaya persennya mudah.'
  },
  {
    perangkat: 'Kasus 09, 3 JP', siapkan: 'Berkas kasus, gembok koper 3 angka kalau ada, kalkulator',
    inti: 'Tiap tambahan karakter mengalikan banyak kombinasinya. Kunci kedua menahan pencuri walaupun sandinya bocor.',
    alur: [['Pemantik', '10 menit', 'Tebak gembok 1 angka bersama, lalu 2 angka. Berapa kali paling banyak menebak?'], ['Konsep', '20 menit', 'Tabel pilihan 10 × 10, lalu alat kekuatan sandi di proyektor.'], ['Kasus 09', '60 menit', 'Pilah data, hitung kombinasi, dan hitung waktu menebaknya.'], ['Kunci kedua', '20 menit', 'Alat dua faktor. Tanya: kapan pencuri tetap bisa masuk?'], ['Penutup', '10 menit', 'Ingatkan siswa agar tidak menulis sandi aslinya di lembar kerja.']],
    miskonsepsi: [['Kombinasi dijumlahkan, 10 + 10 + 10.', 'Daftarkan kombinasi 2 angka mulai dari 00 sampai 99 dan hitung.'], ['Mengganti huruf a dengan @ sudah cukup kuat.', 'Program penebak sudah mengenal penggantian seperti itu. Panjang lebih berpengaruh.'], ['OTP boleh diberikan kalau yang meminta petugas.', 'Petugas sungguhan tidak pernah meminta OTP.']],
    tanya: [['Sidik jari lebih aman?', 'Praktis dan sulit ditiru, tetapi tetap perlu sandi cadangan yang kuat.'], ['Kenapa ada batas salah tiga kali?', 'Supaya penebak tidak bisa mencoba terus-menerus.'], ['Bolehkah menyimpan sandi di peramban?', 'Di perangkat sendiri yang terkunci boleh. Di komputer lab jangan.']],
    atas: 'Hitung panjang sandi huruf kecil yang diperlukan supaya lebih kuat daripada sandi 6 karakter campuran.', bawah: 'Mulai dari sandi 2 karakter dengan 3 pilihan, dan tuliskan semua kombinasinya.'
  },
  {
    perangkat: 'Kasus 10, 3 JP', siapkan: 'Berkas kasus, contoh pesan jebakan yang tautannya sudah dihapus',
    inti: 'Penipu mengandalkan rasa panik. Perundungan dihentikan dengan bukti dan bantuan orang dewasa.',
    alur: [['Pemantik', '10 menit', 'Bacakan pesan paket tertahan. Siapa yang keluarganya pernah menerima?'], ['Tanda bahaya', '25 menit', 'Alat kotak masuk di Astrolab, satu pesan bersama, sisanya berpasangan.'], ['Kasus 10', '55 menit', 'Hitung skor tiap pesan, lalu susun langkah menolong tokohnya.'], ['Perundungan', '20 menit', 'Bahas peran yang melihat. Sampaikan bahwa siswa boleh menemui guru BK atau Bapak secara pribadi.'], ['Penutup', '10 menit', 'Terbitkan T3, lalu T4 sebagai persiapan Ujian Pangkat II.']],
    miskonsepsi: [['Pesan dari nomor tersimpan pasti asli.', 'Akun bisa dibajak. Pastikan lewat telepon.'], ['Korban perundungan terlalu perasa.', 'Yang salah perbuatannya. Ulang bahwa korban tidak bersalah.'], ['Melapor sama dengan mengadu.', 'Mengadu ingin orang lain dihukum. Melapor ingin seseorang selamat.']],
    tanya: [['Kalau sudah terlanjur transfer?', 'Segera hubungi bank lewat nomor resmi, simpan buktinya, dan lapor bersama orang tua.'], ['Bagaimana kalau pelakunya teman sekelas?', 'Tetap lapor. Guru akan menanganinya tanpa mempermalukan siapa pun.'], ['Antivirus perlu tidak?', 'Memperbarui sistem dan memakai toko resmi sudah sangat menolong.']],
    atas: 'Susun daftar periksa pesan untuk orang tua, lalu uji pada tiga pesan rekaan.', bawah: 'Tempel enam tanda bahaya di meja, siswa menunjuknya sambil membaca pesan.'
  }
];
export default { id: 'inf7-4', bekal, paket };
