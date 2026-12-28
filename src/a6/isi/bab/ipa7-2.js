// IPA VII, Bab 2: Zat dan Perubahannya. Isi permanen untuk siswa: materi delapan pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Angkanya sengaja berbeda dari paket T1 sampai T4 dan dari asesmen sumatif. Alat uji/isi-bab.mjs memeriksa hitungan dan kemiripannya.
import { Pilah } from '../../alat/ukur';
import { ApungTenggelam, CelupBenda, EnamPerubahan, EsMeleleh, GrafikPanas, ModelPartikel, TimbangReaksi } from '../../alat/zat';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, gambar, gambarGrafik, grafik, ingat, isi, lab, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const bulat = (x, d = 1) => Math.round(x * 10 ** d) / 10 ** d;

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 12, tujuan: ['Membedakan sifat zat padat, cair, dan gas', 'Menjelaskan sifatnya dengan model partikel'],
  langkah: [
    langkah('Balon tidak kosong',
      bicara(['box', 'Balon ini kosong, isinya tidak ada!', 'senang'], ['bot', 'Coba kempiskan di depan wajahmu. Terasa apa?']),
      cek('Yang terasa meniup wajah Box adalah…', ['Udara, dan udara termasuk zat', 'Karet balon', 'Tidak ada apa-apa'], 'Udara punya massa dan menempati ruang. Jadi udara juga zat.', 'Kalau kosong, apa yang membuat balonnya menggembung?')),
    langkah('Apa itu zat?',
      teks('**Zat** adalah segala sesuatu yang **punya massa** dan **menempati ruang**. Ada tiga wujud utama: **padat, cair, gas**.'),
      cek('Yang **bukan** zat adalah…', ['Cahaya senter', 'Asap', 'Minyak rambut'], 'Cahaya tidak punya massa dan tidak menempati ruang.', 'Mana yang tidak bisa ditimbang?')),
    langkah('Bentuk dan volume',
      tabel([['Wujud', 'Bentuk', 'Volume', 'Contoh'], ['Padat', 'tetap', 'tetap', 'batu, sendok'], ['Cair', 'ikut wadah', 'tetap', 'air, minyak'], ['Gas', 'ikut wadah', 'ikut wadah', 'udara, uap air']]),
      cek('Sirup 200 mL dituang dari botol ke mangkuk. Yang berubah…', ['Bentuknya saja', 'Volumenya saja', 'Bentuk dan volumenya'], 'Volumenya tetap 200 mL. Bentuknya mengikuti mangkuk.', 'Apakah sirupnya bertambah atau berkurang?')),
    langkah('Lihat partikelnya',
      teks('Zat tersusun atas **partikel** yang sangat kecil dan **selalu bergerak**. Kita membayangkannya dengan **model partikel**.'),
      alat('ModelPartikel', 'Ganti wujudnya, lalu coba tekan penutup tabungnya.', { misi: { teks: 'Cari wujud yang bisa dimampatkan, lalu tekan sampai bawah.', hasil: 'Hanya gas. Partikelnya berjauhan, jadi masih ada ruang kosong untuk dirapatkan.' } })),
    langkah('Dari partikel ke sifat',
      tabel([['Wujud', 'Jarak partikel', 'Geraknya'], ['Padat', 'sangat rapat, teratur', 'bergetar di tempat'], ['Cair', 'rapat, acak', 'bergeser'], ['Gas', 'sangat renggang', 'bebas ke mana saja']]),
      cek('Mengapa pasir bisa dituang padahal zat padat?', ['Yang bergeser butirannya. Tiap butir tetap berbentuk sama', 'Pasir sebenarnya cair', 'Partikel pasir berjauhan'], 'Lihat satu butir dengan kaca pembesar: bentuknya tidak berubah.', 'Perhatikan satu butir saja, bukan segenggam.'),
      cek('Botol plastik kosong yang ditutup rapat masih bisa diremas karena…', ['Isinya udara, dan jarak partikel udara masih bisa dirapatkan', 'Botolnya benar-benar kosong', 'Udaranya hilang'], 'Kalau diisi air penuh, botolnya sulit diremas.', 'Apa isi botol yang kelihatan kosong?')),
    langkah('Bau yang menyebar',
      teks('Aroma nasi goreng sampai ke kamar karena partikelnya **bergerak bebas** dan menyebar di antara partikel udara. Peristiwa ini disebut **difusi**.'),
      cek('Teh celup lebih cepat menyebar di air panas karena…', ['Partikelnya bergerak lebih cepat', 'Partikelnya membesar', 'Airnya lebih ringan'], 'Makin tinggi suhunya, makin cepat gerak partikelnya.', 'Apa yang terjadi pada gerak partikel saat dipanaskan?')),
    langkah('Ringkasan',
      catat('**Zat** punya massa dan menempati ruang.', 'Padat: bentuk dan volume tetap. Cair: volume tetap. Gas: keduanya ikut wadah.', 'Partikel padat **rapat teratur**, cair **rapat acak**, gas **berjauhan**.', 'Hanya gas yang mudah dimampatkan.', 'Makin panas, makin cepat gerak partikelnya.'))
  ],
  latihan: [
    pasang('p1a', 1, 'Pasangkan benda dengan wujudnya.', [['Madu', 'cair'], ['Gula pasir', 'padat'], ['Isi ban sepeda', 'gas'], ['Kaca jendela', 'padat']], 'Madu mengalir sangat lambat, tetapi tetap cair.'),
    pg('p1b', 1, 'Zat yang bentuknya berubah mengikuti wadah tetapi volumenya tetap adalah…', ['Zat cair', 'Zat padat', 'Gas', 'Semua zat'], 'Zat cair: bentuk ikut wadah, volume tetap.'),
    bs('p1c', 1, 'Partikel di dalam sebuah batu sama sekali tidak bergerak.', false, 'Partikel zat padat tetap bergetar di tempatnya.'),
    pg('p1d', 1, 'Gambar partikel yang berjauhan dan tersebar di seluruh kotak menunjukkan…', ['Gas', 'Zat padat', 'Zat cair', 'Es'], 'Jarak antarpartikel gas paling besar.'),
    urut('p1e', 1, 'Urutkan dari jarak partikel yang paling rapat.', ['Besi', 'Minyak goreng', 'Udara'], 'Padat, cair, lalu gas.'),
    semua('p1f', 1, 'Pilih semua yang termasuk zat.', ['Asap kendaraan', 'Air liur', 'Debu'], ['Bunyi bel', 'Bayangan'], 'Zat punya massa dan menempati ruang. Bunyi dan bayangan tidak.'),
    pg('p1g', 2, 'Pompa sepeda ditutup ujungnya lalu ditekan. Pegangannya masih bisa turun karena…', ['Jarak partikel udara bisa dirapatkan', 'Partikel udaranya mengecil', 'Sebagian udara menjadi air', 'Partikel udaranya hilang'], 'Ukuran dan jumlah partikelnya tetap. Jaraknya yang berkurang.'),
    pg('p1h', 2, 'Udara 2 L di balon dipindahkan ke tabung 5 L yang kosong. Volume udara sekarang…', ['5 L', '2 L', '7 L', '3 L'], 'Gas selalu mengisi seluruh wadahnya. Jadi volumenya menjadi 5 L.'),
    bs('p1i', 2, 'Setetes tinta menyebar sendiri di dalam air yang tenang karena partikelnya terus bergerak.', true, 'Ini difusi. Tidak perlu diaduk, hanya lebih lama.'),
    pg('p1j', 2, 'Kayu lapis tidak bisa ditekan menjadi setengah tebalnya dengan tangan karena…', ['Partikelnya sudah sangat rapat', 'Partikelnya sangat besar', 'Kayu tidak punya partikel', 'Partikelnya bergerak bebas'], 'Hampir tidak ada ruang kosong untuk dirapatkan.'),
    pg('p1k', 3, 'Dua kamar sama besar, satu 18 °C dan satu 32 °C. Pengharum disemprotkan bersamaan. Di sudut kamar, baunya lebih dulu tercium di…', ['Kamar 32 °C, karena partikelnya bergerak lebih cepat', 'Kamar 18 °C, karena udaranya lebih segar', 'Keduanya tepat bersamaan', 'Tidak ada yang tercium'], 'Makin tinggi suhu, makin cepat partikel menyebar.'),
    baru('p1l', 1, r => { const [b, w, k] = pilih(r, [['Kecap', 'cair', 'Volumenya tetap, bentuknya ikut botol.'], ['Gas elpiji yang keluar dari kompor', 'gas', 'Menyebar ke seluruh ruangan.'], ['Tepung terigu', 'padat', 'Tiap butirnya berbentuk tetap.'], ['Raksa di termometer', 'cair', 'Logam ini cair pada suhu ruang.'], ['Karet penghapus', 'padat', 'Bentuk dan volumenya tetap.'], ['Oksigen di tabung penyelam', 'gas', 'Mengisi seluruh tabung dan bisa dimampatkan.'], ['Bensin', 'cair', 'Bentuknya ikut tangki.'], ['Garam dapur', 'padat', 'Tiap butirnya kristal kecil.']]); return pg('p1l', 1, `${b} termasuk zat…`, [w, ...['padat', 'cair', 'gas'].filter(x => x !== w)], k); }),
    baru('p1m', 1, r => { const [t, w] = pilih(r, [['Rapat, teratur, hanya bergetar', 'Padat'], ['Rapat, acak, bisa bergeser', 'Cair'], ['Berjauhan, bebas bergerak', 'Gas'], ['Mengisi seluruh wadah yang tertutup', 'Gas'], ['Bentuknya sama di wadah apa pun', 'Padat'], ['Permukaannya selalu rata di dalam gelas', 'Cair']]); return pg('p1m', 1, `"${t}." Ini ciri wujud…`, [w, ...['Padat', 'Cair', 'Gas'].filter(x => x !== w)], `Ini ciri zat ${w === 'Gas' ? 'berwujud gas' : w.toLowerCase()}.`); }),
    baru('p1n', 2, r => { const v = r(2, 9) * 50, a = pilih(r, ['botol', 'teko', 'panci']), b = pilih(r, ['mangkuk', 'gelas besar', 'baskom']); return pg('p1n', 2, `Air ${v} mL dituang dari ${a} ke ${b} berukuran ${angka(v * 3)} mL. Volume air di ${b}…`, [`${v} mL`, `${angka(v * 3)} mL`, `${angka(v * 2)} mL`, `${angka(v * 4)} mL`], `Volume zat cair tetap, yaitu ${v} mL. Hanya bentuknya yang mengikuti ${b}.`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 13, tujuan: ['Menunjukkan bahwa massa tetap saat wujud berubah', 'Menghitung perubahan volume saat es meleleh'],
  langkah: [
    langkah('Es yang hilang',
      bicara(['box', 'Es di gelasku habis! Airnya pasti jadi lebih ringan.', 'sedih'], ['bot', 'Kita timbang. Tebak dulu: naik, turun, atau tetap?']),
      cek('Segelas air berisi es ditimbang, lalu ditimbang lagi sesudah esnya meleleh. Massanya…', ['Tetap', 'Berkurang', 'Bertambah'], 'Tidak ada partikel yang keluar atau masuk.', 'Apakah ada yang keluar dari gelas?')),
    langkah('Lelehkan esnya',
      alat('EsMeleleh', 'Geser sampai semua esnya menjadi air. Perhatikan massa dan volumenya.', { misi: { teks: 'Lelehkan seluruh esnya.', hasil: 'Massa tetap 300 g. Volume menyusut dari 308,7 mL menjadi 300 mL.' } }),
      ingat('Saat wujud berubah, **jumlah partikel tetap**, jadi **massanya tetap**. Yang berubah **jarak** antarpartikelnya, jadi volumenya berubah.')),
    langkah('Menghitung selisihnya',
      rumus('selisih volume = volume awal − volume akhir'),
      contoh('Es di teko', 'Volume teko berisi es dan air 642,5 mL. Sesudah es meleleh menjadi 625 mL. Berapa selisihnya?', [['selisih volume = volume awal − volume akhir', 'selisih volume = 642,5 mL − 625 mL = 17,5 mL', 'Volumenya berkurang, massanya tetap.']], 'Berkurang 17,5 mL'),
      cekAngka('Volume awal 418 mL, sesudah es meleleh 406 mL. Berapa selisihnya?', 12, 'mL', '418 dikurangi 406.', 'Volume awal dikurangi volume akhir.', 'selisih volume = 418 mL − 406 mL = 12 mL')),
    langkah('Air memang istimewa',
      teks('Hampir semua zat **lebih rapat** saat padat. Air justru kebalikannya: partikel es tersusun dengan **rongga**, jadi es lebih renggang daripada air. Karena itu es **mengapung**.'),
      cek('Botol kaca penuh air dimasukkan ke freezer lalu pecah. Penyebabnya…', ['Air memuai saat menjadi es', 'Air menyusut saat menjadi es', 'Kacanya mencair'], 'Volume es lebih besar daripada volume airnya.', 'Ingat, volume es lebih besar atau lebih kecil?'),
      awas('Jangan memasukkan botol kaca yang penuh ke freezer.')),
    langkah('Dari air menjadi uap',
      teks('Saat air menjadi uap, partikelnya **berjauhan sekali**. Volume uap sekitar **1.700 kali** volume airnya.'),
      contoh('Setetes air', 'Setetes air 0,05 mL menjadi uap. Kira-kira berapa volume uapnya?', [['volume uap ≈ 1.700 × volume air', 'volume uap ≈ 1.700 × 0,05 mL = 85 mL']], 'Kira-kira 85 mL'),
      cek('Tutup panci terangkat-angkat saat air mendidih karena…', ['Uapnya menempati ruang yang jauh lebih besar', 'Airnya bertambah banyak', 'Tutupnya menjadi ringan'], 'Partikelnya sama banyak, tetapi berjauhan.', 'Bandingkan volume air dan volume uapnya.')),
    langkah('Menggambar model partikel',
      cekLain({ type: 'pg', pertanyaan: 'Kamu menggambar 12 partikel es. Gambar air hasil lelehannya harus berisi…', opsi: ['12 partikel', '6 partikel', '24 partikel'], jawaban: 0, ya: 'Jumlahnya tetap. Yang digambar berbeda adalah susunannya.', tidak: 'Massanya tetap, jadi jumlah partikelnya juga tetap.' }),
      banding(['Yang tetap', 'petrol', 'Jumlah partikel', 'Ukuran tiap partikel', 'Massa'], ['Yang berubah', 'amber', 'Jarak antarpartikel', 'Susunannya', 'Geraknya'])),
    langkah('Ringkasan',
      catat('Saat wujud berubah, **massa dan jumlah partikel tetap**.', 'Yang berubah **jarak** antarpartikel, jadi **volume** berubah.', '**selisih volume = volume awal − volume akhir**', 'Es lebih renggang daripada air, jadi mengapung.', 'Volume uap jauh lebih besar daripada airnya.'))
  ],
  latihan: [
    isi('p2a', 1, 'Gelas berisi es dan air bermassa 372 g. Berapa massanya sesudah semua es meleleh?', 372, 'g', ['mL', 'kg'], 'Tidak ada partikel yang keluar, jadi massanya tetap 372 g.'),
    isi('p2b', 1, 'Volume awal 536 mL, volume akhir 521,5 mL. Berapa selisihnya?', 14.5, 'mL', ['g', 'L'], 'selisih volume = 536 mL − 521,5 mL = 14,5 mL'),
    pg('p2c', 1, 'Lilin 40 g dipanaskan sampai meleleh semuanya. Massa lilin cair…', ['40 g', 'Kurang dari 40 g', 'Lebih dari 40 g', '0 g'], 'Meleleh hanya mengubah susunan partikel. Jumlahnya tetap.'),
    bs('p2d', 1, 'Partikel air membesar saat air menjadi uap.', false, 'Ukuran partikelnya tetap. Jaraknya yang membesar.'),
    pg('p2e', 2, 'Es mengapung di atas air karena…', ['Partikel es tersusun lebih renggang', 'Es lebih dingin', 'Es lebih keras', 'Partikel es lebih kecil'], 'Dengan massa yang sama, volume es lebih besar.'),
    semua('p2f', 1, 'Pilih semua yang tetap sama saat air membeku.', ['Jumlah partikel', 'Massa', 'Ukuran tiap partikel'], ['Volume', 'Susunan partikel'], 'Susunannya menjadi teratur dan berongga, jadi volumenya bertambah.'),
    isi('p2g', 2, 'Air 0,2 mL menguap seluruhnya. Volume uap sekitar 1.700 kali volume air. Berapa mL uapnya?', 340, 'mL', ['L', 'g'], 'volume uap = 1.700 × volume air\nvolume uap = 1.700 × 0,2 mL = 340 mL'),
    pg('p2h', 2, 'Sebaskom air dibiarkan terbuka seminggu. Massanya berkurang karena…', ['Sebagian partikelnya pergi ke udara', 'Partikelnya mengecil', 'Partikelnya menjadi ringan', 'Airnya menjadi padat'], 'Kali ini ada partikel yang keluar, karena wadahnya terbuka.'),
    pg('p2i', 2, 'Air 90 mL dibekukan. Volume esnya kira-kira 98 mL. Pertambahan volumenya…', ['8 mL', '188 mL', '9 mL', '0 mL'], 'pertambahan volume = 98 mL − 90 mL = 8 mL'),
    pasang('p2j', 1, 'Pasangkan peristiwa dengan keadaan partikelnya.', [['Air mendidih', 'partikel menjadi berjauhan'], ['Air membeku', 'partikel menjadi teratur'], ['Es mencair', 'partikel mulai bisa bergeser']], 'Jumlah partikelnya selalu tetap.'),
    isi('p2k', 3, 'Kotak es berisi 12 cetakan, masing-masing diisi 25 mL air. Volume bertambah 9% saat membeku. Berapa mL volume seluruh esnya?', 327, 'mL', ['g', 'L'], 'volume air = 12 × 25 = 300 mL\npertambahan = 9% × 300 = 27 mL\nvolume es = 300 + 27 = 327 mL'),
    baru('p2l', 1, r => { const a = r(42, 138) * 5, d = r(21, 189) / 10, b = bulat(a - d); return isi('p2l', 1, `Volume es dan air ${a} mL. Sesudah meleleh ${angka(b, 1)} mL. Berapa selisihnya?`, bulat(d), 'mL', ['g', 'L'], `selisih volume = ${a} mL − ${angka(b, 1)} mL = ${angka(d, 1)} mL`); }),
    baru('p2m', 1, r => { const e = r(2, 9) * 10, a = r(11, 35) * 10; return isi('p2m', 1, `Es ${e} g dimasukkan ke ${a} g air di dalam wadah tertutup. Berapa massa isi wadah sesudah esnya meleleh?`, e + a, 'g', ['mL', 'kg'], `massa seluruhnya = ${e} g + ${a} g = ${e + a} g\nMassa tetap walaupun wujudnya berubah.`); }),
    baru('p2n', 2, r => { const v = pilih(r, [.1, .3, .4, .5, .6, .8, 2, 3]), h = Math.round(v * 1700); return isi('p2n', 2, `Air ${angka(v)} mL menguap seluruhnya. Volume uap sekitar 1.700 kali volume air. Berapa mL uapnya?`, h, 'mL', ['L', 'g'], `volume uap = 1.700 × volume air\nvolume uap = 1.700 × ${angka(v)} mL = ${angka(h)} mL`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 12, tujuan: ['Menyebutkan enam perubahan wujud', 'Menentukan mana yang menyerap dan melepas kalor'],
  langkah: [
    langkah('Cermin yang berembun',
      bicara(['box', 'Cermin kamar mandi berkeringat habis aku mandi air panas!', 'biasa'], ['bot', 'Itu bukan keringat cermin. Itu uap airmu yang berubah wujud.']),
      cek('Titik air di cermin berasal dari…', ['Uap air di udara yang menjadi cair', 'Air dari dalam cermin', 'Kaca yang meleleh'], 'Uap air bertemu permukaan yang lebih dingin.', 'Apa yang memenuhi kamar mandi saat mandi air panas?')),
    langkah('Enam perubahan',
      alat('EnamPerubahan', 'Pilih satu per satu. Panah merah menyerap kalor, panah biru melepas kalor.', { misi: { teks: 'Buka keenam perubahan wujud.', hasil: 'Tiga menyerap kalor, tiga melepas kalor.' } })),
    langkah('Menyerap atau melepas',
      banding(['Menyerap kalor', 'karang', '**Mencair**: padat ke cair', '**Menguap**: cair ke gas', '**Menyublim**: padat ke gas'], ['Melepas kalor', 'petrol', '**Membeku**: cair ke padat', '**Mengembun**: gas ke cair', '**Mengkristal**: gas ke padat']),
      ingat('Kalau partikelnya **makin bebas**, zat **menyerap** kalor. Kalau **makin terikat**, zat **melepas** kalor.')),
    langkah('Beri namanya',
      alat('Pilah', 'Baca kejadiannya, lalu pilih golongannya.', {
        kotak: ['Menyerap kalor', 'Melepas kalor'],
        isi: [['Mentega meleleh di wajan', 0, 'Mencair, padat ke cair. Menyerap kalor dari wajan.'], ['Embun muncul di daun saat subuh', 1, 'Mengembun, gas ke cair. Melepas kalor.'], ['Es krim mengeras lagi di freezer', 1, 'Membeku, cair ke padat. Kalornya diambil freezer.'], ['Pengharum lemari yang padat makin habis', 0, 'Menyublim, padat langsung ke gas.'], ['Lantai basah mengering sendiri', 0, 'Menguap, cair ke gas.'], ['Salju halus terbentuk dari uap air di awan', 1, 'Mengkristal, gas langsung ke padat.']],
        misi: { teks: 'Golongkan keenam kejadian.', hasil: 'Tiga menyerap, tiga melepas.' } })),
    langkah('Kenapa keringat mendinginkan?',
      teks('Keringat **menguap** dengan mengambil kalor dari kulit. Karena itu kulit terasa sejuk, terutama kalau ada angin.'),
      cek('Tangan terasa dingin sesudah memakai cairan pembersih beralkohol karena…', ['Alkohol menguap dan mengambil kalor dari tangan', 'Alkohol disimpan di kulkas', 'Alkohol membekukan kulit'], 'Alkohol cepat menguap, jadi cepat mengambil kalor.', 'Ke mana perginya cairan itu beberapa sekon kemudian?')),
    langkah('Menguap dan mendidih',
      banding(['Menguap', 'petrol', 'Pada **suhu berapa pun**', 'Hanya di **permukaan**', 'Pelan. Contoh: jemuran'], ['Mendidih', 'karang', 'Pada **titik didih**', 'Di **seluruh bagian**, ada gelembung', 'Cepat. Contoh: air di ceret']),
      teks('Penguapan makin cepat kalau **suhunya tinggi**, **permukaannya luas**, dan **ada angin**.'),
      cek('Cara tercepat mengeringkan baju tanpa mesin…', ['Dibentangkan di tempat panas dan berangin', 'Dilipat di tempat panas', 'Digantung di kamar tertutup'], 'Ketiga faktornya terpenuhi.', 'Ingat tiga faktornya: suhu, luas permukaan, angin.')),
    langkah('Ringkasan',
      catat('Mencair, menguap, menyublim: **menyerap** kalor.', 'Membeku, mengembun, mengkristal: **melepas** kalor.', 'Menguap terjadi di permukaan pada suhu berapa pun. **Mendidih** terjadi di seluruh bagian pada titik didih.', 'Penguapan lebih cepat kalau panas, luas, dan berangin.'))
  ],
  latihan: [
    pasang('p3a', 1, 'Pasangkan kejadian dengan namanya.', [['Agar-agar cair mengeras', 'membeku'], ['Kaca mobil berembun', 'mengembun'], ['Genangan hujan mengering', 'menguap'], ['Cokelat lumer di saku', 'mencair']], 'Lihat wujud awal dan wujud akhirnya.'),
    pg('p3b', 1, 'Perubahan langsung dari padat ke gas disebut…', ['Menyublim', 'Mengkristal', 'Menguap', 'Mencair'], 'Contohnya kapur barus di lemari.'),
    bs('p3c', 1, 'Air hanya bisa menguap pada suhu 100 °C.', false, 'Menguap terjadi pada suhu berapa pun. Yang di 100 °C adalah mendidih.'),
    semua('p3d', 1, 'Pilih semua yang melepas kalor.', ['Mengembun', 'Membeku', 'Mengkristal'], ['Mencair', 'Menguap'], 'Partikelnya menjadi lebih terikat, jadi kalornya dilepas.'),
    pg('p3e', 1, 'Kebalikan dari mengembun adalah…', ['Menguap', 'Membeku', 'Mencair', 'Mengkristal'], 'Mengembun gas ke cair, menguap cair ke gas.'),
    urut('p3f', 2, 'Susun perjalanan air di dalam ceret yang tutupnya kaca dingin.', ['Air dipanaskan', 'Air menguap', 'Uap menyentuh tutup kaca', 'Uap mengembun menjadi titik air', 'Titik air jatuh kembali'], 'Dipanaskan, menguap, bertemu permukaan dingin, mengembun, lalu jatuh.'),
    pg('p3g', 2, 'Air 100 mL di piring lebih cepat habis daripada 100 mL di gelas karena…', ['Permukaannya lebih luas', 'Piring lebih panas', 'Gelas menyerap air', 'Volumenya lebih kecil'], 'Penguapan terjadi di permukaan.'),
    pg('p3h', 2, 'Petani garam memilih hari yang terik dan berangin karena…', ['Air laut lebih cepat menguap', 'Garamnya lebih asin', 'Garam menyublim', 'Air laut membeku'], 'Suhu tinggi dan angin mempercepat penguapan.'),
    bs('p3i', 2, 'Saat uap mengembun di kulit, kulit terasa lebih panas.', true, 'Mengembun melepas kalor. Karena itu uap air panas berbahaya bagi kulit.'),
    pg('p3j', 2, 'Kabut di pagi hari hilang saat Matahari naik karena titik airnya…', ['Menguap', 'Membeku', 'Mengkristal', 'Mencair'], 'Titik air yang cair menjadi gas.'),
    pg('p3k', 3, 'Es kering, CO₂ padat, dipakai mengirim ikan karena…', ['Menyublim tanpa meninggalkan cairan sambil menyerap kalor', 'Mencair menjadi air bersih', 'Melepas kalor sehingga ikannya hangat', 'Membeku terus tanpa habis'], 'Menyublim menyerap kalor, jadi ikannya tetap dingin dan tidak basah.'),
    baru('p3l', 1, r => { const N = ['Mencair', 'Membeku', 'Menguap', 'Mengembun', 'Menyublim', 'Mengkristal'], W = [['padat', 'cair'], ['cair', 'padat'], ['cair', 'gas'], ['gas', 'cair'], ['padat', 'gas'], ['gas', 'padat']], i = r(0, 5); return pg('p3l', 1, `Perubahan dari ${W[i][0]} ke ${W[i][1]} disebut…`, [N[i], ...[1, 2, 3].map(k => N[(i + k) % 6])], `${N[i]}: dari ${W[i][0]} ke ${W[i][1]}.`); }),
    baru('p3m', 1, r => { const [t, n] = pilih(r, [['Air di talang menjadi es saat musim dingin', 'Membeku'], ['Kacamata berembun saat masuk ruangan hangat', 'Mengembun'], ['Lilin meleleh di dekat api', 'Mencair'], ['Rambut basah mengering', 'Menguap'], ['Kapur barus habis tanpa menjadi cair', 'Menyublim'], ['Lapisan putih es muncul di dinding freezer', 'Mengkristal'], ['Titik air di luar kaleng minuman dingin', 'Mengembun'], ['Timah meleleh saat disolder', 'Mencair']]), S = ['Mencair', 'Menguap', 'Menyublim'].includes(n); return pg('p3m', 1, `${t}. Namanya…`, [n, ...['Mencair', 'Membeku', 'Menguap', 'Mengembun', 'Menyublim'].filter(x => x !== n).slice(0, 3)], `${n}, dan ${S ? 'menyerap' : 'melepas'} kalor.`); }),
    baru('p3n', 2, r => { const [a, b, k] = pilih(r, [['Kain dibentangkan', 'kain dilipat', 'permukaannya lebih luas'], ['Kopi di piring kecil', 'kopi di cangkir', 'permukaannya lebih luas'], ['Jemuran di tempat berangin', 'jemuran di tempat tanpa angin', 'uap airnya terbawa angin'], ['Ikan dijemur pada hari terik', 'ikan dijemur pada hari mendung', 'suhunya lebih tinggi'], ['Lantai yang dikipas', 'lantai yang dibiarkan', 'uap airnya terbawa angin']]), S = ['permukaannya lebih luas', 'uap airnya terbawa angin', 'suhunya lebih tinggi', 'airnya lebih berat']; return pg('p3n', 2, `${a} lebih cepat kehilangan air daripada ${b} karena…`, [k, ...S.filter(x => x !== k)], 'Penguapan lebih cepat kalau suhunya tinggi, permukaannya luas, dan ada angin.'); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 14, tujuan: ['Membaca grafik pemanasan', 'Menentukan titik leleh dan titik didih'],
  langkah: [
    langkah('Kenapa suhunya mogok?',
      bicara(['box', 'Apinya masih menyala, tapi suhunya diam di 0 °C! Termometernya rusak?', 'sedih'], ['bot', 'Lihat esnya, Box. Kalornya sedang dipakai untuk hal lain.']),
      cek('Selama es masih ada, kalor dari api dipakai untuk…', ['Mengubah es menjadi air', 'Menaikkan suhu', 'Merusak termometer'], 'Suhunya baru naik lagi sesudah esnya habis.', 'Apa yang berubah pada esnya?')),
    langkah('Panaskan sampai mendidih',
      alat('GrafikPanas', 'Nyalakan apinya, atau geser waktunya sendiri. Perhatikan garis yang datar.', { misi: { teks: 'Panaskan sampai menit ke-20.', hasil: 'Ada dua bagian datar: di 0 °C saat mencair, di 100 °C saat mendidih.' } })),
    langkah('Titik leleh dan titik didih',
      ingat('**Titik leleh** adalah suhu saat zat padat mencair. **Titik didih** adalah suhu saat zat cair mendidih. Untuk air: **0 °C** dan **100 °C**, di permukaan laut.'),
      tabel([['Zat', 'Titik leleh (°C)', 'Titik didih (°C)'], ['Alkohol', '−114', '78'], ['Raksa', '−39', '357'], ['Air', '0', '100'], ['Timah', '232', '2.602']]),
      cek('Pada suhu 25 °C, raksa berwujud…', ['Cair', 'Padat', 'Gas'], '25 °C di atas titik lelehnya dan di bawah titik didihnya.', 'Bandingkan 25 °C dengan −39 °C dan 357 °C.')),
    langkah('Membaca grafik',
      grafik({ x: 'waktu (menit)', y: 'suhu (°C)', xMaks: 12, yMaks: 120, xTiap: 2, yTiap: 40, garis: [{ p: [[0, 20], [3, 80], [8, 80], [10, 120]], w: 'karang' }], label: 'Suhu naik dari 20 ke 80, datar dari menit 3 sampai 8, lalu naik lagi' }),
      contoh('Zat misterius', 'Grafik di atas menunjukkan zat padat yang dipanaskan. Berapa titik lelehnya, dan berapa lama mencairnya?', [['', 'Bagian datarnya di 80 °C, jadi titik lelehnya 80 °C.', 'Bagian datar berarti wujudnya sedang berubah.'], ['lama mencair = waktu akhir − waktu awal', 'lama mencair = 8 menit − 3 menit = 5 menit']], '80 °C, selama 5 menit'),
      cek('Pada menit ke-5, zat itu berwujud…', ['Padat dan cair bersamaan', 'Padat saja', 'Cair saja'], 'Sedang berubah, jadi keduanya masih ada.', 'Menit ke-5 berada di bagian yang datar.')),
    langkah('Membuat grafik sendiri',
      teks('Langkahnya: **waktu** di sumbu mendatar, **suhu** di sumbu tegak, pilih jarak yang sama untuk tiap kotak, beri titik, lalu hubungkan.'),
      cekLain({ ...gambar('', 1, 'Gambar grafiknya. Menit 0: 30 °C, menit 1: 60 °C, menit 2: 60 °C, menit 3: 90 °C.', [[0, 30], [1, 60], [2, 60], [3, 90]], { x: 'Waktu (menit)', y: 'Suhu (°C)', langkah: 30, maks: 120 }, 'Titiknya di 30, 60, 60, dan 90.'), ya: 'Bagian datarnya dari menit ke-1 sampai ke-2.', tidak: 'Naikkan tiap titik sampai tingginya sama dengan suhunya.' }),
      cek('Dari grafik yang kamu buat, wujudnya berubah pada suhu…', ['60 °C', '30 °C', '90 °C'], 'Datar di 60 °C.', 'Cari dua titik yang tingginya sama.')),
    langkah('Mendidih di gunung',
      teks('Di tempat tinggi, tekanan udaranya lebih rendah, jadi air mendidih **di bawah 100 °C**. Di Takengon, sekitar 1.200 m di atas laut, air mendidih pada kira-kira **96 °C**.'),
      cek('Memasak telur rebus di gunung lebih lama karena…', ['Air mendidihnya kurang panas', 'Apinya lebih kecil', 'Telurnya beku'], 'Suhu airnya tidak bisa mencapai 100 °C.', 'Bandingkan suhu air mendidih di pantai dan di gunung.')),
    langkah('Ringkasan',
      lab('Panaskan es sampai mendidih, baca termometernya tiap menit, lalu temukan dua bagian datarnya.'),
      catat('Saat wujud berubah, **suhunya tetap** walaupun terus dipanaskan.', 'Bagian **datar** pada grafik menunjukkan perubahan wujud.', 'Titik leleh air **0 °C**, titik didihnya **100 °C** di permukaan laut.', 'Di bawah titik leleh: padat. Di antaranya: cair. Di atas titik didih: gas.'))
  ],
  latihan: [
    pg('p4a', 1, 'Grafik pemanasan yang mendatar berarti…', ['Wujud zatnya sedang berubah', 'Apinya padam', 'Zatnya habis', 'Suhunya turun'], 'Kalornya dipakai untuk mengubah wujud, bukan menaikkan suhu.'),
    isi('p4b', 1, 'Zat mulai mencair pada menit ke-4 dan selesai pada menit ke-11. Berapa lama mencairnya?', 7, 'menit', ['s', '°C'], 'lama mencair = 11 menit − 4 menit = 7 menit'),
    bs('p4c', 1, 'Air yang sedang mendidih akan makin panas kalau apinya dibesarkan.', false, 'Suhunya tetap 100 °C. Api besar hanya membuat airnya lebih cepat habis.'),
    pg('p4d', 1, 'Titik leleh sebuah lilin 58 °C. Pada suhu 40 °C lilin itu…', ['Padat', 'Cair', 'Gas', 'Mendidih'], '40 °C masih di bawah titik lelehnya.'),
    pg('p4e', 2, 'Alkohol: titik leleh −114 °C, titik didih 78 °C. Pada 85 °C alkohol berwujud…', ['Gas', 'Cair', 'Padat', 'Padat dan cair'], '85 °C di atas titik didihnya.'),
    pg('p4f', 2, 'Suhu tiap menit: 12, 25, 38, 44, 44, 44, 57 °C. Titik lelehnya…', ['44 °C', '38 °C', '57 °C', '12 °C'], 'Suhunya berhenti di 44 °C, jadi di sanalah wujudnya berubah.'),
    gambar('p4g', 2, 'Gambar grafik pemanasan. Menit 0: 20 °C, menit 1: 40 °C, menit 2: 60 °C, menit 3: 60 °C, menit 4: 80 °C.', [[0, 20], [1, 40], [2, 60], [3, 60], [4, 80]], { x: 'Waktu (menit)', y: 'Suhu (°C)', langkah: 20, maks: 100 }, 'Titiknya di 20, 40, 60, 60, dan 80. Bagian datarnya antara menit ke-2 dan ke-3.'),
    pg('p4h', 2, 'Perhatikan grafik pemanasan zat padat ini. Zat itu seluruhnya sudah cair mulai menit ke…', ['7', '2', '5', '9'], 'Bagian datarnya berakhir pada menit ke-7. Sesudah itu suhunya naik lagi.', { gambar: gambarGrafik({ x: 'waktu (menit)', y: 'suhu (°C)', xMaks: 10, yMaks: 90, xTiap: 2, yTiap: 30, garis: [{ p: [[0, 0], [2, 30], [7, 30], [10, 90]] }] }) }),
    isi('p4i', 2, 'Suhu air naik dari 34 °C sampai mendidih pada 97 °C di sebuah desa di gunung. Berapa kenaikannya?', 63, '°C', ['menit'], 'kenaikan suhu = 97 °C − 34 °C = 63 °C'),
    semua('p4j', 2, 'Pilih semua zat yang cair pada 60 °C.', ['Air: 0 °C dan 100 °C', 'Raksa: −39 °C dan 357 °C'], ['Timah: 232 °C dan 2.602 °C', 'Oksigen: −219 °C dan −183 °C'], 'Cair kalau suhunya di antara titik leleh dan titik didih.'),
    pg('p4k', 3, 'Es 200 g dan es 400 g dipanaskan dengan api yang sama. Yang berbeda pada grafiknya…', ['Bagian datar es 400 g lebih panjang', 'Titik leleh es 400 g lebih tinggi', 'Es 400 g tidak punya bagian datar', 'Titik didihnya menjadi 200 °C'], 'Titik lelehnya sama, 0 °C. Es yang lebih banyak perlu kalor lebih banyak, jadi mencairnya lebih lama.'),
    baru('p4l', 1, r => { const a = r(2, 7), n = r(3, 9); return isi('p4l', 1, `Suhu mulai datar pada menit ke-${a} dan naik lagi pada menit ke-${a + n}. Berapa lama wujudnya berubah?`, n, 'menit', ['s', '°C'], `lama = ${a + n} menit − ${a} menit = ${n} menit`); }),
    baru('p4m', 2, r => { const [z, l, d] = pilih(r, [['Alkohol', -114, 78], ['Raksa', -39, 357], ['Air', 0, 100], ['Belerang', 115, 445], ['Aseton', -95, 56], ['Gliserin', 18, 290]]), s = pilih(r, [-60, -20, 10, 40, 70, 110, 130, 200, 300]), w = s < l ? 'Padat' : s > d ? 'Gas' : 'Cair', T = x => String(x).replace('-', '−'); return pg('p4m', 2, `${z}: titik leleh ${T(l)} °C, titik didih ${T(d)} °C. Pada suhu ${T(s)} °C wujudnya…`, [w, ...['Padat', 'Cair', 'Gas'].filter(x => x !== w)], w === 'Padat' ? `${T(s)} °C di bawah titik lelehnya, jadi padat.` : w === 'Gas' ? `${T(s)} °C di atas titik didihnya, jadi gas.` : `${T(s)} °C berada di antara titik leleh dan titik didihnya, jadi cair.`); }),
    baru('p4n', 2, r => { const l = r(35, 75), a = l - r(18, 27), b = l - r(6, 14), c = l + r(7, 19); return pg('p4n', 2, `Suhu tiap menit: ${a}, ${b}, ${l}, ${l}, ${l}, ${c} °C. Titik lelehnya…`, [`${l} °C`, `${b} °C`, `${c} °C`, `${a} °C`], `Suhunya berhenti di ${l} °C, jadi di sanalah wujudnya berubah.`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 12, tujuan: ['Membedakan perubahan fisika dan perubahan kimia', 'Menyebutkan tanda-tanda perubahan kimia'],
  langkah: [
    langkah('Dua roti',
      bicara(['bot', 'Roti pertama kuiris. Roti kedua gosong di pemanggang.'], ['box', 'Yang kuiris masih roti. Yang gosong… itu arang!', 'sedih']),
      cek('Roti mana yang berubah menjadi zat lain?', ['Yang gosong', 'Yang diiris', 'Dua-duanya'], 'Warna, bau, dan rasanya sudah berbeda.', 'Mana yang rasanya bukan roti lagi?')),
    langkah('Zat baru atau tidak?',
      banding(['Perubahan fisika', 'petrol', '**Tidak** terbentuk zat baru', 'Yang berubah bentuk, ukuran, atau wujud', 'Es mencair, kayu digergaji'], ['Perubahan kimia', 'karang', '**Terbentuk zat baru**', 'Sifatnya berbeda dari semula', 'Kertas terbakar, besi berkarat']),
      ingat('Tanyakan satu hal: **apakah zatnya masih sama?**')),
    langkah('Bisa dikembalikan?',
      teks('Perubahan fisika biasanya **mudah dikembalikan**: air garam dijemur, garamnya kembali. Perubahan kimia **sulit dikembalikan**: abu tidak bisa menjadi kayu lagi.'),
      awas('Ini petunjuk, bukan aturan mutlak. Kaca yang pecah sulit dikembalikan, tetapi tetap kaca. Jadi itu **perubahan fisika**.'),
      cek('Beras digiling menjadi tepung. Ini termasuk…', ['Perubahan fisika, zatnya masih sama', 'Perubahan kimia, karena tidak bisa kembali', 'Bukan perubahan'], 'Ukurannya saja yang mengecil.', 'Tepung beras itu zat apa?')),
    langkah('Lima tanda perubahan kimia',
      tabel([['Tanda', 'Contoh'], ['Warna berubah', 'pisang kupas menjadi cokelat'], ['Timbul gas', 'cuka dan soda kue berbuih'], ['Suhu berubah sendiri', 'semen basah terasa hangat'], ['Timbul endapan', 'air kapur ditiup menjadi keruh'], ['Bau baru', 'susu menjadi basi']]),
      awas('Satu tanda saja belum tentu cukup. Air mendidih juga mengeluarkan gas, tetapi gasnya **uap air**, zat yang sama.')),
    langkah('Fisika atau kimia?',
      alat('Pilah', 'Tanyakan: apakah zatnya masih sama?', {
        kotak: ['Fisika', 'Kimia'],
        isi: [['Kelapa diparut', 0, 'Masih kelapa, hanya ukurannya yang berubah.'], ['Singkong menjadi tape', 1, 'Pati berubah menjadi gula dan alkohol oleh ragi.'], ['Garam larut di kuah', 0, 'Garamnya masih ada. Buktinya kuahnya asin.'], ['Telur menjadi matang', 1, 'Putih telur yang bening menjadi putih padat dan tidak bisa kembali.'], ['Kembang api meledak', 1, 'Timbul cahaya, panas, dan asap.'], ['Kawat dibengkokkan', 0, 'Bentuknya saja yang berubah.']],
        misi: { teks: 'Golongkan keenam peristiwa.', hasil: 'Fisika zatnya tetap, kimia terbentuk zat baru.' } })),
    langkah('Satu peristiwa, dua perubahan',
      teks('Lilin yang menyala mengalami **keduanya**. Lilin yang **meleleh** adalah perubahan fisika. Lilin yang **terbakar** menjadi gas dan asap adalah perubahan kimia.'),
      cek('Nasi goreng: bawang diiris, lalu digoreng sampai cokelat dan harum. Yang termasuk perubahan kimia…', ['Bawang menjadi cokelat dan harum', 'Bawang diiris', 'Nasi diaduk'], 'Warna dan baunya baru, jadi ada zat baru.', 'Cari langkah yang menghasilkan bau dan warna baru.')),
    langkah('Ringkasan',
      catat('**Perubahan fisika**: tidak terbentuk zat baru.', '**Perubahan kimia**: terbentuk zat baru.', 'Tanda kimia: warna, gas, suhu, endapan, bau yang baru.', 'Air mendidih bukan perubahan kimia, karena uapnya tetap air.', 'Sulit kembali **belum tentu** kimia. Contohnya kaca pecah.'))
  ],
  latihan: [
    pg('p5a', 1, 'Yang termasuk perubahan kimia adalah…', ['Daun kering dibakar', 'Daun kering diremas', 'Daun kering disapu', 'Daun kering basah kena hujan'], 'Pembakaran menghasilkan abu, asap, dan gas.'),
    pg('p5b', 1, 'Yang termasuk perubahan fisika adalah…', ['Es serut mencair', 'Buah membusuk', 'Pagar besi berkarat', 'Sampah menjadi kompos'], 'Es dan air zatnya sama, hanya wujudnya yang berbeda.'),
    bs('p5c', 1, 'Gula yang larut di teh telah berubah menjadi zat baru.', false, 'Tehnya manis, jadi gulanya masih ada. Kalau airnya diuapkan, gulanya kembali.'),
    semua('p5d', 1, 'Pilih semua tanda yang menunjukkan perubahan kimia.', ['Timbul bau yang baru', 'Timbul endapan', 'Terasa panas tanpa dipanaskan'], ['Ukurannya mengecil', 'Menjadi cair'], 'Ukuran dan wujud termasuk perubahan fisika.'),
    pasang('p5e', 1, 'Pasangkan peristiwa dengan jenisnya.', [['Besi ditempa menjadi parang', 'fisika'], ['Parang berkarat', 'kimia'], ['Kedelai menjadi tempe', 'kimia'], ['Kedelai dikupas', 'fisika']], 'Ditempa dan dikupas hanya mengubah bentuk.'),
    pg('p5f', 2, 'Soda dituang ke gelas, muncul gelembung. Mengapa ini belum tentu perubahan kimia?', ['Gelembungnya CO₂ yang sejak awal terlarut di soda', 'Gelembungnya terlalu kecil', 'Soda tidak punya partikel', 'Gelasnya dingin'], 'Gasnya keluar dari larutan, tidak terbentuk dari zat baru.'),
    pg('p5g', 2, 'Bukti paling kuat bahwa kertas terbakar mengalami perubahan kimia…', ['Terbentuk abu yang sifatnya berbeda dari kertas', 'Kertasnya mengecil', 'Kertasnya menjadi ringan', 'Kertasnya panas'], 'Abu tidak bisa ditulisi dan tidak bisa terbakar lagi seperti kertas.'),
    bs('p5h', 2, 'Kaca pecah termasuk perubahan kimia karena tidak bisa dikembalikan.', false, 'Pecahannya tetap kaca. Tidak ada zat baru.'),
    urut('p5i', 2, 'Urutkan yang terjadi pada kayu bakar, dari pohon sampai abu.', ['Ditebang', 'Dibelah', 'Dijemur sampai kering', 'Dibakar menjadi arang dan abu'], 'Tiga yang pertama perubahan fisika. Hanya yang terakhir perubahan kimia.'),
    pg('p5j', 2, 'Mana yang mengalami perubahan fisika dan kimia sekaligus?', ['Lilin yang menyala', 'Es yang mencair', 'Kertas yang dilipat', 'Batu yang dipahat'], 'Sebagian lilin meleleh (fisika), sebagian terbakar (kimia).'),
    pg('p5k', 3, 'Bubuk putih A dicampur air: larut, lalu airnya diuapkan dan bubuk putihnya kembali. Bubuk B dicampur air: berbuih dan terasa dingin. Kesimpulannya…', ['A fisika, B kimia', 'A kimia, B fisika', 'Keduanya fisika', 'Keduanya kimia'], 'A kembali seperti semula. B mengeluarkan gas dan suhunya berubah sendiri.'),
    baru('p5l', 1, r => { const [t, k, s] = pilih(r, [['Apel yang digigit menjadi cokelat', 1, 'Warnanya berubah karena bereaksi dengan udara.'], ['Tanah liat dibentuk menjadi pot basah', 0, 'Hanya bentuknya yang berubah.'], ['Susu menjadi yogurt', 1, 'Bakteri mengubah gulanya menjadi asam.'], ['Air membeku di freezer', 0, 'Wujudnya berubah, zatnya tetap air.'], ['Bensin terbakar di mesin', 1, 'Terbentuk gas buang.'], ['Kain digunting', 0, 'Zatnya tetap kain.'], ['Adonan menjadi roti di oven', 1, 'Warna, bau, dan rasanya baru.'], ['Sirup diencerkan', 0, 'Gulanya tetap gula.']]); return pg('p5l', 1, `${t}. Termasuk…`, k ? ['Perubahan kimia', 'Perubahan fisika'] : ['Perubahan fisika', 'Perubahan kimia'], s); }),
    baru('p5m', 1, r => { const [t, k] = pilih(r, [['Kapur ditetesi cuka lalu berbuih', 'Timbul gas'], ['Pisang kupas menjadi kecokelatan', 'Warna berubah'], ['Semen yang diaduk air terasa hangat', 'Suhu berubah sendiri'], ['Air kapur ditiup menjadi keruh', 'Timbul endapan'], ['Ikan yang dibiarkan berbau busuk', 'Timbul bau baru'], ['Tembaga lama-lama berlapis hijau', 'Warna berubah']]); return pg('p5m', 1, `${t}. Tanda perubahan kimia yang terlihat…`, [k, ...['Timbul gas', 'Warna berubah', 'Suhu berubah sendiri', 'Timbul endapan', 'Timbul bau baru'].filter(x => x !== k).slice(0, 3)], `Tandanya: ${k.toLowerCase()}.`); }),
    baru('p5n', 2, r => { const F = ['mengiris wortel', 'mencairkan mentega', 'menggiling cabai', 'membekukan daging', 'melipat kain', 'melarutkan gula'], K = ['memanggang sate', 'membuat tape', 'membakar arang', 'membiarkan nasi basi', 'mengecat rambut dengan pemutih', 'menggoreng telur'], c = r(0, 1), A = c ? K : F, Z = c ? F : K, a = pilih(r, A), i = r(0, 3); return pg('p5n', 2, `Mana yang termasuk perubahan ${c ? 'kimia' : 'fisika'}?`, [a, Z[i], Z[i + 1], Z[i + 2]].map(x => x[0].toUpperCase() + x.slice(1)), `${a[0].toUpperCase() + a.slice(1)}: ${c ? 'terbentuk zat baru' : 'zatnya tetap sama'}.`); })
  ]
};

// ═══ Pertemuan 6 ═══
const P6 = {
  menit: 13, tujuan: ['Membandingkan massa sebelum dan sesudah perubahan', 'Merancang percobaan tentang kecepatan melarut'],
  langkah: [
    langkah('Karat yang berat',
      bicara(['box', 'Paku berkarat pasti lebih ringan. Kan digerogoti!', 'senang'], ['bot', 'Aku punya timbangan. Mau bertaruh?']),
      cek('Tebakanmu: paku yang berkarat menjadi…', ['Lebih berat', 'Lebih ringan'], 'Karat berisi besi dan oksigen dari udara. Oksigen itu punya massa.', 'Karat terbentuk dari besi ditambah apa?')),
    langkah('Timbang sendiri',
      alat('TimbangReaksi', 'Pilih peristiwanya. Bandingkan stoples terbuka dan tertutup.', { misi: { teks: 'Bakar kayu dua kali: stoples terbuka, lalu tertutup.', hasil: 'Terbuka, massanya turun karena asapnya pergi. Tertutup, massanya tetap.' } })),
    langkah('Ke mana massanya?',
      ingat('**Hukum kekekalan massa**: dalam wadah tertutup, massa sebelum dan sesudah perubahan **selalu sama**.'),
      tabel([['Peristiwa terbuka', 'Massa terukur', 'Sebabnya'], ['Kertas disobek', 'tetap', 'tidak ada yang keluar'], ['Kayu dibakar', 'berkurang', 'asap dan gas pergi'], ['Besi berkarat', 'bertambah', 'oksigen ikut terikat']])),
    langkah('Menghitung perubahannya',
      rumus('selisih massa = massa akhir − massa awal'),
      contoh('Arang di tungku', 'Arang 75 g dibakar sampai tersisa abu 6 g. Berapa massa yang pergi ke udara?', [['selisih massa = massa akhir − massa awal', 'selisih massa = 6 g − 75 g = −69 g', 'Tanda minus: berkurang 69 g.']], '69 g pergi sebagai gas'),
      cekAngka('Sepotong besi 32 g berkarat menjadi 35,5 g. Berapa gram pertambahannya?', 3.5, 'g', 'Itu massa oksigen dan air yang terikat.', 'Massa akhir dikurangi massa awal.', 'selisih massa = 35,5 g − 32 g = 3,5 g')),
    langkah('Berapa persen?',
      rumus('perubahan (%) = selisih massa / massa awal × 100%'),
      contoh('Pagar kebun', 'Kawat 40 g berkarat menjadi 43 g. Berapa persen kenaikannya?', [['selisih massa = massa akhir − massa awal', 'selisih massa = 43 g − 40 g = 3 g'], ['perubahan (%) = selisih massa / massa awal × 100%', 'perubahan = 3 / 40 × 100% = 7,5%']], 'Naik 7,5%')),
    langkah('Melarut lebih cepat',
      teks('Melarut termasuk perubahan **fisika**. Tiga hal yang mempercepatnya: **suhu** pelarut, **ukuran** butiran, dan **pengadukan**.'),
      tabel([['Percobaan', 'Lama larut (s)'], ['Gula batu, air dingin', '240'], ['Gula batu, air panas', '95'], ['Gula halus, air dingin', '60'], ['Gula halus, air panas, diaduk', '12']]),
      cek('Untuk menguji pengaruh **suhu** saja, dua baris yang dibandingkan adalah…', ['Baris 1 dan 2', 'Baris 1 dan 3', 'Baris 1 dan 4'], 'Yang berbeda hanya suhunya. Gulanya sama-sama gula batu.', 'Cari dua baris yang bedanya hanya satu hal.')),
    langkah('Mengapa gula halus lebih cepat?',
      teks('Gula halus punya **permukaan yang lebih luas**, jadi lebih banyak bagian yang tersentuh air sekaligus. Itu sebabnya obat puyer lebih cepat larut daripada tablet utuh.'),
      cek('Cara tercepat melarutkan garam krosok…', ['Ditumbuk, dimasukkan ke air panas, lalu diaduk', 'Dimasukkan utuh ke air es', 'Dibiarkan di air dingin tanpa diaduk'], 'Ketiga faktornya dipakai.', 'Ingat tiga faktornya.')),
    langkah('Ringkasan',
      catat('**Kekekalan massa**: dalam wadah tertutup, massanya selalu sama.', 'Dibakar terbuka: massa turun, karena gasnya pergi.', 'Berkarat: massa naik, karena mengikat oksigen.', '**perubahan (%) = selisih massa / massa awal × 100%**', 'Melarut lebih cepat kalau **panas**, **halus**, dan **diaduk**.'))
  ],
  latihan: [
    isi('p6a', 1, 'Lembaran besi 118 g berkarat menjadi 123,6 g. Berapa gram pertambahannya?', 5.6, 'g', ['mL', '%'], 'selisih massa = 123,6 g − 118 g = 5,6 g'),
    isi('p6b', 1, 'Kertas 28 g dibakar, abunya 2,7 g. Berapa gram yang pergi ke udara?', 25.3, 'g', ['mL', '%'], 'massa yang pergi = 28 g − 2,7 g = 25,3 g'),
    pg('p6c', 1, 'Cuka 30 g dan soda kue 5 g bereaksi di botol tertutup rapat. Massa isi botol sesudahnya…', ['35 g', 'Kurang dari 35 g', 'Lebih dari 35 g', '30 g'], 'massa = 30 g + 5 g = 35 g\nGasnya tidak bisa keluar, jadi massanya tetap.'),
    bs('p6d', 1, 'Kalau massa abu lebih kecil daripada massa kayunya, berarti ada massa yang musnah.', false, 'Tidak musnah. Sisanya menjadi asap dan gas yang pergi ke udara.'),
    isi('p6e', 2, 'Kawat 25 g berkarat menjadi 26,5 g. Berapa persen kenaikan massanya?', 6, '%', ['g'], 'selisih massa = 26,5 g − 25 g = 1,5 g\nperubahan = 1,5 / 25 × 100% = 6%'),
    pg('p6f', 1, 'Yang **tidak** mempercepat gula larut adalah…', ['Memakai gelas yang lebih berat', 'Memakai air lebih panas', 'Menghaluskan gula', 'Mengaduk'], 'Tiga faktornya: suhu, ukuran butiran, dan pengadukan.'),
    pg('p6g', 2, 'Percobaan: garam halus di air 60 °C larut 18 s, garam kasar di air 60 °C larut 74 s. Variabel bebasnya…', ['Ukuran butiran', 'Suhu air', 'Lama larut', 'Jenis garam'], 'Suhunya sama. Yang dibedakan ukuran butirannya.'),
    isi('p6h', 1, 'Dari percobaan tadi (18 s dan 74 s), berapa selisih waktunya?', 56, 's', ['menit', 'g'], 'selisih = 74 s − 18 s = 56 s'),
    pasang('p6i', 2, 'Pasangkan peristiwa di tempat terbuka dengan massa terukurnya.', [['Kain dilipat', 'tetap'], ['Bensin terbakar', 'berkurang'], ['Pagar besi berkarat', 'bertambah']], 'Lihat apakah ada zat yang pergi ke udara atau diambil dari udara.'),
    urut('p6j', 2, 'Urutkan dari yang paling cepat larut.', ['Gula halus, air panas, diaduk', 'Gula halus, air panas, didiamkan', 'Gula batu, air panas, didiamkan', 'Gula batu, air es, didiamkan'], 'Makin banyak faktor yang membantu, makin cepat larutnya.'),
    pg('p6k', 3, 'Tablet berbuih 4 g dimasukkan ke 150 g air di gelas terbuka. Sesudah buihnya habis, massanya 152,8 g. Massa gas yang keluar…', ['1,2 g', '2,8 g', '4 g', '0 g'], 'massa awal = 150 g + 4 g = 154 g\nmassa gas = 154 g − 152,8 g = 1,2 g'),
    baru('p6l', 1, r => { const a = r(12, 96), d = r(6, 59) / 10; return isi('p6l', 1, `Paku-paku ${a} g berkarat menjadi ${angka(bulat(a + d), 1)} g. Berapa gram pertambahannya?`, bulat(d), 'g', ['mL', '%'], `selisih massa = ${angka(bulat(a + d), 1)} g − ${a} g = ${angka(d, 1)} g`); }),
    baru('p6m', 2, r => { const a = pilih(r, [20, 40, 50, 80, 200]), p = pilih(r, [2.5, 5, 7.5, 10, 12.5, 15]), d = bulat(a * p / 100, 2); return isi('p6m', 2, `Besi ${a} g berkarat menjadi ${angka(bulat(a + d, 2), 2)} g. Berapa persen kenaikannya?`, p, '%', ['g'], `selisih massa = ${angka(bulat(a + d, 2), 2)} g − ${a} g = ${angka(d, 2)} g\nperubahan = ${angka(d, 2)} / ${a} × 100% = ${angka(p)}%`); }),
    baru('p6n', 2, r => { const k = r(31, 99), z = r(2, 9), b = pilih(r, [120, 150, 180, 250]); return isi('p6n', 2, `Kayu ${k} g terbakar di dalam wadah tertutup rapat bermassa ${b} g (udaranya sudah termasuk). Berapa massa wadah beserta isinya sesudah kayunya menjadi abu ${z} g?`, k + b, 'g', ['mL', '%'], `massa seluruhnya = ${k} g + ${b} g = ${k + b} g\nWadahnya tertutup, jadi massanya tetap.`); })
  ]
};

// ═══ Pertemuan 7 ═══
const P7 = {
  menit: 14, tujuan: ['Menghitung massa jenis', 'Meramalkan benda terapung atau tenggelam'],
  langkah: [
    langkah('Kapal dan kelereng',
      bicara(['box', 'Kapal feri beratnya ribuan ton kok terapung? Kelerengku tenggelam!', 'sedih'], ['bot', 'Bukan beratnya saja, Box. Lihat juga seberapa besar ruangnya.']),
      cek('Untuk meramalkan terapung atau tenggelam, kita perlu tahu…', ['Massa dan volumenya', 'Massanya saja', 'Warnanya'], 'Keduanya digabung menjadi satu angka: massa jenis.', 'Kapal itu berat, tetapi juga…?')),
    langkah('Massa jenis',
      teks('**Massa jenis** adalah massa tiap satuan volume. Lambangnya **ρ** (dibaca "ro"). Tiap zat punya massa jenis sendiri.'),
      rumus('ρ = m / V', ['ρ', 'massa jenis', 'g/cm³'], ['m', 'massa', 'g'], ['V', 'volume', 'cm³']),
      contoh('Penghapus karet', 'Penghapus bermassa 33 g dan bervolume 22 cm³. Berapa massa jenisnya?', [['ρ = m / V', 'ρ = 33 g / 22 cm³ = 1,5 g/cm³']], '1,5 g/cm³'),
      cekAngka('Sebuah gabus bermassa 9 g dan bervolume 36 cm³. Berapa massa jenisnya?', .25, 'g/cm³', '9 dibagi 36.', 'Massa dibagi volume.', 'ρ = m / V\nρ = 9 g / 36 cm³ = 0,25 g/cm³')),
    langkah('Celupkan ke air',
      alat('ApungTenggelam', 'Ubah massa dan volumenya. Massa jenis air 1 g/cm³.', { misi: { teks: 'Buat benda 150 g yang terapung.', hasil: 'Volumenya harus lebih dari 150 cm³, supaya massa jenisnya kurang dari 1 g/cm³.', m: 150, jadi: 'Terapung' } }),
      tabel([['Perbandingan', 'Yang terjadi'], ['ρ benda lebih kecil dari ρ cairan', 'terapung'], ['ρ benda sama dengan ρ cairan', 'melayang'], ['ρ benda lebih besar dari ρ cairan', 'tenggelam']])),
    langkah('Massa jenis itu tetap',
      teks('Besi sebesar paku dan besi sebesar jangkar **massa jenisnya sama**, 7,9 g/cm³. Kalau volumenya dua kali, massanya juga dua kali.'),
      tabel([['Zat', 'ρ (g/cm³)'], ['Gabus', '0,25'], ['Minyak goreng', '0,9'], ['Air', '1,0'], ['Air laut', '1,03'], ['Aluminium', '2,7'], ['Besi', '7,9'], ['Emas', '19,3']]),
      cek('Sepotong aluminium dipotong dua. Massa jenis tiap potongnya…', ['Tetap 2,7 g/cm³', 'Menjadi 1,35 g/cm³', 'Menjadi 5,4 g/cm³'], 'Massa dan volumenya sama-sama menjadi separuh.', 'Yang berubah massanya saja, atau volumenya juga?')),
    langkah('Mencari massa atau volume',
      rumus('m = ρ × V'), rumus('V = m / ρ'),
      contoh('Jeriken minyak', 'Berapa massa 500 cm³ minyak goreng (0,9 g/cm³)?', [['m = ρ × V', 'm = 0,9 g/cm³ × 500 cm³ = 450 g']], '450 g'),
      cekAngka('Berapa volume 79 g besi (7,9 g/cm³)?', 10, 'cm³', '79 dibagi 7,9.', 'Pakai V = m / ρ.', 'V = m / ρ\nV = 79 g / 7,9 g/cm³ = 10 cm³')),
    langkah('Mengapa kapal terapung?',
      teks('Badan kapal dari baja, tetapi **berongga** dan berisi udara. Massa jenis **rata-ratanya** (baja ditambah udara) lebih kecil dari air laut.'),
      cek('Kapal yang bocor akhirnya tenggelam karena…', ['Udaranya diganti air, jadi massa jenis rata-ratanya naik', 'Bajanya menjadi berat', 'Air lautnya menjadi ringan'], 'Rongganya terisi air yang jauh lebih rapat daripada udara.', 'Apa yang mengisi rongga kapal sekarang?')),
    langkah('Ringkasan',
      catat('**ρ = m / V**, satuannya g/cm³.', '**m = ρ × V** dan **V = m / ρ**', 'Lebih kecil dari cairannya: **terapung**. Sama: **melayang**. Lebih besar: **tenggelam**.', 'Massa jenis tidak bergantung pada ukuran potongannya.', '1 g/cm³ = 1.000 kg/m³.'))
  ],
  latihan: [
    isi('p7a', 1, 'Batu apung bermassa 48 g dan bervolume 80 cm³. Berapa massa jenisnya?', .6, 'g/cm³', ['g', 'cm³'], 'ρ = m / V\nρ = 48 g / 80 cm³ = 0,6 g/cm³'),
    isi('p7b', 1, 'Berapa massa 42 cm³ aluminium (2,7 g/cm³)?', 113.4, 'g', ['cm³', 'g/cm³'], 'm = ρ × V\nm = 2,7 g/cm³ × 42 cm³ = 113,4 g'),
    pg('p7c', 1, 'Massa jenis sebuah mainan 0,85 g/cm³. Di air (1 g/cm³), mainan itu…', ['Terapung', 'Tenggelam', 'Melayang', 'Larut'], '0,85 lebih kecil dari 1, jadi terapung.'),
    bs('p7d', 1, 'Benda yang berat pasti tenggelam.', false, 'Batang pohon ratusan kilogram bisa terapung. Yang menentukan massa jenisnya.'),
    isi('p7e', 2, 'Berapa volume 386 g emas (19,3 g/cm³)?', 20, 'cm³', ['g', 'g/cm³'], 'V = m / ρ\nV = 386 g / 19,3 g/cm³ = 20 cm³'),
    pg('p7f', 2, 'Kubus bersisi 3 cm bermassa 54 g. Di air kubus itu…', ['Tenggelam, ρ = 2 g/cm³', 'Terapung, ρ = 0,5 g/cm³', 'Melayang, ρ = 1 g/cm³', 'Tenggelam, ρ = 18 g/cm³'], 'V = 3 × 3 × 3 = 27 cm³\nρ = 54 g / 27 cm³ = 2 g/cm³\nLebih besar dari 1 g/cm³, jadi tenggelam.'),
    urut('p7g', 2, 'Urutkan dari yang massa jenisnya paling besar.', ['Emas', 'Besi', 'Aluminium', 'Air', 'Minyak goreng'], '19,3, lalu 7,9, lalu 2,7, lalu 1,0, lalu 0,9 g/cm³.'),
    pg('p7h', 2, 'Telur tenggelam di air tawar tetapi terapung di air garam pekat karena…', ['Massa jenis air garam lebih besar', 'Telurnya menjadi ringan', 'Garamnya mendorong telur', 'Air garam lebih dingin'], 'Telur sekitar 1,08 g/cm³. Air garam pekat bisa mencapai 1,2 g/cm³.'),
    pg('p7i', 2, 'Minyak tumpah di laut membentuk lapisan di permukaan karena…', ['Massa jenis minyak lebih kecil daripada air laut', 'Minyaknya lebih kental', 'Air laut menolak minyak', 'Minyaknya menguap'], '0,9 lebih kecil dari 1,03 g/cm³.'),
    isi('p7j', 3, 'Mahkota bermassa 965 g menaikkan air 60 cm³ saat dicelup. Berapa massa jenisnya? Bulatkan satu angka di belakang koma.', 16.1, 'g/cm³', ['g', 'cm³'], 'ρ = m / V\nρ = 965 g / 60 cm³ ≈ 16,1 g/cm³\nLebih kecil dari 19,3 g/cm³, jadi bukan emas murni.', .05),
    pg('p7k', 3, 'Perahu aluminium foil bermassa 27 g. Supaya terapung di air, volume perahu beserta rongganya harus…', ['Lebih dari 27 cm³', 'Tepat 10 cm³', 'Kurang dari 27 cm³', 'Lebih dari 2,7 cm³ saja'], 'Massa jenis rata-ratanya harus kurang dari 1 g/cm³.\n27 g / 27 cm³ = 1 g/cm³, jadi volumenya harus lebih besar dari itu.'),
    baru('p7l', 1, r => { const p = pilih(r, [.3, .5, .7, .8, 1.2, 1.4, 1.6, 2.2, 2.4, 3.5, 8.9]), V = pilih(r, [15, 30, 40, 60, 70, 90]), m = bulat(p * V); return isi('p7l', 1, `Sebuah benda bermassa ${angka(m)} g dan bervolume ${V} cm³. Berapa massa jenisnya?`, p, 'g/cm³', ['g', 'cm³'], `ρ = m / V\nρ = ${angka(m)} g / ${V} cm³ = ${angka(p)} g/cm³`); }),
    baru('p7m', 2, r => { const [n, p] = pilih(r, [['besi', 7.9], ['aluminium', 2.7], ['minyak goreng', .9], ['tembaga', 8.9], ['kayu jati', .7]]), V = r(3, 24) * 5, m = bulat(p * V); return isi('p7m', 2, `Berapa massa ${V} cm³ ${n} (${angka(p)} g/cm³)?`, m, 'g', ['cm³', 'g/cm³'], `m = ρ × V\nm = ${angka(p)} g/cm³ × ${V} cm³ = ${angka(m)} g`); }),
    baru('p7n', 2, r => { const V = pilih(r, [20, 40, 50, 80]), p = pilih(r, [.4, .6, .75, .95, 1.1, 1.5, 2.5]), m = bulat(p * V, 2), [c, q] = pilih(r, [['air', 1], ['minyak goreng', .9], ['air laut', 1.03]]), k = p < q ? 'Terapung' : 'Tenggelam'; return pg('p7n', 2, `Benda ${angka(m, 2)} g bervolume ${V} cm³ dimasukkan ke ${c} (${angka(q, 2)} g/cm³). Benda itu…`, [k, k === 'Terapung' ? 'Tenggelam' : 'Terapung', 'Melayang'], `ρ = ${angka(m, 2)} g / ${V} cm³ = ${angka(p, 2)} g/cm³\nLebih ${p < q ? 'kecil' : 'besar'} dari ${angka(q, 2)} g/cm³, jadi ${k.toLowerCase()}.`); })
  ]
};

// ═══ Pertemuan 8 ═══
const P8 = {
  menit: 12, tujuan: ['Mengukur volume benda tak beraturan', 'Mengenali zat dari massa jenisnya'],
  langkah: [
    langkah('Batu tidak punya rumus',
      bicara(['box', 'Panjang kali lebar kali… batunya tidak punya sudut!', 'sedih'], ['bot', 'Pakai cara Archimedes. Celupkan ke air.']),
      cek('Saat batu dicelupkan, permukaan air naik karena…', ['Batu mengambil ruang yang tadinya ditempati air', 'Airnya bertambah banyak', 'Batunya mengeluarkan air'], 'Airnya terdesak sebanyak volume batunya.', 'Apakah ada air yang ditambahkan?')),
    langkah('Gelas ukur',
      alat('CelupBenda', 'Pilih bendanya, lalu celupkan. Air mula-mula 50 mL.', { misi: { teks: 'Cari volume kaca.', hasil: 'Dari 50 mL menjadi 70 mL, jadi volumenya 20 mL. Itu sama dengan 20 cm³.', k: 2 } }),
      rumus('volume benda = volume akhir − volume awal'), ingat('**1 mL = 1 cm³**. Jadi hasil gelas ukur bisa langsung dipakai.')),
    langkah('Membaca gelas ukur',
      teks('Permukaan air di gelas ukur **melengkung**. Baca bagian **paling bawah** lengkungannya, dengan mata **sejajar**.'),
      cek('Mata kita lebih tinggi daripada permukaan air. Hasil bacaannya…', ['Bisa meleset karena paralaks', 'Selalu tepat', 'Tidak berpengaruh'], 'Sama seperti membaca penggaris, matanya harus sejajar.', 'Ingat kesalahan karena posisi mata di Bab I.')),
    langkah('Benda apa ini?',
      contoh('Kunci tua', 'Kunci bermassa 53,4 g. Air naik dari 40 mL menjadi 46 mL. Terbuat dari apa?', [['volume benda = volume akhir − volume awal', 'volume = 46 mL − 40 mL = 6 mL', '6 mL sama dengan 6 cm³.'], ['ρ = m / V', 'ρ = 53,4 g / 6 cm³ = 8,9 g/cm³', 'Cocok dengan tembaga, 8,9 g/cm³.']], 'Tembaga, 8,9 g/cm³'),
      cekAngka('Kelereng 37,5 g menaikkan air dari 60 mL ke 75 mL. Berapa massa jenisnya?', 2.5, 'g/cm³', 'Itu massa jenis kaca.', 'Cari volumenya dulu: 75 dikurangi 60.', 'volume = 75 mL − 60 mL = 15 mL\nρ = 37,5 g / 15 cm³ = 2,5 g/cm³')),
    langkah('Kalau bendanya terapung?',
      teks('Gabus tidak mau tenggelam, jadi volumenya tidak terbaca semua. Caranya: **dorong dengan kawat tipis**, atau ikat bersama **pemberat** yang volumenya sudah diketahui.'),
      contoh('Gabus dan batu', 'Air naik dari 50 mL menjadi 82 mL saat gabus dan batu dicelupkan bersama. Volume batunya 14 mL. Berapa volume gabusnya?', [['volume gabus = kenaikan − volume batu', 'kenaikan = 82 mL − 50 mL = 32 mL'], ['', 'volume gabus = 32 mL − 14 mL = 18 mL']], '18 mL')),
    langkah('Hasilmu beda dengan tabel?',
      cek('Kamu mendapat 2,6 g/cm³ untuk aluminium, tabel menyebut 2,7. Penyebab yang masuk akal…', ['Ada gelembung udara yang menempel, jadi volumenya terbaca lebih besar', 'Aluminiumnya palsu', 'Tabelnya pasti salah'], 'Volume yang terbaca lebih besar membuat ρ lebih kecil.', 'Kalau ρ-nya lebih kecil, berarti volume terbacanya terlalu besar atau terlalu kecil?'),
      awas('Miringkan gelas ukur dan masukkan bendanya **pelan-pelan**, supaya kacanya tidak pecah dan airnya tidak terpercik.')),
    langkah('Lapisan cairan',
      teks('Cairan yang tidak bercampur tersusun menurut massa jenisnya. Yang paling rapat berada **paling bawah**.'),
      tabel([['Letak', 'Cairan', 'ρ (g/cm³)'], ['Paling atas', 'minyak goreng', '0,9'], ['Di tengah', 'air', '1,0'], ['Paling bawah', 'madu', '1,4']]),
      cek('Sebutir plastik (0,95 g/cm³) dijatuhkan ke gelas itu. Ia berhenti di…', ['Batas minyak dan air', 'Dasar madu', 'Atas minyak'], 'Tenggelam di minyak, tetapi terapung di air.', 'Bandingkan 0,95 dengan 0,9 dan 1,0.')),
    langkah('Ringkasan',
      catat('**volume benda = volume akhir − volume awal**', '1 mL = 1 cm³.', 'Baca bagian bawah lengkungan air, mata sejajar.', 'Massa jenis bisa dipakai untuk **mengenali zat**.', 'Cairan yang lebih rapat berada di bawah.'))
  ],
  latihan: [
    isi('p8a', 1, 'Air naik dari 35 mL menjadi 52 mL saat baut dicelupkan. Berapa volume bautnya?', 17, 'mL', ['g', 'g/cm³'], 'volume benda = 52 mL − 35 mL = 17 mL'),
    isi('p8b', 2, 'Batu 91 g menaikkan air dari 45 mL ke 80 mL. Berapa massa jenisnya?', 2.6, 'g/cm³', ['g', 'mL'], 'volume = 80 mL − 45 mL = 35 mL\nρ = 91 g / 35 cm³ = 2,6 g/cm³'),
    pg('p8c', 1, 'Volume 64 mL sama dengan…', ['64 cm³', '6,4 cm³', '640 cm³', '64.000 cm³'], '1 mL = 1 cm³.'),
    urut('p8d', 1, 'Susun langkah mengukur massa jenis batu.', ['Timbang batu', 'Isi gelas ukur dan catat volumenya', 'Celupkan batu dan catat volumenya', 'Hitung selisih volumenya', 'Bagi massa dengan volume'], 'Batu ditimbang dulu saat masih kering.'),
    bs('p8e', 2, 'Batu yang basah sebaiknya ditimbang sesudah dicelupkan.', false, 'Air yang menempel ikut tertimbang. Timbang saat kering, sebelum dicelup.'),
    pg('p8f', 2, 'Cincin 26,7 g menaikkan air 3 mL. Menurut tabel (perak 10,5; tembaga 8,9; emas 19,3 g/cm³), cincin itu dari…', ['Tembaga', 'Perak', 'Emas', 'Bukan ketiganya'], 'ρ = 26,7 g / 3 cm³ = 8,9 g/cm³, sama dengan tembaga.'),
    isi('p8g', 3, 'Gabus dan pemberat dicelupkan bersama, air naik dari 100 mL ke 138 mL. Volume pemberatnya 11 mL. Berapa volume gabusnya?', 27, 'mL', ['g', 'g/cm³'], 'kenaikan = 138 mL − 100 mL = 38 mL\nvolume gabus = 38 mL − 11 mL = 27 mL'),
    pg('p8h', 2, 'Kalau ada gelembung udara menempel pada benda, massa jenis hasil hitungan menjadi…', ['Lebih kecil dari sebenarnya', 'Lebih besar dari sebenarnya', 'Tepat', 'Nol'], 'Volume yang terbaca terlalu besar, jadi hasil baginya terlalu kecil.'),
    pg('p8i', 2, 'Bagian permukaan air yang dibaca di gelas ukur adalah…', ['Bagian bawah lengkungannya', 'Bagian tepi yang menempel di kaca', 'Rata-rata keduanya', 'Yang paling jelas terlihat'], 'Dibaca dengan mata sejajar.'),
    semua('p8j', 2, 'Pilih semua yang akan terapung di madu (1,4 g/cm³).', ['Air: 1,0 g/cm³', 'Karet: 1,1 g/cm³', 'Kayu: 0,7 g/cm³'], ['Aluminium: 2,7 g/cm³', 'Kaca: 2,5 g/cm³'], 'Yang massa jenisnya kurang dari 1,4 g/cm³ terapung.'),
    pg('p8k', 3, 'Bola 60 g terapung di air dengan separuh volumenya tercelup. Massa jenis bola itu…', ['0,5 g/cm³', '1 g/cm³', '2 g/cm³', '60 g/cm³'], 'Bagian yang tercelup sebanding dengan perbandingan massa jenisnya. Separuh berarti 0,5 kali massa jenis air.'),
    baru('p8l', 1, r => { const a = r(4, 12) * 5, v = r(6, 34); return isi('p8l', 1, `Air naik dari ${a} mL menjadi ${a + v} mL. Berapa volume bendanya?`, v, 'mL', ['g', 'g/cm³'], `volume benda = ${a + v} mL − ${a} mL = ${v} mL`); }),
    baru('p8m', 2, r => { const p = pilih(r, [1.2, 1.5, 2.2, 2.5, 2.7, 7.9, 8.9]), v = r(3, 16) * 2, a = r(5, 11) * 5, m = bulat(p * v); return isi('p8m', 2, `Benda ${angka(m)} g menaikkan air dari ${a} mL ke ${a + v} mL. Berapa massa jenisnya?`, p, 'g/cm³', ['g', 'mL'], `volume = ${a + v} mL − ${a} mL = ${v} mL\nρ = ${angka(m)} g / ${v} cm³ = ${angka(p)} g/cm³`); }),
    baru('p8n', 2, r => { const L = [['Minyak tanah', .8], ['Minyak goreng', .9], ['Air', 1], ['Air laut', 1.03], ['Gliserin', 1.26], ['Madu', 1.4]], i = r(0, 2), j = r(i + 1, 4), k = r(j + 1, 5), U = [L[k], L[j], L[i]].map(x => x[0]); return urut('p8n', 2, `Urutkan lapisannya dari yang paling bawah. ${L[i][0]} ${angka(L[i][1], 2)}, ${L[j][0].toLowerCase()} ${angka(L[j][1], 2)}, ${L[k][0].toLowerCase()} ${angka(L[k][1], 2)} g/cm³.`, U, 'Yang massa jenisnya paling besar berada paling bawah.'); })
  ]
};

const soalCek = (p, kunci, t, ...x) => ({ ...pg(kunci, t, ...x), p });
const cekAwal = [
  soalCek(1, 'a1', 1, 'Zat yang bentuk dan volumenya mengikuti wadah adalah…', ['Gas', 'Zat cair', 'Zat padat', 'Tidak ada'], 'Gas mengisi seluruh wadahnya.'),
  soalCek(1, 'a2', 1, 'Partikel yang rapat dan teratur dimiliki oleh…', ['Zat padat', 'Zat cair', 'Gas', 'Uap air'], 'Karena teratur dan rapat, bentuknya tetap.'),
  soalCek(2, 'a3', 1, 'Es dan air di dalam teko bermassa 540 g. Sesudah esnya meleleh, massanya…', ['540 g', 'Kurang dari 540 g', 'Lebih dari 540 g', '0 g'], 'Jumlah partikelnya tetap, jadi massanya tetap.'),
  soalCek(2, 'a4', 1, 'Volume 462 mL menjadi 449 mL sesudah es meleleh. Selisihnya…', ['13 mL', '911 mL', '23 mL', '3 mL'], 'selisih volume = 462 mL − 449 mL = 13 mL'),
  soalCek(3, 'a5', 1, 'Titik air di luar botol minuman dingin terjadi karena…', ['Mengembun', 'Menguap', 'Mencair', 'Menyublim'], 'Uap air di udara menjadi cair.'),
  soalCek(3, 'a6', 2, 'Perubahan yang menyerap kalor adalah…', ['Menguap', 'Membeku', 'Mengembun', 'Mengkristal'], 'Partikelnya menjadi lebih bebas.'),
  soalCek(4, 'a7', 1, 'Saat es mencair, suhunya…', ['Tetap', 'Naik terus', 'Turun', 'Naik turun'], 'Kalornya dipakai untuk mengubah wujud.'),
  soalCek(4, 'a8', 2, 'Titik leleh zat X 30 °C dan titik didihnya 120 °C. Pada 75 °C zat X…', ['Cair', 'Padat', 'Gas', 'Padat dan gas'], '75 °C berada di antara keduanya.'),
  soalCek(5, 'a9', 1, 'Yang termasuk perubahan kimia adalah…', ['Susu menjadi basi', 'Kayu digergaji', 'Lilin meleleh', 'Garam larut'], 'Terbentuk zat baru dengan bau dan rasa baru.'),
  soalCek(5, 'a10', 1, 'Ciri utama perubahan fisika adalah…', ['Tidak terbentuk zat baru', 'Selalu menghasilkan gas', 'Warnanya berubah', 'Terjadi sangat lambat'], 'Zatnya tetap sama.'),
  soalCek(6, 'a11', 2, 'Paku 14 g berkarat menjadi 14,9 g. Pertambahannya berasal dari…', ['Oksigen dan air yang terikat', 'Paku yang tumbuh', 'Timbangan yang rusak', 'Kalor'], 'pertambahan = 14,9 g − 14 g = 0,9 g, dari oksigen dan air.'),
  soalCek(6, 'a12', 1, 'Supaya gula lebih cepat larut, sebaiknya…', ['Memakai air panas dan mengaduknya', 'Memakai air es', 'Memakai gula batu', 'Mendiamkannya'], 'Suhu, ukuran butiran, dan pengadukan mempercepat pelarutan.'),
  soalCek(7, 'a13', 1, 'Benda 42 g bervolume 30 cm³. Massa jenisnya…', ['1,4 g/cm³', '0,7 g/cm³', '72 g/cm³', '12 g/cm³'], 'ρ = 42 g / 30 cm³ = 1,4 g/cm³'),
  soalCek(7, 'a14', 1, 'Benda bermassa jenis 0,65 g/cm³ di air (1 g/cm³) akan…', ['Terapung', 'Tenggelam', 'Melayang', 'Larut'], '0,65 lebih kecil dari 1.'),
  soalCek(8, 'a15', 1, 'Air naik dari 28 mL ke 41 mL saat batu dicelupkan. Volume batu…', ['13 mL', '69 mL', '41 mL', '28 mL'], 'volume benda = 41 mL − 28 mL = 13 mL'),
  soalCek(8, 'a16', 2, 'Logam 31,6 g menaikkan air 4 mL. Massa jenisnya…', ['7,9 g/cm³', '27,6 g/cm³', '126,4 g/cm³', '0,13 g/cm³'], 'ρ = 31,6 g / 4 cm³ = 7,9 g/cm³')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Zat yang volumenya tetap tetapi bentuknya mengikuti wadah adalah…', ['Zat cair', 'Gas', 'Zat padat', 'Tidak ada'], 'Contohnya air dan minyak.'),
  soalCek(1, 'b2', 1, 'Partikel yang berjauhan dan bergerak bebas dimiliki oleh…', ['Gas', 'Zat padat', 'Zat cair', 'Es'], 'Karena berjauhan, gas mudah dimampatkan.'),
  soalCek(2, 'b3', 1, 'Mentega 85 g dilelehkan seluruhnya. Massa mentega cairnya…', ['85 g', 'Kurang dari 85 g', 'Lebih dari 85 g', '0 g'], 'Jumlah partikelnya tetap, jadi massanya tetap.'),
  soalCek(2, 'b4', 1, 'Volume 731 mL menjadi 715 mL sesudah es meleleh. Selisihnya…', ['16 mL', '1.446 mL', '26 mL', '6 mL'], 'selisih volume = 731 mL − 715 mL = 16 mL'),
  soalCek(3, 'b5', 1, 'Pakaian basah menjadi kering karena airnya…', ['Menguap', 'Mengembun', 'Membeku', 'Menyublim'], 'Air yang cair menjadi uap.'),
  soalCek(3, 'b6', 2, 'Perubahan yang melepas kalor adalah…', ['Mengembun', 'Mencair', 'Menguap', 'Menyublim'], 'Partikelnya menjadi lebih terikat.'),
  soalCek(4, 'b7', 1, 'Saat air mendidih, suhunya…', ['Tetap', 'Naik terus', 'Turun', 'Naik turun'], 'Kalornya dipakai untuk mengubah air menjadi uap.'),
  soalCek(4, 'b8', 2, 'Titik leleh zat Y 45 °C dan titik didihnya 210 °C. Pada 28 °C zat Y…', ['Padat', 'Cair', 'Gas', 'Cair dan gas'], '28 °C masih di bawah titik lelehnya.'),
  soalCek(5, 'b9', 1, 'Yang termasuk perubahan kimia adalah…', ['Singkong menjadi tape', 'Singkong diparut', 'Es menjadi air', 'Kertas dilipat'], 'Ragi mengubah patinya menjadi zat baru.'),
  soalCek(5, 'b10', 1, 'Ciri utama perubahan kimia adalah…', ['Terbentuk zat baru', 'Bentuknya berubah', 'Selalu bisa dikembalikan', 'Wujudnya berubah'], 'Sifat zat barunya berbeda dari semula.'),
  soalCek(6, 'b11', 2, 'Kayu 62 g dibakar di tempat terbuka, abunya 4 g. Sisanya…', ['Pergi ke udara sebagai asap dan gas', 'Musnah', 'Menjadi cahaya', 'Masuk ke timbangan'], 'massa yang pergi = 62 g − 4 g = 58 g, berupa asap dan gas.'),
  soalCek(6, 'b12', 1, 'Garam halus lebih cepat larut daripada garam kasar karena…', ['Permukaannya lebih luas', 'Lebih asin', 'Lebih ringan', 'Warnanya lebih putih'], 'Lebih banyak bagian yang tersentuh air sekaligus.'),
  soalCek(7, 'b13', 1, 'Benda 63 g bervolume 35 cm³. Massa jenisnya…', ['1,8 g/cm³', '0,56 g/cm³', '98 g/cm³', '28 g/cm³'], 'ρ = 63 g / 35 cm³ = 1,8 g/cm³'),
  soalCek(7, 'b14', 1, 'Benda bermassa jenis 1,35 g/cm³ di air (1 g/cm³) akan…', ['Tenggelam', 'Terapung', 'Melayang', 'Larut'], '1,35 lebih besar dari 1.'),
  soalCek(8, 'b15', 1, 'Air naik dari 55 mL ke 74 mL saat kunci dicelupkan. Volume kunci…', ['19 mL', '129 mL', '74 mL', '55 mL'], 'volume benda = 74 mL − 55 mL = 19 mL'),
  soalCek(8, 'b16', 2, 'Logam 21,6 g menaikkan air 8 mL. Massa jenisnya…', ['2,7 g/cm³', '13,6 g/cm³', '172,8 g/cm³', '0,37 g/cm³'], 'ρ = 21,6 g / 8 cm³ = 2,7 g/cm³')
];

// ═══ Kartu ingat (ditambahkan di belakang 9 kartu topik zat) ═══
const kartu = [
  ['Zat', 'Segala sesuatu yang punya massa dan menempati ruang.'],
  ['Mudah dimampatkan', 'Hanya gas, karena partikelnya berjauhan.'],
  ['Difusi', 'Menyebarnya partikel sendiri, misalnya bau masakan.'],
  ['Massa saat wujud berubah', 'Tetap, karena jumlah partikelnya tetap.'],
  ['Kenapa es mengapung?', 'Partikel es tersusun berongga, jadi lebih renggang daripada air.'],
  ['Menyerap kalor', 'Mencair, menguap, menyublim.'],
  ['Melepas kalor', 'Membeku, mengembun, mengkristal.'],
  ['Menguap atau mendidih?', 'Menguap di permukaan pada suhu berapa pun. Mendidih di seluruh bagian pada titik didih.'],
  ['Bagian datar pada grafik', 'Wujudnya sedang berubah. Suhunya tetap walaupun dipanaskan.'],
  ['Titik leleh dan didih air', '0 °C dan 100 °C di permukaan laut.'],
  ['Tanda perubahan kimia', 'Warna, gas, suhu, endapan, atau bau yang baru.'],
  ['Air mendidih', 'Perubahan fisika. Gelembungnya uap air, zat yang sama.'],
  ['Kekekalan massa', 'Dalam wadah tertutup, massa sebelum dan sesudah selalu sama.'],
  ['Besi berkarat', 'Massanya bertambah karena mengikat oksigen dan air.'],
  ['Mempercepat pelarutan', 'Air lebih panas, butiran lebih halus, dan diaduk.'],
  ['Mencari massa', 'm = ρ × V. Contoh: 0,9 × 500 = 450 g minyak.'],
  ['Mencari volume', 'V = m / ρ. Contoh: 79 / 7,9 = 10 cm³ besi.'],
  ['Volume benda tak beraturan', 'Volume akhir dikurangi volume awal di gelas ukur.'],
  ['1 mL', 'Sama dengan 1 cm³.'],
  ['Kenapa kapal terapung?', 'Rongganya berisi udara, jadi massa jenis rata-ratanya lebih kecil dari air.'],
  ['Lapisan cairan', 'Yang massa jenisnya paling besar berada paling bawah.']
];

// ═══ Tanya Bot ═══
const tanya = [
  { tanya: 'Api itu zat apa bukan?', alur: [
    { bot: 'Api terdiri dari gas yang sangat panas dan cahaya. Gasnya punya massa?', opsi: ['Punya', 'Tidak'], ya: 'Jadi bagian gasnya zat.', tidak: 'Semua gas punya massa, walaupun ringan.' },
    { bot: 'Cahayanya punya massa?', opsi: ['Tidak', 'Punya'], ya: 'Jadi bagian ini bukan zat.', tidak: 'Cahaya tidak bisa ditimbang.' }
  ], tutup: 'Api adalah peristiwa: gas panas yang bereaksi sambil memancarkan cahaya. Gasnya zat, cahayanya bukan.' },
  { tanya: 'Kalau partikelnya bergerak, kenapa meja diam?', alur: [
    { bot: 'Partikel meja bergetar ke segala arah. Kalau semuanya ke arah yang berbeda, mejanya…', opsi: ['Tetap di tempat', 'Bergeser'], ya: 'Gerakannya saling meniadakan.', tidak: 'Untuk bergeser, semuanya harus bergerak ke arah yang sama.' }
  ], tutup: 'Tiap partikel hanya bergetar sedikit di tempatnya. Terlalu kecil untuk dilihat, tetapi terasa sebagai suhu.' },
  { tanya: 'Kenapa suhu es berhenti di 0 °C padahal dipanaskan?', alur: [
    { bot: 'Supaya es menjadi air, partikelnya harus…', opsi: ['Lepas dari susunannya', 'Diam'], ya: 'Itu perlu energi.', tidak: 'Kalau diam, es tetap menjadi es.' },
    { bot: 'Energi dari api habis untuk melepas susunan itu. Yang tersisa untuk menaikkan suhu…', opsi: ['Tidak ada', 'Banyak'], ya: 'Karena itu suhunya mogok.', tidak: 'Selama masih ada es, energinya terpakai untuk melelehkannya.' }
  ], tutup: 'Kalornya dipakai untuk mengubah wujud. Sesudah semua es menjadi air, suhunya naik lagi.' },
  { tanya: 'Garam larut itu fisika atau kimia?', alur: [
    { bot: 'Air garam dijemur sampai kering. Yang tertinggal…', opsi: ['Garam', 'Tidak ada'], ya: 'Zatnya kembali.', tidak: 'Coba ingat tambak garam.' },
    { bot: 'Jadi saat larut, apakah terbentuk zat baru?', opsi: ['Tidak', 'Ya'], ya: 'Berarti perubahan fisika.', tidak: 'Rasanya masih asin, garamnya masih ada.' }
  ], tutup: 'Fisika. Garamnya hanya tersebar sangat halus di antara partikel air.' },
  { tanya: 'Kenapa memasak nasi termasuk kimia?', alur: [
    { bot: 'Nasi yang sudah matang didinginkan. Bisa kembali menjadi beras mentah?', opsi: ['Tidak', 'Bisa'], ya: 'Zat di dalamnya sudah berubah.', tidak: 'Coba keringkan nasi. Hasilnya bukan beras mentah.' }
  ], tutup: 'Patinya berubah oleh air dan panas sehingga sifatnya berbeda. Beras yang hanya dicuci termasuk perubahan fisika.' },
  { tanya: 'Kayu dibakar jadi ringan, kok massa disebut kekal?', alur: [
    { bot: 'Selain abu, apa lagi yang keluar dari kayu terbakar?', opsi: ['Asap dan gas', 'Tidak ada'], ya: 'Dan itu tidak ikut ditimbang.', tidak: 'Lihat ke atas apinya.' },
    { bot: 'Kalau semua asap dan gasnya ikut ditimbang, massanya…', opsi: ['Sama dengan semula', 'Tetap lebih kecil'], ya: 'Itulah kekekalan massa.', tidak: 'Partikelnya tidak ada yang musnah.' }
  ], tutup: 'Massanya tidak hilang, hanya pindah ke udara. Hitung juga oksigen yang diambil dari udara, dan jumlahnya pas.' },
  { tanya: 'Satuan mL dan cm³ kok bisa sama?', alur: [
    { bot: 'Kotak 1 cm × 1 cm × 1 cm diisi air. Airnya kira-kira…', opsi: ['20 tetes, 1 mL', '1 L'], ya: 'Jadi 1 cm³ sama dengan 1 mL.', tidak: '1 L itu kotak 10 cm × 10 cm × 10 cm.' }
  ], tutup: '1 mL = 1 cm³, dan 1 L = 1.000 cm³ = 1 dm³.' },
  { tanya: 'Massa jenis bertambah kalau bendanya besar?', alur: [
    { bot: 'Satu gelas air 200 g, volumenya 200 cm³. Massa jenisnya…', opsi: ['1 g/cm³', '200 g/cm³'], ya: 'Betul, 200 dibagi 200.', tidak: 'Massa dibagi volume.' },
    { bot: 'Satu ember air 10.000 g, volumenya 10.000 cm³. Massa jenisnya…', opsi: ['1 g/cm³', '10.000 g/cm³'], ya: 'Sama saja.', tidak: 'Bagi lagi massanya dengan volumenya.' }
  ], tutup: 'Tidak. Massa dan volumenya naik bersama, jadi hasil baginya tetap.' },
  { tanya: 'Rumus massa jenis selalu tertukar. Caranya?', alur: [
    { bot: 'Satuannya g/cm³. Artinya gram…', opsi: ['dibagi cm³', 'dikali cm³'], ya: 'Jadi massa dibagi volume.', tidak: 'Garis miringnya berarti dibagi, dan ditulis sebagai pecahan.' }
  ], tutup: 'Lihat satuannya. Gram di atas, cm³ di bawah. Jadi ρ = m / V.' },
  { tanya: 'Kenapa orang mudah mengapung di laut?', alur: [
    { bot: 'Air laut mengandung garam. Massa jenisnya dibanding air tawar…', opsi: ['Lebih besar', 'Lebih kecil'], ya: 'Sekitar 1,03 g/cm³.', tidak: 'Garam menambah massa pada volume yang hampir sama.' },
    { bot: 'Tubuh kita sekitar 0,98 g/cm³. Di air laut kita…', opsi: ['Lebih mudah terapung', 'Lebih mudah tenggelam'], ya: 'Selisihnya lebih besar.', tidak: 'Makin rapat cairannya, makin mudah benda terapung.' }
  ], tutup: 'Air laut lebih rapat, jadi lebih kuat menopang tubuh. Tetap berenang dengan pendamping, karena arusnya kuat.' }
];

export default {
  id: 'ipa7-2', pertemuan: [P1, P2, P3, P4, P5, P6, P7, P8], cekAwal, cekAkhir, kartu, tanya,
  alat: { Pilah, ModelPartikel, EsMeleleh, EnamPerubahan, GrafikPanas, TimbangReaksi, ApungTenggelam, CelupBenda }
};
