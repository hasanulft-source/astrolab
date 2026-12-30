// IPA VIII, Bab 3: Usaha, Energi, dan Pesawat Sederhana. Isi permanen untuk siswa: materi lima pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Angkanya sengaja berbeda dari asesmen. Alat uji/isi-bab.mjs memeriksa hitungan dan kemiripannya. g = 10 m/s², gesekan diabaikan kecuali disebut.
import { DorongUsaha, GigiSepeda, KatrolTali, KelapaJatuh, PapanMiring, TuasBatu } from '../../alat/usaha';
import { Pilah } from '../../alat/ukur';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, ingat, isi, lab, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const bukan = (r, buat, tolak) => { let x; do x = buat(r); while (tolak(x)); return x; }, b = x => +x.toFixed(6);

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 11, tujuan: ['Menghitung usaha dari gaya dan perpindahan', 'Menghitung daya'],
  langkah: [
    langkah('Mendorong tembok sekolah',
      bicara(['box', 'Aku mendorong tembok ini sepuluh menit. Capek! Usahaku besar sekali!', 'sedih'], ['bot', 'Capeknya nyata. Tapi usahamu pada tembok nol joule.']),
      alat('DorongUsaha', 'Dorong kotaknya, lalu coba temboknya.', { misi: { W: 240, teks: 'Buat usaha tepat 240 J.', hasil: 'Misalnya 40 N sejauh 6 m, atau 80 N sejauh 3 m. Tembok tidak berpindah, jadi usahanya nol.' } }),
      cek('Dalam fisika, usaha terjadi kalau…', ['Gaya membuat benda berpindah', 'Kita merasa lelah', 'Bendanya berat'], 'Perpindahannya juga harus searah dengan gayanya.', 'Apa yang tidak dilakukan tembok tadi?')),
    langkah('Rumus usaha',
      rumus('W = F × s', ['W', 'usaha', 'J'], ['F', 'gaya', 'N'], ['s', 'perpindahan', 'm']),
      contoh('Menarik gerobak', 'Pak Karim menarik gerobak dengan gaya 90 N sejauh 7 m. Berapa usahanya?', [['W = F × s', 'W = 90 × 7 = 630 J', '1 J = 1 N × 1 m.']], '630 J'),
      cekAngka('Lemari digeser dengan gaya 120 N sejauh 2,5 m. Berapa usahanya?', 300, 'J', '120 × 2,5 = 300.', 'Kalikan gaya dengan perpindahannya.', 'W = F × s\nW = 120 × 2,5 = 300 J')),
    langkah('Membawa ember',
      teks('Ember dibawa berjalan mendatar. Gaya tangan arahnya ke **atas**, perpindahannya ke **depan**. Keduanya tegak lurus, jadi usaha gaya tangan itu nol.'),
      cek('Tanganmu melakukan usaha pada ember saat…', ['Mengangkatnya dari lantai', 'Menahannya diam', 'Membawanya berjalan mendatar'], 'Saat diangkat, gaya dan perpindahannya sama-sama ke atas.', 'Kapan arah gaya dan perpindahannya sama?')),
    langkah('Mencari yang lain',
      contoh('Berapa gayanya?', 'Usaha 420 J dipakai menggeser peti sejauh 6 m. Berapa gayanya?', [['F = W / s', 'F = 420 / 6 = 70 N']], '70 N'),
      cekAngka('Usaha 560 J dilakukan dengan gaya 80 N. Berapa perpindahannya?', 7, 'm', '560 / 80 = 7.', 'Usaha dibagi gaya.', 's = W / F\ns = 560 / 80 = 7 m')),
    langkah('Siapa yang lebih bertenaga?',
      teks('Dua orang bisa melakukan usaha yang sama, tetapi yang lebih cepat **daya**-nya lebih besar.'),
      rumus('P = W / t', ['P', 'daya', 'W'], ['W', 'usaha', 'J'], ['t', 'waktu', 's']),
      cekAngka('Pompa melakukan usaha 7.200 J dalam 40 s. Berapa dayanya?', 180, 'W', '7.200 / 40 = 180. Satuannya watt.', 'Usaha dibagi waktu dalam sekon.', 'P = W / t\nP = 7.200 / 40 = 180 W'),
      ingat('Huruf W dipakai dua kali: di rumus artinya usaha, di belakang angka artinya watt.')),
    langkah('Naik tangga',
      contoh('Daya kakimu', 'Alya bermassa 45 kg naik tangga setinggi 4 m dalam 9 s. Berapa dayanya?', [['W = m × g × h', 'W = 45 × 10 × 4 = 1.800 J', 'Gaya yang dilawan adalah beratnya.'], ['P = W / t', 'P = 1.800 / 9 = 200 W']], '200 W'),
      cek('Kalau Alya berlari sehingga hanya 6 s, yang berubah adalah…', ['Dayanya, menjadi 300 W', 'Usahanya', 'Beratnya'], 'Usahanya tetap 1.800 J. Waktunya lebih singkat, jadi dayanya lebih besar.', 'Ketinggian dan massanya sama. Yang berbeda hanya waktunya.')),
    langkah('Ringkasan',
      catat('**W = F × s**, satuannya joule.', 'Tidak berpindah atau tegak lurus gaya: usahanya **nol**.', '**P = W / t**, satuannya watt.', 'Usaha sama, waktu lebih singkat: dayanya lebih besar.'))
  ],
  latihan: [
    isi('p1a', 1, 'Peti didorong dengan gaya 75 N sejauh 4 m. Berapa usahanya?', 300, 'J', ['N', 'W'], 'W = F × s\nW = 75 × 4 = 300 J'),
    isi('p1b', 1, 'Mesin melakukan usaha 5.400 J dalam 45 s. Berapa dayanya?', 120, 'W', ['J', 'N'], 'P = W / t\nP = 5.400 / 45 = 120 W'),
    isi('p1c', 2, 'Usaha 480 J dilakukan untuk menggeser meja sejauh 8 m. Berapa gayanya?', 60, 'N', ['J', 'W'], 'F = W / s\nF = 480 / 8 = 60 N'),
    semua('p1d', 1, 'Pilih semua yang usahanya nol.', ['Mendorong truk yang tidak bergerak', 'Menahan barbel di atas kepala', 'Gaya tangan saat membawa tas berjalan mendatar'], ['Menarik kursi sejauh 1 m'], 'Harus ada perpindahan yang searah dengan gayanya.'),
    bs('p1e', 1, 'Orang yang lebih lelah pasti melakukan usaha lebih besar.', false, 'Menahan beban diam membuat lelah, tetapi usahanya pada benda nol.'),
    pasang('p1f', 1, 'Pasangkan besaran dengan satuannya.', [['Usaha', 'joule'], ['Gaya', 'newton'], ['Daya', 'watt'], ['Perpindahan', 'meter']], 'Joule adalah newton kali meter. Watt adalah joule tiap sekon.'),
    pg('p1g', 2, 'Mesin mana yang dayanya paling besar?', ['K', 'L', 'M', 'Semuanya sama'], 'K 900 / 6 = 150 W\nL 2.000 / 20 = 100 W\nM 1.200 / 10 = 120 W', { tabel: [['Mesin', 'Usaha', 'Waktu'], ['K', '900 J', '6 s'], ['L', '2.000 J', '20 s'], ['M', '1.200 J', '10 s']], tabelPolos: true }),
    isi('p1h', 2, 'Semen 25 kg diangkat setinggi 3 m (g = 10 m/s²). Berapa usahanya?', 750, 'J', ['N', 'W'], 'F = m × g = 25 × 10 = 250 N\nW = 250 × 3 = 750 J'),
    isi('p1i', 2, 'Lampu 15 W menyala selama 1 jam. Berapa kJ energi yang dipakai?', 54, 'kJ', ['W', 'N'], 't = 1 × 3.600 = 3.600 s\nW = P × t = 15 × 3.600 = 54.000 J\n54.000 J = 54 kJ'),
    isi('p1j', 3, 'Dua orang mendorong mobil mogok ke arah yang sama, 220 N dan 180 N, sejauh 9 m. Berapa usaha keduanya?', 3600, 'J', ['N', 'W'], 'F = 220 + 180 = 400 N\nW = 400 × 9 = 3.600 J'),
    urut('p1k', 2, 'Urutkan dari usaha yang paling kecil.', ['20 N sejauh 3 m', '15 N sejauh 6 m', '30 N sejauh 4 m', '50 N sejauh 5 m'], 'Berturut-turut 60, 90, 120, dan 250 J.'),
    baru('p1l', 1, r => { const { F, s } = bukan(r, r => ({ F: r(3, 50) * 5, s: r(2, 12) }), ({ F, s }) => (F === 50 && s === 3) || (F === 200 && s === 5) || (F === 150 && s === 3) || (F === 60 && [3, 5].includes(s))); const n = pilih(r, ['Gerobak ditarik', 'Lemari didorong', 'Perahu ditarik', 'Karung digeser']); return isi('p1l', 1, `${n} dengan gaya ${F} N sejauh ${s} m. Berapa usahanya?`, F * s, 'J', ['N', 'W'], `W = F × s\nW = ${F} × ${s} = ${angka(F * s)} J`); }),
    baru('p1m', 1, r => { const { P, t } = bukan(r, r => ({ P: r(5, 40) * 10, t: r(3, 18) * 5 }), ({ P, t }) => P * t === 10000 || P * t === 3600); return isi('p1m', 1, `Sebuah mesin melakukan usaha ${angka(P * t)} J dalam ${t} s. Berapa dayanya?`, P, 'W', ['J', 'N'], `P = W / t\nP = ${angka(P * t)} / ${t} = ${P} W`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 12, tujuan: ['Menghitung energi kinetik dan energi potensial', 'Menjelaskan perubahan energi dan kekekalannya'],
  langkah: [
    langkah('Awas kelapa',
      bicara(['box', 'Kelapa di atas itu diam saja. Kenapa kamu menyuruhku minggir?', 'biasa'], ['bot', 'Ia diam, tetapi menyimpan energi. Begitu jatuh, semuanya berubah menjadi gerak.']),
      cek('Energi yang disimpan benda karena ketinggiannya disebut…', ['Energi potensial', 'Energi kinetik', 'Energi kimia'], '**Energi kinetik** dimiliki benda yang bergerak.', 'Yang satu untuk ketinggian, yang satu untuk gerak.')),
    langkah('Energi potensial',
      rumus('Ep = m × g × h', ['Ep', 'energi potensial', 'J'], ['m', 'massa', 'kg'], ['g', 'percepatan gravitasi', 'm/s²'], ['h', 'ketinggian', 'm']),
      cekAngka('Pot bunga 3 kg ada di balkon setinggi 6 m (g = 10 m/s²). Berapa energi potensialnya?', 180, 'J', '3 × 10 × 6 = 180.', 'Kalikan ketiganya.', 'Ep = m × g × h\nEp = 3 × 10 × 6 = 180 J')),
    langkah('Energi kinetik',
      rumus('Ek = ½ × m × v²', ['Ek', 'energi kinetik', 'J'], ['m', 'massa', 'kg'], ['v', 'kelajuan', 'm/s']),
      contoh('Bola voli', 'Bola 0,3 kg melaju 20 m/s. Berapa energi kinetiknya?', [['Ek = ½ × m × v²', 'Ek = 0,5 × 0,3 × 20 × 20 = 60 J', 'Kuadratkan kelajuannya dulu.']], '60 J'),
      cekAngka('Kucing 4 kg berlari 6 m/s. Berapa energi kinetiknya?', 72, 'J', '0,5 × 4 × 36 = 72.', '6 dikuadratkan menjadi 36.', 'Ek = 0,5 × 4 × 6 × 6 = 72 J')),
    langkah('Kelajuan lebih berpengaruh',
      cek('Kelajuan motor menjadi 2 kali lipat. Energi kinetiknya menjadi…', ['4 kali', '2 kali', '8 kali'], 'Karena v dikuadratkan. Itulah sebabnya ngebut sangat berbahaya.', '2 dikuadratkan menjadi berapa?'),
      awas('Dari 40 km/jam menjadi 80 km/jam, jarak pengereman ikut menjadi kira-kira empat kali lebih panjang.')),
    langkah('Berubah, tetapi tidak hilang',
      alat('KelapaJatuh', 'Turunkan kelapanya. Lihat kedua batang energinya bertukar.', { misi: { h: 4, teks: 'Cari ketinggian saat kedua energinya sama besar.', hasil: 'Tepat di tengah: 80 J dan 80 J. Jumlahnya selalu 160 J.' } }),
      teks('Jumlah energi potensial dan kinetik disebut **energi mekanik**. Tanpa gesekan, nilainya tetap: **Em = Ep + Ek**.')),
    langkah('Memakai kekekalan energi',
      contoh('Mangga jatuh', 'Mangga 0,5 kg jatuh dari 7 m. Berapa energi kinetiknya saat tinggal 3 m dari tanah?', [['Em = m × g × h awal', 'Em = 0,5 × 10 × 7 = 35 J', 'Semua energinya di awal.'], ['Ep = m × g × h', 'Ep = 0,5 × 10 × 3 = 15 J'], ['Ek = Em − Ep', 'Ek = 35 − 15 = 20 J']], '20 J'),
      cekAngka('Energi mekanik sebuah bola 90 J. Pada suatu saat energi potensialnya 54 J. Berapa energi kinetiknya?', 36, 'J', '90 − 54 = 36.', 'Jumlah keduanya harus 90 J.', 'Ek = Em − Ep\nEk = 90 − 54 = 36 J')),
    langkah('Bentuk energi di sekitar kita',
      alat('Pilah', 'Alat ini terutama mengubah energi listrik menjadi apa?', { sebut: 'Alat', kotak: ['Gerak', 'Panas', 'Cahaya'], isi: [
        ['Kipas angin', 0, 'Baling-balingnya berputar.'],
        ['Setrika', 1, 'Pelatnya menjadi panas.'],
        ['Lampu LED', 2, 'Hanya sedikit yang menjadi panas.'],
        ['Blender', 0, 'Pisaunya berputar.'],
        ['Penanak nasi', 1, 'Elemen di bawahnya memanaskan panci.'],
        ['Layar HP', 2, 'Tetapi HP juga terasa hangat, jadi sebagian menjadi panas.']
      ], misi: { teks: 'Kelompokkan keenam alat.', hasil: 'Energi tidak hilang, hanya berubah bentuk.' } })),
    langkah('Ringkasan',
      catat('**Ep = m × g × h**', '**Ek = ½ × m × v²**, kelajuan dikuadratkan.', '**Em = Ep + Ek**, tetap kalau tidak ada gesekan.', 'Energi tidak bisa diciptakan atau dimusnahkan, hanya **berubah bentuk**.'))
  ],
  latihan: [
    isi('p2a', 1, 'Buku 1,5 kg ada di rak setinggi 2 m (g = 10 m/s²). Berapa energi potensialnya?', 30, 'J', ['N', 'W'], 'Ep = m × g × h\nEp = 1,5 × 10 × 2 = 30 J'),
    isi('p2b', 1, 'Anak 40 kg berlari 3 m/s. Berapa energi kinetiknya?', 180, 'J', ['N', 'W'], 'Ek = ½ × m × v²\nEk = 0,5 × 40 × 3 × 3 = 180 J'),
    pg('p2c', 1, 'Kelajuan sepeda menjadi 3 kali lipat. Energi kinetiknya menjadi…', ['9 kali', '3 kali', '6 kali', '27 kali'], '3 dikuadratkan menjadi 9.'),
    isi('p2d', 2, 'Batu 0,8 kg jatuh dari 10 m (g = 10 m/s²). Berapa energi kinetiknya saat hampir menyentuh tanah?', 80, 'J', ['N', 'm/s'], 'Ek di bawah = Ep di atas\nEk = 0,8 × 10 × 10 = 80 J'),
    bs('p2e', 1, 'Saat bola yang dilempar ke atas mencapai titik tertinggi, energi kinetiknya nol.', true, 'Untuk lemparan tegak lurus ke atas, kelajuannya nol sesaat di titik tertinggi.'),
    isi('p2f', 2, 'Energi mekanik roller coaster 64.000 J. Di suatu titik energi potensialnya 25.000 J. Berapa kJ energi kinetiknya?', 39, 'kJ', ['N', 'W'], 'Ek = 64.000 − 25.000 = 39.000 J\n39.000 J = 39 kJ'),
    pasang('p2g', 1, 'Pasangkan benda dengan energi utamanya.', [['Air di atas bendungan', 'potensial'], ['Angin kencang', 'kinetik'], ['Baterai', 'kimia']], 'Air di bendungan menyimpan energi karena ketinggiannya.'),
    urut('p2h', 2, 'Urutkan perubahan energi di PLTA.', ['Energi potensial air', 'Energi kinetik air', 'Energi gerak turbin', 'Energi listrik'], 'Air jatuh, memutar turbin, turbin memutar generator.'),
    pg('p2i', 2, 'Kendaraan mana yang energi kinetiknya paling besar?', ['Motor', 'Sepeda', 'Truk mainan', 'Motor dan sepeda sama'], 'Sepeda 0,5 × 80 × 5 × 5 = 1.000 J\nMotor 0,5 × 200 × 10 × 10 = 10.000 J\nTruk mainan 0,5 × 2 × 2 × 2 = 4 J', { tabel: [['Kendaraan', 'Massa', 'Kelajuan'], ['Sepeda', '80 kg', '5 m/s'], ['Motor', '200 kg', '10 m/s'], ['Truk mainan', '2 kg', '2 m/s']], tabelPolos: true }),
    isi('p2j', 3, 'Kelereng dijatuhkan dari 1,8 m (g = 10 m/s²). Berapa kelajuannya saat sampai di lantai?', 6, 'm/s', ['J', 'm'], 'm × g × h = ½ × m × v², massanya habis dibagi\nv² = 2 × 10 × 1,8 = 36\nv = 6 m/s'),
    pg('p2k', 3, 'Bola yang memantul makin lama makin rendah. Energinya…', ['Berubah menjadi panas dan bunyi', 'Musnah sedikit demi sedikit', 'Pindah ke gravitasi', 'Tetap semuanya di bola'], 'Energi mekaniknya berkurang, tetapi energi totalnya tetap.'),
    baru('p2l', 1, r => { const { m, h } = bukan(r, r => ({ m: r(2, 24) / 2, h: r(2, 18) }), ({ m, h }) => (m === 2 && h === 15) || (m === .5 && [5, 20].includes(h)) || (m === 3 && [6, 10].includes(h)) || (m === 10 && h === 3) || (m === 1.5 && h === 2)); const n = pilih(r, ['Batu', 'Pot', 'Durian', 'Kotak']); return isi('p2l', 1, `${n} ${angka(m)} kg ada di ketinggian ${h} m (g = 10 m/s²). Berapa energi potensialnya?`, b(m * 10 * h), 'J', ['N', 'W'], `Ep = m × g × h\nEp = ${angka(m)} × 10 × ${h} = ${angka(b(m * 10 * h))} J`); }),
    baru('p2m', 2, r => { const { m, v } = bukan(r, r => ({ m: r(1, 30) * 2, v: r(2, 12) }), ({ m, v }) => (m === 4 && v === 10) || (m === 10 && v === 4)); return isi('p2m', 2, `Benda ${m} kg bergerak ${v} m/s. Berapa energi kinetiknya?`, m * v * v / 2, 'J', ['N', 'W'], `Ek = ½ × m × v²\nEk = 0,5 × ${m} × ${v} × ${v} = ${angka(m * v * v / 2)} J`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 12, tujuan: ['Menentukan titik tumpu, lengan kuasa, dan lengan beban', 'Menghitung keuntungan mekanis tuas'],
  langkah: [
    langkah('Batu sebesar kerbau',
      bicara(['box', 'Batu ini 48 kg. Aku tidak sanggup mengangkatnya.', 'sedih'], ['bot', 'Ambil tongkat besi dan sebuah batu kecil untuk ganjal. Kita pakai otak dulu.']),
      teks('**Pesawat sederhana** memudahkan kerja dengan memperkecil gaya, mengubah arahnya, atau mempercepat gerak. Yang pertama kita pelajari: **tuas**.')),
    langkah('Tiga titik di tuas',
      tabel([['Nama', 'Artinya'], ['Titik tumpu', 'tempat tuas bersandar'], ['Lengan kuasa (lk)', 'jarak tumpuan ke tangan'], ['Lengan beban (lb)', 'jarak tumpuan ke beban']]),
      alat('TuasBatu', 'Geser ganjalnya. Panjang tongkat 200 cm.', { misi: { F: 120, teks: 'Angkat batu 480 N dengan gaya paling besar 120 N.', hasil: 'Makin dekat ganjal ke batu, makin kecil gayanya. Tetapi tanganmu harus turun lebih jauh.' } })),
    langkah('Keuntungan mekanis',
      rumus('KM = lk / lb', ['KM', 'keuntungan mekanis', ''], ['lk', 'lengan kuasa', 'cm'], ['lb', 'lengan beban', 'cm']),
      rumus('F = w / KM', ['F', 'gaya kuasa', 'N'], ['w', 'berat beban', 'N']),
      contoh('Linggis', 'Lengan kuasa linggis 90 cm dan lengan bebannya 15 cm. Beban 720 N. Berapa gayanya?', [['KM = lk / lb', 'KM = 90 / 15 = 6'], ['F = w / KM', 'F = 720 / 6 = 120 N']], '120 N')),
    langkah('Coba hitung',
      cekAngka('Lengan kuasa 140 cm dan lengan beban 35 cm. Berapa keuntungan mekanisnya?', 4, '', '140 / 35 = 4.', 'Lengan kuasa dibagi lengan beban.', 'KM = 140 / 35 = 4'),
      cekAngka('Dengan tuas itu, beban 340 N diangkat dengan gaya berapa?', 85, 'N', '340 / 4 = 85.', 'Beban dibagi keuntungan mekanisnya.', 'F = 340 / 4 = 85 N')),
    langkah('Tiga jenis tuas',
      tabel([['Jenis', 'Yang di tengah', 'Contoh'], ['1', 'tumpu', 'gunting, jungkat-jungkit'], ['2', 'beban', 'gerobak sorong, pembuka botol'], ['3', 'kuasa', 'penjepit roti, sekop']]),
      alat('Pilah', 'Apa yang ada di tengah alat ini?', { sebut: 'Alat', kotak: ['Tumpu', 'Beban', 'Kuasa'], isi: [
        ['Tang', 0, 'Porosnya di antara tangan dan benda yang dijepit.'],
        ['Pemecah kemiri', 1, 'Kemirinya di antara engsel dan tangan.'],
        ['Pinset', 2, 'Jarimu menekan di bagian tengah.'],
        ['Linggis pencabut paku', 0, 'Lengkungannya menjadi tumpuan.'],
        ['Gerobak sorong', 1, 'Rodanya tumpuan, muatannya di tengah.'],
        ['Joran pancing', 2, 'Tangan yang mengangkat ada di antara pangkal dan ikan.']
      ], misi: { teks: 'Kelompokkan keenam alat.', hasil: 'Jenis 1 tumpu, jenis 2 beban, jenis 3 kuasa di tengah.' } })),
    langkah('Kalau KM kurang dari 1',
      cek('Penjepit roti gayanya justru lebih besar daripada beban. Kenapa tetap dipakai?', ['Ujungnya bergerak lebih jauh dan lebih cepat', 'Usahanya menjadi lebih kecil', 'Rotinya menjadi lebih ringan'], 'Lengan bawahmu juga tuas jenis 3: ototnya bergerak sedikit, tanganmu bergerak jauh.', 'Kalau gayanya rugi, apa yang untung?')),
    langkah('Ringkasan',
      lab('Tarik beban dari tiga jarak, baca neracanya, lalu buktikan usahanya tetap sama.'),
      catat('**KM = lk / lb = w / F**', 'Lengan kuasa lebih panjang: gayanya lebih kecil.', 'Yang di tengah: jenis 1 **tumpu**, jenis 2 **beban**, jenis 3 **kuasa**.', 'Gaya lebih kecil dibayar dengan gerakan lebih jauh.'))
  ],
  latihan: [
    isi('p3a', 1, 'Lengan kuasa 150 cm dan lengan beban 25 cm. Berapa keuntungan mekanisnya?', 6, '', [], 'KM = lk / lb\nKM = 150 / 25 = 6'),
    isi('p3b', 1, 'Beban 640 N diangkat dengan tuas yang keuntungan mekanisnya 8. Berapa gayanya?', 80, 'N', ['cm', 'J'], 'F = w / KM\nF = 640 / 8 = 80 N'),
    isi('p3c', 2, 'Lengan kuasa 105 cm, lengan beban 30 cm, dan beban 420 N. Berapa gayanya?', 120, 'N', ['cm', 'J'], 'KM = 105 / 30 = 3,5\nF = 420 / 3,5 = 120 N'),
    pasang('p3d', 1, 'Pasangkan alat dengan yang ada di tengahnya.', [['Gunting', 'tumpu'], ['Pembuka botol', 'beban'], ['Pinset', 'kuasa']], 'Berturut-turut tuas jenis 1, 2, dan 3.'),
    pg('p3e', 1, 'Supaya batu lebih mudah diangkat, ganjalnya sebaiknya digeser…', ['Mendekati batu', 'Mendekati tangan', 'Tepat ke tengah', 'Ke luar tongkat'], 'Lengan bebannya memendek, lengan kuasanya memanjang.'),
    bs('p3f', 2, 'Tuas jenis 2 selalu punya keuntungan mekanis lebih dari 1.', true, 'Beban di tengah, jadi lengan kuasanya pasti lebih panjang.'),
    isi('p3g', 2, 'Lengan kuasa 96 cm dan gayanya 45 N, bebannya 360 N. Berapa panjang lengan bebannya?', 12, 'cm', ['N', 'J'], 'KM = w / F = 360 / 45 = 8\nlb = lk / KM = 96 / 8 = 12 cm'),
    pg('p3h', 2, 'Tuas mana yang gayanya paling kecil untuk beban yang sama?', ['Y', 'X', 'Z', 'Sama semua'], 'X 80 / 40 = 2\nY 100 / 20 = 5\nZ 90 / 30 = 3\nKM terbesar, gayanya terkecil.', { tabel: [['Tuas', 'lk', 'lb'], ['X', '80 cm', '40 cm'], ['Y', '100 cm', '20 cm'], ['Z', '90 cm', '30 cm']], tabelPolos: true }),
    isi('p3i', 3, 'Di jungkat-jungkit, Fira (300 N) duduk 1,6 m dari tumpuan. Adiknya 240 N. Berapa m dari tumpuan adiknya harus duduk supaya seimbang?', 2, 'm', ['N', 'J'], '300 × 1,6 = 480\njarak adik = 480 / 240 = 2 m'),
    semua('p3j', 1, 'Pilih semua yang termasuk tuas.', ['Gunting kuku', 'Dayung perahu', 'Sekop'], ['Tangga'], 'Tangga termasuk bidang miring.'),
    pg('p3k', 3, 'Dengan tuas KM 5, batu naik 6 cm. Tanganmu turun sejauh…', ['30 cm', '6 cm', '1,2 cm', '11 cm'], 'Usahanya tetap. Gaya menjadi seperlima, jaraknya menjadi lima kali.\njarak = 5 × 6 = 30 cm'),
    baru('p3l', 1, r => { const { K, l, F } = bukan(r, r => ({ K: r(2, 9), l: r(2, 8) * 5, F: r(4, 24) * 5 }), ({ K, l, F }) => (l === 20 && [4, 5].includes(K)) || (l === 40 && K === 3) || (l === 30 && [2, 3].includes(K)) || (l === 25 && K === 4) || (l === 15 && K === 6 && F === 120)); return isi('p3l', 2, `Lengan kuasa ${K * l} cm, lengan beban ${l} cm, dan beban ${angka(K * F)} N. Berapa gayanya?`, F, 'N', ['cm', 'J'], `KM = ${K * l} / ${l} = ${K}\nF = ${angka(K * F)} / ${K} = ${F} N`); }),
    baru('p3m', 1, r => { const { K, l } = bukan(r, r => ({ K: r(3, 20) / 2, l: r(3, 12) * 4 }), ({ K, l }) => (K === 4 && l === 20) || (K === 5 && l === 20) || (K === 3 && l === 40) || (K === 9 && l === 12)); return isi('p3m', 1, `Lengan kuasa sebuah tuas ${b(K * l)} cm dan lengan bebannya ${l} cm. Berapa keuntungan mekanisnya?`, K, '', [], `KM = ${b(K * l)} / ${l} = ${angka(K)}`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 12, tujuan: ['Menghitung gaya pada katrol', 'Menghitung gaya pada bidang miring'],
  langkah: [
    langkah('Menimba air',
      bicara(['box', 'Katrol di sumur ini tidak membuat embernya lebih ringan. Buat apa?', 'biasa'], ['bot', 'Coba kamu tarik ke atas, lalu tarik ke bawah. Mana yang bisa dibantu berat badanmu?']),
      cek('Katrol tetap berguna karena…', ['Mengubah arah gaya', 'Memperkecil gaya menjadi separuh', 'Memperkecil usaha'], 'KM-nya 1. Gayanya sama, tetapi menarik ke bawah lebih nyaman.', 'Gayanya tetap. Yang berubah arahnya.')),
    langkah('Bagi berat ke banyak tali',
      alat('KatrolTali', 'Bebannya 600 N. Tambah tali penopangnya.', { misi: { F: 120, teks: 'Buat gaya tariknya 120 N.', hasil: 'Lima tali membagi berat 600 N. Tetapi untuk naik 1 m, talinya ditarik 5 m.' } }),
      rumus('F = w / n', ['F', 'gaya tarik', 'N'], ['w', 'berat beban', 'N'], ['n', 'banyak tali penopang', '']),
      ingat('Yang dihitung hanya tali yang **menopang** beban, bukan tali yang ditarik tangan ke bawah.')),
    langkah('Coba hitung',
      cekAngka('Mesin perahu 960 N diangkat dengan takal 4 tali penopang. Berapa gayanya?', 240, 'N', '960 / 4 = 240.', 'Berat dibagi banyak tali.', 'F = w / n\nF = 960 / 4 = 240 N'),
      cekAngka('Supaya mesin itu naik 0,5 m, berapa m tali yang harus ditarik?', 2, 'm', '4 × 0,5 = 2.', 'Keempat talinya masing-masing memendek 0,5 m.', 'panjang tali = n × h = 4 × 0,5 = 2 m')),
    langkah('Bidang miring',
      teks('Menaikkan drum ke truk lebih ringan lewat papan daripada diangkat. Jalannya lebih jauh, gayanya lebih kecil.'),
      rumus('KM = s / h', ['s', 'panjang bidang miring', 'm'], ['h', 'tinggi', 'm']),
      alat('PapanMiring', 'Ubah panjang papannya. Lihat gaya dan usahanya.', { misi: { s: 7.5, teks: 'Buat keuntungan mekanisnya 5.', hasil: 'Papan 7,5 m, gayanya 120 N. Usahanya tetap 900 J, sepanjang apa pun papannya.' } })),
    langkah('Mendorong motor',
      contoh('Ke bak pikap', 'Motor 1.100 N dinaikkan lewat papan 2,75 m ke bak setinggi 0,5 m. Berapa gayanya?', [['KM = s / h', 'KM = 2,75 / 0,5 = 5,5'], ['F = w / KM', 'F = 1.100 / 5,5 = 200 N', 'Gesekan diabaikan.']], '200 N'),
      cekAngka('Kulkas 700 N dinaikkan lewat papan 3,5 m ke tempat setinggi 0,7 m. Berapa gayanya?', 140, 'N', 'KM = 5, jadi 700 / 5 = 140.', 'Cari KM dulu: 3,5 dibagi 0,7.', 'KM = 3,5 / 0,7 = 5\nF = 700 / 5 = 140 N')),
    langkah('Bidang miring yang menyamar',
      cekLain({ ...semua('', 1, 'Pilih semua yang bekerja seperti bidang miring.', ['Tangga', 'Sekrup', 'Jalan berkelok di gunung'], ['Roda sepeda'], 'Sekrup adalah bidang miring yang dililitkan.'), ya: 'Jalan ke Gunung Geurutee berkelok supaya tidak terlalu terjal.', tidak: 'Cari yang memperpanjang lintasan supaya lebih landai.' })),
    langkah('Tidak ada yang gratis',
      banding(['Diangkat langsung', 'amber', '600 N sejauh 1,5 m', 'Usaha 900 J'], ['Lewat papan 6 m', 'petrol', '150 N sejauh 6 m', 'Usaha 900 J']),
      cek('Pesawat sederhana tidak bisa memperkecil…', ['Usaha', 'Gaya', 'Rasa lelah saat mengangkat'], 'Kenyataannya usahanya malah sedikit lebih besar karena ada gesekan.', 'Bandingkan angka terakhir di kedua kotak.')),
    langkah('Ringkasan',
      lab('Coba katrol tetap, bebas, dan majemuk, lalu tarik beban di papan miring.'),
      catat('Katrol tetap **KM 1**, katrol bebas **KM 2**, majemuk **KM = n**.', '**F = w / n**', 'Bidang miring: **KM = s / h**, lalu **F = w / KM**.', 'Gayanya berkurang, jaraknya bertambah, **usahanya tetap**.'))
  ],
  latihan: [
    isi('p4a', 1, 'Beban 750 N diangkat dengan takal 5 tali penopang. Berapa gayanya?', 150, 'N', ['m', 'J'], 'F = w / n\nF = 750 / 5 = 150 N'),
    isi('p4b', 1, 'Tangga landai sepanjang 5,6 m dan tingginya 0,8 m. Berapa keuntungan mekanisnya?', 7, '', [], 'KM = s / h\nKM = 5,6 / 0,8 = 7'),
    pasang('p4c', 1, 'Pasangkan katrol dengan keuntungan mekanisnya.', [['Katrol tetap', '1'], ['Katrol bebas', '2'], ['Takal enam tali', '6']], 'KM sama dengan banyak tali penopang.'),
    isi('p4d', 2, 'Peti 840 N didorong lewat papan 4,2 m ke tempat setinggi 0,7 m. Berapa gayanya?', 140, 'N', ['m', 'J'], 'KM = 4,2 / 0,7 = 6\nF = 840 / 6 = 140 N'),
    bs('p4e', 1, 'Katrol tetap memperkecil gaya menjadi separuh.', false, 'KM-nya 1. Yang memperkecil gaya menjadi separuh adalah katrol bebas.'),
    isi('p4f', 2, 'Dengan takal 3 tali, beban dinaikkan 1,4 m. Berapa m tali yang harus ditarik?', 4.2, 'm', ['N', 'J'], 'panjang tali = n × h\npanjang tali = 3 × 1,4 = 4,2 m'),
    pg('p4g', 2, 'Ramp kursi roda mana yang paling ringan didaki?', ['C', 'A', 'B', 'Sama semua'], 'A 3 / 0,5 = 6\nB 4 / 0,5 = 8\nC 6 / 0,5 = 12', { tabel: [['Ramp', 'Panjang', 'Tinggi'], ['A', '3 m', '0,5 m'], ['B', '4 m', '0,5 m'], ['C', '6 m', '0,5 m']], tabelPolos: true }),
    isi('p4h', 3, 'Kotak 500 N dinaikkan setinggi 1,2 m dengan gaya 150 N lewat papan. Berapa panjang papannya, kalau gesekan diabaikan?', 4, 'm', ['N', 'J'], 'usaha = 500 × 1,2 = 600 J\ns = 600 / 150 = 4 m'),
    pg('p4i', 1, 'Tiang bendera memakai katrol tetap di puncaknya supaya…', ['Bendera naik saat talinya ditarik ke bawah', 'Bendera menjadi lebih ringan', 'Talinya lebih pendek', 'Bendera naik lebih cepat dari tarikan'], 'Arah gayanya yang diubah.'),
    semua('p4j', 1, 'Pilih semua yang termasuk bidang miring.', ['Baji pembelah kayu', 'Tangga', 'Perosotan'], ['Roda kursi'], 'Baji adalah dua bidang miring yang menyatu.'),
    pg('p4k', 3, 'Pada kenyataannya, gaya di papan 6 m terukur 170 N, padahal hitungannya 150 N. Selisihnya karena…', ['Gesekan antara kotak dan papan', 'Rumusnya salah', 'Papannya terlalu panjang', 'Gravitasinya bertambah'], 'Rumusnya untuk papan tanpa gesekan. Roda atau minyak bisa memperkecil selisihnya.'),
    baru('p4l', 1, r => { const { n, F } = bukan(r, r => ({ n: r(2, 6), F: r(6, 36) * 10 }), ({ n, F }) => (n === 4 && [100, 300].includes(F)) || (n === 2 && [150, 400].includes(F)) || (n === 6 && F === 150) || (n === 5 && [120, 150].includes(F)) || (n === 4 && [220, 240].includes(F)) || (n === 3 && F === 180)); return isi('p4l', 1, `Beban ${angka(n * F)} N diangkat dengan takal ${n} tali penopang. Berapa gayanya?`, F, 'N', ['m', 'J'], `F = w / n\nF = ${angka(n * F)} / ${n} = ${F} N`); }),
    baru('p4m', 2, r => { const { K, h, F } = bukan(r, r => ({ K: r(3, 9), h: r(4, 12) / 10, F: r(8, 30) * 10 }), ({ K, h }) => (K === 4 && h === 1) || (K === 6 && h === .5)), s = b(K * h); return isi('p4m', 2, `Barang ${angka(K * F)} N didorong lewat papan ${angka(s)} m ke tempat setinggi ${angka(h)} m. Berapa gayanya?`, F, 'N', ['m', 'J'], `KM = ${angka(s)} / ${angka(h)} = ${K}\nF = ${angka(K * F)} / ${K} = ${F} N`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 11, tujuan: ['Menghitung perbandingan putaran roda gigi', 'Memilih pesawat sederhana yang tepat untuk suatu pekerjaan'],
  langkah: [
    langkah('Tanjakan',
      bicara(['box', 'Di tanjakan, sepedaku kupindah ke gigi yang ringan. Kakiku berputar cepat, sepedanya pelan.', 'senang'], ['bot', 'Kamu menukar kecepatan dengan tenaga. Semua pesawat sederhana begitu.']),
      cek('Roda gigi adalah…', ['Roda bergerigi yang saling memutar', 'Roda yang giginya rusak', 'Katrol tanpa tali'], 'Giginya saling mengait, jadi tidak selip.', 'Lihat bagian yang dililit rantai sepeda.')),
    langkah('Berapa kali berputar?',
      rumus('perbandingan = gigi penggerak / gigi yang digerakkan', ['penggerak', 'yang diputar lebih dulu', 'gigi']),
      contoh('Dua roda gigi', 'Roda 36 gigi memutar roda 12 gigi. Kalau yang besar berputar sekali, yang kecil berputar berapa kali?', [['perbandingan = gigi penggerak / gigi yang digerakkan', 'perbandingan = 36 / 12 = 3 kali']], '3 kali'),
      cekAngka('Roda 30 gigi memutar roda 75 gigi. Berapa putaran roda besar tiap satu putaran roda kecil?', 0.4, 'kali', '30 / 75 = 0,4. Lebih lambat, tetapi gaya putarnya lebih besar.', 'Bagi gigi penggerak dengan gigi yang digerakkan.', 'perbandingan = 30 / 75 = 0,4 kali')),
    langkah('Gigi sepeda',
      alat('GigiSepeda', 'Pilih gigi depan dan belakang. Perhatikan putaran rodanya.', { misi: { r: 1, teks: 'Cari pasangan yang paling ringan untuk menanjak.', hasil: '28 di depan dan 28 di belakang: sekali kayuh, roda berputar sekali. Paling ringan, paling pelan.' } }),
      cek('Untuk melaju cepat di jalan datar, pilih…', ['Depan besar, belakang kecil', 'Depan kecil, belakang besar', 'Keduanya kecil'], 'Sekali kayuh, rodanya berputar beberapa kali.', 'Perbandingannya harus besar.')),
    langkah('Arah putaran',
      teks('Dua roda gigi yang bersentuhan berputar **berlawanan arah**. Dua roda gigi yang dihubungkan rantai berputar **searah**.'),
      cek('Tiga roda gigi berjajar dan bersentuhan. Kalau yang pertama berputar ke kanan, yang ketiga berputar ke…', ['Kanan', 'Kiri', 'Tidak berputar'], 'Kanan, kiri, kanan.', 'Tentukan yang kedua dulu.')),
    langkah('Memilih alat',
      alat('Pilah', 'Pesawat sederhana apa yang paling cocok?', { sebut: 'Pekerjaan', kotak: ['Tuas', 'Katrol', 'Bidang miring', 'Roda gigi'], isi: [
        ['Mencabut paku', 0, 'Pakai palu cakar atau linggis.'],
        ['Mengangkat ember semen ke lantai dua', 1, 'Tali ditarik ke bawah.'],
        ['Menaikkan kursi roda ke teras', 2, 'Buat ramp yang landai.'],
        ['Memperlambat putaran motor listrik', 3, 'Roda kecil memutar roda besar.'],
        ['Mengangkat tepi lemari untuk diganjal', 0, 'Sebuah balok menjadi tumpuannya.']
      ], misi: { teks: 'Pilih alat untuk kelima pekerjaan.', hasil: 'Tanyakan dulu: perlu gaya kecil, arah lain, atau kecepatan?' } })),
    langkah('Seberapa baik alatnya?',
      teks('**Efisiensi** membandingkan usaha yang berguna dengan usaha yang dikeluarkan. Gesekan membuatnya selalu kurang dari 100%.'),
      contoh('Takal berkarat', 'Usaha yang dikeluarkan 800 J, yang berguna 600 J. Berapa efisiensinya?', [['efisiensi = usaha berguna / usaha keluar × 100%', 'efisiensi = 600 / 800 × 100% = 75%']], '75%'),
      cekAngka('Papan licin: usaha keluar 1.250 J, yang berguna 1.150 J. Berapa efisiensinya?', 92, '%', '1.150 / 1.250 = 0,92.', 'Yang berguna dibagi yang dikeluarkan.', 'efisiensi = 1.150 / 1.250 × 100% = 92%')),
    langkah('Ringkasan',
      catat('**Perbandingan = gigi penggerak / gigi yang digerakkan**', 'Kecil memutar besar: lambat tetapi kuat. Besar memutar kecil: cepat tetapi berat.', 'Roda gigi yang bersentuhan berputar **berlawanan arah**.', 'Semua pesawat sederhana menukar gaya dengan jarak. **Usahanya tidak berkurang**.'))
  ],
  latihan: [
    isi('p5a', 1, 'Roda 60 gigi memutar roda 15 gigi. Berapa putaran roda kecil tiap satu putaran roda besar?', 4, 'kali', ['N', 'J'], 'perbandingan = 60 / 15 = 4 kali'),
    isi('p5b', 1, 'Gigi depan sepeda 44 dan gigi belakangnya 16. Berapa putaran roda tiap satu kayuhan?', 2.75, 'kali', ['N', 'J'], 'perbandingan = 44 / 16 = 2,75 kali'),
    pg('p5c', 1, 'Dua roda gigi bersentuhan. Kalau yang satu berputar searah jarum jam, yang lain berputar…', ['Berlawanan arah jarum jam', 'Searah jarum jam', 'Tidak berputar', 'Bolak-balik'], 'Giginya saling mendorong di titik sentuh.'),
    bs('p5d', 2, 'Roda gigi kecil yang memutar roda gigi besar menghasilkan putaran yang lebih lambat.', true, 'Putarannya lebih lambat, tetapi gaya putarnya lebih besar.'),
    isi('p5e', 2, 'Usaha yang dikeluarkan 1.500 J dan usaha yang berguna 1.260 J. Berapa efisiensinya?', 84, '%', ['J', 'N'], 'efisiensi = 1.260 / 1.500 × 100% = 84%'),
    pasang('p5f', 1, 'Pasangkan alat dengan jenisnya.', [['Kerekan sumur', 'katrol'], ['Sekrup', 'bidang miring'], ['Gunting', 'tuas'], ['Mesin jam dinding', 'roda gigi']], 'Banyak alat menggabungkan beberapa pesawat sederhana.'),
    pg('p5g', 2, 'Pasangan gigi mana yang paling ringan untuk menanjak?', ['Depan 24, belakang 32', 'Depan 48, belakang 12', 'Depan 36, belakang 18', 'Depan 40, belakang 20'], 'Perbandingannya 0,75. Yang lain 4, 2, dan 2.'),
    isi('p5h', 2, 'Roda 18 gigi berputar 40 kali dan memutar roda 72 gigi. Berapa kali roda besar berputar?', 10, 'kali', ['N', 'J'], 'perbandingan = 18 / 72 = 0,25\nputaran roda besar = 0,25 × 40 = 10 kali'),
    semua('p5i', 1, 'Pilih semua cara menaikkan efisiensi.', ['Melumasi bagian yang bergesekan', 'Memakai roda', 'Membersihkan karat'], ['Memperberat bebannya'], 'Yang dikurangi adalah gesekannya.'),
    isi('p5j', 3, 'Takal 4 tali mengangkat beban 1.200 N dengan efisiensi 80%. Berapa gaya yang sebenarnya diperlukan?', 375, 'N', ['J', '%'], 'gaya tanpa gesekan = 1.200 / 4 = 300 N\ngaya sebenarnya = 300 / 0,8 = 375 N'),
    pg('p5k', 3, 'Teman ingin membuat alat yang menghasilkan usaha lebih besar daripada yang dimasukkan. Tanggapan yang tepat…', ['Tidak mungkin, energi tidak bisa diciptakan', 'Mungkin, asal katrolnya banyak', 'Mungkin, asal tuasnya panjang', 'Mungkin, asal tidak ada gesekan'], 'Tanpa gesekan pun, usaha keluar paling besar sama dengan usaha masuk.'),
    baru('p5l', 1, r => { const { K, g } = bukan(r, r => ({ K: r(2, 10) / 2, g: r(5, 12) * 2 }), ({ K, g }) => K === 1 || (K === 3 && g === 16) || (K === .5 && g === 40) || (K === 3 && [12, 18, 24].includes(g)) || (K === 5 && g === 10)); return isi('p5l', 1, `Roda ${b(K * g)} gigi memutar roda ${g} gigi. Berapa putaran roda kedua tiap satu putaran roda pertama?`, K, 'kali', ['N', 'J'], `perbandingan = ${b(K * g)} / ${g} = ${angka(K)} kali`); }),
    baru('p5m', 2, r => { const T = pilih(r, [500, 1000, 2000, 2500, 4000]), p = r(30, 48) * 2; return isi('p5m', 2, `Usaha yang dikeluarkan ${angka(T)} J dan usaha yang berguna ${angka(T * p / 100)} J. Berapa efisiensinya?`, p, '%', ['J', 'N'], `efisiensi = ${angka(T * p / 100)} / ${angka(T)} × 100% = ${p}%`); })
  ]
};

// ═══ Cek awal dan cek akhir: setara nomor demi nomor ═══
const soalCek = (p, ...a) => ({ ...pg(...a), p });
const cekAwal = [
  soalCek(1, 'a1', 1, 'Kotak didorong 70 N sejauh 3 m. Usahanya…', ['210 J', '73 J', '23,3 J', '67 J'], 'W = 70 × 3 = 210 J'),
  soalCek(1, 'a2', 1, 'Mendorong tembok yang tidak bergerak, usahanya…', ['Nol', 'Sangat besar', 'Sama dengan gayanya', 'Negatif'], 'Tidak ada perpindahan.'),
  soalCek(1, 'a3', 2, 'Usaha 900 J dilakukan dalam 15 s. Dayanya…', ['60 W', '13.500 W', '885 W', '6 W'], 'P = 900 / 15 = 60 W'),
  soalCek(2, 'a4', 1, 'Benda 6 kg di ketinggian 5 m (g = 10 m/s²). Energi potensialnya…', ['300 J', '30 J', '110 J', '3.000 J'], 'Ep = 6 × 10 × 5 = 300 J'),
  soalCek(2, 'a5', 2, 'Benda 6 kg bergerak 4 m/s. Energi kinetiknya…', ['48 J', '24 J', '96 J', '12 J'], 'Ek = 0,5 × 6 × 4 × 4 = 48 J'),
  soalCek(3, 'a6', 1, 'Lengan kuasa 110 cm, lengan beban 22 cm. Keuntungan mekanisnya…', ['5', '0,2', '88', '132'], 'KM = 110 / 22 = 5'),
  soalCek(3, 'a7', 1, 'Pada gunting, yang berada di tengah adalah…', ['Titik tumpu', 'Beban', 'Kuasa', 'Lengan'], 'Gunting tuas jenis 1.'),
  soalCek(4, 'a8', 1, 'Beban 540 N diangkat takal 3 tali. Gayanya…', ['180 N', '1.620 N', '540 N', '270 N'], 'F = 540 / 3 = 180 N'),
  soalCek(4, 'a9', 2, 'Papan 4,5 m, tinggi 0,9 m, beban 650 N. Gayanya…', ['130 N', '650 N', '3.250 N', '144 N'], 'KM = 4,5 / 0,9 = 5\nF = 650 / 5 = 130 N'),
  soalCek(5, 'a10', 1, 'Roda 50 gigi memutar roda 10 gigi. Roda kecil berputar…', ['5 kali', '0,2 kali', '40 kali', '60 kali'], 'perbandingan = 50 / 10 = 5 kali'),
  soalCek(5, 'a11', 1, 'Pesawat sederhana tidak dapat memperkecil…', ['Usaha', 'Gaya', 'Jarak', 'Lama bekerja'], 'Gaya ditukar dengan jarak.')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Meja ditarik 85 N sejauh 4 m. Usahanya…', ['340 J', '89 J', '21,25 J', '81 J'], 'W = 85 × 4 = 340 J'),
  soalCek(1, 'b2', 1, 'Menahan galon tanpa bergerak, usahanya pada galon…', ['Nol', 'Sebesar beratnya', 'Sangat besar', 'Tergantung lamanya'], 'Tidak ada perpindahan.'),
  soalCek(1, 'b3', 2, 'Usaha 1.400 J dilakukan dalam 20 s. Dayanya…', ['70 W', '28.000 W', '1.380 W', '7 W'], 'P = 1.400 / 20 = 70 W'),
  soalCek(2, 'b4', 1, 'Benda 7 kg di ketinggian 3 m (g = 10 m/s²). Energi potensialnya…', ['210 J', '21 J', '100 J', '2.100 J'], 'Ep = 7 × 10 × 3 = 210 J'),
  soalCek(2, 'b5', 2, 'Benda 8 kg bergerak 5 m/s. Energi kinetiknya…', ['100 J', '40 J', '200 J', '20 J'], 'Ek = 0,5 × 8 × 5 × 5 = 100 J'),
  soalCek(3, 'b6', 1, 'Lengan kuasa 126 cm, lengan beban 18 cm. Keuntungan mekanisnya…', ['7', '0,14', '108', '144'], 'KM = 126 / 18 = 7'),
  soalCek(3, 'b7', 1, 'Pada gerobak sorong, yang berada di tengah adalah…', ['Beban', 'Titik tumpu', 'Kuasa', 'Roda'], 'Gerobak sorong tuas jenis 2.'),
  soalCek(4, 'b8', 1, 'Beban 880 N diangkat takal 4 tali. Gayanya…', ['220 N', '3.520 N', '880 N', '440 N'], 'F = 880 / 4 = 220 N'),
  soalCek(4, 'b9', 2, 'Papan 3,6 m, tinggi 0,6 m, beban 780 N. Gayanya…', ['130 N', '780 N', '4.680 N', '217 N'], 'KM = 3,6 / 0,6 = 6\nF = 780 / 6 = 130 N'),
  soalCek(5, 'b10', 1, 'Roda 54 gigi memutar roda 18 gigi. Roda kecil berputar…', ['3 kali', '0,33 kali', '36 kali', '72 kali'], 'perbandingan = 54 / 18 = 3 kali'),
  soalCek(5, 'b11', 1, 'Gaya yang lebih kecil pada pesawat sederhana selalu dibayar dengan…', ['Jarak yang lebih jauh', 'Usaha yang lebih kecil', 'Beban yang lebih berat', 'Energi yang hilang'], 'Hasil kali gaya dan jaraknya tetap.')
];

// ═══ Kartu ingat (ditambahkan di belakang kartu topik usaha) ═══
const kartu = [
  ['Syarat usaha', 'Ada gaya, ada perpindahan, dan arahnya tidak tegak lurus.'],
  ['Mencari gaya dari usaha', 'F = W / s'],
  ['Watt', 'Joule tiap sekon. Mesin 100 W melakukan usaha 100 J tiap sekon.'],
  ['Joule', '1 J = 1 N × 1 m'],
  ['Kelajuan 2 kali lipat', 'Energi kinetiknya 4 kali lipat, karena v dikuadratkan.'],
  ['Energi mekanik', 'Em = Ep + Ek. Tetap kalau tidak ada gesekan.'],
  ['Kelapa di tengah jalan', 'Di separuh ketinggian, Ep dan Ek sama besar.'],
  ['PLTA', 'Potensial air, kinetik air, gerak turbin, listrik.'],
  ['Lengan kuasa', 'Jarak titik tumpu ke tangan.'],
  ['Lengan beban', 'Jarak titik tumpu ke beban.'],
  ['Tuas jenis 1', 'Tumpu di tengah. Gunting, tang, jungkat-jungkit.'],
  ['Tuas jenis 2', 'Beban di tengah. Gerobak sorong, pembuka botol. KM selalu lebih dari 1.'],
  ['Tuas jenis 3', 'Kuasa di tengah. Pinset, sekop. KM selalu kurang dari 1.'],
  ['Tali penopang', 'Tali yang menahan beban. Tali yang ditarik tangan ke bawah tidak dihitung.'],
  ['Katrol majemuk', 'F = w / n, n banyak tali penopang.'],
  ['Tali yang ditarik', 'n × h. Empat tali, naik 0,5 m, ditarik 2 m.'],
  ['Bidang miring yang menyamar', 'Tangga, baji, sekrup, dan jalan berkelok.'],
  ['Sekrup', 'Bidang miring yang dililitkan.'],
  ['Roda gigi', 'Putaran = gigi penggerak / gigi yang digerakkan.'],
  ['Efisiensi', 'usaha berguna / usaha keluar × 100%. Selalu kurang dari 100% karena gesekan.']
];

// ═══ Tanya Bot: pilihan pertama selalu yang benar, urutannya diacak saat ditampilkan ═══
const tanya = [
  { tanya: 'Aku capek menahan ember, kok usahanya nol?', alur: [
    { bot: 'Paku di dinding menahan tas seharian. Pakunya mengeluarkan energi?', opsi: ['Tidak', 'Ya'], ya: 'Tasnya tidak berpindah.', tidak: 'Pakunya tidak perlu makan, kan?' },
    { bot: 'Lalu kenapa kamu lelah? Karena ototmu…', opsi: ['Terus mengerut dan mengendur', 'Memberi energi ke ember'], ya: 'Energinya menjadi panas di badanmu.', tidak: 'Embernya tidak bertambah energinya.' }
  ], tutup: 'Usaha pada embernya nol karena tidak berpindah. Ototmu tetap memakai energi, tetapi berubah menjadi panas.' },
  { tanya: 'W itu usaha atau watt?', alur: [
    { bot: 'Di rumus "W = F × s", W berarti…', opsi: ['Usaha', 'Watt'], ya: 'Ia menjadi nama besaran.', tidak: 'Gaya kali perpindahan menghasilkan apa?' },
    { bot: 'Di "lampu 15 W", W berarti…', opsi: ['Watt', 'Usaha'], ya: 'Ia mengikuti angka, jadi satuan.', tidak: 'Letaknya di belakang angka.' }
  ], tutup: 'Kalau berdiri di rumus, W adalah usaha. Kalau mengikuti angka, W adalah watt, satuan daya.' },
  { tanya: 'Kenapa v dikuadratkan, bukan m?', alur: [
    { bot: 'Bola dijatuhkan dari 5 m sampai di tanah dengan 10 m/s. Supaya 20 m/s, harus dari ketinggian…', opsi: ['20 m', '10 m'], ya: 'Empat kali lebih tinggi.', tidak: 'Coba pakai v² = 2 × g × h.' },
    { bot: 'Ketinggian 4 kali berarti energinya…', opsi: ['4 kali', '2 kali'], ya: 'Padahal kelajuannya hanya 2 kali.', tidak: 'Ep sebanding dengan h.' }
  ], tutup: 'Untuk melipatduakan kelajuan perlu energi empat kali. Untuk melipatduakan massa cukup dua kali. Jadi yang dikuadratkan kelajuannya.' },
  { tanya: 'Energi kekal, kok kita disuruh hemat energi?', alur: [
    { bot: 'Bensin yang sudah terbakar energinya menjadi…', opsi: ['Panas dan gerak', 'Bensin lagi'], ya: 'Panasnya menyebar ke udara.', tidak: 'Tangkinya tetap kosong, kan?' },
    { bot: 'Panas yang sudah menyebar itu…', opsi: ['Sulit dipakai lagi', 'Mudah dikumpulkan'], ya: 'Jumlahnya tetap, gunanya berkurang.', tidak: 'Coba kumpulkan panas knalpot kemarin.' }
  ], tutup: 'Jumlah energinya tetap, tetapi berubah ke bentuk yang sulit dipakai. Yang kita hemat adalah energi yang masih berguna.' },
  { tanya: 'Lengan kuasa dan lengan beban sering tertukar.', alur: [
    { bot: 'Tangan memberi…', opsi: ['Kuasa', 'Beban'], ya: 'Jadi lengan kuasa berujung di tangan.', tidak: 'Beban adalah yang diangkat.' },
    { bot: 'Keduanya diukur mulai dari…', opsi: ['Titik tumpu', 'Ujung tongkat'], ya: 'Selalu dari sana.', tidak: 'Dari tempat tongkatnya bersandar.' }
  ], tutup: 'Mulai dari titik tumpu. Ke tangan namanya lengan kuasa, ke beban namanya lengan beban.' },
  { tanya: 'Kenapa gunting rumput lengannya panjang, gunting rambut pendek?', alur: [
    { bot: 'Memotong ranting perlu gaya…', opsi: ['Besar', 'Kecil'], ya: 'Jadi KM-nya harus besar.', tidak: 'Ranting lebih keras daripada rambut.' },
    { bot: 'KM besar didapat kalau lengan kuasanya…', opsi: ['Panjang', 'Pendek'], ya: 'Itulah gagang yang panjang.', tidak: 'KM = lk / lb.' }
  ], tutup: 'Gagang panjang memperbesar gaya untuk ranting. Rambut mudah dipotong, jadi yang diutamakan gerakan yang panjang dan cepat.' },
  { tanya: 'Cara menghitung tali penopang katrol?', alur: [
    { bot: 'Yang dihitung adalah tali yang menahan…', opsi: ['Balok katrol tempat beban', 'Tangan kita'], ya: 'Bayangkan memotong semua tali tepat di atas beban.', tidak: 'Lihat bagian yang ikut naik bersama beban.' },
    { bot: 'Tali yang ditarik tangan ke bawah dari katrol atas…', opsi: ['Tidak dihitung', 'Dihitung'], ya: 'Ia tidak menopang beban.', tidak: 'Tali itu tidak menempel di beban.' }
  ], tutup: 'Bayangkan garis mendatar tepat di atas beban. Hitung tali yang terpotong garis itu dan menuju ke beban.' },
  { tanya: 'Jalan gunung kenapa berkelok, tidak lurus saja?', alur: [
    { bot: 'Tinggi gunungnya sama. Jalan berkelok membuat s…', opsi: ['Lebih panjang', 'Lebih pendek'], ya: 'KM = s / h ikut membesar.', tidak: 'Berkelok berarti lebih jauh.' },
    { bot: 'Jadi mesin mobil perlu gaya…', opsi: ['Lebih kecil', 'Lebih besar'], ya: 'Walaupun jalannya lebih jauh.', tidak: 'KM besar, gayanya kecil.' }
  ], tutup: 'Jalan berkelok adalah bidang miring yang dipanjangkan. Gayanya kecil dan remnya lebih aman saat turun.' },
  { tanya: 'Kalau usahanya tetap, buat apa pesawat sederhana?', alur: [
    { bot: 'Kamu bisa mengangkat 900 N sekali angkat?', opsi: ['Tidak', 'Bisa'], ya: 'Hampir tidak ada yang sanggup.', tidak: 'Itu 90 kg.' },
    { bot: 'Kalau 150 N berkali-kali lebih jauh?', opsi: ['Sanggup', 'Tidak'], ya: 'Totalnya sama, tetapi badanmu mampu.', tidak: 'Itu hanya 15 kg.' }
  ], tutup: 'Alatnya tidak menghemat usaha. Ia membuat pekerjaan yang mustahil menjadi mungkin, sedikit demi sedikit.' },
  { tanya: 'Gigi kecil memutar gigi besar kok jadi lebih kuat?', alur: [
    { bot: 'Roda besar itu seperti tuas yang lengannya…', opsi: ['Panjang', 'Pendek'], ya: 'Dari poros sampai ke giginya.', tidak: 'Jari-jarinya lebih besar.' },
    { bot: 'Sebagai gantinya, putarannya…', opsi: ['Lebih lambat', 'Lebih cepat'], ya: 'Gaya ditukar dengan kecepatan.', tidak: 'Tidak ada yang gratis.' }
  ], tutup: 'Roda gigi besar bekerja seperti tuas berlengan panjang. Gaya putarnya bertambah, putarannya melambat.' }
];

export default {
  id: 'ipa8-3', pertemuan: [P1, P2, P3, P4, P5], cekAwal, cekAkhir, kartu, tanya,
  alat: { DorongUsaha, KelapaJatuh, Pilah, TuasBatu, KatrolTali, PapanMiring, GigiSepeda }
};
