// IPA VIII, Bab 4: bekal mengajar tiap pertemuan dan paket tugas T1–T3. Hanya diunduh aplikasi guru.
// Paketnya dibuat dari berkas Excel di folder perangkat ajar dengan uji/buat-paket.py.
import paket from './ipa8-4.tugas.json';

const bekal = [
  {
    perangkat: 'LKPD 4.1, 3 JP', video: 'Episode 1, Box Terjebak di Pasir', siapkan: 'Bata atau buku tebal, timbangan, penggaris, baki berisi pasir kalau ada',
    inti: 'Tekanan adalah gaya tiap satuan luas. Gaya yang sama bisa menghasilkan tekanan yang sangat berbeda, tergantung luas bidang tekannya.',
    alur: [['Pemantik', '10 menit', 'Episode 1. Berat Box dan Bot hampir sama, apa yang berbeda?'], ['Ukur', '40 menit', 'LKPD 4.1 bagian B: timbang bata, ukur ketiga sisinya, hitung tiga tekanan.'], ['Hitung', '45 menit', 'Bagian C dan D. Tulis satuannya di setiap baris.'], ['Penutup', '25 menit', 'Cocokkan jawaban, lalu tebakan tentang telinga saat menyelam.']],
    miskonsepsi: [['Benda yang lebih berat selalu memberi tekanan lebih besar.', 'Bandingkan gajah dengan orang bersepatu hak runcing, lalu hitung keduanya.'], ['cm² ke m² dibagi 100.', 'Gambar persegi 1 m × 1 m di papan. Tanya ada berapa kotak 1 cm × 1 cm di dalamnya.'], ['Tekanan dan gaya itu sama.', 'Tekan meja dengan telapak tangan, lalu dengan ujung jari. Gayanya sama, rasanya berbeda.']],
    tanya: [['Kenapa satuannya pascal?', 'Diambil dari nama Blaise Pascal, ilmuwan Prancis yang meneliti tekanan zat cair. 1 Pa sama dengan 1 N/m².'], ['Kenapa orang bisa berbaring di atas ranjang paku?', 'Pakunya sangat banyak, jadi berat badan terbagi ke luas total yang cukup besar. Jangan dicoba di rumah.'], ['Saat berjalan, tekanannya sama?', 'Tidak. Saat satu kaki terangkat, luasnya tinggal separuh dan tekanannya naik.']],
    atas: 'Jiplak telapak kaki di kertas berpetak, hitung luasnya, lalu hitung tekanan sendiri saat berdiri dengan dua kaki dan satu kaki.', bawah: 'Mulai dari luas yang sudah dalam m² dan gaya yang bulat. Konversi cm² menyusul setelah rumusnya lancar.'
  },
  {
    perangkat: 'LKPD 4.2, 2 JP', video: 'Episode 2, Box Menyelam', siapkan: 'Botol 1,5 L berlubang tiga, lakban, bangku setinggi sekitar 20 cm, penggaris, wadah penampung',
    inti: 'Tekanan zat cair ditentukan massa jenis, gravitasi, dan kedalaman. Lebar dan bentuk wadah tidak berpengaruh.',
    alur: [['Pemantik', '8 menit', 'Episode 2. Apa yang memencet telinga Box?'], ['Ukur', '27 menit', 'Bagian A. Letakkan botol di atas bangku, bukan langsung di meja.'], ['Hitung dan gambar', '35 menit', 'Bagian B dan C: rumus, tabel, lalu grafik Ph terhadap h.'], ['Penutup', '10 menit', 'Tebakan dongkrak. Terbitkan T1.']],
    miskonsepsi: [['Lubang paling bawah pasti jatuhnya paling jauh.', 'Hanya kalau botolnya ditinggikan. Kalau botol berdiri di meja, air dari lubang tengah jatuh paling jauh, karena air dari lubang bawah terlalu cepat menyentuh meja. Yang dibandingkan derasnya pancaran di mulut lubang.'], ['Kolam yang lebih luas tekanannya lebih besar.', 'Buka alat tiga wadah. Tinggi airnya sama, jarumnya sama.'], ['h diukur dari dasar.', 'Tanya: di permukaan air, tekanannya berapa? Nol, jadi h dihitung dari sana.']],
    tanya: [['Kenapa telinga yang sakit, bukan tangan?', 'Gendang telinga tipis dan di baliknya ada udara. Tekanan air dari luar mendorongnya ke dalam.'], ['Tekanan udara di atas air dihitung?', 'Untuk tekanan hidrostatik tidak. Tekanan totalnya dibahas di pertemuan 5.'], ['Kenapa air laut 1.025, bukan 1.000?', 'Ada garam yang larut di dalamnya, jadi massanya lebih besar untuk volume yang sama.']],
    atas: 'Hitung sampai kedalaman berapa kapal selam mainan yang kuat menahan 150.000 Pa bisa turun di air tawar dan di air laut.', bawah: 'Untuk air tawar cukup ingat satu patokan: tiap 1 m bertambah 10.000 Pa.'
  },
  {
    perangkat: 'LKPD 4.3, 3 JP', video: 'Episode 3, Box Jadi Montir', siapkan: 'Dua suntikan berbeda ukuran tanpa jarum, selang kecil, selang bening 1 m, air, sedikit minyak goreng',
    inti: 'Tekanan diteruskan sama besar, jadi gaya berlipat sebanyak perbandingan luasnya. Pada bejana berhubungan, permukaan zat cair sejenis selalu sama tinggi.',
    alur: [['Pemantik', '10 menit', 'Episode 3. Di mana letak keuntungannya?'], ['Dongkrak mini', '35 menit', 'Bagian A. Dua siswa saling menahan pengisap kecil dan besar, lalu bertukar.'], ['Hitung', '40 menit', 'Bagian B: cari dulu berapa kali lebih luas, baru gayanya.'], ['Selang U', '25 menit', 'Bagian C: air saja, ujung diangkat, lalu ditambah minyak.'], ['Penutup', '10 menit', 'Tebakan kapal besi dan paku.']],
    miskonsepsi: [['Dongkrak menciptakan gaya dari ketiadaan.', 'Ukur jarak gerak kedua suntikan. Yang kecil bergerak jauh, yang besar hanya sedikit.'], ['Tekanan di pengisap besar lebih besar.', 'Tekanannya sama. Yang lebih besar gayanya, karena luasnya lebih besar.'], ['Air selalu lebih tinggi di tabung yang sempit.', 'Isi selang lalu angkat satu ujungnya. Ukur kedua permukaannya dari meja.']],
    tanya: [['Kenapa rem mobil pakai minyak khusus?', 'Minyak rem tidak mudah mendidih. Kalau mendidih muncul gelembung gas, dan gas mudah dimampatkan.'], ['Boleh memakai jari-jari untuk perbandingan luas?', 'Boleh, asal dikuadratkan. Jari-jari 2 kali berarti luasnya 4 kali.'], ['Bagaimana dongkrak turun lagi?', 'Ada keran kecil yang mengalirkan olinya kembali ke wadah.']],
    atas: 'Ukur jarak gerak kedua suntikan, lalu bandingkan F × jarak di kedua sisi. Hubungkan dengan usaha dari Bab 3.', bawah: 'Pakai kalimat yang sama terus: luasnya berapa kali? Berarti gayanya juga sekian kali.'
  },
  {
    perangkat: 'LKPD 4.4, 2 JP', video: 'Episode 4, Batu, Gabus, dan Telur', siapkan: 'Neraca pegas, gelas ukur, batu bertali, telur, garam, sendok, plastisin',
    inti: 'Gaya apung sama dengan berat zat cair yang didesak. Terapung atau tenggelam ditentukan perbandingan massa jenis.',
    alur: [['Pemantik', '8 menit', 'Episode 4. Batunya diet kilat?'], ['Ukur', '30 menit', 'Bagian A dengan alat asli atau Lab Archimedes. Bandingkan kolom FA dengan kolom ρ × g × V.'], ['Prediksi', '20 menit', 'Bagian C: hitung massa jenis dulu, tebak, baru dicoba.'], ['Penutup', '22 menit', 'Latihan bagian D, tebakan keripik, lalu terbitkan T2.']],
    miskonsepsi: [['Benda berat pasti tenggelam.', 'Batang kayu 50 kg terapung, kelereng 5 g tenggelam. Yang dibandingkan massa jenisnya.'], ['Massa benda berkurang di dalam air.', 'Angkat batunya keluar dan timbang lagi. Angkanya kembali seperti semula.'], ['Makin dalam, gaya apung makin besar.', 'Turunkan batu yang sudah tercelup penuh. Jarum neracanya tidak berubah.']],
    tanya: [['Neraca kami tidak persis cocok, salah?', 'Tidak. Volume di gelas ukur dan jarum neraca dibaca dengan mata. Selisih 0,1 sampai 0,2 N masih wajar.'], ['Kenapa di Laut Mati orang mudah terapung?', 'Garamnya sangat banyak, sehingga massa jenis airnya jauh lebih besar daripada tubuh manusia.'], ['Bagaimana kapal selam naik dan turun?', 'Tangki pemberatnya diisi air supaya turun, lalu diisi udara lagi supaya naik.']],
    atas: 'Lomba perahu plastisin: massa sama, siapa yang memuat koin paling banyak? Hitung massa jenis rata-ratanya.', bawah: 'Kuasai FA = w udara − w air dulu. Rumus ρ × g × V menyusul dengan volume dalam liter.'
  },
  {
    perangkat: 'LKPD 4.5, 3 JP', video: 'Episode 5, Keripik Naik Gunung', siapkan: 'Gelas, kertas karton, air, suntikan tanpa jarum, sedotan',
    inti: 'Udara menekan ke segala arah, dan makin tinggi makin kecil. Pada suhu tetap, hasil kali tekanan dan volume gas tertutup selalu sama.',
    alur: [['Pemantik', '10 menit', 'Episode 5, lalu gelas terbalik bertutup karton di depan kelas.'], ['Gambar', '25 menit', 'Bagian A: grafik tekanan udara terhadap ketinggian.'], ['Hitung', '35 menit', 'Bagian B: kolom P × V, lalu hukum Boyle.'], ['Rangkum', '20 menit', 'Bagian C: peta rumus Bab 4, dikerjakan berpasangan.'], ['Penutup', '30 menit', 'Latihan campuran bagian D. Terbitkan T3 sebagai persiapan ulangan.']],
    miskonsepsi: [['Kita menarik minuman dengan mulut.', 'Lubangi sedotan sedikit di atas permukaan air. Diisap sekuat apa pun, airnya tidak naik, karena udara masuk lewat lubang.'], ['Volume separuh, tekanan juga separuh.', 'Tutup ujung suntikan dengan jari dan tekan. Terasa makin berat atau makin ringan?'], ['Udara tidak punya berat.', 'Udara di kelas berukuran 8 m × 7 m × 3 m massanya sekitar 200 kg.']],
    tanya: [['Kenapa suhunya harus tetap?', 'Kalau suhunya naik, tekanannya ikut naik walaupun volumenya sama. Kita membatasi satu perubahan saja.'], ['1 atm itu berapa Pa?', 'Tepatnya 101.325 Pa. Di bab ini dibulatkan menjadi 100.000 Pa.'], ['Kenapa penyelam tidak boleh naik terlalu cepat?', 'Tekanan di sekitarnya turun cepat, sehingga udara di paru-paru mengembang dan gas di darahnya bisa membentuk gelembung.']],
    atas: 'Balon 6 L dibawa menyelam. Buat tabel volumenya di 0, 10, 20, dan 30 m, lalu gambar grafiknya.', bawah: 'Tanyakan arahnya dulu sebelum menghitung: volumenya turun, berarti tekanannya naik atau turun?'
  }
];
export default { id: 'ipa8-4', bekal, paket };
