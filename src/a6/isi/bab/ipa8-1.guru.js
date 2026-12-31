// IPA VIII, Bab 1: bekal mengajar tiap pertemuan dan paket tugas T1–T3. Hanya diunduh aplikasi guru.
// Paketnya ditulis di uji/tulis-paket8.py, karena folder perangkat ajar Bab I tidak punya berkas Excel tugas.
import paket from './ipa8-1.tugas.json';

const bekal = [
  {
    perangkat: 'Anchor Sheet 1.1 dan LKPD 1.1', video: '', siapkan: 'Nasi putih atau roti tawar, larutan yodium, air liur di gelas kecil (guru), tali rafia 6 m, meteran',
    inti: 'Makanan dikecilkan secara mekanis dan diubah zatnya secara kimiawi, lalu diserap di usus halus.',
    alur: [['Fenomena', '10 menit', 'Kunyah nasi tanpa ditelan selama 1 menit. Rasanya berubah menjadi apa?'], ['Urutkan organ', '20 menit', 'Tebakan dulu, lalu cocokkan dengan gambar.'], ['Ukur', '25 menit', 'Bentangkan tali sepanjang usus halus di lorong kelas. Hitung persentasenya.'], ['Enzim', '30 menit', 'Yodium pada nasi dengan dan tanpa air liur.'], ['Penutup', '15 menit', 'Ringkas mekanis dan kimiawi dalam satu tabel.']],
    miskonsepsi: [['Makanan melewati hati dan pankreas.', 'Telusuri jalurnya dengan jari di gambar. Keduanya hanya mengirim cairan.'], ['Lambung tempat utama penyerapan.', 'Bandingkan panjang usus halus dengan lambung.'], ['Asam lambung selalu buruk.', 'Asam membunuh kuman dan membuat pepsin bisa bekerja.']],
    tanya: [['Usus buntu ada gunanya?', 'Diduga membantu kekebalan dan menyimpan bakteri baik. Orang tetap bisa hidup sehat tanpanya.'], ['Kenapa muntah terasa asam?', 'Karena bercampur asam lambung.'], ['Permen karet yang tertelan bagaimana?', 'Tidak tercerna, tetapi biasanya keluar bersama feses dalam beberapa hari.']],
    atas: 'Rancang percobaan untuk mengetahui suhu terbaik bagi amilase.', bawah: 'Beri kartu organ bergambar untuk ditempel berurutan.'
  },
  {
    perangkat: 'Anchor Sheet 1.2 dan LKPD 1.2', video: '', siapkan: 'Bungkus makanan yang ada label gizinya, kalkulator, piring kertas',
    inti: 'Energi makanan dihitung dari karbohidrat, protein, dan lemaknya.',
    alur: [['Fenomena', '10 menit', 'Tunjukkan dua bungkus makanan. Tebak mana yang energinya lebih besar.'], ['Baca label', '20 menit', 'Catat karbohidrat, protein, dan lemak tiap sajian.'], ['Hitung', '30 menit', 'Energi tiap zat, lalu jumlahnya.'], ['Bandingkan', '15 menit', 'Berapa persen dari kebutuhan sehari?'], ['Penutup', '15 menit', 'Gangguan pencernaan dan pencegahannya. Terbitkan T1.']],
    miskonsepsi: [['Lemak selalu jahat.', 'Lemak melindungi organ dan melarutkan vitamin A, D, E, dan K.'], ['Vitamin menambah tenaga.', 'Vitamin tidak menghasilkan energi, hanya membantu prosesnya.'], ['Kalori itu zat di dalam makanan.', 'Kalori satuan energi, seperti sentimeter satuan panjang.']],
    tanya: [['kkal dan Kalori sama?', 'Kalori dengan huruf K besar di label sama dengan kkal.'], ['Kenapa hasil hitungan sedikit berbeda dari label?', 'Label dibulatkan, dan serat dihitung berbeda.'], ['Berapa kebutuhan tiap orang?', 'Berbeda menurut umur, badan, dan kegiatan. Gunakan angka di soal hanya untuk latihan berhitung.']],
    atas: 'Hitung massa lemak dari energi total, karbohidrat, dan protein yang diketahui.', bawah: 'Sediakan tabel tiga baris: massa, dikali berapa, hasilnya. Bahas makanan tanpa membandingkan tubuh siswa.'
  },
  {
    perangkat: 'Anchor Sheet 1.3', video: '', siapkan: 'Stopwatch, stetoskop kalau ada, kapur merah dan biru untuk denah jantung di lantai',
    inti: 'Jantung memompa darah dua kali dalam satu putaran: ke paru-paru, lalu ke seluruh tubuh.',
    alur: [['Fenomena', '10 menit', 'Raba denyut di leher atau pergelangan tangan.'], ['Isi darah', '20 menit', 'Plasma, sel darah merah, sel darah putih, keping darah.'], ['Jantung di lantai', '35 menit', 'Gambar empat ruang, siswa berjalan sebagai darah sambil membawa kartu O₂.'], ['Hitung', '25 menit', 'Curah jantung saat duduk dan sesudah bergerak. Bisa memakai Lab Jantung dan LKPD 1.3 versi Lab.'], ['Penutup', '10 menit', 'Sebutkan rute besar dan kecil tanpa melihat catatan.']],
    miskonsepsi: [['Darah miskin O₂ berwarna biru.', 'Warnanya merah tua. Biru hanya warna di gambar.'], ['Kanan jantung ada di kanan gambar.', 'Tempelkan gambar di dada menghadap ke depan.'], ['Jantung tepat di dada kiri.', 'Letaknya di tengah, ujungnya condong ke kiri.']],
    tanya: [['Darah kita berapa liter?', 'Orang dewasa kira-kira 4 sampai 6 L, tergantung massa tubuhnya.'], ['Bunyi "lub dub" dari mana?', 'Dari katup jantung yang menutup.'], ['Kenapa denyut bayi cepat?', 'Volume tiap denyutnya kecil, jadi jantungnya harus lebih sering memompa.']],
    atas: 'Hitung berapa kali seluruh darah beredar dalam 1 menit saat istirahat dan saat berlari.', bawah: 'Pakai panah merah dan biru yang ditempel, mulai dari serambi kanan.'
  },
  {
    perangkat: 'Anchor Sheet 1.4 dan LKPD 1.4', video: '', siapkan: 'Kertas berpetak, kartu golongan darah A, B, AB, O, dan kartu antigen',
    inti: 'Pembuluh darah berbeda menurut tugasnya, dan donor ditentukan oleh antigen.',
    alur: [['Bandingkan pembuluh', '20 menit', 'Arteri, vena, kapiler: dinding, arah, kelajuan.'], ['Permainan kartu', '25 menit', 'Donor dan penerima mencocokkan kartu antigennya.'], ['Data kelas', '25 menit', 'Hitung persentase golongan darah dari data LKPD.'], ['Grafik', '20 menit', 'Gambar diagram batangnya.'], ['Penutup', '10 menit', 'Terbitkan T2.']],
    miskonsepsi: [['Semua arteri berisi darah kaya O₂.', 'Arteri paru-paru membawa darah miskin O₂. Arteri ditentukan arahnya, bukan isinya.'], ['O bisa menerima dari semua.', 'O bisa memberi ke semua, tetapi hanya menerima dari O.'], ['Golongan darah menentukan sifat.', 'Tidak ada bukti ilmiah yang mendukungnya.']],
    tanya: [['Rhesus itu apa?', 'Antigen lain di sel darah merah. Rh positif berarti memilikinya.'], ['Golongan anak pasti sama dengan orang tua?', 'Tidak selalu. Dibahas di pewarisan sifat kelas IX.'], ['Umur berapa boleh donor?', 'Di Indonesia mulai 17 tahun, dengan syarat kesehatan dari PMI.']],
    atas: 'Buat tabel donor dan penerima lengkap untuk empat golongan dari aturan antigen saja.', bawah: 'Tempel bentuk segitiga dan persegi pada lingkaran merah sebagai antigen.'
  },
  {
    perangkat: 'Anchor Sheet 1.5 dan LKPD 1.5', video: '', siapkan: 'Tensimeter digital kalau ada, stopwatch, tabel kategori tekanan darah',
    inti: 'Denyut dan tekanan darah dapat diukur, dibandingkan, dan dijaga dengan kebiasaan baik.',
    alur: [['Ukur nadi', '20 menit', 'Hitung 15 s sebelum dan sesudah lari di tempat 1 menit.'], ['Olah data', '25 menit', 'Hitung denyut per menit dan persen kenaikannya.'], ['Baca tensi', '20 menit', 'Tentukan kategori dari lima hasil di LKPD.'], ['Gangguan', '20 menit', 'Tiap kelompok menjelaskan satu gangguan dan pencegahannya.'], ['Penutup', '15 menit', 'Terbitkan T3 dan cek akhir bab.']],
    miskonsepsi: [['Tensi 120/80 artinya 1,5.', 'Itu dua angka yang ditulis berdampingan, bukan pembagian.'], ['Darah tinggi sama dengan darah banyak.', 'Yang tinggi tekanannya, bukan volumenya.'], ['Anemia sama dengan darah rendah.', 'Anemia kekurangan hemoglobin, darah rendah tekanannya kecil.']],
    tanya: [['Kenapa pusing saat bangun tiba-tiba?', 'Darah sesaat tertarik ke kaki sebelum tubuh menyesuaikan tekanannya.'], ['Kopi menaikkan tensi?', 'Bisa naik sementara pada sebagian orang.'], ['Tabel ini berlaku untuk anak?', 'Kategorinya untuk orang dewasa. Untuk anak dinilai menurut umur dan tinggi badan.']],
    atas: 'Rancang percobaan yang adil untuk menguji pengaruh musik terhadap denyut nadi.', bawah: 'Pasangkan siswa: satu menghitung denyut, satu memegang stopwatch. Siswa yang sakit atau punya gangguan jantung menjadi pencatat.'
  },
  {
    perangkat: 'LKPD 1.0 Dari Sel ke Sistem Organ', video: '', siapkan: 'Mikroskop, kaca objek dan penutup, bawang merah, yodium atau pewarna makanan, pinset. Atau Lab Mikroskop dari kelas VII',
    inti: 'Tubuh tersusun bertingkat dari sel sampai sistem organ. Ajarkan sebelum pertemuan 1, walau letaknya di urutan terakhir.',
    alur: [['Fenomena', '10 menit', 'Tampilkan foto kulit bawang. Seperti apa susunannya?'], ['Tingkat tubuh', '20 menit', 'Lengkapi tabel sel sampai sistem organ.'], ['Mikroskop', '30 menit', 'Amati sel bawang dan gambar tiga sel.'], ['Hitung', '20 menit', 'Perbesaran dan ukuran sebenarnya.']],
    miskonsepsi: [['Sel hanya ada di darah.', 'Semua bagian tubuh yang hidup tersusun dari sel.'], ['Orang besar selnya besar.', 'Ukuran selnya hampir sama. Yang lebih banyak jumlahnya.'], ['Perbesaran dijumlahkan.', 'Okuler dan objektif dikalikan.']],
    tanya: [['Sel paling besar apa?', 'Kuning telur burung unta termasuk yang paling besar.'], ['Virus itu sel?', 'Bukan. Virus tidak tersusun dari sel.'], ['Kuku dan rambut selnya hidup?', 'Bagian yang tampak sudah mati, jadi tidak sakit saat dipotong.']],
    atas: 'Perkirakan banyak sel di 1 cm² kulit bawang dari ukuran yang dihitung.', bawah: 'Susun bata mainan: satu bata = sel, satu dinding = jaringan, satu kamar = organ, satu rumah = sistem organ.'
  }
];

export default { id: 'ipa8-1', bekal, paket };
