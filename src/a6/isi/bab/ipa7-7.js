// IPA VII, Bab 7: Bumi dan Tata Surya. Isi permanen untuk siswa: materi enam pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Angkanya sengaja berbeda dari tugas T1 sampai T4 dan dari ulangan. Alat uji/isi-bab.mjs memeriksa hitungan dan kemiripannya.
import { FaseBulan, LamaSiang, LombaRevolusi, PutarBumi, RumahKaca, SegarisGerhana, SkalaLapangan, UkuranPlanet } from '../../alat/langit';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, gambar, gambarGrafik, grafik, ingat, isi, lab, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const jam = m => { const x = ((Math.round(m) % 1440) + 1440) % 1440; return `${String(Math.floor(x / 60)).padStart(2, '0')}.${String(x % 60).padStart(2, '0')}`; };

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 14, tujuan: ['Mengubah satuan astronomi ke kilometer', 'Membandingkan ukuran dan jarak planet'],
  langkah: [
    langkah('Tiket ke Jupiter',
      bicara(['box', 'Aku mau liburan ke Jupiter naik pesawat. Besok pulang!', 'senang'], ['bot', 'Pesawat 900 km/jam perlu lebih dari 70 tahun untuk sampai ke sana.']),
      cek('Mengapa perjalanan ke Jupiter sangat lama?', ['Jaraknya ratusan juta kilometer', 'Jupiter terus menjauh dengan cepat', 'Pesawatnya tidak punya sayap'], 'Jarak di tata surya sangat besar. Karena itu ilmuwan memakai satuan khusus.', 'Bandingkan dengan Banda Aceh ke Jakarta, sekitar 1.800 km.')),
    langkah('Delapan planet',
      alat('UkuranPlanet', 'Geser planetnya. Ukurannya digambar dengan skala yang sama.', { misi: { teks: 'Cari planet yang ukurannya hampir sama dengan Bumi.', hasil: 'Venus. Diameternya 12.100 km, Bumi 12.700 km.', i: 1 } }),
      ingat('Urutan dari Matahari: **Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus**.')),
    langkah('Planet dalam dan planet luar',
      banding(['Planet dalam', 'petrol', 'Merkurius, Venus, Bumi, Mars', '**Kecil** dan **berbatu**', 'Permukaannya padat'], ['Planet luar', 'amber', 'Jupiter, Saturnus, Uranus, Neptunus', '**Sangat besar**', 'Sebagian besar **gas dan es**']),
      cek('Wahana mendarat dengan roda di Mars, tetapi tidak bisa mendarat di Jupiter karena…', ['Jupiter tidak punya permukaan padat', 'Jupiter terlalu kecil', 'Jupiter terlalu dekat dengan Matahari'], 'Jupiter sebagian besar gas. Tidak ada tanah untuk dipijak.', 'Tersusun dari apa planet-planet luar?')),
    langkah('Satuan astronomi',
      teks('Menulis 778.000.000 km berkali-kali melelahkan. Karena itu dipakai **satuan astronomi (SA)**. **1 SA** adalah jarak rata-rata Bumi ke Matahari, kira-kira **150 juta km**.'),
      rumus('jarak (km) = jarak (SA) × 150 juta km'),
      contoh('Merkurius', 'Merkurius berjarak 0,39 SA dari Matahari. Berapa juta km?', [['jarak (km) = jarak (SA) × 150 juta km', 'jarak = 0,39 × 150 juta km = 58,5 juta km']], '58,5 juta km'),
      cekAngka('Asteroid Ceres berjarak 2,8 SA dari Matahari. Berapa juta km?', 420, 'juta km', '2,8 × 150 = 420 juta km.', 'Kalikan 2,8 dengan 150.', 'jarak (km) = jarak (SA) × 150 juta km\njarak = 2,8 × 150 juta km = 420 juta km')),
    langkah('Dari km kembali ke SA',
      contoh('Sebuah komet', 'Sebuah komet berada 675 juta km dari Matahari. Berapa SA?', [['jarak (SA) = jarak (km) / 150 juta km', 'jarak = 675 / 150 = 4,5 SA', 'Kebalikan dari dikali 150 juta km.']], '4,5 SA'),
      cek('Jarak sebuah benda 90 juta km. Dalam SA jaraknya…', ['0,6 SA', '1,7 SA', '60 SA'], '90 / 150 = 0,6 SA. Lebih dekat ke Matahari daripada Bumi.', '90 juta km lebih kecil dari 150 juta km, jadi hasilnya harus kurang dari 1 SA.')),
    langkah('Berapa kali lebih besar?',
      rumus('perbandingan = diameter planet / diameter Bumi'),
      contoh('Neptunus', 'Diameter Neptunus 49.200 km, Bumi 12.700 km. Berapa kali diameter Bumi?', [['perbandingan = diameter planet / diameter Bumi', 'perbandingan = 49.200 / 12.700 ≈ 3,9 kali', 'Dibulatkan satu angka di belakang koma.']], 'Kira-kira 3,9 kali'),
      awas('**11 kali diameternya** tidak berarti isinya 11 kali. Di dalam Jupiter muat lebih dari 1.000 Bumi.'),
      cekAngka('Diameter Uranus 50.700 km, diameter Merkurius 4.900 km. Berapa selisihnya?', 45800, 'km', '50.700 − 4.900 = 45.800 km.', 'Kurangkan diameter yang besar dengan yang kecil.', 'selisih = 50.700 km − 4.900 km = 45.800 km')),
    langkah('Ringkasan',
      catat('**1 SA** = jarak rata-rata Bumi ke Matahari, kira-kira **150 juta km**.', '**jarak (km) = jarak (SA) × 150 juta km**', 'Planet dalam: kecil, berbatu. Planet luar: sangat besar, sebagian besar gas dan es.', 'Terbesar Jupiter, terkecil Merkurius. Venus hampir sama besar dengan Bumi.'))
  ],
  latihan: [
    urut('p1a', 1, 'Urutkan dari yang paling dekat dengan Matahari.', ['Venus', 'Mars', 'Saturnus', 'Neptunus'], 'Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus.'),
    isi('p1b', 1, 'Sebuah asteroid berjarak 2,2 SA dari Matahari. Berapa juta km?', 330, 'juta km', ['SA', 'km'], 'jarak (km) = jarak (SA) × 150 juta km\njarak = 2,2 × 150 juta km = 330 juta km'),
    pg('p1c', 1, 'Planet yang terdiri atas batuan dan permukaannya padat adalah…', ['Mars', 'Uranus', 'Saturnus', 'Jupiter'], 'Merkurius, Venus, Bumi, dan Mars termasuk planet dalam yang berbatu.'),
    bs('p1d', 1, 'Planet yang jaraknya kurang dari 1 SA lebih dekat ke Matahari daripada Bumi.', true, 'Bumi berjarak 1 SA. Merkurius dan Venus kurang dari 1 SA.'),
    isi('p1e', 1, 'Pluto rata-rata berjarak 39,5 SA dari Matahari. Berapa juta km?', 5925, 'juta km', ['SA', 'km'], 'jarak (km) = jarak (SA) × 150 juta km\njarak = 39,5 × 150 juta km = 5.925 juta km'),
    pg('p1f', 2, 'Sebuah wahana berada 1.050 juta km dari Matahari. Letaknya di antara orbit…', ['Jupiter dan Saturnus', 'Mars dan Jupiter', 'Saturnus dan Uranus', 'Bumi dan Mars'], 'jarak (SA) = jarak (km) / 150 juta km\njarak = 1.050 / 150 = 7 SA\nJupiter 5,2 SA dan Saturnus 9,5 SA, jadi di antara keduanya.'),
    pasang('p1g', 1, 'Pasangkan planet dengan keterangannya.', [['Jupiter', 'paling besar'], ['Merkurius', 'paling dekat dengan Matahari'], ['Neptunus', 'paling jauh dari Matahari'], ['Venus', 'hampir sama besar dengan Bumi']], 'Merkurius juga planet yang paling kecil.'),
    pg('p1h', 2, 'Diameter Venus 12.100 km dan Merkurius 4.900 km. Diameter Venus kira-kira…', ['2,5 kali diameter Merkurius', '4 kali diameter Merkurius', '7,2 kali diameter Merkurius', 'Sama dengan Merkurius'], 'perbandingan = 12.100 / 4.900 ≈ 2,5 kali\nDibulatkan satu angka di belakang koma.'),
    semua('p1i', 2, 'Pilih semua yang termasuk planet luar.', ['Uranus', 'Saturnus', 'Neptunus'], ['Venus', 'Mars'], 'Planet luar: Jupiter, Saturnus, Uranus, Neptunus.'),
    isi('p1j', 3, 'Cahaya menempuh 1 SA dalam 8,3 menit. Berapa menit cahaya Matahari sampai ke planet yang berjarak 6 SA?', 49.8, 'menit', ['jam', 'SA'], 'waktu = jarak × 8,3 menit\nwaktu = 6 × 8,3 menit = 49,8 menit'),
    pg('p1k', 3, 'Kalau Bumi digambar sebesar kelereng berdiameter 1 cm, Jupiter kira-kira sebesar…', ['Bola voli kecil, 11 cm', 'Kelereng besar, 2 cm', 'Rumah, 11 m', 'Biji jagung, 5 mm'], 'perbandingan = 140.000 / 12.700 ≈ 11 kali\nDibulatkan ke bilangan bulat. Jadi 11 × 1 cm = 11 cm.'),
    baru('p1l', 1, r => { const d = pilih(r, [1.2, 1.4, 1.8, 2.4, 2.6, 3.2, 3.6, 4.2, 6.4, 7.4, 8.2, 12.6]); return isi('p1l', 1, `Sebuah komet berada ${angka(d)} SA dari Matahari. Berapa juta km?`, Math.round(d * 150), 'juta km', ['SA', 'km'], `jarak (km) = jarak (SA) × 150 juta km\njarak = ${angka(d)} × 150 juta km = ${angka(Math.round(d * 150))} juta km`); }),
    baru('p1m', 2, r => { const d = pilih(r, [0.4, 0.8, 1.6, 2.2, 3.4, 4.4, 6.2, 7.8, 11.4, 14.2]); return isi('p1m', 2, `Sebuah wahana berada ${angka(Math.round(d * 150))} juta km dari Matahari. Berapa SA?`, d, 'SA', ['juta km', 'km'], `jarak (SA) = jarak (km) / 150 juta km\njarak = ${angka(Math.round(d * 150))} / 150 = ${angka(d)} SA`); }),
    baru('p1n', 2, r => { const P = [['Merkurius', 4900], ['Venus', 12100], ['Mars', 6800], ['Saturnus', 116000], ['Uranus', 50700], ['Neptunus', 49200]], a = r(0, 5), b = (a + r(1, 5)) % 6, [x, y] = P[a][1] > P[b][1] ? [P[a], P[b]] : [P[b], P[a]]; return isi('p1n', 2, `Diameter ${x[0]} ${angka(x[1])} km dan ${y[0]} ${angka(y[1])} km. Berapa selisihnya?`, x[1] - y[1], 'km', ['SA', 'kali'], `selisih = ${angka(x[1])} km − ${angka(y[1])} km = ${angka(x[1] - y[1])} km`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 14, tujuan: ['Menghitung jarak planet pada model berskala', 'Menemukan pola jarak dan periode revolusi'],
  langkah: [
    langkah('Bendera di lapangan',
      bicara(['bot', 'Matahari di ujung lapangan. 1 SA kita jadikan 10 m.'], ['box', 'Mars dekat! Jupiter lumayan. Neptunus… hah, di luar pagar sekolah?', 'sedih']),
      cek('Dengan skala 1 SA = 10 m, Neptunus yang berjarak 30,1 SA diletakkan…', ['301 m dari Matahari', '30,1 m dari Matahari', '40,1 m dari Matahari'], 'Lebih jauh dari tiga lapangan bola.', 'Tiap 1 SA menjadi 10 m. Jadi 30,1 SA menjadi berapa?')),
    langkah('Memilih skala',
      alat('SkalaLapangan', 'Panjang lapangannya 100 m. Ubah skalanya dan lihat planet mana yang masih muat.', { misi: { teks: 'Cari skala terbesar yang membuat kedelapan planet muat.', hasil: '1 SA = 3 m. Neptunus di 90,3 m. Kalau 4 m, sudah di luar lapangan.', s: 3 } }),
      rumus('jarak pada model = jarak (SA) × skala')),
    langkah('Hitung sendiri',
      contoh('Model di koridor', 'Koridor sekolah panjangnya 24 m. Skalanya 1 SA = 2,5 m. Di mana letak Saturnus yang berjarak 9,5 SA?', [['jarak pada model = jarak (SA) × skala', 'jarak pada model = 9,5 × 2,5 m = 23,75 m', 'Hampir di ujung koridor.']], '23,75 m dari Matahari'),
      cekAngka('Dengan skala 1 SA = 6 m, di mana letak Jupiter yang berjarak 5,2 SA?', 31.2, 'm', '5,2 × 6 = 31,2 m.', 'Kalikan jaraknya dalam SA dengan 6 m.', 'jarak pada model = jarak (SA) × skala\njarak pada model = 5,2 × 6 m = 31,2 m')),
    langkah('Kenapa gambar di buku menipu?',
      teks('Di buku, planet-planet digambar berdekatan supaya **muat di satu halaman**. Kalau jaraknya berskala, planetnya menjadi titik yang tidak terlihat.'),
      cek('Gambar tata surya yang jarak dan ukurannya berskala sekaligus sulit dibuat karena…', ['Jaraknya jauh lebih besar daripada ukuran planetnya', 'Planetnya terlalu banyak', 'Warna planetnya berbeda-beda'], 'Jarak Bumi ke Matahari lebih dari 11.000 kali diameter Bumi.', 'Bandingkan 150 juta km dengan 12.700 km.')),
    langkah('Satu putaran',
      alat('LombaRevolusi', 'Jalankan waktunya. Angkanya menunjukkan sudah berapa kali tiap planet berputar.', { misi: { teks: 'Tunggu sampai Jupiter selesai satu putaran.', hasil: 'Jupiter perlu 11,9 tahun. Merkurius sudah berputar hampir 50 kali.' } }),
      teks('Lama satu putaran mengelilingi Matahari disebut **periode revolusi**. Satu tahun Bumi adalah periode revolusi Bumi.')),
    langkah('Polanya',
      tabel([['Planet', 'Jarak (SA)', 'Periode (tahun)'], ['Venus', '0,72', '0,62'], ['Mars', '1,52', '1,88'], ['Saturnus', '9,5', '29,5'], ['Uranus', '19,2', '84']]),
      grafik({ x: 'jarak (SA)', y: 'periode (tahun)', xMaks: 20, yMaks: 90, xTiap: 5, yTiap: 30, garis: [{ p: [[0, 0], [1, 1], [1.52, 1.88], [5.2, 11.9], [9.5, 29.5], [14, 52.4], [19.2, 84]], w: 'petrol' }], label: 'Periode revolusi naik makin curam saat jaraknya bertambah' }),
      cek('Dari Saturnus ke Uranus, jaraknya menjadi sekitar 2 kali. Periodenya menjadi…', ['Hampir 3 kali', 'Tepat 2 kali', 'Separuh'], 'Dari 29,5 menjadi 84 tahun. Karena itu garisnya melengkung ke atas, bukan lurus.', 'Bandingkan 29,5 dengan 84.')),
    langkah('Umurmu di planet lain',
      rumus('umur planet = umur Bumi / periode planet'),
      contoh('Ulang tahun di Venus', 'Aulia berumur 12,4 tahun. Satu tahun Venus 0,62 tahun Bumi. Berapa umurnya di Venus?', [['umur planet = umur Bumi / periode planet', 'umur di Venus = 12,4 / 0,62 = 20 tahun Venus', 'Setahun di Venus lebih singkat, jadi angkanya lebih besar.']], '20 tahun Venus'),
      cekAngka('Kakek berumur 84 tahun. Satu tahun Uranus 84 tahun Bumi. Berapa umurnya di Uranus?', 1, 'tahun', 'Baru satu tahun Uranus.', 'Bagi umurnya dengan periode Uranus.', 'umur planet = umur Bumi / periode planet\numur di Uranus = 84 / 84 = 1 tahun Uranus')),
    langkah('Ringkasan',
      catat('**jarak pada model = jarak (SA) × skala**', 'Planet dalam berdesakan, planet luar sangat berjauhan.', '**Periode revolusi** = lama satu putaran mengelilingi Matahari. Makin jauh, makin lama, dan naiknya makin curam.', '**umur planet = umur Bumi / periode planet**'))
  ],
  latihan: [
    isi('p2a', 1, 'Pada model dengan skala 1 SA = 8 cm, berapa jarak Saturnus (9,5 SA) dari Matahari?', 76, 'cm', ['SA', 'm'], 'jarak pada model = jarak (SA) × skala\njarak pada model = 9,5 × 8 cm = 76 cm'),
    pg('p2b', 1, 'Planet yang paling cepat menyelesaikan satu revolusi adalah…', ['Merkurius', 'Venus', 'Bumi', 'Jupiter'], 'Merkurius paling dekat dengan Matahari, periodenya hanya 0,24 tahun Bumi, kira-kira 88 hari.'),
    bs('p2c', 1, 'Satu tahun di Mars lebih lama daripada satu tahun di Bumi.', true, 'Mars lebih jauh dari Matahari. Periodenya 1,88 tahun Bumi.'),
    isi('p2d', 2, 'Kertas karton panjangnya 62 cm. Skala terbesar supaya Neptunus (dibulatkan 31 SA) masih muat adalah 1 SA = … cm', 2, 'cm', ['SA', 'm'], 'skala = panjang kertas / jarak terjauh\nskala = 62 cm / 31 = 2 cm\nJadi 1 SA = 2 cm.'),
    pg('p2e', 2, 'Skala 1 SA = 5 m. Selisih letak Uranus (19,2 SA) dan Saturnus (9,5 SA) pada model…', ['48,5 m', '9,7 m', '143,5 m', '96 m'], 'selisih jarak = 19,2 SA − 9,5 SA = 9,7 SA\npada model = 9,7 × 5 m = 48,5 m'),
    isi('p2f', 2, 'Umur Fahri 14,1 tahun Bumi. Satu tahun Mars 1,88 tahun Bumi. Berapa umurnya dalam tahun Mars?', 7.5, 'tahun', ['SA', 'kali'], 'umur planet = umur Bumi / periode planet\numur di Mars = 14,1 / 1,88 = 7,5 tahun Mars'),
    pg('p2g', 2, 'Sebuah planet kerdil berjarak 43 SA dari Matahari. Periodenya paling mungkin…', ['Lebih dari 165 tahun', 'Antara 84 dan 165 tahun', 'Kurang dari 1 tahun', 'Sama dengan Bumi'], 'Neptunus di 30,1 SA perlu 165 tahun. Yang lebih jauh pasti lebih lama.'),
    pasang('p2h', 1, 'Pasangkan planet dengan periode revolusinya.', [['Merkurius', '0,24 tahun'], ['Bumi', '1 tahun'], ['Saturnus', '29,5 tahun'], ['Neptunus', '165 tahun']], 'Makin jauh dari Matahari, makin lama periodenya.'),
    pg('p2i', 2, 'Grafik periode terhadap jarak planet melengkung ke atas. Artinya…', ['Makin jauh, periodenya bertambah makin cepat', 'Periodenya tetap', 'Makin jauh, periodenya berkurang', 'Jarak dan periode tidak berhubungan'], 'Kalau lurus, jarak 2 kali membuat periode 2 kali. Kenyataannya lebih dari 2 kali.'),
    isi('p2j', 3, 'Merkurius berevolusi sekali dalam 88 hari. Berapa putaran yang selesai dalam 616 hari?', 7, 'putaran', ['hari', 'tahun'], 'banyak putaran = lama waktu / periode\nbanyak putaran = 616 / 88 = 7 putaran'),
    pg('p2k', 3, 'Kalau Matahari dibuat berdiameter 11 cm, Bumi hanya 1 mm dan jaraknya sekitar 12 m. Kesimpulannya…', ['Tata surya sebagian besar ruang kosong', 'Bumi menempel pada Matahari', 'Bumi lebih besar dari Matahari', 'Modelnya pasti salah'], 'Titik 1 mm berada 12 m dari bola 11 cm. Di antaranya hampir tidak ada apa-apa.'),
    baru('p2l', 1, r => { const [n, d] = pilih(r, [['Merkurius', .39], ['Venus', .72], ['Mars', 1.52], ['Jupiter', 5.2], ['Saturnus', 9.5], ['Uranus', 19.2], ['Neptunus', 30.1]]), s = pilih(r, [2, 3, 5, 6, 7, 8, 12, 20]), h = Math.round(d * s * 100) / 100; return isi('p2l', 1, `Skala model 1 SA = ${s} m. ${n} berjarak ${angka(d)} SA. Berapa jaraknya pada model?`, h, 'm', ['SA', 'km'], `jarak pada model = jarak (SA) × skala\njarak pada model = ${angka(d)} × ${s} m = ${angka(h, 2)} m`); }),
    baru('p2m', 2, r => { const [n, p] = pilih(r, [['Merkurius', .24], ['Venus', .62], ['Mars', 1.88]]), k = n === 'Mars' ? r(4, 8) : n === 'Venus' ? r(18, 26) : r(45, 60), u = Math.round(p * k * 100) / 100; return isi('p2m', 2, `Seseorang berumur ${angka(u)} tahun Bumi. Satu tahun ${n} ${angka(p)} tahun Bumi. Berapa umurnya dalam tahun ${n}?`, k, 'tahun', ['SA', 'kali'], `umur planet = umur Bumi / periode planet\numur di ${n} = ${angka(u)} / ${angka(p)} = ${k} tahun ${n}`); }),
    baru('p2n', 3, r => { const s = pilih(r, [4, 5, 8, 12]), a = pilih(r, [['Jupiter', 5.2], ['Saturnus', 9.5], ['Uranus', 19.2]]), b = pilih(r, [['Bumi', 1], ['Merkurius', .4], ['Mars', 1.5]]), d = Math.round((a[1] - b[1]) * 10) / 10; return isi('p2n', 3, `Skala model 1 SA = ${s} m. ${a[0]} ${angka(a[1])} SA, ${b[0]} ${angka(b[1])} SA. Berapa jarak antara kedua benderanya kalau segaris?`, Math.round(d * s * 10) / 10, 'm', ['SA', 'km'], `selisih jarak = ${angka(a[1])} SA − ${angka(b[1])} SA = ${angka(d)} SA\npada model = ${angka(d)} × ${s} m = ${angka(Math.round(d * s * 10) / 10)} m`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 15, tujuan: ['Menjelaskan akibat rotasi Bumi', 'Menghitung perbedaan waktu dari zona waktu dan bujur'],
  langkah: [
    langkah('Telepon dini hari',
      bicara(['box', 'Selamat pagi, sepupu! Di sini pukul sembilan!', 'senang'], ['bot', 'Di London masih pukul dua dini hari, Box.']),
      cek('Mengapa jamnya berbeda?', ['Bumi berputar, jadi tidak semua tempat menghadap Matahari bersamaan', 'Jam di London rusak', 'Matahari di London berbeda'], 'Mataharinya sama. Yang bergantian menghadapnya adalah tempat-tempat di Bumi.', 'Saat di sini siang, bagian Bumi di seberang sana menghadap ke mana?')),
    langkah('Putar Buminya',
      alat('PutarBumi', 'Bumi dilihat dari atas kutub utara. Geser jamnya dan perhatikan siapa yang terkena cahaya.', { misi: { teks: 'Buat London tepat tengah malam.', hasil: 'Pukul 07.00 WIB. London 7 jam lebih lambat.', london: 0 } }),
      teks('Bumi berputar pada porosnya dari **barat ke timur**. Gerak ini disebut **rotasi**. Satu putaran 360° memerlukan **24 jam**.')),
    langkah('Akibat rotasi',
      banding(['Akibat rotasi', 'petrol', 'Siang dan malam', 'Matahari tampak bergerak dari timur ke barat', 'Perbedaan waktu'], ['Bukan akibat rotasi', 'karang', 'Pergantian musim', 'Tahun kabisat', 'Fase Bulan']),
      cek('Mengapa Matahari tampak terbit di timur?', ['Bumi berputar ke arah timur', 'Matahari mengelilingi Bumi', 'Bulan mendorong Matahari'], 'Seperti naik mobil: kita maju, pohon di tepi jalan tampak bergerak mundur.', 'Yang bergerak sebenarnya siapa?')),
    langkah('15° setiap jam',
      contoh('Satu jam', 'Bumi berputar 360° dalam 24 jam. Berapa derajat dalam 1 jam?', [['sudut tiap jam = 360° / 24 jam', 'sudut tiap jam = 360° / 24 = 15°']], '15° setiap jam'),
      rumus('selisih waktu = selisih bujur / 15°'),
      cekAngka('Dua kota berselisih bujur 105°. Berapa jam selisih waktunya?', 7, 'jam', '105 / 15 = 7 jam. Itu selisih WIB dengan London.', 'Bagi 105 dengan 15.', 'selisih waktu = selisih bujur / 15°\nselisih waktu = 105 / 15 = 7 jam')),
    langkah('Tiga zona waktu Indonesia',
      tabel([['Zona', 'Banding UTC', 'Contoh kota'], ['WIB', 'UTC+7', 'Banda Aceh, Jakarta'], ['WITA', 'UTC+8', 'Denpasar, Makassar'], ['WIT', 'UTC+9', 'Ambon, Jayapura']]),
      ingat('Ke **timur** waktunya **lebih awal**, jadi **ditambah**. Ke **barat** **dikurangi**.'),
      contoh('Menelepon Manado', 'Pukul 16.20 WIB di Banda Aceh. Pukul berapa di Manado (WITA)?', [['WITA = WIB + 1 jam', 'WITA = 16.20 + 1 jam = 17.20', 'Manado di timur, jadi ditambah.']], '17.20 WITA'),
      cek('Acara di Sorong mulai pukul 21.15 WIT. Di Banda Aceh, kamu menonton pukul…', ['19.15 WIB', '23.15 WIB', '20.15 WIB'], 'WIB 2 jam lebih lambat dari WIT.', 'Banda Aceh di barat. Ditambah atau dikurangi?')),
    langkah('Kalau melewati tengah malam',
      contoh('Paris', 'Pukul 04.00 WIB hari Rabu di Banda Aceh. Pukul berapa di Paris (UTC+1)?', [
        ['selisih = 7 − 1', 'selisih = 7 − 1 = 6 jam', 'Paris di barat, jadi waktunya dikurangi 6 jam.'],
        ['', '04.00 dikurangi 6 jam melewati tengah malam: pukul 22.00', '4 jam mundur sampai 00.00, lalu 2 jam lagi. Harinya masih Selasa.']
      ], 'Pukul 22.00 hari Selasa'),
      cek('Pukul 23.00 WIB hari Senin. Di Merauke (WIT) sudah…', ['Pukul 01.00 hari Selasa', 'Pukul 21.00 hari Senin', 'Pukul 01.00 hari Senin'], '23.00 ditambah 2 jam melewati tengah malam, jadi harinya berganti.', 'Tambahkan 2 jam. Apa yang terjadi sesudah pukul 24.00?')),
    langkah('Ringkasan',
      lab('Putar globe tiga dimensi, ukur laju putarannya, lalu cari jam rapat untuk empat kota.'),
      catat('**Rotasi** = Bumi berputar pada porosnya, dari barat ke timur, sekali dalam 24 jam.', 'Akibatnya: siang dan malam, gerak semu harian Matahari, dan perbedaan waktu.', '**selisih waktu = selisih bujur / 15°**', 'WIB UTC+7, WITA UTC+8, WIT UTC+9. Ke timur ditambah, ke barat dikurangi.'))
  ],
  latihan: [
    pg('p3a', 1, 'Pukul 11.40 WIB di Medan sama dengan pukul … di Kupang (WITA).', ['12.40', '10.40', '13.40', '11.40'], 'WITA = WIB + 1 jam\nWITA = 11.40 + 1 jam = 12.40'),
    isi('p3b', 1, 'Berapa derajat Bumi berputar dalam 7 jam?', 105, '°', [], 'sudut = 15° × banyak jam\nsudut = 15 × 7 = 105°'),
    bs('p3c', 1, 'Matahari terbit lebih dulu di Papua daripada di Aceh.', true, 'Papua di timur. Karena Bumi berputar ke arah timur, wilayah timur lebih dulu menghadap Matahari.'),
    isi('p3d', 1, 'Dua kota berselisih bujur 135°. Berapa jam selisih waktunya?', 9, 'jam', ['°', 'menit'], 'selisih waktu = selisih bujur / 15°\nselisih waktu = 135 / 15 = 9 jam'),
    pg('p3e', 2, 'Pertandingan di Ambon mulai pukul 15.30 WIT. Di Banda Aceh pukul…', ['13.30 WIB', '17.30 WIB', '14.30 WIB', '16.30 WIB'], 'WIB = WIT − 2 jam\nWIB = 15.30 − 2 jam = 13.30'),
    pg('p3f', 2, 'Pukul 05.00 WIB hari Jumat. Di Kairo (UTC+2) pukul…', ['00.00 hari Jumat', '10.00 hari Jumat', '03.00 hari Jumat', '00.00 hari Kamis'], 'selisih = 7 − 2 = 5 jam\nKairo di barat: 05.00 dikurangi 5 jam menjadi 00.00, tepat awal hari Jumat.'),
    semua('p3g', 2, 'Pilih semua akibat rotasi Bumi.', ['Bintang tampak terbit dan terbenam', 'Bayangan tiang bergeser sepanjang hari', 'Jam di Tokyo berbeda dengan di Jakarta'], ['Musim salju di Jepang', 'Purnama setiap bulan'], 'Musim akibat revolusi dan kemiringan sumbu. Purnama akibat Bulan mengelilingi Bumi.'),
    pg('p3h', 2, 'Pesawat berangkat dari Jakarta pukul 08.00 WIB dan tiba di Jayapura pukul 15.00 WIT. Lama terbangnya…', ['5 jam', '7 jam', '9 jam', '2 jam'], '15.00 WIT sama dengan 13.00 WIB.\nlama terbang = 13.00 − 8.00 = 5 jam'),
    urut('p3i', 1, 'Urutkan kota yang lebih dulu mengalami pagi.', ['Jayapura', 'Makassar', 'Banda Aceh', 'London'], 'Yang paling timur lebih dulu. Jayapura, Makassar, Banda Aceh, lalu London.'),
    isi('p3j', 3, 'Bumi berputar 15° dalam 60 menit. Berapa menit untuk berputar 1°?', 4, 'menit', ['jam', '°'], 'waktu tiap derajat = 60 menit / 15\nwaktu tiap derajat = 60 / 15 = 4 menit'),
    pg('p3k', 3, 'Banda Aceh di bujur 95° BT dan Surabaya 113° BT. Keduanya memakai WIB. Matahari terbit di Surabaya kira-kira lebih awal…', ['72 menit', '18 menit', '15 menit', 'Tepat bersamaan'], 'selisih bujur = 113 − 95 = 18°\nTiap 1° sama dengan 4 menit.\nselisih = 18 × 4 = 72 menit\nZona waktunya sama, tetapi Mataharinya tidak terbit bersamaan.'),
    baru('p3l', 1, r => { const [k, z, t] = pilih(r, [['Balikpapan', 'WITA', 1], ['Mataram', 'WITA', 1], ['Ternate', 'WIT', 2], ['Manokwari', 'WIT', 2]]), m = r(6, 20) * 60 + r(1, 5) * 10; return pg('p3l', 1, `Pukul ${jam(m)} WIB di Banda Aceh sama dengan pukul … di ${k} (${z}).`, [jam(m + t * 60), jam(m - t * 60), jam(m + (3 - t) * 60), jam(m)], `${z} ${t} jam lebih awal daripada WIB, jadi ditambah ${t} jam: pukul ${jam(m + t * 60)} ${z}.`); }),
    baru('p3m', 1, r => { const n = r(3, 12); return isi('p3m', 1, `Dua kota berselisih bujur ${n * 15}°. Berapa jam selisih waktunya?`, n, 'jam', ['°', 'menit'], `selisih waktu = selisih bujur / 15°\nselisih waktu = ${n * 15} / 15 = ${n} jam`); }),
    baru('p3n', 2, r => { const [k, u] = pilih(r, [['Mekkah', 3], ['Istanbul', 3], ['Kairo', 2], ['Tokyo', 9], ['Sydney', 10], ['Dubai', 4]]), w = r(9, 15), d = u - 7, h = w + d; return pg('p3n', 2, `Pukul ${jam(w * 60)} WIB (UTC+7). Pukul berapa di ${k} (UTC+${u})?`, [jam(h * 60), jam((w - d) * 60), jam((h + 1) * 60), jam((h - 1) * 60)], `selisih = ${Math.max(u, 7)} − ${Math.min(u, 7)} = ${Math.abs(d)} jam\n${k} di sebelah ${d > 0 ? 'timur, jadi ditambah' : 'barat, jadi dikurangi'}: pukul ${jam(h * 60)}.`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 14, tujuan: ['Menjelaskan akibat revolusi dan kemiringan sumbu Bumi', 'Mengolah data lama siang di berbagai lintang'],
  langkah: [
    langkah('Matahari tengah malam',
      bicara(['box', 'Pukul sepuluh malam di Oslo, kok masih terang?', 'sedih'], ['bot', 'Sekarang bulan Juni, Box. Belahan utara sedang condong ke Matahari.']),
      cek('Di Banda Aceh pada bulan Juni, Matahari terbenam pukul sebelas malam juga?', ['Tidak, tetap sekitar pukul tujuh malam', 'Ya, sama'], 'Dekat khatulistiwa, siangnya selalu sekitar 12 jam. Mari kita lihat datanya.', 'Ingat-ingat waktu magrib di bulan Juni.')),
    langkah('Lama siang sepanjang tahun',
      alat('LamaSiang', 'Pilih kotanya, lalu geser bulannya.', { misi: { teks: 'Cari bulan yang siangnya paling panjang di London.', hasil: 'Juni, 16,6 jam. Di Sydney, Juni justru yang paling pendek.', k: 2, b: 6 } })),
    langkah('Penyebabnya miring, bukan jauh',
      teks('**Revolusi** adalah gerak Bumi mengelilingi Matahari, sekitar **365,25 hari** sekali putaran. Selama itu sumbu Bumi terus **miring 23,5°** ke arah yang sama.'),
      awas('Musim **bukan** karena Bumi mendekat atau menjauh dari Matahari. Bumi justru paling dekat pada bulan **Januari**, saat belahan utara musim dingin.'),
      cek('Kalau musim disebabkan jarak, apa yang seharusnya terjadi?', ['Belahan utara dan selatan mengalami musim yang sama bersamaan', 'Musimnya tetap berlawanan', 'Tidak ada siang dan malam'], 'Kenyataannya saat Jepang bersalju, Australia sedang musim panas. Jadi bukan jaraknya.', 'Kedua belahan itu sama-sama mendekat atau menjauh, kan?')),
    langkah('Musim yang berlawanan',
      tabel([['Bulan', 'Belahan utara', 'Belahan selatan'], ['Juni', 'musim panas', 'musim dingin'], ['September', 'musim gugur', 'musim semi'], ['Desember', 'musim dingin', 'musim panas'], ['Maret', 'musim semi', 'musim gugur']]),
      cek('Tim ekspedisi ingin ke Antartika saat siangnya paling panjang. Bulan yang tepat…', ['Desember', 'Juni', 'September'], 'Antartika di belahan selatan, dan belahan itu condong ke Matahari pada bulan Desember.', 'Antartika ada di belahan mana?')),
    langkah('Makin jauh dari khatulistiwa',
      tabel([['Kota', 'Lintang', 'Juni (jam)', 'Desember (jam)'], ['Singapura', '1° LU', '12,2', '12,1'], ['Mekkah', '21° LU', '13,4', '10,8'], ['Istanbul', '41° LU', '15,1', '9,3'], ['London', '52° LU', '16,6', '7,8']]),
      cekAngka('Berapa selisih lama siang Juni dan Desember di Mekkah?', 2.6, 'jam', '13,4 − 10,8 = 2,6 jam. Di London 8,8 jam.', 'Kurangkan angka Juni dengan angka Desember.', 'selisih = 13,4 jam − 10,8 jam = 2,6 jam'),
      teks('Makin besar lintangnya, makin besar selisihnya. Di Indonesia selisihnya kecil, jadi kita tidak punya empat musim.')),
    langkah('Tahun kabisat',
      contoh('Sisa seperempat hari', 'Satu revolusi 365,25 hari, kalender biasa 365 hari. Berapa hari tertinggal dalam 4 tahun?', [['tertinggal = 0,25 hari × 4', 'tertinggal = 0,25 × 4 = 1 hari', 'Karena itu ditambah tanggal 29 Februari setiap 4 tahun.']], '1 hari setiap 4 tahun'),
      cek('Tahun berikut yang termasuk kabisat adalah…', ['2028', '2027', '2030'], '2028 habis dibagi 4. Februari 2028 punya 29 hari.', 'Bagi tahunnya dengan 4. Mana yang tidak bersisa?')),
    langkah('Ringkasan',
      lab('Jalankan Bumi mengelilingi Matahari, ukur lama siangnya, lalu tegakkan sumbunya.'),
      catat('**Revolusi** = Bumi mengelilingi Matahari, 365,25 hari.', 'Musim dan perbedaan lama siang karena **sumbu Bumi miring 23,5°**, bukan karena jarak.', 'Musim di belahan utara dan selatan **berlawanan**.', 'Makin jauh dari khatulistiwa, makin besar perubahan lama siangnya.', '**Tahun kabisat** setiap 4 tahun karena sisa 0,25 hari tiap tahun.'))
  ],
  latihan: [
    pasang('p4a', 1, 'Pasangkan gejala dengan penyebabnya.', [['Siang berganti malam', 'rotasi Bumi'], ['Musim semi berganti musim panas', 'revolusi dan sumbu yang miring'], ['Bulan sabit menjadi purnama', 'Bulan mengelilingi Bumi']], 'Tiga gerak yang berbeda: berputar pada poros, mengelilingi Matahari, dan Bulan mengelilingi Bumi.'),
    bs('p4b', 1, 'Pada bulan Juli, Selandia Baru mengalami musim dingin.', true, 'Selandia Baru di belahan selatan. Bulan Juli belahan selatan condong menjauhi Matahari.'),
    pg('p4c', 1, 'Mengapa di Indonesia tidak ada empat musim?', ['Letaknya dekat khatulistiwa, jadi sinarnya hampir sama sepanjang tahun', 'Indonesia tidak ikut berevolusi', 'Indonesia terlalu jauh dari Matahari', 'Lautnya terlalu luas'], 'Lama siang dan ketinggian Matahari di Indonesia tidak banyak berubah.'),
    isi('p4d', 1, 'Lama siang di Istanbul 15,1 jam pada 21 Juni dan 9,3 jam pada 21 Desember. Berapa selisihnya?', 5.8, 'jam', ['hari', '°'], 'selisih = 15,1 jam − 9,3 jam = 5,8 jam'),
    isi('p4e', 1, 'Di sebuah kota siangnya 13,7 jam. Berapa lama malamnya?', 10.3, 'jam', ['hari', '°'], 'malam = 24 jam − lama siang\nmalam = 24 jam − 13,7 jam = 10,3 jam'),
    pg('p4f', 2, 'Kota mana yang paling mungkin berada di belahan selatan?', ['R', 'P', 'Q', 'Tidak ada'], 'R siangnya lebih panjang pada bulan Desember. Itu ciri belahan selatan.', { tabel: [['Kota', 'Siang Juni (jam)', 'Siang Desember (jam)'], ['P', '14,9', '9,5'], ['Q', '12,2', '12,0'], ['R', '10,1', '14,2']], tabelPolos: true }),
    pg('p4g', 2, 'Dari tabel yang sama, kota yang paling dekat dengan khatulistiwa adalah…', ['Q', 'P', 'R', 'Ketiganya sama'], 'Selisih Q hanya 0,2 jam, jadi lama siangnya hampir tetap sepanjang tahun.', { tabel: [['Kota', 'Siang Juni (jam)', 'Siang Desember (jam)'], ['P', '14,9', '9,5'], ['Q', '12,2', '12,0'], ['R', '10,1', '14,2']], tabelPolos: true }),
    semua('p4h', 2, 'Pilih semua yang benar tentang musim.', ['Belahan utara dan selatan musimnya berlawanan', 'Penyebabnya sumbu Bumi yang miring', 'Bumi paling dekat dengan Matahari pada bulan Januari'], ['Musim panas terjadi karena Bumi mendekati Matahari'], 'Kalau jarak penyebabnya, seluruh Bumi akan panas pada bulan Januari.'),
    isi('p4i', 2, 'Kalender yang tidak memakai tahun kabisat tertinggal 0,25 hari tiap tahun. Berapa hari tertinggal sesudah 60 tahun?', 15, 'hari', ['jam', 'tahun'], 'tertinggal = 0,25 hari × banyak tahun\ntertinggal = 0,25 × 60 = 15 hari'),
    urut('p4j', 2, 'Urutkan kota dari yang perubahan lama siangnya paling kecil.', ['Pontianak, 0° ', 'Dubai, 25° LU', 'Seoul, 38° LU', 'Stockholm, 59° LU'], 'Makin jauh dari khatulistiwa, makin besar perubahannya.'),
    pg('p4k', 3, 'Andaikan sumbu Bumi tegak lurus, tidak miring. Yang terjadi…', ['Tidak ada pergantian musim, siang selalu sekitar 12 jam', 'Musimnya menjadi dua kali lebih panjang', 'Tidak ada siang dan malam', 'Bumi berhenti mengelilingi Matahari'], 'Siang dan malam tetap ada karena rotasi. Yang hilang adalah perbedaan sinar antarbulan.'),
    baru('p4l', 1, r => { const [k, a, b] = pilih(r, [['Kairo', 14.1, 10.2], ['New York', 15.1, 9.3], ['Paris', 16.2, 8.3], ['Beijing', 15, 9.3], ['New Delhi', 14, 10.3], ['Moskwa', 17.5, 7]]), d = Math.round((a - b) * 10) / 10; return isi('p4l', 1, `Lama siang di ${k} ${angka(a)} jam pada bulan Juni dan ${angka(b)} jam pada bulan Desember. Berapa selisihnya?`, d, 'jam', ['hari', '°'], `selisih = ${angka(a)} jam − ${angka(b)} jam = ${angka(d)} jam`); }),
    baru('p4m', 1, r => { const s = r(85, 160) / 10; return isi('p4m', 1, `Siang di sebuah kota ${angka(s)} jam. Berapa lama malamnya?`, Math.round((24 - s) * 10) / 10, 'jam', ['hari', '°'], `malam = 24 jam − lama siang\nmalam = 24 jam − ${angka(s)} jam = ${angka(Math.round((24 - s) * 10) / 10)} jam`); }),
    baru('p4n', 2, r => { const [k, s] = pilih(r, [['Kanada', 0], ['Jerman', 0], ['Korea', 0], ['Argentina', 1], ['Afrika Selatan', 1], ['Selandia Baru', 1]]), b = r(0, 1), M = [['Juli', 0], ['Januari', 1]][b], panas = s === M[1]; return pg('p4n', 2, `Pada bulan ${M[0]}, ${k} sedang mengalami…`, [panas ? 'Musim panas' : 'Musim dingin', panas ? 'Musim dingin' : 'Musim panas', 'Tidak ada musim'], `${k} di belahan ${s ? 'selatan' : 'utara'}. Bulan ${M[0]} belahan ini condong ${panas ? 'ke arah' : 'menjauhi'} Matahari.`); })
  ]
};

// ═══ Pertemuan 5 ═══
const G5 = { x: 'pukul', y: 'tinggi air (m)', xMaks: 24, yMaks: 2, xTiap: 4, yTiap: 0.5 }, LAUT = [[0, 1.1], [2, 0.5], [4, 0.3], [6, 0.7], [8, 1.4], [10, 1.8], [12, 1.5], [14, 0.8], [16, 0.4], [18, 0.6], [20, 1.3], [22, 1.7], [24, 1.5]];
const P5 = {
  menit: 16, tujuan: ['Menentukan fase Bulan dan posisi gerhana', 'Membaca data pasang surut'],
  langkah: [
    langkah('Menunggu purnama',
      bicara(['box', 'Semalam Bulan cuma sabit. Yang dimakan ke mana?', 'sedih'], ['bot', 'Tidak ada yang makan. Bulannya utuh, hanya sebagian yang terang dan menghadap kita.']),
      cek('Dari mana asal cahaya Bulan?', ['Cahaya Matahari yang dipantulkannya', 'Bulan menyala sendiri', 'Lampu kota di Bumi'], 'Separuh Bulan selalu terang. Yang berubah, bagian terang mana yang kita lihat.', 'Bulan itu batuan. Bisakah batu menyala sendiri?')),
    langkah('Satu siklus Bulan',
      alat('FaseBulan', 'Geser harinya. Perhatikan letak Bulan dan bentuk yang terlihat dari Bumi.', { misi: { teks: 'Geser sampai purnama. Di mana letak Bulan terhadap Matahari?', hasil: 'Di seberang Matahari, kira-kira hari ke-15.', fase: 'Purnama' } }),
      teks('Dari bulan baru ke bulan baru berikutnya kira-kira **29,5 hari**. Bulan baru ke purnama separuhnya, sekitar **14 sampai 15 hari**.')),
    langkah('Bukan bayangan Bumi',
      awas('Sabit **bukan** karena Bulan tertutup bayangan Bumi. Bayangan Bumi hanya mengenai Bulan saat **gerhana bulan**.'),
      cekLain({ ...urut('', 1, 'Urutkan fase Bulan mulai dari bulan baru.', ['Sabit muda', 'Kuartal pertama', 'Purnama', 'Kuartal ketiga'], 'Bulan baru, sabit, kuartal pertama, cembung, purnama, cembung, kuartal ketiga, sabit.'), ya: 'Sesudah kuartal ketiga menjadi sabit tua, lalu bulan baru lagi.', tidak: 'Bagian terangnya membesar dulu sampai purnama, baru mengecil.' })),
    langkah('Gerhana',
      alat('SegarisGerhana', 'Pilih fasenya, lalu geser Bulan sampai segaris.', { misi: { teks: 'Buat gerhana bulan.', hasil: 'Purnama dan tepat segaris: Matahari, Bumi, Bulan.', p: 1 } }),
      banding(['Gerhana matahari', 'amber', 'Matahari, **Bulan**, Bumi', 'Saat **bulan baru**', 'Bayangan Bulan jatuh di Bumi'], ['Gerhana bulan', 'petrol', 'Matahari, **Bumi**, Bulan', 'Saat **purnama**', 'Bulan masuk ke bayangan Bumi']),
      cek('Mengapa tidak setiap purnama terjadi gerhana bulan?', ['Orbit Bulan miring, jadi Bulan sering lewat di atas atau di bawah bayangan Bumi', 'Bulan terlalu kecil', 'Matahari sedang tidak bersinar'], 'Miringnya sekitar 5°. Hanya sesekali ketiganya benar-benar segaris.', 'Ingat penggeser di alat tadi. Apa yang terjadi kalau Bulannya tidak segaris?')),
    awasMata(),
    langkah('Pasang dan surut',
      teks('Gaya tarik Bulan, dibantu Matahari, membuat air laut naik dan turun. Contoh data satu hari di sebuah pelabuhan:'),
      grafik({ ...G5, garis: [{ p: LAUT, w: 'petrol', titik: true }], label: 'Tinggi air laut selama 24 jam dengan dua kali pasang pada pukul 10 dan 22' }),
      cekAngka('Pasang tertinggi 1,8 m pada pukul 10.00, surut terendah 0,3 m pada pukul 04.00. Berapa selisih tingginya?', 1.5, 'm', '1,8 − 0,3 = 1,5 m.', 'Kurangkan tinggi pasang dengan tinggi surut.', 'selisih = 1,8 m − 0,3 m = 1,5 m'),
      ingat('Dari pasang ke pasang berikutnya sekitar **12 jam 25 menit**. Karena itu waktu pasang bergeser setiap hari.')),
    langkah('Pasang purnama',
      teks('Saat **bulan baru** dan **purnama**, Matahari, Bumi, dan Bulan segaris. Tarikannya saling menguatkan, jadi pasangnya **paling tinggi**. Ini disebut **pasang purnama**.'),
      cek('Nelayan melihat pasang yang sangat tinggi, padahal Bulannya tidak tampak. Fasenya…', ['Bulan baru', 'Kuartal pertama', 'Sabit tua'], 'Bulan baru tidak tampak, tetapi tarikannya tetap segaris dengan Matahari.', 'Pasang tertinggi terjadi pada dua fase. Mana yang Bulannya tidak tampak?')),
    langkah('Ringkasan',
      lab('Buat empat fase dan dua gerhana di ruang angkasa, lalu tentukan jam melaut yang tepat.'),
      catat('Bulan memantulkan cahaya Matahari. Satu siklus fase **29,5 hari**.', '**Gerhana matahari:** Matahari, Bulan, Bumi, saat bulan baru.', '**Gerhana bulan:** Matahari, Bumi, Bulan, saat purnama.', 'Tidak setiap bulan ada gerhana, karena orbit Bulan miring.', '**Pasang purnama** saat bulan baru dan purnama. Jarak antarpasang 12 jam 25 menit.'))
  ],
  latihan: [
    pg('p5a', 1, 'Sesudah purnama, bagian terang Bulan yang terlihat dari Bumi…', ['Makin kecil', 'Makin besar', 'Tetap penuh', 'Langsung hilang'], 'Dari purnama menuju bulan baru, bagian terangnya mengecil setiap malam.'),
    pasang('p5b', 1, 'Pasangkan peristiwa dengan keadaannya.', [['Gerhana matahari', 'bulan baru, segaris'], ['Gerhana bulan', 'purnama, segaris'], ['Purnama biasa', 'purnama, tidak tepat segaris']], 'Gerhana memerlukan dua syarat: fase yang tepat dan benar-benar segaris.'),
    bs('p5c', 1, 'Bulan sabit terjadi karena sebagian Bulan tertutup bayangan Bumi.', false, 'Sabit terjadi karena kita hanya melihat sebagian kecil dari sisi yang terang. Bayangan Bumi hanya mengenai Bulan saat gerhana bulan.'),
    pg('p5d', 1, 'Yang benda langitnya berada di tengah saat gerhana bulan adalah…', ['Bumi', 'Bulan', 'Matahari', 'Venus'], 'Matahari, Bumi, Bulan. Bumi menghalangi cahaya yang menuju Bulan.'),
    pg('p5e', 2, 'Pasang naik terjadi pukul 04.15. Pasang naik berikutnya sekitar pukul…', ['16.40', '16.15', '10.25', '17.05'], '12 jam sesudah 04.15 adalah 16.15, lalu ditambah 25 menit menjadi 16.40.'),
    isi('p5f', 1, 'Air laut paling tinggi 2,3 m dan paling rendah 0,6 m. Berapa selisihnya?', 1.7, 'm', ['jam', 'cm'], 'selisih = 2,3 m − 0,6 m = 1,7 m'),
    pg('p5g', 2, 'Bulan baru jatuh pada 6 Oktober. Purnama berikutnya sekitar tanggal…', ['20 atau 21 Oktober', '13 Oktober', '29 Oktober', '4 November'], 'Dari bulan baru ke purnama separuh siklus, sekitar 14 sampai 15 hari.\n6 + 14 = 20, jadi sekitar 20 atau 21 Oktober.'),
    pg('p5h', 2, 'Grafik menunjukkan tinggi air selama 12 jam. Surut terendah terjadi pada…', ['Pukul 06', 'Pukul 00', 'Pukul 03', 'Pukul 12'], 'Titik paling rendah di grafik ada pada pukul 06, tingginya 0,4 m.', { gambar: gambarGrafik({ x: 'pukul', y: 'tinggi air (m)', xMaks: 12, yMaks: 2, xTiap: 3, yTiap: 0.5, garis: [{ p: [[0, 1.6], [3, 1], [6, 0.4], [9, 1.1], [12, 1.7]] }] }) }),
    semua('p5i', 2, 'Kapan pasang air laut paling tinggi? Pilih semua yang benar.', ['Saat purnama', 'Saat bulan baru'], ['Saat kuartal pertama', 'Saat kuartal ketiga'], 'Pada bulan baru dan purnama, Matahari, Bumi, dan Bulan segaris.'),
    pg('p5j', 2, 'Kita selalu melihat sisi Bulan yang sama karena…', ['Bulan berputar pada porosnya sama lama dengan mengelilingi Bumi', 'Bulan tidak berputar', 'Bumi tidak berputar', 'Sisi lainnya tidak ada'], 'Bulan berotasi sekali dalam satu kali mengelilingi Bumi, jadi wajahnya selalu menghadap kita.'),
    isi('p5k', 3, 'Satu siklus fase 29,5 hari. Berapa hari lamanya 12 siklus? Itulah lama satu tahun Hijriah.', 354, 'hari', ['bulan', 'tahun'], 'lama = banyak siklus × 29,5 hari\nlama = 12 × 29,5 = 354 hari\nLebih pendek sekitar 11 hari dari tahun Masehi.'),
    baru('p5l', 1, r => { const a = r(14, 28) / 10, b = r(2, 9) / 10, d = Math.round((a - b) * 10) / 10; return isi('p5l', 1, `Di sebuah pelabuhan, pasang tertinggi ${angka(a)} m dan surut terendah ${angka(b)} m. Berapa selisihnya?`, d, 'm', ['jam', 'cm'], `selisih = ${angka(a)} m − ${angka(b)} m = ${angka(d)} m`); }),
    baru('p5m', 2, r => { const m = r(1, 9) * 60 + pilih(r, [0, 5, 15, 25, 30, 35, 45, 50]), h = m + 745; return pg('p5m', 2, `Pasang naik terjadi pukul ${jam(m)}. Pasang naik berikutnya, 12 jam 25 menit kemudian, pukul…`, [jam(h), jam(h - 25), jam(h + 35), jam(m + 385)], `12 jam sesudah ${jam(m)} adalah ${jam(m + 720)}, lalu ditambah 25 menit menjadi ${jam(h)}.`); }),
    baru('p5n', 2, r => { const [b, n] = pilih(r, [['Agustus', 31], ['September', 30], ['Oktober', 31], ['November', 30]]), d = r(1, n - 16); const p = r(0, 1); return pg('p5n', 2, `${p ? 'Purnama' : 'Bulan baru'} terjadi pada ${d} ${b}. ${p ? 'Bulan baru' : 'Purnama'} berikutnya sekitar tanggal…`, [`${d + 14} atau ${d + 15} ${b}`, `${d + 7} atau ${d + 8} ${b}`, `${d + 3} atau ${d + 4} ${b}`, 'Bulan depan pada tanggal yang sama'], `Separuh siklus sekitar 14 sampai 15 hari.\n${d} + 14 = ${d + 14}, jadi sekitar ${d + 14} atau ${d + 15} ${b}.`); })
  ]
};
function awasMata() { return langkah('Melihat gerhana dengan aman', awas('**Jangan pernah menatap Matahari langsung**, juga saat gerhana. Kacamata hitam dan film rontgen **tidak aman**. Pakai kacamata gerhana berstandar ISO 12312-2, atau lihat bayangannya lewat lubang jarum di kertas.', 'Penting.'), cek('Cara yang aman melihat gerhana matahari adalah…', ['Melihat bayangannya di kertas lewat lubang jarum', 'Memakai kacamata hitam biasa', 'Melihat sebentar-sebentar saja'], 'Cahayanya merusak mata tanpa terasa sakit. Lubang jarum membuatmu melihat bayangannya, bukan Mataharinya.', 'Yang aman adalah tidak menatap Mataharinya sama sekali.')); }

// ═══ Pertemuan 6 ═══
const P6 = {
  menit: 14, tujuan: ['Menjelaskan efek rumah kaca dan perubahan iklim', 'Membedakan mitigasi dan adaptasi'],
  langkah: [
    langkah('Di dalam rumah kaca',
      bicara(['box', 'Panas sekali di sini! Padahal di luar sejuk.', 'sedih'], ['bot', 'Panasnya masuk, tetapi sulit keluar. Atmosfer Bumi bekerja mirip seperti itu.']),
      cek('Mobil yang diparkir di bawah terik terasa sangat panas di dalamnya karena…', ['Panasnya terperangkap di dalam', 'Mesinnya masih menyala', 'Joknya membuat panas sendiri'], 'Cahaya masuk lewat kaca, berubah menjadi panas, dan sulit keluar.', 'Apa yang terjadi pada panas yang sudah masuk?')),
    langkah('Cuaca dan iklim',
      banding(['Cuaca', 'amber', 'Keadaan udara **hari ini** di satu tempat', 'Berubah dalam hitungan jam', '"Sore ini hujan di Lampaseh"'], ['Iklim', 'petrol', 'Rata-rata cuaca **puluhan tahun**', 'Berlaku untuk wilayah luas', '"Aceh beriklim tropis"']),
      cek('Hari ini sangat dingin. Apakah itu bukti Bumi tidak memanas?', ['Bukan, satu hari hanya cuaca', 'Ya, buktinya dingin'], 'Untuk menilai iklim, kita perlu data puluhan tahun.', 'Satu hari itu cuaca atau iklim?')),
    langkah('Efek rumah kaca',
      alat('RumahKaca', 'Ubah kadar CO₂. Perhatikan berapa banyak panas yang kembali ke permukaan.', { misi: { teks: 'Jadikan CO₂ dua kali lipat tahun 1750.', hasil: '560 ppm. Di model ini suhunya naik kira-kira 3 °C.', c: 560 } }),
      teks('Gas rumah kaca, yaitu **karbon dioksida**, **metana**, dan **uap air**, menahan sebagian panas. Tanpa gas itu, suhu rata-rata Bumi kira-kira **−18 °C**. Masalahnya, gasnya sekarang **bertambah**. Angka di alat ini model sederhana.')),
    langkah('Dari mana tambahannya?',
      banding(['Karena manusia', 'karang', 'Membakar bensin, solar, dan batu bara', 'Menebang dan membakar hutan', 'Peternakan, sawah, dan sampah yang membusuk (metana)'], ['Alami', 'petrol', 'Letusan gunung api besar', 'Perubahan kegiatan Matahari', 'Perubahan orbit Bumi, sangat lambat']),
      teks('Dari banyak penelitian, para ilmuwan menyimpulkan bahwa pemanasan sejak abad ke-20 **terutama karena kegiatan manusia**.')),
    langkah('Membaca angkanya',
      contoh('Sejak tahun 1750', 'CO₂ sekitar 280 ppm pada tahun 1750 dan sekitar 420 ppm pada tahun 2022. Naik berapa persen?', [['perubahan (%) = (nilai akhir − nilai awal) / nilai awal × 100%', 'perubahan (%) = (420 − 280) / 280 × 100% = 50%']], 'Naik 50%'),
      cekAngka('CO₂ sekitar 390 ppm pada tahun 2010 dan 414 ppm pada tahun 2020. Berapa rata-rata kenaikannya tiap tahun?', 2.4, 'ppm', '24 ppm dibagi 10 tahun.', 'Cari dulu kenaikannya, lalu bagi dengan 10 tahun.', 'rata-rata kenaikan = (nilai akhir − nilai awal) / banyak tahun\nrata-rata kenaikan = (414 − 390) / 10 = 2,4 ppm tiap tahun')),
    langkah('Dampaknya',
      teks('Es mencair dan air laut memuai, jadi **permukaan laut naik**. **Terumbu karang memutih** karena air terlalu hangat. **Hujan lebat dan kekeringan** lebih sering, dan musim tanam bergeser.'),
      cek('Mengapa pesisir Aceh perlu memperhatikan perubahan iklim?', ['Permukaan laut naik dan mengikis pantai', 'Pesisir akan bersalju', 'Ikannya berubah menjadi burung'], 'Tambak, rumah, dan sumur di dekat pantai bisa terkena air asin.', 'Apa yang terjadi pada permukaan laut?')),
    langkah('Mitigasi dan adaptasi',
      banding(['Mitigasi', 'petrol', '**Mengurangi penyebabnya**', 'Bersepeda, hemat listrik, menjaga hutan'], ['Adaptasi', 'amber', '**Menyesuaikan diri** dengan akibatnya', 'Tanggul, benih tahan kering, peringatan dini banjir']),
      cek('Petani mengganti benihnya dengan padi yang tahan air asin. Ini termasuk…', ['Adaptasi', 'Mitigasi', 'Penyebab alami'], 'Penyebabnya tidak berkurang, tetapi petaninya menyesuaikan diri.', 'Apakah tindakan itu mengurangi CO₂?')),
    langkah('Ringkasan',
      catat('**Cuaca** harian, **iklim** rata-rata puluhan tahun.', '**Efek rumah kaca:** CO₂, metana, dan uap air menahan panas. Yang alami membuat Bumi layak huni, yang berlebihan membuatnya memanas.', 'Penyebab utamanya sekarang: membakar bahan bakar fosil dan menebang hutan.', '**Mitigasi** mengurangi penyebab. **Adaptasi** menyesuaikan diri dengan akibat.'))
  ],
  latihan: [
    pasang('p6a', 1, 'Pasangkan kalimat dengan istilahnya.', [['Siang ini berawan di Sabang', 'cuaca'], ['Rata-rata hujan Aceh selama 30 tahun', 'iklim'], ['Rata-rata suhu Bumi naik sejak 1900', 'perubahan iklim']], 'Kuncinya lama waktunya: hari ini, puluhan tahun, atau perubahan pola jangka panjang.'),
    bs('p6b', 1, 'Tanpa efek rumah kaca sama sekali, Bumi akan sangat dingin.', true, 'Rata-ratanya kira-kira −18 °C. Efek rumah kaca alami dibutuhkan, yang berbahaya kelebihannya.'),
    semua('p6c', 1, 'Pilih semua yang termasuk gas rumah kaca.', ['Karbon dioksida', 'Metana', 'Uap air'], ['Oksigen', 'Nitrogen'], 'Oksigen dan nitrogen paling banyak di udara, tetapi hampir tidak menahan panas.'),
    pg('p6d', 1, 'Yang termasuk mitigasi adalah…', ['Mengganti lampu dengan LED yang hemat listrik', 'Membangun tanggul di pantai', 'Meninggikan lantai rumah', 'Membuat sistem peringatan banjir'], 'Listrik yang lebih hemat berarti bahan bakar yang dibakar lebih sedikit. Yang lain adaptasi.'),
    isi('p6e', 2, 'CO₂ di udara 375 ppm pada tahun 2003 dan 411 ppm pada tahun 2019. Berapa rata-rata kenaikannya tiap tahun?', 2.25, 'ppm', ['tahun', '%'], 'rata-rata kenaikan = (nilai akhir − nilai awal) / banyak tahun\nrata-rata kenaikan = (411 − 375) / 16 = 2,25 ppm tiap tahun'),
    isi('p6f', 2, 'Permukaan laut naik rata-rata 4 mm setiap tahun. Berapa cm naiknya dalam 35 tahun?', 14, 'cm', ['mm', 'm'], 'kenaikan = 4 mm × 35 = 140 mm\n140 mm sama dengan 14 cm.'),
    pg('p6g', 2, 'Menanam bakau di pesisir termasuk…', ['Keduanya: menyerap CO₂ dan melindungi pantai', 'Mitigasi saja', 'Adaptasi saja', 'Penyebab perubahan iklim'], 'Bakau menyimpan banyak karbon (mitigasi) dan menahan gelombang serta abrasi (adaptasi).'),
    gambar('p6h', 2, 'Suhu rata-rata sebuah kota naik 0,2 °C setiap 10 tahun. Gambar kenaikannya mulai dari 0 °C pada tahun 1980.', [['1980', 0], ['1990', 0.2], ['2000', 0.4], ['2010', 0.6], ['2020', 0.8]], { x: 'Tahun', y: 'Kenaikan suhu (°C)', langkah: 0.2, maks: 1 }, 'Tiap 10 tahun bertambah 0,2 °C: 0, 0,2, 0,4, 0,6, lalu 0,8 °C.'),
    pg('p6i', 2, 'Penyebab perubahan iklim yang alami adalah…', ['Letusan gunung api yang sangat besar', 'Asap pabrik', 'Pembakaran lahan', 'Knalpot kendaraan'], 'Gunung api alami. Yang lain kegiatan manusia.'),
    pg('p6j', 3, 'Selama 50 tahun, kadar CO₂ dan suhu Bumi sama-sama naik. Untuk menyimpulkan bahwa CO₂ ikut menyebabkannya, bukti tambahan yang diperlukan…', ['Percobaan yang menunjukkan CO₂ menahan panas', 'Grafik dengan warna berbeda', 'Pendapat banyak orang', 'Data suhu satu hari'], 'Naik bersama belum cukup. Di sini buktinya ada: di laboratorium pun CO₂ terbukti menahan panas.'),
    isi('p6k', 3, 'Satu liter bensin melepas sekitar 2,3 kg CO₂. Seseorang memakai 6 liter per minggu. Berapa kg CO₂ dalam 5 minggu?', 69, 'kg', ['liter', 'minggu'], 'bensin = 6 liter × 5 = 30 liter\nCO₂ = 30 × 2,3 kg = 69 kg'),
    baru('p6l', 1, r => { const [k, j] = pilih(r, [['Naik sepeda ke sekolah', 0], ['Mematikan lampu yang tidak dipakai', 0], ['Mencegah pembakaran hutan', 0], ['Menanam padi tahan banjir', 1], ['Meninggikan jalan di tepi pantai', 1], ['Membuat embung untuk musim kering', 1]]); return pg('p6l', 1, `${k} termasuk…`, [j ? 'Adaptasi' : 'Mitigasi', j ? 'Mitigasi' : 'Adaptasi', 'Penyebab perubahan iklim'], j ? 'Penyebabnya tidak berkurang, tetapi kita menyesuaikan diri dengan akibatnya.' : 'Gas rumah kaca yang dilepas menjadi lebih sedikit.'); }),
    baru('p6m', 2, r => { const n = pilih(r, [10, 15, 20, 25]), k = pilih(r, [1.4, 1.6, 1.8, 2.2, 2.6]), a = r(330, 395), b = Math.round((a + n * k) * 10) / 10; return isi('p6m', 2, `Kadar CO₂ di sebuah stasiun naik dari ${a} ppm menjadi ${angka(b)} ppm dalam ${n} tahun. Berapa rata-rata kenaikannya tiap tahun?`, k, 'ppm', ['tahun', '%'], `rata-rata kenaikan = (nilai akhir − nilai awal) / banyak tahun\nrata-rata kenaikan = (${angka(b)} − ${a}) / ${n} = ${angka(k)} ppm tiap tahun`); }),
    baru('p6n', 2, r => { const l = r(4, 18), m = r(3, 8), c = Math.round(l * m * 23) / 10; return isi('p6n', 2, `Satu liter bensin melepas sekitar 2,3 kg CO₂. Sebuah motor memakai ${l} liter tiap bulan. Berapa kg CO₂ dalam ${m} bulan?`, c, 'kg', ['liter', 'bulan'], `bensin = ${l} liter × ${m} = ${l * m} liter\nCO₂ = ${l * m} × 2,3 kg = ${angka(c)} kg`); })
  ]
};

// ═══ Cek awal dan cek akhir: setara nomor demi nomor, dua soal tiap pertemuan ═══
const soalCek = (p, kunci, t, ...x) => ({ ...pg(kunci, t, ...x), p });
const cekAwal = [
  soalCek(1, 'a1', 1, 'Sebuah asteroid berjarak 3,2 SA dari Matahari (1 SA = 150 juta km). Jaraknya…', ['480 juta km', '153,2 juta km', '320 juta km', '47 juta km'], 'jarak (km) = jarak (SA) × 150 juta km\njarak = 3,2 × 150 juta km = 480 juta km'),
  soalCek(1, 'a2', 1, 'Planet yang termasuk planet luar dan sebagian besar terdiri atas gas adalah…', ['Saturnus', 'Venus', 'Mars', 'Merkurius'], 'Planet luar: Jupiter, Saturnus, Uranus, Neptunus.'),
  soalCek(2, 'a3', 1, 'Skala model 1 SA = 7 m. Uranus berjarak 19,2 SA. Letaknya pada model…', ['134,4 m', '26,2 m', '19,2 m', '274 m'], 'jarak pada model = 19,2 × 7 m = 134,4 m'),
  soalCek(2, 'a4', 2, 'Umur 15,5 tahun Bumi, dihitung di Venus (periodenya 0,62 tahun), menjadi…', ['25 tahun Venus', '9,6 tahun Venus', '16,1 tahun Venus', '15,5 tahun Venus'], 'umur di Venus = 15,5 / 0,62 = 25 tahun Venus'),
  soalCek(3, 'a5', 1, 'Pukul 13.20 WIB di Padang sama dengan pukul … di Ambon (WIT).', ['15.20', '11.20', '14.20', '13.20'], 'WIT = WIB + 2 jam, jadi pukul 15.20.'),
  soalCek(3, 'a6', 1, 'Dua kota berselisih bujur 120°. Selisih waktunya…', ['8 jam', '12 jam', '6 jam', '15 jam'], 'selisih waktu = 120 / 15 = 8 jam'),
  soalCek(4, 'a7', 1, 'Penyebab pergantian musim adalah…', ['Sumbu Bumi yang miring saat mengelilingi Matahari', 'Jarak Bumi ke Matahari yang berubah', 'Rotasi Bumi', 'Tarikan Bulan'], 'Karena miring, belahan Bumi bergantian condong ke arah Matahari.'),
  soalCek(4, 'a8', 2, 'Saat Prancis musim panas, Argentina di belahan selatan mengalami…', ['Musim dingin', 'Musim panas', 'Musim semi', 'Tidak ada musim'], 'Musim di kedua belahan selalu berlawanan.'),
  soalCek(5, 'a9', 1, 'Urutan benda langit saat gerhana matahari adalah…', ['Matahari, Bulan, Bumi', 'Matahari, Bumi, Bulan', 'Bumi, Matahari, Bulan', 'Bulan, Matahari, Bumi'], 'Bulan di tengah, menghalangi cahaya Matahari ke Bumi.'),
  soalCek(5, 'a10', 2, 'Pasang naik pukul 01.30. Pasang naik berikutnya, 12 jam 25 menit kemudian, pukul…', ['13.55', '13.30', '12.55', '14.25'], '12 jam sesudah 01.30 adalah 13.30, ditambah 25 menit menjadi 13.55.'),
  soalCek(6, 'a11', 1, 'Gas rumah kaca membuat Bumi hangat karena…', ['Menahan sebagian panas yang dipancarkan permukaan', 'Menghasilkan api', 'Mendekatkan Bumi ke Matahari', 'Mendinginkan laut'], 'Panas dari permukaan tidak semuanya lepas ke luar angkasa.'),
  soalCek(6, 'a12', 2, 'CO₂ naik dari 350 ppm menjadi 385 ppm dalam 20 tahun. Rata-rata kenaikannya tiap tahun…', ['1,75 ppm', '35 ppm', '0,57 ppm', '17,5 ppm'], 'rata-rata kenaikan = (385 − 350) / 20 = 1,75 ppm')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Sebuah komet berjarak 4,6 SA dari Matahari (1 SA = 150 juta km). Jaraknya…', ['690 juta km', '154,6 juta km', '460 juta km', '33 juta km'], 'jarak (km) = jarak (SA) × 150 juta km\njarak = 4,6 × 150 juta km = 690 juta km'),
  soalCek(1, 'b2', 1, 'Planet yang termasuk planet dalam dan berbatu adalah…', ['Merkurius', 'Neptunus', 'Uranus', 'Saturnus'], 'Planet dalam: Merkurius, Venus, Bumi, Mars.'),
  soalCek(2, 'b3', 1, 'Skala model 1 SA = 9 m. Saturnus berjarak 9,5 SA. Letaknya pada model…', ['85,5 m', '18,5 m', '9,5 m', '105 m'], 'jarak pada model = 9,5 × 9 m = 85,5 m'),
  soalCek(2, 'b4', 2, 'Umur 47 tahun Bumi, dihitung di Mars (periodenya 1,88 tahun), menjadi…', ['25 tahun Mars', '88,4 tahun Mars', '48,9 tahun Mars', '47 tahun Mars'], 'umur di Mars = 47 / 1,88 = 25 tahun Mars'),
  soalCek(3, 'b5', 1, 'Pukul 18.45 WIT di Sorong sama dengan pukul … di Banda Aceh (WIB).', ['16.45', '20.45', '17.45', '18.45'], 'WIB = WIT − 2 jam, jadi pukul 16.45.'),
  soalCek(3, 'b6', 1, 'Dua kota berselisih bujur 165°. Selisih waktunya…', ['11 jam', '16,5 jam', '9 jam', '15 jam'], 'selisih waktu = 165 / 15 = 11 jam'),
  soalCek(4, 'b7', 1, 'Siang di Norwegia sangat panjang pada bulan Juni karena…', ['Belahan utara condong ke arah Matahari', 'Bumi paling dekat dengan Matahari', 'Bumi berputar lebih lambat', 'Bulan memantulkan cahaya lebih banyak'], 'Sumbu Bumi miring, dan pada bulan Juni belahan utara yang condong ke Matahari.'),
  soalCek(4, 'b8', 2, 'Saat Australia musim panas, Kanada di belahan utara mengalami…', ['Musim dingin', 'Musim panas', 'Musim gugur', 'Tidak ada musim'], 'Musim di kedua belahan selalu berlawanan.'),
  soalCek(5, 'b9', 1, 'Urutan benda langit saat gerhana bulan adalah…', ['Matahari, Bumi, Bulan', 'Matahari, Bulan, Bumi', 'Bulan, Matahari, Bumi', 'Bumi, Matahari, Bulan'], 'Bumi di tengah, bayangannya mengenai Bulan.'),
  soalCek(5, 'b10', 2, 'Pasang naik pukul 08.10. Pasang naik berikutnya, 12 jam 25 menit kemudian, pukul…', ['20.35', '20.10', '19.35', '21.05'], '12 jam sesudah 08.10 adalah 20.10, ditambah 25 menit menjadi 20.35.'),
  soalCek(6, 'b11', 1, 'Kegiatan yang paling menambah gas rumah kaca adalah…', ['Membakar batu bara untuk listrik', 'Menanam pohon', 'Berjalan kaki', 'Memakai panel surya'], 'Pembakaran bahan bakar fosil melepas banyak CO₂.'),
  soalCek(6, 'b12', 2, 'CO₂ naik dari 360 ppm menjadi 402 ppm dalam 20 tahun. Rata-rata kenaikannya tiap tahun…', ['2,1 ppm', '42 ppm', '0,48 ppm', '21 ppm'], 'rata-rata kenaikan = (402 − 360) / 20 = 2,1 ppm')
];

// ═══ Kartu ingat (ditambahkan di belakang 10 kartu topik bumi) ═══
const kartu = [
  ['1 SA', 'Jarak rata-rata Bumi ke Matahari, kira-kira 150 juta km.'],
  ['Dari SA ke km', 'Dikali 150 juta km. Contoh: 2,8 SA = 420 juta km.'],
  ['Urutan planet', 'Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus.'],
  ['Hampir sebesar Bumi', 'Venus, diameternya 12.100 km. Bumi 12.700 km.'],
  ['Jarak pada model', 'Jarak dalam SA dikali skala. Contoh: 5,2 × 6 m = 31,2 m.'],
  ['Periode revolusi', 'Lama satu putaran mengelilingi Matahari. Makin jauh, makin lama.'],
  ['Umur di planet lain', 'Umur di Bumi dibagi periode planet itu.'],
  ['Arah rotasi Bumi', 'Dari barat ke timur. Karena itu Matahari tampak terbit di timur.'],
  ['WIB, WITA, WIT', 'UTC+7, UTC+8, UTC+9. Ke timur ditambah, ke barat dikurangi.'],
  ['Selisih waktu dari bujur', 'Selisih bujur dibagi 15°. Contoh: 105 / 15 = 7 jam.'],
  ['Musim di dua belahan', 'Selalu berlawanan. Juni: utara musim panas, selatan musim dingin.'],
  ['Januari dan Matahari', 'Bumi justru paling dekat dengan Matahari pada bulan Januari.'],
  ['Tahun kabisat', 'Setiap 4 tahun, karena sisa 0,25 hari tiap tahun.'],
  ['Kenapa gerhana tidak tiap bulan?', 'Orbit Bulan miring sekitar 5°, jadi jarang tepat segaris.'],
  ['Dari pasang ke pasang', 'Sekitar 12 jam 25 menit.'],
  ['Melihat gerhana matahari', 'Jangan menatap langsung. Pakai kacamata gerhana ISO 12312-2 atau lubang jarum.'],
  ['Cuaca dan iklim', 'Cuaca harian. Iklim rata-rata puluhan tahun.'],
  ['Gas rumah kaca', 'Karbon dioksida, metana, dan uap air.'],
  ['Mitigasi', 'Mengurangi penyebabnya. Contoh: hemat listrik, menjaga hutan.'],
  ['Adaptasi', 'Menyesuaikan diri dengan akibatnya. Contoh: tanggul, benih tahan kering.']
];

// ═══ Tanya Bot: pertanyaan yang paling sering. Pilihan pertama selalu yang benar, urutannya diacak saat ditampilkan ═══
const tanya = [
  { tanya: 'Kenapa Pluto bukan planet lagi?', alur: [
    { bot: 'Planet harus "membersihkan" orbitnya: tidak ada benda besar lain di jalurnya. Di jalur Pluto ada banyak benda es lain?', opsi: ['Ada banyak', 'Tidak ada'], ya: 'Betul, Pluto berbagi jalur.', tidak: 'Pluto berada di sabuk Kuiper yang penuh benda es.' }
  ], tutup: 'Sejak 2006 Pluto disebut planet kerdil. Bendanya tidak berubah, hanya aturan namanya yang diperjelas.' },
  { tanya: 'Kenapa kita tidak merasa Bumi berputar?', alur: [
    { bot: 'Di pesawat yang terbang mulus, kamu merasa sedang melaju 900 km/jam?', opsi: ['Tidak', 'Ya, sangat'], ya: 'Karena geraknya tetap.', tidak: 'Kalau tidak ada guncangan, rasanya seperti diam.' },
    { bot: 'Bumi juga berputar dengan kecepatan tetap, dan udara di sekitar kita…', opsi: ['Ikut berputar', 'Tertinggal di belakang'], ya: 'Jadi tidak ada angin kencang.', tidak: 'Kalau tertinggal, kita akan merasakan angin yang luar biasa kencang.' }
  ], tutup: 'Yang terasa adalah perubahan gerak, bukan gerak yang tetap. Buktinya kita lihat dari siang dan malam.' },
  { tanya: 'Ke timur ditambah atau dikurangi?', alur: [
    { bot: 'Matahari terbit lebih dulu di Jayapura atau di Banda Aceh?', opsi: ['Jayapura', 'Banda Aceh'], ya: 'Jayapura di timur.', tidak: 'Matahari terbit dari timur, jadi yang timur lebih dulu.' },
    { bot: 'Yang lebih dulu pagi, jamnya sudah…', opsi: ['Lebih maju', 'Tertinggal'], ya: 'Jadi ditambah.', tidak: 'Kalau sudah pagi lebih dulu, jamnya lebih besar.' }
  ], tutup: 'Timur lebih dulu pagi, jadi ditambah. Barat menyusul, jadi dikurangi.' },
  { tanya: 'Kalau bukan jarak, kenapa sumbu miring bikin musim?', alur: [
    { bot: 'Senter disorotkan tegak lurus ke kertas, lalu dimiringkan. Yang lebih terang di tengahnya…', opsi: ['Yang tegak lurus', 'Yang miring'], ya: 'Cahayanya terkumpul.', tidak: 'Kalau miring, cahayanya menyebar ke daerah yang lebih luas.' },
    { bot: 'Belahan yang condong ke Matahari mendapat sinar yang lebih tegak, dan siangnya…', opsi: ['Lebih lama', 'Lebih singkat'], ya: 'Dua-duanya membuatnya lebih hangat.', tidak: 'Matahari lebih lama berada di atas cakrawala.' }
  ], tutup: 'Sinarnya lebih tegak dan siangnya lebih lama, jadi musim panas. Setengah tahun kemudian gantian belahan lainnya.' },
  { tanya: 'Kenapa Bulan kadang terlihat siang hari?', alur: [
    { bot: 'Bulan mengelilingi Bumi terus. Apakah ia hanya berada di sisi malam?', opsi: ['Tidak', 'Ya'], ya: 'Separuh waktunya di langit siang.', tidak: 'Saat kuartal pertama, Bulan terbit sekitar tengah hari.' }
  ], tutup: 'Bulan ada di langit sekitar 12 jam sehari, dan sering bertepatan dengan siang. Kalau cukup terang, kita bisa melihatnya.' },
  { tanya: 'Sabit dan gerhana bulan bedanya apa?', alur: [
    { bot: 'Bulan sabit berlangsung berapa lama?', opsi: ['Beberapa malam', 'Beberapa jam'], ya: 'Setiap bulan pasti ada.', tidak: 'Yang hanya beberapa jam itu gerhana.' },
    { bot: 'Yang membuat Bulan gelap saat gerhana adalah…', opsi: ['Bayangan Bumi', 'Awan'], ya: 'Sedangkan sabit bukan karena bayangan.', tidak: 'Awan menutupi pandangan kita, bukan menggelapkan Bulan.' }
  ], tutup: 'Sabit karena sudut pandang kita. Gerhana karena bayangan Bumi, hanya saat purnama dan hanya beberapa jam.' },
  { tanya: 'Kenapa pasang terjadi dua kali sehari?', alur: [
    { bot: 'Bulan menarik air di sisi yang menghadapnya, jadi air di sana…', opsi: ['Menggembung', 'Menyusut'], ya: 'Itu pasang pertama.', tidak: 'Airnya tertarik ke arah Bulan.' },
    { bot: 'Di sisi seberangnya, tarikan Bulan paling lemah, jadi airnya tertinggal dan ikut menggembung. Bumi berputar melewati dua gembungan itu dalam sehari. Jadi pasangnya…', opsi: ['Dua kali', 'Satu kali'], ya: 'Tepat.', tidak: 'Ada dua gembungan di dua sisi Bumi.' }
  ], tutup: 'Ada dua gembungan air di dua sisi Bumi, dan Bumi berputar melewati keduanya. Di beberapa tempat bentuk lautnya membuat pasangnya hanya sekali.' },
  { tanya: 'Efek rumah kaca itu baik atau buruk?', alur: [
    { bot: 'Tanpa efek rumah kaca, Bumi rata-rata −18 °C. Kita bisa hidup nyaman?', opsi: ['Tidak', 'Bisa'], ya: 'Jadi kita memang membutuhkannya.', tidak: 'Hampir semua air akan membeku.' },
    { bot: 'Kalau selimutnya makin tebal terus, kita akan…', opsi: ['Kepanasan', 'Kedinginan'], ya: 'Itulah masalahnya sekarang.', tidak: 'Selimut tebal menahan panas lebih banyak.' }
  ], tutup: 'Efeknya baik, kelebihannya yang buruk. Seperti selimut: satu cukup, sepuluh membuat gerah.' },
  { tanya: 'Lubang ozon sama dengan pemanasan global?', alur: [
    { bot: 'Lapisan ozon menahan sinar…', opsi: ['Ultraviolet', 'Panas dari Bumi'], ya: 'Betul, supaya kulit kita aman.', tidak: 'Yang menahan panas adalah gas rumah kaca.' }
  ], tutup: 'Dua masalah berbeda. Lubang ozon karena gas pendingin lama (CFC) dan sekarang membaik. Pemanasan global karena gas rumah kaca bertambah.' },
  { tanya: 'Apa gunanya aku hemat listrik sendirian?', alur: [
    { bot: 'Satu anak menghemat sedikit. Kalau 300 siswa di sekolah melakukannya?', opsi: ['Hasilnya 300 kali lipat', 'Tetap sedikit'], ya: 'Dan kebiasaan itu menular.', tidak: 'Kalikan saja dengan 300.' }
  ], tutup: 'Tindakan sendiri memang kecil, tetapi menjadi besar kalau bersama. Masalah ini juga perlu keputusan besar dari pemerintah dan perusahaan, dan suara warga ikut mendorongnya.' }
];

export default {
  id: 'ipa7-7', pertemuan: [P1, P2, P3, P4, P5, P6], cekAwal, cekAkhir, kartu, tanya,
  alat: { UkuranPlanet, SkalaLapangan, LombaRevolusi, PutarBumi, LamaSiang, FaseBulan, SegarisGerhana, RumahKaca }
};
