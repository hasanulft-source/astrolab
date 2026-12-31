// IPA VIII, Bab 1: Sistem Pencernaan dan Peredaran Darah pada Manusia. Isi permanen untuk siswa: materi enam pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Angkanya sengaja berbeda dari asesmen. Alat uji/isi-bab.mjs memeriksa hitungan dan kemiripannya.
import { BacaTensi, CocokDarah, CurahJantung, EnergiPiring, JalanMakanan, PutarJantung } from '../../alat/tubuh';
import { MasukKeSel } from '../../alat/sehat';
import { Pilah } from '../../alat/ukur';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, ingat, isi, lab, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const bukan = (r, buat, tolak) => { let x; do x = buat(r); while (tolak(x)); return x; }, b = x => +x.toFixed(6);

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 12, tujuan: ['Mengurutkan organ pencernaan dan tugasnya', 'Membedakan pencernaan mekanis dan kimiawi'],
  langkah: [
    langkah('Nasi yang jadi manis',
      bicara(['box', 'Nasi ini kukunyah lama sekali. Kok jadi manis? Siapa yang menaruh gula?', 'biasa'], ['bot', 'Air liurmu sendiri. Dia sedang memotong-motong patinya.']),
      cek('Yang mengubah pati menjadi gula di mulut adalah…', ['Enzim amilase di air liur', 'Gigi geraham', 'Lidah'], '**Enzim** adalah zat yang mempercepat pemecahan makanan.', 'Gigi hanya memotong. Yang mengubah zatnya ada di air liur.')),
    langkah('Dua cara mencerna',
      banding(['Mekanis', 'petrol', 'Makanan jadi **lebih kecil**', 'Zatnya tetap sama', 'Contoh: gigi mengunyah, lambung meremas'], ['Kimiawi', 'amber', 'Makanan jadi **zat yang lebih sederhana**', 'Memerlukan enzim', 'Contoh: pati menjadi gula']),
      cek('Lambung meremas makanan sampai menjadi bubur. Ini termasuk pencernaan…', ['Mekanis', 'Kimiawi', 'Bukan pencernaan'], 'Yang berubah ukuran dan bentuknya. Pemecahan protein oleh pepsin barulah kimiawi.', 'Zatnya berubah, atau hanya menjadi lebih halus?')),
    langkah('Ikuti makanannya',
      alat('JalanMakanan', 'Geser makanannya dari mulut sampai keluar.', { misi: { teks: 'Lewati keenam organ.', hasil: 'Paling lama di usus besar. Paling banyak yang dicerna dan diserap di usus halus.' } }),
      cekLain({ ...urut('', 1, 'Urutkan perjalanan makanan.', ['Kerongkongan', 'Lambung', 'Usus halus', 'Usus besar'], 'Setelah mulut: kerongkongan, lambung, usus halus, usus besar.'), ya: 'Lalu sisanya keluar lewat anus.', tidak: 'Usus halus selalu lebih dulu daripada usus besar.' })),
    langkah('Enzim dan sasarannya',
      tabel([['Enzim', 'Bekerja di', 'Memecah'], ['Amilase', 'mulut, usus halus', 'pati'], ['Pepsin', 'lambung', 'protein'], ['Tripsin', 'usus halus', 'protein'], ['Lipase', 'usus halus', 'lemak']]),
      alat('Pilah', 'Bahan ini terutama dipecah oleh enzim apa?', { sebut: 'Makanan', kotak: ['Amilase', 'Pepsin dan tripsin', 'Lipase'], isi: [
        ['Pati di singkong', 0, 'Amilase memecah pati menjadi gula.'],
        ['Protein di ikan', 1, 'Dimulai di lambung oleh pepsin.'],
        ['Lemak di mentega', 2, 'Empedu memecahnya jadi butir kecil dulu.'],
        ['Pati di mi', 0, 'Sebagian sudah dimulai di mulut.'],
        ['Protein di tempe', 1, 'Dipecah menjadi asam amino.'],
        ['Lemak di santan', 2, 'Lipase bekerja di usus halus.']
      ], misi: { teks: 'Cocokkan keenam bahan.', hasil: 'Tiap enzim hanya cocok dengan satu jenis zat.' } })),
    langkah('Kenapa usus halus panjang sekali?',
      teks('Usus halus orang dewasa kira-kira 6 meter. Dindingnya penuh tonjolan kecil bernama **vili**. Keduanya memperluas tempat **penyerapan**.'),
      cek('Kalau vili seseorang rusak, akibat utamanya…', ['Sari makanan yang diserap berkurang', 'Makanan tidak bisa dikunyah', 'Asam lambung habis'], 'Tempat menyerapnya menyempit.', 'Vili tugasnya memperluas apa?'),
      cekAngka('Usus halus seekor kucing 120 cm. Seluruh saluran cernanya 200 cm. Berapa persen usus halusnya?', 60, '%', '120 / 200 = 0,6.', 'Panjang usus halus dibagi panjang seluruhnya.', 'persen usus halus = 120 / 200 × 100% = 60%')),
    langkah('Hati dan pankreas',
      teks('**Hati** membuat **empedu** yang memecah lemak menjadi butir kecil. **Pankreas** mengirim tripsin, lipase, dan amilase ke usus halus. Makanan tidak lewat di kedua organ ini.'),
      cek('Organ yang membantu pencernaan tetapi tidak dilewati makanan adalah…', ['Hati', 'Lambung', 'Usus besar'], 'Namanya **kelenjar pencernaan**.', 'Cari yang tidak ada di jalur makanan tadi.')),
    langkah('Ringkasan',
      catat('Urutannya: **mulut, kerongkongan, lambung, usus halus, usus besar, anus**.', '**Mekanis** mengecilkan, **kimiawi** mengubah zatnya dengan enzim.', 'Amilase memecah pati, pepsin protein, lipase lemak.', 'Penyerapan terbanyak di **usus halus**, lewat vili.'))
  ],
  latihan: [
    pg('p1a', 1, 'Organ tempat sari makanan paling banyak diserap adalah…', ['Usus halus', 'Lambung', 'Usus besar', 'Kerongkongan'], 'Dindingnya punya jutaan vili yang memperluas permukaannya.'),
    pasang('p1b', 1, 'Pasangkan enzim dengan yang dipecahnya.', [['Amilase', 'pati'], ['Pepsin', 'protein'], ['Lipase', 'lemak']], 'Tiap enzim hanya bekerja pada jenis zat tertentu.'),
    isi('p1c', 2, 'Kerongkongan panjangnya 25 cm. Makanan turun rata-rata 4 cm/s. Berapa lama sampai di lambung?', 6.25, 's', ['cm', 'cm/s'], 't = s / v\nt = 25 / 4 = 6,25 s'),
    bs('p1d', 1, 'Makanan turun di kerongkongan hanya karena gravitasi.', false, 'Otot kerongkongan meremas bergantian. Namanya gerak peristaltik. Karena itu astronaut tetap bisa menelan.'),
    urut('p1e', 1, 'Urutkan yang dialami nasi.', ['Dikunyah dan dicampur amilase', 'Diremas di lambung', 'Patinya selesai dipecah di usus halus', 'Gulanya diserap ke darah'], 'Pencernaan pati dimulai di mulut dan selesai di usus halus.'),
    semua('p1f', 2, 'Pilih semua yang termasuk pencernaan kimiawi.', ['Pepsin memecah protein', 'Amilase memecah pati', 'Lipase memecah lemak'], ['Gigi seri memotong apel'], 'Memotong hanya mengecilkan, zatnya tetap sama.'),
    pg('p1g', 2, 'Hati seseorang menghasilkan sangat sedikit empedu. Makanan yang paling sulit ia cerna adalah…', ['Gorengan', 'Nasi putih', 'Pepaya', 'Putih telur rebus'], 'Empedu membantu memecah lemak menjadi butir kecil. Gorengan paling banyak lemaknya.'),
    pg('p1h', 1, 'Tugas utama usus besar adalah…', ['Menyerap kembali air', 'Memecah protein', 'Menghasilkan empedu', 'Membunuh kuman dengan asam'], 'Kalau air terlalu sedikit diserap, fesesnya cair, seperti saat diare.'),
    isi('p1i', 2, 'Makanan berada di lambung 3 jam, di usus halus 4 jam, dan di usus besar 18 jam. Berapa jam seluruhnya?', 25, 'jam', ['menit', '%'], 'lama = 3 jam + 4 jam + 18 jam = 25 jam'),
    isi('p1j', 3, 'Dari data 3 jam, 4 jam, dan 18 jam itu, berapa persen waktu yang dihabiskan di usus besar?', 72, '%', ['jam', 'menit'], 'lama seluruhnya = 3 + 4 + 18 = 25 jam\npersen usus besar = 18 / 25 × 100% = 72%'),
    pg('p1k', 3, 'Potongan daging dimasukkan ke empat tabung. Tabung mana yang paling cepat melunakkan daging?', ['2', '1', '3', '4'], 'Pepsin bekerja paling baik di tempat yang asam dan pada suhu tubuh.', { tabel: [['Tabung', 'Isi', 'Suhu'], ['1', 'air', '37 °C'], ['2', 'pepsin + asam', '37 °C'], ['3', 'pepsin + asam', '5 °C'], ['4', 'asam', '37 °C']], tabelPolos: true }),
    baru('p1l', 2, r => { const { T, p } = bukan(r, r => ({ T: pilih(r, [150, 200, 250, 400, 500]), p: r(9, 17) * 5 }), ({ T, p }) => p === 60 && (T === 500 || T === 200)), h = pilih(r, ['kelinci', 'kucing', 'kambing', 'ayam']); return isi('p1l', 2, `Usus halus seekor ${h} ${angka(T * p / 100)} cm. Seluruh saluran cernanya ${T} cm. Berapa persen usus halusnya?`, p, '%', ['cm', 'jam'], `persen usus halus = ${angka(T * p / 100)} / ${T} × 100% = ${p}%`); }),
    baru('p1m', 1, r => { const { A, B, C } = bukan(r, r => ({ A: r(2, 6), B: r(3, 5), C: r(12, 30) }), x => x.A === 3 && x.B === 4 && x.C === 18); return isi('p1m', 1, `Makanan berada di lambung ${A} jam, di usus halus ${B} jam, dan di usus besar ${C} jam. Berapa jam seluruhnya?`, A + B + C, 'jam', ['menit', '%'], `lama = ${A} jam + ${B} jam + ${C} jam = ${A + B + C} jam`); })
  ]
};

// ═══ Pertemuan 2 ═══
const energi = (k, p, l) => `energi = ${k} × 4 + ${p} × 4 + ${l} × 9\nenergi = ${k * 4} + ${p * 4} + ${l * 9} = ${k * 4 + p * 4 + l * 9} kkal`;
const P2 = {
  menit: 12, tujuan: ['Menjelaskan tugas zat makanan', 'Menghitung energi dari label makanan'],
  langkah: [
    langkah('Membaca label',
      bicara(['box', 'Di bungkus ini ada angka karbohidrat, protein, lemak. Itu resepnya?', 'biasa'], ['bot', 'Itu isinya. Dari tiga angka itu kita bisa menghitung energinya.']),
      cek('Tubuhmu memerlukan energi untuk…', ['Belajar, bergerak, dan tumbuh', 'Berolahraga saja', 'Tidak untuk apa-apa saat tidur'], 'Jantung, otak, dan paru-paru bekerja sepanjang hari, juga saat tidur.', 'Jantungmu berhenti saat tidur?')),
    langkah('Tujuh zat makanan',
      tabel([['Zat', 'Tugasnya'], ['Karbohidrat', 'sumber energi utama'], ['Protein', 'membangun dan memperbaiki sel'], ['Lemak', 'cadangan energi, melindungi organ'], ['Vitamin, mineral', 'mengatur kerja tubuh'], ['Serat, air', 'melancarkan pencernaan']]),
      alat('Pilah', 'Zat apa yang paling menonjol di bahan ini?', { sebut: 'Bahan', kotak: ['Karbohidrat', 'Protein', 'Vitamin dan serat'], isi: [
        ['Ubi rebus', 0, 'Banyak patinya.'],
        ['Ikan tongkol', 1, 'Lauk ikan kaya protein.'],
        ['Jambu biji', 2, 'Kaya vitamin C dan serat.'],
        ['Sagu', 0, 'Hampir seluruhnya pati.'],
        ['Tahu', 1, 'Terbuat dari kedelai.'],
        ['Daun kelor', 2, 'Kaya vitamin dan mineral.']
      ], misi: { teks: 'Kelompokkan keenam bahan.', hasil: 'Tidak ada satu bahan yang memuat semuanya. Karena itu piring kita perlu beragam.' } })),
    langkah('Energi tiap gram',
      teks('1 g karbohidrat menghasilkan **4 kkal**, 1 g protein **4 kkal**, dan 1 g lemak **9 kkal**.'),
      alat('EnergiPiring', 'Ubah isinya. Lihat dari mana energinya datang.', { misi: { T: 500, teks: 'Buat energinya tepat 500 kkal.', hasil: 'Salah satu caranya: 60 g karbohidrat, 20 g protein, dan 20 g lemak.' } }),
      cek('10 g lemak dibandingkan 10 g karbohidrat. Energi lemaknya…', ['Lebih dari dua kali lipat', 'Sama', 'Separuhnya'], '90 kkal dibanding 40 kkal. Karena itu lemak menjadi cadangan energi tubuh.', 'Kalikan masing-masing dengan 9 dan 4.')),
    langkah('Menghitungnya',
      rumus('energi = K × 4 + P × 4 + L × 9', ['K', 'karbohidrat', 'g'], ['P', 'protein', 'g'], ['L', 'lemak', 'g']),
      contoh('Selembar roti', 'Selembar roti berisi 20 g karbohidrat, 4 g protein, dan 2 g lemak. Berapa energinya?', [['energi = K × 4 + P × 4 + L × 9', 'energi = 20 × 4 + 4 × 4 + 2 × 9 = 114 kkal', '80 + 16 + 18.']], '114 kkal'),
      cekAngka('Sebungkus kacang hijau berisi 35 g karbohidrat, 8 g protein, dan 4 g lemak. Berapa energinya?', 208, 'kkal', '140 + 32 + 36 = 208.', 'Lemak dikali 9, yang lain dikali 4.', energi(35, 8, 4))),
    langkah('Berapa bagian dari sehari?',
      contoh('Sarapan Haikal', 'Kebutuhan energi Haikal 2.300 kkal sehari. Sarapannya 460 kkal. Berapa persen?', [['persen = energi sarapan / kebutuhan × 100%', 'persen = 460 / 2.300 × 100% = 20%']], '20%'),
      ingat('Remaja sedang tumbuh, jadi kebutuhan energinya besar. Jangan melewatkan makan.', 'Angka kebutuhan tiap orang berbeda menurut umur, badan, dan kegiatannya.')),
    langkah('Kalau pencernaan terganggu',
      tabel([['Gangguan', 'Yang terjadi', 'Pencegahan'], ['Diare', 'feses cair, tubuh kehilangan air', 'cuci tangan, air matang'], ['Sembelit', 'feses keras', 'serat dan minum cukup'], ['Maag', 'dinding lambung meradang', 'makan teratur'], ['Radang usus buntu', 'nyeri perut kanan bawah', 'segera ke dokter']]),
      cek('Pertolongan pertama yang paling penting untuk diare adalah…', ['Memberi oralit', 'Menahan minum', 'Memberi makanan pedas'], 'Oralit mengganti air dan garam yang hilang. Kalau berlanjut atau lemas, segera ke puskesmas.', 'Apa yang paling banyak hilang saat diare?')),
    langkah('Ringkasan',
      catat('Karbohidrat dan protein **4 kkal/g**, lemak **9 kkal/g**.', '**energi = K × 4 + P × 4 + L × 9**', 'Vitamin, mineral, serat, dan air tidak memberi energi, tetapi tetap diperlukan.', 'Saat diare, ganti cairannya dengan **oralit**.'))
  ],
  latihan: [
    isi('p2a', 1, 'Segelas susu berisi 12 g karbohidrat, 8 g protein, dan 6 g lemak. Berapa energinya?', 134, 'kkal', ['g', '%'], energi(12, 8, 6)),
    isi('p2b', 1, 'Seporsi lontong sayur berisi 55 g karbohidrat, 9 g protein, dan 11 g lemak. Berapa energinya?', 355, 'kkal', ['g', '%'], energi(55, 9, 11)),
    isi('p2c', 2, 'Sebutir telur mengandung 6 g protein dan 5 g lemak. Berapa persen energinya yang berasal dari protein? Bulatkan ke satuan.', 35, '%', ['kkal', 'g'], 'energi protein = 6 × 4 = 24 kkal\nenergi lemak = 5 × 9 = 45 kkal\npersen protein = 24 / 69 × 100% = 34,8%\ndibulatkan menjadi 35%'),
    pasang('p2d', 1, 'Pasangkan zat dengan tugas utamanya.', [['Karbohidrat', 'sumber energi utama'], ['Protein', 'membangun sel'], ['Serat', 'melancarkan buang air besar']], 'Protein bisa memberi energi juga, tetapi tugas utamanya membangun.'),
    bs('p2e', 1, 'Vitamin memberi tubuh energi yang besar.', false, 'Vitamin tidak menghasilkan energi. Tugasnya mengatur kerja tubuh.'),
    pg('p2f', 2, 'Makanan mana yang energinya paling besar?', ['S', 'R', 'T', 'Ketiganya sama'], 'R 40 × 4 + 6 × 4 + 2 × 9 = 202 kkal\nS 25 × 4 + 10 × 4 + 14 × 9 = 266 kkal\nT 30 × 4 + 12 × 4 + 6 × 9 = 222 kkal', { tabel: [['Makanan', 'K (g)', 'P (g)', 'L (g)'], ['R', '40', '6', '2'], ['S', '25', '10', '14'], ['T', '30', '12', '6']], tabelPolos: true }),
    semua('p2g', 1, 'Pilih semua yang mencegah diare.', ['Mencuci tangan dengan sabun', 'Minum air matang', 'Menutup makanan dari lalat'], ['Makan sebelum lapar'], 'Diare biasanya disebabkan kuman yang ikut tertelan.'),
    pg('p2h', 2, 'Zahra jarang makan sayur dan jarang minum. Gangguan yang paling mungkin ia alami adalah…', ['Sembelit', 'Diare', 'Radang usus buntu', 'Maag'], 'Kurang serat dan air membuat feses keras dan sulit keluar.'),
    urut('p2i', 2, 'Urutkan dari yang energinya paling kecil.', ['5 g protein', '10 g karbohidrat', '6 g lemak', '20 g karbohidrat'], 'Berturut-turut 20, 40, 54, dan 80 kkal.'),
    pg('p2j', 1, 'Gusi mudah berdarah dan luka lama sembuh bisa menjadi tanda kekurangan…', ['Vitamin C', 'Karbohidrat', 'Lemak', 'Air'], 'Sumbernya jambu biji, jeruk, dan pepaya. Kalau berlanjut, periksakan ke dokter.'),
    isi('p2k', 3, 'Label biskuit: 24 g karbohidrat, 3 g protein, energi 153 kkal. Berapa g lemaknya?', 5, 'g', ['kkal', '%'], 'energi karbohidrat dan protein = 24 × 4 + 3 × 4 = 108 kkal\nenergi lemak = 153 − 108 = 45 kkal\nlemak = 45 / 9 = 5 g'),
    baru('p2l', 1, r => { const { k, p, l } = bukan(r, r => ({ k: r(6, 65), p: r(2, 24), l: r(1, 18) }), ({ k, p, l }) => (k === 30 && p === 10) || (k === 45 && p === 12) || (k === 50 && [10, 20].includes(p)) || l === 5), n = pilih(r, ['Sepiring nasi gurih', 'Sepotong timphan', 'Semangkuk bubur', 'Sebungkus roti', 'Sepiring mi']); return isi('p2l', 1, `${n} berisi ${k} g karbohidrat, ${p} g protein, dan ${l} g lemak. Berapa energinya?`, k * 4 + p * 4 + l * 9, 'kkal', ['g', '%'], energi(k, p, l)); }),
    baru('p2m', 2, r => { const T = pilih(r, [2000, 2100, 2300, 2400, 2500]), p = r(4, 9) * 5; return isi('p2m', 2, `Kebutuhan energi seorang siswa ${angka(T)} kkal sehari. Makan siangnya ${angka(T * p / 100)} kkal. Berapa persen dari kebutuhannya?`, p, '%', ['kkal', 'g'], `persen = energi makan siang / kebutuhan × 100%\npersen = ${angka(T * p / 100)} / ${angka(T)} × 100% = ${p}%`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 13, tujuan: ['Menjelaskan isi darah dan ruang jantung', 'Menghitung curah jantung'],
  langkah: [
    langkah('Isi setetes darah',
      bicara(['box', 'Kukira darah itu cat merah cair.', 'biasa'], ['bot', 'Lebih dari separuhnya cairan kekuningan. Merahnya datang dari jutaan sel kecil.']),
      tabel([['Bagian', 'Tugasnya'], ['Plasma (55%)', 'membawa sari makanan, hormon, CO₂'], ['Sel darah merah', 'membawa O₂ dengan hemoglobin'], ['Sel darah putih', 'melawan kuman'], ['Keping darah', 'menghentikan perdarahan']]),
      cek('Lututmu tergores, lalu darahnya berhenti sendiri. Yang bekerja adalah…', ['Keping darah', 'Sel darah putih', 'Plasma saja'], 'Keping darah atau **trombosit** membentuk jaring yang menutup luka.', 'Bagian mana yang tugasnya menutup luka?')),
    langkah('Rumah empat ruang',
      teks('Jantung punya dua **serambi** di atas (menerima darah) dan dua **bilik** di bawah (memompa keluar). Sisi **kanan** berisi darah miskin oksigen, sisi **kiri** kaya oksigen.'),
      alat('PutarJantung', 'Tekan Alirkan. Ikuti satu tetes darah.', { misi: { teks: 'Selesaikan satu putaran penuh.', hasil: 'Dalam satu putaran, darah melewati jantung dua kali. Itulah peredaran darah ganda.' } })),
    langkah('Kecil dan besar',
      banding(['Peredaran kecil', 'petrol', 'Bilik kanan → paru-paru → serambi kiri', 'Untuk mengambil O₂'], ['Peredaran besar', 'amber', 'Bilik kiri → seluruh tubuh → serambi kanan', 'Untuk membagikan O₂']),
      cek('Dinding bilik kiri paling tebal, karena…', ['Memompa darah ke seluruh tubuh', 'Menerima darah dari paru-paru', 'Berisi darah paling banyak'], 'Jalurnya paling jauh, jadi dorongannya harus paling kuat.', 'Bandingkan jarak ke paru-paru dengan jarak ke ujung kaki.')),
    langkah('Curah jantung',
      teks('**Curah jantung** adalah volume darah yang dipompa dalam satu menit.'),
      rumus('C = d × V', ['C', 'curah jantung', 'mL/menit'], ['d', 'denyut jantung', 'kali/menit'], ['V', 'volume tiap denyut', 'mL']),
      contoh('Saat duduk', 'Jantung Nisa berdenyut 80 kali/menit dan memompa 65 mL tiap denyut. Berapa curah jantungnya?', [['C = d × V', 'C = 80 × 65 = 5.200 mL/menit', 'Kira-kira 5 botol air besar tiap menit.']], '5.200 mL/menit'),
      cekAngka('Saat berjalan cepat, denyutnya 95 kali/menit dan volumenya 80 mL. Berapa curah jantungnya?', 7600, 'mL/menit', '95 × 80 = 7.600.', 'Kalikan denyut dengan volumenya.', 'C = d × V\nC = 95 × 80 = 7.600 mL/menit')),
    langkah('Saat berlari',
      alat('CurahJantung', 'Ubah denyut dan volumenya.', { misi: { C: 12000, teks: 'Buat curah jantungnya tepat 12 L/menit.', hasil: 'Misalnya 120 kali/menit dan 100 mL. Otot yang bekerja perlu lebih banyak O₂.' } })),
    langkah('Plasma dalam mL',
      cekAngka('Volume darah Ilham 4.200 mL dan 55% di antaranya plasma. Berapa volume plasmanya?', 2310, 'mL', '0,55 × 4.200 = 2.310.', 'Ubah 55% menjadi 0,55.', 'volume plasma = 0,55 × 4.200 mL = 2.310 mL')),
    langkah('Ringkasan',
      lab('Ikuti setetes darah melewati empat ruang jantung, lalu hitung berapa liter yang dipompa tiap menit.'),
      catat('Darah: **plasma, sel darah merah, sel darah putih, keping darah**.', 'Kanan miskin O₂, kiri kaya O₂. **Serambi** menerima, **bilik** memompa.', 'Peredaran **kecil** ke paru-paru, **besar** ke seluruh tubuh.', '**C = d × V**'))
  ],
  latihan: [
    isi('p3a', 1, 'Jantung berdenyut 75 kali/menit dan memompa 60 mL tiap denyut. Berapa curah jantungnya?', 4500, 'mL/menit', ['mL', 'kali/menit'], 'C = d × V\nC = 75 × 60 = 4.500 mL/menit'),
    isi('p3b', 2, 'Curah jantung seorang pelari 18.000 mL/menit dengan denyut 160 kali/menit. Berapa volume tiap denyutnya?', 112.5, 'mL', ['mL/menit', 'kali/menit'], 'V = C / d\nV = 18.000 / 160 = 112,5 mL'),
    urut('p3c', 1, 'Urutkan peredaran darah kecil.', ['Bilik kanan', 'Paru-paru', 'Serambi kiri'], 'Darah dipompa ke paru-paru untuk mengambil O₂, lalu kembali ke jantung sisi kiri.'),
    pasang('p3d', 1, 'Pasangkan bagian darah dengan tugasnya.', [['Sel darah merah', 'membawa O₂'], ['Sel darah putih', 'melawan kuman'], ['Keping darah', 'menghentikan perdarahan'], ['Plasma', 'membawa sari makanan']], 'Sel darah merah berwarna merah karena hemoglobin.'),
    pg('p3e', 1, 'Ruang jantung yang menerima darah dari seluruh tubuh adalah…', ['Serambi kanan', 'Serambi kiri', 'Bilik kanan', 'Bilik kiri'], 'Darahnya miskin oksigen dan masuk lewat pembuluh balik besar.'),
    bs('p3f', 2, 'Darah di bilik kanan kaya oksigen.', false, 'Darah di sisi kanan baru kembali dari tubuh, jadi miskin oksigen.'),
    isi('p3g', 2, 'Volume darah seseorang 4.600 mL dan 45% di antaranya sel darah. Berapa volume sel darahnya?', 2070, 'mL', ['%', 'mL/menit'], 'volume sel darah = 0,45 × 4.600 mL = 2.070 mL'),
    pg('p3h', 2, 'Hasil tes darah menunjukkan sel darah putih jauh lebih tinggi daripada biasanya. Kemungkinan yang paling umum…', ['Tubuh sedang melawan infeksi', 'Tubuh kekurangan oksigen', 'Orang itu baru makan', 'Darahnya kurang plasma'], 'Penyebab pastinya tetap harus ditentukan dokter.'),
    semua('p3i', 1, 'Pilih semua yang dibawa plasma.', ['Glukosa', 'Hormon', 'Karbon dioksida'], ['Udara dalam bentuk gelembung'], 'Gelembung udara di dalam darah justru berbahaya.'),
    pg('p3j', 3, 'Saat istirahat, denyut atlet lebih lambat daripada orang biasa, tetapi curah jantungnya hampir sama. Penjelasannya…', ['Volume darah tiap denyutnya lebih besar', 'Darahnya lebih sedikit', 'Paru-parunya lebih kecil', 'Jantungnya punya lima ruang'], 'C = d × V. Kalau d lebih kecil, V harus lebih besar supaya C tetap.'),
    isi('p3k', 3, 'Curah jantung seseorang 5.400 mL/menit. Volume darahnya 4.500 mL. Berapa kali seluruh darahnya beredar dalam 10 menit?', 12, 'kali', ['mL', 'mL/menit'], 'yang dipompa = 5.400 × 10 = 54.000 mL\nbanyak putaran = 54.000 / 4.500 = 12 kali'),
    baru('p3l', 1, r => { const { d, V } = bukan(r, r => ({ d: r(12, 34) * 5, V: r(12, 24) * 5 }), ({ d, V }) => (V === 70 && d === 70) || (d === 75 && [60, 105].includes(V)) || (d === 105 && V === 75)); return isi('p3l', 1, `Jantung berdenyut ${d} kali/menit dan memompa ${V} mL tiap denyut. Berapa curah jantungnya?`, d * V, 'mL/menit', ['mL', 'kali/menit'], `C = d × V\nC = ${d} × ${V} = ${angka(d * V)} mL/menit`); }),
    baru('p3m', 1, r => { const v = bukan(r, r => r(38, 60) * 100, x => x === 5000), [n, p] = pilih(r, [['plasma', 55], ['sel darah', 45]]); return isi('p3m', 1, `Volume darah seseorang ${angka(v)} mL dan ${p}% di antaranya ${n}. Berapa volume ${n}?`, b(v * p / 100), 'mL', ['%', 'mL/menit'], `volume ${n} = ${angka(p / 100)} × ${angka(v)} mL = ${angka(b(v * p / 100))} mL`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 12, tujuan: ['Membandingkan arteri, vena, dan kapiler', 'Menentukan donor dan penerima darah'],
  langkah: [
    langkah('Tiga jenis jalan',
      bicara(['box', 'Di pergelangan tanganku ada yang berdenyut. Itu jantung cadangan?', 'senang'], ['bot', 'Itu arteri. Setiap jantungmu memompa, dindingnya ikut melebar.']),
      tabel([['Pembuluh', 'Arah', 'Dindingnya', 'Aliran'], ['Arteri', 'dari jantung', 'tebal, lentur', 'cepat'], ['Vena', 'ke jantung', 'tipis, berkatup', 'lambat'], ['Kapiler', 'penghubung', 'satu lapis sel', 'sangat lambat']]),
      cek('Pembuluh tempat O₂ keluar dari darah ke sel adalah…', ['Kapiler', 'Arteri', 'Vena'], 'Dindingnya sangat tipis dan alirannya lambat, jadi ada waktu untuk bertukar.', 'Cari yang dindingnya paling tipis.')),
    langkah('Katup di vena',
      teks('Darah dari kaki harus naik melawan gravitasi. **Katup** di vena menutup supaya darahnya tidak turun lagi. Otot kaki yang bergerak ikut mendorong.'),
      cek('Berdiri diam berjam-jam membuat kaki bengkak, karena…', ['Otot kaki tidak membantu mendorong darah naik', 'Jantung berhenti memompa', 'Arterinya tertutup'], 'Menggerakkan kaki sebentar saja sudah membantu.', 'Apa yang biasanya ikut mendorong darah naik?')),
    langkah('Seberapa cepat?',
      rumus('t = s / v', ['t', 'waktu', 's'], ['s', 'jarak', 'cm'], ['v', 'kecepatan aliran', 'cm/s']),
      cekAngka('Darah di arteri mengalir 40 cm/s. Berapa lama menempuh 120 cm dari jantung ke kaki?', 3, 's', '120 / 40 = 3.', 'Jarak dibagi kecepatan.', 't = s / v\nt = 120 / 40 = 3 s')),
    langkah('Golongan darah',
      teks('Golongan ditentukan **antigen** di permukaan sel darah merah. **Antibodi** di plasma menyerang antigen yang asing.'),
      tabel([['Golongan', 'Antigen', 'Antibodi'], ['A', 'A', 'anti-B'], ['B', 'B', 'anti-A'], ['AB', 'A dan B', 'tidak ada'], ['O', 'tidak ada', 'anti-A dan anti-B']])),
    langkah('Boleh atau tidak?',
      alat('CocokDarah', 'Pilih donor dan penerima. Perhatikan bentuk di permukaan selnya.', { misi: { teks: 'Penerimanya golongan O. Cari satu-satunya donor yang cocok.', hasil: 'Hanya O. Sel darah A, B, dan AB punya antigen yang asing baginya.' } }),
      cek('Golongan darah yang bisa menerima dari semua golongan adalah…', ['AB', 'O', 'A'], 'AB tidak punya antibodi anti-A maupun anti-B.', 'Cari yang tidak punya antibodi.'),
      ingat('Di rumah sakit, darah selalu diuji silang dan diutamakan yang golongannya sama. Rhesusnya juga diperiksa.')),
    langkah('Menghitung persentasenya',
      contoh('Golongan darah kelas', 'Dari 32 siswa, 12 orang bergolongan O. Berapa persen?', [['persen = banyak O / banyak siswa × 100%', 'persen = 12 / 32 × 100% = 37,5%']], '37,5%'),
      cekAngka('Dari 25 guru, 7 orang bergolongan B. Berapa persen?', 28, '%', '7 / 25 = 0,28.', 'Bagi 7 dengan 25.', 'persen = 7 / 25 × 100% = 28%')),
    langkah('Ringkasan',
      catat('**Arteri** dari jantung, **vena** ke jantung, **kapiler** tempat bertukar zat.', 'Vena punya **katup** supaya darah tidak berbalik.', 'Donor tidak boleh membawa **antigen yang asing** bagi penerima.', 'AB bisa menerima dari semua, O bisa diberikan ke semua.'))
  ],
  latihan: [
    pasang('p4a', 1, 'Pasangkan pembuluh dengan cirinya.', [['Arteri', 'dinding tebal, terasa berdenyut'], ['Vena', 'punya katup'], ['Kapiler', 'dinding satu lapis sel']], 'Denyut nadi diraba di arteri.'),
    isi('p4b', 1, 'Aliran darah di vena 15 cm/s. Berapa lama menempuh 90 cm?', 6, 's', ['cm', 'cm/s'], 't = s / v\nt = 90 / 15 = 6 s'),
    pg('p4c', 1, 'Rizki bergolongan darah B. Ia bisa menerima darah dari golongan…', ['B dan O', 'A dan B', 'AB dan B', 'Semua golongan'], 'Rizki punya anti-A, jadi darah A dan AB tidak cocok.'),
    pg('p4d', 2, 'Darah golongan A diberikan kepada orang bergolongan B. Yang terjadi…', ['Sel darahnya menggumpal', 'Tidak terjadi apa-apa', 'Golongannya berubah menjadi AB', 'Darahnya bertambah encer'], 'Penerima B punya anti-A yang menyerang antigen A.'),
    bs('p4e', 1, 'Golongan O tidak punya antigen A maupun B.', true, 'Karena itu sel darahnya tidak dianggap asing oleh golongan lain.'),
    isi('p4f', 2, 'Dari 40 orang pendonor, 26 orang datang lebih dari sekali. Berapa persen?', 65, '%', ['orang', 'cm'], 'persen = 26 / 40 × 100% = 65%'),
    pg('p4g', 2, 'Aminah bergolongan A dan perlu transfusi. Berapa orang di tabel yang bisa menjadi donornya?', ['23 orang', '12 orang', '8 orang', '27 orang'], 'Yang cocok golongan A dan O.\n12 + 11 = 23 orang', { tabel: [['Golongan', 'Banyak orang'], ['A', '12'], ['B', '8'], ['AB', '4'], ['O', '11']], tabelPolos: true }),
    semua('p4h', 1, 'Pilih semua yang benar tentang kapiler.', ['Menghubungkan arteri dan vena', 'Tempat O₂ dan CO₂ bertukar', 'Alirannya sangat lambat'], ['Dindingnya paling tebal'], 'Dinding yang tipis dan aliran yang lambat membuat pertukaran zat berjalan baik.'),
    urut('p4i', 2, 'Urutkan pembuluh yang dilewati darah dari jantung ke jari lalu kembali.', ['Arteri', 'Kapiler', 'Vena'], 'Keluar lewat arteri, bertukar zat di kapiler, pulang lewat vena.'),
    pg('p4j', 3, 'Darah yang diambil saat donor biasanya dari vena, bukan arteri, karena…', ['Vena dekat permukaan kulit dan tekanannya rendah', 'Darah vena lebih banyak', 'Arteri tidak berisi darah', 'Vena tidak punya dinding'], 'Arteri yang tertusuk menyemburkan darah dan lebih sulit ditutup.'),
    isi('p4k', 3, 'Aliran di kapiler 0,5 mm/s. Panjang satu kapiler 1 mm. Berapa lama darah melewatinya?', 2, 's', ['mm', 'mm/s'], 't = s / v\nt = 1 / 0,5 = 2 s\nWaktu itu cukup untuk bertukar zat.'),
    baru('p4l', 1, r => { const v = pilih(r, [10, 12, 15, 20, 30, 35, 40]), t = r(2, 12); return isi('p4l', 1, `Aliran darah di sebuah pembuluh ${v} cm/s. Berapa lama menempuh ${v * t} cm?`, t, 's', ['cm', 'cm/s'], `t = s / v\nt = ${v * t} / ${v} = ${t} s`); }),
    baru('p4m', 1, r => { const { N, n } = bukan(r, r => ({ N: pilih(r, [20, 25, 32, 50, 80]), n: r(2, 19) }), ({ N, n }) => !Number.isInteger(n * 1000 / N)), g = pilih(r, ['A', 'B', 'AB', 'O']); return isi('p4m', 1, `Dari ${N} orang, ${n} orang bergolongan darah ${g}. Berapa persen?`, b(n * 100 / N), '%', ['orang', 'cm'], `persen = ${n} / ${N} × 100% = ${angka(b(n * 100 / N))}%`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 12, tujuan: ['Membaca denyut nadi dan tekanan darah', 'Menjelaskan gangguan peredaran darah dan pencegahannya'],
  langkah: [
    langkah('Dua angka di layar',
      bicara(['box', 'Alat tensinya bilang 116 garis miring 74. Aku dibagi?', 'biasa'], ['bot', 'Bukan pembagian. Itu tekanan saat jantung memompa, lalu saat ia beristirahat.']),
      teks('Angka atas disebut **sistolik**, angka bawah **diastolik**. Satuannya mmHg.'),
      cek('Hasil tensi 118/76. Angka 76 menunjukkan tekanan saat…', ['Jantung mengendur', 'Jantung memompa', 'Kita menarik napas'], 'Saat jantung mengendur, tekanannya turun.', 'Angka mana yang lebih kecil, saat memompa atau mengendur?')),
    langkah('Normal atau tinggi?',
      alat('BacaTensi', 'Geser kedua angkanya. Lihat kategorinya.', { misi: { k: 1, teks: 'Cari tekanan yang termasuk prehipertensi.', hasil: 'Sistolik 120 sampai 139 atau diastolik 80 sampai 89. Cukup salah satunya.' } }),
      cek('Hasil tensi seorang ibu 128/92. Kategorinya mengikuti angka yang…', ['Kategorinya lebih tinggi, yaitu 92', 'Lebih kecil', 'Di depan, yaitu 128'], '92 termasuk hipertensi tahap 1, walaupun 128 baru prehipertensi.', 'Demi aman, yang dilihat yang lebih tinggi.')),
    langkah('Mengukur denyut nadi',
      teks('Raba nadi di pergelangan tangan selama **15 s**, lalu kalikan 4.'),
      rumus('denyut per menit = n × 4', ['n', 'banyak denyut dalam 15 s', 'kali']),
      cekAngka('Dalam 15 s terhitung 21 denyut. Berapa denyut per menitnya?', 84, 'kali/menit', '21 × 4 = 84.', '1 menit berisi empat kali 15 s.', 'denyut per menit = 21 × 4 = 84 kali/menit')),
    langkah('Sesudah berlari',
      contoh('Kenaikan denyut', 'Denyut Rizki naik dari 75 menjadi 120 kali/menit. Berapa persen naiknya?', [['kenaikan = (akhir − awal) / awal × 100%', 'kenaikan = (120 − 75) / 75 × 100% = 60%', 'Pembaginya denyut awal.']], '60%'),
      cekAngka('Denyut Cut Meurah naik dari 80 menjadi 124 kali/menit. Berapa persen naiknya?', 55, '%', '44 / 80 = 0,55.', 'Kurangkan dulu, lalu bagi dengan denyut awal.', 'kenaikan = (124 − 80) / 80 × 100% = 55%')),
    langkah('Gangguan yang sering ditemui',
      tabel([['Gangguan', 'Yang terjadi'], ['Anemia', 'hemoglobin kurang, cepat lelah'], ['Hipertensi', 'tekanan darah terlalu tinggi'], ['Aterosklerosis', 'arteri menyempit karena timbunan lemak'], ['Varises', 'katup vena rusak, vena menonjol']]),
      cek('Arteri yang menyempit di jantung berbahaya karena…', ['Otot jantung kekurangan oksigen', 'Darahnya menjadi encer', 'Vena ikut melebar'], 'Itulah yang terjadi pada serangan jantung.', 'Apa yang dibawa darah ke otot jantung?')),
    langkah('Merawat jantung',
      cekLain({ ...semua('', 1, 'Pilih semua kebiasaan yang baik untuk jantung.', ['Bergerak aktif setiap hari', 'Mengurangi makanan yang terlalu asin', 'Tidak merokok'], ['Begadang setiap malam'], 'Tidur yang cukup juga penting.'), ya: 'Kebiasaan kecil yang diulang tiap hari paling berpengaruh.', tidak: 'Tiga di antaranya baik. Satu lagi membuat tubuh lelah.' }),
      awas('Nyeri dada yang menjalar ke lengan, sesak, dan keringat dingin adalah tanda darurat. Segera bawa ke rumah sakit.')),
    langkah('Kaitan dua sistem',
      teks('Sari makanan yang diserap **vili** masuk ke **kapiler** usus, lalu dibawa darah ke seluruh sel. Tanpa peredaran darah, makanan yang sudah dicerna tidak sampai ke mana-mana.'),
      cek('Kekurangan zat besi dari makanan paling cepat mengganggu…', ['Hemoglobin di sel darah merah', 'Keping darah', 'Katup vena'], 'Zat besi adalah bahan pembuat hemoglobin. Sumbernya antara lain hati ayam, ikan, dan bayam.', 'Bagian mana yang mengandung besi?')),
    langkah('Ringkasan',
      catat('**Sistolik** saat memompa, **diastolik** saat mengendur.', 'Kategori tensi mengikuti angka yang kategorinya lebih tinggi.', '**kenaikan = (akhir − awal) / awal × 100%**', 'Jaga jantung: bergerak, kurangi garam, jangan merokok, tidur cukup.'))
  ],
  latihan: [
    isi('p5a', 1, 'Dalam 15 s terhitung 17 denyut. Berapa denyut per menitnya?', 68, 'kali/menit', ['%', 'mmHg'], 'denyut per menit = 17 × 4 = 68 kali/menit'),
    isi('p5b', 2, 'Denyut nadi naik dari 70 menjadi 119 kali/menit sesudah lompat tali. Berapa persen naiknya?', 70, '%', ['kali/menit', 'mmHg'], 'kenaikan = (akhir − awal) / awal × 100%\nkenaikan = (119 − 70) / 70 × 100% = 70%'),
    pg('p5c', 1, 'Hasil tensi 135/84 termasuk…', ['Prehipertensi', 'Normal', 'Hipertensi tahap 1', 'Hipertensi tahap 2'], 'Sistoliknya 120 sampai 139 dan diastoliknya 80 sampai 89.', { tabel: [['Kategori', 'Sistolik', 'Diastolik'], ['Normal', '< 120', '< 80'], ['Prehipertensi', '120–139', '80–89'], ['Tahap 1', '140–159', '90–99'], ['Tahap 2', '≥ 160', '≥ 100']], tabelPolos: true }),
    bs('p5d', 1, 'Orang yang tekanan darahnya tinggi selalu merasakan pusing.', false, 'Banyak yang tidak merasakan apa-apa. Karena itu tekanan darah perlu diperiksa secara rutin.'),
    pasang('p5e', 1, 'Pasangkan gangguan dengan penyebabnya.', [['Anemia', 'hemoglobin kurang'], ['Aterosklerosis', 'timbunan lemak di arteri'], ['Varises', 'katup vena rusak']], 'Anemia terjadi di darahnya, dua yang lain di pembuluhnya.'),
    semua('p5f', 1, 'Pilih semua makanan yang membantu mencegah anemia karena kurang zat besi.', ['Hati ayam', 'Ikan', 'Bayam'], ['Teh kental saat makan'], 'Teh yang diminum bersama makan justru menghambat penyerapan zat besi.'),
    isi('p5g', 2, 'Tekanan sistolik lima orang 112, 118, 126, 134, dan 110 mmHg. Berapa rata-ratanya?', 120, 'mmHg', ['kali/menit', '%'], 'rata-rata = (112 + 118 + 126 + 134 + 110) / 5 = 120 mmHg'),
    urut('p5h', 2, 'Urutkan perjalanan zat besi dari makanan sampai berguna.', ['Dimakan dan dicerna', 'Diserap di usus halus', 'Dibawa darah', 'Menjadi bagian hemoglobin'], 'Sistem pencernaan dan peredaran darah bekerja bersama.'),
    pg('p5i', 2, 'Fahri pingsan karena berdiri terlalu lama saat upacara. Pertolongan pertama yang tepat…', ['Dibaringkan, kakinya sedikit ditinggikan, pakaiannya dilonggarkan', 'Didudukkan lalu diberi kopi', 'Disiram air sebanyak-banyaknya', 'Dipaksa berjalan'], 'Posisi itu membantu darah kembali ke otak. Kalau tidak segera sadar, panggil bantuan medis.'),
    isi('p5j', 3, 'Sesudah berlari, denyut nadi seseorang naik 45% menjadi 116 kali/menit. Berapa denyut awalnya?', 80, 'kali/menit', ['%', 'mmHg'], 'denyut akhir = 1,45 × denyut awal\ndenyut awal = 116 / 1,45 = 80 kali/menit'),
    pg('p5k', 3, 'Ingin diketahui apakah kopi menaikkan denyut nadi. Cara yang paling adil…', ['Denyut diukur sebelum dan sesudah minum, dalam keadaan duduk yang sama', 'Denyut diukur sesudah berlari lalu minum kopi', 'Hanya mengukur satu orang satu kali', 'Membandingkan orang yang tidur dengan yang minum kopi'], 'Hanya kopinya yang boleh berbeda. Kegiatan dan posisinya harus sama.'),
    baru('p5l', 1, r => { const n = bukan(r, r => r(14, 36), x => [17, 21, 27, 18, 28, 16, 30, 20, 32, 15, 26, 19, 34].includes(x)); return isi('p5l', 1, `Dalam 15 s terhitung ${n} denyut. Berapa denyut per menitnya?`, n * 4, 'kali/menit', ['%', 'mmHg'], `denyut per menit = ${n} × 4 = ${n * 4} kali/menit`); }),
    baru('p5m', 2, r => { const { a, p } = bukan(r, r => ({ a: pilih(r, [60, 65, 70, 75, 80, 84, 90]), p: r(6, 17) * 5 }), ({ a, p }) => !Number.isInteger(a * p / 100) || (a === 80 && [55, 60].includes(p)) || (a === 75 && [40, 60].includes(p)) || (a === 70 && p === 70)), z = a + a * p / 100; return isi('p5m', 2, `Denyut nadi naik dari ${a} menjadi ${z} kali/menit sesudah berlari. Berapa persen naiknya?`, p, '%', ['kali/menit', 'mmHg'], `kenaikan = (akhir − awal) / awal × 100%\nkenaikan = (${z} − ${a}) / ${a} × 100% = ${p}%`); })
  ]
};

// ═══ Pertemuan 6: pembuka bab, ditaruh di belakang supaya nomor pertemuan yang sudah dipakai siswa tidak bergeser ═══
const P6 = {
  menit: 11, tujuan: ['Mengurutkan sel, jaringan, organ, sistem organ, dan organisme', 'Menghitung perbesaran mikroskop dan ukuran sel yang sebenarnya'],
  langkah: [
    langkah('Tembok dari bawang',
      bicara(['box', 'Bot, kulit bawang ini kok seperti susunan bata?', 'bingung'], ['bot', 'Tiap "bata" itu satu sel. Tubuhmu juga tersusun dari sel, hanya bentuknya bermacam-macam.']),
      cek('Bagian terkecil penyusun makhluk hidup adalah…', ['Sel', 'Jaringan', 'Organ'], '**Sel** adalah unit terkecil penyusun makhluk hidup.', 'Jaringan dan organ masih bisa dibagi lagi.')),
    langkah('Masuk ke dalam tubuh',
      alat('MasukKeSel', 'Geser untuk masuk dari tubuh sampai ke satu sel jantung.', { misi: { teks: 'Datangi kelima tingkat.', hasil: 'Dari yang terkecil: sel, jaringan, organ, sistem organ, organisme.' } }),
      cekLain({ ...urut('', 1, 'Urutkan dari yang paling kecil.', ['Sel', 'Jaringan', 'Organ', 'Sistem organ'], 'Sesudah sistem organ barulah organisme, yaitu tubuh yang utuh.'), ya: 'Tiap tingkat tersusun dari tingkat di bawahnya.', tidak: 'Kumpulan sel yang sama disebut apa?' })),
    langkah('Tingkat yang mana?',
      alat('Pilah', 'Termasuk tingkat yang mana?', { sebut: 'Contoh', kotak: ['Sel', 'Jaringan', 'Organ', 'Sistem organ'], isi: [
        ['Satu sel darah putih', 0, 'Bekerja sendiri memburu kuman.'],
        ['Kumpulan sel otot yang sama', 1, 'Bentuk dan tugasnya sama.'],
        ['Paru-paru', 2, 'Tersusun dari beberapa jaringan.'],
        ['Mulut, lambung, dan usus yang bekerja sama', 3, 'Namanya sistem pencernaan.'],
        ['Lapisan pelapis di dalam pipi', 1, 'Banyak sel pipih yang berjajar.']
      ], misi: { teks: 'Cocokkan kelima contoh.', hasil: 'Jaringan: sel yang sama. Organ: beberapa jaringan. Sistem organ: beberapa organ.' } })),
    langkah('Sel hewan dan sel tumbuhan',
      tabel([['Bagian sel', 'Tugasnya', 'Ada di'], ['Membran sel', 'mengatur zat yang masuk dan keluar', 'hewan dan tumbuhan'], ['Inti sel', 'mengatur kegiatan sel', 'hewan dan tumbuhan'], ['Mitokondria', 'menghasilkan energi', 'hewan dan tumbuhan'], ['Dinding sel', 'membuat sel kaku', 'tumbuhan'], ['Kloroplas', 'tempat fotosintesis', 'tumbuhan']]),
      cek('Batang pohon tegak tanpa tulang, karena selnya punya…', ['Dinding sel', 'Inti sel', 'Membran sel'], 'Dinding sel yang kaku tersusun rapat seperti bata.', 'Bagian mana yang tidak dimiliki sel hewan?')),
    langkah('Menghitung ukuran sel',
      rumus('perbesaran = okuler × objektif'), rumus('ukuran sebenarnya = {ukuran gambar | perbesaran}'),
      contoh('Sel kulit bawang', 'Dengan perbesaran 100 kali, panjang satu sel bawang tampak 32 mm. Berapa panjang sebenarnya?', [['ukuran = {gambar | perbesaran}', 'ukuran = 32 / 100 = 0,32 mm']], '0,32 mm'),
      cekAngka('Lensa okuler 10 kali dan objektif 4 kali. Berapa perbesarannya?', 40, 'kali', '10 × 4 = 40.', 'Kedua lensa dikalikan, bukan dijumlahkan.', 'perbesaran = 10 × 4 = 40 kali')),
    langkah('Satu tingkat rusak, tingkat di atasnya terganggu',
      teks('Kalau banyak **sel** pelapis lambung rusak, **jaringan** pelapisnya luka. **Lambung** terasa perih, lalu **pencernaan** ikut terganggu.'),
      cek('Obat maag membantu jaringan pelapis lambung pulih. Yang ikut membaik sesudahnya adalah…', ['Kerja lambung dan pencernaan', 'Warna rambut', 'Ukuran tulang'], 'Tingkat di atasnya bergantung pada tingkat di bawahnya.', 'Lambung termasuk sistem organ apa?')),
    langkah('Ringkasan',
      catat('Urutannya: **sel, jaringan, organ, sistem organ, organisme**.', 'Sel tumbuhan punya **dinding sel** dan **kloroplas**.', 'Perbesaran = okuler × objektif.', 'Makhluk bersel satu tidak punya jaringan maupun organ.'))
  ],
  latihan: [
    pasang('p6a', 1, 'Pasangkan contoh dengan tingkatnya.', [['Neuron', 'sel'], ['Otot jantung', 'jaringan'], ['Ginjal', 'organ'], ['Jantung, pembuluh, dan darah', 'sistem organ']], 'Neuron adalah satu sel saraf.'),
    urut('p6b', 1, 'Urutkan dari yang paling besar.', ['Organisme', 'Sistem organ', 'Organ', 'Jaringan'], 'Di bawah jaringan masih ada sel.'),
    pg('p6c', 1, 'Kumpulan sel yang bentuk dan tugasnya sama disebut…', ['Jaringan', 'Organ', 'Sistem organ', 'Organisme'], 'Contohnya jaringan otot.'),
    bs('p6d', 1, 'Amuba memiliki jaringan dan organ.', false, 'Amuba bersel satu. Semua kegiatannya dikerjakan sel itu sendiri.'),
    isi('p6e', 1, 'Lensa okuler 10 kali dan objektif 40 kali. Berapa perbesarannya?', 400, 'kali', ['mm', '%'], 'perbesaran = 10 × 40 = 400 kali'),
    isi('p6f', 2, 'Dengan perbesaran 100 kali, sel daun tampak sepanjang 7 mm. Berapa mm panjang sebenarnya?', .07, 'mm', ['kali', 'cm'], 'ukuran = 7 / 100 = 0,07 mm'),
    pg('p6g', 1, 'Bagian sel yang mengatur kegiatan sel adalah…', ['Inti sel', 'Membran sel', 'Dinding sel', 'Kloroplas'], 'Inti menyimpan petunjuk kerja sel.'),
    semua('p6h', 2, 'Pilih semua bagian yang dimiliki sel hewan.', ['Membran sel', 'Inti sel', 'Mitokondria'], ['Dinding sel'], 'Dinding sel dan kloroplas hanya ada di sel tumbuhan.'),
    pg('p6i', 2, 'Hasil pengamatan tiga sel ditunjukkan tabel. Sel tumbuhan yang bisa berfotosintesis adalah…', ['Q', 'P', 'R', 'P dan R'], 'Harus punya dinding sel dan kloroplas.', { tabel: [['Sel', 'Dinding sel', 'Kloroplas'], ['P', 'tidak ada', 'tidak ada'], ['Q', 'ada', 'ada'], ['R', 'ada', 'tidak ada']], tabelPolos: true }),
    isi('p6j', 3, 'Diameter satu sel darah merah 0,008 mm. Berapa sel yang berjajar sepanjang 4 mm?', 500, 'sel', ['mm', 'kali'], 'banyak sel = 4 / 0,008 = 500 sel'),
    pg('p6k', 2, 'Sariawan adalah luka di lapisan dalam mulut. Tingkat yang pertama kali rusak adalah…', ['Sel dan jaringan pelapis', 'Seluruh sistem pencernaan', 'Organ lambung', 'Seluruh tubuh'], 'Kerusakan mulai dari sel, lalu jaringannya.'),
    baru('p6l', 1, r => { const { o, b } = bukan(r, r => ({ o: pilih(r, [5, 10, 15]), b: pilih(r, [4, 10, 20, 40, 100]) }), ({ o, b }) => o === 10 && (b === 40 || b === 4)); return isi('p6l', 1, `Lensa okuler ${o} kali dan objektif ${b} kali. Berapa perbesarannya?`, o * b, 'kali', ['mm', '%'], `perbesaran = ${o} × ${b} = ${angka(o * b)} kali`); }),
    baru('p6m', 2, r => { const { g, p } = bukan(r, r => ({ g: r(6, 45), p: pilih(r, [100, 200, 400]) }), ({ g, p }) => (p === 100 && (g === 7 || g === 32)) || b(g / p) !== +(g / p).toFixed(3)); return isi('p6m', 2, `Dengan perbesaran ${p} kali, sebuah sel tampak sepanjang ${g} mm. Berapa mm panjang sebenarnya?`, b(g / p), 'mm', ['kali', 'cm'], `ukuran = ${g} / ${p} = ${angka(b(g / p), 3)} mm`); })
  ]
};

// ═══ Cek awal dan cek akhir: setara nomor demi nomor ═══
const soalCek = (p, ...a) => ({ ...pg(...a), p });
const cekAwal = [
  soalCek(1, 'a1', 1, 'Pencernaan pati dimulai di…', ['Mulut', 'Lambung', 'Usus halus', 'Usus besar'], 'Air liur mengandung amilase.'),
  soalCek(1, 'a2', 1, 'Enzim yang memecah protein di lambung adalah…', ['Pepsin', 'Amilase', 'Lipase', 'Empedu'], 'Pepsin bekerja di tempat yang asam.'),
  soalCek(2, 'a3', 2, 'Makanan berisi 20 g karbohidrat, 5 g protein, dan 4 g lemak. Energinya…', ['136 kkal', '116 kkal', '29 kkal', '261 kkal'], energi(20, 5, 4)),
  soalCek(2, 'a4', 1, 'Zat makanan yang tugas utamanya membangun sel adalah…', ['Protein', 'Karbohidrat', 'Serat', 'Air'], 'Tubuh yang sedang tumbuh memerlukan cukup protein.'),
  soalCek(3, 'a5', 1, 'Bagian darah yang membawa oksigen adalah…', ['Sel darah merah', 'Sel darah putih', 'Keping darah', 'Plasma'], 'Hemoglobin di dalamnya mengikat O₂.'),
  soalCek(3, 'a6', 2, 'Denyut jantung 70 kali/menit, tiap denyut 80 mL. Curah jantungnya…', ['5.600 mL/menit', '150 mL/menit', '4.900 mL/menit', '6.400 mL/menit'], 'C = 70 × 80 = 5.600 mL/menit'),
  soalCek(3, 'a7', 1, 'Darah dari paru-paru masuk ke jantung lewat…', ['Serambi kiri', 'Serambi kanan', 'Bilik kiri', 'Bilik kanan'], 'Darahnya kaya oksigen.'),
  soalCek(4, 'a8', 1, 'Pembuluh yang membawa darah kembali ke jantung adalah…', ['Vena', 'Arteri', 'Kapiler', 'Aorta'], 'Vena punya katup supaya darah tidak berbalik.'),
  soalCek(4, 'a9', 2, 'Orang bergolongan A bisa menerima darah dari…', ['A dan O', 'A dan B', 'AB saja', 'Semua golongan'], 'Ia punya anti-B, jadi darah B dan AB tidak cocok.'),
  soalCek(5, 'a10', 1, 'Dalam 15 s terhitung 22 denyut. Denyut per menitnya…', ['88 kali', '66 kali', '44 kali', '330 kali'], 'denyut per menit = 22 × 4 = 88 kali'),
  soalCek(5, 'a11', 1, 'Kekurangan hemoglobin disebut…', ['Anemia', 'Hipertensi', 'Varises', 'Diare'], 'Gejalanya cepat lelah dan pucat.'),
  soalCek(6, 'a12', 1, 'Urutan dari yang terkecil adalah…', ['Sel, jaringan, organ, sistem organ', 'Jaringan, sel, organ, sistem organ', 'Organ, jaringan, sel, sistem organ', 'Sel, organ, jaringan, sistem organ'], 'Jaringan tersusun dari sel yang sama.'),
  soalCek(6, 'a13', 2, 'Perbesaran 200 kali, sel tampak 18 mm. Panjang sebenarnya…', ['0,09 mm', '0,9 mm', '3.600 mm', '11 mm'], 'ukuran = 18 / 200 = 0,09 mm')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Pencernaan protein dimulai di…', ['Lambung', 'Mulut', 'Kerongkongan', 'Usus besar'], 'Pepsin di lambung mulai memecah protein.'),
  soalCek(1, 'b2', 1, 'Enzim yang memecah lemak adalah…', ['Lipase', 'Pepsin', 'Amilase', 'Tripsin'], 'Lipase bekerja di usus halus, dibantu empedu.'),
  soalCek(2, 'b3', 2, 'Makanan berisi 32 g karbohidrat, 6 g protein, dan 3 g lemak. Energinya…', ['179 kkal', '164 kkal', '41 kkal', '369 kkal'], energi(32, 6, 3)),
  soalCek(2, 'b4', 1, 'Zat makanan yang energinya paling besar tiap gram adalah…', ['Lemak', 'Karbohidrat', 'Protein', 'Vitamin'], 'Lemak 9 kkal tiap gram.'),
  soalCek(3, 'b5', 1, 'Bagian darah yang melawan kuman adalah…', ['Sel darah putih', 'Sel darah merah', 'Keping darah', 'Hemoglobin'], 'Jumlahnya naik saat tubuh terinfeksi.'),
  soalCek(3, 'b6', 2, 'Denyut jantung 110 kali/menit, tiap denyut 90 mL. Curah jantungnya…', ['9.900 mL/menit', '200 mL/menit', '8.100 mL/menit', '12.100 mL/menit'], 'C = 110 × 90 = 9.900 mL/menit'),
  soalCek(3, 'b7', 1, 'Darah dipompa ke seluruh tubuh oleh…', ['Bilik kiri', 'Bilik kanan', 'Serambi kiri', 'Serambi kanan'], 'Dindingnya paling tebal.'),
  soalCek(4, 'b8', 1, 'Pembuluh yang dindingnya hanya satu lapis sel adalah…', ['Kapiler', 'Arteri', 'Vena', 'Aorta'], 'Di sanalah zat bertukar.'),
  soalCek(4, 'b9', 2, 'Orang bergolongan O bisa menerima darah dari…', ['O saja', 'A dan O', 'AB dan O', 'Semua golongan'], 'Ia punya anti-A dan anti-B.'),
  soalCek(5, 'b10', 1, 'Dalam 15 s terhitung 25 denyut. Denyut per menitnya…', ['100 kali', '75 kali', '50 kali', '375 kali'], 'denyut per menit = 25 × 4 = 100 kali'),
  soalCek(5, 'b11', 1, 'Arteri yang menyempit karena timbunan lemak disebut…', ['Aterosklerosis', 'Anemia', 'Varises', 'Sembelit'], 'Kalau terjadi di jantung, bisa menyebabkan serangan jantung.'),
  soalCek(6, 'b12', 1, 'Beberapa jaringan yang bekerja bersama membentuk…', ['Organ', 'Sel', 'Organisme', 'Kloroplas'], 'Contohnya jantung.'),
  soalCek(6, 'b13', 2, 'Perbesaran 200 kali, sel tampak 14 mm. Panjang sebenarnya…', ['0,07 mm', '0,7 mm', '2.800 mm', '14,3 mm'], 'ukuran = 14 / 200 = 0,07 mm')
];

// ═══ Kartu ingat (ditambahkan di belakang kartu topik tubuh) ═══
const kartu = [
  ['Mekanis dan kimiawi', 'Mekanis mengecilkan makanan. Kimiawi mengubah zatnya dengan enzim.'],
  ['Lipase', 'Memecah lemak di usus halus, dibantu empedu.'],
  ['Tugas usus besar', 'Menyerap kembali air. Kalau terlalu sedikit diserap, terjadi diare.'],
  ['Empedu', 'Dibuat hati. Memecah lemak menjadi butir kecil supaya mudah dicerna lipase.'],
  ['Kelenjar pencernaan', 'Kelenjar ludah, hati, dan pankreas. Membantu tanpa dilewati makanan.'],
  ['Gerak peristaltik', 'Otot saluran cerna meremas bergantian, mendorong makanan.'],
  ['Energi makanan', 'K × 4 + P × 4 + L × 9, dalam kkal.'],
  ['Oralit', 'Pengganti air dan garam yang hilang saat diare.'],
  ['Plasma', 'Bagian cair darah, 55%. Membawa sari makanan, hormon, dan CO₂.'],
  ['Keping darah', 'Menghentikan perdarahan. Nama lainnya trombosit.'],
  ['Serambi dan bilik', 'Serambi menerima darah, bilik memompanya keluar.'],
  ['Kanan dan kiri jantung', 'Kanan miskin O₂, kiri kaya O₂.'],
  ['Hemoglobin', 'Zat di sel darah merah yang mengikat O₂. Bahannya zat besi.'],
  ['Curah jantung', 'C = d × V. Contoh: 80 × 65 = 5.200 mL/menit.'],
  ['Katup vena', 'Mencegah darah turun kembali.'],
  ['Golongan AB', 'Bisa menerima dari semua golongan, karena tidak punya antibodi A dan B.'],
  ['Golongan O', 'Sel darahnya tidak punya antigen A dan B. Hanya bisa menerima dari O.'],
  ['Sistolik dan diastolik', 'Tekanan saat jantung memompa dan saat mengendur. Ditulis 116/74.'],
  ['Anemia', 'Hemoglobin kurang. Tubuh cepat lelah.'],
  ['Kapiler', 'Dindingnya satu lapis sel. Tempat O₂, CO₂, dan sari makanan bertukar.'],
  ['Sel', 'Unit terkecil penyusun makhluk hidup.'],
  ['Urutan tingkat tubuh', 'Sel, jaringan, organ, sistem organ, organisme.'],
  ['Khas sel tumbuhan', 'Dinding sel dan kloroplas.'],
  ['Perbesaran mikroskop', 'Okuler × objektif. Contoh: 10 × 40 = 400 kali.']
];

// ═══ Tanya Bot: pilihan pertama selalu yang benar, urutannya diacak saat ditampilkan ═══
const tanya = [
  { tanya: 'Lambung kan asam sekali. Kenapa tidak ikut tercerna?', alur: [
    { bot: 'Wajan dilapisi minyak supaya telur tidak menempel. Lambung dilapisi…', opsi: ['Lendir', 'Tulang'], ya: 'Lapisannya tebal dan terus diperbarui.', tidak: 'Harus sesuatu yang licin dan melindungi.' },
    { bot: 'Kalau lendirnya rusak, yang terasa…', opsi: ['Perih', 'Manis'], ya: 'Itulah maag.', tidak: 'Asam mengenai dinding yang tidak terlindung.' }
  ], tutup: 'Dinding lambung dilindungi lendir. Kalau lapisannya rusak, asam mengiritasi dindingnya dan terasa perih.' },
  { tanya: 'Kenapa lemak dikali 9, bukan 4?', alur: [
    { bot: '1 g lemak dan 1 g gula dibakar. Yang panasnya lebih banyak…', opsi: ['Lemak', 'Gula'], ya: 'Lebih dari dua kali lipatnya.', tidak: 'Minyak lebih mudah menyala besar, kan?' },
    { bot: 'Kalau tubuh ingin menyimpan energi dengan ringkas, ia memilih…', opsi: ['Lemak', 'Gula'], ya: 'Satu gram memuat paling banyak energi.', tidak: 'Pilih yang energinya paling besar tiap gram.' }
  ], tutup: 'Angka 9 dan 4 berasal dari pengukuran energi tiap gram. Karena padat energi, lemak menjadi cadangan tubuh.' },
  { tanya: 'Kanan dan kiri jantung di gambar kok terbalik?', alur: [
    { bot: 'Kamu berhadapan dengan teman. Tangan kanannya ada di sebelah mana bagimu?', opsi: ['Kiri', 'Kanan'], ya: 'Karena ia menghadapmu.', tidak: 'Coba bayangkan bersalaman.' },
    { bot: 'Gambar jantung dilihat seolah orangnya menghadap kita. Jadi sisi kanan jantung ada di…', opsi: ['Kiri gambar', 'Kanan gambar'], ya: 'Tepat.', tidak: 'Sama seperti tangan temanmu tadi.' }
  ], tutup: 'Kanan dan kiri selalu menurut pemilik jantungnya, bukan menurut yang melihat gambar.' },
  { tanya: 'Kenapa darah lewat jantung dua kali?', alur: [
    { bot: 'Darah yang baru dari kaki isinya banyak…', opsi: ['CO₂', 'O₂'], ya: 'Jadi harus ke paru-paru dulu.', tidak: 'O₂-nya sudah dipakai sel.' },
    { bot: 'Sesudah lewat kapiler paru-paru, tekanannya turun. Supaya sampai ke kaki lagi, darah perlu…', opsi: ['Dipompa sekali lagi', 'Menunggu'], ya: 'Itu tugas bilik kiri.', tidak: 'Dorongannya sudah lemah.' }
  ], tutup: 'Sekali untuk ke paru-paru, sekali untuk ke seluruh tubuh. Karena itu disebut peredaran darah ganda.' },
  { tanya: 'Kenapa vena tampak biru?', alur: [
    { bot: 'Darah yang diambil dari vena saat donor warnanya…', opsi: ['Merah tua', 'Biru'], ya: 'Tidak pernah biru.', tidak: 'Coba ingat kantong darah.' },
    { bot: 'Yang membuatnya tampak biru dari luar adalah…', opsi: ['Cahaya yang melewati kulit', 'Zat biru di darah'], ya: 'Kulit memantulkan warnanya secara berbeda.', tidak: 'Darahnya merah tua, kan?' }
  ], tutup: 'Darah selalu merah. Warna biru hanya kesan, karena cahaya merah masuk lebih dalam ke kulit dan yang kembali ke mata lebih banyak biru.' },
  { tanya: 'Cara cepat menentukan donor yang cocok?', alur: [
    { bot: 'Lihat antigen donornya. Donor B punya antigen…', opsi: ['B', 'A'], ya: 'Sesuai namanya.', tidak: 'Nama golongan sama dengan antigennya.' },
    { bot: 'Penerimanya A. Antigen B bagi dia…', opsi: ['Asing', 'Dikenal'], ya: 'Jadi tidak boleh.', tidak: 'Golongan A hanya mengenal antigen A.' }
  ], tutup: 'Tanya satu hal: adakah antigen donor yang tidak dimiliki penerima? Kalau ada, tidak cocok.' },
  { tanya: '116/74 itu pecahan bukan?', alur: [
    { bot: 'Garis miring di alamat rumah, RT 3/RW 5, dibaca…', opsi: ['Pemisah dua angka', 'Dibagi'], ya: 'Tensi juga begitu.', tidak: 'Kamu tidak membagi RT dengan RW.' },
    { bot: 'Angka yang lebih besar adalah tekanan saat jantung…', opsi: ['Memompa', 'Mengendur'], ya: 'Namanya sistolik.', tidak: 'Saat mendorong, tekanannya naik.' }
  ], tutup: 'Dibaca "116 per 74", artinya sistolik 116 mmHg dan diastolik 74 mmHg. Tidak ada yang dibagi.' },
  { tanya: 'Kenapa kenaikan denyut dibagi denyut awal?', alur: [
    { bot: 'Tinggimu dulu 100 cm, sekarang 150 cm. Kamu membandingkan tambahannya dengan…', opsi: ['Tinggi yang dulu', 'Tinggi yang sekarang'], ya: 'Naiknya 50%.', tidak: 'Naik dari mana? Dari yang dulu.' },
    { bot: 'Denyut 80 menjadi 120. Pembaginya…', opsi: ['80', '120'], ya: 'Hasilnya 50%.', tidak: 'Cari denyut sebelum berlari.' }
  ], tutup: 'Persen kenaikan selalu dibandingkan dengan keadaan sebelum berubah.' },
  { tanya: 'Kenapa habis makan jadi mengantuk?', alur: [
    { bot: 'Sesudah makan, organ yang paling sibuk…', opsi: ['Lambung dan usus', 'Mata'], ya: 'Aliran darah ke sana bertambah.', tidak: 'Makanannya sedang berada di mana?' },
    { bot: 'Makan sangat banyak sekaligus, rasa kantuknya…', opsi: ['Lebih terasa', 'Hilang'], ya: 'Itu yang banyak dilaporkan orang.', tidak: 'Ingat habis makan kenduri.' }
  ], tutup: 'Tubuh beralih ke mode mencerna dan beristirahat, dan hormon sesudah makan ikut membuat mengantuk. Kurang tidur membuatnya makin terasa.' },
  { tanya: 'Kenapa darah berhenti sendiri kalau luka kecil?', alur: [
    { bot: 'Keran bocor kecil bisa ditutup dengan…', opsi: ['Sumbat', 'Air lagi'], ya: 'Darah punya sumbatnya sendiri.', tidak: 'Harus ada yang menutup lubangnya.' },
    { bot: 'Sumbatnya dibuat oleh…', opsi: ['Keping darah', 'Sel darah putih'], ya: 'Lalu mengering menjadi keropeng.', tidak: 'Yang putih bertugas melawan kuman.' }
  ], tutup: 'Keping darah berkumpul dan membentuk jaring yang menutup luka. Luka besar tetap harus ditekan dan dibawa ke petugas kesehatan.' },
  { tanya: 'Semua sel bentuknya sama?', alur: [
    { bot: 'Sel saraf harus mengirim pesan jauh. Bentuk yang cocok…', opsi: ['Panjang seperti kabel', 'Bulat seperti bola'], ya: 'Itu bentuk neuron.', tidak: 'Bayangkan kabel yang mengantar listrik.' },
    { bot: 'Sel darah merah harus lewat pembuluh yang sempit. Selnya…', opsi: ['Pipih dan lentur', 'Kaku dan besar'], ya: 'Jadi bisa menyelip satu per satu.', tidak: 'Yang kaku akan tersangkut.' }
  ], tutup: 'Tidak sama. Bentuk sel cocok dengan tugasnya: neuron panjang, sel darah merah pipih, sel pelapis berjajar rapat.' }
];

export default {
  id: 'ipa8-1', pertemuan: [P1, P2, P3, P4, P5, P6], cekAwal, cekAkhir, kartu, tanya,
  alat: { JalanMakanan, Pilah, EnergiPiring, PutarJantung, CurahJantung, CocokDarah, BacaTensi, MasukKeSel }
};
