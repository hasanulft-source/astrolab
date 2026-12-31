// IPA IX, Bab 4: Pewarisan Sifat dan Bioteknologi. Isi permanen untuk siswa: materi tujuh pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
import { AdonanRagi, DarahAnak, EnamBelas, PapanSilang, RantaiDNA, SemaiBiji, Silsilah, SisipGen } from '../../alat/warisan';
import { Pilah } from '../../alat/ukur';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, ingat, isi, lab, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const bukan = (r, buat, tolak) => { let x; do x = buat(r); while (tolak(x)); return x; };

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 11, tujuan: ['Menjelaskan hubungan kromosom, DNA, dan gen', 'Menghitung banyak basa dan kromosom'],
  langkah: [
    langkah('Kenapa mirip ibu?',
      bicara(['box', 'Kata nenek, hidungku mirip ibu, telingaku mirip ayah. Aku ini campuran?', 'biasa'], ['bot', 'Kurang lebih. Kamu menerima setengah petunjuk dari ibu dan setengah dari ayah.']),
      cek('Petunjuk pembuat tubuh itu disimpan di dalam…', ['Inti sel', 'Darah saja', 'Kulit saja'], 'Hampir setiap sel tubuhmu menyimpan salinan lengkapnya.', 'Bagian sel mana yang menjadi pusat pengatur?')),
    langkah('Dari sel sampai gen',
      tabel([['Bagian', 'Bayangkan seperti'], ['Inti sel', 'perpustakaan'], ['Kromosom', 'satu buku resep'], ['DNA', 'tulisan panjang di dalam buku'], ['Gen', 'satu resep, misalnya warna mata']]),
      cekLain({ ...urut('', 1, 'Urutkan dari yang paling besar.', ['Sel', 'Inti sel', 'Kromosom', 'Gen'], 'Sel, inti sel, kromosom, lalu gen.'), ya: 'Gen adalah potongan pendek dari DNA di kromosom.', tidak: 'Mulai dari sel, lalu masuk makin dalam.' })),
    langkah('Tangga yang dipilin',
      teks('DNA berbentuk tangga terpilin. Anak tangganya terbuat dari pasangan **basa**. Ada empat basa: A, T, G, dan C.'),
      alat('RantaiDNA', 'Lengkapi pasangannya dari kiri ke kanan.', { misi: { teks: 'Lengkapi keenam pasangan.', hasil: 'A selalu dengan T, G selalu dengan C. Satu sisi sudah cukup untuk menebak sisi lainnya.' } }),
      cek('Satu sisi DNA berurutan GAT. Sisi pasangannya…', ['CTA', 'GAT', 'TCG'], 'G dengan C, A dengan T, T dengan A.', 'Pasangkan satu per satu.')),
    langkah('Menghitung basa',
      teks('Karena selalu berpasangan, banyak A sama dengan banyak T. Banyak G sama dengan banyak C.'),
      contoh('Sepotong DNA', 'Sepotong DNA berisi 120 basa. 35 di antaranya A. Berapa banyak G?', [['T = A', 'T = 35', 'A dan T berjumlah 70.'], ['G + C = seluruhnya − (A + T)', 'G + C = 120 − 70 = 50'], ['G = (G + C) / 2', 'G = 50 / 2 = 25']], '25'),
      cekAngka('Sepotong DNA berisi 80 basa. 12 di antaranya C. Berapa banyak A?', 28, 'basa', 'G juga 12. Sisanya 56, dibagi dua.', 'Cari dulu banyak G, lalu sisanya dibagi dua.', 'G + C = 12 + 12 = 24\nA + T = 80 − 24 = 56\nA = 56 / 2 = 28 basa')),
    langkah('Kromosom berpasangan',
      teks('Sel tubuh manusia punya **46 kromosom**, atau 23 pasang. Satu dari tiap pasang berasal dari ibu, satu lagi dari ayah.'),
      banding(['Sel tubuh', 'petrol', '46 kromosom', 'Berpasangan, ditulis **2n**'], ['Sel kelamin', 'amber', '23 kromosom', 'Tidak berpasangan, ditulis **n**']),
      cekAngka('Sel tubuh kucing punya 38 kromosom. Berapa kromosom di sel telurnya?', 19, 'kromosom', 'Sel kelamin berisi setengahnya.', 'Sel kelamin hanya membawa satu dari tiap pasang.', 'n = 38 / 2 = 19 kromosom')),
    langkah('Kenapa harus setengah?',
      cek('Kalau sel telur dan sel sperma masing-masing membawa 46 kromosom, anaknya akan punya…', ['92 kromosom', '46 kromosom', '23 kromosom'], 'Generasi berikutnya jadi 184. Karena itu sel kelamin dibuat dengan setengahnya.', 'Jumlahkan dari kedua orang tua.'),
      ingat('23 + 23 = 46. Jumlahnya selalu kembali seperti semula.')),
    langkah('Ringkasan',
      catat('**Gen** adalah bagian DNA yang membawa petunjuk satu sifat.', 'Pasangan basa: **A dengan T, G dengan C**.', 'Sel tubuh **2n**, sel kelamin **n**.', 'Manusia: 46 kromosom di sel tubuh, 23 di sel kelamin.'))
  ],
  latihan: [
    pg('p1a', 1, 'Potongan DNA yang membawa petunjuk satu sifat disebut…', ['Gen', 'Kromosom', 'Inti sel', 'Basa'], 'Satu kromosom berisi banyak gen.'),
    pasang('p1b', 1, 'Pasangkan basa dengan pasangannya.', [['A', 'T'], ['G', 'C']], 'A dengan T, G dengan C.'),
    pg('p1c', 1, 'Pasangan untuk urutan basa CCAGT adalah…', ['GGTCA', 'CCAGT', 'GGTGA', 'TTCAG'], 'C dengan G, C dengan G, A dengan T, G dengan C, T dengan A.'),
    isi('p1d', 1, 'Sel daun padi punya 24 kromosom. Berapa kromosom di serbuk sarinya?', 12, 'kromosom', ['pasang gen', 'basa'], 'Serbuk sari membawa sel kelamin.\nn = 24 / 2 = 12 kromosom'),
    isi('p1e', 2, 'Sepotong DNA berisi 200 basa. 64 di antaranya T. Berapa banyak G?', 36, 'basa', ['kromosom', 'gen'], 'A + T = 64 + 64 = 128\nG + C = 200 − 128 = 72\nG = 72 / 2 = 36 basa'),
    bs('p1f', 1, 'Sel kulit dan sel hatimu punya jumlah kromosom yang sama.', true, 'Keduanya sel tubuh, jadi sama-sama 46.'),
    isi('p1g', 2, 'Pada sepotong DNA, 30% basanya adalah A. Berapa persen basanya yang G?', 20, '%', ['basa', 'gen'], 'A + T = 30% + 30% = 60%\nG + C = 100% − 60% = 40%\nG = 40% / 2 = 20%'),
    urut('p1h', 1, 'Urutkan dari yang paling kecil.', ['Basa', 'Gen', 'Kromosom', 'Inti sel'], 'Gen tersusun dari banyak basa, kromosom memuat banyak gen, dan semuanya ada di inti sel.'),
    semua('p1i', 2, 'Pilih semua yang benar tentang kromosom manusia.', ['Sel tubuh punya 23 pasang', 'Setengahnya berasal dari ibu', 'Sel telur punya 23'], ['Sel sperma punya 46'], 'Sel sperma juga hanya punya 23.'),
    pg('p1j', 2, 'Data basa pada empat potong DNA. Potong mana yang datanya pasti salah catat?', ['R', 'P', 'Q', 'S'], 'Pada R, banyak A 25 tetapi T 20. Keduanya harus sama.', { tabel: [['Potong', 'A', 'T', 'G', 'C'], ['P', '30', '30', '20', '20'], ['Q', '15', '15', '35', '35'], ['R', '25', '20', '28', '27'], ['S', '40', '40', '10', '10']], tabelPolos: true }),
    pg('p1k', 3, 'Kuda punya 64 kromosom dan keledai 62. Anak keduanya, bagal, punya 63 kromosom. Bagal hampir selalu mandul, karena…', ['Kromosomnya tidak bisa berpasangan dengan lengkap', 'Kromosomnya terlalu banyak', 'Bagal tidak punya DNA', 'Bagal terlalu kuat'], 'Bagal menerima 32 dari kuda dan 31 dari keledai. Jumlah ganjil itu mengganggu pembentukan sel kelamin.'),
    baru('p1l', 1, r => { const [n, k] = pilih(r, [['ayam', 78], ['anjing', 78], ['sapi', 60], ['jagung', 20], ['lalat buah', 8], ['tomat', 24], ['kelinci', 44], ['bawang merah', 16]]); return isi('p1l', 1, `Sel tubuh ${n} punya ${k} kromosom. Berapa kromosom di sel kelaminnya?`, k / 2, 'kromosom', ['basa', 'gen'], `n = ${k} / 2 = ${k / 2} kromosom`); }),
    baru('p1m', 2, r => { const { N, a } = bukan(r, r => ({ N: r(5, 20) * 20, a: r(8, 60) }), ({ N, a }) => 2 * a >= N - 10 || (N === 200 && a === 64) || (N === 120 && a === 35)), g = (N - 2 * a) / 2; return isi('p1m', 2, `Sepotong DNA berisi ${N} basa. ${a} di antaranya A. Berapa banyak C?`, g, 'basa', ['kromosom', 'gen'], `A + T = ${a} + ${a} = ${2 * a}\nG + C = ${N} − ${2 * a} = ${N - 2 * a}\nC = ${N - 2 * a} / 2 = ${g} basa`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 13, tujuan: ['Membedakan genotipe dan fenotipe', 'Meramal keturunan persilangan satu sifat'],
  langkah: [
    langkah('Biji hijau yang hilang',
      bicara(['box', 'Kebun Mendel aneh. Biji kuning dan hijau disilangkan, anaknya kuning semua. Hijaunya ke mana?', 'sedih'], ['bot', 'Tidak hilang. Ia bersembunyi, lalu muncul lagi pada cucunya.']),
      cek('Sifat yang muncul walaupun gennya hanya satu disebut…', ['Dominan', 'Resesif', 'Campuran'], 'Kuning **dominan** terhadap hijau. Hijau disebut **resesif**.', 'Artinya "menguasai".')),
    langkah('Bahasa persilangan',
      tabel([['Istilah', 'Artinya'], ['Dominan (K)', 'ditulis dengan huruf besar'], ['Resesif (k)', 'ditulis dengan huruf kecil'], ['Genotipe', 'susunan gennya, misalnya Kk'], ['Fenotipe', 'yang tampak, misalnya kuning']]),
      cek('Genotipe Kk pada kacang ercis menghasilkan biji…', ['Kuning', 'Hijau', 'Setengah kuning, setengah hijau'], 'Satu gen K sudah cukup untuk membuatnya kuning.', 'Siapa yang dominan?')),
    langkah('Kembar atau campur',
      banding(['Homozigot', 'petrol', 'Dua gen yang **sama**', 'KK atau kk'], ['Heterozigot', 'amber', 'Dua gen yang **berbeda**', 'Kk', 'Membawa sifat resesif yang tidak tampak'])),
    langkah('Papan persilangan',
      teks('Tiap induk menyumbang **satu** dari dua gennya. Papan ini menunjukkan semua pertemuan yang mungkin.'),
      alat('PapanSilang', 'Ubah gen kedua induknya. Cari yang diminta.', { awal: [0, 2], misi: { cari: { kuning: 3, hijau: 1 }, teks: 'Cari dua induk yang keturunannya 75% kuning dan 25% hijau.', hasil: 'Kedua induknya Kk. Keduanya kuning, tetapi menyimpan gen hijau.' } })),
    langkah('Menghitung peluang',
      rumus('peluang = kotak yang dicari / semua kotak × 100%', ['peluang', 'kemungkinan muncul', '%']),
      contoh('Kk dengan kk', 'Ercis Kk disilangkan dengan kk. Berapa peluang bijinya hijau?', [['kotak yang mungkin', 'Kk, Kk, kk, kk', 'Hijau hanya kk, ada 2 dari 4 kotak.'], ['peluang = kotak hijau / semua kotak × 100%', 'peluang = 2 / 4 × 100% = 50%']], '50%'),
      cekAngka('KK disilangkan dengan Kk. Berapa peluang bijinya kuning?', 100, '%', 'KK dan Kk dua-duanya kuning.', 'Isi keempat kotaknya: KK, KK, Kk, Kk.', 'peluang = 4 / 4 × 100% = 100%')),
    langkah('Peluang bukan kepastian',
      alat('SemaiBiji', 'Induknya Kk dan Kk. Semai sedikit dulu, lalu semai banyak.', { misi: { teks: 'Semai sampai paling sedikit 240 biji.', hasil: 'Dengan 4 biji hasilnya bisa meleset jauh. Dengan ratusan biji, hasilnya mendekati 75%.' } }),
      cekAngka('Dari 320 biji hasil Kk × Kk, kira-kira berapa yang hijau menurut ramalan?', 80, 'biji', 'Seperempatnya.', 'Yang hijau 1 dari 4 kotak.', 'hijau = 1 / 4 × 320 = 80 biji')),
    langkah('Ringkasan',
      lab('Silangkan ercis kuning dan hijau, hitung 40 bijinya, lalu pecahkan misteri tanaman tanpa label.'),
      catat('**Genotipe** susunan gennya, **fenotipe** yang tampak.', 'Homozigot: KK atau kk. Heterozigot: Kk.', 'Kk × Kk menghasilkan genotipe 1 KK : 2 Kk : 1 kk.', 'Fenotipenya 3 kuning : 1 hijau.'))
  ],
  latihan: [
    pasang('p2a', 1, 'Pasangkan istilah dengan contohnya.', [['Homozigot dominan', 'TT'], ['Heterozigot', 'Tt'], ['Homozigot resesif', 'tt']], 'Huruf besar untuk gen dominan.'),
    pg('p2b', 1, 'Batang tinggi (T) dominan terhadap pendek (t). Tanaman Tt berbatang…', ['Tinggi', 'Pendek', 'Sedang', 'Tidak tumbuh'], 'Satu gen T sudah cukup.'),
    isi('p2c', 1, 'Tanaman tt disilangkan dengan Tt. Berapa persen keturunannya yang diperkirakan pendek?', 50, '%', ['tanaman', 'cm'], 'Kotaknya Tt, Tt, tt, tt.\npeluang = 2 / 4 × 100% = 50%'),
    bs('p2d', 1, 'Dua tanaman berfenotipe sama pasti bergenotipe sama.', false, 'TT dan Tt sama-sama tinggi, tetapi genotipenya berbeda.'),
    pg('p2e', 2, 'Dua marmut berbulu hitam punya anak berbulu putih. Putih resesif. Genotipe kedua induknya…', ['Hh dan Hh', 'HH dan HH', 'HH dan Hh', 'hh dan hh'], 'Anak putih bergenotipe hh, jadi tiap induk menyumbang satu h.'),
    isi('p2f', 2, 'Dari persilangan Tt × Tt diperoleh 180 tanaman. Berapa yang diperkirakan tinggi?', 135, 'tanaman', ['%', 'cm'], 'tinggi = 3 / 4 × 180 = 135 tanaman'),
    isi('p2g', 2, 'Dari persilangan Kk × Kk diperoleh 200 biji. Berapa yang diperkirakan bergenotipe Kk?', 100, 'biji', ['%', 'gen'], 'Kk = 2 / 4 × 200 = 100 biji'),
    semua('p2h', 1, 'Pilih semua yang termasuk fenotipe.', ['Rambut keriting', 'Biji hijau', 'Batang pendek'], ['Kk'], 'Fenotipe adalah yang tampak. Kk adalah genotipe.'),
    pg('p2i', 2, 'Bunga ungu (U) dominan terhadap putih. Untuk mengetahui apakah suatu tanaman ungu bergenotipe UU atau Uu, sebaiknya disilangkan dengan…', ['Tanaman putih (uu)', 'Tanaman ungu lain', 'Tanaman UU', 'Tidak perlu disilangkan'], 'Kalau muncul anak berbunga putih, induk ungunya pasti Uu.'),
    pg('p2j', 2, 'Hasil empat persilangan ercis tinggi dan pendek. Induk persilangan mana yang paling mungkin Tt dan tt?', ['Q', 'P', 'R', 'S'], 'Tt × tt menghasilkan 50% tinggi dan 50% pendek. Data Q paling dekat.', { tabel: [['Persilangan', 'Tinggi', 'Pendek'], ['P', '91', '29'], ['Q', '58', '62'], ['R', '120', '0'], ['S', '0', '120']], tabelPolos: true }),
    isi('p2k', 3, 'Persilangan Kk × Kk menghasilkan 45 biji hijau. Kira-kira berapa biji semuanya?', 180, 'biji', ['%', 'gen'], 'hijau = 1 / 4 dari semuanya\nsemua = 45 × 4 = 180 biji'),
    baru('p2l', 1, r => { const [a, b, p] = pilih(r, [['TT', 'tt', 100], ['Tt', 'tt', 50], ['Tt', 'Tt', 75], ['TT', 'Tt', 100]]); return pg('p2l', 1, `Batang tinggi (T) dominan. Persilangan ${a} × ${b} menghasilkan tanaman tinggi sebanyak…`, [`${p}%`, ...['100%', '75%', '50%', '25%'].filter(x => x !== p + '%').slice(0, 3)], `peluang = ${p / 25} / 4 × 100% = ${p}%`); }),
    baru('p2m', 2, r => { const n = bukan(r, r => r(10, 90) * 4, x => [180, 200, 320].includes(x)), h = r(0, 1); return isi('p2m', 2, `Kelinci berbulu hitam Hh dikawinkan dengan Hh. Bulu putih resesif. Dari ${n} anak pada banyak kelahiran, kira-kira berapa yang ${h ? 'hitam' : 'putih'}?`, h ? n * 3 / 4 : n / 4, 'ekor', ['%', 'gen'], `${h ? 'hitam' : 'putih'} = ${h ? 3 : 1} / 4 × ${n} = ${h ? n * 3 / 4 : n / 4} ekor`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 13, tujuan: ['Menentukan gamet dari dua sifat', 'Meramal keturunan persilangan dua sifat'],
  langkah: [
    langkah('Dua sifat sekaligus',
      bicara(['box', 'Aku mau ercis yang bulat DAN hijau. Bisa dipesan?', 'senang'], ['bot', 'Bisa diramal peluangnya. Bentuk dan warna diwariskan sendiri-sendiri.']),
      tabel([['Sifat', 'Dominan', 'Resesif'], ['Bentuk biji', 'B, bulat', 'b, keriput'], ['Warna biji', 'K, kuning', 'k, hijau']]),
      cek('Biji bergenotipe Bbkk tampak…', ['Bulat hijau', 'Bulat kuning', 'Keriput hijau'], 'Bb bulat, kk hijau.', 'Baca dua huruf pertama, lalu dua huruf terakhir.')),
    langkah('Menyusun gamet',
      teks('**Gamet** adalah sel kelamin. Tiap gamet membawa **satu huruf dari tiap sifat**.'),
      contoh('Gamet dari BbKk', 'Tuliskan semua gamet dari induk BbKk.', [['B bertemu K dan k', 'BK, Bk'], ['b bertemu K dan k', 'bK, bk', 'Semuanya ada empat macam.']], 'BK, Bk, bK, bk'),
      cek('Gamet dari BBKk adalah…', ['BK dan Bk', 'BB dan Kk', 'BK, Bk, bK, dan bk'], 'Gen bentuknya hanya B, jadi pilihannya hanya dua.', 'Ambil satu huruf dari BB dan satu huruf dari Kk.')),
    langkah('Banyak macam gamet',
      rumus('g = 2ⁿ', ['g', 'banyak macam gamet', 'macam'], ['n', 'banyak pasangan gen yang heterozigot', 'pasang']),
      cekAngka('Berapa macam gamet dari induk BbKkTt?', 8, 'macam', '2 × 2 × 2 = 8.', 'Ada tiga pasangan yang heterozigot.', 'g = 2 × 2 × 2 = 8 macam')),
    langkah('Enam belas petak',
      alat('EnamBelas', 'Sorot keempat sifatnya, lalu hitung petaknya.', { misi: { teks: 'Sorot keempat jenis biji.', hasil: '9 bulat kuning, 3 bulat hijau, 3 keriput kuning, 1 keriput hijau.' } }),
      ingat('BbKk × BbKk menghasilkan fenotipe **9 : 3 : 3 : 1**.')),
    langkah('Jalan pintas',
      teks('Karena dua sifat itu diwariskan sendiri-sendiri, peluangnya tinggal dikalikan.'),
      contoh('Bulat dan hijau', 'Dari BbKk × BbKk, berapa peluang biji bulat hijau?', [['peluang bulat = 3 / 4', '3 / 4 = 0,75'], ['peluang hijau = 1 / 4', '1 / 4 = 0,25'], ['peluang = peluang bulat × peluang hijau', 'peluang = 0,75 × 0,25 = 0,1875 = 18,75%', 'Sama dengan 3 dari 16.']], '18,75%'),
      cekAngka('Dari 480 biji hasil BbKk × BbKk, kira-kira berapa yang keriput hijau?', 30, 'biji', 'Hanya 1 dari 16.', 'Lihat petak yang paling sedikit.', 'keriput hijau = 1 / 16 × 480 = 30 biji')),
    langkah('Dipakai petani',
      teks('Pemulia tanaman menyilangkan padi yang tahan rebah dengan padi yang tahan hama. Dari ratusan keturunan, dipilih yang punya kedua sifat baik.'),
      cek('Yang paling baik dipilih sebagai bibit tetap adalah tanaman bergenotipe…', ['Homozigot untuk sifat yang diinginkan', 'Heterozigot untuk semua sifat', 'Apa saja'], 'Keturunannya akan terus sama. Yang heterozigot masih bisa berubah-ubah.', 'Mana yang keturunannya tidak berubah?')),
    langkah('Ringkasan',
      lab('Isi papan enam belas kotak, tanam 160 biji, lalu cocokkan dengan 9 : 3 : 3 : 1.'),
      catat('Gamet membawa satu huruf dari tiap sifat.', '**g = 2ⁿ**, n banyak pasangan heterozigot.', 'BbKk × BbKk menghasilkan **9 : 3 : 3 : 1**.', 'Peluang dua sifat = hasil kali peluang masing-masing.'))
  ],
  latihan: [
    pg('p3a', 1, 'Fenotipe biji bbKK adalah…', ['Keriput kuning', 'Bulat kuning', 'Keriput hijau', 'Bulat hijau'], 'bb keriput, KK kuning.'),
    pg('p3b', 1, 'Gamet dari bbKk adalah…', ['bK dan bk', 'bb dan Kk', 'BK dan bk', 'bK saja'], 'Satu huruf dari bb dan satu huruf dari Kk.'),
    isi('p3c', 1, 'Berapa macam gamet dari induk TtRR?', 2, 'macam', ['%', 'biji'], 'Yang heterozigot hanya Tt.\nGametnya TR dan tR, jadi ada 2 macam.'),
    pasang('p3d', 1, 'Pada BbKk × BbKk, pasangkan fenotipe dengan banyak petaknya.', [['Bulat kuning', '9'], ['Bulat hijau', '3'], ['Keriput hijau', '1']], 'Perbandingannya 9 : 3 : 3 : 1.'),
    isi('p3e', 2, 'Dari 640 biji hasil BbKk × BbKk, kira-kira berapa yang bulat kuning?', 360, 'biji', ['%', 'macam'], 'bulat kuning = 9 / 16 × 640 = 360 biji'),
    isi('p3f', 2, 'Dari 208 biji hasil BbKk × BbKk, kira-kira berapa yang keriput kuning?', 39, 'biji', ['%', 'macam'], 'keriput kuning = 3 / 16 × 208 = 39 biji'),
    bs('p3g', 1, 'Biji bulat kuning pasti bergenotipe BBKK.', false, 'BbKk, BBKk, dan BbKK juga tampak bulat kuning.'),
    isi('p3h', 2, 'Tanaman BBKK disilangkan dengan bbkk. Berapa persen keturunannya yang bulat kuning?', 100, '%', ['biji', 'macam'], 'Semua keturunannya BbKk.\npeluang = 4 / 4 × 100% = 100%'),
    semua('p3i', 2, 'Pilih semua gamet yang bisa dibentuk oleh TtMm.', ['TM', 'tM', 'Tm'], ['Tt'], 'Tt berisi dua huruf dari sifat yang sama, jadi bukan gamet.'),
    pg('p3j', 2, 'Dari BbKk × bbkk diperoleh data ini. Kesimpulan yang tepat…', ['Keempat fenotipe muncul hampir sama banyak', 'Perbandingannya 9 : 3 : 3 : 1', 'Hanya sifat dominan yang muncul', 'Hanya sifat resesif yang muncul'], 'Gamet BbKk ada empat macam dan bertemu bk saja, jadi hasilnya kira-kira 1 : 1 : 1 : 1.', { tabel: [['Fenotipe', 'Banyak biji'], ['Bulat kuning', '51'], ['Bulat hijau', '49'], ['Keriput kuning', '52'], ['Keriput hijau', '48']], tabelPolos: true }),
    isi('p3k', 3, 'Dari TtMm × TtMm, berapa persen keturunannya yang bergenotipe ttmm?', 6.25, '%', ['tanaman', 'macam'], 'peluang tt = 1 / 4 = 0,25\npeluang mm = 1 / 4 = 0,25\npeluang = 0,25 × 0,25 × 100% = 6,25%'),
    baru('p3l', 1, r => { const { g, n } = bukan(r, r => { const g = [['B', 'B'], ['B', 'b'], ['b', 'b']], h = [['K', 'K'], ['K', 'k'], ['k', 'k']], a = g[r(0, 2)], b = h[r(0, 2)]; return { g: a.join('') + b.join(''), n: (a[0] !== a[1]) + (b[0] !== b[1]) }; }, x => x.g === 'BBKk'); return isi('p3l', 1, `Berapa macam gamet dari induk ${g}?`, 2 ** n, 'macam', ['%', 'biji'], `Pasangan yang heterozigot ada ${n}, jadi banyak gametnya ${2 ** n} macam.`); }),
    baru('p3m', 2, r => { const n = bukan(r, r => r(10, 60) * 16, x => [480, 640, 208].includes(x)), [f, k] = pilih(r, [['bulat kuning', 9], ['bulat hijau', 3], ['keriput kuning', 3], ['keriput hijau', 1]]); return isi('p3m', 2, `BbKk × BbKk menghasilkan ${n} biji. Kira-kira berapa yang ${f}?`, n * k / 16, 'biji', ['%', 'macam'], `${f} = ${k} / 16 × ${n} = ${n * k / 16} biji`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 12, tujuan: ['Meramal keturunan pada sifat antara', 'Meramal golongan darah dan jenis kelamin anak'],
  langkah: [
    langkah('Merah tambah putih',
      bicara(['box', 'Bunga pukul empat merah disilangkan dengan putih. Pasti merah, kan? Merah pasti dominan!', 'senang'], ['bot', 'Anaknya merah muda. Tidak ada yang menang.']),
      teks('Kalau tidak ada gen yang menguasai, yang heterozigot tampak **di antara** keduanya. Ini disebut sifat **intermediet**.')),
    langkah('Papan bunga',
      alat('PapanSilang', 'Coba silangkan sesama merah muda.', { antara: true, huruf: 'M', awal: [0, 2], misi: { p: 1, q: 1, teks: 'Silangkan merah muda dengan merah muda.', hasil: 'Hasilnya 1 merah : 2 merah muda : 1 putih.' } }),
      cekAngka('Dari 88 bunga hasil Mm × Mm, kira-kira berapa yang merah muda?', 44, 'bunga', 'Setengahnya.', 'Mm ada 2 dari 4 kotak.', 'merah muda = 2 / 4 × 88 = 44 bunga')),
    langkah('Golongan darah',
      tabel([['Golongan', 'Genotipe'], ['A', 'AA atau AO'], ['B', 'BB atau BO'], ['AB', 'AB'], ['O', 'OO']]),
      teks('A dan B sama kuat, jadi AB menunjukkan keduanya. O resesif.'),
      cek('Orang bergolongan A dengan genotipe AO membawa gen O yang…', ['Tidak tampak', 'Membuat golongannya O', 'Hilang'], 'Gen itu bisa diturunkan ke anaknya.', 'O bersifat resesif.')),
    langkah('Golongan darah anak',
      alat('DarahAnak', 'Atur gen kedua orang tuanya.', { misi: { empat: true, teks: 'Cari orang tua yang anaknya bisa bergolongan A, B, AB, dan O.', hasil: 'AO dengan BO. Keempat golongan sama besar peluangnya, 25%.' } }),
      cek('Ayah bergolongan AB dan ibu O. Anaknya tidak mungkin bergolongan…', ['AB', 'A', 'B'], 'Ibu selalu menyumbang O, jadi anaknya AO atau BO.', 'Ibu OO hanya bisa menyumbang gen apa?')),
    langkah('Anak laki-laki atau perempuan',
      teks('Perempuan punya kromosom **XX**, laki-laki **XY**. Ibu selalu menyumbang X. Ayah menyumbang X atau Y.'),
      cekAngka('Berapa peluang satu kelahiran menghasilkan anak perempuan?', 50, '%', 'Kotaknya XX, XX, XY, XY.', 'Perempuan 2 dari 4 kotak.', 'peluang = 2 / 4 × 100% = 50%'),
      cek('Pak Usman sudah punya tiga anak perempuan. Peluang anak keempatnya laki-laki…', ['Tetap 50%', 'Hampir 100%', 'Hanya 25%'], 'Tiap kelahiran berdiri sendiri. Kelahiran sebelumnya tidak memengaruhi.', 'Apakah sel sperma mengingat kelahiran sebelumnya?')),
    langkah('Tidak semua dari gen',
      teks('Banyak sifat dipengaruhi **banyak gen** dan **lingkungan**. Contohnya tinggi badan: gen memberi peluang, gizi dan tidur ikut menentukan.'),
      alat('Pilah', 'Mana yang diturunkan, mana yang tidak?', { sebut: 'Ciri', kotak: ['Diturunkan', 'Tidak diturunkan'], isi: [
        ['Golongan darah', 0, 'Ditentukan gen dari kedua orang tua.'],
        ['Bekas luka di lutut', 1, 'Luka tidak mengubah gen di sel kelamin.'],
        ['Bentuk daun telinga', 0, 'Dipengaruhi gen.'],
        ['Pandai bersepeda', 1, 'Itu hasil latihan.'],
        ['Rambut yang dicat', 1, 'Yang berubah hanya rambutnya, bukan gennya.']
      ], misi: { teks: 'Kelompokkan kelima ciri.', hasil: 'Yang diturunkan adalah gennya, bukan pengalaman hidupnya.' } })),
    langkah('Ringkasan',
      catat('Sifat **intermediet**: heterozigot tampak di antara keduanya, hasilnya 1 : 2 : 1.', 'Golongan darah: A dan B sama kuat, O resesif.', 'XX perempuan, XY laki-laki. Peluangnya masing-masing **50%**.', 'Banyak sifat dipengaruhi gen dan lingkungan sekaligus.'))
  ],
  latihan: [
    pg('p4a', 1, 'Pada sifat intermediet, tanaman merah MM disilangkan dengan putih mm. Keturunannya…', ['Merah muda semua', 'Merah semua', 'Putih semua', 'Setengah merah, setengah putih'], 'Semuanya Mm.'),
    isi('p4b', 1, 'Bunga merah muda (Mm) disilangkan dengan putih (mm). Berapa persen yang putih?', 50, '%', ['bunga', 'gen'], 'Kotaknya Mm, Mm, mm, mm.\npeluang = 2 / 4 × 100% = 50%'),
    pasang('p4c', 1, 'Pasangkan genotipe dengan golongan darahnya.', [['AO', 'A'], ['BB', 'B'], ['AB', 'AB'], ['OO', 'O']], 'O baru muncul kalau berpasangan.'),
    pg('p4d', 2, 'Ayah bergolongan A dan ibu B. Anak mereka O. Genotipe orang tuanya…', ['AO dan BO', 'AA dan BB', 'AA dan BO', 'AO dan BB'], 'Anak OO menerima satu O dari ayah dan satu O dari ibu.'),
    isi('p4e', 2, 'Orang tua bergenotipe AB dan OO. Berapa persen peluang anaknya bergolongan B?', 50, '%', ['anak', 'gen'], 'Kotaknya AO, AO, BO, BO.\npeluang = 2 / 4 × 100% = 50%'),
    bs('p4f', 1, 'Jenis kelamin anak ditentukan oleh kromosom dari sel sperma.', true, 'Sel telur selalu membawa X. Sel sperma membawa X atau Y.'),
    isi('p4g', 1, 'Dari 96 bunga hasil Mm × Mm pada sifat intermediet, kira-kira berapa yang merah?', 24, 'bunga', ['%', 'gen'], 'merah = 1 / 4 × 96 = 24 bunga'),
    semua('p4h', 2, 'Orang tuanya bergolongan A (AO) dan AB. Pilih semua golongan darah yang mungkin pada anaknya.', ['A', 'B', 'AB'], ['O'], 'Kotaknya AA, AB, AO, dan BO. Tidak ada OO.'),
    pg('p4i', 2, 'Bayi di sebuah rumah sakit bergolongan AB. Pasangan orang tua mana yang mungkin?', ['Pasangan 2', 'Pasangan 1', 'Pasangan 3', 'Pasangan 4'], 'Bayi AB menerima A dari satu orang tua dan B dari yang lain.', { tabel: [['Pasangan', 'Ayah', 'Ibu'], ['1', 'O', 'AB'], ['2', 'A', 'B'], ['3', 'A', 'O'], ['4', 'B', 'B']], tabelPolos: true }),
    pg('p4j', 2, 'Dua anak kembar identik dibesarkan di dua keluarga. Tinggi badannya berbeda 6 cm. Penyebab yang paling mungkin…', ['Gizi dan kebiasaan hidupnya berbeda', 'Gennya berbeda', 'Jumlah kromosomnya berbeda', 'Golongan darahnya berubah'], 'Kembar identik punya gen yang sama. Yang berbeda lingkungannya.'),
    isi('p4k', 3, 'Peluang tiap kelahiran anak perempuan 50%. Berapa persen peluang dua kelahiran berturut-turut perempuan semua?', 25, '%', ['anak', 'gen'], 'peluang = 0,5 × 0,5 × 100% = 25%'),
    baru('p4l', 1, r => { const n = bukan(r, r => r(6, 60) * 4, x => [88, 96].includes(x)), [f, k] = pilih(r, [['merah', 1], ['merah muda', 2], ['putih', 1]]); return isi('p4l', 1, `Mm × Mm pada sifat intermediet menghasilkan ${n} bunga. Kira-kira berapa yang ${f}?`, n * k / 4, 'bunga', ['%', 'gen'], `${f} = ${k} / 4 × ${n} = ${n * k / 4} bunga`); }),
    baru('p4m', 2, r => { const [a, b, g, p] = pilih(r, [['AO', 'OO', 'O', 50], ['AO', 'AO', 'O', 25], ['BO', 'BO', 'B', 75], ['AO', 'BO', 'AB', 25], ['AA', 'BB', 'AB', 100], ['AB', 'AB', 'AB', 50], ['BO', 'OO', 'B', 50]]); return isi('p4m', 2, `Orang tua bergenotipe ${a} dan ${b}. Berapa persen peluang anaknya bergolongan ${g}?`, p, '%', ['anak', 'gen'], `Golongan ${g} muncul di ${p / 25} dari 4 kotak.\npeluang = ${p / 25} / 4 × 100% = ${p}%`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 11, tujuan: ['Membaca silsilah keluarga', 'Menghitung peluang kelainan yang diturunkan'],
  langkah: [
    langkah('Diturunkan, bukan ditularkan',
      bicara(['box', 'Ada kucing putih bermata merah. Jangan dekat-dekat, nanti ketularan!', 'sedih'], ['bot', 'Albino tidak menular. Itu dari gen, bukan dari kuman.']),
      cek('Kelainan yang diturunkan berpindah lewat…', ['Sel kelamin orang tua', 'Bersalaman', 'Udara'], 'Karena itu tidak ada alasan menjauhi temanmu.', 'Dari mana gen kita berasal?')),
    langkah('Pembawa sifat',
      teks('Banyak kelainan bersifat **resesif**. Orang bergenotipe Aa tampak normal, tetapi membawa gennya. Ia disebut **pembawa**.'),
      tabel([['Genotipe', 'Keadaan'], ['AA', 'normal'], ['Aa', 'normal, pembawa'], ['aa', 'albino']]),
      cekAngka('Ayah dan ibu sama-sama pembawa (Aa). Berapa peluang anaknya albino pada tiap kelahiran?', 25, '%', 'Hanya aa, 1 dari 4 kotak.', 'Kotaknya AA, Aa, Aa, aa.', 'peluang = 1 / 4 × 100% = 25%')),
    langkah('Membaca silsilah',
      alat('Silsilah', 'Ketuk tiap orang dan tentukan gennya.', { misi: { teks: 'Tentukan gen keempat orang.', hasil: 'Dari satu anak albino, kita tahu kedua orang tuanya pembawa.' } }),
      ingat('Anak yang menunjukkan sifat resesif selalu mendapat satu gen dari **tiap** orang tuanya.')),
    langkah('Yang menumpang di kromosom X',
      teks('Gen buta warna dan hemofilia ada di kromosom **X**. Laki-laki hanya punya satu X, jadi satu gen saja sudah cukup untuk muncul.'),
      tabel([['Genotipe', 'Penglihatan'], ['Perempuan XX', 'normal'], ['Perempuan XXᵇ', 'normal, pembawa'], ['Laki-laki XY', 'normal'], ['Laki-laki XᵇY', 'buta warna']]),
      cek('Ibu pembawa (XXᵇ) dan ayah normal (XY). Yang mungkin buta warna adalah…', ['Sebagian anak laki-laki', 'Semua anak perempuan', 'Semua anak'], 'Anak laki-laki menerima X dari ibunya. Peluangnya setengah dapat Xᵇ.', 'Kotaknya XX, XXᵇ, XY, XᵇY.')),
    langkah('Kenapa saudara dekat berisiko?',
      teks('Saudara dekat lebih mungkin membawa gen resesif yang **sama**, karena berasal dari kakek dan nenek yang sama. Kalau keduanya bertemu, peluang kelainan naik.'),
      cek('Gen resesif yang langka lebih sering muncul pada keturunan saudara dekat, karena…', ['Kedua orang tuanya lebih mungkin sama-sama pembawa', 'Gennya berubah menjadi dominan', 'Kromosomnya bertambah'], 'Dua pembawa yang bertemu, peluang tiap kelahirannya 25%.', 'Ingat, perlu berapa gen resesif supaya tampak?')),
    langkah('Bukan salah siapa-siapa',
      teks('Kelainan genetik bukan hukuman dan bukan aib. Banyak penyandangnya sekolah, bekerja, dan berprestasi dengan dukungan yang tepat.'),
      cekLain({ ...semua('', 1, 'Temanmu buta warna merah dan hijau. Pilih semua yang membantu.', ['Memberi label nama pada grafik berwarna', 'Memakai pola garis selain warna', 'Bertanya apa yang ia perlukan'], ['Mengetesnya terus dengan benda berwarna'], 'Yang terakhir biasanya melelahkan dan membuat malu.'), ya: 'Grafik berlabel juga lebih mudah dibaca semua orang.', tidak: 'Bayangkan kamu yang berada di posisinya.' })),
    langkah('Ringkasan',
      catat('**Pembawa** tampak normal, tetapi menyimpan satu gen resesif.', 'Dua pembawa: peluang tiap kelahiran **25%**.', 'Gen di kromosom X lebih sering tampak pada laki-laki.', 'Kelainan genetik diturunkan, tidak menular.'))
  ],
  latihan: [
    pg('p5a', 1, 'Orang yang tampak normal tetapi menyimpan gen albino disebut…', ['Pembawa', 'Penderita', 'Penular', 'Pendonor'], 'Genotipenya Aa.'),
    isi('p5b', 1, 'Ayah albino (aa) dan ibu pembawa (Aa). Berapa persen peluang anaknya albino?', 50, '%', ['anak', 'gen'], 'Kotaknya Aa, aa, Aa, aa.\npeluang = 2 / 4 × 100% = 50%'),
    bs('p5c', 1, 'Buta warna bisa menular lewat pinjam-meminjam kacamata.', false, 'Buta warna disebabkan gen di kromosom X.'),
    pasang('p5d', 1, 'Pasangkan kelainan dengan cirinya.', [['Albino', 'tubuh tidak membuat pigmen'], ['Hemofilia', 'darah sukar membeku'], ['Buta warna', 'sulit membedakan warna tertentu']], 'Ketiganya bisa diturunkan.'),
    isi('p5e', 2, 'Kedua orang tua pembawa (Aa). Berapa persen peluang anaknya normal, termasuk yang pembawa?', 75, '%', ['anak', 'gen'], 'Yang normal AA, Aa, Aa.\npeluang = 3 / 4 × 100% = 75%'),
    pg('p5f', 2, 'Pasangan yang normal punya anak albino. Kesimpulan yang pasti…', ['Keduanya pembawa', 'Hanya ayahnya pembawa', 'Hanya ibunya pembawa', 'Anaknya tertular'], 'Anak aa menerima satu a dari masing-masing orang tua.'),
    pg('p5g', 2, 'Ayah buta warna (XᵇY) dan ibu normal bukan pembawa (XX). Anak perempuannya…', ['Semuanya pembawa', 'Semuanya buta warna', 'Setengahnya buta warna', 'Tidak ada yang menerima gennya'], 'Ayah selalu memberikan X-nya kepada anak perempuan.'),
    semua('p5h', 1, 'Pilih semua kelainan yang diturunkan.', ['Albino', 'Hemofilia', 'Buta warna'], ['Flu'], 'Flu disebabkan virus dan menular.'),
    pg('p5i', 2, 'Data 200 keluarga. Kedua orang tuanya pembawa sifat resesif tertentu. Banyak anaknya tercatat di tabel. Persentase anak yang menunjukkan sifat itu paling dekat dengan…', ['25%', '50%', '75%', '100%'], 'persen = 101 / 400 × 100% = 25,25%', { tabel: [['Keadaan anak', 'Banyak'], ['Normal', '299'], ['Menunjukkan sifat resesif', '101']], tabelPolos: true }),
    pg('p5j', 3, 'Kenapa buta warna jauh lebih jarang pada perempuan?', ['Perempuan perlu dua gen buta warna sekaligus', 'Perempuan tidak punya kromosom X', 'Mata perempuan lebih besar', 'Gennya hanya ada di kromosom Y'], 'Satu X yang normal sudah cukup untuk menutupi.'),
    isi('p5k', 3, 'Kedua orang tua pembawa (Aa). Berapa persen peluang dua kelahiran berturut-turut albino semua?', 6.25, '%', ['anak', 'gen'], 'peluang satu kelahiran = 1 / 4 = 0,25\npeluang dua kelahiran = 0,25 × 0,25 × 100% = 6,25%'),
    baru('p5l', 1, r => { const [a, b, g, p] = pilih(r, [['Aa', 'Aa', 'pembawa', 50], ['AA', 'Aa', 'pembawa', 50], ['AA', 'aa', 'pembawa', 100], ['Aa', 'aa', 'albino', 50], ['aa', 'aa', 'albino', 100]].filter(x => !(x[0] === 'Aa' && x[1] === 'aa'))); return isi('p5l', 1, `Orang tua bergenotipe ${a} dan ${b}. Berapa persen peluang anaknya ${g}?`, p, '%', ['anak', 'gen'], `peluang = ${p / 25} / 4 × 100% = ${p}%`); }),
    baru('p5m', 2, r => { const n = r(5, 50) * 4; return isi('p5m', 2, `Pada tikus, bulu putih resesif. Dua tikus pembawa menghasilkan ${n} anak dari banyak kelahiran. Kira-kira berapa yang putih?`, n / 4, 'ekor', ['%', 'gen'], `putih = 1 / 4 × ${n} = ${n / 4} ekor`); })
  ]
};

// ═══ Pertemuan 6 ═══
const P6 = {
  menit: 12, tujuan: ['Menjelaskan fermentasi pada makanan', 'Menghitung pertumbuhan mikroba dan membaca datanya'],
  langkah: [
    langkah('Roti yang membengkak',
      bicara(['box', 'Adonanku tadi kecil. Sekarang penuh sebaskom! Siapa yang menambah tepung?', 'senang'], ['bot', 'Bukan tepung. Ragi di dalamnya makan gula dan mengeluarkan gas.']),
      teks('**Bioteknologi** adalah memanfaatkan makhluk hidup untuk membuat barang atau jasa. Yang **konvensional** memakai mikroba apa adanya, seperti saat membuat tempe.')),
    langkah('Siapa mengerjakan apa?',
      tabel([['Makanan', 'Bahan', 'Mikroba'], ['Tempe', 'kedelai', 'jamur Rhizopus'], ['Roti', 'tepung', 'ragi Saccharomyces'], ['Yoghurt', 'susu', 'bakteri Lactobacillus'], ['Pliek u', 'kelapa', 'jamur dan bakteri'], ['Kecap', 'kedelai', 'jamur Aspergillus']]),
      cek('Benang putih yang mengikat biji kedelai pada tempe adalah…', ['Jamur', 'Serat kedelai', 'Lem makanan'], 'Benang jamur itu disebut **miselium**.', 'Mikroba apa yang dipakai membuat tempe?')),
    langkah('Gula menjadi gas',
      teks('**Fermentasi** adalah mengubah gula tanpa oksigen. Ragi menghasilkan alkohol dan CO₂. Di roti, CO₂ membuat rongga dan alkoholnya menguap saat dipanggang.'),
      cek('Yoghurt terasa asam karena bakterinya mengubah gula susu menjadi…', ['Asam laktat', 'Alkohol', 'Garam'], 'Asam itu juga membuat susunya mengental.', 'Rasanya asam, jadi zatnya…')),
    langkah('Suhu yang pas',
      alat('AdonanRagi', 'Uji ketujuh suhunya.', { misi: { teks: 'Lengkapi datanya untuk tujuh suhu.', hasil: 'Paling banyak pada 35 °C. Terlalu dingin raginya lambat, terlalu panas raginya mati.' } }),
      cek('Ibu melarutkan ragi dengan air mendidih. Rotinya…', ['Tidak mengembang', 'Mengembang lebih cepat', 'Menjadi asam'], 'Ragi mati pada suhu setinggi itu. Pakai air hangat kuku.', 'Lihat grafik pada suhu 65 °C.')),
    langkah('Membelah jadi dua',
      teks('Bakteri berkembang dengan membelah. Satu menjadi dua, dua menjadi empat, empat menjadi delapan.'),
      contoh('Bakteri yoghurt', 'Seekor bakteri membelah tiap 30 menit. Berapa banyaknya sesudah 2 jam, mulai dari 50 bakteri?', [['banyak pembelahan = waktu / waktu membelah', 'banyak pembelahan = 120 / 30 = 4 kali'], ['banyak = awal × 2 × 2 × 2 × 2', 'banyak = 50 × 16 = 800 bakteri']], '800 bakteri'),
      cekAngka('Mulai dari 10 bakteri yang membelah tiap 20 menit. Berapa banyaknya sesudah 1 jam?', 80, 'bakteri', '10, 20, 40, 80.', 'Dalam 1 jam ada tiga kali pembelahan.', 'banyak pembelahan = 60 / 20 = 3 kali\nbanyak = 10 × 2 × 2 × 2 = 80 bakteri')),
    langkah('Kenapa difermentasi?',
      cekLain({ ...semua('', 1, 'Pilih semua keuntungan fermentasi makanan.', ['Lebih tahan lama', 'Lebih mudah dicerna', 'Rasanya khas'], ['Tidak perlu alat yang bersih'], 'Alat yang kotor membawa mikroba lain yang bisa merusak.'), ya: 'Karena itu tempe lebih mudah dicerna daripada kedelai rebus.', tidak: 'Tiga di antaranya memang keuntungan.' }),
      awas('Tempe yang hitam berlendir dan berbau busuk, atau tape yang berjamur warna-warni, jangan dimakan.')),
    langkah('Ringkasan',
      catat('**Bioteknologi konvensional** memakai mikroba apa adanya.', 'Ragi: gula menjadi alkohol dan CO₂. Lactobacillus: gula susu menjadi asam laktat.', 'Suhu menentukan cepatnya fermentasi.', 'Bakteri bertambah dua kali lipat tiap pembelahan.'))
  ],
  latihan: [
    pasang('p6a', 1, 'Pasangkan makanan dengan mikrobanya.', [['Tempe', 'Rhizopus'], ['Yoghurt', 'Lactobacillus'], ['Roti', 'Saccharomyces']], 'Tempe dan roti memakai jamur, yoghurt memakai bakteri.'),
    pg('p6b', 1, 'Gas yang membuat roti berongga adalah…', ['CO₂', 'O₂', 'Nitrogen', 'Uap alkohol saja'], 'Ragi mengeluarkannya saat memakan gula.'),
    bs('p6c', 1, 'Adonan roti di dalam kulkas mengembang lebih cepat daripada di tempat hangat.', false, 'Ragi bekerja lambat pada suhu rendah.'),
    isi('p6d', 1, 'Volume adonan naik dari 200 mL menjadi 350 mL. Berapa persen kenaikannya?', 75, '%', ['mL', '°C'], 'kenaikan = (350 − 200) / 200 × 100% = 75%'),
    isi('p6e', 2, 'Mulai dari 25 bakteri yang membelah tiap 15 menit. Berapa banyaknya sesudah 45 menit?', 200, 'bakteri', ['mL', '%'], 'banyak pembelahan = 45 / 15 = 3 kali\nbanyak = 25 × 2 × 2 × 2 = 200 bakteri'),
    urut('p6f', 1, 'Urutkan cara membuat tempe.', ['Kedelai direndam dan direbus', 'Kedelai ditiriskan dan didinginkan', 'Ditaburi ragi tempe', 'Dibungkus daun dan didiamkan'], 'Ragi ditaburkan sesudah dingin supaya jamurnya tidak mati.'),
    pg('p6g', 2, 'Bungkus tempe diberi lubang kecil supaya…', ['Jamurnya mendapat udara', 'Airnya bisa dituang', 'Kedelainya terlihat', 'Raginya tidak tumpah'], 'Rhizopus memerlukan oksigen untuk tumbuh.'),
    pg('p6h', 2, 'Tiga adonan diuji. Kesimpulan yang sesuai datanya…', ['Gula mempercepat ragi, sampai batas tertentu', 'Makin banyak gula selalu makin cepat', 'Gula tidak berpengaruh', 'Tanpa gula adonan mengembang paling tinggi'], 'Pada gula 30 g kenaikannya malah turun, karena gula yang terlalu banyak menarik air dari ragi.', { tabel: [['Gula (g)', 'Kenaikan tinggi adonan (cm)'], ['0', '1,2'], ['10', '4,5'], ['30', '2,8']], tabelPolos: true }),
    semua('p6i', 2, 'Yusuf ingin tahu pengaruh suhu pada adonan. Pilih semua yang harus dibuat sama.', ['Massa tepung', 'Banyak ragi', 'Lama didiamkan'], ['Suhu tempatnya'], 'Suhu justru yang dibedakan.'),
    isi('p6j', 2, 'Yoghurt dibuat dengan bibit 5% dari volume susu. Berapa mL bibit untuk 800 mL susu?', 40, 'mL', ['%', '°C'], 'bibit = 5% × 800 = 40 mL'),
    isi('p6k', 3, 'Mulai dari 1 bakteri yang membelah tiap 20 menit. Berapa menit sampai banyaknya 64?', 120, 'menit', ['bakteri', '%'], '2 × 2 × 2 × 2 × 2 × 2 = 64, jadi ada 6 pembelahan.\nwaktu = 6 × 20 = 120 menit'),
    baru('p6l', 1, r => { const { a, k } = bukan(r, r => ({ a: r(2, 12) * 50, k: r(2, 12) * 10 }), ({ a, k }) => !Number.isInteger(a * k / 100) || (a === 200 && k === 75)), z = a + a * k / 100; return isi('p6l', 1, `Volume adonan naik dari ${angka(a)} mL menjadi ${angka(z)} mL. Berapa persen kenaikannya?`, k, '%', ['mL', '°C'], `kenaikan = (${angka(z)} − ${angka(a)}) / ${angka(a)} × 100% = ${k}%`); }),
    baru('p6m', 2, r => { const { a, m, n } = bukan(r, r => ({ a: r(2, 20) * 5, m: pilih(r, [15, 20, 30]), n: r(2, 5) }), ({ a, m, n }) => (a === 25 && m === 15 && n === 3) || (a === 10 && m === 20 && n === 3) || (a === 50 && m === 30 && n === 4)); return isi('p6m', 2, `Mulai dari ${a} bakteri yang membelah tiap ${m} menit. Berapa banyaknya sesudah ${m * n} menit?`, a * 2 ** n, 'bakteri', ['mL', '%'], `banyak pembelahan = ${m * n} / ${m} = ${n} kali\nbanyak = ${a} × ${2 ** n} = ${angka(a * 2 ** n)} bakteri`); })
  ]
};

// ═══ Pertemuan 7 ═══
const P7 = {
  menit: 12, tujuan: ['Menjelaskan rekayasa genetika dan kultur jaringan', 'Menimbang manfaat dan risiko bioteknologi modern'],
  langkah: [
    langkah('Pabrik sekecil bakteri',
      bicara(['box', 'Insulin dibuat bakteri? Bakteri kan bikin sakit perut!', 'senang'], ['bot', 'Yang ini sudah dititipi resep manusia. Tugasnya hanya memasak insulin.']),
      teks('Penyandang diabetes tertentu memerlukan **insulin**. Dulu insulin diambil dari hewan. Sekarang dibuat bakteri yang gennya sudah diubah.')),
    langkah('Menitipkan gen',
      alat('SisipGen', 'Geser kelima tahapnya.', { misi: { teks: 'Ikuti sampai bakterinya membuat insulin.', hasil: 'Gen dipotong, disambung ke plasmid, dimasukkan ke bakteri, lalu dibiakkan.' } }),
      cekLain({ ...urut('', 1, 'Urutkan pembuatan insulin.', ['Gen insulin dan plasmid dipotong', 'Gen disambung ke plasmid', 'Plasmid masuk ke bakteri', 'Bakteri dibiakkan'], 'Potong, sambung, masukkan, biakkan.'), ya: 'Cara ini disebut **rekayasa genetika**.', tidak: 'Potong dulu, baru bisa disambung.' })),
    langkah('Konvensional atau modern?',
      banding(['Konvensional', 'petrol', 'Mikroba dipakai apa adanya', 'Alatnya sederhana', 'Tempe, tape, yoghurt'], ['Modern', 'amber', 'Gen atau selnya diatur manusia', 'Perlu laboratorium', 'Insulin, jagung tahan hama']),
      alat('Pilah', 'Masukkan tiap contoh ke kotaknya.', { sebut: 'Contoh', kotak: ['Konvensional', 'Modern'], isi: [
        ['Tape ubi', 0, 'Ragi dipakai apa adanya.'],
        ['Insulin dari bakteri', 1, 'Bakterinya diberi gen manusia.'],
        ['Pliek u', 0, 'Mikroba alami di kelapa yang bekerja.'],
        ['Jagung yang gennya disisipi gen tahan hama', 1, 'Gennya diubah di laboratorium.'],
        ['Anggrek dari potongan jaringan', 1, 'Dibiakkan dalam botol steril.']
      ], misi: { teks: 'Kelompokkan kelima contoh.', hasil: 'Pertanyaan pembedanya: apakah gen atau selnya diatur di laboratorium?' } })),
    langkah('Satu daun, ribuan bibit',
      teks('**Kultur jaringan** menumbuhkan tanaman dari potongan kecil jaringan di botol steril. Semua bibitnya punya gen yang sama dengan induknya.'),
      contoh('Bibit pisang', 'Satu potong jaringan menghasilkan 6 tunas tiap bulan. Tiap tunas dipotong dan ditanam lagi. Berapa tunas sesudah 3 bulan?', [['banyak = 6 × 6 × 6', 'banyak = 6 × 6 × 6 = 216 tunas', 'Bandingkan dengan anakan pisang biasa yang hanya beberapa.']], '216 tunas'),
      cekAngka('Satu tunas anggrek menjadi 5 tunas tiap bulan. Berapa tunas sesudah 2 bulan?', 25, 'tunas', '5 × 5 = 25.', 'Tiap tunas dari bulan pertama menghasilkan 5 lagi.', 'banyak = 5 × 5 = 25 tunas')),
    langkah('Menimbang baik dan buruk',
      tabel([['Manfaat', 'Yang perlu diawasi'], ['obat lebih banyak dan murah', 'keamanan bagi pemakainya'], ['tanaman tahan hama, pestisida berkurang', 'gen berpindah ke tanaman liar'], ['bibit seragam dan cepat', 'semuanya rentan pada penyakit yang sama']]),
      cek('Kebun pisang yang semua bibitnya dari satu induk berisiko, karena…', ['Satu penyakit bisa menyerang semuanya', 'Buahnya pasti beracun', 'Tanamannya tidak bisa berbuah'], 'Tidak ada yang berbeda, jadi tidak ada yang lebih tahan.', 'Kalau gennya sama semua, daya tahannya…')),
    langkah('Membaca datanya',
      cekAngka('Petani memakai pestisida 12 L tiap hektare untuk jagung biasa dan 4,8 L untuk jagung tahan hama. Berapa persen turunnya?', 60, '%', '7,2 / 12 = 0,6.', 'Bagi selisihnya dengan nilai awal.', 'turun = (12 − 4,8) / 12 × 100% = 60%'),
      ingat('Setuju atau tidak, dukung pendapatmu dengan data dan sumber yang jelas.')),
    langkah('Ringkasan',
      catat('**Rekayasa genetika** memindahkan gen ke makhluk hidup lain.', 'Tahapnya: potong, sambung, masukkan, biakkan.', '**Kultur jaringan** menghasilkan bibit yang gennya sama dengan induk.', 'Bioteknologi modern punya manfaat dan risiko yang harus ditimbang.'))
  ],
  latihan: [
    pg('p7a', 1, 'Cincin DNA kecil di dalam bakteri yang dipakai untuk membawa gen adalah…', ['Plasmid', 'Kromosom X', 'Gamet', 'Alveolus'], 'Plasmid mudah dikeluarkan dan dimasukkan lagi.'),
    pasang('p7b', 1, 'Pasangkan teknik dengan hasilnya.', [['Rekayasa genetika', 'bakteri penghasil insulin'], ['Kultur jaringan', 'ribuan bibit anggrek seragam'], ['Fermentasi', 'tape singkong']], 'Fermentasi termasuk bioteknologi konvensional.'),
    bs('p7c', 1, 'Bibit hasil kultur jaringan dari satu induk punya gen yang sama.', true, 'Selnya berasal dari pembelahan sel tubuh induknya.'),
    isi('p7d', 1, 'Satu tunas kentang menjadi 4 tunas tiap bulan. Berapa tunas sesudah 3 bulan?', 64, 'tunas', ['%', 'bulan'], 'banyak = 4 × 4 × 4 = 64 tunas'),
    isi('p7e', 2, 'Hasil panen kapas naik dari 1,6 ton menjadi 2 ton tiap hektare sesudah memakai benih tahan hama. Berapa persen kenaikannya?', 25, '%', ['ton', 'hektare'], 'kenaikan = (2 − 1,6) / 1,6 × 100% = 25%'),
    semua('p7f', 1, 'Pilih semua contoh bioteknologi modern.', ['Vaksin dari ragi yang direkayasa', 'Padi yang disisipi gen penghasil provitamin A', 'Pisang hasil kultur jaringan'], ['Kecap'], 'Kecap dibuat dengan fermentasi biasa.'),
    pg('p7g', 2, 'Botol kultur jaringan harus steril, karena…', ['Jamur dan bakteri tumbuh lebih cepat daripada tunasnya', 'Tunasnya tidak perlu makan', 'Botolnya mudah pecah', 'Cahaya tidak boleh masuk'], 'Makanan di dalam botol juga disukai mikroba.'),
    pg('p7h', 2, 'Data dua kebun pisang yang diserang penyakit. Kesimpulan yang tepat…', ['Kebun yang bibitnya beragam lebih banyak yang selamat', 'Kebun seragam lebih tahan', 'Penyakitnya tidak berpengaruh', 'Jumlah pohon menentukan penyakitnya'], 'seragam = 10 / 200 × 100% = 5%\nberagam = 120 / 200 × 100% = 60%', { tabel: [['Kebun', 'Pohon awal', 'Yang selamat'], ['Bibit seragam', '200', '10'], ['Bibit beragam', '200', '120']], tabelPolos: true }),
    pg('p7i', 2, 'Yang paling tepat dilakukan sebelum tanaman rekayasa ditanam luas adalah…', ['Menguji keamanannya bagi manusia dan lingkungan', 'Menanamnya diam-diam', 'Melarang semua penelitian', 'Membagikannya tanpa keterangan'], 'Hasil ujinya harus terbuka supaya bisa diperiksa.'),
    isi('p7j', 2, 'Bakteri rekayasa menghasilkan 45 mg insulin tiap liter biakan. Berapa mg dari 80 L?', 3600, 'mg', ['%', 'L'], 'insulin = 45 × 80 = 3.600 mg'),
    pg('p7k', 3, 'Susu bisa menjadi yoghurt tanpa laboratorium canggih, tetapi insulin manusia tidak bisa dibuat dengan cara itu. Alasannya…', ['Bakteri alami tidak punya gen insulin manusia', 'Insulin lebih berat daripada susu', 'Bakteri yoghurt sudah punah', 'Insulin tidak mengandung zat'], 'Gennya harus dititipkan dulu lewat rekayasa genetika.'),
    baru('p7l', 1, r => { const { k, n } = bukan(r, r => ({ k: r(3, 9), n: r(2, 3) }), ({ k, n }) => (k === 4 && n === 3) || (k === 5 && n === 2) || (k === 6 && n === 3) || (k === 7 && n === 2)); return isi('p7l', 1, `Satu tunas menjadi ${k} tunas tiap bulan. Berapa tunas sesudah ${n} bulan?`, k ** n, 'tunas', ['%', 'bulan'], `banyak = ${Array(n).fill(k).join(' × ')} = ${k ** n} tunas`); }),
    baru('p7m', 2, r => { const { a, p } = bukan(r, r => ({ a: r(4, 20), p: r(2, 15) * 5 }), ({ a, p }) => a === 12 && p === 60), z = +(a * (1 - p / 100)).toFixed(4); return isi('p7m', 2, `Pemakaian pestisida turun dari ${a} L menjadi ${angka(z)} L tiap hektare. Berapa persen turunnya?`, p, '%', ['L', 'hektare'], `turun = (${a} − ${angka(z)}) / ${a} × 100% = ${p}%`); })
  ]
};

const cekAwal = [
  pg('a1', 1, 'Setengah gen kita berasal dari…', ['Ibu', 'Kakek saja', 'Teman', 'Makanan'], 'Setengah lagi dari ayah.', { p: 1 }),
  pg('a2', 2, 'Kucing hitam bisa punya anak putih karena…', ['Ia menyimpan gen putih yang tidak tampak', 'Anaknya kedinginan', 'Gennya luntur', 'Makanannya putih'], 'Gen resesif bisa tersembunyi pada induknya.', { p: 2 }),
  pg('a3', 2, 'Kalau peluang bulat 3/4 dan peluang hijau 1/4, peluang bulat sekaligus hijau adalah…', ['3/16', '4/8', '1', '3/8'], 'Peluang dua hal yang tidak saling memengaruhi dikalikan.', { p: 3 }),
  pg('a4', 2, 'Ayah dan ibu bergolongan O. Golongan darah anaknya…', ['O', 'A', 'B', 'AB'], 'Keduanya hanya punya gen O.', { p: 4 }),
  pg('a5', 1, 'Kelainan genetik berpindah melalui…', ['Keturunan', 'Udara', 'Air liur', 'Pakaian'], 'Kelainan genetik tidak menular.', { p: 5 }),
  pg('a6', 1, 'Tempe dibuat dengan bantuan…', ['Jamur', 'Virus', 'Cacing', 'Pupuk'], 'Namanya Rhizopus.', { p: 6 }),
  pg('a7', 2, 'Insulin untuk penyandang diabetes sekarang banyak dibuat oleh…', ['Bakteri yang gennya sudah diubah', 'Kedelai yang direbus', 'Mesin pembuat gula', 'Batu mineral'], 'Bakterinya dititipi gen insulin manusia.', { p: 7 })
];
const cekAkhir = [
  pg('z1', 1, 'Sel telur manusia membawa…', ['23 kromosom', '46 kromosom', '92 kromosom', '2 kromosom'], 'Sel kelamin hanya membawa setengahnya.', { p: 1 }),
  pg('z2', 2, 'Persilangan Rr × Rr, R dominan. Peluang keturunan bersifat resesif…', ['25%', '50%', '75%', '100%'], 'Hanya rr, 1 dari 4 kotak.', { p: 2 }),
  pg('z3', 2, 'Perbandingan fenotipe persilangan dua sifat heterozigot adalah…', ['9 : 3 : 3 : 1', '3 : 1', '1 : 2 : 1', '1 : 1'], 'Semuanya 16 petak.', { p: 3 }),
  pg('z4', 2, 'Orang tua AO dan BO. Peluang anaknya bergolongan O…', ['25%', '0%', '50%', '75%'], 'Kotaknya AB, AO, BO, OO.', { p: 4 }),
  pg('z5', 1, 'Pasangan normal punya anak albino. Berarti keduanya…', ['Pembawa', 'Albino', 'Tertular', 'Homozigot dominan'], 'Anak aa menerima a dari masing-masing.', { p: 5 }),
  pg('z6', 1, 'Dari 8 bakteri, sesudah dua kali membelah menjadi…', ['32', '16', '10', '64'], '8, 16, 32.', { p: 6 }),
  pg('z7', 2, 'Perbedaan utama bioteknologi modern dengan konvensional…', ['Gen atau selnya diatur di laboratorium', 'Tidak memakai makhluk hidup', 'Selalu lebih murah', 'Hanya untuk makanan'], 'Keduanya sama-sama memakai makhluk hidup.', { p: 7 })
];

const kartu = [
  ['Gen', 'Potongan DNA yang membawa petunjuk satu sifat.'],
  ['Pasangan basa', 'A dengan T, G dengan C.'],
  ['Kromosom manusia', '46 di sel tubuh, 23 di sel kelamin.'],
  ['Genotipe dan fenotipe', 'Genotipe susunan gennya, fenotipe yang tampak.'],
  ['Homozigot dan heterozigot', 'KK dan kk homozigot, Kk heterozigot.'],
  ['Kk × Kk', 'Genotipe 1 : 2 : 1, fenotipe 3 : 1.'],
  ['BbKk × BbKk', 'Fenotipe 9 : 3 : 3 : 1.'],
  ['Banyak macam gamet', 'g = 2ⁿ, n banyak pasangan heterozigot. BbKk punya 4 macam.'],
  ['Intermediet', 'Heterozigot tampak di antara keduanya, seperti merah muda.'],
  ['Golongan darah', 'A dan B sama kuat, O resesif.'],
  ['Jenis kelamin', 'XX perempuan, XY laki-laki. Peluangnya 50%.'],
  ['Pembawa', 'Tampak normal, menyimpan satu gen resesif.'],
  ['Kelainan di kromosom X', 'Buta warna dan hemofilia, lebih sering tampak pada laki-laki.'],
  ['Mikroba makanan', 'Tempe Rhizopus, yoghurt Lactobacillus, roti Saccharomyces.'],
  ['Rekayasa genetika', 'Potong, sambung, masukkan, biakkan.'],
  ['Kultur jaringan', 'Menumbuhkan tanaman dari potongan jaringan. Gennya sama dengan induk.']
];

const tanya = [
  { tanya: 'Kenapa aku tidak mirip orang tuaku?', alur: [
    { bot: 'Kamu menerima berapa bagian gen dari tiap orang tua?', opsi: ['Setengah', 'Semuanya'], ya: 'Setengah dari ibu, setengah dari ayah.', tidak: 'Kalau semuanya, kamu hanya punya satu orang tua.' },
    { bot: 'Setengah yang diterima tiap anak…', opsi: ['Berbeda-beda', 'Selalu sama'], ya: 'Karena itu saudara kandung pun berbeda.', tidak: 'Kalau sama, semua saudara jadi kembar.' }
  ], tutup: 'Gennya dikocok ulang pada tiap anak. Sifat resesif dari kakek atau nenek juga bisa muncul lagi padamu.' },
  { tanya: 'Dominan itu berarti lebih baik, ya?', alur: [
    { bot: 'Ada kelainan jari tangan berlebih yang gennya dominan. Berarti dominan selalu baik?', opsi: ['Tidak', 'Ya'], ya: 'Dominan hanya soal siapa yang tampak.', tidak: 'Jari berlebih bukan sifat yang lebih baik, kan?' },
    { bot: 'Sifat dominan selalu paling banyak di masyarakat?', opsi: ['Tidak selalu', 'Selalu'], ya: 'Golongan darah O resesif, tetapi banyak sekali.', tidak: 'Golongan O resesif. Orangnya sedikit atau banyak?' }
  ], tutup: 'Dominan berarti satu gen sudah cukup untuk tampak. Tidak berarti lebih baik, lebih kuat, atau lebih banyak.' },
  { tanya: 'Peluangnya 25%, kok dari 4 anak tidak ada yang albino?', alur: [
    { bot: 'Kamu melempar koin dua kali. Pasti satu gambar satu angka?', opsi: ['Belum tentu', 'Pasti'], ya: 'Bisa saja gambar dua kali.', tidak: 'Coba lempar sendiri beberapa kali.' },
    { bot: 'Supaya hasilnya mendekati 25%, datanya harus…', opsi: ['Banyak', 'Sedikit'], ya: 'Seperti saat menyemai ratusan biji.', tidak: 'Dengan 4 biji hasilnya sering meleset.' }
  ], tutup: 'Peluang 25% berlaku untuk tiap kelahiran sendiri-sendiri. Kelahiran sebelumnya tidak mengubah yang berikutnya.' },
  { tanya: 'Orang tua A dan B, kok anaknya O?', alur: [
    { bot: 'Golongan A punya dua kemungkinan genotipe. AA dan…', opsi: ['AO', 'OO'], ya: 'Gen O-nya tidak tampak.', tidak: 'OO itu golongan O.' },
    { bot: 'Kalau ayah AO dan ibu BO, dua gen yang bisa bertemu…', opsi: ['O dan O', 'Hanya A dan B'], ya: 'Jadilah anak OO.', tidak: 'Tiap orang tua bisa menyumbang gen keduanya.' }
  ], tutup: 'Bisa, kalau genotipenya AO dan BO. Peluangnya 25%. Tidak ada yang aneh dengan itu.' },
  { tanya: 'Gamet dari BbKk kok bukan Bb dan Kk?', alur: [
    { bot: 'Gamet membawa berapa huruf untuk tiap sifat?', opsi: ['Satu', 'Dua'], ya: 'Karena kromosomnya tinggal setengah.', tidak: 'Kalau dua, anaknya jadi punya empat.' },
    { bot: 'Jadi satu gamet harus memuat…', opsi: ['Satu huruf bentuk dan satu huruf warna', 'Dua huruf bentuk'], ya: 'Contohnya Bk.', tidak: 'Warnanya jadi tidak terbawa.' }
  ], tutup: 'Ambil satu dari Bb dan satu dari Kk: BK, Bk, bK, bk.' },
  { tanya: 'Kenapa tempe tidak bikin sakit padahal berjamur?', alur: [
    { bot: 'Semua jamur beracun?', opsi: ['Tidak', 'Ya'], ya: 'Jamur kancing juga kita makan.', tidak: 'Kamu pernah makan jamur tiram?' },
    { bot: 'Rhizopus di tempe memecah protein kedelai, jadi tempe…', opsi: ['Lebih mudah dicerna', 'Lebih beracun'], ya: 'Sebagian pekerjaannya sudah dikerjakan jamur.', tidak: 'Tempe justru dianjurkan untuk gizi.' }
  ], tutup: 'Jamur tempe aman dan bermanfaat. Yang harus dihindari adalah makanan yang ditumbuhi jamur tanpa sengaja, misalnya roti basi.' },
  { tanya: 'Roti pakai ragi mengandung alkohol dong?', alur: [
    { bot: 'Ragi memang membuat alkohol. Lalu adonannya dipanggang pada suhu sekitar 200 °C. Titik didih alkohol 78 °C. Alkoholnya…', opsi: ['Menguap', 'Tetap semuanya'], ya: 'Yang tertinggal rongga bekas gasnya.', tidak: 'Bandingkan kedua suhunya.' },
    { bot: 'Yang membuat rongga di roti adalah…', opsi: ['CO₂', 'Alkohol cair'], ya: 'Gasnya mengembang saat dipanaskan.', tidak: 'Rongga berasal dari gas.' }
  ], tutup: 'Hampir semua alkoholnya menguap saat dipanggang. Yang kita rasakan hasil kerja CO₂.' },
  { tanya: 'Makanan rekayasa genetika berbahaya tidak?', alur: [
    { bot: 'Kalau kamu makan daging ikan, gen ikan masuk ke perutmu. Kamu berubah jadi ikan?', opsi: ['Tidak', 'Ya'], ya: 'DNA dicerna seperti zat lain.', tidak: 'Kamu sudah sering makan ikan, kan?' },
    { bot: 'Jadi yang perlu diuji pada tanaman rekayasa adalah…', opsi: ['Zat baru yang dibuatnya', 'Warna bungkusnya'], ya: 'Misalnya apakah menimbulkan alergi.', tidak: 'Yang dimakan isinya.' }
  ], tutup: 'Tiap produk diuji satu per satu sebelum diizinkan. Yang sudah lolos uji dinilai aman, dan pemantauannya tetap berjalan.' },
  { tanya: 'Kloning dan kultur jaringan sama?', alur: [
    { bot: 'Keduanya menghasilkan individu yang gennya…', opsi: ['Sama dengan induknya', 'Campuran dua induk'], ya: 'Tidak ada pertemuan dua sel kelamin.', tidak: 'Apakah ada dua induk di sana?' },
    { bot: 'Kultur jaringan dilakukan pada…', opsi: ['Tumbuhan', 'Batu'], ya: 'Selnya mudah tumbuh menjadi tanaman utuh.', tidak: 'Harus makhluk hidup.' }
  ], tutup: 'Kloning berarti membuat salinan gen yang sama. Kultur jaringan adalah salah satu cara mengkloning tumbuhan.' }
];

export default {
  id: 'ipa9-4', pertemuan: [P1, P2, P3, P4, P5, P6, P7], cekAwal, cekAkhir, kartu, tanya,
  alat: { RantaiDNA, PapanSilang, SemaiBiji, EnamBelas, DarahAnak, Pilah, Silsilah, AdonanRagi, SisipGen }
};
