// IPA VIII, Bab 6: Pemisahan Campuran dan Aplikasinya. Isi permanen untuk siswa: materi delapan pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Angkanya sengaja berbeda dari tugas T1 sampai T4 dan dari ulangan. Alat uji/isi-bab.mjs memeriksa hitungan dan kemiripannya.
import { CorongMinyak, GrafikLarut, KadarSirup, KertasTinta, KristalDingin, MenaraMinyak, OlahAir, PutarDarah, SaringPasir, SenterGelas, SulingAseton, TambakGaram } from '../../alat/campuran';
import { Pilah } from '../../alat/ukur';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, ingat, isi, lab, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const bukan = (r, buat, tolak) => { let x; do x = buat(r); while (tolak(x)); return x; }, b = x => +x.toFixed(6);
// Kelarutan dalam g per 100 g air
const SUHU = [20, 40, 60, 80], KCL = [34, 40, 46, 51], GULA = [204, 238, 287, 362], KNO3 = [32, 64, 110, 169];

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 15, tujuan: ['Membedakan zat tunggal, larutan, koloid, dan suspensi', 'Menghitung kadar larutan'],
  langkah: [
    langkah('Tiga gelas Box',
      bicara(['box', 'Air gula, susu, kopi. Semuanya sudah kuaduk. Sama saja, kan?', 'senang'], ['bot', 'Matikan lampunya. Kita tanya senter.']),
      cek('Kopi bubuk diseduh lalu dibiarkan. Yang terjadi di dasar gelas…', ['Ada ampas yang mengendap', 'Tidak ada apa-apa', 'Kopinya menjadi gula'], 'Ampasnya terlalu besar untuk larut. Berarti kopi bubuk dan gula tidak bercampur dengan cara yang sama.', 'Ingat gelas kopi yang sudah lama didiamkan.')),
    langkah('Zat tunggal atau campuran?',
      banding(['Zat tunggal', 'petrol', 'Isinya **satu jenis zat**', 'Unsur atau senyawa, susunannya tetap', 'Contoh: emas murni, oksigen, air suling'], ['Campuran', 'amber', 'Isinya **dua zat atau lebih**', 'Perbandingannya boleh berubah-ubah', 'Contoh: udara, air laut, sirup']),
      cek('Yang termasuk zat tunggal adalah…', ['Tembaga murni', 'Air sumur', 'Kuningan'], 'Kuningan adalah campuran tembaga dan seng. Air sumur mengandung mineral.', 'Cari yang isinya hanya satu jenis zat.')),
    langkah('Uji dengan senter',
      alat('SenterGelas', 'Sorot tiap gelas, lalu diamkan.', { misi: { teks: 'Uji ketiga gelas sampai selesai didiamkan.', hasil: 'Hanya susu yang berkasnya terlihat dan tidak mengendap. Itulah koloid.' } })),
    langkah('Tiga jenis campuran',
      tabel([['Jenis', 'Berkas cahaya', 'Mengendap?', 'Tertahan saringan?'], ['Larutan', 'tidak terlihat', 'tidak', 'tidak'], ['Koloid', 'terlihat', 'tidak', 'tidak'], ['Suspensi', 'keruh', 'ya', 'ya']]),
      teks('Berkas cahaya yang terlihat di dalam koloid disebut **efek Tyndall**. Kamu juga melihatnya saat lampu mobil menembus kabut.'),
      cek('Santan tampak merata dan tidak mengendap, tetapi berkas senter terlihat jelas di dalamnya. Santan termasuk…', ['Koloid', 'Larutan', 'Suspensi'], 'Butir minyaknya cukup besar untuk menghamburkan cahaya, tetapi terlalu kecil untuk mengendap.', 'Cocokkan ketiga cirinya dengan tabel.')),
    langkah('Kelompokkan',
      alat('Pilah', 'Pilih jenis tiap bahan.', { sebut: 'Bahan', kotak: ['Zat tunggal', 'Larutan', 'Koloid', 'Suspensi'], isi: [
        ['Gas nitrogen murni', 0, 'Hanya satu jenis zat.'],
        ['Air oralit', 1, 'Gula dan garam larut merata di dalam air.'],
        ['Kabut', 2, 'Titik air yang sangat kecil tersebar di udara. Berkas lampu terlihat di dalamnya.'],
        ['Air bercampur tepung', 3, 'Kalau didiamkan, tepungnya turun.'],
        ['Cuka dapur', 1, 'Asam asetat larut merata di dalam air.'],
        ['Mayones', 2, 'Butir minyak yang halus tersebar merata.']
      ], misi: { teks: 'Kelompokkan keenam bahan.', hasil: 'Senter dan waktu sudah cukup untuk membedakan campuran.' } })),
    langkah('Seberapa manis?',
      teks('**Kadar** memberi tahu berapa bagian larutan yang berupa zat terlarut.'),
      rumus('kadar = m terlarut / m larutan × 100%', ['m terlarut', 'massa zat terlarut', 'g'], ['m larutan', 'terlarut + pelarut', 'g']),
      alat('KadarSirup', 'Ubah massa gula dan massa airnya.', { misi: { teks: 'Buat larutan gula berkadar tepat 12%.', hasil: 'Misalnya 30 g gula dan 220 g air. Pembaginya 250 g, bukan 220 g.', k: 12 } })),
    langkah('Hitung kadarnya',
      contoh('Air garam', 'Sebanyak 18 g garam dilarutkan dalam 132 g air. Berapa kadarnya?', [
        ['m larutan = m terlarut + m pelarut', 'm larutan = 18 g + 132 g = 150 g', 'Garamnya ikut dihitung.'],
        ['kadar = m terlarut / m larutan × 100%', 'kadar = 18 / 150 × 100% = 12%']
      ], '12%'),
      cekAngka('Sebanyak 14 g gula dilarutkan dalam 186 g air. Berapa kadarnya?', 7, '%', 'Massa larutannya 200 g, jadi 14 / 200.', 'Jumlahkan dulu gula dan airnya.', 'm larutan = 14 g + 186 g = 200 g\nkadar = 14 / 200 × 100% = 7%')),
    langkah('Mencari massanya',
      rumus('m terlarut = kadar × m larutan'),
      contoh('Sirup jahe', 'Sirup 300 g berkadar gula 6%. Berapa gula di dalamnya?', [['m terlarut = kadar × m larutan', 'm terlarut = 0,06 × 300 g = 18 g', '6% sama dengan 0,06.']], '18 g'),
      cekAngka('Cairan infus 750 g berkadar garam 0,8%. Berapa garam di dalamnya?', 6, 'g', '0,008 × 750 = 6.', '0,8% sama dengan 0,008.', 'm terlarut = kadar × m larutan\nm terlarut = 0,008 × 750 g = 6 g')),
    langkah('Ringkasan',
      catat('**Zat tunggal**: unsur dan senyawa. **Campuran**: dua zat atau lebih.', '**Larutan** tidak mengendap dan berkasnya tidak terlihat. **Koloid** menunjukkan efek Tyndall. **Suspensi** mengendap.', '**kadar = m terlarut / m larutan × 100%**', 'Massa larutan = zat terlarut + pelarut.'))
  ],
  latihan: [
    isi('p1a', 1, 'Sebanyak 9 g garam dilarutkan dalam 91 g air. Berapa kadarnya?', 9, '%', ['g', 'mL'], 'm larutan = 9 g + 91 g = 100 g\nkadar = 9 / 100 × 100% = 9%'),
    isi('p1b', 2, 'Sebanyak 24 g gula dilarutkan dalam 136 g air. Berapa kadarnya?', 15, '%', ['g', 'mL'], 'm larutan = 24 g + 136 g = 160 g\nkadar = 24 / 160 × 100% = 15%'),
    isi('p1c', 1, 'Larutan garam 650 g berkadar 2%. Berapa garam di dalamnya?', 13, 'g', ['%', 'mL'], 'm terlarut = kadar × m larutan\nm terlarut = 0,02 × 650 g = 13 g'),
    pasang('p1d', 1, 'Pasangkan bahan dengan jenisnya.', [['Perak murni', 'zat tunggal'], ['Air gula aren', 'larutan'], ['Agar-agar', 'koloid'], ['Air sungai berlumpur', 'suspensi']], 'Perak hanya satu unsur. Gula larut merata. Agar-agar adalah koloid padat. Lumpur mengendap.'),
    pg('p1e', 2, 'Campuran mana yang merupakan koloid?', ['Y', 'X', 'Z', 'Ketiganya'], 'Koloid: berkasnya terlihat, tetapi tidak ada endapan. X adalah larutan, Z adalah suspensi.', { tabel: [['Campuran', 'Berkas senter', 'Sesudah 30 menit'], ['X', 'tidak terlihat', 'tetap'], ['Y', 'terlihat', 'tetap'], ['Z', 'keruh', 'ada endapan']], tabelPolos: true }),
    bs('p1f', 1, 'Udara bersih termasuk zat tunggal.', false, 'Udara adalah campuran nitrogen, oksigen, argon, dan gas lain.'),
    semua('p1g', 2, 'Pilih semua ciri larutan.', ['Tampak merata', 'Tidak mengendap walaupun didiamkan', 'Lolos dari kertas saring'], ['Berkas cahaya terlihat jelas di dalamnya'], 'Berkas cahaya yang terlihat adalah ciri koloid.'),
    pg('p1h', 1, 'Lampu sepeda motor tampak seperti berkas saat menembus kabut. Peristiwa ini disebut…', ['Efek Tyndall', 'Dispersi', 'Sublimasi', 'Kelarutan'], 'Titik air di dalam kabut menghamburkan cahaya.'),
    isi('p1i', 3, 'Larutan gula 200 g berkadar 9%. Lalu ditambahkan 100 g air. Berapa kadarnya sekarang?', 6, '%', ['g', 'mL'], 'm gula = 0,09 × 200 g = 18 g\nm larutan = 200 g + 100 g = 300 g\nkadar = 18 / 300 × 100% = 6%\nGulanya tetap, larutannya bertambah.'),
    pg('p1j', 2, 'Haikal ingin membuat 400 g larutan garam berkadar 5%. Bahan yang diperlukan…', ['20 g garam dan 380 g air', '20 g garam dan 400 g air', '5 g garam dan 395 g air', '5 g garam dan 400 g air'], 'm garam = 0,05 × 400 g = 20 g\nm air = 400 g − 20 g = 380 g'),
    urut('p1k', 2, 'Urutkan dari larutan yang paling encer.', ['5 g gula dalam 95 g air', '16 g gula dalam 184 g air', '30 g gula dalam 170 g air', '20 g gula dalam 60 g air'], 'kadar = m terlarut / m larutan × 100%\nBerturut-turut 5%, 8%, 15%, dan 25%.'),
    baru('p1l', 1, r => { const { m, k } = bukan(r, r => ({ m: pilih(r, [50, 100, 120, 150, 200, 250, 300, 500]), k: r(2, 22) }), ({ m, k }) => !Number.isInteger(m * k / 100) || [15, 40, 12, 20, 30, 25].includes(m * k / 100)), g = m * k / 100, z = pilih(r, ['garam', 'gula', 'urea']); return isi('p1l', 1, `Sebanyak ${g} g ${z} dilarutkan dalam ${m - g} g air. Berapa kadarnya?`, k, '%', ['g', 'mL'], `m larutan = ${g} g + ${m - g} g = ${m} g\nkadar = ${g} / ${m} × 100% = ${k}%`); }),
    baru('p1m', 1, r => { const { m, k } = bukan(r, r => ({ m: r(2, 18) * 50, k: r(2, 24) }), ({ m, k }) => (m === 250 && k === 8) || (m === 400 && k === 15) || (m === 500 && k === 10)), g = b(m * k / 100); return isi('p1m', 1, `Larutan gula ${m} g berkadar ${k}%. Berapa gula di dalamnya?`, g, 'g', ['%', 'mL'], `m terlarut = kadar × m larutan\nm terlarut = ${angka(k / 100)} × ${m} g = ${angka(g)} g`); }),
    baru('p1n', 3, r => { const [m, k, t, h] = pilih(r, [[200, 12, 100, 8], [300, 10, 200, 6], [150, 20, 50, 15], [400, 9, 200, 6], [100, 15, 200, 5], [250, 12, 50, 10], [500, 6, 100, 5], [200, 18, 160, 10]]), g = m * k / 100; return isi('p1n', 3, `Larutan garam ${m} g berkadar ${k}%. Lalu ditambahkan ${t} g air. Berapa kadarnya sekarang?`, h, '%', ['g', 'mL'], `m garam = ${angka(k / 100)} × ${m} g = ${g} g\nm larutan = ${m} g + ${t} g = ${m + t} g\nkadar = ${g} / ${m + t} × 100% = ${h}%`); })
  ]
};

// ═══ Pertemuan 2 ═══
const tabelLarut = [['Suhu (°C)', 20, 40, 60, 80], ['KNO₃', ...KNO3], ['KCl', ...KCL], ['Gula pasir', ...GULA]];
const P2 = {
  menit: 13, tujuan: ['Menjelaskan larutan jenuh dan tak jenuh', 'Membaca data kelarutan'],
  langkah: [
    langkah('Gula yang menumpuk',
      bicara(['box', 'Sepuluh sendok gula masuk ke es teh. Kok yang terakhir tidak mau larut?', 'sedih'], ['bot', 'Airnya sudah kenyang. Tapi coba kamu hangatkan.']),
      cek('Supaya gula yang menumpuk itu ikut larut, Box sebaiknya…', ['Memanaskan tehnya', 'Menambah es batu', 'Menambah gula lagi'], 'Air panas bisa melarutkan lebih banyak gula.', 'Mana yang lebih cepat melarutkan gula, teh panas atau es teh?')),
    langkah('Kelarutan',
      teks('**Kelarutan** adalah massa zat terbanyak yang bisa larut dalam **100 g air** pada suhu tertentu.'),
      tabel([['Keadaan', 'Artinya'], ['Tak jenuh', 'masih bisa melarutkan lagi'], ['Jenuh', 'tepat di batasnya'], ['Lewat jenuh', 'melebihi batas, kelebihannya mudah mengkristal']]),
      cek('Kelarutan KCl pada 20 °C adalah 34 g. Ke dalam 100 g air dimasukkan 25 g KCl. Larutannya…', ['Tak jenuh', 'Jenuh', 'Lewat jenuh'], 'Masih bisa melarutkan 9 g lagi.', 'Bandingkan 25 g dengan batasnya.')),
    langkah('Suhu mengubah batasnya',
      alat('GrafikLarut', 'Ubah suhu dan massa KNO₃ yang dimasukkan. Lihat kapan mengendap.', { misi: { teks: 'Masukkan 100 g KNO₃. Cari suhu paling rendah di penggeser yang melarutkan semuanya.', hasil: 'Pada 60 °C batasnya 110 g. Pada 40 °C hanya 64 g, jadi 36 g mengendap.', m: 100, t: 60 } })),
    langkah('Membaca tabel',
      teks('Semua angka dalam g per 100 g air.'), tabel(tabelLarut),
      cek('Zat yang batas larutnya paling sedikit berubah saat dipanaskan adalah…', ['KCl', 'KNO₃', 'Gula pasir'], 'KCl hanya naik 17 g dari 20 °C ke 80 °C.', 'Kurangkan angka di kolom 80 dengan angka di kolom 20.')),
    langkah('Kalau airnya bukan 100 g',
      rumus('m maksimum = kelarutan × m air / 100', ['m maksimum', 'zat terbanyak yang larut', 'g'], ['kelarutan', 'dari tabel', 'g per 100 g air'], ['m air', 'massa air', 'g']),
      contoh('KCl di ember', 'Berapa KCl yang bisa larut dalam 250 g air pada 40 °C?', [['m maksimum = kelarutan × m air / 100', 'm maksimum = (40 × 250) / 100 = 100 g', 'Airnya 2,5 kali lebih banyak, jadi batasnya juga 2,5 kali.']], '100 g'),
      cekAngka('Berapa gula pasir yang bisa larut dalam 50 g air pada 40 °C?', 119, 'g', 'Separuh dari 238 g.', 'Kelarutan gula pada 40 °C adalah 238 g untuk 100 g air.', 'm maksimum = kelarutan × m air / 100\nm maksimum = (238 × 50) / 100 = 119 g')),
    langkah('Jenuh atau belum?',
      contoh('Berapa yang tersisa?', 'Sebanyak 90 g KCl dimasukkan ke 200 g air pada 20 °C. Berapa yang tidak larut?', [
        ['m maksimum = kelarutan × m air / 100', 'm maksimum = (34 × 200) / 100 = 68 g'],
        ['sisa = m dimasukkan − m maksimum', 'sisa = 90 g − 68 g = 22 g', 'Larutannya jenuh.']
      ], '22 g mengendap'),
      cekAngka('Sebanyak 45 g KNO₃ dimasukkan ke 100 g air pada 20 °C. Berapa yang tidak larut?', 13, 'g', '45 − 32 = 13.', 'Batas larut KNO₃ pada 20 °C adalah 32 g.', 'sisa = 45 g − 32 g = 13 g')),
    langkah('Ringkasan',
      catat('**Kelarutan** dihitung untuk 100 g air pada suhu tertentu.', '**Tak jenuh**: masih bisa melarutkan. **Jenuh**: tepat di batas.', 'Kebanyakan zat padat lebih mudah larut di air panas.', '**m maksimum = kelarutan × m air / 100**'))
  ],
  latihan: [
    isi('p2a', 1, 'Kelarutan KCl pada 60 °C adalah 46 g per 100 g air. Berapa KCl yang bisa larut dalam 300 g air?', 138, 'g', ['°C', 'mL'], 'm maksimum = kelarutan × m air / 100\nm maksimum = (46 × 300) / 100 = 138 g'),
    isi('p2b', 1, 'Pada 20 °C, 32 g KNO₃ bisa larut dalam 100 g air. Kalau baru dimasukkan 18 g, berapa gram lagi yang bisa larut?', 14, 'g', ['°C', 'mL'], 'sisa kemampuan = 32 g − 18 g = 14 g'),
    pg('p2c', 1, 'Garam terus ditambahkan sampai ada yang tertinggal di dasar gelas walaupun diaduk lama. Larutan di atasnya…', ['Jenuh', 'Tak jenuh', 'Koloid', 'Zat tunggal'], 'Airnya sudah melarutkan sebanyak yang ia bisa.'),
    bs('p2d', 1, 'Mengaduk membuat gula lebih cepat larut, tetapi tidak menaikkan kelarutannya.', true, 'Batas larutnya ditentukan suhu. Mengaduk hanya mempercepat sampai ke batas itu.'),
    pg('p2e', 2, 'Pada suhu 80 °C, zat mana yang paling banyak larut dalam 100 g air?', ['Gula pasir', 'KNO₃', 'KCl', 'Ketiganya sama'], 'Bandingkan kolom 80: gula 362 g, KNO₃ 169 g, KCl 51 g.', { tabel: tabelLarut, tabelPolos: true }),
    isi('p2f', 2, 'Kelarutan gula pada 20 °C adalah 204 g per 100 g air. Berapa gula yang bisa larut dalam 25 g air?', 51, 'g', ['°C', 'mL'], 'm maksimum = kelarutan × m air / 100\nm maksimum = (204 × 25) / 100 = 51 g'),
    isi('p2g', 3, 'Sebanyak 150 g KCl dimasukkan ke 250 g air pada 80 °C (kelarutan 51 g per 100 g air). Berapa yang tidak larut?', 22.5, 'g', ['°C', 'mL'], 'm maksimum = kelarutan × m air / 100\nm maksimum = (51 × 250) / 100 = 127,5 g\nsisa = 150 g − 127,5 g = 22,5 g'),
    pasang('p2h', 1, 'Batas larut suatu zat 40 g dalam 100 g air. Pasangkan massa yang dimasukkan dengan keadaannya.', [['25 g', 'tak jenuh'], ['40 g', 'tepat jenuh'], ['55 g', 'jenuh, 15 g mengendap']], 'Bandingkan setiap massa dengan batas 40 g.'),
    semua('p2i', 2, 'Pilih semua yang membuat lebih banyak gula bisa larut.', ['Menambah air', 'Memanaskan airnya'], ['Mengaduk lebih cepat', 'Menghaluskan gulanya'], 'Mengaduk dan menghaluskan hanya mempercepat. Batasnya tidak berubah.'),
    urut('p2j', 2, 'Urutkan dari zat yang kelarutannya paling sedikit pada 60 °C.', ['KCl, 46 g', 'KNO₃, 110 g', 'Gula pasir, 287 g'], 'Semuanya untuk 100 g air pada suhu yang sama.'),
    pg('p2k', 3, 'Minuman bersoda yang hangat lebih cepat kehilangan gasnya. Ini menunjukkan bahwa gas CO₂…', ['Lebih sulit larut di air hangat', 'Lebih mudah larut di air hangat', 'Tidak pernah larut di air', 'Kelarutannya tidak dipengaruhi suhu'], 'Berbeda dari kebanyakan zat padat, gas makin sulit larut kalau airnya makin hangat.'),
    baru('p2l', 1, r => { const [z, D] = pilih(r, [['KCl', KCL], ['gula pasir', GULA], ['KNO₃', KNO3]]), i = r(0, 3), a = bukan(r, () => pilih(r, [50, 150, 200, 250, 300, 400, 500]), a => z === 'KNO₃' && ((i === 2 && a === 50) || (i === 0 && a === 250))), h = b(D[i] * a / 100); return isi('p2l', 1, `Kelarutan ${z} pada ${SUHU[i]} °C adalah ${D[i]} g per 100 g air. Berapa yang bisa larut dalam ${a} g air?`, h, 'g', ['°C', 'mL'], `m maksimum = kelarutan × m air / 100\nm maksimum = (${D[i]} × ${a}) / 100 = ${angka(h)} g`); }),
    baru('p2m', 1, r => { const { i, x } = bukan(r, r => ({ i: r(0, 3), x: r(3, 24) }), ({ i, x }) => i === 1 && [30, 40, 50].includes(KNO3[i] - x)), S = KNO3[i]; return isi('p2m', 1, `Pada ${SUHU[i]} °C, ${S} g KNO₃ bisa larut dalam 100 g air. Kalau sudah dimasukkan ${S - x} g, berapa gram lagi yang bisa larut?`, x, 'g', ['°C', 'mL'], `sisa kemampuan = ${S} g − ${S - x} g = ${x} g`); }),
    baru('p2n', 2, r => { const i = r(0, 3), a = r(1, 4) * 100, M = KCL[i] * a / 100, x = r(3, 30); return isi('p2n', 2, `Sebanyak ${M + x} g KCl dimasukkan ke ${a} g air pada ${SUHU[i]} °C (kelarutan ${KCL[i]} g per 100 g air). Berapa yang tidak larut?`, x, 'g', ['°C', 'mL'], `m maksimum = (${KCL[i]} × ${a}) / 100 = ${M} g\nsisa = ${M + x} g − ${M} g = ${x} g`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 14, tujuan: ['Menjelaskan filtrasi dan evaporasi', 'Menghitung massa garam dan efisiensi'],
  langkah: [
    langkah('Kolam yang keruh',
      bicara(['box', 'Airnya sudah kusaring, tapi masih asin. Saringannya rusak?', 'biasa'], ['bot', 'Saringannya baik. Garamnya terlalu kecil untuk ditahan.']),
      cek('Air laut yang berpasir disaring dengan kertas saring. Yang lolos adalah…', ['Air dan garam', 'Air saja', 'Air, garam, dan pasir'], 'Garam sudah larut. Butirnya jauh lebih kecil daripada lubang kertas.', 'Garamnya masih berupa butiran atau sudah larut?')),
    langkah('Filtrasi',
      teks('**Filtrasi** memisahkan zat menurut **ukuran butirnya**. Yang tertahan disebut **residu**, yang lolos disebut **filtrat**.'),
      alat('SaringPasir', 'Tuang campuran pasir dan air garam. Bandingkan saringannya.', { misi: { teks: 'Tahan semua pasirnya.', hasil: 'Hanya kertas saring yang menahan butir paling halus. Garamnya tetap lolos.' } })),
    langkah('Seberapa berhasil?',
      rumus('efisiensi = hasil / seharusnya × 100%', ['hasil', 'yang benar-benar didapat', 'g'], ['seharusnya', 'yang mungkin didapat', 'g']),
      contoh('Pasir yang hilang', 'Sebanyak 25 g pasir dicampur air lalu disaring. Pasir kering yang didapat 23 g. Berapa efisiensinya?', [['efisiensi = hasil / seharusnya × 100%', 'efisiensi = 23 / 25 × 100% = 92%', 'Sisanya menempel di gelas dan kertas.']], '92%'),
      cekAngka('Sebanyak 75 g tanah disaring dari air. Yang kembali 72 g. Berapa efisiensinya?', 96, '%', '72 / 75 = 0,96.', 'Yang didapat dibagi yang seharusnya.', 'efisiensi = 72 / 75 × 100% = 96%')),
    langkah('Evaporasi',
      teks('**Evaporasi** menguapkan pelarutnya. Garam tidak ikut menguap, jadi tertinggal.'),
      alat('TambakGaram', 'Jemur 800 kg air laut. Kapan garamnya mulai muncul?', { misi: { teks: 'Jemur sampai airnya habis.', hasil: 'Garamnya 28 kg. Kristalnya baru muncul saat airnya hampir habis, karena sebelum itu masih larut.' } })),
    langkah('Garam dari air laut',
      teks('Kadar garam air laut sekitar **3,5%**, atau 0,035.'),
      rumus('m garam = kadar × m air laut'),
      contoh('Tambak kecil', 'Berapa garam dari 1.200 kg air laut?', [['m garam = kadar × m air laut', 'm garam = 0,035 × 1.200 kg = 42 kg']], '42 kg'),
      contoh('Dibalik', 'Petani ingin mendapat 63 kg garam. Berapa air laut yang harus diuapkan?', [['m air laut = m garam / kadar', 'm air laut = 63 kg / 0,035 = 1.800 kg']], '1.800 kg'),
      cekAngka('Berapa garam dari 5.000 kg air laut (kadar 3,5%)?', 175, 'kg', '0,035 × 5.000 = 175.', 'Ubah 3,5% menjadi 0,035.', 'm garam = kadar × m air laut\nm garam = 0,035 × 5.000 kg = 175 kg')),
    langkah('Panen yang tidak penuh',
      cekAngka('Air laut di tambak mengandung 42 kg garam. Yang dipanen 31,5 kg. Berapa efisiensinya?', 75, '%', '31,5 / 42 = 0,75.', 'Bagi hasil panen dengan 42 kg.', 'efisiensi = 31,5 / 42 × 100% = 75%'),
      cek('Garam panen masih bercampur pasir. Cara membersihkannya…', ['Larutkan, saring, lalu uapkan', 'Uapkan, larutkan, lalu saring', 'Saring, lalu larutkan'], 'Dilarutkan dulu supaya garamnya bisa lolos dan pasirnya tertahan.', 'Garam dan pasir kering sama-sama tertahan saringan. Apa yang harus dilakukan pada garamnya dulu?')),
    langkah('Ringkasan',
      lab('Saring air laut berpasir, uapkan airnya, lalu hitung kadar garamnya.'),
      catat('**Filtrasi**: beda ukuran butir. Residu tertahan, filtrat lolos.', '**Evaporasi**: pelarut diuapkan, zat padatnya tertinggal.', '**m garam = kadar × m air laut**', '**efisiensi = hasil / seharusnya × 100%**'))
  ],
  latihan: [
    isi('p3a', 1, 'Berapa garam dari 1.600 kg air laut berkadar 3,5%?', 56, 'kg', ['%', 'L'], 'm garam = kadar × m air laut\nm garam = 0,035 × 1.600 kg = 56 kg'),
    isi('p3b', 1, 'Dari 30 g pasir yang disaring, yang kembali 27,6 g. Berapa efisiensinya?', 92, '%', ['g', 'kg'], 'efisiensi = hasil / seharusnya × 100%\nefisiensi = 27,6 / 30 × 100% = 92%'),
    isi('p3c', 2, 'Petani memerlukan 91 kg garam. Berapa air laut berkadar 3,5% yang harus diuapkan?', 2600, 'kg', ['%', 'g'], 'm air laut = m garam / kadar\nm air laut = 91 kg / 0,035 = 2.600 kg'),
    pg('p3d', 1, 'Teh tubruk disaring. Yang disebut filtrat adalah…', ['Air teh di cangkir', 'Daun teh di saringan', 'Saringannya', 'Uap dari teh panas'], 'Filtrat adalah yang lolos. Daun teh yang tertahan disebut residu.'),
    bs('p3e', 1, 'Gula yang larut di dalam air bisa diambil kembali dengan kertas saring.', false, 'Gula yang larut ikut lolos. Airnya harus diuapkan.'),
    isi('p3f', 3, 'Dari 1.400 kg air laut berkadar 3,5%, petani memanen 39,2 kg garam. Berapa efisiensinya?', 80, '%', ['kg', 'g'], 'm garam = 0,035 × 1.400 kg = 49 kg\nefisiensi = 39,2 / 49 × 100% = 80%'),
    semua('p3g', 1, 'Pilih semua yang bisa dipisahkan dengan disaring.', ['Kerikil dan air', 'Ampas kelapa dan santan', 'Beras dan air cuciannya'], ['Garam dan air laut'], 'Garam di air laut sudah larut, jadi lolos dari saringan.'),
    urut('p3h', 2, 'Urutkan cara membersihkan garam yang bercampur tanah.', ['Larutkan garamnya dalam air', 'Saring tanahnya', 'Uapkan airnya', 'Kumpulkan garam yang tertinggal'], 'Garam harus larut dulu supaya bisa berpisah dari tanah di saringan.'),
    pasang('p3i', 1, 'Pasangkan istilah dengan artinya.', [['Residu', 'zat yang tertahan saringan'], ['Filtrat', 'zat yang lolos saringan'], ['Evaporasi', 'pelarutnya diuapkan']], 'Residu tertinggal, filtrat lolos.'),
    pg('p3j', 2, 'Tambak garam lebih banyak menghasilkan saat kemarau karena…', ['Air lebih cepat menguap dan tidak bertambah oleh hujan', 'Kadar garam air laut jadi dua kali lipat', 'Garamnya ikut menguap', 'Air laut tidak perlu disaring'], 'Panas dan angin mempercepat penguapan. Hujan justru mengencerkan air tambak.'),
    isi('p3k', 3, 'Sebanyak 40 g campuran pasir dan garam dilarutkan, disaring, dan pasirnya dikeringkan. Pasir keringnya 14 g. Berapa persen garam di dalam campuran itu?', 65, '%', ['g', 'kg'], 'm garam = 40 g − 14 g = 26 g\npersen garam = 26 / 40 × 100% = 65%'),
    baru('p3l', 1, r => { const m = bukan(r, r => r(1, 49) * 200, x => [500, 600, 1000, 2000, 3000, 4000].includes(x)); return isi('p3l', 1, `Berapa garam dari ${angka(m)} kg air laut berkadar 3,5%?`, b(m * .035), 'kg', ['%', 'L'], `m garam = kadar × m air laut\nm garam = 0,035 × ${angka(m)} kg = ${angka(b(m * .035))} kg`); }),
    baru('p3m', 1, r => { const { m, e } = bukan(r, r => ({ m: pilih(r, [10, 25, 30, 60, 75, 80, 120, 150]), e: r(70, 98) }), ({ m, e }) => !Number.isInteger(m * e / 10)), h = b(m * e / 100); return isi('p3m', 1, `Dari ${m} g pasir yang disaring, yang kembali ${angka(h)} g. Berapa efisiensinya?`, e, '%', ['g', 'kg'], `efisiensi = hasil / seharusnya × 100%\nefisiensi = ${angka(h)} / ${m} × 100% = ${e}%`); }),
    baru('p3n', 2, r => { const m = bukan(r, r => r(2, 45) * 200, x => [2000, 4000, 3000, 600, 1000].includes(x)), g = b(m * .035); return isi('p3n', 2, `Petani ingin mendapat ${angka(g)} kg garam. Berapa air laut berkadar 3,5% yang harus diuapkan?`, m, 'kg', ['%', 'g'], `m air laut = m garam / kadar\nm air laut = ${angka(g)} kg / 0,035 = ${angka(m)} kg`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 12, tujuan: ['Menjelaskan kristalisasi', 'Menghitung massa kristal dari data kelarutan'],
  langkah: [
    langkah('Benang yang berkilau',
      bicara(['box', 'Aku cuma menggantung benang di air gula panas. Sekarang ada permatanya!', 'senang'], ['bot', 'Gulanya kembali jadi padat. Airnya mendingin, tempatnya berkurang.']),
      cek('Larutan gula jenuh yang panas didinginkan. Batas larutnya…', ['Turun', 'Naik', 'Tetap'], 'Gula yang tidak lagi muat keluar sebagai kristal.', 'Air dingin melarutkan lebih banyak atau lebih sedikit gula?')),
    langkah('Kristalisasi',
      teks('**Kristalisasi** mengambil zat terlarut dengan mendinginkan larutan jenuh, atau menguapkannya perlahan. Kristalnya lebih murni, karena kotorannya tertinggal di larutan.'),
      alat('KristalDingin', 'Larutan KNO₃ jenuh dibuat pada 80 °C. Dinginkan.', { misi: { teks: 'Dapatkan 274 g kristal.', hasil: 'Dalam 200 g air pada 20 °C. Larut 338 g saat panas, tinggal 64 g saat dingin.', kr: 274 } })),
    langkah('Menghitung kristalnya',
      rumus('m kristal = kelarutan awal − kelarutan akhir', ['m kristal', 'untuk 100 g air', 'g']),
      contoh('Dari 80 °C ke 20 °C', 'Larutan jenuh KNO₃ dalam 100 g air didinginkan dari 80 °C (169 g) ke 20 °C (32 g). Berapa kristalnya?', [['m kristal = kelarutan awal − kelarutan akhir', 'm kristal = 169 g − 32 g = 137 g']], '137 g'),
      cekAngka('Larutan jenuh gula dalam 100 g air didinginkan dari 60 °C (287 g) ke 20 °C (204 g). Berapa kristalnya?', 83, 'g', '287 − 204 = 83.', 'Kurangkan kedua batas larutnya.', 'm kristal = 287 g − 204 g = 83 g')),
    langkah('Kalau airnya lebih banyak',
      contoh('Air 300 g', 'Larutan jenuh KNO₃ dalam 300 g air didinginkan dari 80 °C (169 g) ke 60 °C (110 g). Berapa kristalnya?', [
        ['m kristal = kelarutan awal − kelarutan akhir', 'm kristal = 169 g − 110 g = 59 g', 'Ini untuk 100 g air.'],
        ['Kalikan dengan m air / 100', 'm kristal = (59 × 300) / 100 = 177 g']
      ], '177 g'),
      cekAngka('Larutan jenuh KCl dalam 400 g air didinginkan dari 60 °C (46 g) ke 20 °C (34 g). Berapa kristalnya?', 48, 'g', 'Selisihnya 12 g, dikali 4.', 'Hitung untuk 100 g air dulu, lalu dikali 4.', 'm kristal untuk 100 g air = 46 g − 34 g = 12 g\nm kristal = (12 × 400) / 100 = 48 g')),
    langkah('Didinginkan atau diuapkan?',
      tabel([['Zat', '20 °C', '80 °C', 'Kristal'], ['KNO₃', '32 g', '169 g', '137 g'], ['Garam dapur', '36 g', '38,4 g', '2,4 g']]),
      cek('Garam dapur lebih cocok diambil dengan…', ['Menguapkan airnya', 'Mendinginkan larutannya', 'Menyaring larutannya'], 'Kalau hanya didinginkan, yang keluar cuma 2,4 g dari 100 g air.', 'Lihat kolom terakhir. Berapa garam yang keluar kalau didinginkan?')),
    langkah('Evaporasi dan kristalisasi',
      banding(['Evaporasi', 'petrol', 'Airnya diuapkan **sampai habis**', 'Kotoran terlarut ikut tertinggal', 'Contoh: garam tambak'], ['Kristalisasi', 'amber', 'Airnya **masih tersisa**', 'Hasilnya lebih murni', 'Contoh: gula pasir dari tebu'])),
    langkah('Ringkasan',
      catat('**Kristalisasi**: larutan jenuh didinginkan, kelebihannya menjadi kristal.', '**m kristal = kelarutan awal − kelarutan akhir**, untuk 100 g air.', 'Kalau airnya bukan 100 g, kalikan dengan **m air / 100**.', 'Garam dapur diuapkan, karena kelarutannya hampir tidak berubah.'))
  ],
  latihan: [
    isi('p4a', 1, 'Larutan jenuh KCl dalam 100 g air didinginkan dari 80 °C (51 g) ke 40 °C (40 g). Berapa kristalnya?', 11, 'g', ['°C', '%'], 'm kristal = kelarutan awal − kelarutan akhir\nm kristal = 51 g − 40 g = 11 g'),
    isi('p4b', 1, 'Larutan jenuh gula dalam 100 g air didinginkan dari 80 °C (362 g) ke 40 °C (238 g). Berapa kristalnya?', 124, 'g', ['°C', '%'], 'm kristal = 362 g − 238 g = 124 g'),
    isi('p4c', 2, 'Larutan jenuh KNO₃ dalam 500 g air didinginkan dari 40 °C (64 g) ke 20 °C (32 g). Berapa kristalnya?', 160, 'g', ['°C', '%'], 'm kristal untuk 100 g air = 64 g − 32 g = 32 g\nm kristal = (32 × 500) / 100 = 160 g'),
    pg('p4d', 1, 'Pabrik gula menghasilkan butiran gula dari nira yang dipekatkan. Butiran itu terbentuk karena…', ['Gula yang berlebih keluar saat larutannya mendingin', 'Gula menguap bersama airnya', 'Gula tertahan di saringan', 'Gula berubah menjadi garam'], 'Nira yang pekat menjadi jenuh. Saat mendingin, batas larutnya turun.'),
    bs('p4e', 2, 'Kristal hasil kristalisasi biasanya lebih murni daripada hasil penguapan sampai kering.', true, 'Pada kristalisasi, sebagian besar kotoran tetap larut di dalam air yang tersisa.'),
    pg('p4f', 2, 'Larutan jenuh tiap zat dalam 100 g air didinginkan dari 60 °C ke 20 °C. Kristal paling banyak dihasilkan oleh…', ['Gula pasir', 'KNO₃', 'KCl', 'Ketiganya sama'], 'Gula 287 g − 204 g = 83 g\nKNO₃ 110 g − 32 g = 78 g\nKCl 46 g − 34 g = 12 g', { tabel: tabelLarut, tabelPolos: true }),
    semua('p4g', 1, 'Pilih semua yang diperlukan untuk menumbuhkan kristal gula di benang.', ['Larutan gula yang jenuh saat panas', 'Waktu beberapa hari', 'Benang sebagai tempat kristal menempel'], ['Kertas saring yang rapat'], 'Kristal tumbuh perlahan di tempat yang bisa ditempelinya. Tidak ada yang disaring.'),
    pasang('p4h', 1, 'Pasangkan proses dengan contohnya.', [['Evaporasi', 'air laut dijemur sampai kering'], ['Kristalisasi', 'sirup pekat yang mendingin menjadi butiran'], ['Filtrasi', 'santan diperas dengan kain']], 'Kunci: airnya habis, larutannya mendingin, atau butirnya tertahan.'),
    urut('p4i', 1, 'Urutkan langkah membuat kristal gula.', ['Larutkan gula sebanyak mungkin di air panas', 'Tuang ke gelas bersih', 'Gantung benang di tengahnya', 'Diamkan beberapa hari'], 'Larutannya harus jenuh saat panas. Kalau tidak, kristalnya tidak terbentuk saat dingin.'),
    isi('p4j', 3, 'Larutan jenuh KNO₃ dalam 150 g air didinginkan dari 80 °C (169 g) ke 20 °C (32 g). Berapa kristalnya?', 205.5, 'g', ['°C', '%'], 'm kristal untuk 100 g air = 169 g − 32 g = 137 g\nm kristal = (137 × 150) / 100 = 205,5 g'),
    isi('p4k', 3, 'Pada soal di laboratorium, kristal yang seharusnya 80 g, tetapi yang terkumpul 68 g. Berapa efisiensinya?', 85, '%', ['g', '°C'], 'efisiensi = hasil / seharusnya × 100%\nefisiensi = 68 / 80 × 100% = 85%'),
    baru('p4l', 1, r => { const [z, D] = pilih(r, [['KCl', KCL], ['gula', GULA]]), i = r(1, 3), j = r(0, i - 1), h = D[i] - D[j]; return isi('p4l', 1, `Larutan jenuh ${z} dalam 100 g air didinginkan dari ${SUHU[i]} °C (${D[i]} g) ke ${SUHU[j]} °C (${D[j]} g). Berapa kristalnya?`, h, 'g', ['°C', '%'], `m kristal = kelarutan awal − kelarutan akhir\nm kristal = ${D[i]} g − ${D[j]} g = ${h} g`); }),
    baru('p4m', 2, r => { const [z, D] = pilih(r, [['KCl', KCL], ['gula', GULA]]), i = r(1, 3), j = r(0, i - 1), a = pilih(r, [50, 200, 250, 300, 400, 500]), s = D[i] - D[j], h = b(s * a / 100); return isi('p4m', 2, `Larutan jenuh ${z} dalam ${a} g air didinginkan dari ${SUHU[i]} °C (${D[i]} g per 100 g air) ke ${SUHU[j]} °C (${D[j]} g per 100 g air). Berapa kristalnya?`, h, 'g', ['°C', '%'], `m kristal untuk 100 g air = ${D[i]} g − ${D[j]} g = ${s} g\nm kristal = (${s} × ${a}) / 100 = ${angka(h)} g`); }),
    baru('p4n', 2, r => { const [i, j] = pilih(r, [[3, 0], [3, 2], [1, 0]]), a = pilih(r, [200, 300, 400, 500, 600]), s = KNO3[i] - KNO3[j], h = s * a / 100; return isi('p4n', 2, `Larutan jenuh KNO₃ dalam ${a} g air didinginkan dari ${SUHU[i]} °C (${KNO3[i]} g per 100 g air) ke ${SUHU[j]} °C (${KNO3[j]} g per 100 g air). Berapa kristalnya?`, h, 'g', ['°C', '%'], `m kristal untuk 100 g air = ${KNO3[i]} g − ${KNO3[j]} g = ${s} g\nm kristal = (${s} × ${a}) / 100 = ${h} g`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 13, tujuan: ['Menjelaskan destilasi dan sublimasi', 'Menghitung efisiensi destilasi'],
  langkah: [
    langkah('Harum dari Aceh Jaya',
      bicara(['box', 'Daun nilam dikukus, uapnya malah dimasukkan ke pipa dingin. Untuk apa?', 'biasa'], ['bot', 'Supaya uapnya jadi cair lagi. Di sanalah minyaknya.']),
      cek('Kalau pipanya tidak didinginkan, uapnya akan…', ['Hilang ke udara', 'Berubah menjadi daun', 'Tetap menetes'], 'Pendingin mengubah uap menjadi cairan. Bagian itu disebut **kondensor**.', 'Uap berubah jadi cair kalau panasnya…')),
    langkah('Destilasi',
      teks('**Destilasi** memisahkan zat cair yang bercampur menurut **titik didihnya**. Yang titik didihnya paling rendah menguap lebih dulu, lalu didinginkan menjadi cair. Hasilnya disebut **destilat**.'),
      alat('SulingAseton', 'Atur suhu pemanasnya. Lihat apa yang menetes.', { misi: { teks: 'Keluarkan aseton saja.', hasil: 'Suhunya di antara 56 °C dan 100 °C. Asetonnya mendidih, airnya belum.' } }),
      cek('Campuran heksana (69 °C) dan toluena (111 °C) disuling. Yang keluar lebih dulu…', ['Heksana', 'Toluena', 'Keduanya bersamaan'], 'Titik didih heksana lebih rendah.', 'Mana yang lebih mudah mendidih?')),
    langkah('Membaca termometernya',
      tabel([['Waktu (menit)', 0, 3, 6, 9, 12, 15], ['Suhu uap (°C)', 30, 48, 56, 56, 82, 100]]),
      teks('Suhu **tertahan** di 56 °C karena panasnya dipakai aseton untuk mendidih. Sesudah asetonnya habis, suhunya naik lagi.'),
      cek('Dari tabel itu, aseton keluar pada sekitar menit ke…', ['6 sampai 9', '0 sampai 3', '12 sampai 15'], 'Saat itu suhunya tepat di titik didih aseton dan tidak berubah.', 'Cari suhu yang sama dua kali berturut-turut.')),
    langkah('Seberapa banyak yang didapat?',
      rumus('efisiensi = hasil / seharusnya × 100%'),
      contoh('Penyulingan aseton', 'Campuran 600 mL mengandung 25% aseton. Yang didapat 120 mL. Berapa efisiensinya?', [
        ['seharusnya = kadar × volume campuran', 'seharusnya = 0,25 × 600 mL = 150 mL'],
        ['efisiensi = hasil / seharusnya × 100%', 'efisiensi = 120 / 150 × 100% = 80%']
      ], '80%'),
      cekAngka('Campuran 250 mL mengandung 16% metanol. Yang didapat 34 mL. Berapa efisiensinya?', 85, '%', 'Seharusnya 40 mL, jadi 34 / 40.', 'Hitung dulu metanol yang seharusnya: 0,16 × 250 mL.', 'seharusnya = 0,16 × 250 mL = 40 mL\nefisiensi = 34 / 40 × 100% = 85%')),
    langkah('Destilasi bertingkat',
      teks('Kalau titik didihnya **berdekatan**, sekali suling belum cukup. Uapnya dilewatkan kolom tinggi, sehingga menguap dan mengembun berkali-kali. Itu **destilasi bertingkat**.'),
      cek('Campuran yang paling memerlukan destilasi bertingkat adalah…', ['Metanol 65 °C dan heksana 69 °C', 'Aseton 56 °C dan air 100 °C', 'Garam dan air'], 'Beda titik didihnya hanya 4 °C.', 'Cari yang titik didihnya paling berdekatan.')),
    langkah('Sublimasi',
      teks('Beberapa zat padat langsung menjadi gas tanpa mencair. Itu **menyublim**. Contohnya kamper, iodin, dan es kering. **Sublimasi** dipakai untuk memisahkannya dari zat yang tidak menyublim.'),
      cekLain({ ...urut('', 1, 'Urutkan cara memisahkan iodin yang bercampur pasir.', ['Panaskan campurannya di cawan tertutup', 'Iodin menjadi gas dan naik', 'Gas mengenai tutup yang dingin', 'Iodin padat menempel di tutup'], 'Pasirnya tertinggal di cawan.'), ya: 'Pasirnya tertinggal di cawan.', tidak: 'Panas dulu, naik, lalu dingin.' })),
    langkah('Ringkasan',
      lab('Suling campuran etanol dan air. Ganti gelas tampungnya tepat waktu.'),
      catat('**Destilasi**: beda titik didih. Yang paling rendah keluar lebih dulu.', '**Kondensor** mengubah uap menjadi cair.', 'Titik didih berdekatan: pakai **destilasi bertingkat**.', '**Sublimasi**: zat padat langsung menjadi gas, lalu padat lagi di tempat dingin.'))
  ],
  latihan: [
    isi('p5a', 2, 'Campuran 800 mL mengandung 15% etanol. Hasil penyulingannya 108 mL etanol. Berapa efisiensinya?', 90, '%', ['mL', '°C'], 'seharusnya = 0,15 × 800 mL = 120 mL\nefisiensi = 108 / 120 × 100% = 90%'),
    isi('p5b', 1, 'Campuran 350 mL mengandung 40% aseton. Berapa aseton di dalamnya?', 140, 'mL', ['%', '°C'], 'volume aseton = 0,4 × 350 mL = 140 mL'),
    urut('p5c', 1, 'Urutkan zat yang menguap lebih dulu.', ['Eter, 35 °C', 'Heksana, 69 °C', 'Air, 100 °C', 'Asam cuka, 118 °C'], 'Titik didih paling rendah menguap lebih dulu.'),
    pg('p5d', 1, 'Tugas kondensor pada alat destilasi adalah…', ['Mendinginkan uap sampai menjadi cair', 'Memanaskan campuran', 'Menyaring kotoran', 'Mengukur suhu'], 'Kondensor dialiri air dingin di bagian luarnya.'),
    bs('p5e', 1, 'Es kering yang dibiarkan di meja akan mencair menjadi genangan.', false, 'Es kering adalah CO₂ padat. Pada tekanan biasa ia langsung menjadi gas.'),
    pg('p5f', 2, 'Aseton mendidih pada 56 °C dan toluena pada 111 °C. Supaya hanya aseton yang menguap, uapnya dijaga pada sekitar…', ['60 °C', '40 °C', '115 °C', '130 °C'], 'Di atas 56 °C dan masih jauh di bawah 111 °C.'),
    semua('p5g', 1, 'Pilih semua zat yang mudah menyublim.', ['Kamper', 'Iodin', 'Es kering'], ['Garam dapur'], 'Garam dapur baru mencair pada suhu sekitar 800 °C.'),
    pasang('p5h', 1, 'Pasangkan campuran dengan cara memisahkannya.', [['Kamper dan pasir', 'sublimasi'], ['Metanol dan air', 'destilasi'], ['Pasir dan air', 'filtrasi']], 'Kamper menyublim, metanol mendidih lebih dulu, pasir tertahan saringan.'),
    pg('p5i', 2, 'Suhu uap saat menyuling dicatat tiap 2 menit. Titik didih zat yang keluar pertama adalah…', ['65 °C', '40 °C', '88 °C', '100 °C'], 'Suhunya tertahan di 65 °C pada menit 4 sampai 6. Itu titik didih metanol.', { tabel: [['Menit', 'Suhu uap (°C)'], ['0', '27'], ['2', '50'], ['4', '65'], ['6', '65'], ['8', '88'], ['10', '100']], tabelPolos: true }),
    pg('p5j', 2, 'Air laut disuling. Yang tertinggal di labu adalah…', ['Garam', 'Air murni', 'Uap air', 'Tidak ada'], 'Airnya menguap dan menjadi destilat. Cara ini dipakai untuk membuat air tawar dari air laut.'),
    isi('p5k', 3, 'Penyulingan dengan efisiensi 75% menghasilkan 90 mL etanol. Campurannya 480 mL. Berapa kadar etanol campuran itu?', 25, '%', ['mL', '°C'], 'seharusnya = 90 mL / 0,75 = 120 mL\nkadar = 120 / 480 × 100% = 25%'),
    baru('p5l', 1, r => { const { V, k } = bukan(r, r => ({ V: r(2, 18) * 50, k: r(2, 12) * 5 }), ({ V, k }) => (V === 400 && k === 30) || (V === 300 && k === 20) || (V === 500 && k === 40)), n = pilih(r, ['etanol', 'aseton', 'metanol']); return isi('p5l', 1, `Campuran ${V} mL mengandung ${k}% ${n}. Berapa ${n} di dalamnya?`, b(V * k / 100), 'mL', ['%', '°C'], `volume ${n} = ${angka(k / 100)} × ${V} mL = ${angka(b(V * k / 100))} mL`); }),
    baru('p5m', 2, r => { const { V, k, e } = bukan(r, r => ({ V: pilih(r, [200, 250, 400, 600, 800, 1000]), k: r(2, 10) * 5, e: r(13, 19) * 5 }), ({ V, k, e }) => !Number.isInteger(V * k * e / 1e4) || (V === 400 && k === 30)), s = V * k / 100, h = s * e / 100, n = pilih(r, ['etanol', 'aseton', 'metanol']); return isi('p5m', 2, `Campuran ${angka(V)} mL mengandung ${k}% ${n}. Hasil penyulingannya ${h} mL. Berapa efisiensinya?`, e, '%', ['mL', '°C'], `seharusnya = ${angka(k / 100)} × ${angka(V)} mL = ${s} mL\nefisiensi = ${h} / ${s} × 100% = ${e}%`); })
  ]
};

// ═══ Pertemuan 6 ═══
const P6 = {
  menit: 12, tujuan: ['Menjelaskan cara kerja kromatografi kertas', 'Menghitung nilai Rf'],
  langkah: [
    langkah('Surat kaleng',
      bicara(['box', 'Tiga spidol, semuanya hitam. Yang mana yang menulis surat ini?', 'biasa'], ['bot', 'Hitamnya beda-beda isinya. Beri air, nanti mereka mengaku sendiri.']),
      cek('Tinta hitam yang terkena air melebar menjadi beberapa warna, karena tintanya…', ['Campuran beberapa zat warna', 'Berubah menjadi zat baru', 'Menguap'], 'Warna-warna itu sudah ada di dalam tinta sejak awal.', 'Air tidak membuat warna baru. Berarti warnanya dari mana?')),
    langkah('Balapan di kertas',
      teks('Pada **kromatografi**, pelarut merambat naik di kertas dan membawa zat warna. Zat yang **mudah larut** dan **tidak mudah menempel** di kertas naik lebih jauh.'),
      ingat('Garis awal dibuat dengan **pensil**. Tinta pulpen ikut larut dan mengacaukan hasilnya.'),
      cek('Titik tinta tidak boleh tercelup ke pelarut, karena…', ['Tintanya larut ke gelas, tidak naik', 'Kertasnya robek', 'Pelarutnya menguap'], 'Yang dicelupkan hanya ujung kertas di bawah garis.', 'Kalau tintanya terendam, ke mana ia pergi?')),
    langkah('Cari pelakunya',
      alat('KertasTinta', 'Pilih spidolnya, lalu biarkan pelarutnya naik.', { misi: { teks: 'Naikkan pelarut sampai 10 cm. Temukan spidol yang nodanya sama dengan surat.', hasil: 'Spidol 3. Noda hijau di 6,5 cm dan jingga di 3 cm, sama persis dengan suratnya.' } }),
      cek('Spidol 1 juga punya noda hijau. Kenapa bukan dia?', ['Noda keduanya berbeda dari surat', 'Hijaunya terlalu tua', 'Kertasnya berbeda'], 'Semua nodanya harus cocok, bukan hanya satu.', 'Bandingkan noda yang satu lagi.')),
    langkah('Nilai Rf',
      rumus('Rf = d noda / d pelarut', ['d noda', 'jarak noda dari garis awal', 'cm'], ['d pelarut', 'jarak pelarut dari garis awal', 'cm']),
      contoh('Noda biru', 'Pelarut naik 9 cm. Noda biru naik 5,4 cm. Berapa Rf-nya?', [['Rf = d noda / d pelarut', 'Rf = 5,4 / 9 = 0,6', 'Tidak bersatuan, dan selalu antara 0 dan 1.']], '0,6'),
      cekAngka('Pelarut naik 14 cm. Noda merah naik 3,5 cm. Berapa Rf-nya?', .25, '', '3,5 / 14 = 0,25.', 'Jarak noda dibagi jarak pelarut.', 'Rf = d noda / d pelarut\nRf = 3,5 / 14 = 0,25')),
    langkah('Mencari jarak nodanya',
      contoh('Kertas yang lebih panjang', 'Rf sebuah noda 0,45. Pelarut naik 12 cm. Di mana nodanya?', [['d noda = Rf × d pelarut', 'd noda = 0,45 × 12 cm = 5,4 cm']], '5,4 cm dari garis awal'),
      cekAngka('Rf noda kuning 0,85. Pelarut naik 10 cm. Berapa jarak nodanya?', 8.5, 'cm', '0,85 × 10 = 8,5.', 'Kalikan Rf dengan jarak pelarut.', 'd noda = Rf × d pelarut\nd noda = 0,85 × 10 cm = 8,5 cm')),
    langkah('Bukti yang sah',
      awas('Rf hanya boleh dibandingkan kalau **pelarut dan kertasnya sama**.'),
      cek('Noda A naik 6 cm dari 12 cm. Noda B naik 4 cm dari 8 cm. Pelarut dan kertasnya sama. Keduanya…', ['Mungkin zat yang sama', 'Pasti berbeda', 'Tidak bisa dibandingkan'], 'Rf keduanya 0,5. Jaraknya berbeda karena pelarutnya naik tidak sama jauh.', 'Jangan bandingkan jaraknya. Hitung Rf keduanya.')),
    langkah('Ringkasan',
      catat('**Kromatografi** memisahkan zat yang terbawa pelarut dengan kecepatan berbeda.', '**Rf = d noda / d pelarut**, nilainya antara 0 dan 1.', 'Rf besar berarti mudah terbawa pelarut.', 'Zat yang sama punya Rf yang sama, asal pelarut dan kertasnya sama.'))
  ],
  latihan: [
    isi('p6a', 1, 'Pelarut naik 16 cm, noda ungu naik 4,8 cm. Berapa Rf-nya?', .3, '', [], 'Rf = d noda / d pelarut\nRf = 4,8 / 16 = 0,3'),
    isi('p6b', 1, 'Rf noda hijau 0,55. Pelarut naik 12 cm. Berapa jarak nodanya?', 6.6, 'cm', ['mm', 'm'], 'd noda = Rf × d pelarut\nd noda = 0,55 × 12 cm = 6,6 cm'),
    isi('p6c', 3, 'Noda dengan Rf 0,8 berada 5,6 cm dari garis awal. Berapa jauh pelarutnya naik?', 7, 'cm', ['mm', 'm'], 'd pelarut = d noda / Rf\nd pelarut = 5,6 cm / 0,8 = 7 cm'),
    pg('p6d', 1, 'Garis awal digambar dengan pensil karena pensil…', ['Tidak larut dalam pelarut', 'Lebih tebal', 'Lebih murah', 'Menyerap pelarut'], 'Grafit tidak larut di air atau alkohol, jadi tidak ikut naik.'),
    bs('p6e', 1, 'Nilai Rf bisa lebih dari 1.', false, 'Noda tidak pernah mendahului pelarutnya, jadi nilainya paling besar 1.'),
    pg('p6f', 2, 'Zat pewarna mana yang paling mudah terbawa pelarut?', ['R', 'P', 'Q', 'S'], 'Rf R paling besar, jadi naik paling jauh.', { tabel: [['Pewarna', 'Rf'], ['P', '0,22'], ['Q', '0,58'], ['R', '0,91'], ['S', '0,37']], tabelPolos: true }),
    pasang('p6g', 2, 'Pelarut naik 10 cm. Pasangkan Rf dengan jarak nodanya.', [['0,15', '1,5 cm'], ['0,45', '4,5 cm'], ['0,95', '9,5 cm']], 'd noda = Rf × d pelarut'),
    semua('p6h', 1, 'Pilih semua kegunaan kromatografi.', ['Memeriksa pewarna di jajanan', 'Membandingkan tinta', 'Memisahkan zat warna daun'], ['Mengambil garam dari air laut'], 'Garam dari air laut diambil dengan penguapan.'),
    urut('p6i', 1, 'Urutkan langkah kromatografi kertas.', ['Buat garis awal dengan pensil', 'Beri titik tinta di garis itu', 'Celupkan ujung kertas ke pelarut', 'Ukur jarak noda dan jarak pelarut'], 'Titiknya harus berada di atas permukaan pelarut.'),
    pg('p6j', 3, 'Jajanan diuji bersama pewarna terlarang yang Rf-nya 0,72. Pelarut naik 12,5 cm. Jajanan itu dicurigai kalau ada noda di…', ['9 cm', '7,2 cm', '12,5 cm', '5,8 cm'], 'd noda = Rf × d pelarut\nd noda = 0,72 × 12,5 cm = 9 cm'),
    pg('p6k', 2, 'Dua noda memiliki Rf sama, tetapi yang satu memakai air dan yang lain memakai alkohol. Kesimpulannya…', ['Belum bisa disimpulkan zatnya sama', 'Pasti zat yang sama', 'Pasti zat yang berbeda', 'Rf-nya salah hitung'], 'Rf bergantung pada pelarut. Ujinya harus diulang dengan pelarut yang sama.'),
    baru('p6l', 1, r => { const { P, k } = bukan(r, r => ({ P: pilih(r, [6, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20]), k: r(2, 19) * 5 }), ({ P, k }) => (P === 10 && [40, 50, 80, 30].includes(k)) || (P === 8 && [25, 75, 40].includes(k)) || (P === 12 && [75, 70].includes(k)) || (P === 15 && [80, 60].includes(k)) || (P === 20 && k === 35)), n = pilih(r, ['biru', 'merah', 'kuning', 'hijau', 'ungu']); return isi('p6l', 1, `Pelarut naik ${P} cm, noda ${n} naik ${angka(b(P * k / 100))} cm. Berapa Rf-nya?`, k / 100, '', [], `Rf = d noda / d pelarut\nRf = ${angka(b(P * k / 100))} / ${P} = ${angka(k / 100)}`); }),
    baru('p6m', 1, r => { const { P, k } = bukan(r, r => ({ P: r(6, 20), k: r(2, 19) * 5 }), ({ P, k }) => (P === 8 && k === 40) || (P === 20 && k === 35) || (P === 12 && k === 70) || (P === 15 && [50, 60, 80].includes(k)) || (P === 10 && [40, 80].includes(k))), n = pilih(r, ['biru', 'merah', 'kuning', 'hijau', 'ungu']); return isi('p6m', 1, `Rf noda ${n} ${angka(k / 100)}. Pelarut naik ${P} cm. Berapa jarak nodanya?`, b(P * k / 100), 'cm', ['mm', 'm'], `d noda = Rf × d pelarut\nd noda = ${angka(k / 100)} × ${P} cm = ${angka(b(P * k / 100))} cm`); })
  ]
};

// ═══ Pertemuan 7 ═══
const P7 = {
  menit: 14, tujuan: ['Menjelaskan corong pisah dan sentrifugasi', 'Memilih metode pemisahan yang tepat'],
  langkah: [
    langkah('Minyak bekas gorengan',
      bicara(['box', 'Aku tuang air ke minyak. Mereka tidak mau berteman.', 'sedih'], ['bot', 'Bagus. Justru karena itu mereka gampang dipisahkan.']),
      cek('Minyak goreng (0,92 g/cm³) selalu berada di atas air (1,00 g/cm³) karena…', ['Massa jenisnya lebih kecil', 'Warnanya lebih terang', 'Volumenya lebih sedikit'], 'Yang massa jenisnya lebih kecil berada di atas, seperti di Bab 4.', 'Bandingkan kedua angkanya.')),
    langkah('Corong pisah',
      teks('**Corong pisah** memisahkan dua zat cair yang **tidak bercampur**. Kerannya di bawah, jadi yang keluar lebih dulu lapisan bawah.'),
      alat('CorongMinyak', 'Buka kerannya sedikit demi sedikit.', { misi: { teks: 'Keluarkan semua airnya, tanpa setetes pun minyak.', hasil: 'Berhenti di 45 mL, tepat saat batas kedua lapisan sampai di keran.' } }),
      cek('Corong pisah berisi air (1,00 g/cm³) dan kloroform (1,49 g/cm³). Yang keluar lebih dulu…', ['Kloroform', 'Air', 'Keduanya bersamaan'], 'Kloroform lebih rapat, jadi berada di bawah.', 'Kali ini air bukan yang paling rapat.')),
    langkah('Diputar supaya cepat',
      teks('**Sentrifugasi** memutar campuran sangat cepat. Bagian yang massa jenisnya lebih besar cepat turun ke dasar tabung.'),
      alat('PutarDarah', 'Putar tabung darahnya.', { misi: { teks: 'Putar sampai lapisannya jelas.', hasil: 'Plasma di atas, sel darah di bawah. Tanpa diputar perlu berjam-jam.' } })),
    langkah('Berapa bagiannya?',
      rumus('persen bagian = volume bagian / volume seluruhnya × 100%'),
      contoh('Susu segar', 'Dari 15 mL susu yang diputar, didapat krim 1,2 mL. Berapa persen krimnya?', [['persen krim = volume krim / volume susu × 100%', 'persen krim = 1,2 / 15 × 100% = 8%']], '8%'),
      cekAngka('Dari 5 mL darah didapat plasma 2,9 mL. Berapa persen plasmanya?', 58, '%', '2,9 / 5 = 0,58.', 'Volume plasma dibagi volume darah.', 'persen plasma = 2,9 / 5 × 100% = 58%')),
    langkah('Lihat sifat yang berbeda',
      tabel([['Yang berbeda', 'Metodenya'], ['Ukuran butir', 'filtrasi'], ['Titik didih', 'destilasi'], ['Massa jenis, tidak bercampur', 'corong pisah'], ['Massa jenis, sangat halus', 'sentrifugasi'], ['Mudah menyublim', 'sublimasi'], ['Terbawa pelarut', 'kromatografi'], ['Tertarik magnet', 'magnet']]),
      ingat('Jangan hafal pasangannya. Tanya: **sifat apa yang berbeda?**')),
    langkah('Pilih metodenya',
      alat('Pilah', 'Metode apa yang paling tepat?', { sebut: 'Campuran', kotak: ['Filtrasi', 'Destilasi', 'Corong pisah', 'Sublimasi'], isi: [
        ['Biji kopi di dalam air', 0, 'Bijinya jauh lebih besar daripada lubang saringan.'],
        ['Metanol dan air', 1, 'Titik didihnya 65 °C dan 100 °C.'],
        ['Bensin dan air', 2, 'Tidak bercampur, dan bensin lebih ringan.'],
        ['Kamper dan kerikil', 3, 'Kamper menyublim, kerikil tidak.'],
        ['Aseton dan toluena', 1, 'Keduanya bercampur, titik didihnya berbeda.'],
        ['Serbuk gergaji dan air', 0, 'Butirnya tertahan di saringan.']
      ], misi: { teks: 'Pilih metode untuk keenam campuran.', hasil: 'Semuanya terjawab dengan mencari sifat yang berbeda.' } })),
    langkah('Lebih dari satu langkah',
      cekLain({ ...urut('', 2, 'Campuran berisi paku kecil, gula, dan serbuk kapur. Urutkan cara memisahkannya.', ['Tarik paku dengan magnet', 'Larutkan sisanya dalam air', 'Saring kapurnya', 'Uapkan air dari filtratnya'], 'Kapur hampir tidak larut di air, gula larut.'), ya: 'Paku, kapur, lalu gula. Masing-masing keluar karena sifat yang berbeda.', tidak: 'Mulai dari yang paling mudah: mana yang tertarik magnet?' })),
    langkah('Ringkasan',
      catat('**Corong pisah**: dua cairan yang tidak bercampur. Lapisan bawah keluar lebih dulu.', '**Sentrifugasi**: diputar cepat, yang lebih rapat turun.', 'Pilih metode dari **sifat yang berbeda**.', 'Campuran tiga zat biasanya perlu beberapa langkah.'))
  ],
  latihan: [
    isi('p7a', 1, 'Dari 20 mL susu yang diputar, didapat krim 1,4 mL. Berapa persen krimnya?', 7, '%', ['mL', 'g'], 'persen krim = 1,4 / 20 × 100% = 7%'),
    isi('p7b', 2, 'Darah 6 mL mengandung 55% plasma. Berapa volume sel darahnya?', 2.7, 'mL', ['%', 'g'], 'volume plasma = 0,55 × 6 mL = 3,3 mL\nvolume sel darah = 6 mL − 3,3 mL = 2,7 mL'),
    pg('p7c', 2, 'Corong pisah berisi tiga cairan yang tidak bercampur. Yang keluar pertama adalah…', ['L', 'K', 'M', 'Ketiganya bersamaan'], 'L paling rapat, jadi berada paling bawah.', { tabel: [['Cairan', 'Massa jenis (g/cm³)'], ['K', '0,88'], ['L', '1,26'], ['M', '1,00']], tabelPolos: true }),
    bs('p7d', 1, 'Air dan alkohol bisa dipisahkan dengan corong pisah.', false, 'Keduanya bercampur sempurna, jadi tidak membentuk lapisan. Pakai destilasi.'),
    pasang('p7e', 2, 'Pasangkan campuran dengan sifat yang dipakai untuk memisahkannya.', [['Bakteri dalam air', 'massa jenis, dengan putaran'], ['Etanol dan aseton', 'titik didih'], ['Pewarna di sirup', 'daya larut di pelarut'], ['Besi tua dan plastik', 'daya tarik magnet']], 'Metodenya berturut-turut sentrifugasi, destilasi, kromatografi, dan magnet.'),
    pg('p7f', 1, 'Petugas laboratorium ingin memisahkan endapan yang sangat halus dari urine. Alat yang tepat adalah…', ['Sentrifus', 'Corong pisah', 'Kondensor', 'Magnet'], 'Endapannya terlalu halus untuk cepat turun sendiri.'),
    semua('p7g', 2, 'Pilih semua campuran yang bisa dipisahkan dengan corong pisah.', ['Minyak tanah dan air', 'Minyak kelapa dan air'], ['Cuka dan air', 'Sirup dan air'], 'Cuka dan sirup bercampur dengan air, tidak membentuk dua lapisan.'),
    urut('p7h', 2, 'Campuran berisi kamper, garam, dan pasir. Urutkan cara memisahkannya.', ['Panaskan supaya kamper menyublim', 'Larutkan garamnya', 'Saring pasirnya', 'Uapkan airnya'], 'Kamper keluar sebagai gas, pasir tertahan saringan, garam tertinggal sesudah airnya menguap.'),
    pg('p7i', 1, 'Magnet besar di tempat daur ulang dipakai untuk mengambil…', ['Besi dan baja', 'Aluminium', 'Plastik', 'Kaca'], 'Aluminium tidak tertarik magnet biasa.'),
    pg('p7j', 3, 'Campuran minyak, air, dan garam terlarut. Langkah pertama yang paling masuk akal adalah…', ['Corong pisah untuk mengambil minyaknya', 'Kertas saring untuk mengambil garamnya', 'Magnet untuk mengambil minyaknya', 'Sublimasi untuk mengambil garamnya'], 'Sesudah minyaknya terpisah, air garamnya tinggal diuapkan.'),
    isi('p7k', 3, 'Corong pisah berisi 90 mL campuran, 30% di antaranya minyak. Berapa air yang keluar sebelum minyak sampai di keran?', 63, 'mL', ['%', 'g'], 'volume minyak = 0,3 × 90 mL = 27 mL\nvolume air = 90 mL − 27 mL = 63 mL'),
    baru('p7l', 1, r => { const { V, k } = bukan(r, r => ({ V: pilih(r, [5, 6, 15, 20, 25, 40]), k: r(40, 65) }), ({ V, k }) => !Number.isInteger(V * k / 10)), h = b(V * k / 100); return isi('p7l', 1, `Dari ${V} mL darah didapat plasma ${angka(h)} mL. Berapa persen plasmanya?`, k, '%', ['mL', 'g'], `persen plasma = ${angka(h)} / ${V} × 100% = ${k}%`); }),
    baru('p7m', 2, r => { const V = r(5, 24) * 10, k = r(2, 14) * 5, m = b(V * k / 100); return isi('p7m', 2, `Corong pisah berisi ${V} mL campuran, ${k}% di antaranya minyak. Berapa volume airnya?`, b(V - m), 'mL', ['%', 'g'], `volume minyak = ${angka(k / 100)} × ${V} mL = ${angka(m)} mL\nvolume air = ${V} mL − ${angka(m)} mL = ${angka(b(V - m))} mL`); })
  ]
};

// ═══ Pertemuan 8 ═══
const P8 = {
  menit: 12, tujuan: ['Menjelaskan tahap pengolahan air bersih', 'Menghitung air bersih dari efisiensi'],
  langkah: [
    langkah('Dari Krueng Aceh',
      bicara(['box', 'Air sungainya cokelat, air keranku bening. Itu air yang sama?', 'biasa'], ['bot', 'Sama. Di tengah jalan ia melewati empat tahap.']),
      cek('Lumpur di air sungai sangat halus dan lama mengendap. Yang perlu dilakukan lebih dulu…', ['Membuatnya menggumpal', 'Membunuh kumannya', 'Merebusnya'], 'Gumpalan yang lebih besar lebih cepat turun.', 'Butir halus sulit turun. Bagaimana supaya jadi besar?')),
    langkah('Empat tahap',
      alat('OlahAir', 'Olah air sungai ini. Pilih tahap yang tepat, satu per satu.', { misi: { teks: 'Selesaikan keempat tahap.', hasil: 'Gumpalkan, endapkan, saring, lalu bunuh kumannya.' } })),
    langkah('Nama dan prinsipnya',
      tabel([['Tahap', 'Yang dilakukan', 'Prinsipnya'], ['Koagulasi', 'ditambah tawas', 'butir halus menggumpal'], ['Sedimentasi', 'didiamkan di bak', 'yang rapat mengendap'], ['Filtrasi', 'lewat pasir dan kerikil', 'beda ukuran butir'], ['Desinfeksi', 'ditambah klorin', 'membunuh kuman']]),
      awas('Air yang jernih belum tentu aman diminum. Kuman tidak terlihat dan lolos dari saringan sederhana. **Rebus sampai mendidih** dulu.')),
    langkah('Air yang dihasilkan',
      rumus('V bersih = efisiensi × V baku', ['V bersih', 'air bersih yang dihasilkan', 'L'], ['V baku', 'air sungai yang diolah', 'L']),
      contoh('Instalasi kota', 'Instalasi mengolah 40.000 L air sungai per jam dengan efisiensi 88%. Berapa air bersihnya?', [['V bersih = efisiensi × V baku', 'V bersih = 0,88 × 40.000 L = 35.200 L']], '35.200 L per jam'),
      contoh('Dibalik', 'Sekolah memerlukan 12.750 L air bersih. Efisiensinya 85%. Berapa air sungai yang diolah?', [['V baku = V bersih / efisiensi', 'V baku = 12.750 L / 0,85 = 15.000 L', 'Hasilnya harus lebih besar daripada air bersihnya.']], '15.000 L'),
      cekAngka('Air sungai 6.500 L diolah dengan efisiensi 90%. Berapa air bersihnya?', 5850, 'L', '0,9 × 6.500 = 5.850.', 'Ubah 90% menjadi 0,9.', 'V bersih = efisiensi × V baku\nV bersih = 0,9 × 6.500 L = 5.850 L')),
    langkah('Menara kilang',
      teks('Minyak bumi adalah campuran ratusan zat. Di kilang ia dipisahkan dengan **destilasi bertingkat**. Tiap kelompok hasilnya disebut **fraksi**.'),
      alat('MenaraMinyak', 'Geser fraksinya. Di mana ia keluar?', { misi: { teks: 'Lihat kelima fraksi.', hasil: 'Makin rendah titik didihnya, makin tinggi tempat keluarnya, karena bagian atas lebih dingin.' } }),
      cek('Solar keluar di bawah bensin karena solar…', ['Titik didihnya lebih tinggi', 'Warnanya lebih gelap', 'Harganya lebih murah'], 'Solar sudah mengembun di bagian yang masih panas.', 'Bandingkan titik didih keduanya di alat tadi.')),
    langkah('Di sekitar kita',
      cekLain({ ...pasang('', 1, 'Pasangkan industri dengan metodenya.', [['Pabrik gula', 'kristalisasi'], ['Tambak garam', 'evaporasi'], ['Penyulingan nilam', 'destilasi'], ['Bank darah', 'sentrifugasi']], 'Semuanya sudah kamu pelajari di bab ini.'), ya: 'Metodenya sama dengan yang di kelas, hanya alatnya lebih besar.', tidak: 'Ingat: gula mengkristal, garam dijemur, nilam dikukus, darah diputar.' })),
    langkah('Ringkasan',
      catat('**Koagulasi, sedimentasi, filtrasi, desinfeksi.**', '**V bersih = efisiensi × V baku**', 'Minyak bumi dipisahkan dengan destilasi bertingkat.', 'Titik didih rendah keluar di bagian **atas** menara.'))
  ],
  latihan: [
    isi('p8a', 1, 'Air sungai 32.000 L diolah dengan efisiensi 95%. Berapa air bersihnya?', 30400, 'L', ['%', 'kg'], 'V bersih = efisiensi × V baku\nV bersih = 0,95 × 32.000 L = 30.400 L'),
    isi('p8b', 2, 'Desa memerlukan 7.200 L air bersih. Efisiensi instalasinya 80%. Berapa air sungai yang harus diolah?', 9000, 'L', ['%', 'kg'], 'V baku = V bersih / efisiensi\nV baku = 7.200 L / 0,8 = 9.000 L'),
    isi('p8c', 2, 'Dari 25.000 L air sungai dihasilkan 21.500 L air bersih. Berapa efisiensinya?', 86, '%', ['L', 'kg'], 'efisiensi = V bersih / V baku × 100%\nefisiensi = 21.500 / 25.000 × 100% = 86%'),
    pg('p8d', 1, 'Klorin ditambahkan pada tahap terakhir untuk…', ['Membunuh kuman', 'Menggumpalkan lumpur', 'Menyaring pasir', 'Memberi rasa'], 'Tahap ini disebut desinfeksi.'),
    bs('p8e', 1, 'Air yang sudah jernih pasti aman diminum langsung.', false, 'Kuman tidak terlihat oleh mata. Airnya tetap perlu dibunuh kumannya, misalnya dengan direbus.'),
    urut('p8f', 1, 'Urutkan isi saringan air sederhana dari yang dilewati air lebih dulu.', ['Kerikil', 'Pasir kasar', 'Pasir halus', 'Arang', 'Kapas'], 'Kotoran besar ditahan lebih dulu, supaya lapisan halus tidak cepat tersumbat.'),
    urut('p8g', 2, 'Urutkan fraksi minyak bumi dari yang keluar paling atas.', ['LPG, di bawah 30 °C', 'Bensin, 40–180 °C', 'Kerosin, 180–250 °C', 'Solar, 250–350 °C'], 'Yang titik didihnya paling rendah keluar paling atas.'),
    pasang('p8h', 1, 'Pasangkan bahan dengan tugasnya.', [['Tawas', 'menggumpalkan lumpur'], ['Pasir', 'menahan sisa kotoran'], ['Klorin', 'membunuh kuman'], ['Arang', 'menyerap bau dan warna']], 'Arang punya banyak pori kecil yang mengikat zat bau dan warna.'),
    semua('p8i', 2, 'Pilih semua penerapan destilasi.', ['Mengambil minyak nilam', 'Memisahkan bensin dari minyak bumi', 'Membuat air suling'], ['Memisahkan plasma darah'], 'Plasma darah dipisahkan dengan sentrifugasi.'),
    pg('p8j', 2, 'Kalau tawas tidak ditambahkan, yang paling mungkin terjadi adalah…', ['Lumpur halus lama turun dan saringan cepat tersumbat', 'Air menjadi asin', 'Kumannya mati lebih cepat', 'Air tidak bisa mengalir'], 'Tanpa menggumpal, butir halusnya tetap melayang.'),
    isi('p8k', 3, 'Sebuah rumah memakai 450 L air bersih per hari. Efisiensi instalasinya 90%. Berapa air sungai yang diolah untuk 40 rumah dalam sehari?', 20000, 'L', ['%', 'kg'], 'V bersih = 40 × 450 L = 18.000 L\nV baku = 18.000 L / 0,9 = 20.000 L'),
    baru('p8l', 1, r => { const { V, e } = bukan(r, r => ({ V: r(3, 60) * 1000, e: r(14, 19) * 5 }), ({ V }) => [20000, 24000, 30000, 50000, 18000].includes(V)); return isi('p8l', 1, `Air sungai ${angka(V)} L diolah dengan efisiensi ${e}%. Berapa air bersihnya?`, V * e / 100, 'L', ['%', 'kg'], `V bersih = efisiensi × V baku\nV bersih = ${angka(e / 100)} × ${angka(V)} L = ${angka(V * e / 100)} L`); }),
    baru('p8m', 2, r => { const { V, e } = bukan(r, r => ({ V: r(3, 40) * 1000, e: pilih(r, [75, 80, 85, 90, 95]) }), ({ V, e }) => (V === 20000 && e === 90) || (V === 30000 && e === 80)); return isi('p8m', 2, `Kampung memerlukan ${angka(V * e / 100)} L air bersih. Efisiensi instalasinya ${e}%. Berapa air sungai yang harus diolah?`, V, 'L', ['%', 'kg'], `V baku = V bersih / efisiensi\nV baku = ${angka(V * e / 100)} L / ${angka(e / 100)} = ${angka(V)} L`); })
  ]
};

// ═══ Cek awal dan cek akhir: setara nomor demi nomor ═══
const soalCek = (p, ...a) => ({ ...pg(...a), p });
const cekAwal = [
  soalCek(1, 'a1', 1, 'Yang termasuk zat tunggal adalah…', ['Besi murni', 'Udara', 'Air laut', 'Sirup'], 'Besi murni hanya berisi satu unsur.'),
  soalCek(1, 'a2', 2, 'Sebanyak 16 g garam dilarutkan dalam 184 g air. Kadarnya adalah…', ['8%', '8,7%', '16%', '18,4%'], 'm larutan = 16 g + 184 g = 200 g\nkadar = 16 / 200 × 100% = 8%'),
  soalCek(2, 'a3', 1, 'Batas larut suatu zat 40 g dalam 100 g air. Kalau dimasukkan 28 g, larutannya…', ['Tak jenuh', 'Jenuh', 'Lewat jenuh', 'Mengendap 28 g'], 'Masih bisa melarutkan 12 g lagi.'),
  soalCek(3, 'a4', 1, 'Pasir dipisahkan dari air dengan…', ['Filtrasi', 'Destilasi', 'Kromatografi', 'Sublimasi'], 'Butir pasir lebih besar daripada lubang saringan.'),
  soalCek(3, 'a5', 2, 'Garam dari 2.200 kg air laut berkadar 3,5% adalah…', ['77 kg', '770 kg', '35 kg', '62,9 kg'], 'm garam = 0,035 × 2.200 kg = 77 kg'),
  soalCek(4, 'a6', 2, 'Larutan jenuh dalam 100 g air didinginkan. Batas larutnya turun dari 95 g ke 52 g. Kristalnya…', ['43 g', '147 g', '52 g', '95 g'], 'm kristal = 95 g − 52 g = 43 g'),
  soalCek(5, 'a7', 1, 'Destilasi memanfaatkan perbedaan…', ['Titik didih', 'Warna', 'Ukuran butir', 'Kemagnetan'], 'Yang titik didihnya paling rendah menguap lebih dulu.'),
  soalCek(5, 'a8', 1, 'Zat padat yang langsung menjadi gas tanpa mencair disebut…', ['Menyublim', 'Mengkristal', 'Mengendap', 'Melarut'], 'Contohnya kamper dan iodin.'),
  soalCek(6, 'a9', 2, 'Pelarut naik 11 cm dan noda naik 6,6 cm. Rf-nya adalah…', ['0,6', '1,67', '4,4', '0,4'], 'Rf = d noda / d pelarut\nRf = 6,6 / 11 = 0,6'),
  soalCek(7, 'a10', 1, 'Pada corong pisah, cairan yang keluar lebih dulu adalah yang…', ['Massa jenisnya lebih besar', 'Massa jenisnya lebih kecil', 'Warnanya lebih gelap', 'Volumenya lebih banyak'], 'Yang lebih rapat berada di bawah, dekat keran.'),
  soalCek(7, 'a11', 2, 'Campuran serbuk besi dan pasir paling mudah dipisahkan dengan…', ['Magnet', 'Corong pisah', 'Destilasi', 'Kromatografi'], 'Besi tertarik magnet, pasir tidak.'),
  soalCek(8, 'a12', 1, 'Tawas dipakai dalam pengolahan air untuk…', ['Menggumpalkan kotoran halus', 'Membunuh kuman', 'Mendinginkan air', 'Menambah rasa'], 'Tahap ini disebut koagulasi.')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Yang termasuk campuran adalah…', ['Udara', 'Oksigen murni', 'Emas murni', 'Air suling'], 'Udara berisi nitrogen, oksigen, dan gas lain.'),
  soalCek(1, 'b2', 2, 'Sebanyak 21 g gula dilarutkan dalam 129 g air. Kadarnya adalah…', ['14%', '16,3%', '21%', '12,9%'], 'm larutan = 21 g + 129 g = 150 g\nkadar = 21 / 150 × 100% = 14%'),
  soalCek(2, 'b3', 1, 'Batas larut suatu zat 40 g dalam 100 g air. Kalau dimasukkan 47 g dan diaduk lama, yang terjadi…', ['7 g mengendap', 'Semuanya larut', '40 g mengendap', '47 g mengendap'], 'Yang larut hanya 40 g. Sisanya 47 g − 40 g = 7 g.'),
  soalCek(3, 'b4', 1, 'Ampas kelapa dipisahkan dari santan dengan…', ['Filtrasi', 'Kristalisasi', 'Destilasi', 'Sublimasi'], 'Ampasnya tertahan di kain saringan.'),
  soalCek(3, 'b5', 2, 'Garam dari 3.400 kg air laut berkadar 3,5% adalah…', ['119 kg', '1.190 kg', '35 kg', '97,1 kg'], 'm garam = 0,035 × 3.400 kg = 119 kg'),
  soalCek(4, 'b6', 2, 'Larutan jenuh dalam 100 g air didinginkan. Batas larutnya turun dari 88 g ke 31 g. Kristalnya…', ['57 g', '119 g', '31 g', '88 g'], 'm kristal = 88 g − 31 g = 57 g'),
  soalCek(5, 'b7', 1, 'Campuran dua zat cair yang titik didihnya 65 °C dan 111 °C disuling. Yang keluar lebih dulu…', ['Yang titik didihnya 65 °C', 'Yang titik didihnya 111 °C', 'Keduanya bersamaan', 'Tidak ada yang keluar'], 'Titik didih yang lebih rendah tercapai lebih dulu.'),
  soalCek(5, 'b8', 1, 'Kapur barus di lemari makin lama makin kecil karena…', ['Menyublim', 'Mencair', 'Mengkristal', 'Melarut'], 'Ia berubah langsung dari padat menjadi gas.'),
  soalCek(6, 'b9', 2, 'Pelarut naik 18 cm dan noda naik 4,5 cm. Rf-nya adalah…', ['0,25', '4', '13,5', '0,75'], 'Rf = d noda / d pelarut\nRf = 4,5 / 18 = 0,25'),
  soalCek(7, 'b10', 1, 'Corong pisah berisi minyak tanah (0,8 g/cm³) dan air (1,0 g/cm³). Yang keluar lebih dulu…', ['Air', 'Minyak tanah', 'Keduanya bersamaan', 'Tidak ada'], 'Air lebih rapat, jadi berada di bawah.'),
  soalCek(7, 'b11', 2, 'Bahan yang massa jenisnya berbeda dan sangat halus paling cepat dipisahkan dengan…', ['Sentrifugasi', 'Magnet', 'Sublimasi', 'Evaporasi'], 'Putaran yang cepat mempercepat pengendapan.'),
  soalCek(8, 'b12', 1, 'Tahap yang membunuh kuman dalam pengolahan air adalah…', ['Desinfeksi', 'Koagulasi', 'Sedimentasi', 'Filtrasi'], 'Biasanya memakai klorin.')
];

// ═══ Kartu ingat (ditambahkan di belakang 9 kartu topik) ═══
const kartu = [
  ['Zat tunggal', 'Unsur atau senyawa, susunannya tetap. Contoh: emas murni, air suling.'],
  ['Koloid', 'Tampak merata, tidak mengendap, berkas cahaya terlihat. Contoh: susu, kabut.'],
  ['Suspensi', 'Keruh dan mengendap. Contoh: air berpasir.'],
  ['Efek Tyndall', 'Berkas cahaya terlihat di dalam koloid.'],
  ['Massa larutan', 'Zat terlarut ditambah pelarut. 18 g + 132 g = 150 g.'],
  ['Kelarutan', 'Massa zat terbanyak yang larut dalam 100 g air pada suhu tertentu.'],
  ['Larutan jenuh', 'Tidak bisa melarutkan lagi pada suhu itu.'],
  ['Residu dan filtrat', 'Residu tertahan di saringan, filtrat lolos.'],
  ['Garam dari air laut', 'm garam = 0,035 × m air laut. Dari 800 kg didapat 28 kg.'],
  ['Efisiensi', 'efisiensi = hasil / seharusnya × 100%'],
  ['Kristalisasi', 'Larutan jenuh didinginkan, kelebihannya keluar sebagai kristal.'],
  ['Massa kristal', 'Kelarutan awal − kelarutan akhir, untuk 100 g air.'],
  ['Kondensor', 'Bagian alat destilasi yang mendinginkan uap menjadi cair.'],
  ['Destilasi bertingkat', 'Untuk zat yang titik didihnya berdekatan, misalnya minyak bumi.'],
  ['Sublimasi', 'Zat padat langsung menjadi gas. Contoh: kamper, iodin, es kering.'],
  ['Rf', 'Rf = d noda / d pelarut. Nilainya antara 0 dan 1.'],
  ['Corong pisah', 'Untuk dua cairan yang tidak bercampur. Lapisan bawah keluar lebih dulu.'],
  ['Sentrifugasi', 'Diputar cepat, yang massa jenisnya lebih besar turun ke dasar.'],
  ['Tahap air bersih', 'Koagulasi, sedimentasi, filtrasi, desinfeksi.'],
  ['Menara minyak bumi', 'Titik didih rendah keluar di atas, titik didih tinggi di bawah.']
];

// ═══ Tanya Bot: pilihan pertama selalu yang benar, urutannya diacak saat ditampilkan ═══
const tanya = [
  { tanya: 'Larutan, koloid, suspensi. Cara cepat membedakannya?', alur: [
    { bot: 'Ambil senter. Berkasnya tidak terlihat di dalam cairan. Itu…', opsi: ['Larutan', 'Koloid'], ya: 'Partikelnya terlalu kecil.', tidak: 'Koloid justru membuat berkasnya terlihat.' },
    { bot: 'Yang lain berkasnya terlihat. Sesudah didiamkan ada endapan. Itu…', opsi: ['Suspensi', 'Koloid'], ya: 'Butirnya besar, jadi turun.', tidak: 'Koloid tidak mengendap.' }
  ], tutup: 'Dua pertanyaan cukup. Berkasnya terlihat? Kalau tidak, larutan. Mengendap? Kalau ya, suspensi. Sisanya koloid.' },
  { tanya: 'Kenapa kadar dibagi massa larutan, bukan massa air?', alur: [
    { bot: 'Di kelas ada 5 siswa berkacamata dan 15 yang tidak. Berapa persen yang berkacamata?', opsi: ['25%', '33%'], ya: '5 dari 20 siswa.', tidak: 'Seluruh kelasnya berapa orang? Jangan hanya 15.' },
    { bot: 'Kadar gula sama saja. Pembaginya…', opsi: ['Gula dan airnya bersama', 'Airnya saja'], ya: 'Itulah massa larutan.', tidak: 'Tadi pembaginya seluruh kelas.' }
  ], tutup: 'Persen selalu membandingkan bagian dengan seluruhnya. Seluruhnya di sini adalah gula ditambah air.' },
  { tanya: 'Garamnya larut. Kenapa tidak bisa disaring?', alur: [
    { bot: 'Kelereng dan air dituang ke saringan teh. Yang lolos…', opsi: ['Air', 'Kelereng'], ya: 'Kelerengnya terlalu besar.', tidak: 'Kelereng lebih besar dari lubangnya.' },
    { bot: 'Partikel garam yang larut dibanding lubang kertas saring…', opsi: ['Jauh lebih kecil', 'Lebih besar'], ya: 'Jadi ikut lolos.', tidak: 'Kalau lebih besar, airnya tidak akan asin.' }
  ], tutup: 'Untuk mengambil garamnya, uapkan airnya. Garam tidak ikut menguap.' },
  { tanya: 'Bedanya evaporasi dan destilasi? Sama-sama dipanaskan.', alur: [
    { bot: 'Petani garam menguapkan air laut. Yang ia simpan…', opsi: ['Garamnya', 'Uap airnya'], ya: 'Uapnya dibiarkan pergi.', tidak: 'Ia petani garam.' },
    { bot: 'Penyuling nilam menguapkan minyaknya. Yang ia simpan…', opsi: ['Uapnya, yang didinginkan', 'Sisa daunnya'], ya: 'Karena itu perlu kondensor.', tidak: 'Minyaknya ada di dalam uap.' }
  ], tutup: 'Evaporasi mengambil yang tertinggal. Destilasi mengambil yang menguap.' },
  { tanya: 'Kapan didinginkan, kapan diuapkan?', alur: [
    { bot: 'KNO₃: larut 169 g saat panas, 32 g saat dingin. Kalau didinginkan, yang keluar…', opsi: ['Banyak', 'Hampir tidak ada'], ya: '137 g.', tidak: 'Kurangkan kedua angkanya.' },
    { bot: 'Garam dapur: 38,4 g saat panas, 36 g saat dingin. Yang keluar…', opsi: ['Sangat sedikit', 'Banyak'], ya: 'Hanya 2,4 g.', tidak: 'Selisihnya kecil sekali.' }
  ], tutup: 'Kalau kelarutannya turun jauh saat dingin, dinginkan. Kalau hampir tetap, uapkan.' },
  { tanya: 'Kenapa suhunya tertahan saat menyuling?', alur: [
    { bot: 'Air yang sudah mendidih terus dipanaskan. Suhunya…', opsi: ['Tetap 100 °C', 'Naik terus'], ya: 'Sampai airnya habis.', tidak: 'Ingat grafik perubahan wujud di kelas VII.' },
    { bot: 'Panasnya dipakai untuk apa?', opsi: ['Mengubah cair menjadi gas', 'Menaikkan suhu'], ya: 'Karena itu suhunya diam.', tidak: 'Suhunya kan tidak naik.' }
  ], tutup: 'Selama satu zat masih mendidih, suhu uapnya tertahan di titik didih zat itu. Itu tandanya zat itu sedang keluar.' },
  { tanya: 'Rf itu apa sih? Kenapa tidak pakai jaraknya saja?', alur: [
    { bot: 'Noda naik 4 cm. Kalau kertasnya lebih panjang dan pelarut naik dua kali lebih jauh, nodanya…', opsi: ['Naik 8 cm', 'Tetap 4 cm'], ya: 'Jadi jaraknya berubah-ubah.', tidak: 'Pelarut membawa nodanya lebih jauh juga.' },
    { bot: 'Yang tetap sama adalah…', opsi: ['Hasil bagi jarak noda dan jarak pelarut', 'Jarak nodanya'], ya: 'Itulah Rf.', tidak: 'Jaraknya barusan berubah.' }
  ], tutup: 'Rf tidak bergantung pada panjang kertas, jadi bisa dipakai seperti sidik jari zat.' },
  { tanya: 'Kenapa air keluar duluan dari corong pisah?', alur: [
    { bot: 'Air 1,00 g/cm³, minyak 0,92 g/cm³. Yang di bawah…', opsi: ['Air', 'Minyak'], ya: 'Karena lebih rapat.', tidak: 'Yang di bawah yang massa jenisnya lebih besar.' },
    { bot: 'Keran corongnya ada di…', opsi: ['Bawah', 'Atas'], ya: 'Jadi lapisan bawah yang keluar.', tidak: 'Cairan keluar karena turun.' }
  ], tutup: 'Yang keluar dulu selalu yang paling rapat. Kalau cairannya kloroform dan air, kloroform yang keluar dulu.' },
  { tanya: 'Bagaimana memilih metode kalau soalnya cerita?', alur: [
    { bot: 'Misalnya kapur barus dan garam. Sifat yang berbeda…', opsi: ['Kapur barus mudah menyublim', 'Warnanya'], ya: 'Jadi pakai sublimasi.', tidak: 'Keduanya putih.' },
    { bot: 'Sekarang spiritus dan air, keduanya bercampur. Sifat yang berbeda…', opsi: ['Titik didih', 'Ukuran butir'], ya: 'Jadi pakai destilasi.', tidak: 'Tidak ada butiran di sana.' }
  ], tutup: 'Tulis dulu satu sifat yang berbeda. Metodenya mengikuti sifat itu.' },
  { tanya: 'Kenapa LPG keluar di puncak menara?', alur: [
    { bot: 'Bagian menara yang paling dingin…', opsi: ['Puncaknya', 'Dasarnya'], ya: 'Pemanasnya ada di bawah.', tidak: 'Pemanasnya ada di bawah.' },
    { bot: 'LPG mendidih di bawah 30 °C. Di dasar menara yang sangat panas, LPG berupa…', opsi: ['Gas', 'Cairan'], ya: 'Jadi ia terus naik.', tidak: 'Suhu di sana jauh di atas titik didihnya.' }
  ], tutup: 'Fraksi yang titik didihnya rendah tetap menjadi gas sampai ke puncak. Yang tinggi sudah mengembun di bawah.' }
];

export default {
  id: 'ipa8-6', pertemuan: [P1, P2, P3, P4, P5, P6, P7, P8], cekAwal, cekAkhir, kartu, tanya,
  alat: { SenterGelas, Pilah, KadarSirup, GrafikLarut, SaringPasir, TambakGaram, KristalDingin, SulingAseton, KertasTinta, CorongMinyak, PutarDarah, OlahAir, MenaraMinyak }
};
