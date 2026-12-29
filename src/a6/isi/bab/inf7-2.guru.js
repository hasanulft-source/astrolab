// Informatika VII, Bab 2: bekal mengajar tiap pertemuan dan paket tugas T1–T4. Hanya diunduh aplikasi guru.
// Paketnya ditulis di uji/tulis-paket-inf2.py.
import paket from './inf7-2.tugas.json';

const bekal = [
  {
    perangkat: 'LKPD 2.1, 3 JP', siapkan: 'Komputer lab atau HP dengan Google Sheets, data absen kelas',
    inti: 'Data yang rapi: satu sel satu data, judul di baris pertama, satuan di judul.',
    alur: [['Pemantik', '10 menit', 'Tunjukkan catatan panen yang berserakan. Minta satu angka dari sana.'], ['Alamat sel', '20 menit', 'Permainan cari sel di Astrolab, lalu di lantai berubin kelas.'], ['LKPD 2.1', '60 menit', 'Mengenal antarmuka dan memasukkan data profil.'], ['Rentang', '20 menit', 'Hitung banyak sel tanpa menunjuk satu per satu.'], ['Penutup', '10 menit', 'Simpan berkas dengan nama yang jelas.']],
    miskonsepsi: [['Semua yang berisi angka adalah data angka.', 'Tanya arti rata-rata nomor absen.'], ['B2:B10 berisi 8 sel.', 'Hitung dengan jari: baris 2 ikut dihitung.'], ['"12 kg" boleh ditulis di sel.', 'Coba jumlahkan, hasilnya tidak ikut terhitung.']],
    tanya: [['Bedanya .xlsx dan .csv?', '.xlsx menyimpan rumus dan warna. .csv hanya isinya.'], ['Kolom sesudah Z apa?', 'AA, AB, AC, dan seterusnya.']],
    atas: 'Tentukan alamat sel ke-100 kalau data diisi mendatar sampai kolom H.', bawah: 'Pakai tabel 3 × 3 di kertas berpetak lebih dulu.'
  },
  {
    perangkat: 'Anchor 2.2, 3 JP', siapkan: 'Data belanja atau panen, komputer lab',
    inti: 'Rumus membaca isi sel, jadi hasilnya ikut berubah saat datanya berubah.',
    alur: [['Pemantik', '10 menit', 'Ubah satu data di tabel berumus. Siswa menebak apa yang berubah.'], ['Rumus dasar', '25 menit', 'Tambah, kurang, kali, bagi dengan alamat sel.'], ['SUM dan AVERAGE', '30 menit', 'Hitung manual dulu, lalu cocokkan dengan fungsinya.'], ['Lembar mini', '35 menit', 'Kerjakan di Astrolab atau di Excel.'], ['Penutup', '20 menit', 'Cari kesalahan pada tiga rumus. Terbitkan T1.']],
    miskonsepsi: [['Mengetik angkanya langsung di rumus sama saja.', 'Ubah datanya, lalu lihat rumus mana yang ikut berubah.'], ['Kali ditulis dengan huruf x.', 'Tunjukkan pesan salahnya.'], ['Baris Jumlah ikut dijumlahkan.', 'Bacakan rentangnya bersama-sama sebelum Enter.']],
    tanya: [['Kenapa muncul #######?', 'Kolomnya terlalu sempit. Lebarkan saja.'], ['Koma atau titik koma?', 'Bergantung pengaturan komputernya. Astrolab menerima keduanya.']],
    atas: 'Cari satu nilai yang hilang kalau rata-ratanya diketahui.', bawah: 'Batasi tiga data dan pakai bilangan bulat kecil.'
  },
  {
    perangkat: 'Anchor 2.3, 3 JP', siapkan: 'Data kehadiran kelas tanpa nama lengkap',
    inti: 'Satu rumus yang benar bisa disalin ke semua baris karena alamatnya ikut bergeser.',
    alur: [['Pemantik', '10 menit', 'Berapa lama menulis 30 rumus? Tarik sekali di proyektor.'], ['Auto Fill', '25 menit', 'Tebak rumus di baris tertentu sebelum dilihat.'], ['Persen', '30 menit', 'Hitung manual dua siswa, sisanya dengan rumus.'], ['Format', '35 menit', 'Ubah tampilan ke Rupiah dan Percentage, isinya tetap.'], ['Penutup', '20 menit', 'Betulkan sel yang bertuliskan #DIV/0!.']],
    miskonsepsi: [['Format mengubah nilai.', 'Kalikan selnya dengan 2 sebelum dan sesudah diformat.'], ['Persen dihitung keseluruhan dibagi bagian.', 'Cek masuk akal: hadir tidak mungkin 125%.'], ['Rumus yang disalin selalu sama persis.', 'Klik sel hasil salinannya dan baca alamatnya.']],
    tanya: [['Bagaimana kalau alamatnya tidak boleh bergeser?', 'Pakai tanda dolar, misalnya $C$1. Ini untuk pengayaan.'], ['Harus dikali 100?', 'Kalau memakai format Percentage, tidak perlu.']],
    atas: 'Pakai $C$1 untuk membagi semua baris dengan satu pembagi yang sama.', bawah: 'Tulis rumus baris 2, 3, dan 4 dengan tangan, lalu cari yang berubah.'
  },
  {
    perangkat: 'Anchor 2.4, 3 JP', siapkan: 'Stopwatch, data lari atau lompat siswa',
    inti: 'Fungsi dipilih dari pertanyaannya, bukan dari hafalan.',
    alur: [['Pemantik', '10 menit', 'Cari nilai tertinggi dari 40 angka dengan mata, adu cepat dengan MAX.'], ['Empat fungsi', '20 menit', 'Tebak hasilnya pada data yang berisi teks dan sel kosong.'], ['Ambil data', '30 menit', 'Ukur waktu berdiri satu kaki atau lompat di tempat.'], ['Rangkum', '40 menit', 'Isi ringkasan data kelas dengan keempat fungsi.'], ['Penutup', '20 menit', 'Cocokkan pertanyaan dengan fungsinya.']],
    miskonsepsi: [['COUNT menjumlahkan.', 'Bandingkan COUNT dan SUM untuk 10, 20, 30.'], ['Sel kosong sama dengan 0.', 'Isi 0 di sel kosong, lihat rata-ratanya turun.'], ['Terbaik selalu MAX.', 'Untuk waktu lari, yang terbaik adalah MIN.']],
    tanya: [['Kalau nilai tertingginya ada dua?', 'MAX tetap satu angka. Orangnya dicari dengan mengurutkan.'], ['Bisa untuk tanggal?', 'Bisa, karena tanggal disimpan sebagai angka.']],
    atas: 'Bandingkan jangkauan dua kelas. Kelas mana yang nilainya lebih merata?', bawah: 'Beri tanda pada sel yang dihitung sebelum menulis rumusnya.'
  },
  {
    perangkat: 'Anchor 2.5, LKPD 2.5, 3 JP', siapkan: 'Kartu syarat dan kartu nilai',
    inti: 'IF mengambil keputusan yang sama untuk setiap baris. Batasnya harus diuji.',
    alur: [['Pemantik', '10 menit', 'Siswa berdiri kalau syarat yang dibacakan benar bagi mereka.'], ['Bentuk IF', '20 menit', 'Hubungkan dengan diagram alir di Bab I.'], ['Lembar mini', '20 menit', 'Tulis satu rumus dan salin. Bahas siswa yang nilainya tepat 70.'], ['LKPD 2.5', '55 menit', 'Ketuntasan dengan batas di LKPD, lalu ganti batasnya.'], ['Penutup', '15 menit', 'Betulkan tiga rumus yang salah. Terbitkan T2.']],
    miskonsepsi: [['=> sama dengan >=.', 'Aplikasi hanya mengenal >=.'], ['Semua yang ditulis di IF diapit kutip.', 'Hanya teks hasilnya.'], ['Lebih dari dan paling sedikit itu sama.', 'Uji dengan nilai tepat di batas.']],
    tanya: [['Batas di LKPD 75, di Astrolab 70?', 'Batasnya tinggal diganti di rumus. Yang dipelajari cara menulisnya.'], ['Bisa lebih dari dua hasil?', 'Bisa dengan IF di dalam IF. Ini untuk pengayaan.']],
    atas: 'Buat tiga keterangan dengan IF bersarang.', bawah: 'Isi rumus rumpang: =IF(__>=70,"__","__").'
  },
  {
    perangkat: 'Anchor 2.6, 3 JP', siapkan: 'Catatan pengeluaran rekaan, data botol bekas kelas',
    inti: 'COUNTIF menjawab berapa banyak, SUMIF menjawab berapa jumlah isinya.',
    alur: [['Pemantik', '10 menit', 'Hitung cepat: berapa siswa yang lahir bulan ini?'], ['COUNTIF', '25 menit', 'Syarat teks, lalu syarat perbandingan.'], ['SUMIF', '30 menit', 'Baca: periksa kolom ini, cari yang begini, jumlahkan kolom itu.'], ['Latihan', '40 menit', 'Tiga pertanyaan dari data botol.'], ['Penutup', '15 menit', 'Siswa membuat satu pertanyaan untuk COUNTIF dan satu untuk SUMIF.']],
    miskonsepsi: [['COUNTIF menjumlahkan nilainya.', 'Bandingkan hasil keduanya pada data yang sama.'], ['>=70 tidak perlu kutip karena berupa angka.', 'Tunjukkan pesan salahnya.'], ['Rentang syarat dan rentang jumlah boleh beda panjang.', 'Samakan baris awal dan akhirnya.']],
    tanya: [['Bisa dua syarat sekaligus?', 'Bisa, dengan COUNTIFS. Ini untuk pengayaan.'], ['Huruf besar kecil berpengaruh?', 'Tidak, tetapi spasi berpengaruh.']],
    atas: 'Hitung rata-rata satu kelompok dengan SUMIF dibagi COUNTIF.', bawah: 'Warnai dulu baris yang memenuhi syarat, baru tulis rumusnya.'
  },
  {
    perangkat: 'Anchor 2.8, 3 JP', siapkan: 'Contoh grafik dari koran atau internet, data ekskul',
    inti: 'Jenis grafik ditentukan oleh tujuannya, dan sumbunya harus jujur.',
    alur: [['Pemantik', '10 menit', 'Tunjukkan data yang sama dalam empat grafik. Mana yang paling mudah dibaca?'], ['Urutkan dan saring', '25 menit', 'Alat di Astrolab, lalu data kelas di Excel.'], ['Pilih grafik', '20 menit', 'Bahas mengapa pilihan yang lain kurang pas.'], ['Membuat grafik', '50 menit', 'Tiap kelompok membuat satu grafik dengan judul dan satuan.'], ['Penutup', '15 menit', 'Cari grafik yang menipu karena sumbunya tidak dari 0.']],
    miskonsepsi: [['Grafik lingkaran cocok untuk semua data.', 'Tanya: keseluruhannya apa?'], ['Yang tersaring sudah hilang.', 'Matikan saringannya di depan siswa.'], ['Grafik garis untuk membandingkan ekskul.', 'Apa arti garis di antara voli dan tari?']],
    tanya: [['Sumbu grafik garis harus mulai dari 0?', 'Tidak selalu, asal angkanya ditulis jelas. Untuk kolom sebaiknya selalu 0.'], ['3D lebih bagus?', 'Lebih sulit dibaca karena bentuknya miring.']],
    atas: 'Buat dua grafik dari data yang sama dengan pesan berbeda, lalu jelaskan mana yang jujur.', bawah: 'Beri tabel pemandu tujuan dan grafik di meja.'
  },
  {
    perangkat: 'LKPD 2.9, 3 JP', siapkan: 'Data survei kelas tanpa nama lengkap',
    inti: 'Kesimpulan hanya sekuat datanya. Bersihkan dulu, lalu hitung.',
    alur: [['Pemantik', '10 menit', 'Rata-rata 168. Apa yang salah?'], ['Bersihkan', '20 menit', 'Alat di Astrolab, lalu cek data kelas sendiri.'], ['LKPD 2.9', '60 menit', 'Tiga rumus dan dua grafik dari survei.'], ['Kesimpulan', '20 menit', 'Tiap kelompok menulis satu kesimpulan, kelompok lain memeriksa datanya.'], ['Penutup', '10 menit', 'Terbitkan T3, lalu T4 untuk persiapan ulangan.']],
    miskonsepsi: [['Data aneh langsung dihapus.', 'Cek dulu ke sumbernya.'], ['Dua hal yang naik bersama pasti berhubungan sebab akibat.', 'Pakai contoh es krim dan berenang.'], ['Survei satu kelas berlaku untuk semua orang.', 'Tanya: siapa yang tidak ditanya?']],
    tanya: [['Berapa banyak orang yang harus disurvei?', 'Makin banyak dan beragam makin baik. Sebutkan jumlahnya di kesimpulan.'], ['Boleh memakai data teman?', 'Boleh kalau mereka setuju dan namanya disamarkan.']],
    atas: 'Bandingkan dua kelompok dengan rata-rata dan jangkauannya.', bawah: 'Beri pertanyaannya, siswa hanya memilih rumusnya.'
  }
];
export default { id: 'inf7-2', bekal, paket };
