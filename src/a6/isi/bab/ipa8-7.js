// IPA VIII, Bab 7: Tanah dan Keberlangsungan Kehidupan. Isi permanen untuk siswa: materi delapan pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Angkanya sengaja berbeda dari tugas T1 sampai T5 dan dari ulangan. Alat uji/isi-bab.mjs memeriksa hitungan dan kemiripannya.
import { BotolTanah, GaliTanah, HitungKompos, HutanHujan, JarakTimbal, JejakHari, KapurTanah, LerengHujan, PetakCacing, PetakPulih, SiramTanah } from '../../alat/tanah';
import { Pilah } from '../../alat/ukur';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, ingat, isi, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const bukan = (r, buat, tolak) => { let x; do x = buat(r); while (tolak(x)); return x; }, b = x => +x.toFixed(6);

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 13, tujuan: ['Menjelaskan komponen dan lapisan tanah', 'Menentukan tekstur tanah dari uji botol'],
  langkah: [
    langkah('Box menggali kebun',
      bicara(['box', 'Makin dalam kugali, tanahnya makin terang. Yang gelap habis?', 'biasa'], ['bot', 'Yang gelap itu bekas daun dan makhluk kecil. Mereka tinggalnya di atas.']),
      cek('Tanah bagian atas lebih gelap karena mengandung lebih banyak…', ['Humus', 'Air', 'Besi'], '**Humus** berasal dari sisa makhluk hidup yang sudah terurai.', 'Dari mana asal warna gelapnya? Lihat yang jatuh dari pohon.')),
    langkah('Isi segenggam tanah',
      teks('Tanah yang baik untuk tanaman kira-kira berisi:'),
      tabel([['Bagian', 'Dari volumenya'], ['Mineral (butir batuan)', '45%'], ['Air', '25%'], ['Udara', '25%'], ['Bahan organik', '5%']]),
      cek('Setengah dari volume tanah yang baik ternyata berupa…', ['Air dan udara', 'Bahan organik', 'Batu'], '25% air dan 25% udara. Akar perlu keduanya.', 'Jumlahkan dua bagian yang sama besar.')),
    langkah('Gali sampai dasar',
      alat('GaliTanah', 'Turunkan Box. Perhatikan nama setiap lapisan.', { misi: { teks: 'Gali sampai menyentuh batuan dasar.', hasil: 'Urutannya O, A, B, C, R: serasah, tanah atas, tanah bawah, bahan induk, batuan dasar.' } }),
      cek('Lapisan tempat akar cabai paling banyak tumbuh adalah…', ['Lapisan A', 'Lapisan C', 'Lapisan R'], 'Lapisan A gembur dan kaya humus.', 'Pilih yang dekat permukaan dan gelap.')),
    langkah('Menghitung bagiannya',
      rumus('m komponen = persentase × m sampel'),
      contoh('Humus di ember', 'Tanah kebun 2,5 kg mengandung 6% bahan organik. Berapa massanya?', [['m komponen = persentase × m sampel', 'm komponen = 0,06 × 2,5 kg = 0,15 kg', 'Sama dengan 150 g.']], '0,15 kg'),
      cekAngka('Tanah 650 g mengandung 24% air. Berapa massa airnya?', 156, 'g', '0,24 × 650 = 156.', 'Ubah 24% menjadi 0,24.', 'm komponen = persentase × m sampel\nm komponen = 0,24 × 650 g = 156 g')),
    langkah('Uji botol',
      teks('Butir tanah ada tiga ukuran: **pasir** (paling besar), **debu**, dan **liat** (paling halus). Kocok tanah dengan air, lalu diamkan sehari.'),
      alat('BotolTanah', 'Diamkan botolnya. Bandingkan ketiga contoh tanah.', { misi: { k: 1, teks: 'Cari tanah yang paling banyak liatnya. Tunggu sampai 24 jam.', hasil: 'Tanah sawah, 50% liat. Pasir turun lebih dulu, liat paling akhir.' } })),
    langkah('Hitung teksturnya',
      rumus('persen lapisan = tebal lapisan / tebal total × 100%'),
      contoh('Tanah taman', 'Uji botol menghasilkan pasir 6 cm, debu 4,5 cm, dan liat 1,5 cm. Berapa persen debunya?', [
        ['tebal total = pasir + debu + liat', 'tebal total = 6 cm + 4,5 cm + 1,5 cm = 12 cm'],
        ['persen debu = tebal debu / tebal total × 100%', 'persen debu = 4,5 / 12 × 100% = 37,5%']
      ], '37,5%'),
      cekAngka('Tebal seluruh endapan 8 cm, lapisan liatnya 1,2 cm. Berapa persen liatnya?', 15, '%', '1,2 / 8 = 0,15.', 'Bagi tebal liat dengan tebal total.', 'persen liat = 1,2 / 8 × 100% = 15%')),
    langkah('Ringkasan',
      catat('Tanah yang baik: **45% mineral, 25% air, 25% udara, 5% organik**.', 'Lapisan dari atas: **O, A, B, C, R**.', 'Butir tanah: **pasir** paling besar, **liat** paling halus.', '**persen lapisan = tebal lapisan / tebal total × 100%**'))
  ],
  latihan: [
    isi('p1a', 1, 'Tanah 7 kg mengandung 3% bahan organik. Berapa massanya?', .21, 'kg', ['%', 'cm'], 'm komponen = persentase × m sampel\nm komponen = 0,03 × 7 kg = 0,21 kg'),
    isi('p1b', 1, 'Uji botol: pasir 3,5 cm, debu 5 cm, liat 1,5 cm. Berapa persen pasirnya?', 35, '%', ['cm', 'g'], 'tebal total = 3,5 cm + 5 cm + 1,5 cm = 10 cm\npersen pasir = 3,5 / 10 × 100% = 35%'),
    isi('p1c', 2, 'Uji botol: pasir 7 cm, debu 3,5 cm, liat 3,5 cm. Berapa persen debunya?', 25, '%', ['cm', 'g'], 'tebal total = 7 cm + 3,5 cm + 3,5 cm = 14 cm\npersen debu = 3,5 / 14 × 100% = 25%'),
    urut('p1d', 1, 'Urutkan lapisan tanah dari yang paling atas.', ['O, serasah', 'A, tanah atas', 'B, tanah bawah', 'C, bahan induk', 'R, batuan dasar'], 'Makin ke bawah makin sedikit humusnya dan makin mirip batuannya.'),
    urut('p1e', 1, 'Tanah dikocok dengan air. Urutkan yang mengendap lebih dulu.', ['Pasir', 'Debu', 'Liat'], 'Butir yang lebih besar turun lebih cepat.'),
    bs('p1f', 1, 'Tanah yang baik untuk tanaman tidak boleh berisi udara.', false, 'Akar bernapas. Kira-kira seperempat volume tanah yang baik adalah udara.'),
    pasang('p1g', 1, 'Pasangkan lapisan dengan cirinya.', [['O', 'daun dan ranting yang membusuk'], ['A', 'gelap, kaya humus'], ['C', 'pecahan batuan yang melapuk'], ['R', 'batuan keras']], 'Humus paling banyak ada di dekat permukaan.'),
    pg('p1h', 2, 'Tanah mana yang paling mudah becek?', ['L', 'K', 'M', 'Ketiganya sama'], 'L paling banyak liatnya. Butir liat sangat halus, jadi air sulit lewat.', { tabel: [['Tanah', 'Pasir', 'Debu', 'Liat'], ['K', '70%', '20%', '10%'], ['L', '15%', '30%', '55%'], ['M', '40%', '40%', '20%']], tabelPolos: true }),
    semua('p1i', 2, 'Pilih semua yang termasuk bahan organik tanah.', ['Daun busuk', 'Sisa akar mati', 'Kotoran cacing'], ['Pasir'], 'Pasir berasal dari pelapukan batuan, jadi termasuk mineral.'),
    pg('p1j', 2, 'Tanah yang paling lama menahan air untuk padi sawah adalah tanah yang banyak…', ['Liat', 'Pasir', 'Kerikil', 'Serasah'], 'Liat membuat air sulit meresap, jadi sawahnya tetap tergenang.'),
    isi('p1k', 3, 'Tanah 9 kg mengandung 2% bahan organik. Petani ingin 5%. Kalau massa tanahnya dianggap tetap, berapa bahan organik yang ditambahkan?', .27, 'kg', ['%', 'cm'], 'kekurangan = 5% − 2% = 3%\ntambahan = 0,03 × 9 kg = 0,27 kg'),
    baru('p1l', 1, r => { const { m, p } = bukan(r, r => ({ m: r(3, 24) * 50, p: r(2, 30) }), ({ m, p }) => (m === 800 && [5, 25].includes(p))), n = pilih(r, ['air', 'bahan organik', 'liat']); return isi('p1l', 1, `Tanah ${angka(m)} g mengandung ${p}% ${n}. Berapa massa ${n}?`, b(m * p / 100), 'g', ['%', 'cm'], `m komponen = persentase × m sampel\nm komponen = ${angka(p / 100)} × ${angka(m)} g = ${angka(b(m * p / 100))} g`); }),
    baru('p1m', 1, r => { const { T, A, B } = bukan(r, r => ({ T: pilih(r, [8, 10, 12.5, 16, 20]), A: r(2, 13) * 5, B: r(2, 13) * 5 }), ({ T, A, B }) => A + B > 90 || (T === 10 && (A % 10 === 0 && B % 10 === 0)) || !Number.isInteger(b(T * A / 10)) || !Number.isInteger(b(T * B / 10))), C = 100 - A - B, t = [A, B, C].map(x => b(T * x / 100)), i = r(0, 2), n = ['pasir', 'debu', 'liat']; return isi('p1m', 1, `Uji botol: pasir ${angka(t[0])} cm, debu ${angka(t[1])} cm, liat ${angka(t[2])} cm. Berapa persen ${n[i]}nya?`, [A, B, C][i], '%', ['cm', 'g'], `tebal total = ${angka(t[0])} cm + ${angka(t[1])} cm + ${angka(t[2])} cm = ${angka(T)} cm\npersen ${n[i]} = ${angka(t[i])} / ${angka(T)} × 100% = ${[A, B, C][i]}%`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 13, tujuan: ['Menghitung porositas tanah', 'Menghitung laju resapan air'],
  langkah: [
    langkah('Banjir kecil di halaman',
      bicara(['box', 'Halamanku jadi kolam. Taman di sebelahnya kering. Hujannya pilih kasih!', 'sedih'], ['bot', 'Hujannya sama. Tanahnya yang berbeda.']),
      cek('Air cepat hilang di taman berpasir karena…', ['Celah di antara butir pasir besar', 'Pasir menyerap air ke dalam butirnya', 'Hujan di sana lebih sedikit'], 'Air mengalir turun lewat celah yang lebar.', 'Bandingkan celah antarkelereng dengan celah antarbutir tepung.')),
    langkah('Siram ketiganya',
      alat('SiramTanah', 'Tiap tanah disiram 120 mL air. Jalankan waktunya.', { misi: { m: 3, teks: 'Cari menit saat genangan di pasir baru saja habis.', hasil: 'Menit ke-3. Di kebun masih 84 mL, di liat masih 114 mL.' } })),
    langkah('Ruang kosong di dalam tanah',
      teks('**Porositas** adalah bagian tanah yang berupa ruang kosong, yang bisa diisi air dan udara.'),
      rumus('porositas = V air / V tanah × 100%', ['V air', 'air yang terserap sampai penuh', 'mL'], ['V tanah', 'volume tanah kering', 'mL']),
      contoh('Tanah pot', 'Tanah 400 mL menampung 148 mL air sampai penuh. Berapa porositasnya?', [['porositas = V air / V tanah × 100%', 'porositas = 148 / 400 × 100% = 37%']], '37%'),
      cekAngka('Tanah 160 mL menampung 72 mL air. Berapa porositasnya?', 45, '%', '72 / 160 = 0,45.', 'Volume air dibagi volume tanah.', 'porositas = 72 / 160 × 100% = 45%')),
    langkah('Seberapa cepat meresap?',
      rumus('laju resapan = V air / t', ['V air', 'air yang meresap', 'mL'], ['t', 'waktu', 'menit']),
      contoh('Kebun pisang', 'Air 150 mL meresap dalam 4 menit. Berapa laju resapannya?', [['laju resapan = V air / t', 'laju resapan = 150 / 4 = 37,5 mL/menit']], '37,5 mL/menit'),
      cekAngka('Air 350 mL meresap dalam 14 menit. Berapa laju resapannya?', 25, 'mL/menit', '350 / 14 = 25.', 'Volume dibagi waktu.', 'laju resapan = V air / t\nlaju resapan = 350 / 14 = 25 mL/menit')),
    langkah('Porositas besar, resapan lambat?',
      tabel([['Tanah', 'Ruang kosong', 'Ukuran pori', 'Resapan'], ['Pasir', 'sedang', 'besar', 'cepat'], ['Liat', 'banyak', 'sangat kecil', 'lambat']]),
      cek('Tanah liat banyak menyimpan air, tetapi mudah becek. Sebabnya…', ['Porinya banyak, tetapi terlalu kecil untuk dilewati air dengan cepat', 'Porinya tidak ada', 'Butirnya terlalu besar'], 'Banyaknya ruang dan cepatnya air lewat adalah dua hal yang berbeda.', 'Bayangkan seribu sedotan yang sangat tipis.')),
    langkah('Tanah untuk sayur',
      teks('Kebanyakan sayur suka tanah **lempung**: campuran pasir, debu, dan liat. Airnya cukup tersimpan, kelebihannya tetap bisa turun.'),
      cek('Tanah pekarangan terlalu berpasir dan cepat kering. Cara memperbaikinya…', ['Menambah kompos', 'Menambah pasir', 'Menyiram sekali seminggu'], 'Bahan organik menahan air seperti spons.', 'Apa yang bisa menahan air di sela-sela pasir?')),
    langkah('Ringkasan',
      catat('**Porositas** = ruang kosong di dalam tanah.', '**porositas = V air / V tanah × 100%**', '**laju resapan = V air / t**', 'Pasir cepat meresapkan air. Liat menyimpan banyak air, tetapi resapannya lambat.'))
  ],
  latihan: [
    isi('p2a', 1, 'Tanah 350 mL menampung 133 mL air sampai penuh. Berapa porositasnya?', 38, '%', ['mL', 'menit'], 'porositas = V air / V tanah × 100%\nporositas = 133 / 350 × 100% = 38%'),
    isi('p2b', 1, 'Air 90 mL meresap dalam 12 menit. Berapa laju resapannya?', 7.5, 'mL/menit', ['mL', '%'], 'laju resapan = V air / t\nlaju resapan = 90 / 12 = 7,5 mL/menit'),
    isi('p2c', 2, 'Porositas suatu tanah 42%. Berapa air yang bisa ditampung 500 mL tanah itu?', 210, 'mL', ['%', 'menit'], 'V air = porositas × V tanah\nV air = 0,42 × 500 mL = 210 mL'),
    isi('p2d', 2, 'Laju resapan sebuah kebun 18 mL/menit. Berapa lama 270 mL air habis meresap?', 15, 'menit', ['mL', '%'], 't = V air / laju resapan\nt = 270 / 18 = 15 menit'),
    pg('p2e', 2, 'Lapangan mana yang paling cepat tergenang saat hujan deras?', ['R', 'P', 'Q', 'Ketiganya sama'], 'Laju resapan R paling kecil, jadi airnya paling lama tertahan di atas.', { tabel: [['Lapangan', 'Laju resapan (mL/menit)'], ['P', '45'], ['Q', '20'], ['R', '4']], tabelPolos: true }),
    bs('p2f', 2, 'Tanah yang porositasnya paling besar pasti meresapkan air paling cepat.', false, 'Tanah liat porositasnya besar, tetapi porinya sangat kecil, jadi airnya lewat dengan lambat.'),
    semua('p2g', 1, 'Pilih semua ciri tanah liat.', ['Butirnya sangat halus', 'Lengket saat basah', 'Air sulit meresap'], ['Cepat kering'], 'Tanah yang cepat kering adalah tanah pasir.'),
    pasang('p2h', 1, 'Pasangkan tanah dengan keadaannya sesudah hujan.', [['Pasir', 'segera kering'], ['Lempung', 'lembap, tidak tergenang'], ['Liat', 'tergenang lama']], 'Ukuran pori menentukan cepatnya air turun.'),
    urut('p2i', 2, 'Urutkan tanah dari yang resapannya paling lambat.', ['30 mL dalam 10 menit', '60 mL dalam 6 menit', '200 mL dalam 8 menit', '160 mL dalam 2 menit'], 'laju resapan = V air / t\nBerturut-turut 3, 10, 25, dan 80 mL/menit.'),
    pg('p2j', 3, 'Halaman sekolah ditutup semen seluruhnya. Akibat yang paling mungkin…', ['Air hujan lebih cepat menggenang dan air tanah berkurang', 'Porositas tanah di bawahnya bertambah', 'Air hujan lebih cepat meresap', 'Hujan menjadi lebih jarang'], 'Air tidak punya jalan masuk. Karena itu dibuat lubang resapan atau biopori.'),
    isi('p2k', 3, 'Tanah 250 cm³ berporositas 48% sudah terisi 75 mL air. Berapa mL lagi yang bisa ditampung?', 45, 'mL', ['%', 'menit'], 'V air paling banyak = 0,48 × 250 mL = 120 mL\nsisa = 120 mL − 75 mL = 45 mL'),
    baru('p2l', 1, r => { const { V, p } = bukan(r, r => ({ V: pilih(r, [50, 120, 160, 180, 350, 400, 450, 500, 600]), p: r(28, 56) }), ({ V, p }) => !Number.isInteger(b(V * p / 10))); return isi('p2l', 1, `Tanah ${V} mL menampung ${angka(b(V * p / 100))} mL air sampai penuh. Berapa porositasnya?`, p, '%', ['mL', 'menit'], `porositas = V air / V tanah × 100%\nporositas = ${angka(b(V * p / 100))} / ${V} × 100% = ${p}%`); }),
    baru('p2m', 1, r => { const { t, l } = bukan(r, r => ({ t: r(2, 20), l: r(3, 90) / 2 }), ({ t, l }) => [240, 180, 300, 80, 15, 100, 200].includes(t * l)); return isi('p2m', 1, `Air ${angka(t * l)} mL meresap dalam ${t} menit. Berapa laju resapannya?`, l, 'mL/menit', ['mL', '%'], `laju resapan = V air / t\nlaju resapan = ${angka(t * l)} / ${t} = ${angka(l)} mL/menit`); })
  ]
};

// ═══ Pertemuan 3 ═══
const TANAMAN = [['Tanaman', 'pH yang cocok'], ['Teh', '4,5 sampai 5,5'], ['Kentang', '5,0 sampai 6,0'], ['Padi', '5,5 sampai 7,0'], ['Cabai', '6,0 sampai 7,0']];
const P3 = {
  menit: 13, tujuan: ['Memilih tanaman dari pH tanah', 'Memperkirakan populasi cacing dari petak contoh'],
  langkah: [
    langkah('Cabai yang kuning',
      bicara(['box', 'Sudah kusiram, sudah kunyanyikan. Cabaiku tetap kuning.', 'sedih'], ['bot', 'Coba ukur tanahnya dulu. Mungkin terlalu asam.']),
      cek('Untuk mengetahui tanah asam atau basa, dipakai…', ['Kertas indikator pH', 'Termometer', 'Neraca pegas'], 'Tanah dicampur air suling, lalu airnya diuji.', 'Alat mana yang mengukur pH?')),
    langkah('pH tanah',
      teks('pH di bawah 7 berarti **asam**, 7 **netral**, di atas 7 **basa**. Tiap tanaman punya pH yang disukai.'),
      tabel(TANAMAN),
      cek('Tanah ber-pH 5,8 cocok untuk…', ['Kentang dan padi', 'Cabai dan teh', 'Teh saja'], '5,8 masuk ke 5,0 sampai 6,0 dan juga 5,5 sampai 7,0.', 'Cari semua rentang yang memuat 5,8.')),
    langkah('Kapur pertanian',
      teks('Tanah yang terlalu asam diberi **kapur pertanian** (dolomit) supaya pH-nya naik.'),
      alat('KapurTanah', 'Tambahkan kapurnya. Lihat tanaman apa yang menjadi cocok.', { misi: { a: 6, b: 7, teks: 'Buat tanahnya cocok untuk cabai.', hasil: 'Perlu pH 6,0 sampai 7,0. Kalau kebanyakan kapur, tanahnya menjadi basa dan tidak ada yang cocok.' } })),
    langkah('Penghuni tanah',
      teks('**Cacing** membuat lubang, sehingga udara dan air mudah masuk. **Bakteri dan jamur** pengurai mengubah sisa makhluk hidup menjadi **unsur hara**.'),
      cek('Petani menyemprot racun yang ikut membunuh cacing. Lama-lama tanahnya…', ['Menjadi padat', 'Menjadi lebih gembur', 'Tidak berubah'], 'Tidak ada lagi yang membuat lubang udara.', 'Siapa yang biasanya menggemburkan tanah?')),
    langkah('Menghitung tanpa menggali semuanya',
      alat('PetakCacing', 'Tiap petak luasnya 0,25 m². Ketuk untuk menggali.', { misi: { teks: 'Gali keempat petak, lalu lihat kepadatannya.', hasil: 'Rata-rata 9 ekor tiap petak, jadi 36 ekor/m².' } }),
      rumus('kepadatan = jumlah cacing / luas petak'),
      rumus('populasi = kepadatan × luas lahan')),
    langkah('Contoh hitungan',
      contoh('Kebun kakao', 'Di petak 0,25 m² ditemukan 9 cacing. Luas kebunnya 75 m². Berapa perkiraan populasinya?', [
        ['kepadatan = jumlah cacing / luas petak', 'kepadatan = 9 / 0,25 = 36 ekor/m²'],
        ['populasi = kepadatan × luas lahan', 'populasi = 36 × 75 = 2.700 ekor']
      ], '2.700 ekor'),
      cekAngka('Di petak 0,25 m² ditemukan 4 cacing. Berapa kepadatannya?', 16, 'ekor/m²', '4 / 0,25 = 16.', 'Dalam 1 m² ada berapa petak 0,25 m²?', 'kepadatan = 4 / 0,25 = 16 ekor/m²')),
    langkah('Ringkasan',
      catat('Tanah asam pH-nya di bawah 7. **Kapur pertanian** menaikkannya.', 'Tanah subur: pH cocok, cukup bahan organik, gembur, banyak organisme.', '**kepadatan = jumlah cacing / luas petak**', '**populasi = kepadatan × luas lahan**'))
  ],
  latihan: [
    isi('p3a', 1, 'Di petak 0,25 m² ditemukan 5 cacing. Berapa kepadatannya?', 20, 'ekor/m²', ['ekor', 'm²'], 'kepadatan = jumlah cacing / luas petak\nkepadatan = 5 / 0,25 = 20 ekor/m²'),
    isi('p3b', 1, 'Kepadatan cacing 14 ekor/m². Luas kebunnya 85 m². Berapa perkiraan populasinya?', 1190, 'ekor', ['ekor/m²', 'm²'], 'populasi = kepadatan × luas lahan\npopulasi = 14 × 85 = 1.190 ekor'),
    pg('p3c', 1, 'Tanah ber-pH 4,7 paling cocok untuk…', ['Teh', 'Cabai', 'Padi', 'Kentang'], '4,7 hanya masuk ke rentang teh.', { tabel: TANAMAN, tabelPolos: true }),
    pg('p3d', 2, 'Tanah ber-pH 5,2 ingin ditanami cabai. Langkah yang tepat adalah…', ['Menambah kapur pertanian', 'Menambah cuka', 'Menambah pasir', 'Menyiram lebih sering'], 'pH-nya harus dinaikkan ke 6,0 sampai 7,0.'),
    bs('p3e', 1, 'Tanah yang penuh cacing biasanya tanda tanah yang buruk.', false, 'Cacing menyukai tanah yang lembap, gembur, dan banyak bahan organiknya. Itu tanda tanah yang baik.'),
    isi('p3f', 3, 'Empat petak 0,25 m² berisi 3, 6, 5, dan 6 cacing. Berapa kepadatan rata-ratanya?', 20, 'ekor/m²', ['ekor', 'm²'], 'rata-rata = (3 + 6 + 5 + 6) / 4 = 5 ekor\nkepadatan = 5 / 0,25 = 20 ekor/m²'),
    pasang('p3g', 1, 'Pasangkan pH dengan sifat tanahnya.', [['4,9', 'asam'], ['7,0', 'netral'], ['8,1', 'basa']], 'Batasnya 7.'),
    semua('p3h', 1, 'Pilih semua ciri tanah subur.', ['Gembur', 'Banyak bahan organik', 'Banyak organisme pengurai'], ['Sangat asam'], 'Tanah yang sangat asam membuat akar sulit menyerap unsur hara.'),
    urut('p3i', 2, 'Urutkan lahan dari yang paling subur untuk cabai.', ['pH 6,5, organik 5%, cacing 32 ekor/m²', 'pH 6,1, organik 3%, cacing 14 ekor/m²', 'pH 5,4, organik 2%, cacing 6 ekor/m²', 'pH 4,3, organik 1%, cacing 0 ekor/m²'], 'Bandingkan ketiga datanya, jangan hanya satu.'),
    pg('p3j', 2, 'Kenapa petak contoh diambil di beberapa tempat, bukan satu saja?', ['Supaya hasilnya mewakili seluruh lahan', 'Supaya cacingnya tidak lari', 'Supaya pH-nya naik', 'Supaya lebih cepat selesai'], 'Cacing tidak tersebar rata. Satu petak bisa kebetulan penuh atau kosong.'),
    pg('p3k', 3, 'Kepadatan cacing tahun lalu 30 ekor/m², sekarang 12 ekor/m². Data mana yang paling perlu diperiksa untuk mencari penyebabnya?', ['Pemakaian pestisida setahun terakhir', 'Warna pagar kebun', 'Nama pemilik kebun', 'Jumlah tetangga kebun'], 'Pestisida bisa membunuh organisme tanah. Kelembapan dan pH juga layak diperiksa.'),
    baru('p3l', 1, r => { const n = bukan(r, r => r(2, 15), x => [6, 8, 1].includes(x)), t = pilih(r, ['kebun', 'halaman', 'ladang', 'taman']); return isi('p3l', 1, `Di petak 0,25 m² di ${t} ditemukan ${n} cacing. Berapa kepadatannya?`, n * 4, 'ekor/m²', ['ekor', 'm²'], `kepadatan = jumlah cacing / luas petak\nkepadatan = ${n} / 0,25 = ${n * 4} ekor/m²`); }),
    baru('p3m', 1, r => { const { k, L } = bukan(r, r => ({ k: r(4, 45), L: r(4, 60) * 5 }), ({ k, L }) => (k === 24 && L === 50) || (k === 18 && L === 60) || (k === 25 && L === 40) || (k === 40 && L === 25)); return isi('p3m', 1, `Kepadatan cacing ${k} ekor/m². Luas lahannya ${L} m². Berapa perkiraan populasinya?`, k * L, 'ekor', ['ekor/m²', 'm²'], `populasi = kepadatan × luas lahan\npopulasi = ${k} × ${L} = ${angka(k * L)} ekor`); }),
    baru('p3n', 2, r => { const n = r(3, 14), L = r(2, 30) * 10; return isi('p3n', 2, `Di petak 0,25 m² ditemukan ${n} cacing. Luas lahannya ${L} m². Berapa perkiraan populasinya?`, n * 4 * L, 'ekor', ['ekor/m²', 'm²'], `kepadatan = ${n} / 0,25 = ${n * 4} ekor/m²\npopulasi = ${n * 4} × ${L} = ${angka(n * 4 * L)} ekor`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 13, tujuan: ['Menjelaskan daur air dan daur karbon', 'Mengolah data curah hujan'],
  langkah: [
    langkah('Mengejar setetes air',
      bicara(['box', 'Tetes ini kemarin di sungai, hari ini di awan. Tiketnya apa?', 'senang'], ['bot', 'Panas Matahari. Gratis dan bolak-balik.']),
      cek('Air sungai bisa sampai ke awan karena…', ['Menguap terkena panas Matahari', 'Diisap awan', 'Terbawa ombak'], 'Penguapan air disebut **evaporasi**.', 'Apa yang terjadi pada air yang terkena panas?')),
    langkah('Daur air',
      tabel([['Proses', 'Yang terjadi'], ['Evaporasi', 'air menguap dari laut, sungai, tanah'], ['Transpirasi', 'air dilepas tumbuhan lewat daun'], ['Kondensasi', 'uap menjadi titik air, membentuk awan'], ['Presipitasi', 'air turun sebagai hujan'], ['Infiltrasi', 'air meresap ke tanah'], ['Limpasan', 'air mengalir di permukaan']]),
      cekLain({ ...urut('', 1, 'Urutkan perjalanan setetes air laut sampai masuk ke tanah.', ['Evaporasi', 'Kondensasi', 'Presipitasi', 'Infiltrasi'], 'Menguap, menjadi awan, turun, lalu meresap.'), ya: 'Dari tanah, air bisa naik lagi lewat akar dan daun.', tidak: 'Menguap dulu, lalu jadi awan.' })),
    langkah('Kalau hutannya hilang',
      alat('HutanHujan', 'Kurangi pohonnya. Hujannya tetap 100 mm.', { misi: { teks: 'Tebang sampai habis. Berapa limpasannya?', hasil: '60 mm, enam kali lipat dibanding saat hutannya utuh. Itu yang membawa tanah dan banjir.' } }),
      cek('Hutan ditebang. Yang berkurang adalah…', ['Infiltrasi dan transpirasi', 'Limpasan', 'Curah hujan yang jatuh ke tanah'], 'Tidak ada akar yang membuka jalan air dan tidak ada daun yang melepas uap.', 'Proses mana yang memerlukan pohon?')),
    langkah('Data curah hujan',
      tabel([['Bulan', 'Sep', 'Okt', 'Nov', 'Des'], ['Hujan (mm)', 85, 125, 165, 245]]),
      rumus('rata-rata = jumlah data / banyak data'),
      contoh('Empat bulan', 'Berapa rata-rata curah hujan dari tabel di atas?', [['rata-rata = jumlah data / banyak data', 'rata-rata = (85 + 125 + 165 + 245) / 4 = 155 mm']], '155 mm'),
      cekAngka('Curah hujan tiga bulan 45, 70, dan 110 mm. Berapa rata-ratanya?', 75, 'mm', '225 / 3 = 75.', 'Jumlahkan ketiganya, lalu bagi 3.', 'rata-rata = (45 + 70 + 110) / 3 = 75 mm')),
    langkah('Daur karbon',
      teks('Karbon juga berputar. **Fotosintesis** mengambil CO₂ dari udara. **Respirasi**, **penguraian**, dan **pembakaran** mengembalikannya.'),
      alat('Pilah', 'Prosesnya mengambil atau melepas CO₂?', { sebut: 'Proses', kotak: ['Mengambil CO₂', 'Melepas CO₂'], isi: [
        ['Padi berfotosintesis', 0, 'CO₂ diubah menjadi gula.'],
        ['Kita bernapas', 1, 'Udara yang kita embuskan mengandung lebih banyak CO₂.'],
        ['Jerami dibakar', 1, 'Karbon yang tersimpan lepas sekaligus.'],
        ['Fitoplankton di laut berfotosintesis', 0, 'Laut ikut menyerap banyak CO₂.'],
        ['Daun busuk diuraikan jamur', 1, 'Penguraian melepas CO₂ sedikit demi sedikit.'],
        ['Mobil memakai bensin', 1, 'Karbon dari dalam bumi pindah ke udara.']
      ], misi: { teks: 'Kelompokkan keenam proses.', hasil: 'Yang mengambil hanya fotosintesis. Karena itu pohon dan laut sangat penting.' } })),
    langkah('Karbon di dalam tanah',
      teks('Bahan organik tanah adalah **simpanan karbon**. Membakar sisa panen melepas simpanan itu ke udara dan membuat tanah lebih miskin.'),
      cek('Cara terbaik memanfaatkan jerami sesudah panen adalah…', ['Dikomposkan dan dikembalikan ke sawah', 'Dibakar di sawah', 'Dibuang ke sungai'], 'Karbon dan unsur haranya kembali ke tanah.', 'Cara mana yang membuat karbonnya tetap di tanah?')),
    langkah('Ringkasan',
      catat('Daur air: **evaporasi, transpirasi, kondensasi, presipitasi, infiltrasi, limpasan**.', 'Hutan hilang: infiltrasi berkurang, limpasan bertambah.', 'Hanya **fotosintesis** yang mengambil CO₂.', '**rata-rata = jumlah data / banyak data**'))
  ],
  latihan: [
    isi('p4a', 1, 'Curah hujan empat bulan 55, 95, 140, dan 190 mm. Berapa rata-ratanya?', 120, 'mm', ['bulan', '%'], 'rata-rata = jumlah data / banyak data\nrata-rata = (55 + 95 + 140 + 190) / 4 = 120 mm'),
    isi('p4b', 1, 'Curah hujan tertinggi 275 mm dan terendah 40 mm. Berapa selisihnya?', 235, 'mm', ['bulan', '%'], 'selisih = 275 mm − 40 mm = 235 mm'),
    pasang('p4c', 1, 'Pasangkan proses dengan kejadiannya.', [['Transpirasi', 'uap air keluar dari daun'], ['Presipitasi', 'hujan turun'], ['Infiltrasi', 'air meresap ke tanah'], ['Limpasan', 'air mengalir di permukaan']], 'Limpasan yang besar membawa tanah ke sungai.'),
    pg('p4d', 1, 'Titik air di luar gelas es teh mirip dengan proses…', ['Kondensasi', 'Evaporasi', 'Infiltrasi', 'Transpirasi'], 'Uap air di udara mendingin lalu menjadi titik air.'),
    bs('p4e', 1, 'Tumbuhan ikut mengembalikan air ke udara.', true, 'Lewat transpirasi, air dari akar dilepas sebagai uap di daun.'),
    semua('p4f', 1, 'Pilih semua yang menambah CO₂ di udara.', ['Membakar batu bara', 'Hewan bernapas', 'Membakar hutan'], ['Menanam pohon'], 'Pohon mengambil CO₂ untuk fotosintesis.'),
    urut('p4g', 2, 'Urutkan perjalanan karbon dari udara sampai kembali ke udara.', ['CO₂ diserap daun', 'Menjadi gula di tumbuhan', 'Dimakan kambing', 'Dilepas saat kambing bernapas'], 'Karbonnya hanya berpindah, tidak hilang.'),
    pg('p4h', 2, 'Bulan yang paling perlu diwaspadai untuk banjir adalah…', ['Desember', 'September', 'Oktober', 'November'], 'Curah hujannya paling tinggi, 290 mm.', { tabel: [['Bulan', 'Curah hujan (mm)'], ['September', '75'], ['Oktober', '135'], ['November', '220'], ['Desember', '290']], tabelPolos: true }),
    pg('p4i', 2, 'Sesudah bukit digunduli, sungai di bawahnya lebih keruh saat hujan. Penjelasannya…', ['Limpasan membawa tanah ke sungai', 'Air sungai menguap', 'Hujannya membawa lumpur dari awan', 'Infiltrasi bertambah'], 'Tanpa akar dan serasah, tanahnya mudah hanyut.'),
    isi('p4j', 3, 'Rata-rata curah hujan lima bulan 130 mm. Empat bulan pertama 90, 110, 150, dan 160 mm. Berapa curah hujan bulan kelima?', 140, 'mm', ['bulan', '%'], 'jumlah seluruhnya = 130 mm × 5 = 650 mm\njumlah empat bulan = 90 mm + 110 mm + 150 mm + 160 mm = 510 mm\nbulan kelima = 650 mm − 510 mm = 140 mm'),
    isi('p4k', 2, 'Dari 80 mm hujan, 52 mm meresap ke tanah. Sisanya mengalir di permukaan. Berapa persen yang mengalir?', 35, '%', ['mm', 'bulan'], 'limpasan = 80 mm − 52 mm = 28 mm\npersen limpasan = 28 / 80 × 100% = 35%'),
    baru('p4l', 1, r => { const D = bukan(r, r => [r(8, 20) * 5, r(14, 30) * 5, r(20, 40) * 5, r(30, 55) * 5], D => D.reduce((a, x) => a + x, 0) % 4 || new Set(D).size < 4), h = D.reduce((a, x) => a + x, 0) / 4; return isi('p4l', 1, `Curah hujan empat bulan ${D[0]}, ${D[1]}, ${D[2]}, dan ${D[3]} mm. Berapa rata-ratanya?`, h, 'mm', ['bulan', '%'], `rata-rata = jumlah data / banyak data\nrata-rata = (${D.join(' + ')}) / 4 = ${h} mm`); }),
    baru('p4m', 2, r => { const { H, p } = bukan(r, r => ({ H: r(4, 24) * 10, p: r(3, 14) * 5 }), ({ H, p }) => !Number.isInteger(H * p / 100)), l = H * p / 100; return isi('p4m', 2, `Dari ${H} mm hujan, ${H - l} mm meresap ke tanah. Sisanya mengalir di permukaan. Berapa persen yang mengalir?`, p, '%', ['mm', 'bulan'], `limpasan = ${H} mm − ${H - l} mm = ${l} mm\npersen limpasan = ${l} / ${H} × 100% = ${p}%`); })
  ]
};

// ═══ Pertemuan 5 ═══
const EMISI = [['Kegiatan', 'Faktor emisi'], ['Sepeda motor', '0,1 kg CO₂ per km'], ['Mobil', '0,2 kg CO₂ per km'], ['Listrik', '0,8 kg CO₂ per kWh'], ['Sampah dibuang', '0,5 kg CO₂ per kg']];
const P5 = {
  menit: 13, tujuan: ['Menghitung jejak karbon harian', 'Memperkirakan banyak pohon untuk menyerapnya'],
  langkah: [
    langkah('Box menghitung asap',
      bicara(['box', 'Aku cuma naik motor, menyalakan kipas, dan buang sampah. Mana asapnya?', 'biasa'], ['bot', 'Kipasmu tidak berasap. Pembangkit listriknya yang berasap.']),
      cek('Menyalakan TV ikut menghasilkan CO₂, karena…', ['Sebagian besar listrik kita dari membakar bahan bakar fosil', 'TV mengeluarkan asap', 'Layarnya bernapas'], 'CO₂-nya keluar di pembangkit, jauh dari rumah.', 'Dari mana listrik di rumahmu berasal?')),
    langkah('Faktor emisi',
      teks('**Jejak karbon** adalah massa CO₂ yang dihasilkan kegiatan kita. Tiap kegiatan punya **faktor emisi**. Angka ini perkiraan untuk latihan.'),
      tabel(EMISI),
      rumus('jejak karbon = jumlah kegiatan × faktor emisi'),
      cekAngka('Ayah naik motor 22 km. Berapa jejak karbonnya?', 2.2, 'kg CO₂', '22 × 0,1 = 2,2.', 'Lihat faktor emisi sepeda motor.', 'jejak karbon = jumlah kegiatan × faktor emisi\njejak karbon = 22 × 0,1 = 2,2 kg CO₂')),
    langkah('Listrik dalam kWh',
      rumus('energi = P × t / 1.000', ['energi', 'energi listrik', 'kWh'], ['P', 'daya alat', 'W'], ['t', 'lama menyala', 'jam']),
      contoh('Kipas angin', 'Kipas 40 W menyala 6 jam. Berapa jejak karbonnya?', [
        ['energi = P × t / 1.000', 'energi = (40 × 6) / 1.000 = 0,24 kWh'],
        ['jejak karbon = energi × faktor emisi', 'jejak karbon = 0,24 × 0,8 = 0,192 kg CO₂']
      ], '0,192 kg CO₂'),
      cekAngka('Kulkas 100 W menyala 24 jam. Berapa energinya?', 2.4, 'kWh', '100 × 24 = 2.400 Wh.', 'Kalikan, lalu bagi 1.000.', 'energi = P × t / 1.000\nenergi = (100 × 24) / 1.000 = 2,4 kWh')),
    langkah('Susun harimu',
      alat('JejakHari', 'Ubah ketiga kebiasaan ini. Lihat pohonnya.', { misi: { t: 2, teks: 'Turunkan jejak karbonnya sampai 2 kg CO₂ atau kurang.', hasil: 'Ada banyak cara. Mengurangi motor dan listrik paling terasa.' } })),
    langkah('Dibayar dengan pohon',
      teks('Satu pohon dewasa menyerap kira-kira **20 kg CO₂ per tahun**.'),
      rumus('banyak pohon = CO₂ setahun / 20'),
      contoh('Keluarga Zahra', 'Jejak karbonnya 2,5 kg CO₂ per hari. Berapa pohon untuk menyerapnya?', [
        ['CO₂ setahun = jejak harian × 365', 'CO₂ setahun = 2,5 × 365 = 912,5 kg'],
        ['banyak pohon = CO₂ setahun / 20', 'banyak pohon = 912,5 / 20 = 45,625', 'Pohon tidak bisa dipotong, jadi dibulatkan ke atas.']
      ], '46 pohon'),
      cekAngka('Sebuah kelas menghasilkan 1.300 kg CO₂ setahun. Berapa pohon yang diperlukan?', 65, 'pohon', '1.300 / 20 = 65.', 'Satu pohon menyerap 20 kg.', 'banyak pohon = 1.300 / 20 = 65 pohon')),
    langkah('Mana yang paling berarti?',
      cek('Sehari-hari Rizki naik motor 14 km, memakai listrik 0,5 kWh, dan membuang sampah 0,4 kg. Penyumbang terbesarnya…', ['Motor', 'Listrik', 'Sampah'], 'Motor 1,4 kg, listrik 0,4 kg, sampah 0,2 kg CO₂.', 'Hitung ketiganya dengan faktor emisinya.'),
      ingat('Kurangi yang paling besar dulu. Hasilnya paling terasa.')),
    langkah('Ringkasan',
      catat('**jejak karbon = jumlah kegiatan × faktor emisi**', '**energi = P × t / 1.000**, dalam kWh.', 'Satu pohon menyerap kira-kira 20 kg CO₂ per tahun.', 'Banyak pohon selalu dibulatkan ke atas.'))
  ],
  latihan: [
    isi('p5a', 1, 'Mobil menempuh 35 km (0,2 kg CO₂ per km). Berapa jejak karbonnya?', 7, 'kg CO₂', ['km', 'kWh'], 'jejak karbon = jumlah kegiatan × faktor emisi\njejak karbon = 35 × 0,2 = 7 kg CO₂'),
    isi('p5b', 1, 'Lampu 15 W menyala 8 jam. Berapa energinya?', .12, 'kWh', ['W', 'jam'], 'energi = P × t / 1.000\nenergi = (15 × 8) / 1.000 = 0,12 kWh'),
    isi('p5c', 2, 'AC 400 W menyala 5 jam (0,8 kg CO₂ per kWh). Berapa jejak karbonnya?', 1.6, 'kg CO₂', ['kWh', 'W'], 'energi = (400 × 5) / 1.000 = 2 kWh\njejak karbon = 2 × 0,8 = 1,6 kg CO₂'),
    isi('p5d', 2, 'Jejak karbon sebuah keluarga 4 kg CO₂ per hari. Berapa pohon untuk menyerapnya selama 365 hari (20 kg per pohon)?', 73, 'pohon', ['kg CO₂', 'km'], 'CO₂ setahun = 4 × 365 = 1.460 kg\nbanyak pohon = 1.460 / 20 = 73 pohon'),
    bs('p5e', 1, 'Berjalan kaki ke sekolah hampir tidak menambah jejak karbon.', true, 'Tidak ada bahan bakar yang dibakar.'),
    pg('p5f', 2, 'Kegiatan mana yang jejak karbonnya paling besar?', ['Mobil 12 km', 'Motor 20 km', 'Listrik 2 kWh', 'Sampah 3 kg'], 'Mobil 2,4 kg, motor 2 kg, listrik 1,6 kg, sampah 1,5 kg CO₂.', { tabel: EMISI, tabelPolos: true }),
    semua('p5g', 1, 'Pilih semua yang menurunkan jejak karbon.', ['Mematikan lampu yang tidak dipakai', 'Bersepeda ke sekolah', 'Mengomposkan sisa makanan'], ['Naik mobil sendiri-sendiri'], 'Satu mobil yang diisi empat orang jauh lebih hemat daripada empat mobil.'),
    pasang('p5h', 1, 'Pasangkan kegiatan dengan jejak karbonnya.', [['Motor 5 km', '0,5 kg CO₂'], ['Mobil 5 km', '1 kg CO₂'], ['Listrik 5 kWh', '4 kg CO₂']], '5 × 0,1 = 0,5\n5 × 0,2 = 1\n5 × 0,8 = 4'),
    urut('p5i', 2, 'Urutkan alat dari yang energinya paling kecil.', ['Cas HP 10 W, 3 jam', 'Lampu 20 W, 5 jam', 'Kipas 60 W, 4 jam', 'Setrika 300 W, 1 jam'], 'energi = P × t / 1.000\nBerturut-turut 0,03, 0,1, 0,24, dan 0,3 kWh.'),
    isi('p5j', 3, 'Ilham mengganti motor 6 km per hari dengan sepeda selama 24 hari sekolah. Berapa CO₂ yang dihemat?', 14.4, 'kg CO₂', ['km', 'kWh'], 'jarak = 6 × 24 = 144 km\nCO₂ yang dihemat = 144 × 0,1 = 14,4 kg CO₂'),
    pg('p5k', 3, 'Menanam pohon saja belum cukup, karena…', ['Pohon perlu bertahun-tahun untuk menyerap CO₂ yang kita lepas dalam sebentar', 'Pohon tidak menyerap CO₂', 'Pohon menambah jejak karbon motor', 'CO₂ hanya hilang kalau hujan'], 'Mengurangi pemakaian tetap yang paling cepat hasilnya.'),
    baru('p5l', 1, r => { const [n, k, s] = pilih(r, [['Motor menempuh', .1, 'km'], ['Mobil menempuh', .2, 'km'], ['Rumah memakai listrik', .8, 'kWh'], ['Kantin membuang sampah', .5, 'kg']]), x = bukan(r, r => r(4, 48), x => [15, 25, 12, 8, 5, 6, 10].includes(x)); return isi('p5l', 1, `${n} ${x} ${s} (${angka(k)} kg CO₂ per ${s}). Berapa jejak karbonnya?`, b(x * k), 'kg CO₂', ['km', 'kWh'], `jejak karbon = jumlah kegiatan × faktor emisi\njejak karbon = ${x} × ${angka(k)} = ${angka(b(x * k))} kg CO₂`); }),
    baru('p5m', 1, r => { const { P, t } = bukan(r, r => ({ P: pilih(r, [10, 15, 20, 40, 45, 60, 75, 90, 120, 150, 200, 350]), t: r(2, 12) }), ({ P, t }) => (P === 10 && t === 10) || (P === 80 && t === 5)), n = pilih(r, ['Alat', 'Lampu taman', 'Pompa', 'Kipas']); return isi('p5m', 1, `${n} ${P} W menyala ${t} jam. Berapa energinya?`, b(P * t / 1000), 'kWh', ['W', 'jam'], `energi = P × t / 1.000\nenergi = (${P} × ${t}) / 1.000 = ${angka(b(P * t / 1000))} kWh`); }),
    baru('p5n', 2, r => { const n = bukan(r, r => r(11, 95), x => [30, 20, 37].includes(x)); return isi('p5n', 2, `Sebuah kantor menghasilkan ${angka(n * 20)} kg CO₂ setahun. Berapa pohon untuk menyerapnya (20 kg per pohon)?`, n, 'pohon', ['kg CO₂', 'km'], `banyak pohon = CO₂ setahun / 20\nbanyak pohon = ${angka(n * 20)} / 20 = ${n} pohon`); })
  ]
};

// ═══ Pertemuan 6 ═══
const P6 = {
  menit: 11, tujuan: ['Mengenali sumber dan dampak pencemaran tanah', 'Menghitung kelebihan dari batas aman'],
  langkah: [
    langkah('Cairan hitam',
      bicara(['box', 'Dari tumpukan sampah itu keluar air hitam. Larinya ke sawah!', 'sedih'], ['bot', 'Itu air lindi. Ia membawa apa saja yang ada di tumpukan.']),
      cek('Air lindi berbahaya bagi sawah karena…', ['Zat berbahaya ikut meresap ke tanah', 'Warnanya hitam', 'Airnya terlalu dingin'], 'Logam dari baterai dan zat dari plastik bisa ikut terbawa.', 'Air itu sudah melewati apa saja?')),
    langkah('Siapa pencemarnya?',
      alat('Pilah', 'Dari mana pencemar ini biasanya datang?', { sebut: 'Pencemar', kotak: ['Rumah tangga', 'Pertanian', 'Bengkel', 'Tambang'], isi: [
        ['Baterai jam dinding', 0, 'Kumpulkan terpisah, jangan dicampur sampah biasa.'],
        ['Sisa pestisida', 1, 'Bisa membunuh organisme tanah.'],
        ['Oli bekas', 2, 'Menutup pori tanah sehingga air sulit meresap.'],
        ['Merkuri pengolah emas', 3, 'Masuk ke ikan, lalu ke manusia.'],
        ['Popok sekali pakai', 0, 'Plastiknya bertahan ratusan tahun.'],
        ['Pupuk kimia berlebihan', 1, 'Lama-lama tanah bisa menjadi asam.']
      ], misi: { teks: 'Cari sumber keenam pencemar.', hasil: 'Rumah kita sendiri termasuk salah satu sumbernya.' } })),
    langkah('Dampaknya',
      tabel([['Pencemar', 'Dampaknya'], ['Plastik', 'air dan udara sulit lewat'], ['Pestisida', 'cacing dan pengurai mati'], ['Logam berat', 'terserap tanaman, lalu termakan'], ['Oli', 'pori tanah tertutup']]),
      cek('Kangkung di dekat tempat pembuangan tampak segar. Aman dimakan?', ['Belum tentu, logam berat tidak terlihat', 'Pasti aman karena segar', 'Aman kalau dicuci'], 'Logam yang sudah terserap ada di dalam jaringan tanaman, tidak hilang dengan dicuci.', 'Logam yang terserap akar ada di mana?')),
    langkah('Berapa jauh dari batas aman?',
      rumus('kelebihan = (kadar − batas) / batas × 100%', ['kadar', 'hasil pengukuran', 'mg/kg'], ['batas', 'batas aman', 'mg/kg']),
      contoh('Tanah dekat bengkel', 'Batas aman timbal 100 mg/kg. Hasil ukurnya 175 mg/kg. Berapa kelebihannya?', [['kelebihan = (kadar − batas) / batas × 100%', 'kelebihan = (175 − 100) / 100 × 100% = 75%', 'Pembaginya batas aman, bukan kadarnya.']], '75%'),
      cekAngka('Batas aman suatu logam 40 mg/kg. Hasil ukurnya 52 mg/kg. Berapa kelebihannya?', 30, '%', '12 / 40 = 0,3.', 'Kurangkan dulu, lalu bagi dengan batas aman.', 'kelebihan = (52 − 40) / 40 × 100% = 30%')),
    langkah('Makin jauh, makin aman?',
      alat('JarakTimbal', 'Ambil contoh tanah pada jarak yang berbeda dari bengkel aki.', { misi: { i: 6, teks: 'Cari titik terdekat yang kadarnya sudah aman.', hasil: '60 m, kadarnya 96 mg/kg. Pada 50 m masih 18% di atas batas.' } })),
    langkah('Mencegah lebih murah',
      cek('Baterai bekas di rumah sebaiknya…', ['Dikumpulkan di tempat sampah khusus', 'Dikubur di halaman', 'Dibakar bersama sampah'], 'Sampah seperti baterai dan lampu disebut limbah B3.', 'Cara mana yang tidak memindahkan logamnya ke tanah atau udara?')),
    langkah('Ringkasan',
      catat('Sumber pencemar: rumah tangga, pertanian, bengkel, tambang, industri.', 'Logam berat bisa masuk ke tanaman dan tidak hilang dengan dicuci.', '**kelebihan = (kadar − batas) / batas × 100%**', 'Baterai, lampu, dan oli jangan dicampur sampah biasa.'))
  ],
  latihan: [
    isi('p6a', 1, 'Batas aman timbal 100 mg/kg. Contoh tanah berisi 115 mg/kg. Berapa kelebihannya?', 15, '%', ['mg/kg', 'kg'], 'kelebihan = (kadar − batas) / batas × 100%\nkelebihan = (115 − 100) / 100 × 100% = 15%'),
    isi('p6b', 2, 'Batas aman kadmium 3 mg/kg. Contoh tanah berisi 5,1 mg/kg. Berapa kelebihannya?', 70, '%', ['mg/kg', 'kg'], 'kelebihan = (5,1 − 3) / 3 × 100% = 70%'),
    pg('p6c', 2, 'Batas aman suatu logam 80 mg/kg. Contoh tanah mana yang aman?', ['Q', 'P', 'R', 'S'], 'Hanya Q yang kadarnya di bawah 80 mg/kg.', { tabel: [['Contoh', 'Kadar (mg/kg)'], ['P', '92'], ['Q', '74'], ['R', '81'], ['S', '120']], tabelPolos: true }),
    pasang('p6d', 1, 'Pasangkan pencemar dengan dampaknya.', [['Pestisida', 'organisme tanah mati'], ['Oli bekas', 'pori tanah tertutup'], ['Timbal', 'meracuni tanaman dan yang memakannya']], 'Tiap pencemar merusak dengan cara yang berbeda.'),
    bs('p6e', 1, 'Sayuran yang menyerap logam berat menjadi aman setelah dicuci bersih.', false, 'Logamnya berada di dalam jaringan tanaman, tidak menempel di luar.'),
    semua('p6f', 1, 'Pilih semua yang termasuk limbah B3 di rumah.', ['Baterai bekas', 'Lampu neon pecah', 'Kaleng racun serangga'], ['Kulit pisang'], 'B3 singkatan dari bahan berbahaya dan beracun.'),
    pg('p6g', 2, 'Pupuk kimia dipakai berlebihan bertahun-tahun. Akibat yang mungkin…', ['Tanah menjadi asam dan organismenya berkurang', 'Tanah menjadi batu', 'Cacing bertambah banyak', 'Hujan berhenti turun'], 'Karena itu pupuk perlu ditakar dan dipadukan dengan pupuk organik.'),
    isi('p6h', 2, 'Dari 20 contoh tanah, 7 contoh melebihi batas aman. Berapa persen yang tercemar?', 35, '%', ['mg/kg', 'kg'], 'persen tercemar = 7 / 20 × 100% = 35%'),
    urut('p6i', 2, 'Batas aman 100 mg/kg. Urutkan contoh tanah dari yang kelebihannya paling kecil.', ['108 mg/kg', '134 mg/kg', '190 mg/kg', '265 mg/kg'], 'Berturut-turut 8%, 34%, 90%, dan 165% di atas batas.'),
    isi('p6j', 3, 'Kadar timbal suatu tanah 40% di atas batas aman 100 mg/kg. Berapa kadarnya?', 140, 'mg/kg', ['%', 'kg'], 'kelebihan = 0,4 × 100 mg/kg = 40 mg/kg\nkadar = 100 mg/kg + 40 mg/kg = 140 mg/kg'),
    pg('p6k', 3, 'Kadar timbal di dekat jalan raya lebih tinggi daripada di tengah kebun. Supaya kesimpulannya kuat, sebaiknya…', ['Mengambil banyak contoh pada beberapa jarak', 'Mengambil satu contoh di jalan', 'Hanya mengukur di musim hujan', 'Menebak dari warna tanahnya'], 'Satu contoh bisa kebetulan. Pola pada beberapa jarak lebih meyakinkan.'),
    baru('p6l', 1, r => { const { B, p } = bukan(r, r => ({ B: pilih(r, [20, 40, 50, 60, 80, 150, 200]), p: r(2, 36) * 5 }), ({ B, p }) => !Number.isInteger(B * p / 100)), k = B + B * p / 100; return isi('p6l', 1, `Batas aman suatu logam ${B} mg/kg. Contoh tanah berisi ${k} mg/kg. Berapa kelebihannya?`, p, '%', ['mg/kg', 'kg'], `kelebihan = (kadar − batas) / batas × 100%\nkelebihan = (${k} − ${B}) / ${B} × 100% = ${p}%`); }),
    baru('p6m', 2, r => { const N = pilih(r, [20, 25, 40, 50]), n = bukan(r, r => r(3, N - 4), x => !Number.isInteger(x * 100 / N)); return isi('p6m', 2, `Dari ${N} contoh tanah, ${n} contoh melebihi batas aman. Berapa persen yang tercemar?`, n * 100 / N, '%', ['mg/kg', 'kg'], `persen tercemar = ${n} / ${N} × 100% = ${n * 100 / N}%`); })
  ]
};

// ═══ Pertemuan 7 ═══
const P7 = {
  menit: 12, tujuan: ['Menjelaskan bioremediasi dan fitoremediasi', 'Menghitung persentase penurunan pencemar'],
  langkah: [
    langkah('Bunga di lahan tambang',
      bicara(['box', 'Siapa yang menanam bunga matahari di bekas tambang? Mau piknik?', 'senang'], ['bot', 'Bunganya sedang bekerja. Akarnya menyerap logam dari tanah.']),
      cek('Tanaman bisa membersihkan logam dari tanah lewat…', ['Akarnya', 'Bunganya', 'Bijinya'], 'Logam yang larut di air tanah ikut terserap.', 'Bagian mana yang menyentuh tanah?')),
    langkah('Dua cara memulihkan',
      banding(['Bioremediasi', 'petrol', 'Memakai **bakteri atau jamur**', 'Pencemarnya diuraikan', 'Contoh: tumpahan minyak'], ['Fitoremediasi', 'amber', 'Memakai **tumbuhan**', 'Pencemarnya diserap', 'Contoh: logam berat']),
      cek('Tanah di dekat pompa bensin terkena solar. Cara yang paling cocok…', ['Bioremediasi dengan bakteri pengurai minyak', 'Fitoremediasi dengan teh', 'Menambah plastik'], 'Bakteri tertentu memakai minyak sebagai makanannya.', 'Solar bisa diuraikan. Siapa pengurainya?')),
    langkah('Berapa persen turunnya?',
      rumus('penurunan = (awal − akhir) / awal × 100%', ['awal', 'kadar sebelum ditanami', 'mg/kg'], ['akhir', 'kadar sesudahnya', 'mg/kg']),
      contoh('Lahan bekas tambang', 'Kadar logam turun dari 320 menjadi 112 mg/kg. Berapa persen turunnya?', [['penurunan = (awal − akhir) / awal × 100%', 'penurunan = (320 − 112) / 320 × 100% = 65%', 'Pembaginya kadar awal.']], '65%'),
      cekAngka('Kadar pencemar turun dari 150 menjadi 45 mg/kg. Berapa persen turunnya?', 70, '%', '105 / 150 = 0,7.', 'Kurangkan dulu, lalu bagi dengan kadar awal.', 'penurunan = (150 − 45) / 150 × 100% = 70%')),
    langkah('Tiga petak',
      alat('PetakPulih', 'Bandingkan ketiga petak dari bulan ke bulan.', { misi: { teks: 'Cari petak yang kadarnya sampai di bawah batas aman 100 mg/kg.', hasil: 'Bunga matahari, pada bulan ke-9: 90 mg/kg. Yang lain masih di atas 300.' } }),
      cek('Petak tanpa tanaman tetap diukur, karena…', ['Menunjukkan apa yang terjadi kalau tidak ditanami', 'Supaya lahannya penuh', 'Tanahnya paling bersih'], 'Petak seperti itu disebut **kontrol**.', 'Tanpa petak itu, bagaimana kita tahu turunnya karena tanaman?')),
    langkah('Rata-rata tiap bulan',
      rumus('rata-rata turun = (awal − akhir) / lama'),
      contoh('Lima bulan', 'Kadar turun dari 320 menjadi 120 mg/kg dalam 5 bulan. Berapa rata-rata turunnya tiap bulan?', [['rata-rata turun = (awal − akhir) / lama', 'rata-rata turun = (320 − 120) / 5 = 40 mg/kg']], '40 mg/kg tiap bulan'),
      cekAngka('Kadar turun dari 210 menjadi 138 mg/kg dalam 6 bulan. Berapa rata-rata turunnya tiap bulan?', 12, 'mg/kg', '72 / 6 = 12.', 'Selisihnya dibagi 6 bulan.', 'rata-rata turun = (210 − 138) / 6 = 12 mg/kg')),
    langkah('Sesudah dipanen',
      awas('Tanaman yang sudah menyerap logam **tidak boleh dimakan** dan tidak boleh dijadikan kompos. Logamnya masih ada di dalamnya.'),
      cek('Bunga matahari dari lahan tercemar sebaiknya…', ['Dikumpulkan dan diolah sebagai limbah berbahaya', 'Dijadikan kuaci', 'Dijadikan pupuk sawah'], 'Kalau dikembalikan ke tanah, logamnya ikut kembali.', 'Ke mana logamnya kalau tanaman itu membusuk di sawah?')),
    langkah('Ringkasan',
      catat('**Bioremediasi**: bakteri dan jamur. **Fitoremediasi**: tumbuhan.', '**penurunan = (awal − akhir) / awal × 100%**', 'Petak **kontrol** dipakai sebagai pembanding.', 'Tanaman penyerap logam diolah khusus, tidak dimakan.'))
  ],
  latihan: [
    isi('p7a', 1, 'Kadar logam turun dari 240 menjadi 156 mg/kg. Berapa persen turunnya?', 35, '%', ['mg/kg', 'bulan'], 'penurunan = (awal − akhir) / awal × 100%\npenurunan = (240 − 156) / 240 × 100% = 35%'),
    isi('p7b', 2, 'Kadar minyak di tanah turun dari 5.000 menjadi 1.500 mg/kg dalam 7 minggu. Berapa rata-rata turunnya tiap minggu?', 500, 'mg/kg', ['%', 'minggu'], 'rata-rata turun = (awal − akhir) / lama\nrata-rata turun = (5.000 − 1.500) / 7 = 500 mg/kg'),
    pg('p7c', 1, 'Jamur pengurai dipakai membersihkan tanah yang terkena oli. Cara ini disebut…', ['Bioremediasi', 'Fitoremediasi', 'Terasering', 'Infiltrasi'], 'Yang bekerja mikroorganisme, bukan tumbuhan.'),
    pasang('p7d', 1, 'Pasangkan pelaku dengan caranya.', [['Akar wangi', 'fitoremediasi'], ['Bakteri pemakan minyak', 'bioremediasi'], ['Petak tanpa tanaman', 'kontrol']], 'Fito berarti tumbuhan, bio berarti hidup.'),
    bs('p7e', 1, 'Bunga matahari yang tumbuh di lahan tercemar logam aman dijadikan makanan ternak.', false, 'Logamnya berpindah ke ternak, lalu bisa sampai ke manusia.'),
    pg('p7f', 2, 'Tanaman mana yang paling efektif menurunkan logam?', ['T', 'S', 'U', 'Ketiganya sama'], 'penurunan = (awal − akhir) / awal × 100%\nS 20%, T 55%, U 40%', { tabel: [['Tanaman', 'Awal (mg/kg)', 'Akhir (mg/kg)'], ['S', '200', '160'], ['T', '220', '99'], ['U', '250', '150']], tabelPolos: true }),
    semua('p7g', 2, 'Pilih semua yang membuat percobaan fitoremediasi bisa dipercaya.', ['Ada petak tanpa tanaman', 'Kadar awal tiap petak sama', 'Diukur beberapa kali'], ['Tiap petak disiram dengan jumlah air yang berbeda'], 'Hanya jenis tanamannya yang boleh berbeda.'),
    urut('p7h', 2, 'Urutkan langkah memulihkan lahan tercemar logam.', ['Ukur kadar awalnya', 'Tanam tumbuhan penyerap', 'Ukur kadarnya secara berkala', 'Panen dan olah tanamannya sebagai limbah berbahaya'], 'Tanpa kadar awal, kita tidak tahu berapa turunnya.'),
    isi('p7i', 3, 'Kadar logam 240 mg/kg turun rata-rata 28 mg/kg tiap bulan. Sesudah berapa bulan mencapai batas aman 100 mg/kg?', 5, 'bulan', ['mg/kg', '%'], 'yang harus turun = 240 mg/kg − 100 mg/kg = 140 mg/kg\nlama = 140 / 28 = 5 bulan'),
    isi('p7j', 3, 'Kadar pencemar 180 mg/kg turun 45%. Berapa kadarnya sekarang?', 99, 'mg/kg', ['%', 'bulan'], 'turun = 0,45 × 180 mg/kg = 81 mg/kg\nkadar akhir = 180 mg/kg − 81 mg/kg = 99 mg/kg'),
    pg('p7k', 2, 'Kelemahan fitoremediasi dibanding mengeruk tanahnya adalah…', ['Perlu waktu berbulan-bulan sampai bertahun-tahun', 'Merusak lapisan atas tanah', 'Memerlukan alat berat', 'Selalu lebih mahal'], 'Kelebihannya, biayanya lebih murah dan tanahnya tetap di tempat.'),
    baru('p7l', 1, r => { const { a, p } = bukan(r, r => ({ a: r(4, 45) * 20, p: r(3, 18) * 5 }), ({ a }) => [250, 300, 400, 280, 500, 200].includes(a)), z = a - a * p / 100; return isi('p7l', 1, `Kadar pencemar turun dari ${a} menjadi ${z} mg/kg. Berapa persen turunnya?`, p, '%', ['mg/kg', 'bulan'], `penurunan = (awal − akhir) / awal × 100%\npenurunan = (${a} − ${z}) / ${a} × 100% = ${p}%`); }),
    baru('p7m', 1, r => { const { t, n, z } = bukan(r, r => ({ t: r(3, 12), n: r(5, 36), z: r(3, 14) * 10 }), ({ t, n }) => t === 4 && n === 30); return isi('p7m', 1, `Kadar logam turun dari ${z + t * n} menjadi ${z} mg/kg dalam ${t} bulan. Berapa rata-rata turunnya tiap bulan?`, n, 'mg/kg', ['%', 'bulan'], `rata-rata turun = (awal − akhir) / lama\nrata-rata turun = (${z + t * n} − ${z}) / ${t} = ${n} mg/kg`); })
  ]
};

// ═══ Pertemuan 8 ═══
const P8 = {
  menit: 12, tujuan: ['Menjelaskan cara menjaga tanah', 'Menghitung reboisasi dan rencana kompos'],
  langkah: [
    langkah('Bukit yang longsor',
      bicara(['box', 'Tiap musim hujan bukit itu turun sedikit. Lama-lama sampai ke sekolah!', 'sedih'], ['bot', 'Jadi kita pegangi. Pakai akar, undakan, dan kompos.']),
      cek('Bukit gundul mudah longsor karena…', ['Tidak ada akar yang memegang tanah', 'Tanahnya terlalu kering', 'Bukitnya terlalu rendah'], 'Akar bekerja seperti jaring di dalam tanah.', 'Apa yang hilang bersama pohonnya?')),
    langkah('Lereng saat hujan',
      alat('LerengHujan', 'Hujannya sama. Bandingkan ketiga lereng.', { misi: { teks: 'Lihat ketiga lereng.', hasil: 'Lereng gundul kehilangan tanah berkali lipat lebih banyak daripada dua yang lain.' } })),
    langkah('Cara menjaga tanah',
      tabel([['Cara', 'Gunanya'], ['Terasering', 'memperlambat air di lereng'], ['Reboisasi', 'akar memegang tanah'], ['Rotasi tanaman', 'hara tertentu tidak cepat habis'], ['Tanaman penutup', 'melindungi tanah dari pukulan hujan'], ['Pupuk organik', 'menambah humus']]),
      cek('Petani menanam jagung, lalu kacang tanah, lalu jagung lagi. Cara ini disebut…', ['Rotasi tanaman', 'Reboisasi', 'Terasering'], 'Kacang-kacangan juga menambah nitrogen di tanah.', 'Tanamannya bergantian. Apa namanya?')),
    langkah('Berapa lama menghijaukannya?',
      rumus('waktu = luas lahan / laju reboisasi', ['luas lahan', 'yang harus ditanami', 'ha'], ['laju reboisasi', 'yang ditanami tiap tahun', 'ha/tahun']),
      contoh('Lahan kritis', 'Lahan 84 ha ditanami 14 ha tiap tahun. Berapa lama selesainya?', [['waktu = luas lahan / laju reboisasi', 'waktu = 84 / 14 = 6 tahun']], '6 tahun'),
      cekAngka('Lahan 135 ha harus selesai dalam 9 tahun. Berapa hektare yang harus ditanami tiap tahun?', 15, 'ha', '135 / 9 = 15.', 'Luasnya dibagi lamanya.', 'laju reboisasi = 135 / 9 = 15 ha')),
    langkah('Rencana kompos',
      teks('Sampah organik yang dikomposkan menyusut. Hasilnya kira-kira **40%** dari massa awalnya. Untuk memupuk **1 m²** kebun perlu kira-kira **2 kg** kompos.'),
      alat('HitungKompos', 'Atur sampah per hari dan lamanya dikumpulkan.', { misi: { k: 360, teks: 'Buat tepat 360 kg kompos.', hasil: 'Perlu 900 kg sampah organik, misalnya 15 kg per hari selama 60 hari.' } })),
    langkah('Hitung rencanamu',
      contoh('Kantin sekolah', 'Kantin menghasilkan 13 kg sampah organik per hari. Berapa komposnya sesudah 50 hari?', [
        ['sampah organik = massa per hari × banyak hari', 'sampah organik = 13 kg × 50 = 650 kg'],
        ['kompos = 0,4 × sampah organik', 'kompos = 0,4 × 650 kg = 260 kg']
      ], '260 kg'),
      cekAngka('Kompos 260 kg cukup untuk memupuk kebun seluas berapa (2 kg tiap m²)?', 130, 'm²', '260 / 2 = 130.', 'Tiap 1 m² memerlukan 2 kg.', 'luas kebun = 260 / 2 = 130 m²')),
    langkah('Apa yang boleh masuk?',
      cek('Yang **tidak** boleh masuk ke komposter adalah…', ['Bungkus mi', 'Kulit semangka', 'Daun ketapang kering'], 'Plastik tidak bisa diuraikan mikroorganisme.', 'Cari yang bukan dari makhluk hidup.')),
    langkah('Ringkasan',
      catat('Menjaga tanah: **terasering, reboisasi, rotasi, tanaman penutup, pupuk organik**.', '**waktu = luas lahan / laju reboisasi**', 'Kompos kira-kira **40%** dari sampah organiknya.', 'Tanah yang hilang perlu ratusan tahun untuk terbentuk lagi.'))
  ],
  latihan: [
    isi('p8a', 1, 'Lahan 98 ha ditanami 7 ha tiap tahun. Berapa lama selesainya?', 14, 'tahun', ['ha', 'kg'], 'waktu = luas lahan / laju reboisasi\nwaktu = 98 / 7 = 14 tahun'),
    isi('p8b', 1, 'Sampah organik 325 kg dikomposkan (hasilnya 40%). Berapa komposnya?', 130, 'kg', ['%', 'm²'], 'kompos = 0,4 × sampah organik\nkompos = 0,4 × 325 kg = 130 kg'),
    isi('p8c', 2, 'Sampah sekolah per hari: organik 26 kg dan anorganik 14 kg. Berapa persen yang organik?', 65, '%', ['kg', 'm²'], 'sampah seluruhnya = 26 kg + 14 kg = 40 kg\npersen organik = 26 / 40 × 100% = 65%'),
    pasang('p8d', 1, 'Pasangkan masalah dengan cara mengatasinya.', [['Lereng curam yang ditanami', 'terasering'], ['Hutan yang gundul', 'reboisasi'], ['Hara tanah cepat habis', 'rotasi tanaman'], ['Tanah kurang humus', 'pupuk organik']], 'Pilih cara yang menjawab penyebabnya.'),
    bs('p8e', 1, 'Membakar semak di lereng sebelum hujan mencegah longsor.', false, 'Semak yang hilang membuat tanahnya terbuka dan mudah hanyut.'),
    pg('p8f', 2, 'Kacang tanah sering dipakai dalam rotasi tanaman karena…', ['Akarnya bekerja sama dengan bakteri yang menambah nitrogen', 'Tidak memerlukan air', 'Membuat tanah lebih asam', 'Tidak menyerap hara sama sekali'], 'Bakteri di bintil akarnya mengikat nitrogen dari udara.'),
    semua('p8g', 1, 'Pilih semua yang boleh masuk komposter.', ['Ampas teh', 'Kulit telur', 'Rumput kering'], ['Sedotan plastik'], 'Semuanya bisa terurai kecuali plastik.'),
    urut('p8h', 1, 'Urutkan langkah membuat kompos.', ['Pisahkan sampah organik', 'Cacah kecil-kecil', 'Tumpuk dan jaga tetap lembap', 'Balik tumpukannya secara berkala', 'Pakai setelah berwarna gelap dan berbau tanah'], 'Dicacah supaya cepat terurai, dibalik supaya pengurainya mendapat udara.'),
    isi('p8i', 3, 'Kebun 90 m² memerlukan 2 kg kompos tiap m². Kompos yang jadi 40% dari sampah organik. Berapa sampah organik yang diperlukan?', 450, 'kg', ['%', 'm²'], 'kompos = 90 × 2 kg = 180 kg\nsampah organik = 180 kg / 0,4 = 450 kg'),
    pg('p8j', 2, 'Lahan 60 ha direboisasi. Tiga tahun pertama 9 ha per tahun. Luas yang belum ditanami…', ['33 ha', '27 ha', '51 ha', '20 ha'], 'sudah ditanami = 3 × 9 ha = 27 ha\nsisa = 60 ha − 27 ha = 33 ha'),
    pg('p8k', 3, 'Kompos berbau busuk dan sangat basah. Perbaikannya…', ['Dibalik dan ditambah daun kering', 'Ditambah air', 'Ditutup plastik rapat', 'Ditambah sisa daging'], 'Tumpukan yang terlalu basah kekurangan udara. Daun kering menyerap air dan memberi rongga.'),
    baru('p8l', 1, r => { const { t, l } = bukan(r, r => ({ t: r(3, 18), l: r(4, 28) }), ({ t, l }) => [90, 200, 120, 150, 60].includes(t * l)); return isi('p8l', 1, `Lahan ${t * l} ha ditanami ${l} ha tiap tahun. Berapa lama selesainya?`, t, 'tahun', ['ha', 'kg'], `waktu = luas lahan / laju reboisasi\nwaktu = ${t * l} / ${l} = ${t} tahun`); }),
    baru('p8m', 2, r => { const { o, h } = bukan(r, r => ({ o: r(6, 28), h: r(3, 12) * 10 }), ({ o, h }) => o === 18 || o * h === 250 || o * h === 100); return isi('p8m', 2, `Kantin menghasilkan ${o} kg sampah organik per hari. Berapa komposnya sesudah ${h} hari (hasilnya 40%)?`, b(o * h * .4), 'kg', ['%', 'm²'], `sampah organik = ${o} kg × ${h} = ${angka(o * h)} kg\nkompos = 0,4 × ${angka(o * h)} kg = ${angka(b(o * h * .4))} kg`); }),
    baru('p8n', 1, r => { const { T, p } = bukan(r, r => ({ T: pilih(r, [20, 25, 40, 50, 60, 80]), p: r(6, 18) * 5 }), ({ T, p }) => !Number.isInteger(T * p / 100) || p === 60), o = T * p / 100; return isi('p8n', 1, `Sampah sekolah per hari: organik ${o} kg dan anorganik ${T - o} kg. Berapa persen yang organik?`, p, '%', ['kg', 'm²'], `sampah seluruhnya = ${o} kg + ${T - o} kg = ${T} kg\npersen organik = ${o} / ${T} × 100% = ${p}%`); })
  ]
};

// ═══ Cek awal dan cek akhir: setara nomor demi nomor ═══
const soalCek = (p, ...a) => ({ ...pg(...a), p });
const cekAwal = [
  soalCek(1, 'a1', 1, 'Lapisan tanah yang paling kaya humus adalah…', ['Tanah atas', 'Tanah bawah', 'Bahan induk', 'Batuan dasar'], 'Humus berasal dari sisa makhluk hidup yang jatuh di permukaan.'),
  soalCek(1, 'a2', 2, 'Uji botol: pasir 4 cm, debu 10 cm, liat 6 cm. Persen pasirnya adalah…', ['20%', '4%', '25%', '40%'], 'tebal total = 4 cm + 10 cm + 6 cm = 20 cm\npersen pasir = 4 / 20 × 100% = 20%'),
  soalCek(2, 'a3', 2, 'Tanah 500 mL menampung 195 mL air. Porositasnya adalah…', ['39%', '61%', '19,5%', '25,6%'], 'porositas = 195 / 500 × 100% = 39%'),
  soalCek(2, 'a4', 1, 'Tanah yang paling cepat meresapkan air adalah tanah…', ['Pasir', 'Liat', 'Lempung', 'Debu'], 'Pori di antara butir pasir paling besar.'),
  soalCek(3, 'a5', 1, 'Tanah yang terlalu asam diperbaiki dengan…', ['Kapur pertanian', 'Cuka', 'Pasir', 'Air hujan'], 'Kapur menaikkan pH.'),
  soalCek(3, 'a6', 2, 'Di petak 0,25 m² ada 7 cacing. Kepadatannya adalah…', ['28 ekor/m²', '1,75 ekor/m²', '7 ekor/m²', '7,25 ekor/m²'], 'kepadatan = 7 / 0,25 = 28 ekor/m²'),
  soalCek(4, 'a7', 1, 'Air hujan yang meresap ke tanah disebut…', ['Infiltrasi', 'Limpasan', 'Transpirasi', 'Kondensasi'], 'Yang mengalir di permukaan disebut limpasan.'),
  soalCek(5, 'a8', 2, 'Motor menempuh 18 km (0,1 kg CO₂ per km). Jejak karbonnya adalah…', ['1,8 kg CO₂', '18 kg CO₂', '180 kg CO₂', '0,18 kg CO₂'], 'jejak karbon = 18 × 0,1 = 1,8 kg CO₂'),
  soalCek(6, 'a9', 1, 'Sampah yang harus dipisahkan karena mengandung logam berat adalah…', ['Baterai bekas', 'Kulit jeruk', 'Kertas koran', 'Daun kering'], 'Logamnya bisa meresap ke tanah.'),
  soalCek(6, 'a10', 2, 'Batas aman 50 mg/kg, hasil ukurnya 70 mg/kg. Kelebihannya adalah…', ['40%', '20%', '28,6%', '140%'], 'kelebihan = (70 − 50) / 50 × 100% = 40%'),
  soalCek(7, 'a11', 2, 'Kadar pencemar turun dari 160 menjadi 40 mg/kg. Penurunannya adalah…', ['75%', '25%', '120%', '300%'], 'penurunan = (160 − 40) / 160 × 100% = 75%'),
  soalCek(8, 'a12', 1, 'Membuat lahan bertingkat di lereng disebut…', ['Terasering', 'Reboisasi', 'Rotasi tanaman', 'Pengomposan'], 'Tiap undakan memperlambat aliran air.')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Lapisan tanah yang berupa batuan keras adalah…', ['Lapisan R', 'Lapisan A', 'Lapisan O', 'Lapisan B'], 'R adalah batuan dasar yang belum melapuk.'),
  soalCek(1, 'b2', 2, 'Uji botol: pasir 9 cm, debu 6 cm, liat 5 cm. Persen liatnya adalah…', ['25%', '5%', '33%', '50%'], 'tebal total = 9 cm + 6 cm + 5 cm = 20 cm\npersen liat = 5 / 20 × 100% = 25%'),
  soalCek(2, 'b3', 2, 'Tanah 400 mL menampung 172 mL air. Porositasnya adalah…', ['43%', '57%', '17,2%', '23,3%'], 'porositas = 172 / 400 × 100% = 43%'),
  soalCek(2, 'b4', 1, 'Tanah yang paling lama tergenang sesudah hujan adalah tanah…', ['Liat', 'Pasir', 'Lempung berpasir', 'Kerikil'], 'Porinya sangat kecil, jadi air lambat turun.'),
  soalCek(3, 'b5', 1, 'Tanah ber-pH 8 bersifat…', ['Basa', 'Asam', 'Netral', 'Tidak bisa ditentukan'], 'Di atas 7 berarti basa.'),
  soalCek(3, 'b6', 2, 'Di petak 0,25 m² ada 11 cacing. Kepadatannya adalah…', ['44 ekor/m²', '2,75 ekor/m²', '11 ekor/m²', '11,25 ekor/m²'], 'kepadatan = 11 / 0,25 = 44 ekor/m²'),
  soalCek(4, 'b7', 1, 'Uap air yang dilepas daun disebut…', ['Transpirasi', 'Infiltrasi', 'Presipitasi', 'Limpasan'], 'Airnya diserap akar, lalu dilepas lewat daun.'),
  soalCek(5, 'b8', 2, 'Mobil menempuh 16 km (0,2 kg CO₂ per km). Jejak karbonnya adalah…', ['3,2 kg CO₂', '32 kg CO₂', '80 kg CO₂', '0,32 kg CO₂'], 'jejak karbon = 16 × 0,2 = 3,2 kg CO₂'),
  soalCek(6, 'b9', 1, 'Oli bekas yang tumpah ke tanah membuat…', ['Air sulit meresap', 'Tanah lebih gembur', 'Cacing bertambah', 'pH selalu netral'], 'Oli menutup pori tanah.'),
  soalCek(6, 'b10', 2, 'Batas aman 60 mg/kg, hasil ukurnya 75 mg/kg. Kelebihannya adalah…', ['25%', '15%', '20%', '125%'], 'kelebihan = (75 − 60) / 60 × 100% = 25%'),
  soalCek(7, 'b11', 2, 'Kadar pencemar turun dari 350 menjadi 70 mg/kg. Penurunannya adalah…', ['80%', '20%', '280%', '400%'], 'penurunan = (350 − 70) / 350 × 100% = 80%'),
  soalCek(8, 'b12', 1, 'Menanami kembali hutan yang gundul disebut…', ['Reboisasi', 'Terasering', 'Fitoremediasi', 'Rotasi tanaman'], 'Akarnya memegang tanah dan membantu air meresap.')
];

// ═══ Kartu ingat (ditambahkan di belakang 9 kartu topik) ═══
const kartu = [
  ['Isi tanah yang baik', '45% mineral, 25% air, 25% udara, 5% bahan organik.'],
  ['Lapisan tanah dari atas', 'O, A, B, C, R: serasah, tanah atas, tanah bawah, bahan induk, batuan dasar.'],
  ['Pasir, debu, liat', 'Pasir butirnya paling besar, liat paling halus.'],
  ['Uji botol', 'Kocok tanah dengan air, diamkan 24 jam, ukur tebal tiap lapisan.'],
  ['Laju resapan', 'laju resapan = V air / t. Contoh: 150 / 4 = 37,5 mL/menit.'],
  ['Kenapa tanah liat mudah becek', 'Porinya banyak tetapi sangat kecil, jadi air lambat lewat.'],
  ['Kepadatan cacing', 'Jumlah cacing dibagi luas petak. 9 / 0,25 = 36 ekor/m².'],
  ['Kapur pertanian', 'Menaikkan pH tanah yang terlalu asam.'],
  ['Transpirasi', 'Tumbuhan melepas uap air lewat daun.'],
  ['Limpasan', 'Air hujan yang mengalir di permukaan dan membawa tanah.'],
  ['Yang mengambil CO₂', 'Fotosintesis. Respirasi, penguraian, dan pembakaran melepasnya.'],
  ['Energi listrik', 'energi = P × t / 1.000, dalam kWh.'],
  ['Satu pohon dewasa', 'Menyerap kira-kira 20 kg CO₂ per tahun.'],
  ['Kelebihan dari batas aman', '(kadar − batas) dibagi batas, lalu × 100%.'],
  ['Limbah B3', 'Bahan berbahaya dan beracun. Contoh: baterai, lampu, oli bekas.'],
  ['Bioremediasi', 'Bakteri atau jamur menguraikan pencemar.'],
  ['Fitoremediasi', 'Tumbuhan menyerap pencemar. Hasil panennya tidak boleh dimakan.'],
  ['Petak kontrol', 'Petak pembanding yang tidak diberi perlakuan.'],
  ['Rotasi tanaman', 'Berganti jenis tanaman supaya hara tertentu tidak cepat habis.'],
  ['Hasil kompos', 'Kira-kira 40% dari massa sampah organiknya.']
];

// ═══ Tanya Bot: pilihan pertama selalu yang benar, urutannya diacak saat ditampilkan ═══
const tanya = [
  { tanya: 'Kenapa di tanah harus ada udara?', alur: [
    { bot: 'Akar itu makhluk hidup atau bukan?', opsi: ['Bagian dari makhluk hidup', 'Bukan'], ya: 'Jadi ia perlu bernapas.', tidak: 'Akar tumbuh dan menyerap air.' },
    { bot: 'Tanaman pot yang terus terendam air lama-lama…', opsi: ['Layu dan akarnya busuk', 'Tumbuh lebih cepat'], ya: 'Udaranya terdesak air.', tidak: 'Coba ingat tanaman yang disiram berlebihan.' }
  ], tutup: 'Pori tanah harus dibagi: sebagian untuk air, sebagian untuk udara. Karena itu 25% dan 25%.' },
  { tanya: 'Porositas dan laju resapan bedanya apa?', alur: [
    { bot: 'Sebuah stadion punya 10.000 kursi. Itu tentang…', opsi: ['Banyaknya ruang', 'Cepatnya orang masuk'], ya: 'Porositas juga begitu.', tidak: 'Jumlah kursi tidak menjelaskan pintunya.' },
    { bot: 'Kalau pintunya hanya satu dan sempit, penonton masuk…', opsi: ['Lambat', 'Cepat'], ya: 'Itu laju resapan di tanah liat.', tidak: 'Semua orang antre di satu pintu.' }
  ], tutup: 'Porositas: berapa banyak yang bisa ditampung. Laju resapan: seberapa cepat masuknya. Tanah liat kursinya banyak, pintunya sempit.' },
  { tanya: 'Kenapa cacing dibagi 0,25?', alur: [
    { bot: 'Dalam 1 m² muat berapa petak 0,25 m²?', opsi: ['4 petak', '25 petak'], ya: 'Jadi hasilnya sama dengan dikali 4.', tidak: '0,25 itu seperempat.' },
    { bot: 'Satu petak berisi 9 cacing. Dalam 1 m² kira-kira…', opsi: ['36 ekor', '9 ekor'], ya: 'Empat petak, masing-masing 9.', tidak: '9 itu baru satu petak.' }
  ], tutup: 'Dibagi 0,25 sama dengan dikali 4. Hasilnya cacing untuk 1 m² penuh.' },
  { tanya: 'pH kecil kok malah lebih asam?', alur: [
    { bot: 'Air jeruk pH-nya sekitar 2, air suling 7. Yang lebih asam…', opsi: ['Air jeruk', 'Air suling'], ya: 'Angkanya lebih kecil.', tidak: 'Coba bayangkan rasanya.' },
    { bot: 'Tanah A pH 4,5 dan tanah B pH 6. Yang lebih asam…', opsi: ['Tanah A', 'Tanah B'], ya: 'Makin jauh di bawah 7, makin asam.', tidak: 'Cari yang paling jauh di bawah 7.' }
  ], tutup: 'Skalanya memang terbalik. 7 netral, makin kecil makin asam, makin besar makin basa.' },
  { tanya: 'Kenapa hutan bisa mencegah banjir?', alur: [
    { bot: 'Hujan jatuh di hutan. Yang pertama disentuhnya…', opsi: ['Daun', 'Tanah'], ya: 'Jatuhnya jadi pelan.', tidak: 'Lihat dari atas. Apa yang menutupi tanahnya?' },
    { bot: 'Di tanah hutan banyak lubang akar dan cacing. Airnya…', opsi: ['Lebih mudah meresap', 'Lebih banyak mengalir'], ya: 'Limpasannya kecil.', tidak: 'Lubang itu jalan masuk air.' }
  ], tutup: 'Hutan tidak menghentikan hujan. Ia memperlambat air dan memberinya jalan masuk ke tanah.' },
  { tanya: 'Kenapa energinya dibagi 1.000?', alur: [
    { bot: '1 kg itu berapa g?', opsi: ['1.000 g', '100 g'], ya: 'Kilo artinya seribu.', tidak: 'Kilo selalu berarti seribu.' },
    { bot: 'Jadi 1 kWh berapa Wh?', opsi: ['1.000 Wh', '10 Wh'], ya: 'Sama polanya.', tidak: 'Kilo di depan Wh juga berarti seribu.' }
  ], tutup: 'Watt dikali jam menghasilkan Wh. Dibagi 1.000 supaya menjadi kWh, karena faktor emisinya untuk tiap kWh.' },
  { tanya: 'Kelebihan dibagi batas, penurunan dibagi awal. Cara ingatnya?', alur: [
    { bot: 'Harga buku Rp10.000 naik jadi Rp12.000. Naiknya berapa persen?', opsi: ['20%', '16,7%'], ya: 'Dibagi harga semula.', tidak: 'Naik Rp2.000 dibanding harga semula, bukan harga baru.' },
    { bot: 'Jadi persen perubahan selalu dibagi dengan…', opsi: ['Angka pembandingnya', 'Angka yang paling besar'], ya: 'Tepat.', tidak: 'Tadi pembaginya 10.000, bukan 12.000.' }
  ], tutup: 'Tanya "dibanding apa?". Kelebihan dibanding batas aman. Penurunan dibanding kadar awal. Itulah pembaginya.' },
  { tanya: 'Kalau tanaman menyerap racun, racunnya hilang?', alur: [
    { bot: 'Kamu menyapu debu ke pengki. Debunya…', opsi: ['Pindah ke pengki', 'Hilang'], ya: 'Masih ada, hanya berpindah.', tidak: 'Coba lihat pengkinya.' },
    { bot: 'Logam di tanah diserap bunga matahari. Logamnya sekarang…', opsi: ['Ada di dalam tanaman', 'Sudah hilang'], ya: 'Karena itu tidak boleh dimakan.', tidak: 'Logam tidak bisa diuraikan.' }
  ], tutup: 'Fitoremediasi memindahkan logam dari tanah ke tanaman. Tanamannya harus diolah sebagai limbah berbahaya.' },
  { tanya: 'Kenapa pohon selalu dibulatkan ke atas?', alur: [
    { bot: 'Kamu perlu 3,2 bus untuk satu angkatan. Pesan berapa?', opsi: ['4 bus', '3 bus'], ya: 'Kalau 3, ada yang tertinggal.', tidak: 'Yang 0,2 naik apa?' },
    { bot: 'Hasil hitungan 45,6 pohon. Berarti tanam…', opsi: ['46 pohon', '45 pohon'], ya: 'Supaya semua CO₂ terserap.', tidak: 'Dengan 45 pohon masih ada sisa.' }
  ], tutup: 'Pohon tidak bisa ditanam 0,6 batang. Supaya cukup, selalu dibulatkan ke atas.' },
  { tanya: 'Kenapa sampah 100 kg cuma jadi 40 kg kompos?', alur: [
    { bot: 'Kulit semangka sebagian besar isinya…', opsi: ['Air', 'Serat'], ya: 'Airnya menguap.', tidak: 'Peras saja, yang keluar apa?' },
    { bot: 'Pengurai bernapas sambil makan. Yang mereka lepas ke udara…', opsi: ['CO₂', 'Oksigen'], ya: 'Sebagian karbonnya ikut pergi.', tidak: 'Sama seperti kita bernapas.' }
  ], tutup: 'Yang hilang adalah air dan CO₂. Unsur haranya sebagian besar tetap tinggal di kompos.' }
];

export default {
  id: 'ipa8-7', pertemuan: [P1, P2, P3, P4, P5, P6, P7, P8], cekAwal, cekAkhir, kartu, tanya,
  alat: { GaliTanah, BotolTanah, SiramTanah, KapurTanah, PetakCacing, HutanHujan, JejakHari, JarakTimbal, PetakPulih, LerengHujan, HitungKompos, Pilah }
};
