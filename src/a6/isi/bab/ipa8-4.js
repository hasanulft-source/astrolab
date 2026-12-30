// IPA VIII, Bab 4: Tekanan pada Zat. Isi permanen untuk siswa: materi lima pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Angkanya sengaja berbeda dari tugas T1 sampai T3 dan dari ulangan. Alat uji/isi-bab.mjs memeriksa hitungan dan kemiripannya.
import { BataTiga, BentukWadah, BotolBocor, CelupPegas, Dongkrak, KeripikGunung, PasirTekan, PerahuPlastisin, Sedotan, SelamDalam, SelangU, SuntikBoyle, TelurGaram } from '../../alat/tekanan';
import { Pilah } from '../../alat/ukur';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, gambar, ingat, isi, lab, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const ANAK = ['Nisa', 'Haikal', 'Zahra', 'Fahri', 'Aulia', 'Rizki', 'Cut Meurah', 'Ilham'], bukan = (r, buat, tolak) => { let x; do x = buat(r); while (tolak(x)); return x; }, b = x => +x.toFixed(6);

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 16, tujuan: ['Menghitung tekanan dari gaya dan luas', 'Menjelaskan kenapa benda dibuat runcing atau lebar'],
  langkah: [
    langkah('Siapa yang amblas?',
      bicara(['box', 'Aku berjinjit di pasir supaya terlihat tinggi. Kok kakiku malah masuk?', 'sedih'], ['bot', 'Aku berdiri biasa di sebelahmu dan tidak amblas. Padahal berat kita sama.']),
      cek('Beratnya sama. Apa yang berbeda?', ['Luas kaki yang menekan pasir', 'Jenis pasirnya', 'Tinggi badannya'], 'Box hanya menekan pasir dengan ujung kakinya. Luasnya jauh lebih kecil.', 'Pasirnya sama. Lihat bagian kaki yang menyentuh pasir.')),
    langkah('Tekan pasirnya',
      teks('Ubah beratnya, lalu ubah cara berdirinya. Perhatikan sedalam apa Box masuk ke pasir.'),
      alat('PasirTekan', 'Coba berjinjit, berdiri dengan dua kaki, lalu rebahan.', { misi: { teks: 'Buat tekanannya tepat 2.000 Pa.', hasil: 'Berat 40 N di atas luas 0,02 m² menghasilkan 2.000 Pa.', P: 2000 } })),
    langkah('Apa itu tekanan?',
      teks('**Tekanan** memberi tahu seberapa besar gaya yang bekerja pada **setiap satu satuan luas**. Gaya yang sama terasa lebih menusuk kalau luasnya kecil.'),
      rumus('P = F / A', ['P', 'tekanan', 'Pa atau N/m²'], ['F', 'gaya tekan', 'N'], ['A', 'luas bidang tekan', 'm²']),
      contoh('Kardus di lantai', 'Sebuah kardus beratnya 90 N. Luas alasnya 0,45 m². Berapa tekanannya pada lantai?', [['P = F / A', 'P = 90 N / 0,45 m² = 200 Pa', 'Artinya tiap 1 m² lantai menerima gaya 200 N.']], '200 Pa'),
      cekAngka('Gaya 56 N menekan bidang seluas 0,08 m². Berapa tekanannya?', 700, 'Pa', '56 / 0,08 = 700.', 'Gaya dibagi luas: 56 / 0,08.', 'P = F / A\nP = 56 N / 0,08 m² = 700 Pa')),
    langkah('Kalau luasnya dalam cm²',
      teks('Pascal artinya N/m², jadi luasnya harus dalam **m²**. 1 m sama dengan 100 cm, maka 1 m² = 100 cm × 100 cm = **10.000 cm²**.'),
      contoh('Menekan adonan', 'Tangan Zahra menekan adonan dengan gaya 75 N pada luas 250 cm². Berapa tekanannya?', [
        ['A (m²) = A (cm²) / 10.000', 'A = 250 / 10.000 = 0,025 m²'],
        ['P = F / A', 'P = 75 N / 0,025 m² = 3.000 Pa']
      ], '3.000 Pa'),
      awas('Dari cm² ke m² **dibagi 10.000**, bukan 100.'),
      cekAngka('Luas telapak kaki Haikal 180 cm². Berapa m²?', .018, 'm²', '180 / 10.000 = 0,018.', 'Bagi dengan 10.000. Komanya bergeser empat angka ke kiri.', 'A (m²) = A (cm²) / 10.000\nA = 180 / 10.000 = 0,018 m²')),
    langkah('Satu bata, tiga posisi',
      alat('BataTiga', 'Beratnya selalu 36 N. Ganti posisinya, lihat luas alas dan tekanannya.', { misi: { teks: 'Cari posisi yang tekanannya 4 kali posisi tidur.', hasil: 'Berdiri. Luas alasnya seperempat, tekanannya 4 kali lipat.', k: 2 } }),
      cek('Luas bidang tekan diperkecil menjadi sepertiganya, gayanya tetap. Tekanannya…', ['Jadi 3 kali lipat', 'Jadi sepertiganya', 'Tetap'], 'Luas dan tekanan berbanding terbalik: yang satu mengecil, yang lain membesar.', 'Ingat batanya. Waktu luasnya mengecil, tekanannya ke mana?')),
    langkah('Kalau yang diketahui massanya',
      teks('Benda yang diletakkan di lantai menekan dengan gaya sebesar **beratnya**. Jadi cari beratnya dulu, dengan g = 10 N/kg.'),
      contoh('Meja belajar', 'Meja bermassa 18 kg berdiri di atas 4 kaki. Luas tiap kaki 0,003 m². Berapa tekanannya?', [
        ['F = m × g', 'F = 18 kg × 10 N/kg = 180 N'],
        ['A = banyak kaki × luas satu kaki', 'A = 4 × 0,003 m² = 0,012 m²', 'Semua kaki ikut menahan.'],
        ['P = F / A', 'P = 180 N / 0,012 m² = 15.000 Pa']
      ], '15.000 Pa'),
      cekAngka('Aulia bermassa 36 kg berdiri dengan satu kaki. Luas telapaknya 0,015 m². Berapa tekanannya (g = 10 N/kg)?', 24000, 'Pa', 'Beratnya 360 N, tekanannya 24.000 Pa.', 'Cari beratnya dulu: 36 × 10. Lalu bagi dengan luasnya.', 'F = m × g\nF = 36 kg × 10 N/kg = 360 N\nP = F / A\nP = 360 N / 0,015 m² = 24.000 Pa')),
    langkah('Sengaja dibuat besar atau kecil',
      teks('Kadang kita ingin tekanannya besar supaya mudah menembus. Kadang kita ingin tekanannya kecil supaya tidak merusak.'),
      alat('Pilah', 'Tekanannya sengaja dibuat besar atau kecil?', { sebut: 'Benda', kotak: ['Dibuat besar', 'Dibuat kecil'], isi: [
        ['Ujung jarum jahit', 0, 'Luasnya sangat kecil, jadi mudah menembus kain.'],
        ['Papan di bawah kaki lemari', 1, 'Papan memperluas bidang tekan, jadi lantainya tidak rusak.'],
        ['Pul di bawah sepatu bola', 0, 'Pul yang kecil menancap ke tanah, jadi kakinya tidak tergelincir.'],
        ['Ban traktor sawah yang lebar', 1, 'Bidang tekannya luas, jadi traktornya tidak terbenam di lumpur.'],
        ['Gigi seri untuk menggigit', 0, 'Ujungnya tipis, jadi makanan mudah terpotong.'],
        ['Bantalan di tali tas gunung', 1, 'Beban tersebar di bidang yang luas, jadi bahu tidak sakit.']
      ], misi: { teks: 'Masukkan keenam benda ke kotaknya.', hasil: 'Runcing dan tipis untuk menembus, lebar untuk menahan.' } })),
    langkah('Ringkasan',
      catat('**P = F / A**. Satuannya Pa, sama dengan N/m².', 'Gaya makin besar, tekanan makin besar. Luas makin kecil, tekanan makin besar.', 'cm² ke m²: **dibagi 10.000**.', 'Kalau yang diketahui massa: **F = m × g** dulu.'))
  ],
  latihan: [
    pg('p1a', 1, 'Kotak kayu dengan berat 126 N diletakkan di lantai. Luas alasnya 0,6 m². Tekanannya adalah…', ['210 Pa', '75,6 Pa', '2.100 Pa', '126,6 Pa'], 'P = F / A\nP = 126 N / 0,6 m² = 210 Pa'),
    isi('p1b', 1, 'Karung beras seberat 250 N menekan lantai pada luas 0,2 m². Berapa tekanannya?', 1250, 'Pa', ['N', 'm²'], 'P = F / A\nP = 250 N / 0,2 m² = 1.250 Pa'),
    isi('p1c', 1, 'Luas alas sebuah galon 650 cm². Berapa m²?', .065, 'm²', ['cm²', 'Pa'], 'A (m²) = A (cm²) / 10.000\nA = 650 / 10.000 = 0,065 m²'),
    pg('p1d', 1, 'Rizki berdiri dengan dua kaki, lalu mengangkat satu kakinya. Tekanannya pada lantai menjadi…', ['2 kali lipat', 'Separuhnya', 'Tetap', '4 kali lipat'], 'Beratnya tetap, luas bidang tekannya tinggal separuh. Jadi tekanannya 2 kali lipat.'),
    bs('p1e', 2, 'Orang bersepatu hak runcing bisa memberi tekanan lebih besar pada lantai daripada seekor gajah.', true, 'P = F / A\nGajah 40.000 N / 0,4 m² = 100.000 Pa\nHak sepatu 500 N / 0,0001 m² = 5.000.000 Pa\nLuas haknya sangat kecil.'),
    isi('p1f', 2, 'Gaya 48 N menekan bidang seluas 120 cm². Berapa tekanannya dalam Pa?', 4000, 'Pa', ['N', 'cm²'], 'A = 120 / 10.000 = 0,012 m²\nP = F / A\nP = 48 N / 0,012 m² = 4.000 Pa'),
    pg('p1g', 2, 'Balok seberat 72 N bisa diletakkan dalam tiga posisi. Posisi mana yang tekanannya 9.000 Pa?', ['M', 'K', 'L', 'Tidak ada'], 'P = F / A\nK 72 N / 0,04 m² = 1.800 Pa\nL 72 N / 0,02 m² = 3.600 Pa\nM 72 N / 0,008 m² = 9.000 Pa', { tabel: [['Posisi', 'Luas alas (m²)'], ['K', '0,04'], ['L', '0,02'], ['M', '0,008']], tabelPolos: true }),
    semua('p1h', 1, 'Pilih semua cara yang memperbesar tekanan.', ['Menambah gaya tekan', 'Mengecilkan luas bidang tekan'], ['Memperlebar luas bidang tekan', 'Mengurangi gaya tekan'], 'P = F / A\nTekanan membesar kalau F membesar atau A mengecil.'),
    isi('p1i', 3, 'Tekanan sebuah koper pada lantai 3.500 Pa. Luas alasnya 0,06 m². Berapa berat koper itu?', 210, 'N', ['Pa', 'm²'], 'P = F / A\nKedua ruas dikali A.\nF = P × A\nF = 3.500 Pa × 0,06 m² = 210 N'),
    isi('p1j', 3, 'Patung seberat 8.400 N akan diletakkan di taman. Tanahnya hanya kuat menahan 7.000 Pa. Berapa luas alas paling kecil?', 1.2, 'm²', ['Pa', 'N'], 'P = F / A\nA = F / P\nA = 8.400 N / 7.000 Pa = 1,2 m²'),
    urut('p1k', 2, 'Urutkan dari tekanan yang paling kecil.', ['Kasur, 60 N pada 1,2 m²', 'Buku, 12 N pada 0,06 m²', 'Kaki kursi, 90 N pada 0,01 m²', 'Ujung paku, 30 N pada 0,00001 m²'], 'P = F / A\nKasur 50 Pa, buku 200 Pa, kaki kursi 9.000 Pa, dan ujung paku 3.000.000 Pa.'),
    baru('p1l', 1, r => { const { A, P } = bukan(r, r => ({ A: pilih(r, [.02, .04, .05, .08, .1, .25]), P: r(2, 30) * 100 }), ({ A, P }) => b(P * A) === 90 || b(P * A) === 60), F = b(P * A), n = pilih(r, ['Kotak', 'Peti', 'Koper', 'Ember berisi air']); return isi('p1l', 1, `${n} seberat ${angka(F)} N menekan lantai pada luas ${angka(A)} m². Berapa tekanannya?`, P, 'Pa', ['N', 'm²'], `P = F / A\nP = ${angka(F)} N / ${angka(A)} m² = ${angka(P)} Pa`); }),
    baru('p1m', 2, r => { const { A, P } = bukan(r, r => ({ A: r(2, 12) * 50, P: r(2, 9) * 1000 }), ({ A, P }) => (A === 300 && P === 3000) || (A === 400 && P === 3000) || (A === 200 && P === 5000)), F = b(P * A / 1e4); return isi('p1m', 2, `Gaya ${angka(F)} N menekan bidang seluas ${A} cm². Berapa tekanannya dalam Pa?`, P, 'Pa', ['N', 'cm²'], `A = ${A} / 10.000 = ${angka(A / 1e4)} m²\nP = F / A\nP = ${angka(F)} N / ${angka(A / 1e4)} m² = ${angka(P)} Pa`); }),
    baru('p1n', 2, r => { const { m, A } = bukan(r, r => ({ m: r(28, 62), A: pilih(r, [.01, .02, .025, .04, .05]) }), ({ m, A }) => (m === 55 && A === .05) || (m === 50 && A === .04) || (m === 40 && A === .04)), n = pilih(r, ANAK), P = Math.round(m * 10 / A); return isi('p1n', 2, `${n} bermassa ${m} kg. Luas telapak kaki yang menyentuh lantai ${angka(A)} m². Berapa tekanannya (g = 10 N/kg)?`, P, 'Pa', ['N', 'kg'], `F = m × g\nF = ${m} kg × 10 N/kg = ${m * 10} N\nP = F / A\nP = ${m * 10} N / ${angka(A)} m² = ${angka(P)} Pa`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 16, tujuan: ['Menghitung tekanan hidrostatik', 'Menjelaskan pengaruh kedalaman dan jenis zat cair'],
  langkah: [
    langkah('Telinga yang protes',
      bicara(['box', 'Di permukaan kolam aku baik-baik saja. Begitu menyelam ke dasar, telingaku sakit!', 'sedih'], ['bot', 'Tidak ada yang menyentuh telingamu. Kecuali… airnya.']),
      cek('Apa yang menekan telinga Box?', ['Air yang ada di atasnya', 'Lantai kolam', 'Dinginnya air'], 'Air punya berat. Makin dalam Box menyelam, makin banyak air di atasnya.', 'Apa yang bertambah banyak di atas Box saat ia turun?')),
    langkah('Turun makin dalam',
      alat('SelamDalam', 'Turunkan Box. Panah kuning menunjukkan tekanan air dari segala arah.', { misi: { teks: 'Buat tekanannya tepat 90.000 Pa di air tawar.', hasil: 'Kedalamannya 9 m. Tiap turun 1 m di air tawar, tekanannya bertambah 10.000 Pa.', P: 90000 } }),
      cek('Box turun dari 5 m ke 15 m. Tekanan airnya menjadi…', ['3 kali lipat', '10 kali lipat', 'Tetap'], 'Kedalamannya 3 kali lipat, tekanannya juga 3 kali lipat.', 'Bandingkan 15 dengan 5.')),
    langkah('Rumusnya',
      teks('Tekanan zat cair yang diam disebut **tekanan hidrostatik**. Ada tiga hal yang menentukannya.'),
      rumus('Ph = ρ × g × h', ['Ph', 'tekanan hidrostatik', 'Pa'], ['ρ', 'massa jenis zat cair', 'kg/m³'], ['g', 'gravitasi, 10', 'N/kg'], ['h', 'kedalaman', 'm']),
      contoh('Dasar waduk', 'Berapa tekanan hidrostatik di dasar waduk sedalam 7 m? Massa jenis air 1.000 kg/m³.', [['Ph = ρ × g × h', 'Ph = 1.000 kg/m³ × 10 N/kg × 7 m = 70.000 Pa']], '70.000 Pa'),
      awas('h diukur dari **permukaan** ke bawah, bukan dari dasar ke atas.'),
      cekAngka('Bak mandi berisi air sedalam 0,9 m. Berapa tekanan hidrostatik di dasarnya?', 9000, 'Pa', '1.000 × 10 × 0,9 = 9.000.', 'Kalikan 1.000, 10, dan 0,9.', 'Ph = ρ × g × h\nPh = 1.000 kg/m³ × 10 N/kg × 0,9 m = 9.000 Pa')),
    langkah('Air tawar, air laut, minyak',
      tabel([['Zat cair', 'Massa jenis (kg/m³)'], ['Air tawar', '1.000'], ['Air laut', '1.025'], ['Minyak goreng', '800']]),
      contoh('Menyelam di Iboih', 'Penyelam berada 18 m di bawah permukaan laut Sabang. Berapa tekanan hidrostatiknya?', [['Ph = ρ × g × h', 'Ph = 1.025 kg/m³ × 10 N/kg × 18 m = 184.500 Pa', 'Air laut memakai 1.025, bukan 1.000.']], '184.500 Pa'),
      cek('Gelas A berisi minyak, gelas B berisi air, tingginya sama. Tekanan di dasar gelas A…', ['Lebih kecil', 'Lebih besar', 'Sama'], 'Massa jenis minyak lebih kecil, jadi tekanannya juga lebih kecil.', 'Bandingkan 800 dengan 1.000.')),
    langkah('Botol bocor',
      teks('Botol ini punya tiga lubang dan berdiri di atas bangku. Garisnya menunjukkan pancaran air dari tiap lubang.'),
      alat('BotolBocor', 'Kurangi airnya pelan-pelan. Bandingkan ketiga pancaran.', { misi: { teks: 'Turunkan air sampai lubang tengah tepat berhenti memancar.', hasil: 'Tinggi airnya 10 cm atau kurang. Tidak ada lagi air di atas lubang tengah, jadi tekanannya 0 Pa.' } }),
      cek('Lubang bawah memancar paling kencang karena…', ['Jaraknya paling jauh dari permukaan air', 'Lubangnya paling besar', 'Airnya paling berat'], 'Makin dalam letaknya, makin besar tekanan yang mendorong air keluar.', 'Ketiga lubangnya sama besar. Lihat kedalamannya.')),
    langkah('Bentuk wadah tidak berpengaruh',
      alat('BentukWadah', 'Naikkan airnya. Lihat jarum di bawah ketiga wadah.', { misi: { teks: 'Buat tekanan di dasar ketiga wadah 3.000 Pa.', hasil: 'Tinggi airnya 30 cm di semua wadah. Bentuknya tidak berpengaruh.', t: 30 } }),
      cek('Kolam renang sedalam 2,5 m dan sumur sempit sedalam 2,5 m berisi air. Tekanan di dasar keduanya…', ['Sama besar', 'Lebih besar di kolam', 'Lebih besar di sumur'], 'Rumusnya tidak memuat lebar. Hanya massa jenis, gravitasi, dan kedalaman.', 'Cari huruf untuk lebar di Ph = ρ × g × h. Ada?')),
    langkah('Mencari kedalamannya',
      contoh('Membalik rumus', 'Tekanan di dasar danau 45.000 Pa. Berapa kedalaman danau itu?', [
        ['h = Ph / (ρ × g)', 'h = 45.000 Pa / (1.000 kg/m³ × 10 N/kg)', 'Kedua ruas dibagi ρ × g.'],
        ['ρ × g', '1.000 × 10 = 10.000', 'Hitung penyebutnya dulu.'],
        ['h = Ph / (ρ × g)', 'h = 45.000 / 10.000 = 4,5 m']
      ], '4,5 m'),
      cekAngka('Tekanan di dasar drum berisi minyak (800 kg/m³) 9.600 Pa. Berapa tinggi minyaknya?', 1.2, 'm', '9.600 / 8.000 = 1,2.', 'Penyebutnya 800 × 10 = 8.000.', 'h = Ph / (ρ × g)\nh = 9.600 / (800 × 10) = 1,2 m')),
    langkah('Gambar grafiknya',
      cekLain({ ...gambar('', 2, 'Tarik tiap titik ke tekanan hidrostatik minyak (800 kg/m³) pada kedalamannya.', [[0, 0], [1, 8], [2, 16], [3, 24], [4, 32]], { x: 'Kedalaman (m)', y: 'Tekanan (kPa)', langkah: 4, maks: 40 }, 'Ph = ρ × g × h\nTiap 1 m tekanannya bertambah 800 × 10 × 1 = 8.000 Pa, sama dengan 8 kPa.'), ya: 'Garisnya lurus dari 0. Tekanan sebanding dengan kedalaman.', tidak: 'Pada 1 m: 800 × 10 × 1 = 8.000 Pa, sama dengan 8 kPa. Berikutnya bertambah 8 kPa tiap meter.' })),
    langkah('Ringkasan',
      catat('**Ph = ρ × g × h**. h dihitung dari permukaan.', 'Makin dalam dan makin besar massa jenisnya, makin besar tekanannya.', 'Bentuk dan lebar wadah **tidak** berpengaruh.', '**h = Ph / (ρ × g)**'))
  ],
  latihan: [
    isi('p2a', 1, 'Kolam ikan berisi air sedalam 0,8 m. Berapa tekanan hidrostatik di dasarnya (ρ = 1.000 kg/m³, g = 10 N/kg)?', 8000, 'Pa', ['N', 'm'], 'Ph = ρ × g × h\nPh = 1.000 kg/m³ × 10 N/kg × 0,8 m = 8.000 Pa'),
    isi('p2b', 1, 'Seekor tongkol berenang 22 m di bawah permukaan laut (ρ = 1.025 kg/m³, g = 10 N/kg). Berapa tekanan hidrostatiknya?', 225500, 'Pa', ['N', 'kg'], 'Ph = ρ × g × h\nPh = 1.025 kg/m³ × 10 N/kg × 22 m = 225.500 Pa'),
    pg('p2c', 1, 'Tangki berisi minyak setinggi 2,5 m (ρ = 800 kg/m³, g = 10 N/kg). Tekanan di dasarnya adalah…', ['20.000 Pa', '25.000 Pa', '2.000 Pa', '3.200 Pa'], 'Ph = ρ × g × h\nPh = 800 kg/m³ × 10 N/kg × 2,5 m = 20.000 Pa'),
    isi('p2d', 2, 'Alat pengukur di dasar sungai menunjukkan tekanan air 35.000 Pa (ρ = 1.000 kg/m³, g = 10 N/kg). Berapa kedalaman sungai itu?', 3.5, 'm', ['Pa', 'kg'], 'h = Ph / (ρ × g)\nh = 35.000 / (1.000 × 10) = 3,5 m'),
    bs('p2e', 2, 'Tekanan di dasar gelas berisi air setinggi 20 cm lebih besar daripada di dasar kolam luas yang airnya 10 cm.', true, 'Ph = ρ × g × h\nGelas 1.000 × 10 × 0,2 = 2.000 Pa\nKolam 1.000 × 10 × 0,1 = 1.000 Pa\nYang menentukan kedalamannya, bukan luasnya.'),
    isi('p2f', 2, 'Akuarium diisi air setinggi 45 cm (ρ = 1.000 kg/m³, g = 10 N/kg). Berapa tekanan hidrostatik di dasarnya?', 4500, 'Pa', ['N', 'cm'], 'h = 45 / 100 = 0,45 m\nPh = ρ × g × h\nPh = 1.000 kg/m³ × 10 N/kg × 0,45 m = 4.500 Pa'),
    pg('p2g', 2, 'Pada ember berisi air, lubang A berada 30 cm di bawah permukaan dan lubang B 10 cm. Tekanan air di lubang A…', ['3 kali tekanan di B', 'Sepertiga tekanan di B', 'Sama dengan di B', '20 kali tekanan di B'], 'Zat cairnya sama, jadi tekanannya sebanding dengan kedalaman.\n30 cm / 10 cm = 3'),
    pg('p2h', 3, 'Air di tangki setinggi 3,2 m. Sebuah keran dipasang 0,7 m di atas dasar tangki. Tekanan air di keran itu adalah… (ρ = 1.000 kg/m³, g = 10 N/kg)', ['25.000 Pa', '7.000 Pa', '32.000 Pa', '39.000 Pa'], 'Kedalaman dihitung dari permukaan.\nh = 3,2 m − 0,7 m = 2,5 m\nPh = ρ × g × h\nPh = 1.000 kg/m³ × 10 N/kg × 2,5 m = 25.000 Pa'),
    urut('p2i', 2, 'Urutkan dari tekanan yang paling kecil.', ['Minyak, sedalam 1 m', 'Air tawar, sedalam 1 m', 'Air laut, sedalam 1 m', 'Minyak, sedalam 2 m'], 'Ph = ρ × g × h\nMinyak 8.000 Pa, air tawar 10.000 Pa, air laut 10.250 Pa, dan minyak 2 m 16.000 Pa.'),
    pasang('p2j', 1, 'Pasangkan kedalaman di air tawar dengan tekanan hidrostatiknya.', [['0,3 m', '3.000 Pa'], ['0,6 m', '6.000 Pa'], ['1,1 m', '11.000 Pa']], 'Ph = ρ × g × h\n1.000 × 10 × 0,3 = 3.000 Pa\n1.000 × 10 × 0,6 = 6.000 Pa\n1.000 × 10 × 1,1 = 11.000 Pa'),
    semua('p2k', 1, 'Pilih semua yang memengaruhi tekanan hidrostatik.', ['Kedalaman', 'Massa jenis zat cair', 'Gravitasi'], ['Lebar wadah'], 'Ph = ρ × g × h\nLebar wadah tidak ada di rumusnya.'),
    baru('p2l', 1, r => { const h = bukan(r, r => r(3, 79) / 10, x => [.5, 1, 1.5, 2, 3, 4, 5].includes(x)), n = pilih(r, ['kolam', 'sumur', 'danau', 'bak penampung']); return isi('p2l', 1, `Berapa tekanan hidrostatik di dasar ${n} sedalam ${angka(h)} m (ρ = 1.000 kg/m³, g = 10 N/kg)?`, Math.round(h * 1e4), 'Pa', ['N', 'm'], `Ph = ρ × g × h\nPh = 1.000 kg/m³ × 10 N/kg × ${angka(h)} m = ${angka(Math.round(h * 1e4))} Pa`); }),
    baru('p2m', 2, r => { const { z, h } = bukan(r, r => ({ z: pilih(r, [['air', 1000], ['minyak', 800], ['air laut', 1025]]), h: r(2, 24) / 2 }), ({ z, h }) => (z[1] === 1000 && [3, 4, 5, 6, 8].includes(h)) || (z[1] === 800 && [3, 4].includes(h))), P = Math.round(z[1] * 10 * h); return isi('p2m', 2, `Tekanan hidrostatik di dasar tangki berisi ${z[0]} adalah ${angka(P)} Pa (ρ = ${angka(z[1])} kg/m³, g = 10 N/kg). Berapa kedalamannya?`, h, 'm', ['Pa', 'kg'], `h = Ph / (ρ × g)\nh = ${angka(P)} / (${angka(z[1])} × 10) = ${angka(h)} m`); }),
    baru('p2n', 3, r => { const a = r(2, 9), d = r(3, 12); return isi('p2n', 3, `Penyelam di danau turun dari kedalaman ${a} m ke ${a + d} m (ρ = 1.000 kg/m³, g = 10 N/kg). Berapa pertambahan tekanan hidrostatiknya?`, d * 1e4, 'Pa', ['N', 'm'], `Δh = ${a + d} m − ${a} m = ${d} m\nΔPh = ρ × g × Δh\nΔPh = 1.000 kg/m³ × 10 N/kg × ${d} m = ${angka(d * 1e4)} Pa`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 16, tujuan: ['Menghitung gaya pada dongkrak dengan hukum Pascal', 'Menjelaskan bejana berhubungan'],
  langkah: [
    langkah('Mobil lawan satu tangan',
      bicara(['box', 'Aku sudah mendorong sekuat tenaga. Mobilnya tidak bergeser sedikit pun!', 'sedih'], ['bot', 'Aku mengangkatnya dengan satu tangan. Alatnya berisi oli.']),
      cek('Menurutmu, apa yang diteruskan oli dari tangan Bot ke mobil?', ['Tekanan', 'Panas', 'Massa mobil'], 'Oli meneruskan tekanan. Bagaimana gayanya bisa berlipat? Kita coba.', 'Bot mendorong pengisap. Oli di bawahnya jadi…')),
    langkah('Angkat mobilnya',
      alat('Dongkrak', 'Atur doronganmu dan luas kedua pengisap sampai mobilnya naik.', { misi: { teks: 'Angkat mobil 9.000 N hanya dengan dorongan 60 N.', hasil: 'Perlu A₂ paling sedikit 150 kali A₁. 60 N × 150 = 9.000 N.', F: 60 } })),
    langkah('Hukum Pascal',
      teks('**Tekanan** pada zat cair di ruang tertutup diteruskan ke **segala arah sama besar**. Tekanannya sama, tetapi luasnya berbeda, jadi gayanya berbeda.'),
      rumus('F₁ / A₁ = F₂ / A₂', ['F₁', 'gaya di pengisap kecil', 'N'], ['A₁', 'luas pengisap kecil', 'cm² atau m²'], ['F₂', 'gaya di pengisap besar', 'N'], ['A₂', 'luas pengisap besar', 'cm² atau m²']),
      contoh('Dongkrak botol', 'Luas pengisapnya A₁ = 8 cm² dan A₂ = 320 cm². Pengisap kecil ditekan 45 N. Berapa gaya di pengisap besar?', [
        ['F₂ = F₁ × (A₂ / A₁)', 'A₂ / A₁ = 320 cm² / 8 cm² = 40', 'Cari dulu berapa kali lebih luas.'],
        ['F₂ = F₁ × (A₂ / A₁)', 'F₂ = 45 N × 40 = 1.800 N']
      ], '1.800 N'),
      ingat('A₁ dan A₂ boleh dalam cm², asal **keduanya sama satuannya**.')),
    langkah('Giliranmu',
      cekAngka('A₁ = 0,003 m² dan A₂ = 0,09 m². Pengisap kecil ditekan 70 N. Berapa gaya di pengisap besar?', 2100, 'N', 'Luasnya 30 kali, gayanya juga 30 kali.', 'Hitung dulu 0,09 / 0,003. Lalu kalikan dengan 70 N.', 'F₂ = F₁ × (A₂ / A₁)\nA₂ / A₁ = 0,09 m² / 0,003 m² = 30\nF₂ = 70 N × 30 = 2.100 N'),
      contoh('Cuci mobil', 'Mobil 13.500 N diangkat dengan A₁ = 6 cm² dan A₂ = 540 cm². Berapa gaya paling kecil di pengisap kecil?', [
        ['kelipatan luas = A₂ / A₁', 'kelipatan luas = 540 cm² / 6 cm² = 90', 'Kali ini gaya besarnya yang diketahui.'],
        ['F₁ = F₂ / kelipatan luas', 'F₁ = 13.500 N / 90 = 150 N']
      ], '150 N'),
      cekAngka('Kursi pasien beserta orangnya 1.600 N. Pengisap besarnya 80 kali lebih luas. Berapa gaya di pengisap kecil?', 20, 'N', '1.600 / 80 = 20. Sepelan menekan pedal.', 'Dari besar ke kecil, gayanya dibagi 80.', 'F₁ = F₂ / 80\nF₁ = 1.600 N / 80 = 20 N')),
    langkah('Tidak ada yang gratis',
      teks('Gayanya berlipat, tetapi jaraknya tidak ikut untung. Kalau pengisap besar 40 kali lebih luas, pengisap kecil harus turun **40 kali lebih jauh**. Karena itu dongkrak dipompa berkali-kali.'),
      cek('Pengisap besar 50 kali lebih luas dan naik 1 cm. Pengisap kecil harus turun…', ['50 cm', '1 cm', '0,02 cm'], 'Oli yang pindah volumenya sama. Di pengisap yang sempit, turunnya jauh lebih panjang.', 'Untung di gaya berarti rugi di jarak.')),
    langkah('Kenapa bukan udara?',
      banding(['Oli', 'petrol', 'Hampir **tidak bisa dimampatkan**', 'Begitu didorong, tekanannya langsung sampai ke ujung lain'], ['Udara', 'amber', '**Mudah dimampatkan**', 'Doronganmu habis dulu untuk memampatkan udaranya']),
      cek('Ada gelembung udara di selang rem motor. Akibatnya…', ['Tuas rem terasa kosong dan rem kurang pakem', 'Rem jadi lebih pakem', 'Tidak ada pengaruhnya'], 'Udaranya termampatkan lebih dulu. Karena itu bengkel membuang gelembungnya.', 'Ke mana tekanan jarimu, ke kampas rem atau ke gelembungnya?')),
    langkah('Bejana berhubungan',
      teks('Sekarang zat cairnya tidak ditutup. Wadah yang bagian bawahnya tersambung disebut **bejana berhubungan**.'),
      alat('SelangU', 'Angkat ujung kanannya. Lalu coba tuang minyak.', { misi: { teks: 'Angkat ujung kanan 10 cm atau lebih, tanpa minyak.', hasil: 'Permukaan airnya tetap sama tinggi walaupun selangnya miring.', k: 10 } }),
      ingat('Permukaan zat cair **sejenis** di bejana berhubungan selalu sama tinggi, apa pun bentuk bejananya.'),
      cek('Ceret berisi air dimiringkan sedikit. Permukaan air di badan ceret dan di ceratnya…', ['Tetap sama tinggi', 'Lebih tinggi di cerat', 'Lebih tinggi di badan ceret'], 'Badan dan cerat ceret tersambung di bawah, jadi ini bejana berhubungan.', 'Keduanya tersambung dan isinya sama.')),
    langkah('Pascal atau bejana berhubungan?',
      alat('Pilah', 'Alat ini memakai prinsip yang mana?', { sebut: 'Alat', kotak: ['Hukum Pascal', 'Bejana berhubungan'], isi: [
        ['Rem cakram motor', 0, 'Tekanan jarimu diteruskan minyak rem ke kampas.'],
        ['Selang bening tukang bangunan', 1, 'Air di kedua ujungnya selalu sama tinggi.'],
        ['Lengan ekskavator', 0, 'Batangnya didorong oli bertekanan.'],
        ['Menara air ke keran rumah', 1, 'Air mengalir mencari permukaan yang sama tinggi.'],
        ['Mesin pres hidrolik', 0, 'Dorongan kecil menjadi gaya tekan yang besar.'],
        ['Cerat ceret', 1, 'Badan dan ceratnya tersambung di bawah.']
      ], misi: { teks: 'Masukkan keenam alat ke kotaknya.', hasil: 'Pascal: zat cairnya tertutup dan ditekan. Bejana berhubungan: zat cairnya terbuka dan sama tinggi.' } })),
    langkah('Ringkasan',
      catat('**Hukum Pascal**: tekanan zat cair di ruang tertutup diteruskan ke segala arah sama besar.', '**F₁ / A₁ = F₂ / A₂**. Luasnya berapa kali, gayanya juga sekian kali.', 'Untung di gaya, rugi di jarak.', '**Bejana berhubungan**: permukaan zat cair sejenis selalu sama tinggi.'))
  ],
  latihan: [
    isi('p3a', 1, 'Dongkrak hidrolik memiliki A₁ = 3 cm² dan A₂ = 240 cm². Pengisap kecil ditekan 35 N. Berapa gaya di pengisap besar?', 2800, 'N', ['Pa', 'cm²'], 'F₂ = F₁ × (A₂ / A₁)\nA₂ / A₁ = 240 cm² / 3 cm² = 80\nF₂ = 35 N × 80 = 2.800 N'),
    isi('p3b', 2, 'Alat pengangkat memiliki A₁ = 0,006 m² dan A₂ = 0,15 m². Bebannya 5.000 N. Berapa gaya di pengisap kecil?', 200, 'N', ['Pa', 'm²'], 'A₂ / A₁ = 0,15 m² / 0,006 m² = 25\nF₁ = F₂ / 25\nF₁ = 5.000 N / 25 = 200 N'),
    pg('p3c', 1, 'Yang sama besar di pengisap kecil dan pengisap besar dongkrak hidrolik adalah…', ['Tekanannya', 'Gayanya', 'Luasnya', 'Jarak geraknya'], 'Tekanan diteruskan sama besar. Gaya dan jarak geraknya berbeda karena luasnya berbeda.'),
    bs('p3d', 1, 'Selang bening berisi air bisa dipakai untuk memeriksa apakah dua titik di dinding sama tinggi.', true, 'Permukaan air di kedua ujung selang selalu sama tinggi. Itu prinsip bejana berhubungan.'),
    pg('p3e', 2, 'Pengisap besar 60 kali lebih luas daripada pengisap kecil. Supaya beban naik 2 cm, pengisap kecil harus turun…', ['120 cm', '30 cm', '2 cm', '62 cm'], 'Volume oli yang berpindah sama besar.\njarak turun = 60 × 2 cm = 120 cm\nDi dongkrak, jarak sepanjang itu dicapai dengan memompa berkali-kali.'),
    isi('p3f', 2, 'Pengisap seluas 0,0045 m² ditekan dengan gaya 90 N. Berapa tekanan yang diteruskan oli?', 20000, 'Pa', ['N', 'm²'], 'P = F / A\nP = 90 N / 0,0045 m² = 20.000 Pa'),
    pasang('p3g', 2, 'Pengisap kecil ditekan 25 N. Pasangkan perbandingan luas dengan gaya di pengisap besar.', [['10 kali', '250 N'], ['24 kali', '600 N'], ['60 kali', '1.500 N']], 'F₂ = F₁ × (A₂ / A₁)\n25 N × 10 = 250 N\n25 N × 24 = 600 N\n25 N × 60 = 1.500 N'),
    semua('p3h', 1, 'Mana saja yang memanfaatkan tekanan zat cair di ruang tertutup?', ['Rem cakram sepeda motor', 'Mesin pres kapas', 'Lengan ekskavator'], ['Cerat pada ceret'], 'Tiga yang pertama memakai hukum Pascal. Cerat pada ceret memakai prinsip bejana berhubungan.'),
    urut('p3i', 3, 'Urutkan dari gaya angkat yang paling kecil.', ['Ditekan 20 N, luasnya 10 kali', 'Ditekan 15 N, luasnya 20 kali', 'Ditekan 50 N, luasnya 8 kali', 'Ditekan 9 N, luasnya 60 kali'], 'F₂ = F₁ × (A₂ / A₁)\nHasilnya 200 N, 300 N, 400 N, dan 540 N.'),
    pg('p3j', 2, 'Selang U berisi air. Minyak dituang ke kaki kiri dan mengapung di atas air. Permukaan di kaki kiri menjadi…', ['Lebih tinggi daripada kaki kanan', 'Lebih rendah daripada kaki kanan', 'Sama tinggi dengan kaki kanan', 'Naik turun terus'], 'Massa jenis minyak lebih kecil. Supaya tekanannya seimbang, kolom di kiri harus lebih tinggi.'),
    isi('p3k', 3, 'Dongkrak akan mengangkat 6.000 N dengan dorongan 75 N. Luas pengisap kecilnya 4 cm². Berapa luas pengisap besarnya?', 320, 'cm²', ['N', 'Pa'], 'F₂ / F₁ = 6.000 N / 75 N = 80\nA₂ = A₁ × 80\nA₂ = 4 cm² × 80 = 320 cm²'),
    baru('p3l', 1, r => { const { a, k, F } = bukan(r, r => ({ a: r(2, 9), k: r(2, 12) * 5, F: r(3, 24) * 5 }), ({ a, k, F }) => (a === 5 && k === 60 && F === 40) || (a === 4 && k === 50) || (a === 5 && k === 50)); return isi('p3l', 1, `Dongkrak hidrolik memiliki A₁ = ${a} cm² dan A₂ = ${a * k} cm². Pengisap kecil ditekan ${F} N. Berapa gaya di pengisap besar?`, F * k, 'N', ['Pa', 'cm²'], `F₂ = F₁ × (A₂ / A₁)\nA₂ / A₁ = ${a * k} cm² / ${a} cm² = ${k}\nF₂ = ${F} N × ${k} = ${angka(F * k)} N`); }),
    baru('p3m', 2, r => { const { a, k, F } = bukan(r, r => ({ a: r(2, 9), k: r(4, 12) * 10, F: r(4, 30) * 5 }), ({ k }) => k === 50); return isi('p3m', 2, `Beban ${angka(F * k)} N diangkat dengan pengisap seluas ${a} cm² dan ${a * k} cm². Berapa gaya di pengisap kecil?`, F, 'N', ['Pa', 'cm²'], `A₂ / A₁ = ${a * k} cm² / ${a} cm² = ${k}\nF₁ = F₂ / ${k}\nF₁ = ${angka(F * k)} N / ${k} = ${F} N`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 18, tujuan: ['Menghitung gaya apung', 'Menentukan benda terapung, melayang, atau tenggelam'],
  langkah: [
    langkah('Batu yang jadi ringan',
      bicara(['box', 'Di darat batu ini berat sekali. Di dalam kolam, aku bisa mengangkatnya!', 'senang'], ['bot', 'Batunya tidak berkurang sedikit pun. Ada yang membantumu dari bawah.']),
      cek('Apakah massa batu berkurang saat berada di dalam air?', ['Tidak, massanya tetap', 'Ya, sebagian larut', 'Ya, jadi separuhnya'], 'Batunya tetap utuh. Yang berubah hanya seberapa berat rasanya.', 'Tidak ada bagian batu yang hilang.')),
    langkah('Celupkan pelan-pelan',
      alat('CelupPegas', 'Turunkan batunya ke air. Bandingkan gaya apung dengan berat air yang didesaknya.', { misi: { teks: 'Celupkan batu seluruhnya ke air.', hasil: 'Neraca turun dari 7,5 N ke 4,5 N. Gaya apungnya 3 N, sama dengan berat 300 mL air.', z: 0 } })),
    langkah('Gaya apung',
      teks('Zat cair mendorong benda yang tercelup **ke atas**. Dorongan itu disebut **gaya apung** (FA). Besarnya bisa dicari dari selisih kedua bacaan neraca.'),
      rumus('FA = w udara − w air', ['FA', 'gaya apung', 'N'], ['w', 'bacaan neraca pegas', 'N']),
      cekAngka('Kunci inggris beratnya 6,5 N di udara. Saat tercelup di air, neraca menunjuk 5,7 N. Berapa gaya apungnya?', .8, 'N', '6,5 − 5,7 = 0,8.', 'Kurangkan bacaan di air dari berat di udara.', 'FA = w udara − w air\nFA = 6,5 N − 5,7 N = 0,8 N')),
    langkah('Hukum Archimedes',
      teks('Benda yang tercelup mendesak zat cair. Gaya apungnya **sama dengan berat zat cair yang didesak**.'),
      rumus('FA = ρ × g × V', ['ρ', 'massa jenis zat cair', 'kg/m³'], ['g', 'gravitasi, 10', 'N/kg'], ['V', 'volume benda yang tercelup', 'm³']),
      contoh('Peti di dasar laut', 'Peti bervolume 0,04 m³ tercelup seluruhnya di air laut (1.025 kg/m³). Berapa gaya apungnya?', [['FA = ρ × g × V', 'FA = 1.025 kg/m³ × 10 N/kg × 0,04 m³ = 410 N', 'ρ yang dipakai milik zat cairnya, bukan milik petinya.']], '410 N'),
      ingat('1 L sama dengan **0,001 m³**. 1 mL sama dengan 0,000001 m³.', 'Satuan volume.'),
      cekAngka('Jeriken kosong tertutup bervolume 5 L ditekan sampai tercelup seluruhnya di air. Berapa gaya apungnya?', 50, 'N', '5 L = 0,005 m³. Gaya apungnya 1.000 × 10 × 0,005 = 50 N.', 'Ubah 5 L menjadi 0,005 m³ dulu.', 'V = 5 × 0,001 = 0,005 m³\nFA = ρ × g × V\nFA = 1.000 kg/m³ × 10 N/kg × 0,005 m³ = 50 N')),
    langkah('Terapung, melayang, tenggelam',
      teks('Dilepas di air, bendanya ke mana? Bandingkan massa jenisnya. **ρ = m / V**, dan massa jenis air 1 g/cm³.'),
      tabel([['Massa jenis benda', 'Yang terjadi'], ['lebih kecil dari zat cair', 'terapung'], ['sama dengan zat cair', 'melayang'], ['lebih besar dari zat cair', 'tenggelam']]),
      contoh('Balok kayu', 'Balok bermassa 420 g dan bervolume 600 cm³ dimasukkan ke air. Terapung atau tenggelam?', [['ρ = m / V', 'ρ = 420 g / 600 cm³ = 0,7 g/cm³', 'Lebih kecil dari 1 g/cm³.']], 'Terapung'),
      cek('Benda bermassa 135 g dan bervolume 90 cm³ dimasukkan ke air. Benda itu…', ['Tenggelam', 'Terapung', 'Melayang'], '135 / 90 = 1,5 g/cm³. Lebih besar dari 1 g/cm³.', 'Hitung massa jenisnya: 135 / 90. Bandingkan dengan 1.')),
    langkah('Telur dan garam',
      alat('TelurGaram', 'Tambahkan garam sesendok demi sesendok.', { misi: { teks: 'Buat telurnya melayang di tengah.', hasil: 'Tepat 4 sendok. Massa jenis airnya 1,08 g/cm³, sama dengan telurnya.', jadi: 'melayang' } }),
      cek('Telur akhirnya terapung. Apa yang berubah?', ['Massa jenis airnya bertambah', 'Massa jenis telurnya berkurang', 'Volume telurnya bertambah'], 'Telurnya sama saja. Airnya yang jadi lebih rapat karena garam.', 'Garamnya masuk ke telur atau ke air?')),
    langkah('Rahasia kapal besi',
      teks('Plastisin yang sama bisa tenggelam dan bisa terapung. Yang berbeda hanya bentuknya.'),
      alat('PerahuPlastisin', 'Bandingkan bola dan perahu, lalu beri muatan.', { misi: { teks: 'Muat perahu sebanyak-banyaknya tanpa membuatnya tenggelam.', hasil: 'Muatan 160 g masih aman, massa jenis rata-ratanya 0,93 g/cm³.', m: 160 } }),
      cek('Kapal dari besi bisa terapung karena…', ['Rongganya membuat massa jenis rata-ratanya kecil', 'Besinya lebih ringan daripada air', 'Air laut tidak bisa masuk ke besi'], 'Volumenya besar karena berisi udara. Massa dibagi volume jadi kecil.', 'Ingat perahu plastisin. Apa isi rongganya?')),
    langkah('Mencari volumenya',
      contoh('Patung kecil', 'Patung ditimbang 14 N di udara dan 9 N di air. Berapa volumenya?', [
        ['FA = w udara − w air', 'FA = 14 N − 9 N = 5 N'],
        ['V = FA / (ρ × g)', 'V = 5 / (1.000 × 10) = 0,0005 m³', 'Kedua ruas FA = ρ × g × V dibagi ρ × g.']
      ], '0,0005 m³, sama dengan 500 mL'),
      cekAngka('Gaya apung pada sebuah bola logam yang tercelup penuh di air 12 N. Berapa volumenya?', .0012, 'm³', '12 / 10.000 = 0,0012.', 'Bagi 12 dengan 1.000 × 10.', 'V = FA / (ρ × g)\nV = 12 / (1.000 × 10) = 0,0012 m³')),
    langkah('Ringkasan',
      lab('Timbang tiga benda di udara dan di air, ukur air yang tumpah, lalu buat telurnya melayang.'),
      catat('**FA = w udara − w air**', '**FA = ρ × g × V**. ρ milik zat cair, V bagian yang tercelup.', 'Massa benda tetap, hanya terasa lebih ringan.', 'ρ benda lebih kecil: **terapung**. Sama: **melayang**. Lebih besar: **tenggelam**.'))
  ],
  latihan: [
    isi('p4a', 1, 'Batu ditimbang 22 N di udara dan 15,5 N saat tercelup di air. Berapa gaya apungnya?', 6.5, 'N', ['kg', 'Pa'], 'FA = w udara − w air\nFA = 22 N − 15,5 N = 6,5 N'),
    isi('p4b', 1, 'Botol tertutup bervolume 0,0008 m³ dicelupkan seluruhnya ke air (ρ = 1.000 kg/m³, g = 10 N/kg). Berapa gaya apungnya?', 8, 'N', ['kg', 'm³'], 'FA = ρ × g × V\nFA = 1.000 kg/m³ × 10 N/kg × 0,0008 m³ = 8 N'),
    isi('p4c', 2, 'Balok bervolume 0,006 m³ tercelup seluruhnya di minyak (ρ = 800 kg/m³, g = 10 N/kg). Berapa gaya apungnya?', 48, 'N', ['kg', 'm³'], 'FA = ρ × g × V\nFA = 800 kg/m³ × 10 N/kg × 0,006 m³ = 48 N'),
    pg('p4d', 2, 'Tiga benda dimasukkan ke air (1 g/cm³). Yang terapung adalah…', ['A', 'B', 'C', 'A dan C'], 'ρ = m / V\nA 90 g / 120 cm³ = 0,75 g/cm³, terapung\nB 84 g / 70 cm³ = 1,2 g/cm³, tenggelam\nC 66 g / 66 cm³ = 1 g/cm³, melayang', { tabel: [['Benda', 'Massa (g)', 'Volume (cm³)'], ['A', '90', '120'], ['B', '84', '70'], ['C', '66', '66']], tabelPolos: true }),
    bs('p4e', 1, 'Batu yang sudah tenggelam di dasar kolam tidak lagi mendapat gaya apung.', false, 'Selama tercelup, batunya tetap didorong ke atas. Ia tenggelam karena beratnya lebih besar daripada gaya apungnya.'),
    pg('p4f', 1, 'Bola pingpong ditekan ke dasar ember lalu dilepas. Bolanya naik karena…', ['Gaya apungnya lebih besar daripada beratnya', 'Beratnya menjadi nol di air', 'Airnya mengalir ke atas', 'Massanya berkurang'], 'Resultan gayanya ke atas, jadi bolanya bergerak naik sampai terapung.'),
    isi('p4g', 3, 'Logam ditimbang 36 N di udara dan 18 N di air (ρ = 1.000 kg/m³, g = 10 N/kg). Berapa volumenya?', .0018, 'm³', ['N', 'kg'], 'FA = w udara − w air\nFA = 36 N − 18 N = 18 N\nV = FA / (ρ × g)\nV = 18 / (1.000 × 10) = 0,0018 m³'),
    pg('p4h', 3, 'Kapal berlayar dari sungai ke laut dengan muatan yang sama. Badan kapal di laut…', ['Sedikit lebih terangkat', 'Sedikit lebih terbenam', 'Sama dalamnya', 'Pasti tenggelam'], 'Massa jenis air laut lebih besar. Untuk gaya apung yang sama, volume yang tercelup cukup lebih kecil.'),
    semua('p4i', 3, 'Pilih semua yang memperbesar gaya apung pada sebuah batu.', ['Mencelupkannya dari separuh menjadi seluruhnya', 'Mengganti air dengan air garam'], ['Menurunkannya lebih dalam sesudah tercelup seluruhnya', 'Mengganti air dengan minyak'], 'FA = ρ × g × V\nGaya apung membesar kalau volume yang tercelup atau massa jenis zat cairnya membesar. Kedalaman tidak ada di rumusnya.'),
    urut('p4j', 2, 'Urutkan dari massa jenis yang paling kecil.', ['Gabus, 24 g dan 100 cm³', 'Es, 46 g dan 50 cm³', 'Kaca, 50 g dan 20 cm³', 'Baut, 156 g dan 20 cm³'], 'ρ = m / V\nGabus 0,24 g/cm³, es 0,92 g/cm³, kaca 2,5 g/cm³, dan baut 7,8 g/cm³.'),
    pasang('p4k', 1, 'Pasangkan massa jenis benda dengan keadaannya di air (1 g/cm³).', [['0,6 g/cm³', 'terapung'], ['1 g/cm³', 'melayang'], ['2,7 g/cm³', 'tenggelam']], 'Lebih kecil dari air terapung, sama melayang, lebih besar tenggelam.'),
    baru('p4l', 1, r => { const { a, f } = bukan(r, r => ({ a: r(20, 90) / 2, f: r(3, 18) / 2 }), ({ f }) => [6, 8, 10, 12, 20].includes(f)), n = pilih(r, ['Batu', 'Kunci besi', 'Patung kecil', 'Jangkar mainan']); return isi('p4l', 1, `${n} ditimbang ${angka(a)} N di udara dan ${angka(a - f)} N saat tercelup di air. Berapa gaya apungnya?`, f, 'N', ['kg', 'Pa'], `FA = w udara − w air\nFA = ${angka(a)} N − ${angka(a - f)} N = ${angka(f)} N`); }),
    baru('p4m', 2, r => { const { z, v } = bukan(r, r => ({ z: pilih(r, [['air', 1000], ['minyak', 800]]), v: r(3, 60) }), ({ z, v }) => (z[1] === 1000 && [10, 20, 30, 40].includes(v)) || (z[1] === 800 && [5, 20].includes(v))), F = b(z[1] * v / 1000); return isi('p4m', 2, `Benda bervolume ${angka(v / 1e4)} m³ tercelup seluruhnya di ${z[0]} (ρ = ${angka(z[1])} kg/m³, g = 10 N/kg). Berapa gaya apungnya?`, F, 'N', ['kg', 'm³'], `FA = ρ × g × V\nFA = ${angka(z[1])} kg/m³ × 10 N/kg × ${angka(v / 1e4)} m³ = ${angka(F)} N`); }),
    baru('p4n', 2, r => { const V = r(4, 30) * 10, d = pilih(r, [.4, .6, .8, .9, 1.2, 1.5, 2.5]), m = b(V * d); return pg('p4n', 2, `Benda bermassa ${angka(m)} g dan bervolume ${V} cm³ dimasukkan ke air (1 g/cm³). Benda itu…`, [d < 1 ? 'Terapung' : 'Tenggelam', d < 1 ? 'Tenggelam' : 'Terapung', 'Melayang'], `ρ = m / V\nρ = ${angka(m)} g / ${V} cm³ = ${angka(d)} g/cm³\nMassa jenisnya lebih ${d < 1 ? 'kecil' : 'besar'} daripada air.`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 18, tujuan: ['Menjelaskan tekanan udara di sekitar kita', 'Menghitung tekanan dan volume gas dengan hukum Boyle'],
  langkah: [
    langkah('Keripik yang kembung',
      bicara(['box', 'Bungkus keripikku makin kembung sejak kita naik ke Takengon. Siapa yang meniupnya?', 'sedih'], ['bot', 'Tidak ada yang meniup. Coba pikirkan udara di luar bungkusnya.']),
      cek('Tebakanmu, apa yang berubah saat naik ke tempat tinggi?', ['Tekanan udara di luar bungkus mengecil', 'Isi keripiknya bertambah', 'Bungkusnya makin tipis'], 'Tekanan luarnya mengecil, jadi udara di dalam bungkus bisa mengembang. Kita buktikan.', 'Bungkusnya tertutup rapat. Tidak ada yang masuk atau keluar.')),
    langkah('Udara juga menekan',
      teks('Udara di atas kita punya berat. Di tepi laut, tekanannya sekitar **100.000 Pa**, sama dengan 100 kPa.'),
      contoh('Udara di atas mejamu', 'Berapa gaya udara yang menekan permukaan meja seluas 0,5 m²?', [['F = P × A', 'F = 100.000 Pa × 0,5 m² = 50.000 N', 'Kira-kira sama dengan berat empat mobil kecil.']], '50.000 N'),
      ingat('Mejanya tidak remuk karena udara menekan dari **segala arah**, juga dari bawah meja.'),
      cekAngka('Luas telapak tanganmu 0,015 m². Berapa gaya udara yang menekannya?', 1500, 'N', '100.000 × 0,015 = 1.500. Tidak terasa karena punggung tanganmu ditekan sama kuat.', 'Kalikan 100.000 dengan 0,015.', 'F = P × A\nF = 100.000 Pa × 0,015 m² = 1.500 N')),
    langkah('Naik gunung',
      alat('KeripikGunung', 'Bawa keripiknya naik. Perhatikan tekanan udara dan bungkusnya.', { misi: { teks: 'Cari ketinggian yang tekanan udaranya 80 kPa.', hasil: 'Sekitar 2.000 m. Makin tinggi, makin sedikit udara di atasmu.', P: 80 } }),
      cek('Botol kosong ditutup rapat di puncak gunung, lalu dibawa turun ke pantai. Botolnya…', ['Penyok ke dalam', 'Makin kembung', 'Tidak berubah'], 'Di pantai tekanan luarnya lebih besar daripada udara di dalam botol.', 'Ini kebalikan keripik tadi.')),
    langkah('Rahasia sedotan',
      alat('Sedotan', 'Kuatkan isapan Box sampai minumannya sampai ke mulut.', { misi: { teks: 'Naikkan minumannya 20 cm.', hasil: 'Cukup menurunkan tekanan di sedotan 2 kPa. Udara luar yang mendorong minumannya naik.' } }),
      cek('Apa yang mendorong minuman naik di sedotan?', ['Udara luar yang menekan permukaan minuman', 'Mulut yang menarik airnya', 'Sedotannya'], 'Mengisap hanya menurunkan tekanan di dalam sedotan. Sisanya dikerjakan udara luar.', 'Lihat panah hijau di atas permukaan minuman.')),
    langkah('Suntikan tertutup',
      teks('Ujung suntikan ini ditutup, jadi banyaknya udara di dalamnya tetap. Suhunya juga dijaga tetap.'),
      alat('SuntikBoyle', 'Geser volumenya. Perhatikan jarum dan angka P × V.', { misi: { teks: 'Buat tekanannya tepat 200 kPa.', hasil: 'Volumenya 24 mL, separuh dari 48 mL. Tekanannya dari 100 menjadi 200 kPa.', V: 24 } }),
      cek('Volume udaranya jadi seperempat. Tekanannya…', ['Jadi 4 kali lipat', 'Jadi seperempat', 'Tetap'], 'Hasil kali P dan V selalu sama. V mengecil 4 kali, P membesar 4 kali.', 'Ingat, P × V harus tetap.')),
    langkah('Hukum Boyle',
      teks('Pada **suhu tetap**, hasil kali tekanan dan volume gas di ruang tertutup selalu sama.'),
      rumus('P₁ × V₁ = P₂ × V₂', ['P₁', 'tekanan awal', 'atm atau kPa'], ['V₁', 'volume awal', 'L atau mL'], ['P₂', 'tekanan akhir', 'sama dengan P₁'], ['V₂', 'volume akhir', 'sama dengan V₁']),
      contoh('Tabung gas', 'Gas 6 L bertekanan 1,5 atm ditekan sampai 4,5 atm pada suhu tetap. Berapa volumenya sekarang?', [
        ['P₁ × V₁ = P₂ × V₂', '1,5 atm × 6 L = 4,5 atm × V₂'],
        ['V₂ = (P₁ × V₁) / P₂', 'V₂ = (1,5 × 6) / 4,5 = 2 L', 'Tekanannya 3 kali, volumenya sepertiga.']
      ], '2 L'),
      awas('Satuan di kedua ruas harus sama. Kalau V₁ dalam mL, V₂ juga mL.'),
      cekAngka('Udara 80 mL bertekanan 100 kPa ditekan menjadi 25 mL. Berapa tekanannya sekarang?', 320, 'kPa', '100 × 80 / 25 = 320.', 'Kalikan 100 dengan 80, lalu bagi 25.', 'P₂ = (P₁ × V₁) / V₂\nP₂ = (100 × 80) / 25 = 320 kPa')),
    langkah('Udara di atas air',
      teks('Penyelam ditekan oleh airnya **dan** oleh udara di atas air. Tekanan totalnya dijumlahkan.'),
      rumus('P total = P udara + Ph'),
      contoh('Menyelam di waduk', 'Penyelam berada 14 m di bawah permukaan waduk. Tekanan udaranya 100.000 Pa. Berapa tekanan totalnya?', [
        ['Ph = ρ × g × h', 'Ph = 1.000 kg/m³ × 10 N/kg × 14 m = 140.000 Pa'],
        ['P total = P udara + Ph', 'P total = 100.000 Pa + 140.000 Pa = 240.000 Pa']
      ], '240.000 Pa'),
      cekAngka('Berapa tekanan total 6 m di bawah permukaan danau? Tekanan udaranya 100.000 Pa.', 160000, 'Pa', 'Airnya 60.000 Pa, udaranya 100.000 Pa.', 'Hitung tekanan airnya dulu: 1.000 × 10 × 6. Lalu tambah tekanan udara.', 'Ph = 1.000 × 10 × 6 = 60.000 Pa\nP total = 100.000 Pa + 60.000 Pa = 160.000 Pa')),
    langkah('Peta rumus Bab 4',
      tabel([['Dipakai untuk', 'Rumus'], ['Benda padat di lantai', 'P = F / A'], ['Di dalam zat cair', 'Ph = ρ × g × h'], ['Dongkrak hidrolik', 'F₁ / A₁ = F₂ / A₂'], ['Benda yang tercelup', 'FA = ρ × g × V'], ['Gas di ruang tertutup', 'P₁ × V₁ = P₂ × V₂']]),
      cek('Soal menyebut volume pompa mengecil dan suhunya tetap. Rumus yang dipakai…', ['P₁ × V₁ = P₂ × V₂', 'Ph = ρ × g × h', 'P = F / A'], 'Volume, tekanan gas, dan suhu tetap adalah tanda hukum Boyle.', 'Zatnya gas. Yang berubah volume dan tekanannya.')),
    langkah('Ringkasan',
      catat('Tekanan udara di tepi laut sekitar **100.000 Pa**. Makin tinggi tempatnya, makin kecil.', '**Hukum Boyle**: P₁ × V₁ = P₂ × V₂, pada suhu tetap.', 'Volume separuh, tekanan dua kali lipat.', '**P total = P udara + Ph** untuk benda di dalam air.'))
  ],
  latihan: [
    isi('p5a', 1, 'Gas 9 L bertekanan 2 atm ditekan sampai 3 atm pada suhu tetap. Berapa volumenya sekarang?', 6, 'L', ['atm', 'mL'], 'P₁ × V₁ = P₂ × V₂\nV₂ = (P₁ × V₁) / P₂\nV₂ = (2 × 9) / 3 = 6 L'),
    isi('p5b', 2, 'Udara 90 mL bertekanan 100 kPa ditekan menjadi 36 mL pada suhu tetap. Berapa tekanannya sekarang?', 250, 'kPa', ['mL', 'atm'], 'P₂ = (P₁ × V₁) / V₂\nP₂ = (100 × 90) / 36 = 250 kPa'),
    pg('p5c', 1, 'Naik mobil ke pegunungan, telinga terasa penuh. Penyebabnya adalah…', ['Tekanan udara luar mengecil', 'Tekanan udara luar membesar', 'Udara gunung lebih basah', 'Mobil melaju terlalu cepat'], 'Makin tinggi, tekanan udara luar makin kecil. Udara di dalam telinga tengah masih menekan dengan tekanan semula.'),
    isi('p5d', 2, 'Berapa tekanan total 7 m di bawah permukaan danau? Tekanan udara 100.000 Pa, ρ = 1.000 kg/m³, dan g = 10 N/kg.', 170000, 'Pa', ['N', 'm'], 'Ph = ρ × g × h\nPh = 1.000 × 10 × 7 = 70.000 Pa\nP total = 100.000 Pa + 70.000 Pa = 170.000 Pa'),
    bs('p5e', 1, 'Pada suhu tetap, gas yang volumenya jadi sepertiga tekanannya menjadi 3 kali lipat.', true, 'P₁ × V₁ = P₂ × V₂\nHasil kalinya harus tetap. V dibagi 3, maka P dikali 3.'),
    pg('p5f', 2, 'Pengisap karet menempel di kaca setelah udaranya ditekan keluar. Yang menahannya di kaca adalah…', ['Tekanan udara luar', 'Lem di permukaan karet', 'Gaya gravitasi', 'Tekanan udara di dalam karet'], 'Di balik karet hampir tidak ada udara, jadi tekanannya kecil. Udara luar mendorong karet ke kaca.'),
    isi('p5g', 3, 'Balon berisi udara 6 L pada tekanan 100.000 Pa dibawa menyelam sampai tekanan totalnya 300.000 Pa. Suhunya tetap. Berapa volumenya sekarang?', 2, 'L', ['Pa', 'm'], 'P₁ × V₁ = P₂ × V₂\nV₂ = (P₁ × V₁) / P₂\nV₂ = (100.000 × 6) / 300.000 = 2 L\nTekanannya 3 kali, volumenya sepertiga.'),
    pg('p5h', 2, 'Data udara di suntikan tertutup pada suhu tetap. Nilai x adalah…', ['160', '60', '100', '200'], 'P × V selalu sama: 80 × 60 = 4.800\nx = 4.800 / 30 = 160', { tabel: [['Volume (mL)', '60', '48', '30'], ['Tekanan (kPa)', '80', '100', 'x']], tabelPolos: true }),
    pasang('p5i', 2, 'Hasil kali P × V sebuah gas selalu 24 atm L. Pasangkan volume dengan tekanannya.', [['12 L', '2 atm'], ['8 L', '3 atm'], ['6 L', '4 atm']], 'P = 24 / V\n24 / 12 = 2 atm\n24 / 8 = 3 atm\n24 / 6 = 4 atm'),
    semua('p5j', 1, 'Pilih semua peristiwa yang terjadi karena tekanan udara luar.', ['Pengisap karet menempel di kaca', 'Air tertahan di gelas terbalik yang ditutup kertas'], ['Paku mudah menancap di kayu', 'Kapal besi terapung di laut'], 'Paku memakai luas bidang tekan yang kecil. Kapal memakai gaya apung.'),
    urut('p5k', 1, 'Urutkan dari tekanan udara yang paling besar.', ['Pantai Lampuuk', 'Kota Takengon, sekitar 1.200 m', 'Puncak Seulawah Agam, sekitar 1.800 m', 'Puncak Leuser, di atas 3.000 m'], 'Makin tinggi tempatnya, makin kecil tekanan udaranya.'),
    baru('p5l', 1, r => { const k = r(2, 6), V2 = r(2, 12) * 5, P = pilih(r, [90, 100, 110, 120]); return isi('p5l', 1, `Udara ${V2 * k} mL bertekanan ${P} kPa ditekan menjadi ${V2} mL pada suhu tetap. Berapa tekanannya sekarang?`, P * k, 'kPa', ['mL', 'atm'], `P₂ = (P₁ × V₁) / V₂\nP₂ = (${P} × ${V2 * k}) / ${V2} = ${P * k} kPa`); }),
    baru('p5m', 2, r => { const { P1, V, P2 } = bukan(r, r => ({ P1: r(2, 9), V: r(2, 12), P2: r(1, 8) }), ({ P1, V, P2 }) => P1 === P2 || (P1 * V * 10) % P2 || (V === 3 && P1 === 2) || (V === 2 && P1 === 6) || (V === 5 && P1 === 3)), V2 = P1 * V / P2; return isi('p5m', 2, `Gas ${V} L bertekanan ${P1} atm diubah tekanannya menjadi ${P2} atm pada suhu tetap. Berapa volumenya sekarang?`, V2, 'L', ['atm', 'mL'], `V₂ = (P₁ × V₁) / P₂\nV₂ = (${P1} × ${V}) / ${P2} = ${angka(V2)} L`); }),
    baru('p5n', 3, r => { const h = bukan(r, r => r(3, 28), x => [5, 6, 7, 10, 14].includes(x)); return isi('p5n', 3, `Berapa tekanan total ${h} m di bawah permukaan danau? Tekanan udara 100.000 Pa, ρ = 1.000 kg/m³, dan g = 10 N/kg.`, 1e5 + h * 1e4, 'Pa', ['N', 'm'], `Ph = ρ × g × h\nPh = 1.000 × 10 × ${h} = ${angka(h * 1e4)} Pa\nP total = 100.000 Pa + ${angka(h * 1e4)} Pa = ${angka(1e5 + h * 1e4)} Pa`); })
  ]
};

// ═══ Cek awal dan cek akhir: setara nomor demi nomor, dua soal tiap pertemuan ═══
const soalCek = (p, ...a) => ({ ...pg(...a), p });
const cekAwal = [
  soalCek(1, 'a1', 1, 'Kotak seberat 84 N menekan lantai pada luas 0,07 m². Tekanannya adalah…', ['1.200 Pa', '5,88 Pa', '120 Pa', '84,07 Pa'], 'P = F / A\nP = 84 N / 0,07 m² = 1.200 Pa'),
  soalCek(1, 'a2', 2, 'Gaya 27 N menekan bidang seluas 150 cm². Tekanannya adalah…', ['1.800 Pa', '0,18 Pa', '4.050 Pa', '18 Pa'], 'A = 150 / 10.000 = 0,015 m²\nP = F / A\nP = 27 N / 0,015 m² = 1.800 Pa'),
  soalCek(2, 'a3', 1, 'Tekanan hidrostatik di dasar kolam sedalam 1,8 m adalah… (ρ = 1.000 kg/m³, g = 10 N/kg)', ['18.000 Pa', '1.800 Pa', '180 Pa', '5.556 Pa'], 'Ph = ρ × g × h\nPh = 1.000 kg/m³ × 10 N/kg × 1,8 m = 18.000 Pa'),
  soalCek(2, 'a4', 1, 'Tekanan hidrostatik paling besar ada di…', ['Dasar sumur sempit sedalam 9 m', 'Dasar kolam luas sedalam 3 m', 'Permukaan danau yang sangat luas', 'Dasar ember penuh air'], 'Yang menentukan kedalamannya. Luas permukaannya tidak berpengaruh.'),
  soalCek(3, 'a5', 1, 'Dongkrak memiliki A₁ = 7 cm² dan A₂ = 210 cm². Pengisap kecil ditekan 65 N. Gaya di pengisap besar adalah…', ['1.950 N', '65 N', '455 N', '2,2 N'], 'A₂ / A₁ = 210 cm² / 7 cm² = 30\nF₂ = 65 N × 30 = 1.950 N'),
  soalCek(3, 'a6', 1, 'Tiga tabung berbeda bentuk tersambung di bawah dan diisi air. Permukaan airnya…', ['Sama tinggi di semua tabung', 'Paling tinggi di tabung sempit', 'Paling tinggi di tabung lebar', 'Berbeda di tiap tabung'], 'Itu bejana berhubungan. Permukaan zat cair sejenis selalu sama tinggi.'),
  soalCek(4, 'a7', 1, 'Besi ditimbang 47 N di udara dan 41 N di air. Gaya apungnya adalah…', ['6 N', '88 N', '41 N', '47 N'], 'FA = w udara − w air\nFA = 47 N − 41 N = 6 N'),
  soalCek(4, 'a8', 2, 'Benda bermassa 96 g dan bervolume 120 cm³ dimasukkan ke air (1 g/cm³). Benda itu…', ['Terapung', 'Tenggelam', 'Melayang', 'Mula-mula melayang, lalu tenggelam'], 'ρ = m / V\nρ = 96 g / 120 cm³ = 0,8 g/cm³\nLebih kecil daripada air, jadi terapung.'),
  soalCek(5, 'a9', 1, 'Gas 10 L bertekanan 3 atm ditekan sampai 5 atm pada suhu tetap. Volumenya menjadi…', ['6 L', '16,7 L', '8 L', '12 L'], 'V₂ = (P₁ × V₁) / P₂\nV₂ = (3 × 10) / 5 = 6 L'),
  soalCek(5, 'a10', 1, 'Tekanan udara di puncak gunung lebih kecil daripada di pantai karena…', ['Udara di atasnya lebih sedikit', 'Suhunya lebih tinggi', 'Anginnya lebih kencang', 'Gunungnya menahan udara'], 'Tekanan udara berasal dari berat udara di atas kita. Makin tinggi, makin sedikit udaranya.')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Peti seberat 96 N menekan lantai pada luas 0,06 m². Tekanannya adalah…', ['1.600 Pa', '5,76 Pa', '160 Pa', '96,06 Pa'], 'P = F / A\nP = 96 N / 0,06 m² = 1.600 Pa'),
  soalCek(1, 'b2', 2, 'Gaya 39 N menekan bidang seluas 130 cm². Tekanannya adalah…', ['3.000 Pa', '0,3 Pa', '5.070 Pa', '30 Pa'], 'A = 130 / 10.000 = 0,013 m²\nP = F / A\nP = 39 N / 0,013 m² = 3.000 Pa'),
  soalCek(2, 'b3', 1, 'Tekanan hidrostatik di dasar kolam sedalam 2,2 m adalah… (ρ = 1.000 kg/m³, g = 10 N/kg)', ['22.000 Pa', '2.200 Pa', '220 Pa', '4.545 Pa'], 'Ph = ρ × g × h\nPh = 1.000 kg/m³ × 10 N/kg × 2,2 m = 22.000 Pa'),
  soalCek(2, 'b4', 1, 'Tekanan hidrostatik paling kecil ada di…', ['Dasar kolam luas sedalam 1 m', 'Dasar sumur sempit sedalam 6 m', 'Dasar tangki sedalam 4 m', 'Dasar danau sedalam 12 m'], 'Yang menentukan kedalamannya. Kolam itu paling dangkal walaupun paling luas.'),
  soalCek(3, 'b5', 1, 'Dongkrak memiliki A₁ = 6 cm² dan A₂ = 270 cm². Pengisap kecil ditekan 40 N. Gaya di pengisap besar adalah…', ['1.800 N', '40 N', '240 N', '0,9 N'], 'A₂ / A₁ = 270 cm² / 6 cm² = 45\nF₂ = 40 N × 45 = 1.800 N'),
  soalCek(3, 'b6', 1, 'Air di badan ceret setinggi 12 cm. Air di ceratnya setinggi…', ['12 cm', 'Lebih dari 12 cm karena ceratnya sempit', 'Kurang dari 12 cm karena ceratnya sempit', '0 cm'], 'Badan dan cerat tersambung di bawah. Permukaan airnya selalu sama tinggi.'),
  soalCek(4, 'b7', 1, 'Tembaga ditimbang 53 N di udara dan 46 N di air. Gaya apungnya adalah…', ['7 N', '99 N', '46 N', '53 N'], 'FA = w udara − w air\nFA = 53 N − 46 N = 7 N'),
  soalCek(4, 'b8', 2, 'Benda bermassa 210 g dan bervolume 140 cm³ dimasukkan ke air (1 g/cm³). Benda itu…', ['Tenggelam', 'Terapung', 'Melayang', 'Mula-mula tenggelam, lalu terapung'], 'ρ = m / V\nρ = 210 g / 140 cm³ = 1,5 g/cm³\nLebih besar daripada air, jadi tenggelam.'),
  soalCek(5, 'b9', 1, 'Gas 15 L bertekanan 2 atm ditekan sampai 6 atm pada suhu tetap. Volumenya menjadi…', ['5 L', '45 L', '11 L', '19 L'], 'V₂ = (P₁ × V₁) / P₂\nV₂ = (2 × 15) / 6 = 5 L'),
  soalCek(5, 'b10', 1, 'Pesawat terbang tinggi harus mengatur tekanan udara di kabinnya karena udara di luar…', ['Tekanannya jauh lebih kecil', 'Tekanannya jauh lebih besar', 'Terlalu lembap', 'Terlalu berat'], 'Makin tinggi, makin sedikit udara di atasnya, jadi tekanannya makin kecil.')
];

// ═══ Kartu ingat (ditambahkan di belakang 10 kartu topik tekanan) ═══
const kartu = [
  ['Satuan tekanan', 'Pascal. 1 Pa sama dengan gaya 1 N pada luas 1 m².'],
  ['cm² ke m²', 'Dibagi 10.000. Contoh: 250 cm² = 0,025 m².'],
  ['Luas jadi separuh', 'Tekanannya 2 kali lipat, kalau gayanya tetap.'],
  ['Meja berkaki empat', 'Luas bidang tekannya 4 kali luas satu kaki.'],
  ['Mencari gaya dari tekanan', 'F = P × A. Contoh: 3.500 Pa × 0,06 m² = 210 N.'],
  ['h pada tekanan hidrostatik', 'Kedalaman dari permukaan, bukan ketinggian dari dasar.'],
  ['Turun 1 m di air tawar', 'Tekanan hidrostatiknya bertambah 10.000 Pa.'],
  ['Lebar wadah', 'Tidak memengaruhi tekanan hidrostatik di dasarnya.'],
  ['Mencari kedalaman', 'h = Ph / (ρ × g). Contoh: 45.000 / 10.000 = 4,5 m.'],
  ['Untung gaya, rugi jarak', 'Gaya 40 kali lipat berarti pengisap kecil turun 40 kali lebih jauh.'],
  ['Udara di selang rem', 'Udara mudah dimampatkan, jadi remnya terasa kosong.'],
  ['Minyak dan air di selang U', 'Permukaan minyak lebih tinggi, karena massa jenisnya lebih kecil.'],
  ['ρ pada gaya apung', 'Massa jenis zat cairnya, bukan bendanya.'],
  ['Benda ditimbang di air', 'Massanya tetap. Bacaan neracanya berkurang sebesar gaya apung.'],
  ['Melayang', 'Massa jenis benda sama dengan massa jenis zat cairnya.'],
  ['Kapal besi', 'Berongga, jadi massa jenis rata-ratanya lebih kecil daripada air.'],
  ['1 L dalam m³', '0,001 m³. Gaya apungnya di air 10 N.'],
  ['Tekanan udara di tepi laut', 'Sekitar 100.000 Pa, sama dengan 100 kPa.'],
  ['Volume gas jadi separuh', 'Pada suhu tetap, tekanannya 2 kali lipat.'],
  ['Tekanan total di dalam air', 'P udara + Ph. Di kedalaman 6 m: 100.000 + 60.000 = 160.000 Pa.']
];

// ═══ Tanya Bot: pertanyaan yang paling sering. Pilihan pertama selalu yang benar, urutannya diacak saat ditampilkan ═══
const tanya = [
  { tanya: 'Apa bedanya gaya dan tekanan?', alur: [
    { bot: 'Tekan lenganmu dengan telapak tangan, lalu dengan ujung kuku, sama kuatnya. Mana yang lebih sakit?', opsi: ['Ujung kuku', 'Telapak tangan'], ya: 'Padahal gayanya sama.', tidak: 'Coba sungguhan, pelan-pelan saja.' },
    { bot: 'Yang berbeda apanya?', opsi: ['Luas yang menekan', 'Besar gayanya'], ya: 'Luas kecil membuat tekanannya besar.', tidak: 'Tadi kamu menekan sama kuat.' }
  ], tutup: 'Gaya adalah seberapa kuat dorongannya, satuannya N. Tekanan adalah gaya untuk tiap satuan luas, satuannya Pa.' },
  { tanya: 'Kenapa cm² ke m² dibagi 10.000, bukan 100?', alur: [
    { bot: 'Bayangkan ubin 1 m × 1 m. Panjang satu sisinya berapa cm?', opsi: ['100 cm', '10.000 cm'], ya: 'Betul.', tidak: 'Itu luasnya. Sisinya saja 1 m.' },
    { bot: 'Jadi luas ubin itu 100 cm × 100 cm, sama dengan…', opsi: ['10.000 cm²', '200 cm²', '100 cm²'], ya: 'Nah, itu 1 m².', tidak: 'Dikali, bukan dijumlahkan.' }
  ], tutup: 'Luas punya dua sisi, dan masing-masing berubah 100 kali. 100 × 100 = 10.000.' },
  { tanya: 'Kenapa lebar kolam tidak memengaruhi tekanan?', alur: [
    { bot: 'Ingat tiga wadah tadi. Tinggi airnya sama, bentuknya beda. Jarumnya bagaimana?', opsi: ['Menunjuk angka yang sama', 'Berbeda-beda'], ya: 'Betul.', tidak: 'Buka lagi alatnya di pertemuan 2.' },
    { bot: 'Tekanan adalah gaya tiap satuan luas. Kolam yang lebih lebar airnya lebih berat, tetapi alasnya juga…', opsi: ['Lebih luas', 'Lebih sempit'], ya: 'Jadi hasil baginya tetap.', tidak: 'Kolamnya lebih lebar, kan?' }
  ], tutup: 'Air di kolam lebar memang lebih berat, tetapi ditahan alas yang lebih luas. Yang tersisa di rumus hanya ρ, g, dan h.' },
  { tanya: 'Dari mana gaya besar pada dongkrak?', alur: [
    { bot: 'Tekanan di pengisap kecil 200 N tiap 1 cm². Oli meneruskannya. Di pengisap besar, tiap 1 cm² menerima…', opsi: ['200 N juga', 'Lebih kecil'], ya: 'Itu hukum Pascal.', tidak: 'Tekanannya diteruskan sama besar.' },
    { bot: 'Pengisap besarnya 50 cm². Jadi gaya seluruhnya…', opsi: ['200 N × 50', '200 N / 50'], ya: '10.000 N.', tidak: 'Setiap cm² mendorong 200 N. Semuanya dijumlahkan.' }
  ], tutup: 'Oli tidak menciptakan gaya. Tekanan yang sama bekerja pada luas yang lebih besar, dan bayarannya pengisap kecil harus turun lebih jauh.' },
  { tanya: 'Kenapa batu terasa ringan di air?', alur: [
    { bot: 'Air menekan batu dari segala arah. Bagian bawah batu lebih dalam daripada bagian atasnya. Tekanan yang lebih besar ada di…', opsi: ['Bagian bawah', 'Bagian atas'], ya: 'Makin dalam makin besar.', tidak: 'Ingat Ph = ρ × g × h.' },
    { bot: 'Dorongan dari bawah lebih besar daripada dari atas. Hasilnya batu terdorong ke…', opsi: ['Atas', 'Bawah'], ya: 'Itulah gaya apung.', tidak: 'Dorongan dari bawah arahnya ke mana?' }
  ], tutup: 'Gaya apung adalah selisih dorongan air dari bawah dan dari atas. Massa batunya tetap.' },
  { tanya: 'ρ di rumus gaya apung itu ρ apa?', alur: [
    { bot: 'Gaya apung sama dengan berat zat cair yang didesak. Jadi massa jenis yang dipakai milik…', opsi: ['Zat cairnya', 'Bendanya'], ya: 'Betul.', tidak: 'Yang ditimbang zat cair yang tersingkir.' },
    { bot: 'Kelereng kaca dan kelereng besi volumenya sama, dua-duanya tercelup di air. Gaya apungnya…', opsi: ['Sama besar', 'Lebih besar pada besi'], ya: 'Volume dan zat cairnya sama.', tidak: 'Lihat rumusnya. Adakah massa jenis besi di sana?' }
  ], tutup: 'FA = ρ × g × V memakai ρ zat cair. ρ benda baru dipakai saat menentukan terapung atau tenggelam.' },
  { tanya: 'Makin dalam benda tenggelam, gaya apungnya makin besar?', alur: [
    { bot: 'Batu sudah tercelup seluruhnya, lalu diturunkan 1 m lagi. Volume yang tercelup…', opsi: ['Tetap', 'Bertambah'], ya: 'Batunya tidak membesar.', tidak: 'Seluruh batunya sudah di dalam air.' },
    { bot: 'FA = ρ × g × V. Adakah kedalaman di rumus itu?', opsi: ['Tidak ada', 'Ada'], ya: 'Jadi gaya apungnya tetap.', tidak: 'h ada di rumus tekanan hidrostatik, bukan di sini.' }
  ], tutup: 'Tekanannya memang bertambah, tetapi di atas dan di bawah batu bertambah sama banyak. Selisihnya tetap.' },
  { tanya: 'Kenapa kapal besi tidak tenggelam?', alur: [
    { bot: 'Plastisin 120 g digulung jadi bola tenggelam. Dibentuk perahu terapung. Massanya berubah?', opsi: ['Tidak', 'Ya'], ya: 'Tetap 120 g.', tidak: 'Plastisinnya itu-itu juga.' },
    { bot: 'Yang membesar adalah…', opsi: ['Volumenya, termasuk rongga', 'Beratnya'], ya: 'Karena itu massa jenis rata-ratanya mengecil.', tidak: 'Lihat ruang kosong di dalam perahunya.' }
  ], tutup: 'Yang dibandingkan dengan air bukan besinya, tetapi kapal seluruhnya beserta udara di dalamnya.' },
  { tanya: 'Udara menekan 100.000 Pa. Kenapa kita tidak remuk?', alur: [
    { bot: 'Udara menekan punggung tanganmu dari atas. Telapak tanganmu ditekan dari mana?', opsi: ['Dari bawah, sama kuat', 'Tidak ditekan'], ya: 'Keduanya saling mengimbangi.', tidak: 'Di bawah tanganmu juga ada udara.' },
    { bot: 'Di dalam tubuhmu juga ada udara dan cairan. Tekanannya ke arah…', opsi: ['Luar', 'Dalam saja'], ya: 'Jadi seimbang dengan luar.', tidak: 'Zat menekan ke segala arah.' }
  ], tutup: 'Tekanannya seimbang dari segala arah. Kita baru merasakannya saat tidak seimbang, misalnya telinga yang penuh di pegunungan.' },
  { tanya: 'Boyle itu dikali atau dibagi?', alur: [
    { bot: 'Udara 60 mL bertekanan 100 kPa ditekan jadi 20 mL. Udaranya jadi lebih sesak. Tekanannya…', opsi: ['Naik', 'Turun'], ya: 'Betul.', tidak: 'Ruangnya lebih sempit, tumbukannya lebih sering.' },
    { bot: 'Volumenya jadi sepertiga. Tekanannya berapa kali?', opsi: ['3 kali', 'Sepertiga'], ya: '300 kPa.', tidak: 'Hasil kali P dan V harus tetap.' }
  ], tutup: 'Tentukan arahnya dulu: volume turun, tekanan naik. Lalu P₂ = (P₁ × V₁) / V₂. Periksa: 100 × 60 = 6.000 dan 300 × 20 = 6.000.' }
];

export default {
  id: 'ipa8-4', pertemuan: [P1, P2, P3, P4, P5], cekAwal, cekAkhir, kartu, tanya,
  alat: { PasirTekan, BataTiga, Pilah, SelamDalam, BotolBocor, BentukWadah, Dongkrak, SelangU, CelupPegas, TelurGaram, PerahuPlastisin, KeripikGunung, Sedotan, SuntikBoyle }
};
