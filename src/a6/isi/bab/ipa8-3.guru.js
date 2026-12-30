// IPA VIII, Bab 3: bekal mengajar tiap pertemuan dan paket tugas T1–T3. Hanya diunduh aplikasi guru.
// Paketnya ditulis di uji/tulis-paket8.py, karena folder perangkat ajar Bab III tidak punya berkas Excel tugas.
import paket from './ipa8-3.tugas.json';

const bekal = [
  {
    perangkat: 'Anchor Sheet 3.1 dan LKPD 3.1', video: '', siapkan: 'Neraca pegas, balok kayu, meteran, stopwatch, tangga sekolah',
    inti: 'Usaha terjadi kalau gaya membuat benda berpindah searah gayanya.',
    alur: [['Fenomena', '10 menit', 'Dua siswa mendorong tembok dan mendorong meja. Siapa yang melakukan usaha?'], ['Ukur', '30 menit', 'Tarik balok dengan neraca pegas sejauh 1 m, catat gayanya.'], ['Hitung', '30 menit', 'W = F × s, lalu cari F dan s.'], ['Daya di tangga', '30 menit', 'Ukur tinggi tangga dan waktu naik. Hitung dayanya.'], ['Penutup', '20 menit', 'Tiga keadaan yang usahanya nol.']],
    miskonsepsi: [['Lelah berarti usahanya besar.', 'Menahan buku di tangan lurus: lelah, tetapi usahanya pada buku nol.'], ['Daya sama dengan gaya.', 'Gaya dalam newton, daya dalam joule tiap sekon.'], ['W selalu berarti watt.', 'Lihat letaknya: di rumus berarti usaha, di belakang angka berarti watt.']],
    tanya: [['Kalau gayanya miring?', 'Yang dihitung hanya bagian gaya yang searah perpindahan. Dipelajari di SMA.'], ['1 daya kuda berapa watt?', 'Kira-kira 746 W.'], ['Usaha bisa negatif?', 'Bisa, kalau gayanya melawan arah gerak, misalnya gaya gesek.']],
    atas: 'Bandingkan daya naik tangga dengan berjalan dan berlari, lalu jelaskan mana yang tetap.', bawah: 'Beri kartu pasangan F dan s, siswa menghitung lalu mengurutkan hasilnya. Siswa yang sedang sakit tidak ikut naik tangga.'
  },
  {
    perangkat: 'Anchor Sheet 3.2 dan LKPD 3.2', video: '', siapkan: 'Bola, meteran, pasir di nampan, kelereng dua ukuran',
    inti: 'Energi potensial berubah menjadi kinetik, jumlahnya tetap selama gesekan diabaikan.',
    alur: [['Fenomena', '10 menit', 'Jatuhkan kelereng ke pasir dari 20 cm dan 80 cm. Bandingkan lubangnya.'], ['Rumus', '25 menit', 'Ep = m × g × h dan Ek = ½ × m × v².'], ['Tabel bola jatuh', '35 menit', 'Isi Ep, Ek, dan Em di beberapa ketinggian.'], ['Grafik', '20 menit', 'Gambar Ep dan Ek pada satu sumbu.'], ['Penutup', '20 menit', 'Di ketinggian berapa keduanya sama? Terbitkan T1.']],
    miskonsepsi: [['Benda berat jatuh lebih cepat.', 'Jatuhkan dua kelereng berbeda ukuran bersamaan.'], ['Kelajuan 2 kali, energinya 2 kali.', 'Hitung dengan 3 m/s dan 6 m/s.'], ['Energi habis saat bola berhenti.', 'Berubah menjadi panas dan bunyi.']],
    tanya: [['g itu 9,8 atau 10?', '9,8 m/s² lebih teliti. Dipakai 10 supaya hitungannya mudah.'], ['Ketinggian diukur dari mana?', 'Dari titik acuan yang dipilih, biasanya tanah.'], ['Mesin gerak abadi mungkin?', 'Tidak. Selalu ada gesekan, dan energi tidak bisa diciptakan.']],
    atas: 'Turunkan kelajuan benda jatuh dari m × g × h = ½ × m × v². Tunjukkan massanya habis dibagi.', bawah: 'Pakai batang bertumpuk dari kertas berpetak: satu petak 10 J, lalu pindahkan petaknya dari Ep ke Ek.'
  },
  {
    perangkat: 'Anchor Sheet 3.3 dan LKPD 3.3', video: '', siapkan: 'Penggaris 30 cm, penghapus sebagai tumpuan, koin yang sama, gunting, pinset, pembuka botol',
    inti: 'KM = lk / lb. Lengan kuasa yang lebih panjang membuat gayanya lebih kecil.',
    alur: [['Fenomena', '10 menit', 'Satu koin mengangkat tiga koin. Bagaimana caranya?'], ['Percobaan', '35 menit', 'Geser tumpuan, catat lk, lb, dan banyak koin. Bisa juga di Lab Pesawat Sederhana dengan LKPD 3.3 versi Lab.'], ['Temukan pola', '25 menit', 'Bandingkan lk / lb dengan w / F.'], ['Tiga jenis', '25 menit', 'Kelompokkan alat nyata di meja.'], ['Penutup', '15 menit', 'Hitung dua soal linggis.']],
    miskonsepsi: [['Tuas memperkecil usaha.', 'Ukur jarak turun tangan dan naiknya beban.'], ['Tuas jenis 3 tidak berguna.', 'Gerakannya lebih jauh dan lebih cepat.'], ['Lengan diukur dari ujung ke ujung.', 'Selalu dari titik tumpu.']],
    tanya: [['Berat tongkatnya dihitung?', 'Di SMP diabaikan supaya sederhana.'], ['Lengan kita tuas jenis berapa?', 'Jenis 3. Siku tumpuannya, otot bisep kuasanya, telapak tangan bebannya.'], ['Benarkah Archimedes bisa mengangkat bumi?', 'Itu ungkapan. Tuasnya harus sangat panjang dan perlu tumpuan di luar bumi.']],
    atas: 'Hitung letak tumpuan supaya tongkat 210 cm punya KM 6.', bawah: 'Tandai tumpu, beban, dan kuasa dengan tiga warna stiker pada alat nyata.'
  },
  {
    perangkat: 'Anchor Sheet 3.4 dan LKPD 3.4', video: '', siapkan: 'Katrol tetap dan bebas, neraca pegas, beban 200 g, papan, buku sebagai ganjal',
    inti: 'Gaya diperkecil dengan memperpanjang jarak. Usahanya tetap.',
    alur: [['Fenomena', '10 menit', 'Timba sumur: beratnya sama, kenapa terasa lebih mudah?'], ['Katrol', '30 menit', 'Ukur gaya tanpa katrol, katrol tetap, katrol bebas.'], ['Bidang miring', '30 menit', 'Ukur gaya tarik pada tiga panjang papan. Kalau katrolnya kurang, pakai Lab Pesawat Sederhana dengan LKPD 3.4 versi Lab.'], ['Hitung', '25 menit', 'F = w / n dan KM = s / h.'], ['Penutup', '15 menit', 'Bandingkan F × s. Terbitkan T2.']],
    miskonsepsi: [['Katrol tetap meringankan beban.', 'Baca neraca pegasnya. Angkanya hampir sama.'], ['Semua tali dihitung.', 'Hanya yang menopang beban.'], ['Papan panjang menghemat usaha.', 'Hitung gaya kali jaraknya.']],
    tanya: [['Kenapa hasil ukur lebih besar dari hitungan?', 'Ada gesekan dan berat katrolnya.'], ['Sekrup kenapa bidang miring?', 'Potong kertas segitiga, lilitkan pada pensil. Terbentuk ulirnya.'], ['Derek proyek memakai apa?', 'Katrol majemuk dan lengan besar sebagai tuas.']],
    atas: 'Hitung efisiensi papan dari gaya yang terukur dan gaya hasil hitungan.', bawah: 'Warnai tali penopang di gambar sebelum menghitungnya.'
  },
  {
    perangkat: 'Anchor Sheet 3.5 dan LKPD 3.5', video: '', siapkan: 'Sepeda bergigi atau foto giginya, kardus bergelombang untuk membuat roda gigi, pengocok telur putar',
    inti: 'Roda gigi menukar kecepatan putar dengan kekuatan putar.',
    alur: [['Fenomena', '10 menit', 'Balikkan sepeda. Satu kayuhan, rodanya berputar berapa kali?'], ['Hitung gigi', '25 menit', 'Hitung gigi depan dan belakang, lalu perbandingannya.'], ['Arah putar', '15 menit', 'Coba dengan dua dan tiga roda gigi kardus.'], ['Tantangan', '35 menit', 'LKPD 3.5: pilih alat untuk tiga pekerjaan, beri alasan dengan angka.'], ['Penutup', '15 menit', 'Terbitkan T3 dan cek akhir bab.']],
    miskonsepsi: [['Gigi besar selalu lebih cepat.', 'Yang menentukan perbandingannya, dan siapa yang memutar.'], ['Daya sama dengan efisiensi.', 'Daya tentang cepatnya, efisiensi tentang yang terbuang.'], ['Alat yang rumit menghasilkan energi tambahan.', 'Usaha keluar tidak pernah lebih besar daripada usaha masuk.']],
    tanya: [['Kenapa rantai dilumasi?', 'Mengurangi gesekan dan keausan.'], ['Mobil matik juga bergigi?', 'Banyak yang memakai roda gigi, sebagian memakai sabuk yang garis tengahnya berubah.'], ['Kenapa jumlah gigi harus bulat?', 'Giginya harus pas saling mengait.']],
    atas: 'Rancang tiga roda gigi yang mengubah 60 putaran menjadi 5 putaran tiap menit.', bawah: 'Tandai satu gigi dengan stiker, lalu hitung putarannya langsung.'
  }
];

export default { id: 'ipa8-3', bekal, paket };
