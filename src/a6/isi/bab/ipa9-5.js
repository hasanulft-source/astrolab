// IPA IX, Bab 5: Listrik, Magnet, dan Energi Alternatif. Isi permanen untuk siswa: materi sembilan pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
import { AliranArus, DuaMuatan, Elektromagnet, GosokBalon, LampuRangkai, MedanKompas, OhmLampu, PanelSurya, TagihanListrik, Trafo } from '../../alat/listrik';
import { Pilah } from '../../alat/ukur';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, ingat, isi, lab, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const bukan = (r, buat, tolak) => { let x; do x = buat(r); while (tolak(x)); return x; };

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 11, tujuan: ['Menjelaskan cara benda menjadi bermuatan listrik', 'Meramal tarikan, tolakan, dan pengaruh jarak'],
  langkah: [
    langkah('Rambut yang berdiri',
      bicara(['box', 'Habis kugosok ke rambut, balonnya menempel di dinding. Rambutku ikut berdiri!', 'senang'], ['bot', 'Ada yang berpindah dari rambutmu ke balon. Kecil sekali, sampai tidak terlihat.']),
      cek('Yang berpindah itu adalah…', ['Elektron', 'Proton', 'Lem'], 'Elektron berada di bagian luar atom, jadi mudah berpindah.', 'Bagian atom mana yang letaknya paling luar?')),
    langkah('Dua jenis muatan',
      teks('Atom punya **proton** bermuatan positif dan **elektron** bermuatan negatif. Benda netral punya keduanya sama banyak.'),
      alat('GosokBalon', 'Gosok balonnya sampai enam kali.', { misi: { teks: 'Gosok enam kali. Perhatikan muatan keduanya.', hasil: 'Balon kelebihan elektron, rambut kekurangan. Jumlah yang berpindah sama.' } }),
      cek('Rambut menjadi positif karena…', ['Kehilangan elektron', 'Menerima proton', 'Menjadi panas'], 'Protonnya tetap. Elektronnya yang berkurang.', 'Proton terikat di inti atom.')),
    langkah('Tarik atau tolak?',
      banding(['Sejenis', 'petrol', '+ dengan +', '− dengan −', 'Saling **menolak**'], ['Berbeda jenis', 'amber', '+ dengan −', 'Saling **menarik**']),
      cek('Helai rambut saling menjauh dan berdiri karena…', ['Semuanya bermuatan positif', 'Semuanya netral', 'Rambutnya basah'], 'Muatan sejenis saling menolak.', 'Muatan helai rambut sesudah digosok sama atau beda?')),
    langkah('Makin dekat makin kuat',
      alat('DuaMuatan', 'Atur jenis muatan dan jaraknya.', { misi: { tolak: true, d: 2, teks: 'Buat tolakan yang paling kuat.', hasil: 'Jarak 4 cm gayanya 9 mN, jarak 2 cm gayanya 36 mN. Jarak setengah, gaya empat kali.' } }),
      tabel([['Jarak', 'Gaya'], ['semula', '36 mN'], ['2 kali', '9 mN'], ['3 kali', '4 mN']]),
      cekAngka('Gaya antara dua muatan 100 mN. Jaraknya dibuat 2 kali semula. Berapa gayanya?', 25, 'mN', 'Jarak dua kali, gaya jadi seperempat.', 'Bagi dengan 2 × 2.', 'F = 100 / (2 × 2) = 25 mN')),
    langkah('Petir',
      teks('Di awan badai, butiran es saling bergesekan. Muatan negatif menumpuk di bawah awan, lalu melompat ke tanah sebagai **petir**.'),
      cekAngka('Guntur terdengar 6 s sesudah kilat. Kelajuan bunyi 340 m/s. Berapa meter jarak petirnya?', 2040, 'm', 'Kira-kira 2 km.', 'Kalikan kelajuan dengan waktu.', 's = v × t\ns = 340 × 6 = 2.040 m'),
      awas('Saat ada petir, masuk ke bangunan atau mobil. Jauhi pohon tinggi, tanah lapang, dan air.')),
    langkah('Ringkasan',
      catat('Menggosok memindahkan **elektron**, bukan proton.', 'Kelebihan elektron: negatif. Kekurangan elektron: positif.', 'Sejenis tolak-menolak, berbeda jenis tarik-menarik.', 'Jarak 2 kali, gaya jadi 1/4.'))
  ],
  latihan: [
    pg('p1a', 1, 'Penggaris plastik digosok dengan kain wol lalu bermuatan negatif. Artinya penggaris…', ['Menerima elektron dari wol', 'Memberi elektron ke wol', 'Menerima proton dari wol', 'Kehilangan inti atom'], 'Kelebihan elektron membuatnya negatif.'),
    bs('p1b', 1, 'Dua balon yang sama-sama digosok ke rambut akan saling menolak.', true, 'Keduanya negatif.'),
    pasang('p1c', 1, 'Pasangkan keadaan dengan muatannya.', [['Kelebihan elektron', 'Negatif'], ['Kekurangan elektron', 'Positif'], ['Proton dan elektron sama', 'Netral']], 'Bandingkan banyak elektron dengan protonnya.'),
    pg('p1d', 2, 'Bola A menolak B. Bola B menarik C. Kalau A positif, C bermuatan…', ['Negatif', 'Positif', 'Netral saja', 'Tidak bisa berinteraksi'], 'A menolak B, jadi B positif. B menarik C yang bermuatan, jadi C negatif.'),
    isi('p1e', 2, 'Gaya antara dua muatan 72 mN. Jaraknya dibuat 3 kali semula. Berapa gayanya?', 8, 'mN', ['cm', 'C'], 'F = 72 / (3 × 3) = 8 mN'),
    isi('p1f', 2, 'Gaya tolak dua bola 5 mN pada jarak 8 cm. Berapa gayanya pada jarak 4 cm?', 20, 'mN', ['cm', 'C'], 'Jaraknya setengah, jadi gayanya 2 × 2 kali.\nF = 5 × 2 × 2 = 20 mN'),
    isi('p1g', 1, 'Guntur terdengar 5 s sesudah kilat. Kelajuan bunyi 340 m/s. Berapa jarak petirnya?', 1700, 'm', ['s', 'm/s'], 's = v × t\ns = 340 × 5 = 1.700 m'),
    semua('p1h', 1, 'Pilih semua contoh listrik statis.', ['Rambut tertarik sisir plastik', 'Petir', 'Debu menempel di layar'], ['Lampu senter menyala'], 'Lampu senter memakai arus yang mengalir terus.'),
    urut('p1i', 2, 'Urutkan terjadinya petir.', ['Butiran es di awan bergesekan', 'Muatan negatif menumpuk di bawah awan', 'Permukaan tanah menjadi positif', 'Muatan melompat sebagai kilat'], 'Lompatan terjadi saat beda muatannya sudah sangat besar.'),
    pg('p1j', 2, 'Saat hujan petir di lapangan bola, tindakan yang paling aman adalah…', ['Masuk ke gedung sekolah', 'Berteduh di bawah pohon', 'Berbaring di tengah lapangan', 'Memegang tiang gawang'], 'Bangunan dengan penangkal petir menyalurkan muatannya ke tanah.'),
    pg('p1k', 3, 'Balon bermuatan negatif menempel di dinding yang netral, karena…', ['Muatan positif di dinding tertarik mendekat ke permukaan', 'Dindingnya bermuatan negatif', 'Balon lebih ringan daripada udara', 'Dindingnya memberi proton'], 'Muatan di dinding bergeser sedikit. Yang dekat dengan balon menjadi positif, jadi balonnya tertarik.'),
    baru('p1l', 1, r => { const t = bukan(r, r => r(2, 15), t => [5, 6].includes(t)); return isi('p1l', 1, `Guntur terdengar ${t} s sesudah kilat. Kelajuan bunyi 340 m/s. Berapa jarak petirnya?`, 340 * t, 'm', ['s', 'm/s'], `s = v × t\ns = 340 × ${t} = ${angka(340 * t)} m`); }),
    baru('p1m', 2, r => { const { k, f } = bukan(r, r => ({ k: r(2, 5), f: r(2, 20) }), ({ k, f }) => (k === 3 && f === 8) || (k === 2 && f === 25) || (k === 4 && f === 3)); return isi('p1m', 2, `Gaya antara dua muatan ${k * k * f} mN. Jaraknya dibuat ${k} kali semula. Berapa gayanya?`, f, 'mN', ['cm', 'C'], `F = ${k * k * f} / (${k} × ${k}) = ${f} mN`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 11, tujuan: ['Menjelaskan arus dan tegangan listrik', 'Menghitung kuat arus dan memasang alat ukurnya'],
  langkah: [
    langkah('Senter yang mogok',
      bicara(['box', 'Baterainya baru, lampunya bagus, tetapi senterku tetap mati.', 'sedih'], ['bot', 'Coba lihat jalurnya. Listrik hanya mengalir kalau jalurnya tertutup dan utuh.']),
      cek('Sakelar yang terbuka membuat lampu mati karena…', ['Jalurnya terputus', 'Baterainya habis', 'Lampunya putus'], 'Muatan butuh jalur yang tersambung dari kutub ke kutub.', 'Apa yang terjadi pada jalur saat sakelar dibuka?')),
    langkah('Arus listrik',
      rumus('I = Q / t', ['I', 'kuat arus', 'A'], ['Q', 'muatan yang lewat', 'C'], ['t', 'waktu', 's']),
      alat('AliranArus', 'Atur muatan dan waktunya.', { misi: { I: 3, teks: 'Buat arusnya 3 A.', hasil: 'Arus 3 A berarti 3 coulomb muatan lewat tiap detik.' } }),
      ingat('Arus ditulis mengalir dari kutub positif ke negatif. Elektronnya sendiri bergerak ke arah sebaliknya.')),
    langkah('Contoh',
      contoh('Pengisi daya HP', 'Dalam 2 menit, muatan 240 C mengalir ke HP. Berapa kuat arusnya?', [['t = 2 × 60', 't = 120 s', 'Waktu harus dalam sekon.'], ['I = Q / t', 'I = 240 / 120 = 2 A']], '2 A'),
      cekAngka('Muatan 45 C lewat dalam 30 s. Berapa kuat arusnya?', 1.5, 'A', '1,5 coulomb tiap sekon.', 'Bagi muatan dengan waktu.', 'I = Q / t\nI = 45 / 30 = 1,5 A')),
    langkah('Tegangan, si pendorong',
      teks('**Tegangan** adalah beda tenaga dorong antara dua titik. Satuannya volt (V). Seperti air, makin tinggi menaranya makin kuat dorongannya.'),
      tabel([['Sumber', 'Tegangan'], ['Baterai AA', '1,5 V'], ['Aki motor', '12 V'], ['Stopkontak rumah', '220 V']]),
      cekAngka('Empat baterai AA disusun berderet. Berapa volt seluruhnya?', 6, 'V', 'Tegangan baterai yang berderet dijumlahkan.', 'Jumlahkan 1,5 V empat kali.', 'V = 4 × 1,5 = 6 V')),
    langkah('Mengukur',
      banding(['Amperemeter', 'petrol', 'Mengukur arus', 'Dipasang **seri**, di jalurnya'], ['Voltmeter', 'amber', 'Mengukur tegangan', 'Dipasang **paralel**, menjepit lampu']),
      rumus('hasil ukur = (skala ditunjuk / skala maksimum) × batas ukur'),
      cekAngka('Jarum amperemeter menunjuk 30 dari skala 50. Batas ukurnya 5 A. Berapa arusnya?', 3, 'A', '30 dari 50 adalah 0,6 bagian.', 'Bagi 30 dengan 50, lalu kalikan batas ukurnya.', 'I = 30 / 50 × 5 = 3 A'),
      awas('Percobaan di sekolah dan di rumah hanya memakai baterai. Jangan menyentuh stopkontak. 220 V bisa mematikan.')),
    langkah('Ringkasan',
      lab('Pasang kabelnya sendiri, ukur arus dan tegangan lampu, lalu cari penyebab senter mati.'),
      catat('Arus mengalir hanya di rangkaian **tertutup**.', '**I = Q / t**, waktunya dalam sekon.', 'Baterai berderet: tegangannya dijumlahkan.', 'Amperemeter seri, voltmeter paralel.'))
  ],
  latihan: [
    isi('p2a', 1, 'Muatan 24 C lewat dalam 8 s. Berapa kuat arusnya?', 3, 'A', ['V', 'C'], 'I = Q / t\nI = 24 / 8 = 3 A'),
    isi('p2b', 2, 'Arus 0,5 A mengalir selama 4 menit. Berapa muatan yang lewat?', 120, 'C', ['A', 'V'], 't = 4 × 60 = 240 s\nQ = I × t\nQ = 0,5 × 240 = 120 C'),
    pasang('p2c', 1, 'Pasangkan besaran dengan satuannya.', [['Kuat arus', 'ampere'], ['Tegangan', 'volt'], ['Muatan', 'coulomb']], 'A, V, dan C.'),
    pg('p2d', 1, 'Untuk mengukur tegangan sebuah lampu, voltmeter dipasang…', ['Paralel dengan lampu', 'Seri dengan lampu', 'Menggantikan baterai', 'Di luar rangkaian'], 'Kedua ujungnya menjepit lampu.'),
    isi('p2e', 1, 'Mainan memakai 3 baterai AA berderet, masing-masing 1,5 V. Berapa tegangan seluruhnya?', 4.5, 'V', ['A', 'C'], 'V = 3 × 1,5 = 4,5 V'),
    isi('p2f', 2, 'Jarum voltmeter menunjuk 40 dari skala 100. Batas ukurnya 15 V. Berapa tegangannya?', 6, 'V', ['A', 'C'], 'V = 40 / 100 × 15 = 6 V'),
    bs('p2g', 1, 'Lampu tetap menyala walaupun salah satu kabelnya lepas dari baterai.', false, 'Rangkaiannya terbuka, jadi arusnya berhenti.'),
    pg('p2h', 1, 'Benda yang bisa menyambung jalur listrik adalah…', ['Paku besi', 'Sedotan plastik', 'Pensil kayu utuh dari samping', 'Karet gelang'], 'Logam termasuk konduktor. Elektronnya mudah bergerak.'),
    isi('p2i', 2, 'Baterai HP menyimpan muatan 14.400 C dan dipakai dengan arus 0,5 A. Berapa jam tahannya?', 8, 'jam', ['s', 'menit'], 't = Q / I\nt = 14.400 / 0,5 = 28.800 s\nt = 28.800 / 3.600 = 8 jam'),
    urut('p2j', 1, 'Urutkan langkah merangkai lampu dengan aman.', ['Pasang lampu dan sakelar terbuka', 'Sambungkan kabel ke baterai', 'Periksa sambungannya', 'Tutup sakelar'], 'Sakelar ditutup paling akhir.'),
    pg('p2k', 3, 'Data muatan yang lewat dicatat tiap 10 s. Pada selang waktu mana arusnya paling besar?', ['10–20 s', '0–10 s', '20–30 s', 'Semuanya sama'], 'Pertambahan muatannya 20 C, 35 C, dan 15 C. Yang terbesar pada 10–20 s.', { tabel: [['Waktu (s)', 'Muatan total (C)'], ['0', '0'], ['10', '20'], ['20', '55'], ['30', '70']], tabelPolos: true }),
    baru('p2l', 1, r => { const { I, t } = bukan(r, r => ({ I: r(1, 12) / 2, t: r(2, 20) * 2 }), ({ I, t }) => (I === 3 && t === 8) || (I === 1.5 && t === 30)); return isi('p2l', 1, `Muatan ${angka(I * t)} C lewat dalam ${t} s. Berapa kuat arusnya?`, I, 'A', ['V', 'C'], `I = Q / t\nI = ${angka(I * t)} / ${t} = ${angka(I)} A`); }),
    baru('p2m', 2, r => { const { I, m } = bukan(r, r => ({ I: r(1, 8) / 4, m: r(2, 10) }), ({ I, m }) => I === .5 && m === 4); return isi('p2m', 2, `Arus ${angka(I)} A mengalir selama ${m} menit. Berapa muatan yang lewat?`, I * m * 60, 'C', ['A', 'V'], `t = ${m} × 60 = ${m * 60} s\nQ = I × t\nQ = ${angka(I)} × ${m * 60} = ${angka(I * m * 60)} C`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 11, tujuan: ['Menjelaskan hubungan tegangan, arus, dan hambatan', 'Memakai hukum Ohm'],
  langkah: [
    langkah('Lampu senter yang redup',
      bicara(['box', 'Lampunya kuganti dengan yang bentuknya sama. Kok jadi redup?', 'sedih'], ['bot', 'Bentuknya sama, hambatannya belum tentu. Kita ukur.']),
      teks('**Hambatan** membuat arus sulit lewat. Satuannya ohm (Ω).')),
    langkah('Mencari polanya',
      tabel([['Tegangan (V)', 'Arus (A)', 'V / I'], ['2', '0,1', '20'], ['4', '0,2', '20'], ['6', '0,3', '20']]),
      cek('Tegangan dinaikkan dua kali, arusnya…', ['Menjadi dua kali', 'Tetap', 'Menjadi setengah'], 'Hasil baginya selalu 20. Itulah hambatannya.', 'Bandingkan baris 2 V dengan 4 V.')),
    langkah('Hukum Ohm',
      rumus('V = I × R', ['V', 'tegangan', 'V'], ['I', 'kuat arus', 'A'], ['R', 'hambatan', 'Ω']),
      alat('OhmLampu', 'Ubah tegangan dan hambatannya.', { misi: { I: .5, V: 12, teks: 'Pakai tegangan 12 V dan buat arusnya 0,5 A.', hasil: 'Hambatannya 24 Ω, karena 12 / 24 = 0,5.' } })),
    langkah('Contoh',
      contoh('Lampu sepeda', 'Lampu dengan hambatan 15 Ω dipasang pada 6 V. Berapa arusnya?', [['V = I × R', 'I = V / R', 'Yang dicari I.'], ['I = V / R', 'I = 6 / 15 = 0,4 A']], '0,4 A'),
      cekAngka('Arus pada kipas kecil 0,2 A saat dipasang pada 9 V. Berapa hambatannya?', 45, 'Ω', 'Hambatannya besar, jadi arusnya kecil.', 'R = V / I.', 'R = V / I\nR = 9 / 0,2 = 45 Ω')),
    langkah('Hambatan kawat',
      tabel([['Kawatnya', 'Hambatannya'], ['Lebih panjang', 'lebih besar'], ['Lebih tebal', 'lebih kecil'], ['Tembaga', 'kecil, dipakai untuk kabel'], ['Nikrom', 'besar, dipakai untuk pemanas']]),
      cek('Kabel AC dibuat lebih tebal daripada kabel lampu, karena…', ['Arusnya lebih besar', 'Warnanya lebih bagus', 'AC lebih berat'], 'Kabel tipis akan panas kalau dilewati arus besar.', 'Alat mana yang memakai arus lebih besar?')),
    langkah('Kenapa tangan basah berbahaya?',
      teks('Kulit kering punya hambatan besar. Kulit basah hambatannya turun jauh, sehingga arusnya naik.'),
      cek('Tegangannya sama, hambatan tubuh turun menjadi 1/10. Arusnya…', ['Naik 10 kali', 'Turun 10 kali', 'Tetap'], 'Itu sebabnya jangan menyentuh alat listrik dengan tangan basah.', 'Pakai I = V / R.'),
      awas('Matikan sakelar dan keringkan tangan sebelum menyentuh steker.')),
    langkah('Ringkasan',
      lab('Tambah baterai satu per satu, baca arusnya, lalu temukan hubungannya.'),
      catat('**V = I × R**', 'Hambatan tetap: arus sebanding dengan tegangan.', 'Tegangan tetap: hambatan makin besar, arus makin kecil.', 'Kawat panjang hambatannya besar, kawat tebal hambatannya kecil.'))
  ],
  latihan: [
    isi('p3a', 1, 'Hambatan 8 Ω dialiri arus 1,5 A. Berapa tegangannya?', 12, 'V', ['A', 'Ω'], 'V = I × R\nV = 1,5 × 8 = 12 V'),
    isi('p3b', 1, 'Hambatan 30 Ω dipasang pada 9 V. Berapa kuat arusnya?', .3, 'A', ['V', 'Ω'], 'I = V / R\nI = 9 / 30 = 0,3 A'),
    isi('p3c', 1, 'Setrika dipasang pada 220 V dan arusnya 2 A. Berapa hambatannya?', 110, 'Ω', ['A', 'V'], 'R = V / I\nR = 220 / 2 = 110 Ω'),
    pg('p3d', 1, 'Tegangannya tetap, hambatannya dibuat dua kali. Arusnya menjadi…', ['Setengah', 'Dua kali', 'Empat kali', 'Tetap'], 'I = V / R. Pembaginya dua kali lebih besar.'),
    isi('p3e', 2, 'Arus sebuah hambatan 0,25 A pada 5 V. Berapa arusnya kalau tegangannya 12 V?', .6, 'A', ['V', 'Ω'], 'R = 5 / 0,25 = 20 Ω\nI = 12 / 20 = 0,6 A'),
    pg('p3f', 2, 'Data tiga kawat pada tegangan yang sama. Kawat dengan hambatan terbesar…', ['Q', 'P', 'R', 'Ketiganya sama'], 'Tegangannya sama, jadi arus terkecil berarti hambatan terbesar.', { tabel: [['Kawat', 'Arus (A)'], ['P', '0,8'], ['Q', '0,2'], ['R', '0,5']], tabelPolos: true }),
    semua('p3g', 1, 'Pilih semua yang membuat hambatan kawat lebih besar.', ['Kawatnya diperpanjang', 'Kawatnya dibuat lebih tipis', 'Tembaga diganti nikrom'], ['Kawatnya dibuat lebih tebal'], 'Kawat tebal memberi jalan yang lebih lebar.'),
    bs('p3h', 1, 'Pada kawat yang sama, tegangan 3 kali lebih besar membuat arusnya 3 kali lebih besar.', true, 'Hambatannya tetap, jadi arus sebanding dengan tegangan.'),
    pasang('p3i', 1, 'Pasangkan yang dicari dengan bentuk rumusnya.', [['Tegangan', 'I × R'], ['Kuat arus', 'V / R'], ['Hambatan', 'V / I']], 'Semuanya berasal dari V = I × R.'),
    pg('p3j', 2, 'Grafik arus terhadap tegangan dari sebuah hambatan berupa garis lurus lewat titik nol. Artinya…', ['Hambatannya tetap', 'Hambatannya terus naik', 'Tegangannya tetap', 'Arusnya selalu nol'], 'Hasil bagi tegangan dan arusnya sama di setiap titik.'),
    pg('p3k', 3, 'Lampu pijar diukur pada dua tegangan. Kesimpulan yang tepat…', ['Hambatannya naik saat filamennya makin panas', 'Hambatannya tetap 10 Ω', 'Hambatannya turun saat panas', 'Hukum Ohm tidak punya satuan'], 'Pada 2 V hambatannya 2 / 0,2 = 10 Ω. Pada 12 V hambatannya 12 / 0,6 = 20 Ω.', { tabel: [['Tegangan (V)', 'Arus (A)'], ['2', '0,2'], ['12', '0,6']], tabelPolos: true }),
    baru('p3l', 1, r => { const { I, R } = bukan(r, r => ({ I: r(1, 12) / 4, R: r(1, 15) * 4 }), ({ I, R }) => (I === 1.5 && R === 8)); return isi('p3l', 1, `Hambatan ${R} Ω dialiri arus ${angka(I)} A. Berapa tegangannya?`, I * R, 'V', ['A', 'Ω'], `V = I × R\nV = ${angka(I)} × ${R} = ${angka(I * R)} V`); }),
    baru('p3m', 2, r => { const { R, a, b } = bukan(r, r => ({ R: r(1, 10) * 5, a: r(1, 5), b: r(6, 14) }), ({ R, a, b }) => (R === 20 && b === 12) || (a * 100) % R || (b * 100) % R); return isi('p3m', 2, `Arus sebuah hambatan ${angka(a / R)} A pada ${a} V. Berapa arusnya kalau tegangannya ${b} V?`, +(b / R).toFixed(4), 'A', ['V', 'Ω'], `R = ${a} / ${angka(a / R)} = ${R} Ω\nI = ${b} / ${R} = ${angka(b / R)} A`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 11, tujuan: ['Menjelaskan sifat rangkaian seri', 'Menghitung hambatan, arus, dan tegangan rangkaian seri'],
  langkah: [
    langkah('Lampu hias yang mati semua',
      bicara(['box', 'Satu lampu hias putus, dua puluh lampu lain ikut mati. Kompak sekali.', 'sedih'], ['bot', 'Bukan kompak. Mereka memakai satu jalur yang sama.']),
      cek('Kalau jalurnya hanya satu dan putus di satu titik, arusnya…', ['Berhenti di semua lampu', 'Berhenti di satu lampu', 'Mencari jalur lain'], 'Tidak ada jalur lain.', 'Berapa banyak jalurnya?')),
    langkah('Rangkaian seri',
      teks('Pada rangkaian **seri**, semua alat berderet di satu jalur.'),
      alat('LampuRangkai', 'Baterainya 6 V, tiap lampu 10 Ω. Tambah lampunya, lalu coba lepas satu.', { jenis: 'seri', misi: { n: 3, teks: 'Pasang 3 lampu. Perhatikan terangnya.', hasil: 'Tegangannya terbagi, masing-masing 2 V. Makin banyak lampu, makin redup.' } }),
      cek('Arus di lampu pertama dibanding lampu ketiga…', ['Sama besar', 'Lebih besar', 'Lebih kecil'], 'Arus tidak habis dipakai. Yang masuk sama dengan yang keluar.', 'Muatan yang lewat jalurnya satu.')),
    langkah('Rumusnya',
      rumus('R = R₁ + R₂ + R₃', ['R', 'hambatan pengganti', 'Ω']),
      rumus('V = V₁ + V₂ + V₃', ['V', 'tegangan sumber', 'V']),
      cekAngka('Hambatan 5 Ω, 7 Ω, dan 8 Ω disusun seri. Berapa hambatan penggantinya?', 20, 'Ω', 'Pada rangkaian seri tinggal dijumlahkan.', 'Jumlahkan ketiganya.', 'R = 5 + 7 + 8 = 20 Ω')),
    langkah('Contoh lengkap',
      contoh('Dua lampu seri', 'Lampu 4 Ω dan 8 Ω disusun seri pada 6 V. Berapa tegangan lampu 8 Ω?', [['R = R₁ + R₂', 'R = 4 + 8 = 12 Ω'], ['I = V / R', 'I = 6 / 12 = 0,5 A', 'Arus ini sama di kedua lampu.'], ['V₂ = I × R₂', 'V₂ = 0,5 × 8 = 4 V']], '4 V'),
      cekAngka('Pada rangkaian itu, berapa tegangan lampu 4 Ω?', 2, 'V', '2 V + 4 V = 6 V. Cocok dengan baterainya.', 'Kalikan arusnya dengan 4 Ω.', 'V₁ = 0,5 × 4 = 2 V')),
    langkah('Dipakai di mana?',
      cekLain({ ...semua('', 1, 'Pilih semua yang memang harus disusun seri.', ['Sakelar dengan lampunya', 'Sekering dengan alatnya', 'Baterai di dalam senter'], ['Lampu kamar dengan lampu dapur'], 'Lampu kamar dan dapur harus bisa dinyalakan sendiri-sendiri.'), ya: 'Sekering dan sakelar memutus seluruh jalur alatnya.', tidak: 'Lampu di rumah tidak boleh saling memengaruhi.' })),
    langkah('Ringkasan',
      lab('Susun lampu di satu jalur, ukur tegangannya, lalu lepas satu.'),
      catat('Seri: satu jalur, **arus sama**, tegangan terbagi.', '**R = R₁ + R₂ + …**', 'Makin banyak lampu, makin redup.', 'Satu putus, semuanya mati.'))
  ],
  latihan: [
    isi('p4a', 1, 'Hambatan 6 Ω, 9 Ω, dan 15 Ω disusun seri. Berapa hambatan penggantinya?', 30, 'Ω', ['V', 'A'], 'R = 6 + 9 + 15 = 30 Ω'),
    isi('p4b', 2, 'Hambatan 10 Ω dan 14 Ω disusun seri pada 12 V. Berapa arusnya?', .5, 'A', ['V', 'Ω'], 'R = 10 + 14 = 24 Ω\nI = 12 / 24 = 0,5 A'),
    isi('p4c', 2, 'Hambatan 3 Ω dan 6 Ω disusun seri. Arusnya 2 A. Berapa tegangan sumbernya?', 18, 'V', ['A', 'Ω'], 'R = 3 + 6 = 9 Ω\nV = 2 × 9 = 18 V'),
    pg('p4d', 1, 'Tiga lampu yang sama disusun seri pada 9 V. Tegangan tiap lampu…', ['3 V', '9 V', '27 V', '6 V'], 'V = 9 / 3 = 3 V'),
    bs('p4e', 1, 'Pada rangkaian seri, arus di dekat kutub positif lebih besar daripada di dekat kutub negatif.', false, 'Arusnya sama di setiap titik.'),
    pg('p4f', 1, 'Dua lampu seri menyala. Satu lampu dilepas. Lampu yang lain…', ['Mati', 'Lebih terang', 'Tetap', 'Berkedip'], 'Jalurnya terputus.'),
    isi('p4g', 2, 'Dua hambatan disusun seri. Hambatan penggantinya 50 Ω, salah satunya 18 Ω. Berapa yang satunya?', 32, 'Ω', ['V', 'A'], 'R₂ = 50 − 18 = 32 Ω'),
    pg('p4h', 2, 'Hambatan 2 Ω dan 10 Ω disusun seri. Tegangan yang lebih besar ada di…', ['Hambatan 10 Ω', 'Hambatan 2 Ω', 'Sama besar', 'Tidak ada tegangan'], 'Arusnya sama. Dari V = I × R, hambatan besar mendapat tegangan besar.'),
    pasang('p4i', 1, 'Pasangkan besaran rangkaian seri dengan sifatnya.', [['Kuat arus', 'Sama di semua tempat'], ['Tegangan', 'Terbagi'], ['Hambatan', 'Dijumlahkan']], 'Hanya ada satu jalur.'),
    urut('p4j', 2, 'Urutkan cara mencari tegangan salah satu hambatan seri.', ['Jumlahkan semua hambatan', 'Hitung arus dengan I = V / R', 'Kalikan arus dengan hambatan yang ditanyakan'], 'Arusnya harus ditemukan lebih dulu.'),
    isi('p4k', 3, 'Lampu 3 V dengan hambatan 6 Ω akan dipasang pada baterai 9 V. Berapa hambatan yang harus ditambahkan seri supaya lampunya aman?', 12, 'Ω', ['V', 'A'], 'I = 3 / 6 = 0,5 A\nR = 9 / 0,5 = 18 Ω\nR tambahan = 18 − 6 = 12 Ω'),
    baru('p4l', 1, r => { const [a, b, c] = bukan(r, r => [r(2, 20), r(2, 20), r(2, 20)], L => (L.includes(7) && L.includes(11)) || ['6,9,15', '5,7,8'].includes([...L].sort((x, y) => x - y).join())); return isi('p4l', 1, `Hambatan ${a} Ω, ${b} Ω, dan ${c} Ω disusun seri. Berapa hambatan penggantinya?`, a + b + c, 'Ω', ['V', 'A'], `R = ${a} + ${b} + ${c} = ${a + b + c} Ω`); }),
    baru('p4m', 2, r => { const { a, b, I } = bukan(r, r => ({ a: r(2, 20), b: r(2, 20), I: r(1, 6) / 2 }), ({ a, b, I }) => I === .5 && ['10,14', '14,10', '7,11', '11,7'].includes(`${a},${b}`)); return isi('p4m', 2, `Hambatan ${a} Ω dan ${b} Ω disusun seri pada ${angka((a + b) * I)} V. Berapa arusnya?`, I, 'A', ['V', 'Ω'], `R = ${a} + ${b} = ${a + b} Ω\nI = ${angka((a + b) * I)} / ${a + b} = ${angka(I)} A`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 12, tujuan: ['Menjelaskan sifat rangkaian paralel', 'Menghitung arus cabang dan hambatan pengganti'],
  langkah: [
    langkah('Lampu dapur mati, kamar menyala',
      bicara(['bot', 'Lampu dapur putus, tetapi kulkas dan TV tetap jalan. Kenapa?', 'biasa'], ['box', 'Berarti mereka punya jalur sendiri-sendiri!', 'senang']),
      teks('Pada rangkaian **paralel**, tiap alat berada di cabangnya sendiri.')),
    langkah('Coba lepas satu',
      alat('LampuRangkai', 'Baterainya 6 V, tiap lampu 10 Ω. Pasang tiga, lalu lepas satu.', { jenis: 'paralel', misi: { n: 3, lepas: true, teks: 'Pasang 3 lampu, lalu lepas satu.', hasil: 'Dua lampu lainnya tetap terang. Tiap lampu tetap mendapat 6 V.' } }),
      cek('Lampunya ditambah, arus dari baterai…', ['Bertambah', 'Berkurang', 'Tetap'], 'Tiap cabang meminta arusnya sendiri. Baterainya jadi lebih cepat habis.', 'Lihat arus baterai pada alat di atas.')),
    langkah('Arus cabang',
      rumus('I = I₁ + I₂ + I₃', ['I', 'arus dari sumber', 'A']),
      contoh('Dua cabang', 'Hambatan 6 Ω dan 12 Ω dipasang paralel pada 12 V. Berapa arus dari sumbernya?', [['I₁ = V / R₁', 'I₁ = 12 / 6 = 2 A'], ['I₂ = V / R₂', 'I₂ = 12 / 12 = 1 A'], ['I = I₁ + I₂', 'I = 2 + 1 = 3 A']], '3 A'),
      cek('Cabang yang hambatannya lebih kecil dilewati arus…', ['Lebih besar', 'Lebih kecil', 'Sama'], 'Jalannya lebih mudah dilewati.', 'Lihat cabang 6 Ω pada contoh.')),
    langkah('Hambatan pengganti',
      rumus('1 / R = 1 / R₁ + 1 / R₂', ['R', 'hambatan pengganti', 'Ω']),
      rumus('R = (R₁ × R₂) / (R₁ + R₂)'),
      contoh('Dua hambatan', 'Berapa hambatan pengganti 6 Ω paralel 12 Ω?', [['R = (R₁ × R₂) / (R₁ + R₂)', 'R = (6 × 12) / (6 + 12)', 'Bentuk singkat ini hanya untuk dua hambatan.'], ['R = 72 / 18', 'R = 4 Ω']], '4 Ω'),
      cekAngka('Hambatan 3 Ω dan 6 Ω dipasang paralel. Berapa hambatan penggantinya?', 2, 'Ω', 'Selalu lebih kecil daripada hambatan terkecilnya.', 'Kalikan keduanya, lalu bagi dengan jumlahnya.', 'R = (3 × 6) / (3 + 6) = 2 Ω')),
    langkah('Listrik di rumah',
      teks('Semua stopkontak di rumah terpasang paralel. Kalau terlalu banyak alat menumpuk di satu colokan, arusnya dijumlahkan dan kabelnya panas.'),
      cekAngka('Kabel sebuah terminal aman sampai 10 A. Rice cooker 2 A, setrika 2 A, dan dispenser 3 A sudah menyala. Berapa ampere lagi yang masih aman?', 3, 'A', 'Lebih dari itu kabelnya bisa meleleh.', 'Jumlahkan dulu arus yang sudah terpakai.', 'I = 2 + 2 + 3 = 7 A\nsisa = 10 − 7 = 3 A'),
      awas('Jangan menumpuk colokan. Banyak kebakaran rumah berawal dari kabel yang terlalu panas.')),
    langkah('Seri atau paralel?',
      banding(['Seri', 'petrol', 'Arus sama', 'Tegangan terbagi', 'Satu putus, semua mati'], ['Paralel', 'amber', 'Tegangan sama', 'Arus terbagi', 'Satu putus, yang lain menyala'])),
    langkah('Ringkasan',
      lab('Beri tiap lampu jalurnya sendiri, lalu bandingkan arusnya.'),
      catat('Paralel: banyak cabang, **tegangan sama**, arus terbagi.', '**I = I₁ + I₂ + …**', 'Dua hambatan: **R = (R₁ × R₂) / (R₁ + R₂)**.', 'Hambatan pengganti selalu lebih kecil daripada yang terkecil.'))
  ],
  latihan: [
    isi('p5a', 1, 'Tiga cabang paralel dilewati arus 0,5 A, 1,5 A, dan 2 A. Berapa arus dari sumbernya?', 4, 'A', ['V', 'Ω'], 'I = 0,5 + 1,5 + 2 = 4 A'),
    isi('p5b', 1, 'Hambatan 10 Ω dan 15 Ω dipasang paralel. Berapa hambatan penggantinya?', 6, 'Ω', ['V', 'A'], 'R = (10 × 15) / (10 + 15) = 6 Ω'),
    isi('p5c', 2, 'Hambatan 4 Ω dan 6 Ω dipasang paralel pada 12 V. Berapa arus dari sumbernya?', 5, 'A', ['V', 'Ω'], 'I₁ = 12 / 4 = 3 A\nI₂ = 12 / 6 = 2 A\nI = 3 + 2 = 5 A'),
    pg('p5d', 1, 'Dua lampu 220 V di rumah dipasang paralel. Tegangan tiap lampu…', ['220 V', '110 V', '440 V', '0 V'], 'Tiap cabang tersambung langsung ke sumbernya.'),
    bs('p5e', 1, 'Hambatan pengganti 5 Ω paralel 20 Ω lebih kecil daripada 5 Ω.', true, 'R = (5 × 20) / (5 + 20) = 4 Ω'),
    isi('p5f', 1, 'Dua hambatan 8 Ω dipasang paralel. Berapa hambatan penggantinya?', 4, 'Ω', ['V', 'A'], 'R = (8 × 8) / (8 + 8) = 4 Ω'),
    semua('p5g', 1, 'Pilih semua sifat rangkaian paralel.', ['Tegangan tiap cabang sama', 'Satu cabang putus, yang lain tetap menyala', 'Arusnya terbagi'], ['Arus di semua cabang selalu sama'], 'Arus tiap cabang bergantung pada hambatannya.'),
    pg('p5h', 2, 'Hambatan 5 Ω dan 10 Ω dipasang paralel. Arus yang lewat 5 Ω adalah 4 A. Arus yang lewat 10 Ω…', ['2 A', '4 A', '8 A', '1 A'], 'Tegangannya sama.\nV = 4 × 5 = 20 V\nI = 20 / 10 = 2 A'),
    pg('p5i', 2, 'Data arus tiga alat pada satu terminal yang batasnya 10 A. Yang boleh menyala bersamaan…', ['Setrika dan kipas', 'Oven dan pompa', 'Oven, setrika, dan kipas', 'Ketiganya ditambah pompa'], 'Setrika dan kipas 2,5 A. Oven dan pompa 11 A, sudah lewat batas.', { tabel: [['Alat', 'Arus (A)'], ['Setrika', '2'], ['Kipas', '0,5'], ['Oven', '8'], ['Pompa', '3']], tabelPolos: true }),
    pasang('p5j', 1, 'Pasangkan rangkaian dengan contohnya.', [['Seri', 'Sakelar dan lampunya'], ['Paralel', 'Lampu kamar dan lampu dapur']], 'Sakelar memutus jalur lampunya. Lampu kamar dan dapur harus mandiri.'),
    isi('p5k', 3, 'Hambatan 6 Ω dan 3 Ω dipasang paralel, lalu disambung seri dengan 4 Ω. Sumbernya 12 V. Berapa arus dari sumber?', 2, 'A', ['V', 'Ω'], 'R paralel = (6 × 3) / (6 + 3) = 2 Ω\nR = 2 + 4 = 6 Ω\nI = 12 / 6 = 2 A'),
    baru('p5l', 1, r => { const [a, b] = bukan(r, r => pilih(r, [[3, 6], [4, 12], [6, 12], [10, 10], [12, 12], [20, 30], [20, 5], [30, 15], [9, 18], [12, 4], [24, 8], [25, 100], [60, 30], [6, 6], [30, 60], [18, 36], [15, 30], [20, 20], [14, 14], [45, 90], [21, 42], [16, 48], [28, 21], [35, 14]]), ([a, b]) => (a === 3 && b === 6) || (a === 6 && b === 12)), R = a * b / (a + b); return isi('p5l', 1, `Hambatan ${a} Ω dan ${b} Ω dipasang paralel. Berapa hambatan penggantinya?`, R, 'Ω', ['V', 'A'], `R = (${a} × ${b}) / (${a} + ${b}) = ${angka(R)} Ω`); }),
    baru('p5m', 2, r => { const { V, a, b } = bukan(r, r => ({ V: pilih(r, [6, 12, 24, 36]), a: pilih(r, [2, 3, 4, 6, 12]), b: pilih(r, [2, 3, 4, 6, 12]) }), ({ V, a, b }) => a === b || (V / a) % 1 || (V / b) % 1 || (V === 12 && a + b === 10) || (V === 12 && a + b === 18)); return isi('p5m', 2, `Hambatan ${a} Ω dan ${b} Ω dipasang paralel pada ${V} V. Berapa arus dari sumbernya?`, V / a + V / b, 'A', ['V', 'Ω'], `I₁ = ${V} / ${a} = ${V / a} A\nI₂ = ${V} / ${b} = ${V / b} A\nI = ${V / a} + ${V / b} = ${V / a + V / b} A`); })
  ]
};

// ═══ Pertemuan 6 ═══
const P6 = {
  menit: 12, tujuan: ['Menghitung daya dan energi listrik', 'Memperkirakan biaya listrik dan cara menghematnya'],
  langkah: [
    langkah('Siapa yang paling boros?',
      bicara(['box', 'Lampu kamarku menyala 10 jam. Pasti itu yang bikin tagihan mahal!', 'senang'], ['bot', 'Bandingkan dulu dengan setrika yang cuma satu jam.']),
      cek('Untuk membandingkannya, kita perlu tahu lama pemakaian dan…', ['Dayanya', 'Warnanya', 'Harganya di toko'], 'Daya memberi tahu berapa energi yang dipakai tiap sekon.', 'Angka berapa watt tertulis di alatnya?')),
    langkah('Daya listrik',
      rumus('P = V × I', ['P', 'daya', 'W'], ['V', 'tegangan', 'V'], ['I', 'kuat arus', 'A']),
      contoh('Rice cooker', 'Rice cooker dipasang pada 220 V dan arusnya 1,5 A. Berapa dayanya?', [['P = V × I', 'P = 220 × 1,5 = 330 W']], '330 W'),
      cekAngka('Kipas 44 W dipasang pada 220 V. Berapa arusnya?', .2, 'A', 'Dayanya kecil, arusnya juga kecil.', 'Bagi daya dengan tegangan.', 'I = P / V\nI = 44 / 220 = 0,2 A')),
    langkah('Energi dalam kWh',
      rumus('W = P × t', ['W', 'energi', 'kWh'], ['P', 'daya', 'kW'], ['t', 'lama pemakaian', 'jam']),
      ingat('Ubah watt ke kilowatt dulu: bagi dengan 1.000.'),
      tabel([['Alat', 'Hitungan', 'Energi'], ['Lampu 10 W, 10 jam', '0,01 kW × 10 jam', '0,1 kWh'], ['Setrika 300 W, 1 jam', '0,3 kW × 1 jam', '0,3 kWh']]),
      cekAngka('Pompa air 250 W menyala 2 jam. Berapa kWh energinya?', .5, 'kWh', 'Setengah kWh.', '250 W = 0,25 kW.', 'P = 250 / 1.000 = 0,25 kW\nW = 0,25 × 2 = 0,5 kWh')),
    langkah('Membaca tagihan',
      teks('Misalkan tarifnya **Rp1.500 tiap kWh**. Tarif di rumahmu bisa berbeda. Lihat di struk token atau tagihannya.'),
      alat('TagihanListrik', 'Pilih alat dan lama pemakaiannya.', { misi: { k: 3, rp: 72000, teks: 'Pilih AC. Buat biayanya paling banyak Rp72.000 sebulan.', hasil: 'AC 800 W harus dipakai paling lama 2 jam sehari.' } }),
      contoh('Kipas sebulan', 'Kipas 50 W menyala 8 jam sehari selama 30 hari. Berapa biayanya?', [['t = 8 × 30', 't = 240 jam'], ['W = P × t', 'W = 0,05 × 240 = 12 kWh'], ['biaya = W × tarif', 'biaya = 12 × 1.500 = 18.000']], 'Rp18.000')),
    langkah('Batas daya rumah',
      teks('Rumah berdaya 900 VA kira-kira kuat memikul alat sampai 900 W sekaligus. Lewat dari itu, MCB memutus listriknya.'),
      cek('Rumah 900 VA. Rice cooker 330 W dan setrika 300 W sudah menyala. Alat yang masih bisa dinyalakan…', ['Kipas 50 W', 'AC 800 W', 'Oven 700 W'], '330 + 300 + 50 = 680 W. Masih di bawah 900 W.', 'Hitung sisa dayanya.'),
      cek('MCB yang sering turun sebaiknya…', ['Dikurangi alat yang menyala', 'Diganjal supaya tidak turun', 'Diganti kawat'], 'MCB turun untuk melindungi kabel dari panas.', 'Apa tugas MCB?')),
    langkah('Ringkasan',
      catat('**P = V × I**, satuannya watt.', '**W = P × t**, dalam kWh kalau P kilowatt dan t jam.', 'Biaya = energi × tarif.', 'Daya besar dan waktu lama sama-sama menambah tagihan.'))
  ],
  latihan: [
    isi('p6a', 1, 'Setrika dipasang pada 220 V dan arusnya 1,4 A. Berapa dayanya?', 308, 'W', ['kWh', 'V'], 'P = V × I\nP = 220 × 1,4 = 308 W'),
    isi('p6b', 1, 'TV 80 W menyala 5 jam. Berapa kWh energinya?', .4, 'kWh', ['W', 'jam'], 'P = 80 / 1.000 = 0,08 kW\nW = 0,08 × 5 = 0,4 kWh'),
    isi('p6c', 1, 'Lampu 11 W dipasang pada 220 V. Berapa arusnya?', .05, 'A', ['V', 'W'], 'I = P / V\nI = 11 / 220 = 0,05 A'),
    isi('p6d', 2, 'Kulkas memakai 1,2 kWh tiap hari. Tarifnya Rp1.500 tiap kWh. Berapa rupiah biayanya selama 30 hari?', 54000, 'rupiah', ['kWh', 'W'], 'W = 1,2 × 30 = 36 kWh\nbiaya = 36 × 1.500 = 54.000 rupiah'),
    isi('p6e', 2, 'Lima lampu 12 W menyala 10 jam sehari. Berapa kWh energinya dalam 30 hari?', 18, 'kWh', ['W', 'jam'], 'P = 5 × 12 = 60 W\nP = 60 / 1.000 = 0,06 kW\nW = 0,06 × 10 × 30 = 18 kWh'),
    pg('p6f', 1, 'Satuan yang dipakai pada meteran listrik rumah adalah…', ['kWh', 'kW', 'V', 'A'], 'kWh menyatakan energi, bukan daya.'),
    bs('p6g', 1, 'Alat berdaya besar selalu memakai energi lebih banyak daripada alat berdaya kecil.', false, 'Lama pemakaiannya juga menentukan.'),
    pg('p6h', 2, 'Data pemakaian sehari. Alat yang memakai energi paling banyak…', ['Kulkas', 'Oven', 'Lampu', 'Charger'], 'Kulkas 100 × 24 = 2.400 Wh. Oven 700 × 1 = 700 Wh. Lampu 40 × 10 = 400 Wh. Charger 10 × 5 = 50 Wh.', { tabel: [['Alat', 'Daya (W)', 'Lama (jam)'], ['Kulkas', '100', '24'], ['Oven', '700', '1'], ['Lampu', '40', '10'], ['Charger', '10', '5']], tabelPolos: true }),
    semua('p6i', 1, 'Pilih semua cara yang mengurangi energi listrik.', ['Mengganti lampu pijar dengan LED', 'Mematikan TV saat tidak ditonton', 'Menaikkan suhu AC ke 25 °C'], ['Membuka kulkas lebih lama'], 'Kulkas yang terbuka harus bekerja lebih keras.'),
    isi('p6j', 2, 'Lampu pijar 60 W diganti LED 9 W dengan terang yang sama, menyala 10 jam sehari. Berapa kWh yang dihemat dalam 30 hari?', 15.3, 'kWh', ['W', 'jam'], 'selisih daya = 60 − 9 = 51 W\nP = 51 / 1.000 = 0,051 kW\nW = 0,051 × 10 × 30 = 15,3 kWh'),
    isi('p6k', 3, 'LED harganya Rp24.000 dan menghemat 8 kWh tiap bulan. Tarifnya Rp1.500 tiap kWh. Sesudah berapa bulan harganya kembali?', 2, 'bulan', ['kWh', 'jam'], 'hemat = 8 × 1.500 = 12.000 rupiah tiap bulan\nlama = 24.000 / 12.000 = 2 bulan'),
    baru('p6l', 1, r => { const { P, t } = bukan(r, r => ({ P: r(1, 20) * 50, t: r(2, 10) }), ({ P, t }) => (P === 250 && t === 2) || (P === 350 && t === 6)); return isi('p6l', 1, `Alat berdaya ${angka(P)} W menyala ${t} jam. Berapa kWh energinya?`, P * t / 1000, 'kWh', ['W', 'jam'], `P = ${angka(P)} / 1.000 = ${angka(P / 1000)} kW\nW = ${angka(P / 1000)} × ${t} = ${angka(P * t / 1000)} kWh`); }),
    baru('p6m', 2, r => { const { w, h } = bukan(r, r => ({ w: r(2, 20) / 10, h: pilih(r, [7, 10, 20, 30]) }), ({ w, h }) => w === 1.2 && h === 30), W = Math.round(w * h * 10) / 10; return isi('p6m', 2, `Sebuah alat memakai ${angka(w)} kWh tiap hari. Tarifnya Rp1.500 tiap kWh. Berapa rupiah biayanya selama ${h} hari?`, Math.round(W * 1500), 'rupiah', ['kWh', 'W'], `W = ${angka(w)} × ${h} = ${angka(W)} kWh\nbiaya = ${angka(W)} × 1.500 = ${angka(Math.round(W * 1500))} rupiah`); })
  ]
};

// ═══ Pertemuan 7 ═══
const P7 = {
  menit: 10, tujuan: ['Menjelaskan sifat magnet dan medannya', 'Menjelaskan Bumi sebagai magnet dan pemanfaatannya'],
  langkah: [
    langkah('Kompas yang keras kepala',
      bicara(['box', 'Kompasnya kuputar ke mana pun, jarumnya tetap kembali ke utara.', 'sedih'], ['bot', 'Karena jarumnya magnet kecil, dan ia sedang ditarik magnet yang besar sekali.']),
      cek('Magnet besar itu adalah…', ['Bumi', 'Bulan', 'Matahari'], 'Besi cair yang bergerak di inti luar membuat Bumi bersifat magnet.', 'Kamu sedang berdiri di atasnya.')),
    langkah('Kutub magnet',
      banding(['Kutub sejenis', 'petrol', 'U dengan U', 'S dengan S', 'Tolak-menolak'], ['Kutub berbeda', 'amber', 'U dengan S', 'Tarik-menarik']),
      cek('Magnet batang dipotong dua. Hasilnya…', ['Dua magnet, masing-masing punya U dan S', 'Satu magnet U dan satu magnet S', 'Dua besi biasa'], 'Kutub magnet selalu muncul berpasangan.', 'Pernahkah ada magnet yang hanya punya satu kutub?')),
    langkah('Medan magnet',
      teks('**Medan magnet** adalah daerah di sekitar magnet yang gayanya masih terasa. Garisnya keluar dari kutub U dan masuk ke kutub S.'),
      alat('MedanKompas', 'Pindahkan kompas mengelilingi magnet.', { misi: { teks: 'Coba kedelapan titiknya.', hasil: 'Ujung merah kompas selalu menunjuk menjauhi U dan menuju S.' } }),
      cek('Garis medan paling rapat ada di dekat…', ['Kutubnya', 'Bagian tengahnya', 'Tempat yang jauh'], 'Makin rapat garisnya, makin kuat medannya.', 'Serbuk besi paling banyak menempel di mana?')),
    langkah('Bumi sebagai magnet',
      teks('Kutub U kompas menunjuk ke utara. Artinya di dekat kutub utara Bumi ada kutub **selatan** magnet Bumi.'),
      cek('Kenapa harus kutub selatan magnet?', ['Kutub berbeda tarik-menarik', 'Kutub sejenis tarik-menarik', 'Kompasnya salah pasang'], 'Ujung U jarum tertarik ke S magnet Bumi.', 'Ujung U tertarik ke kutub apa?'),
      ingat('Medan magnet Bumi juga melindungi kita dari partikel berbahaya yang datang dari Matahari.')),
    langkah('Bahan dan pemakaian',
      alat('Pilah', 'Mana yang ditarik kuat oleh magnet?', { sebut: 'Benda', kotak: ['Ditarik', 'Tidak ditarik'], isi: [
        ['Paku besi', 0, 'Besi termasuk bahan feromagnetik.'], ['Kaleng aluminium', 1, 'Aluminium logam, tetapi tarikannya terlalu lemah untuk terasa.'], ['Jarum jahit baja', 0, 'Baja mengandung besi.'], ['Cincin emas', 1, 'Emas tidak ditarik magnet.'], ['Koin nikel murni', 0, 'Nikel juga feromagnetik.'], ['Kawat tembaga', 1, 'Tembaga penghantar listrik yang baik, tetapi tidak ditarik magnet.']] , misi: { teks: 'Masukkan keenam benda.', hasil: 'Tidak semua logam ditarik. Yang kuat ditarik adalah besi, nikel, dan kobalt.' } }),
      cek('Burung yang bermigrasi jauh bisa menemukan arah, antara lain karena…', ['Merasakan medan magnet Bumi', 'Mendengar gempa', 'Mencium bau kutub'], 'Penyu dan salmon diduga memakai cara yang mirip.', 'Apa yang ada di seluruh permukaan Bumi dan menunjukkan arah?')),
    langkah('Ringkasan',
      lab('Taruh kompas di delapan titik, taburkan serbuk besi, lalu hitung klip yang terangkat.'),
      catat('Kutub sejenis menolak, kutub berbeda menarik.', 'Garis medan keluar dari **U**, masuk ke **S**.', 'Di dekat kutub utara Bumi ada kutub **selatan** magnetnya.', 'Bahan yang ditarik kuat: besi, nikel, kobalt.'))
  ],
  latihan: [
    pg('p7a', 1, 'Dua magnet didekatkan dan saling menolak. Kutub yang berhadapan…', ['U dengan U', 'U dengan S', 'S dengan U', 'Salah satunya bukan magnet'], 'Kutub sejenis saling menolak.'),
    pg('p7b', 1, 'Garis medan di luar magnet batang mengarah dari…', ['U ke S', 'S ke U', 'Tengah ke ujung', 'Atas ke bawah'], 'Keluar dari U, masuk ke S.'),
    semua('p7c', 1, 'Pilih semua bahan yang ditarik kuat oleh magnet.', ['Besi', 'Nikel', 'Kobalt'], ['Aluminium'], 'Aluminium logam, tetapi bukan feromagnetik.'),
    bs('p7d', 1, 'Magnet yang dipotong menjadi dua kehilangan salah satu kutubnya.', false, 'Tiap potongan tetap punya U dan S.'),
    pg('p7e', 2, 'Batang P menarik kedua ujung batang Q. Batang R menolak salah satu ujung P. Yang pasti magnet adalah…', ['P dan R', 'Q saja', 'P dan Q', 'Ketiganya'], 'Tolakan hanya terjadi antara dua magnet. Q ditarik di kedua ujung, jadi cukup besi biasa.'),
    pasang('p7f', 1, 'Pasangkan cara membuat magnet dengan pelaksanaannya.', [['Digosok', 'Magnet digosokkan searah pada besi'], ['Induksi', 'Besi didekatkan pada magnet kuat'], ['Arus listrik', 'Besi dililit kawat berarus']], 'Ketiganya membuat magnet-magnet kecil di dalam besi menjadi searah.'),
    pg('p7g', 1, 'Magnet bisa kehilangan sifatnya kalau…', ['Dipanaskan atau dipukul berulang kali', 'Disimpan di lemari', 'Didekatkan ke kayu', 'Dicuci lalu dikeringkan'], 'Panas dan pukulan mengacak susunan magnet kecil di dalamnya.'),
    isi('p7h', 2, 'Magnet mengangkat rantai klip 0,5 g tiap buah. Rantai terpanjangnya 14 klip. Berapa gram yang bisa diangkat?', 7, 'g', ['klip', 'N'], 'm = 14 × 0,5 = 7 g'),
    pg('p7i', 2, 'Data klip yang tertarik pada berbagai jarak. Jarak terjauh yang masih menarik paling sedikit 5 klip…', ['2 cm', '1 cm', '3 cm', '4 cm'], 'Pada 2 cm masih 6 klip, pada 3 cm tinggal 2 klip.', { tabel: [['Jarak (cm)', 'Klip'], ['1', '15'], ['2', '6'], ['3', '2'], ['4', '0']], tabelPolos: true }),
    pg('p7j', 2, 'Jarum kompas di dekat pengeras suara melenceng, karena…', ['Di dalam pengeras suara ada magnet', 'Suaranya terlalu keras', 'Kompasnya habis baterai', 'Udara di sana panas'], 'Magnet yang dekat lebih terasa daripada magnet Bumi.'),
    pg('p7k', 3, 'Kamu punya dua batang besi yang mirip. Satu magnet, satu bukan. Tanpa alat lain, cara membedakannya…', ['Sentuhkan ujung satu batang ke tengah batang lainnya', 'Dekatkan ujung dengan ujung', 'Timbang keduanya', 'Masukkan ke air'], 'Bagian tengah magnet hampir tidak menarik. Kalau ujung batang pertama menarik kuat bagian tengah batang kedua, batang pertama itulah magnetnya.'),
    baru('p7l', 1, r => { const n = bukan(r, r => r(5, 40), n => n === 14), m = pilih(r, [.5, .4, 1.5]); return isi('p7l', 1, `Sebuah magnet mengangkat ${n} klip. Massa tiap klip ${angka(m)} g. Berapa gram yang terangkat?`, Math.round(n * m * 10) / 10, 'g', ['klip', 'N'], `m = ${n} × ${angka(m)} = ${angka(Math.round(n * m * 10) / 10)} g`); }),
    baru('p7m', 2, r => { const [a, b] = [pilih(r, ['U', 'S']), pilih(r, ['U', 'S'])], t = a === b; return pg('p7m', 2, `Kutub ${a} sebuah magnet didekatkan ke kutub yang belum diketahui, lalu keduanya saling ${t ? 'menolak' : 'menarik'}. Magnet kedua juga magnet permanen. Kutub itu adalah…`, [t ? a : a === 'U' ? 'S' : 'U', t ? (a === 'U' ? 'S' : 'U') : a, 'Tidak punya kutub', 'U dan S sekaligus'], t ? `Menolak berarti sejenis, jadi kutub ${a}.` : `Menarik berarti berbeda, jadi kutub ${a === 'U' ? 'S' : 'U'}.`); })
  ]
};

// ═══ Pertemuan 8 ═══
const P8 = {
  menit: 12, tujuan: ['Menjelaskan elektromagnet dan induksi elektromagnetik', 'Menghitung tegangan dan lilitan trafo'],
  langkah: [
    langkah('Magnet yang bisa dimatikan',
      bicara(['bot', 'Derek di tempat besi tua mengangkat mobil dengan magnet. Bagaimana cara melepasnya?', 'biasa'], ['box', 'Dikelitik? Oh, listriknya dimatikan!', 'senang']),
      teks('Kawat yang dialiri arus punya medan magnet di sekitarnya. Kalau dililitkan pada besi, jadilah **elektromagnet**.')),
    langkah('Membuatnya lebih kuat',
      alat('Elektromagnet', 'Ubah lilitan, baterai, dan intinya.', { misi: { k: 20, teks: 'Angkat paling sedikit 20 klip.', hasil: 'Yang menentukan: banyak lilitan, besar arus, dan inti besi.' } }),
      cekAngka('Dengan 20 lilitan terangkat 8 klip. Baterai dan intinya tetap, lilitannya dijadikan 50. Kira-kira berapa klip?', 20, 'klip', 'Lilitan 2,5 kali, klipnya juga 2,5 kali.', 'Bandingkan lilitannya.', 'klip = 50 / 20 × 8 = 20 klip'),
      awas('Sambungkan kawat ke baterai sebentar saja. Kawat dan baterainya cepat panas.')),
    langkah('Kebalikannya: magnet membuat listrik',
      teks('Magnet yang digerakkan keluar masuk kumparan menimbulkan arus. Peristiwa ini disebut **induksi elektromagnetik** dan dipakai di semua generator.'),
      cek('Magnet dibiarkan diam di dalam kumparan. Lampunya…', ['Mati', 'Menyala terang', 'Menyala makin terang'], 'Yang menimbulkan arus adalah **perubahan** medannya.', 'Apa yang berubah kalau magnetnya diam?'),
      cekLain({ ...semua('', 1, 'Pilih semua yang memperbesar arus induksi.', ['Magnet digerakkan lebih cepat', 'Lilitannya diperbanyak', 'Magnetnya lebih kuat'], ['Magnetnya didiamkan']), ya: 'Dinamo sepeda menyala lebih terang saat kamu mengayuh cepat.', tidak: 'Tanpa gerakan tidak ada arus.' })),
    langkah('Trafo',
      teks('**Trafo** mengubah besar tegangan bolak-balik dengan dua kumparan pada satu inti besi.'),
      rumus('Vₚ / Vₛ = Nₚ / Nₛ', ['V', 'tegangan', 'V'], ['N', 'banyak lilitan', 'lilitan']),
      alat('Trafo', 'Atur lilitan primer dan sekundernya.', { misi: { V: 11, teks: 'Buat tegangan keluarnya 11 V.', hasil: 'Lilitan sekundernya 1/20 dari primer, jadi tegangannya juga 1/20.' } })),
    langkah('Contoh',
      contoh('Pengisi daya', 'Lilitan primer 1.100, tegangannya 220 V. Tegangan keluarnya harus 5 V. Berapa lilitan sekundernya?', [['Nₛ = Vₛ / Vₚ × Nₚ', 'Nₛ = 5 / 220 × 1.100 = 25 lilitan']], '25 lilitan'),
      cekAngka('Trafo punya 600 lilitan primer dan 120 lilitan sekunder. Tegangan masuknya 220 V. Berapa tegangan keluarnya?', 44, 'V', 'Trafo ini menurunkan tegangan, disebut **step-down**.', 'Lilitannya jadi seperlima.', 'Vₛ = 120 / 600 × 220 = 44 V')),
    langkah('Listrik jarak jauh',
      teks('Dari pembangkit, tegangan dinaikkan dulu supaya arusnya kecil. Arus kecil membuat kabel tidak panas, jadi energinya tidak banyak terbuang.'),
      cek('Daya yang dikirim sama. Tegangannya dinaikkan 100 kali, arusnya…', ['Menjadi 1/100', 'Menjadi 100 kali', 'Tetap'], 'P = V × I. Kalau V naik, I turun.', 'Dayanya tetap, jadi V × I harus tetap.')),
    langkah('Ringkasan',
      lab('Lilit paku menjadi magnet, buat arus dengan gerakan, lalu ukur trafonya.'),
      catat('Kawat berarus menimbulkan medan magnet.', 'Elektromagnet lebih kuat dengan lilitan, arus, dan inti besi.', 'Medan magnet yang **berubah** menimbulkan arus induksi.', 'Trafo: **Vₚ / Vₛ = Nₚ / Nₛ**, hanya untuk arus bolak-balik.'))
  ],
  latihan: [
    semua('p8a', 1, 'Pilih semua cara memperkuat elektromagnet.', ['Menambah lilitan', 'Memperbesar arus', 'Memakai inti besi'], ['Mengganti inti dengan kayu'], 'Kayu tidak memperkuat medan magnet.'),
    isi('p8b', 1, 'Trafo punya 500 lilitan primer dan 50 lilitan sekunder. Tegangan masuknya 220 V. Berapa tegangan keluarnya?', 22, 'V', ['A', 'lilitan'], 'Vₛ = 50 / 500 × 220 = 22 V'),
    isi('p8c', 2, 'Trafo menurunkan 220 V menjadi 11 V. Lilitan primernya 1.000. Berapa lilitan sekundernya?', 50, 'lilitan', ['V', 'A'], 'Nₛ = 11 / 220 × 1.000 = 50 lilitan'),
    pg('p8d', 1, 'Alat yang bekerja dengan induksi elektromagnetik…', ['Generator', 'Baterai', 'Lampu senter', 'Setrika'], 'Generator memutar magnet atau kumparan supaya medannya berubah.'),
    bs('p8e', 1, 'Trafo bisa menaikkan tegangan baterai secara langsung.', false, 'Baterai menghasilkan arus searah. Trafo perlu medan yang terus berubah.'),
    pg('p8f', 1, 'Trafo dengan 200 lilitan primer dan 800 lilitan sekunder disebut…', ['Step-up', 'Step-down', 'Generator', 'Elektromagnet'], 'Lilitan sekundernya lebih banyak, jadi tegangannya naik.'),
    pasang('p8g', 1, 'Pasangkan alat dengan perubahan energinya.', [['Generator', 'Gerak menjadi listrik'], ['Motor kipas', 'Listrik menjadi gerak'], ['Setrika', 'Listrik menjadi panas']], 'Generator dan motor saling berkebalikan.'),
    pg('p8h', 2, 'Data percobaan elektromagnet. Yang bisa disimpulkan…', ['Klip sebanding dengan banyak lilitan', 'Lilitan tidak berpengaruh', 'Klip berkurang kalau lilitan bertambah', 'Baterainya habis'], 'Tiap tambahan 10 lilitan, klipnya bertambah 3.', { tabel: [['Lilitan', 'Klip'], ['10', '3'], ['20', '6'], ['30', '9']], tabelPolos: true }),
    urut('p8i', 2, 'Urutkan perjalanan listrik dari pembangkit.', ['Generator menghasilkan listrik', 'Trafo menaikkan tegangan', 'Listrik lewat kabel tegangan tinggi', 'Trafo menurunkan tegangan', 'Masuk ke rumah 220 V'], 'Tegangan tinggi dipakai supaya arusnya kecil.'),
    isi('p8j', 2, 'Daya 11.000 W dikirim pada tegangan 220 V. Berapa arusnya?', 50, 'A', ['V', 'W'], 'I = P / V\nI = 11.000 / 220 = 50 A'),
    isi('p8k', 3, 'Daya yang sama, 11.000 W, dikirim pada 22.000 V lewat kabel 2 Ω. Berapa watt yang terbuang jadi panas? (P = I × I × R)', .5, 'W', ['V', 'A'], 'I = 11.000 / 22.000 = 0,5 A\nP = 0,5 × 0,5 × 2 = 0,5 W'),
    baru('p8l', 1, r => { const { N, k } = bukan(r, r => ({ N: r(2, 12) * 100, k: pilih(r, [2, 4, 5, 10, 20]) }), ({ N, k }) => (N === 500 && k === 10) || (N === 600 && k === 5) || (N === 800 && k === 20) || (N / k) % 1); return isi('p8l', 1, `Trafo punya ${angka(N)} lilitan primer dan ${N / k} lilitan sekunder. Tegangan masuknya 220 V. Berapa tegangan keluarnya?`, 220 / k, 'V', ['A', 'lilitan'], `Vₛ = ${N / k} / ${angka(N)} × 220 = ${angka(220 / k)} V`); }),
    baru('p8m', 2, r => { const { V, N } = bukan(r, r => ({ V: pilih(r, [5, 11, 22, 44, 55, 110]), N: r(1, 12) * 220 }), ({ V, N }) => (V * N / 220) % 1); return isi('p8m', 2, `Trafo menurunkan 220 V menjadi ${V} V. Lilitan primernya ${angka(N)}. Berapa lilitan sekundernya?`, V * N / 220, 'lilitan', ['V', 'A'], `Nₛ = ${V} / 220 × ${angka(N)} = ${angka(V * N / 220)} lilitan`); })
  ]
};

// ═══ Pertemuan 9 ═══
const P9 = {
  menit: 11, tujuan: ['Membandingkan sumber energi listrik', 'Memperkirakan hasil panel surya dan memakai listrik dengan aman'],
  langkah: [
    langkah('Matahari di atap',
      bicara(['box', 'Atap sekolah panasnya minta ampun. Sayang kalau tidak dipakai!', 'biasa'], ['bot', 'Bisa jadi listrik. Mari kita hitung dulu, cukup atau tidak.']),
      cek('Keuntungan listrik dari Matahari dibanding batu bara…', ['Tidak habis dan tidak berasap', 'Bisa malam hari', 'Tidak perlu alat'], 'Kekurangannya, malam hari tidak menghasilkan listrik.', 'Batu bara dibakar, Matahari tidak.')),
    langkah('Terbarukan atau tidak?',
      alat('Pilah', 'Kelompokkan sumber energinya.', { sebut: 'Sumber', kotak: ['Terbarukan', 'Tidak terbarukan'], isi: [
        ['Matahari', 0, 'Tersedia terus setiap hari.'], ['Batu bara', 1, 'Terbentuk jutaan tahun, habis kalau dibakar.'], ['Panas bumi', 0, 'Gunung Seulawah di Aceh punya potensinya.'], ['Gas alam', 1, 'Termasuk bahan bakar fosil.'], ['Air sungai', 0, 'Siklus air mengisinya kembali.'], ['Angin', 0, 'Berasal dari pemanasan Matahari yang tidak merata.'], ['Minyak bumi', 1, 'Termasuk bahan bakar fosil.']], misi: { teks: 'Kelompokkan ketujuh sumbernya.', hasil: 'Yang terbarukan pulih dalam waktu singkat. Yang fosil perlu jutaan tahun.' } })),
    langkah('Bagaimana jadi listrik?',
      tabel([['Pembangkit', 'Yang memutar turbin'], ['PLTA', 'air yang jatuh'], ['PLTB', 'angin'], ['PLTP', 'uap panas bumi'], ['PLTU', 'uap dari air yang direbus'], ['PLTS', 'tanpa turbin, langsung dari panel']]),
      cek('Pembangkit yang tidak memakai generator berputar adalah…', ['PLTS', 'PLTA', 'PLTU'], 'Sel surya mengubah cahaya langsung menjadi listrik.', 'Mana yang tidak punya turbin?')),
    langkah('Panel surya',
      alat('PanelSurya', 'Geser jam dan luas panelnya.', { misi: { P: 1000, teks: 'Buat dayanya paling sedikit 1.000 W.', hasil: 'Perlu panel luas dan Matahari yang tinggi. Pagi dan sore dayanya turun.' } }),
      contoh('Hasil sehari', 'Panel 400 W mendapat cahaya setara 4 jam penuh sehari. Berapa energinya?', [['W = P × t', 'W = 0,4 × 4 = 1,6 kWh']], '1,6 kWh'),
      cekAngka('Sebuah rumah perlu 6,4 kWh sehari. Tiap panel menghasilkan 1,6 kWh. Berapa panel yang diperlukan?', 4, 'panel', 'Ditambah baterai supaya malamnya tetap menyala.', 'Bagi kebutuhan dengan hasil satu panel.', 'banyak = 6,4 / 1,6 = 4 panel')),
    langkah('Menimbang pilihan',
      tabel([['Sumber', 'Untungnya', 'Ruginya'], ['Matahari', 'bersih, atap sudah ada', 'malam tidak ada'], ['Air', 'murah, stabil', 'perlu bendungan'], ['Angin', 'bersih', 'angin tidak tetap'], ['Batu bara', 'stabil', 'CO₂ tinggi, habis']]),
      cek('Daerah pantai yang anginnya kencang sepanjang tahun cocok untuk…', ['PLTB', 'PLTA', 'PLTP'], 'B berarti bayu, artinya angin.', 'Sumber apa yang banyak di sana?')),
    langkah('Listrik yang aman',
      cekLain({ ...semua('', 1, 'Pilih semua tindakan yang aman.', ['Mencabut steker dengan memegang kepalanya', 'Mengganti kabel yang terkelupas', 'Menghubungi petugas saat kabel jatuh ke jalan'], ['Mencolok charger dengan tangan basah']), ya: 'Kabel jatuh bisa masih bertegangan. Jaga jarak dan jangan disentuh.', tidak: 'Air di tangan menurunkan hambatan tubuh.' }),
      awas('Ada orang tersetrum? Matikan MCB dulu. Jangan menyentuh orangnya sebelum listriknya mati. Lalu panggil orang dewasa dan hubungi 119.')),
    langkah('Ringkasan',
      catat('Terbarukan: Matahari, angin, air, panas bumi, biomassa.', 'Fosil: batu bara, minyak, gas. Habis dan menghasilkan CO₂.', 'Energi panel = daya × jam cahaya penuh.', 'Tidak ada sumber yang sempurna, jadi dicocokkan dengan daerahnya.'))
  ],
  latihan: [
    semua('p9a', 1, 'Pilih semua sumber energi terbarukan.', ['Angin', 'Panas bumi', 'Matahari'], ['Gas alam'], 'Gas alam bahan bakar fosil.'),
    isi('p9b', 1, 'Panel 500 W mendapat cahaya setara 4 jam penuh. Berapa kWh energinya?', 2, 'kWh', ['W', 'jam'], 'P = 500 / 1.000 = 0,5 kW\nW = 0,5 × 4 = 2 kWh'),
    pasang('p9c', 1, 'Pasangkan pembangkit dengan sumbernya.', [['PLTA', 'Air'], ['PLTB', 'Angin'], ['PLTP', 'Panas bumi'], ['PLTS', 'Matahari']], 'B untuk bayu, P untuk panas bumi, S untuk surya.'),
    isi('p9d', 2, 'Sekolah memakai 48 kWh sehari. Tiap panel menghasilkan 1,6 kWh sehari. Berapa panel yang diperlukan?', 30, 'panel', ['kWh', 'jam'], 'banyak = 48 / 1,6 = 30 panel'),
    pg('p9e', 1, 'Panel surya mengubah…', ['Cahaya menjadi listrik', 'Gerak menjadi listrik', 'Listrik menjadi cahaya', 'Panas menjadi gerak'], 'Tidak ada bagian yang berputar.'),
    bs('p9f', 1, 'PLTU batu bara termasuk pembangkit energi terbarukan karena memakai uap air.', false, 'Uapnya dibuat dengan membakar batu bara, yang bisa habis.'),
    pg('p9g', 1, 'Seseorang tersetrum dan masih memegang kabel. Yang pertama kamu lakukan…', ['Mematikan MCB', 'Menarik tangannya', 'Menyiramnya dengan air', 'Memberinya minum'], 'Kalau disentuh saat masih berlistrik, kamu ikut tersetrum.'),
    pg('p9h', 2, 'Data rata-rata dua desa. Saran yang paling sesuai…', ['Desa P panel surya, desa Q kincir angin', 'Desa P kincir angin, desa Q panel surya', 'Keduanya batu bara', 'Keduanya kincir angin'], 'Cahaya P lebih banyak, angin Q lebih kencang.', { tabel: [['Desa', 'Cahaya penuh (jam/hari)', 'Angin (m/s)'], ['P', '5', '2'], ['Q', '3', '8']], tabelPolos: true }),
    isi('p9i', 2, 'Panel menerima 1.000 W cahaya dan menghasilkan 180 W listrik. Berapa persen efisiensinya?', 18, '%', ['W', 'kWh'], 'efisiensi = 180 / 1.000 × 100% = 18%'),
    isi('p9j', 2, 'Membuat 1 kWh listrik dari batu bara menghasilkan kira-kira 1 kg CO₂. Panel menghasilkan 2,5 kWh sehari. Berapa kg CO₂ yang dihindari dalam 30 hari?', 75, 'kg', ['kWh', 'g'], 'W = 2,5 × 30 = 75 kWh\nmassa = 75 × 1 = 75 kg'),
    isi('p9k', 3, 'Panel menghasilkan 3 kWh saat siang. Yang langsung terpakai 1,2 kWh, sisanya masuk baterai. Lampu dan kipas malam memakai 150 W. Berapa jam baterainya cukup?', 12, 'jam', ['kWh', 'W'], 'sisa = 3 − 1,2 = 1,8 kWh\nP = 150 / 1.000 = 0,15 kW\nt = 1,8 / 0,15 = 12 jam'),
    baru('p9l', 1, r => { const { P, t } = bukan(r, r => ({ P: r(2, 20) * 50, t: r(3, 6) }), ({ P, t }) => (P === 500 && t === 4) || (P === 400 && t === 4) || (P === 350 && t === 6) || (P === 300 && t === 5)); return isi('p9l', 1, `Panel ${angka(P)} W mendapat cahaya setara ${t} jam penuh. Berapa kWh energinya?`, P * t / 1000, 'kWh', ['W', 'jam'], `P = ${angka(P)} / 1.000 = ${angka(P / 1000)} kW\nW = ${angka(P / 1000)} × ${t} = ${angka(P * t / 1000)} kWh`); }),
    baru('p9m', 2, r => { const { n, w } = bukan(r, r => ({ n: r(2, 25), w: pilih(r, [1.2, 1.6, 2, 2.4]) }), ({ n, w }) => (n === 4 && w === 1.6)), W = Math.round(n * w * 10) / 10; return isi('p9m', 2, `Sebuah gedung memakai ${angka(W)} kWh sehari. Tiap panel menghasilkan ${angka(w)} kWh sehari. Berapa panel yang diperlukan?`, n, 'panel', ['kWh', 'jam'], `banyak = ${angka(W)} / ${angka(w)} = ${n} panel`); })
  ]
};

const cekAwal = [
  pg('a1', 1, 'Dua benda bermuatan sejenis akan…', ['Saling menolak', 'Saling menarik', 'Diam saja', 'Bertukar tempat'], 'Muatan berbeda jenis yang saling menarik.', { p: 1 }),
  pg('a2', 1, 'Lampu senter menyala kalau rangkaiannya…', ['Tertutup', 'Terbuka', 'Terputus', 'Tanpa baterai'], 'Arus perlu jalur yang utuh.', { p: 2 }),
  pg('a3', 2, 'Hambatan 10 Ω dipasang pada 20 V. Arusnya…', ['2 A', '200 A', '0,5 A', '30 A'], 'I = 20 / 10 = 2 A', { p: 3 }),
  pg('a4', 1, 'Satu lampu dilepas dari rangkaian seri. Lampu lain…', ['Mati', 'Tetap menyala', 'Lebih terang', 'Berkedip'], 'Jalurnya hanya satu.', { p: 4 }),
  pg('a5', 1, 'Lampu-lampu di rumah dipasang secara…', ['Paralel', 'Seri', 'Acak', 'Terbuka'], 'Supaya bisa dinyalakan sendiri-sendiri.', { p: 5 }),
  pg('a6', 2, 'Alat 1.000 W menyala 2 jam. Energinya…', ['2 kWh', '500 kWh', '2.000 kWh', '1 kWh'], 'W = 1 × 2 = 2 kWh', { p: 6 }),
  pg('a7', 1, 'Kutub U magnet didekatkan ke kutub S. Keduanya…', ['Saling menarik', 'Saling menolak', 'Tidak bereaksi', 'Kehilangan sifat magnet'], 'Kutub berbeda saling menarik.', { p: 7 }),
  pg('a8', 2, 'Alat untuk menaikkan atau menurunkan tegangan bolak-balik…', ['Trafo', 'Voltmeter', 'Baterai', 'Sekering'], 'Perbandingan lilitannya menentukan tegangannya.', { p: 8 }),
  pg('a9', 1, 'Sumber energi yang bisa habis adalah…', ['Batu bara', 'Angin', 'Matahari', 'Air'], 'Batu bara terbentuk selama jutaan tahun.', { p: 9 })
];
const cekAkhir = [
  pg('z1', 1, 'Balon menjadi negatif sesudah digosok karena…', ['Menerima elektron', 'Menerima proton', 'Kehilangan elektron', 'Kehilangan massa'], 'Elektron yang berpindah.', { p: 1 }),
  pg('z2', 1, 'Muatan 30 C lewat dalam 10 s. Arusnya…', ['3 A', '300 A', '0,3 A', '20 A'], 'I = 30 / 10 = 3 A', { p: 2 }),
  pg('z3', 2, 'Alat dengan arus 0,5 A pada 12 V punya hambatan…', ['24 Ω', '6 Ω', '12,5 Ω', '0,04 Ω'], 'R = 12 / 0,5 = 24 Ω', { p: 3 }),
  pg('z4', 1, 'Hambatan 4 Ω dan 5 Ω disusun seri. Penggantinya…', ['9 Ω', '20 Ω', '1 Ω', '2,2 Ω'], 'R = 4 + 5 = 9 Ω', { p: 4 }),
  pg('z5', 1, 'Pada rangkaian paralel, yang sama di tiap cabang adalah…', ['Tegangan', 'Arus', 'Hambatan', 'Daya'], 'Tiap cabang tersambung langsung ke sumber.', { p: 5 }),
  pg('z6', 2, 'Lampu 100 W menyala 20 jam. Energinya…', ['2 kWh', '5 kWh', '2.000 kWh', '0,2 kWh'], 'W = 0,1 × 20 = 2 kWh', { p: 6 }),
  pg('z7', 1, 'Di luar magnet, garis medan mengarah dari…', ['U ke S', 'S ke U', 'S ke S', 'U ke U'], 'Keluar dari U.', { p: 7 }),
  pg('z8', 2, 'Trafo 400 lilitan primer, 100 lilitan sekunder, masuk 220 V. Keluarnya…', ['55 V', '880 V', '22 V', '110 V'], 'Vₛ = 100 / 400 × 220 = 55 V', { p: 8 }),
  pg('z9', 1, 'Pembangkit yang tidak memakai turbin adalah…', ['PLTS', 'PLTA', 'PLTB', 'PLTU'], 'Panel mengubah cahaya langsung menjadi listrik.', { p: 9 })
];

const kartu = [
  ['Muatan sejenis', 'Saling menolak. Berbeda jenis saling menarik.'],
  ['Kuat arus', 'I = Q / t, satuannya ampere (A).'],
  ['Tegangan', 'Beda tenaga dorong antara dua titik, satuannya volt (V).'],
  ['Alat ukur listrik', 'Amperemeter dipasang seri, voltmeter paralel.'],
  ['Hukum Ohm', 'V = I × R'],
  ['Hambatan kawat', 'Makin panjang makin besar, makin tebal makin kecil.'],
  ['Rangkaian seri', 'Arus sama, tegangan terbagi, R = R₁ + R₂.'],
  ['Rangkaian paralel', 'Tegangan sama, arus terbagi, R = (R₁ × R₂) / (R₁ + R₂).'],
  ['Daya listrik', 'P = V × I, satuannya watt (W).'],
  ['Energi listrik', 'W = P × t. Dalam kWh kalau P kilowatt dan t jam.'],
  ['Garis medan magnet', 'Keluar dari U, masuk ke S.'],
  ['Magnet Bumi', 'Di dekat kutub utara Bumi ada kutub selatan magnetnya.'],
  ['Elektromagnet', 'Diperkuat dengan lilitan, arus, dan inti besi.'],
  ['Induksi elektromagnetik', 'Medan magnet yang berubah menimbulkan arus.'],
  ['Trafo', 'Vₚ / Vₛ = Nₚ / Nₛ, untuk arus bolak-balik.'],
  ['Energi terbarukan', 'Matahari, angin, air, panas bumi, biomassa.'],
  ['Menolong orang tersetrum', 'Matikan MCB dulu, jangan sentuh orangnya.']
];

const tanya = [
  { tanya: 'Kenapa balon bisa menempel di dinding yang netral?', alur: [
    { bot: 'Balon negatif didekatkan ke dinding. Elektron di dinding akan…', opsi: ['Menjauh sedikit', 'Mendekat'], ya: 'Sejenis saling menolak.', tidak: 'Balonnya negatif, elektron juga negatif.' },
    { bot: 'Permukaan dinding jadi sedikit…', opsi: ['Positif', 'Negatif'], ya: 'Lalu menarik balonnya.', tidak: 'Elektronnya baru saja menjauh.' }
  ], tutup: 'Dindingnya tetap netral. Muatannya hanya bergeser, dan yang dekat balon kebetulan yang positif.' },
  { tanya: 'Arus itu habis dipakai lampu, ya?', alur: [
    { bot: 'Air mengalir melewati kincir. Sesudah lewat, airnya hilang?', opsi: ['Tidak', 'Ya'], ya: 'Hanya energinya yang berkurang.', tidak: 'Airnya masih mengalir di hilir, kan?' },
    { bot: 'Jadi yang dipakai lampu adalah…', opsi: ['Energinya', 'Elektronnya'], ya: 'Elektronnya terus berjalan kembali ke baterai.', tidak: 'Kalau elektron habis, kawatnya jadi bermuatan positif.' }
  ], tutup: 'Arus sebelum dan sesudah lampu sama besar. Yang berubah menjadi cahaya dan panas adalah energinya.' },
  { tanya: 'Kenapa lampu seri makin redup kalau ditambah?', alur: [
    { bot: 'Hambatan seri ditambah. Hambatan seluruhnya…', opsi: ['Makin besar', 'Makin kecil'], ya: 'Jadi arusnya mengecil.', tidak: 'Pada seri, hambatan dijumlahkan.' },
    { bot: 'Tegangan 6 V dibagi 3 lampu yang sama. Tiap lampu mendapat…', opsi: ['2 V', '6 V'], ya: 'Lebih kecil dari sebelumnya.', tidak: 'Tegangannya dibagi, bukan disalin.' }
  ], tutup: 'Arusnya mengecil dan tegangannya terbagi. Dayanya turun, jadi lampunya redup.' },
  { tanya: 'Kok hambatan paralel malah lebih kecil?', alur: [
    { bot: 'Satu pintu keluar aula ditambah satu pintu lagi. Orang keluar jadi…', opsi: ['Lebih lancar', 'Lebih macet'], ya: 'Jalurnya bertambah.', tidak: 'Dua pintu lebih lancar daripada satu.' },
    { bot: 'Menambah cabang paralel sama dengan menambah…', opsi: ['Jalur', 'Rintangan'], ya: 'Jadi hambatan totalnya turun.', tidak: 'Cabangnya berdampingan, bukan berderet.' }
  ], tutup: 'Tiap cabang baru adalah jalan tambahan. Karena itu hambatan penggantinya selalu lebih kecil daripada yang terkecil.' },
  { tanya: 'Watt dan kWh bedanya apa?', alur: [
    { bot: 'Kelajuan mobil dan jarak yang ditempuh itu sama?', opsi: ['Tidak', 'Ya'], ya: 'Jarak bergantung pada kelajuan dan waktunya.', tidak: 'Mobil cepat yang berjalan sebentar jaraknya bisa pendek.' },
    { bot: 'Watt mirip kelajuan. kWh mirip…', opsi: ['Jarak', 'Kelajuan'], ya: 'Jumlah yang sudah terkumpul.', tidak: 'kWh sudah memperhitungkan waktunya.' }
  ], tutup: 'Watt menunjukkan secepat apa energi dipakai. kWh menunjukkan banyak energi yang sudah dipakai, dan itulah yang dibayar.' },
  { tanya: 'Kenapa burung tidak tersetrum di kabel listrik?', alur: [
    { bot: 'Kaki burung menyentuh berapa kabel?', opsi: ['Satu', 'Dua'], ya: 'Kedua kakinya ada di kabel yang sama.', tidak: 'Perhatikan lagi, biasanya hanya satu.' },
    { bot: 'Beda tegangan antara dua kakinya…', opsi: ['Hampir nol', 'Besar'], ya: 'Tanpa beda tegangan, hampir tidak ada arus.', tidak: 'Kakinya berdekatan di kabel yang sama.' }
  ], tutup: 'Tidak ada beda tegangan, jadi tidak ada arus lewat tubuhnya. Manusia yang berdiri di tanah berbeda. Jangan pernah menyentuh atau mendekati kabel.' },
  { tanya: 'Kutub utara Bumi kok kutub selatan magnet?', alur: [
    { bot: 'Ujung U kompas menunjuk ke utara. Ujung U tertarik oleh kutub…', opsi: ['S', 'U'], ya: 'Kutub berbeda tarik-menarik.', tidak: 'U dengan U saling menolak.' },
    { bot: 'Jadi di arah utara ada kutub magnet…', opsi: ['Selatan', 'Utara'], ya: 'Itulah sebabnya.', tidak: 'Ingat, yang menarik U adalah S.' }
  ], tutup: 'Utara di peta adalah nama arah. Kutub magnet Bumi di dekat sana bersifat selatan, karena itu ia menarik ujung U kompas.' },
  { tanya: 'Kenapa trafo tidak bisa pakai baterai?', alur: [
    { bot: 'Arus baterai besarnya…', opsi: ['Tetap', 'Terus berubah'], ya: 'Medan magnetnya juga tetap.', tidak: 'Baterai menghasilkan arus searah.' },
    { bot: 'Arus induksi muncul kalau medan magnetnya…', opsi: ['Berubah', 'Tetap'], ya: 'Jadi trafo perlu arus bolak-balik.', tidak: 'Ingat magnet yang diam di dalam kumparan.' }
  ], tutup: 'Tanpa perubahan medan, kumparan sekunder tidak menghasilkan tegangan.' },
  { tanya: 'Kalau panel surya bagus, kenapa tidak semua pakai?', alur: [
    { bot: 'Malam hari panel menghasilkan…', opsi: ['Tidak ada', 'Lebih banyak'], ya: 'Perlu baterai atau sumber lain.', tidak: 'Tidak ada cahaya Matahari.' },
    { bot: 'Biaya yang besar ada di…', opsi: ['Awal pemasangan', 'Bahan bakarnya'], ya: 'Sesudah itu cahayanya gratis.', tidak: 'Cahaya Matahari tidak dibeli.' }
  ], tutup: 'Kendalanya biaya awal, cuaca, dan malam hari. Karena itu biasanya digabung dengan sumber lain.' }
];

export default {
  id: 'ipa9-5', pertemuan: [P1, P2, P3, P4, P5, P6, P7, P8, P9], cekAwal, cekAkhir, kartu, tanya,
  alat: { GosokBalon, DuaMuatan, AliranArus, OhmLampu, LampuRangkai, TagihanListrik, Pilah, MedanKompas, Elektromagnet, Trafo, PanelSurya }
};
