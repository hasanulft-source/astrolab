// IPA VIII, Bab 5: Gelombang, Cahaya, dan Alat Optik. Isi permanen untuk siswa: materi sepuluh pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Angkanya sengaja berbeda dari tugas T1 sampai T4 dan dari ulangan. Alat uji/isi-bab.mjs memeriksa hitungan dan kemiripannya.
import { Bandul, DuaGelombang, SonarKapal, TaliGetar } from '../../alat/gelombang';
import { BiasCahaya, DuaCermin, LupBesar, LupMatahari, MataKacamata, MataKamera, PantulSinar, RakitTeleskop, SinarBentuk, SusunLensa } from '../../alat/optik';
import { Pilah } from '../../alat/ukur';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, ingat, isi, lab, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const ANAK = ['Nisa', 'Haikal', 'Zahra', 'Fahri', 'Aulia', 'Rizki', 'Cut Meurah', 'Ilham'], bukan = (r, buat, tolak) => { let x; do x = buat(r); while (tolak(x)); return x; }, b = x => +x.toFixed(6), mn = x => angka(x).replace('-', '−');
// Jarak bayangan cermin dan lensa, dengan penyebut yang disamakan supaya bisa diikuti di kertas
const fpb = (x, y) => (y ? fpb(y, x % y) : x), bayang = (s, f) => { const F = Math.abs(f), k = F * s / fpb(F, s), a = k / f, c = k / s, D = a - c, h = b(k / D); return { h, teks: `1 / s′ = 1 / f − 1 / s\n1 / s′ = ${f < 0 ? '−' : ''}1 / ${F} − 1 / ${s} = ${mn(a)} / ${k} − ${c} / ${k} = ${mn(D)} / ${k}\ns′ = ${Math.abs(D) === 1 ? '' : `${D < 0 ? '−' : ''}${k} / ${Math.abs(D)} = `}${mn(h)} cm` }; };

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 14, tujuan: ['Menghitung periode dan frekuensi', 'Menjelaskan pengaruh panjang tali pada bandul'],
  langkah: [
    langkah('Box jadi bandul',
      bicara(['box', 'Wiii! Aku berayun ke sana, ke sini, ke sana lagi. Sudah berapa kali, Bot?', 'senang'], ['bot', 'Tergantung. Satu kali itu dari mana sampai mana?']),
      cek('Box dilepas dari sebelah kiri. Kapan ia menyelesaikan satu ayunan penuh?', ['Saat kembali lagi ke kiri', 'Saat sampai di kanan', 'Saat lewat di tengah'], 'Satu getaran berarti pergi dan pulang, kembali ke keadaan semula.', 'Sampai di kanan baru setengah jalan.')),
    langkah('Satu getaran',
      teks('Beri nama tiga titiknya: **A** di kiri, **B** di tengah, **C** di kanan. Satu getaran penuh adalah **A, B, C, B, A**.'),
      cek('Bandul bergerak B, C, B, A, B. Itu berapa getaran?', ['1 getaran', '1,5 getaran', '2 getaran'], 'Mulai dari tengah juga boleh, asal kembali ke titik dan arah yang sama.', 'Hitung: B ke C, balik ke B, ke A, lalu ke B lagi.')),
    langkah('Hitung ayunannya',
      alat('Bandul', 'Pilih panjang talinya, lalu hitung 5 ayunan.', { misi: { teks: 'Cari panjang tali yang periodenya tepat 2 s.', hasil: 'Talinya 100 cm. Bandul 25 cm periodenya hanya 1 s.', L: 100 } })),
    langkah('Periode',
      teks('**Periode** adalah waktu untuk **satu** getaran. Hitung waktu banyak getaran, lalu dibagi banyaknya.'),
      rumus('T = t / n', ['T', 'periode', 's'], ['t', 'waktu seluruhnya', 's'], ['n', 'banyak getaran', 'kali']),
      contoh('Lampu gantung', 'Lampu gantung berayun 24 kali dalam 36 s. Berapa periodenya?', [['T = t / n', 'T = 36 s / 24 = 1,5 s', 'Tiap ayunan memerlukan 1,5 s.']], '1,5 s'),
      cekAngka('Ayunan di taman berayun 8 kali dalam 20 s. Berapa periodenya?', 2.5, 's', '20 / 8 = 2,5.', 'Waktu dibagi banyak ayunan.', 'T = t / n\nT = 20 s / 8 = 2,5 s')),
    langkah('Frekuensi',
      teks('**Frekuensi** adalah banyak getaran dalam **satu sekon**. Satuannya hertz (Hz).'),
      rumus('f = n / t', ['f', 'frekuensi', 'Hz'], ['n', 'banyak getaran', 'kali'], ['t', 'waktu seluruhnya', 's']),
      contoh('Sayap capung', 'Sayap capung bergetar 1.500 kali dalam 50 s. Berapa frekuensinya?', [['f = n / t', 'f = 1.500 / 50 s = 30 Hz']], '30 Hz'),
      cekAngka('Wiper mobil bergerak bolak-balik 18 kali dalam 12 s. Berapa frekuensinya?', 1.5, 'Hz', '18 / 12 = 1,5.', 'Banyak getaran dibagi waktu.', 'f = n / t\nf = 18 / 12 s = 1,5 Hz')),
    langkah('Keduanya berkebalikan',
      rumus('f = 1 / T'),
      contoh('Dari periode ke frekuensi', 'Sebuah bandul periodenya 0,8 s. Berapa frekuensinya?', [['f = 1 / T', 'f = 1 / 0,8 s = 1,25 Hz']], '1,25 Hz'),
      cek('Frekuensi sebuah getaran diperbesar. Periodenya…', ['Mengecil', 'Membesar', 'Tetap'], 'Makin banyak getaran tiap sekon, makin singkat waktu satu getaran.', 'Kalau dalam satu sekon ada lebih banyak getaran, tiap getaran jadi lebih lama atau lebih singkat?')),
    langkah('Apa yang mengatur bandul?',
      tabel([['Panjang tali (cm)', 25, 36, 49, 64, 81, 100], ['Periode (s)', 1, '1,2', '1,4', '1,6', '1,8', 2]]),
      teks('Beban yang lebih berat **tidak** mengubah periodenya. Yang menentukan panjang talinya.'),
      cek('Tali bandul dibuat 4 kali lebih panjang, dari 25 cm ke 100 cm. Periodenya…', ['Jadi 2 kali', 'Jadi 4 kali', 'Tetap'], 'Dari 1 s menjadi 2 s. Naiknya tidak sebanding dengan panjang tali.', 'Lihat kolom pertama dan kolom terakhir tabelnya.')),
    langkah('Ringkasan',
      catat('**Satu getaran** = bolak-balik penuh, misalnya A, B, C, B, A.', '**T = t / n**, satuannya sekon.', '**f = n / t**, satuannya hertz.', '**f = 1 / T**. Tali bandul makin panjang, periodenya makin lama.'))
  ],
  latihan: [
    isi('p1a', 1, 'Pegas bergetar 28 kali dalam 7 s. Berapa frekuensinya?', 4, 'Hz', ['s', 'm'], 'f = n / t\nf = 28 / 7 s = 4 Hz'),
    isi('p1b', 1, 'Bandul berayun 14 kali dalam 21 s. Berapa periodenya?', 1.5, 's', ['Hz', 'm'], 'T = t / n\nT = 21 s / 14 = 1,5 s'),
    isi('p1c', 1, 'Periode sebuah getaran 0,05 s. Berapa frekuensinya?', 20, 'Hz', ['s', 'kali'], 'f = 1 / T\nf = 1 / 0,05 s = 20 Hz'),
    isi('p1d', 1, 'Frekuensi sebuah getaran 8 Hz. Berapa periodenya?', .125, 's', ['Hz', 'kali'], 'T = 1 / f\nT = 1 / 8 Hz = 0,125 s'),
    pg('p1e', 1, 'Bandul dilepas dari P (kanan), melewati Q (tengah), sampai di R (kiri). Satu getaran penuhnya adalah…', ['P, Q, R, Q, P', 'P, Q, R', 'P, Q', 'Q, R, Q'], 'Satu getaran selesai saat bandul kembali ke tempat semula.'),
    bs('p1f', 2, 'Beban bandul diganti dengan yang lebih berat. Periodenya menjadi lebih lama.', false, 'Berat beban tidak memengaruhi periode. Yang memengaruhi panjang talinya.'),
    pg('p1g', 2, 'Bandul A berayun 36 kali dalam 12 s. Bandul B berayun 50 kali dalam 20 s. Pernyataan yang benar adalah…', ['Frekuensi A lebih besar 0,5 Hz', 'Frekuensi B lebih besar 0,5 Hz', 'Frekuensi A lebih besar 14 Hz', 'Frekuensinya sama'], 'f = n / t\nA 36 / 12 s = 3 Hz\nB 50 / 20 s = 2,5 Hz\nSelisihnya 0,5 Hz.'),
    isi('p1h', 3, 'Garpu tala berfrekuensi 440 Hz bergetar selama 0,25 s. Berapa banyak getarannya?', 110, 'kali', ['Hz', 's'], 'f = n / t\nn = f × t\nn = 440 × 0,25 = 110 kali'),
    pasang('p1i', 1, 'Pasangkan frekuensi dengan periodenya.', [['2 Hz', '0,5 s'], ['5 Hz', '0,2 s'], ['10 Hz', '0,1 s']], 'T = 1 / f\n1 / 2 = 0,5\n1 / 5 = 0,2\n1 / 10 = 0,1'),
    urut('p1j', 2, 'Urutkan dari frekuensi yang paling kecil.', ['Ayunan taman, 12 kali dalam 30 s', 'Denyut jantung, 36 kali dalam 30 s', 'Mesin jahit, 300 kali dalam 30 s', 'Sayap lebah, 6.000 kali dalam 30 s'], 'f = n / t\nAyunan 0,4 Hz, jantung 1,2 Hz, mesin jahit 10 Hz, dan sayap lebah 200 Hz.'),
    semua('p1k', 3, 'Pilih semua yang membuat periode bandul bertambah lama.', ['Memanjangkan talinya', 'Membawanya ke Bulan, yang gravitasinya lebih lemah'], ['Memakai beban yang lebih berat', 'Memendekkan talinya'], 'Periode bandul ditentukan panjang tali dan gravitasi. Beratnya beban tidak berpengaruh.'),
    baru('p1l', 1, r => { const { f, t } = bukan(r, r => ({ f: r(2, 25), t: r(2, 12) * 2 }), ({ f, t }) => (f === 2 && t === 10) || (f === 3 && t === 15) || (f === 2 && t === 30)), n = pilih(r, ['Senar', 'Pegas', 'Penggaris yang dijepit di meja', 'Garpu tala']); return isi('p1l', 1, `${n} bergetar ${angka(f * t)} kali dalam ${t} s. Berapa frekuensinya?`, f, 'Hz', ['s', 'm'], `f = n / t\nf = ${angka(f * t)} / ${t} s = ${f} Hz`); }),
    baru('p1m', 1, r => { const T = pilih(r, [.4, .6, 1.2, 1.4, 1.6, 1.8, 2.2, 2.4]), n = r(2, 9) * 5; return isi('p1m', 1, `Bandul berayun ${n} kali dalam ${angka(b(T * n))} s. Berapa periodenya?`, T, 's', ['Hz', 'm'], `T = t / n\nT = ${angka(b(T * n))} s / ${n} = ${angka(T)} s`); }),
    baru('p1n', 2, r => { const f = r(3, 40) * 5, t = r(2, 15); return isi('p1n', 2, `Sebuah senar bergetar dengan frekuensi ${f} Hz selama ${t} s. Berapa banyak getarannya?`, f * t, 'kali', ['Hz', 's'], `n = f × t\nn = ${f} × ${t} = ${angka(f * t)} kali`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 15, tujuan: ['Membedakan gelombang transversal dan longitudinal', 'Menghitung cepat rambat gelombang'],
  langkah: [
    langkah('Apa yang berjalan?',
      bicara(['box', 'Aku mengentakkan tali, dan ada bukit kecil lari ke tanganmu!', 'senang'], ['bot', 'Bukitnya sampai. Tapi talinya masih kamu pegang, kan?']),
      cek('Yang berpindah dari tangan Box ke tangan Bot adalah…', ['Getarannya, beserta energinya', 'Talinya', 'Udara di sekitar tali'], '**Gelombang** adalah getaran yang merambat. Talinya hanya bergerak di tempat.', 'Tali tidak berpindah tangan. Lalu apa yang sampai?')),
    langkah('Dua cara bergetar',
      alat('DuaGelombang', 'Perhatikan titik merahnya. Bandingkan kedua jenis gelombang.', { misi: { teks: 'Amati transversal, lalu longitudinal.', hasil: 'Transversal: titiknya naik turun. Longitudinal: titiknya maju mundur.' } })),
    langkah('Transversal dan longitudinal',
      banding(['Transversal', 'petrol', 'Arah getar **tegak lurus** arah rambat', 'Bentuknya bukit dan lembah', 'Contoh: tali, riak air, cahaya'], ['Longitudinal', 'amber', 'Arah getar **searah** arah rambat', 'Bentuknya rapatan dan renggangan', 'Contoh: slinki yang didorong, bunyi']),
      cek('Slinki didorong maju mundur searah panjangnya. Gelombang yang terjadi…', ['Longitudinal', 'Transversal', 'Bukan gelombang'], 'Getaran dan rambatannya searah.', 'Bandingkan arah doronganmu dengan arah jalannya gelombang.')),
    langkah('Panjang gelombang',
      teks('**Panjang gelombang** (λ, dibaca lambda) adalah panjang satu gelombang penuh: 1 bukit dan 1 lembah, atau 1 rapatan dan 1 renggangan.'),
      rumus('λ = panjang seluruhnya / banyak gelombang'),
      cekAngka('Pada tali sepanjang 9 m terbentuk 6 gelombang. Berapa panjang gelombangnya?', 1.5, 'm', '9 / 6 = 1,5.', 'Panjang tali dibagi banyak gelombang.', 'λ = panjang seluruhnya / banyak gelombang\nλ = 9 m / 6 = 1,5 m')),
    langkah('Cepat rambat',
      rumus('v = λ × f', ['v', 'cepat rambat', 'm/s'], ['λ', 'panjang gelombang', 'm'], ['f', 'frekuensi', 'Hz']),
      contoh('Ombak di Lhoknga', 'Panjang gelombang ombak 8 m dan frekuensinya 0,25 Hz. Berapa cepat rambatnya?', [['v = λ × f', 'v = 8 m × 0,25 Hz = 2 m/s']], '2 m/s'),
      cekAngka('Gelombang di tali memiliki λ = 0,4 m dan f = 15 Hz. Berapa cepat rambatnya?', 6, 'm/s', '0,4 × 15 = 6.', 'Kalikan panjang gelombang dengan frekuensi.', 'v = λ × f\nv = 0,4 m × 15 Hz = 6 m/s')),
    langkah('Digetarkan makin cepat',
      alat('TaliGetar', 'Cepat rambat di tali ini tetap 6 m/s. Naikkan frekuensinya.', { misi: { teks: 'Buat panjang gelombangnya 1,5 m.', hasil: 'Frekuensinya 4 Hz. 1,5 m × 4 Hz tetap 6 m/s.', f: 4 } }),
      cek('Cepat rambatnya tetap, frekuensinya dijadikan 3 kali. Panjang gelombangnya…', ['Jadi sepertiga', 'Jadi 3 kali', 'Tetap'], 'Hasil kali λ dan f harus tetap.', 'Kalau yang satu naik, yang lain harus…')),
    langkah('Tiga langkah sekaligus',
      contoh('Tali di lapangan', 'Pada tali sepanjang 12 m terbentuk 8 gelombang dalam 4 s. Berapa cepat rambatnya?', [
        ['λ = panjang seluruhnya / banyak gelombang', 'λ = 12 m / 8 = 1,5 m'],
        ['f = n / t', 'f = 8 / 4 s = 2 Hz', 'Banyak gelombang sama dengan banyak getaran.'],
        ['v = λ × f', 'v = 1,5 m × 2 Hz = 3 m/s']
      ], '3 m/s'),
      contoh('Mencari λ', 'Nada 1.360 Hz merambat di udara 340 m/s. Berapa panjang gelombangnya?', [['λ = v / f', 'λ = 340 / 1.360 = 0,25 m', 'Kedua ruas v = λ × f dibagi f.']], '0,25 m'),
      cekAngka('Gelombang air merambat 3 m/s dengan frekuensi 1,2 Hz. Berapa panjang gelombangnya?', 2.5, 'm', '3 / 1,2 = 2,5.', 'Cepat rambat dibagi frekuensi.', 'λ = v / f\nλ = 3 / 1,2 = 2,5 m')),
    langkah('Ringkasan',
      catat('**Gelombang** = getaran yang merambat. Yang dipindahkan energinya, bukan zatnya.', '**Transversal**: tegak lurus. **Longitudinal**: searah.', '**v = λ × f**', 'Kalau v tetap, f naik membuat λ mengecil.'))
  ],
  latihan: [
    isi('p2a', 1, 'Gelombang memiliki panjang gelombang 2,5 m dan frekuensi 6 Hz. Berapa cepat rambatnya?', 15, 'm/s', ['m', 'Hz'], 'v = λ × f\nv = 2,5 m × 6 Hz = 15 m/s'),
    isi('p2b', 1, 'Nada berfrekuensi 170 Hz merambat di udara 340 m/s. Berapa panjang gelombangnya?', 2, 'm', ['m/s', 'Hz'], 'λ = v / f\nλ = 340 / 170 = 2 m'),
    isi('p2c', 2, 'Gelombang merambat 18 m/s dengan panjang gelombang 4,5 m. Berapa frekuensinya?', 4, 'Hz', ['m', 's'], 'f = v / λ\nf = 18 / 4,5 = 4 Hz'),
    pg('p2d', 1, 'Batu jatuh ke kolam dan riaknya melebar. Di titik yang dilewati riak, permukaan air bergerak…', ['Naik turun', 'Ikut bergeser sampai ke tepi', 'Diam', 'Berputar mengelilingi batu'], 'Riak air mirip gelombang transversal. Airnya naik turun, bentuk gelombangnya yang berjalan.'),
    bs('p2e', 2, 'Daun yang terapung akan terbawa riak sampai ke tepi kolam.', false, 'Daunnya naik turun hampir di tempat. Yang merambat ke tepi energinya, bukan airnya.'),
    isi('p2f', 1, 'Pada tali sepanjang 14 m terbentuk 7 gelombang. Berapa panjang gelombangnya?', 2, 'm', ['Hz', 'm/s'], 'λ = 14 m / 7 = 2 m'),
    pg('p2g', 2, 'Gelombang mana yang merambat paling cepat?', ['R', 'P', 'Q', 'Ketiganya sama'], 'v = λ × f\nP 0,5 × 12 = 6 m/s\nQ 2 × 4 = 8 m/s\nR 5 × 2 = 10 m/s', { tabel: [['Gelombang', 'λ (m)', 'f (Hz)'], ['P', '0,5', '12'], ['Q', '2', '4'], ['R', '5', '2']], tabelPolos: true }),
    isi('p2h', 3, 'Pelampung naik turun 15 kali dalam 10 s. Jarak dua puncak ombak yang berdekatan 3 m. Berapa cepat rambat ombaknya?', 4.5, 'm/s', ['m', 'Hz'], 'f = n / t\nf = 15 / 10 s = 1,5 Hz\nv = λ × f\nv = 3 m × 1,5 Hz = 4,5 m/s'),
    semua('p2i', 1, 'Pilih semua yang benar tentang gelombang longitudinal.', ['Arah getarnya searah arah rambat', 'Memiliki rapatan dan renggangan', 'Contohnya bunyi'], ['Memiliki bukit dan lembah'], 'Bukit dan lembah adalah ciri gelombang transversal.'),
    pasang('p2j', 1, 'Pasangkan istilah dengan artinya.', [['Panjang gelombang', 'panjang satu bukit dan satu lembah'], ['Frekuensi', 'banyak gelombang tiap sekon'], ['Cepat rambat', 'jarak yang ditempuh gelombang tiap sekon']], 'Lambangnya berturut-turut λ, f, dan v.'),
    urut('p2k', 3, 'Semua bunyi ini merambat 340 m/s. Urutkan dari panjang gelombang yang paling kecil.', ['Peluit, 3.400 Hz', 'Biola, 680 Hz', 'Orang berbicara, 200 Hz', 'Gitar bas, 50 Hz'], 'λ = v / f\nPeluit 0,1 m, biola 0,5 m, orang berbicara 1,7 m, dan bas 6,8 m.\nFrekuensi paling besar, panjang gelombangnya paling kecil.'),
    baru('p2l', 1, r => { const { l, f } = bukan(r, r => ({ l: r(2, 24) / 4, f: r(2, 20) }), ({ l, f }) => ['2,4', '4,2', '3,5', '5,3', '0.5,3'].includes(l + ',' + f)); return isi('p2l', 1, `Gelombang memiliki panjang gelombang ${angka(l)} m dan frekuensi ${f} Hz. Berapa cepat rambatnya?`, b(l * f), 'm/s', ['m', 'Hz'], `v = λ × f\nv = ${angka(l)} m × ${f} Hz = ${angka(b(l * f))} m/s`); }),
    baru('p2m', 1, r => { const l = pilih(r, [.4, .5, .8, 1.25, 1.6, 2, 2.5, 4]), f = r(2, 12) * 5; return isi('p2m', 1, `Gelombang merambat ${angka(b(l * f))} m/s dengan frekuensi ${f} Hz. Berapa panjang gelombangnya?`, l, 'm', ['m/s', 'Hz'], `λ = v / f\nλ = ${angka(b(l * f))} / ${f} = ${angka(l)} m`); }),
    baru('p2n', 2, r => { const { l, n, t } = bukan(r, r => ({ l: r(1, 8) / 2, n: r(3, 12), t: pilih(r, [2, 4, 5]) }), ({ l, n }) => (l === 2.5 && n === 4) || (l === 3 && n === 4)), f = n / t, v = b(l * f); return isi('p2n', 2, `Pada tali sepanjang ${angka(l * n)} m terbentuk ${n} gelombang dalam ${t} s. Berapa cepat rambatnya?`, v, 'm/s', ['m', 'Hz'], `λ = ${angka(l * n)} m / ${n} = ${angka(l)} m\nf = ${n} / ${t} s = ${angka(f)} Hz\nv = λ × f\nv = ${angka(l)} m × ${angka(f)} Hz = ${angka(v)} m/s`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 16, tujuan: ['Membedakan infrasonik, audiosonik, dan ultrasonik', 'Menghitung jarak dari pantulan bunyi'],
  langkah: [
    langkah('Suara yang kembali',
      bicara(['box', 'Halooo! Lho, ada yang menirukan aku dari tebing itu.', 'senang'], ['bot', 'Itu suaramu sendiri. Dia pergi ke tebing, lalu pulang.']),
      cek('Suara Box kembali karena bunyinya…', ['Dipantulkan tebing', 'Diserap tebing', 'Diteruskan tebing'], 'Pantulan yang terdengar sesudah bunyi aslinya selesai disebut **gema**.', 'Bunyinya kembali ke Box. Apa yang dilakukan tebing?')),
    langkah('Bunyi perlu perantara',
      teks('Bunyi adalah gelombang longitudinal. Ia butuh **zat perantara**. Makin rapat zatnya, biasanya bunyi makin cepat.'),
      tabel([['Perantara', 'Cepat rambat bunyi'], ['Udara', '340 m/s'], ['Air laut', '1.500 m/s'], ['Besi', '5.000 m/s'], ['Ruang hampa', 'tidak merambat']]),
      cek('Jam weker berbunyi di dalam tabung, lalu udaranya disedot habis. Yang terjadi…', ['Bunyinya tidak terdengar lagi', 'Bunyinya makin keras', 'Bunyinya makin tinggi'], 'Tidak ada lagi zat yang bisa meneruskan getarannya.', 'Bunyi perlu apa supaya sampai ke telinga?')),
    langkah('Yang terdengar dan yang tidak',
      teks('Telinga manusia hanya menangkap frekuensi **20 Hz sampai 20.000 Hz**. Itu disebut audiosonik.'),
      alat('Pilah', 'Lihat frekuensinya, lalu pilih kelompoknya.', { sebut: 'Bunyi', kotak: ['Infrasonik', 'Audiosonik', 'Ultrasonik'], isi: [
        ['Getaran gempa, 8 Hz', 0, 'Di bawah 20 Hz, tidak terdengar manusia.'],
        ['Orang bersiul, 1.500 Hz', 1, 'Di antara 20 Hz dan 20.000 Hz.'],
        ['Sonar lumba-lumba, 120.000 Hz', 2, 'Di atas 20.000 Hz.'],
        ['Panggilan gajah, 14 Hz', 0, 'Gajah bisa mendengarnya, kita tidak.'],
        ['Tabuhan rapai, 90 Hz', 1, 'Rendah, tetapi masih di atas 20 Hz.'],
        ['USG kandungan, 3.000.000 Hz', 2, 'Jauh di atas batas pendengaran manusia.']
      ], misi: { teks: 'Kelompokkan keenam bunyi.', hasil: 'Infra berarti di bawah, ultra berarti di atas. Batasnya 20 Hz dan 20.000 Hz.' } })),
    langkah('Mengukur jarak dengan gema',
      rumus('d = v × t / 2', ['d', 'jarak ke pemantul', 'm'], ['v', 'cepat rambat bunyi', 'm/s'], ['t', 'waktu pergi dan pulang', 's']),
      contoh('Tebing di Lhoong', 'Gema terdengar 2,5 s sesudah berteriak. Cepat rambat bunyi 340 m/s. Berapa jarak tebingnya?', [['d = v × t / 2', 'd = (340 × 2,5) / 2 = 425 m', 'Dibagi 2 karena 2,5 s itu waktu pergi dan pulang.']], '425 m'),
      cekAngka('Gema dari dinding gudang terdengar 0,8 s sesudah tepuk tangan. Berapa jarak dindingnya (v = 340 m/s)?', 136, 'm', '340 × 0,8 = 272, lalu dibagi 2.', 'Jangan lupa dibagi 2.', 'd = v × t / 2\nd = (340 × 0,8) / 2 = 136 m')),
    langkah('Sonar kapal',
      alat('SonarKapal', 'Pindahkan kapalnya, lalu kirim bunyi ke dasar laut.', { misi: { teks: 'Cari titik yang paling dalam. Kirim bunyi di 4 titik atau lebih.', hasil: 'Titik 4, waktu pantulnya 2 s. Dalamnya 1.500 m.' } }),
      cek('Waktu pantulnya dua kali lebih lama. Lautnya…', ['Dua kali lebih dalam', 'Separuh dalamnya', 'Sama dalamnya'], 'Cepat rambatnya tetap, jadi waktu yang lebih lama berarti jarak yang lebih jauh.', 'Bunyinya perlu waktu lebih lama karena…')),
    langkah('Mencari waktunya',
      contoh('Dasar selat', 'Dasar laut di bawah kapal sedalam 900 m. Berapa lama sampai pantulannya terdengar (v = 1.500 m/s)?', [['t = 2 × d / v', 't = (2 × 900) / 1.500 = 1,2 s', 'Bunyinya menempuh dua kali kedalaman.']], '1,2 s'),
      cekAngka('Lumba-lumba menerima pantulan dari ikan 0,06 s sesudah mengirim bunyi (v = 1.500 m/s). Berapa jarak ikannya?', 45, 'm', '1.500 × 0,06 = 90, lalu dibagi 2.', 'Pakai d = v × t / 2.', 'd = v × t / 2\nd = (1.500 × 0,06) / 2 = 45 m')),
    langkah('Ikut bergetar',
      teks('Benda bisa ikut bergetar tanpa disentuh, asal **frekuensinya sama** dengan sumber bunyi. Itu **resonansi**.'),
      cek('Dua gitar disetel sama. Senar gitar pertama dipetik, senar yang sama di gitar kedua ikut bergetar. Syaratnya…', ['Frekuensi kedua senar sama', 'Kedua gitar bersentuhan', 'Gitar kedua lebih besar'], 'Udara membawa getarannya, dan senar yang frekuensinya cocok ikut bergetar.', 'Kenapa hanya senar yang setelannya sama?')),
    langkah('Jaga telingamu',
      teks('Kerasnya bunyi diukur dalam **desibel** (dB). Bunyi di atas **85 dB** yang didengar lama bisa merusak telinga selamanya.'),
      tabel([['Sumber', 'Tingkat bunyi'], ['Berbisik', '30 dB'], ['Percakapan', '60 dB'], ['Mesin pemotong rumput', '90 dB'], ['Pelantang di dekat telinga', '110 dB']]),
      cek('Petugas memotong rumput 4 jam sehari. Yang sebaiknya ia lakukan…', ['Memakai pelindung telinga', 'Menyetel musik lebih keras', 'Tidak perlu apa-apa'], '90 dB sudah melewati batas aman 85 dB.', 'Bandingkan 90 dB dengan batas amannya.')),
    langkah('Ringkasan',
      catat('Bunyi butuh perantara. Di ruang hampa tidak merambat.', '**Infrasonik** di bawah 20 Hz, **ultrasonik** di atas 20.000 Hz.', '**d = v × t / 2**, karena bunyinya pergi dan pulang.', '**Resonansi** terjadi kalau frekuensinya sama.'))
  ],
  latihan: [
    isi('p3a', 1, 'Gema terdengar 1,2 s sesudah peluit ditiup (v = 340 m/s). Berapa jarak bukit yang memantulkannya?', 204, 'm', ['m/s', 's'], 'd = v × t / 2\nd = (340 × 1,2) / 2 = 204 m'),
    isi('p3b', 1, 'Sonar menerima pantulan 3,2 s sesudah dikirim (v = 1.500 m/s). Berapa kedalaman lautnya?', 2400, 'm', ['m/s', 's'], 'd = v × t / 2\nd = (1.500 × 3,2) / 2 = 2.400 m'),
    pg('p3c', 1, 'Alat pengusir tikus mengeluarkan bunyi 35.000 Hz. Kita tidak mendengarnya karena bunyi itu…', ['Ultrasonik', 'Infrasonik', 'Audiosonik', 'Terlalu pelan'], 'Di atas 20.000 Hz disebut ultrasonik. Tikus masih bisa mendengarnya.'),
    bs('p3d', 1, 'Bunyi merambat lebih cepat di air laut daripada di udara.', true, 'Di udara 340 m/s, di air laut 1.500 m/s.'),
    isi('p3e', 2, 'Sebuah dinding berjarak 85 m (v = 340 m/s). Berapa lama gemanya terdengar sesudah kamu bertepuk?', .5, 's', ['m', 'm/s'], 't = 2 × d / v\nt = (2 × 85) / 340 = 0,5 s'),
    pg('p3f', 1, 'Pada hitungan sonar, v × t dibagi 2 karena…', ['Bunyinya menempuh jarak itu dua kali', 'Kapalnya punya dua mesin', 'Air laut memperlambat bunyi', 'Ada dua macam bunyi'], 'Waktu yang tercatat adalah waktu ke dasar laut dan kembali ke kapal.'),
    semua('p3g', 1, 'Pilih semua cara melindungi pendengaran.', ['Mengecilkan volume pelantang telinga', 'Memakai pelindung telinga di tempat bising', 'Menjauh dari sumber bunyi yang keras'], ['Mendengarkan musik 110 dB seharian'], 'Kerusakan telinga karena bunyi keras tidak bisa pulih.'),
    urut('p3h', 1, 'Urutkan dari bunyi yang paling pelan.', ['Daun bergesekan', 'Orang berbisik', 'Percakapan biasa', 'Sirene di dekatmu'], 'Kira-kira 10 dB, 30 dB, 60 dB, dan 120 dB.'),
    pasang('p3i', 2, 'Pasangkan pemakaian dengan jenis bunyinya.', [['Memeriksa bayi di kandungan', 'ultrasonik'], ['Mengenali getaran gunung api', 'infrasonik'], ['Mendengarkan azan', 'audiosonik']], 'USG memakai ultrasonik. Gunung api mengeluarkan infrasonik. Azan kita dengar, jadi audiosonik.'),
    pg('p3j', 2, 'Kaca jendela bergetar setiap kali truk tertentu lewat, padahal tidak disentuh. Ini contoh…', ['Resonansi', 'Gema', 'Pembiasan', 'Infrasonik'], 'Frekuensi getaran mesinnya sama dengan frekuensi alami kaca, jadi kaca ikut bergetar.'),
    isi('p3k', 3, 'Guntur terdengar 4 s sesudah kilat terlihat (v bunyi = 340 m/s). Berapa jarak petirnya?', 1360, 'm', ['m/s', 's'], 'Kali ini bunyinya hanya datang sekali, tidak bolak-balik. Jadi tidak dibagi 2.\nd = v × t\nd = 340 × 4 = 1.360 m'),
    baru('p3l', 1, r => { const t = bukan(r, r => r(3, 48) / 10, x => [.8, 1.2, 1.6, 2, 4, .4].includes(x)); return isi('p3l', 1, `Kapal menerima pantulan sonar ${angka(t)} s sesudah dikirim (v = 1.500 m/s). Berapa kedalaman lautnya?`, b(750 * t), 'm', ['m/s', 's'], `d = v × t / 2\nd = (1.500 × ${angka(t)}) / 2 = ${angka(b(750 * t))} m`); }),
    baru('p3m', 1, r => { const t = bukan(r, r => r(2, 45) / 10, x => [2, 3].includes(x)), n = pilih(r, ANAK); return isi('p3m', 1, `${n} mendengar gema ${angka(t)} s sesudah berteriak (v = 340 m/s). Berapa jarak tebingnya?`, b(170 * t), 'm', ['m/s', 's'], `d = v × t / 2\nd = (340 × ${angka(t)}) / 2 = ${angka(b(170 * t))} m`); }),
    baru('p3n', 2, r => { const t = r(3, 28) / 10, d = b(750 * t); return isi('p3n', 2, `Dasar laut berada ${angka(d)} m di bawah kapal (v = 1.500 m/s). Berapa lama sampai pantulan sonarnya diterima?`, t, 's', ['m', 'm/s'], `t = 2 × d / v\nt = (2 × ${angka(d)}) / 1.500 = ${angka(t)} s`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 14, tujuan: ['Menjelaskan sifat-sifat cahaya', 'Menghitung indeks bias'],
  langkah: [
    langkah('Ikan yang selalu meleset',
      bicara(['box', 'Ikannya jelas-jelas di situ! Kok tanganku tidak kena terus?', 'sedih'], ['bot', 'Yang kamu lihat di situ cuma bayangannya. Ikannya lebih dalam.']),
      cek('Ikan tampak lebih dangkal karena cahaya dari ikan…', ['Berbelok saat keluar dari air', 'Berhenti di permukaan air', 'Dipantulkan dasar kolam'], 'Mata mengira cahayanya datang lurus. Padahal ia sudah berbelok di permukaan.', 'Apa yang terjadi pada cahaya saat berpindah dari air ke udara?')),
    langkah('Empat sifat cahaya',
      tabel([['Sifat', 'Contohnya'], ['Merambat lurus', 'ada bayangan gelap di belakangmu'], ['Dipantulkan', 'wajahmu terlihat di cermin'], ['Dibiaskan', 'sedotan di gelas tampak patah'], ['Diuraikan', 'pelangi']]),
      cekLain({ ...pasang('', 1, 'Pasangkan peristiwa dengan sifat cahayanya.', [['Bayang-bayang pohon di tanah', 'merambat lurus'], ['Bulan terlihat di permukaan danau', 'dipantulkan'], ['Kaki tampak pendek di dalam kolam', 'dibiaskan'], ['Warna-warni di gelembung prisma kaca', 'diuraikan']], 'Bayangan, cermin, air, dan prisma.'), ya: 'Empat sifat, empat bukti di sekitarmu.', tidak: 'Cermin memantulkan, air membelokkan, prisma menguraikan.' })),
    langkah('Pemantulan',
      alat('PantulSinar', 'Miringkan sinarnya. Bandingkan kedua sudut.', { misi: { teks: 'Buat sudut antara sinar datang dan sinar pantul 110°.', hasil: 'Sudut datangnya 55°, sudut pantulnya juga 55°.', a: 55 } }),
      ingat('Sudut pantul **sama dengan** sudut datang. Keduanya diukur dari **garis normal**, yaitu garis yang tegak lurus cermin.'),
      cekAngka('Sinar datang membentuk sudut 30° dengan permukaan cermin. Berapa sudut datangnya?', 60, '°', '90° − 30° = 60°.', 'Sudut datang diukur dari garis normal, bukan dari cermin.', 'sudut datang = 90° − 30° = 60°')),
    langkah('Pembiasan',
      alat('BiasCahaya', 'Ganti zatnya. Lihat seberapa jauh cahayanya berbelok.', { misi: { teks: 'Cari zat yang paling membelokkan cahaya, dengan sudut datang 60° atau lebih.', hasil: 'Intan. Cahaya di dalamnya paling lambat, jadi beloknya paling besar.', z: 2, a: 60 } }),
      cek('Cahaya masuk dari udara ke air. Sinarnya berbelok…', ['Mendekati garis normal', 'Menjauhi garis normal', 'Tidak berbelok'], 'Di air cahayanya melambat, jadi mendekati normal. Dari air ke udara kebalikannya.', 'Bandingkan sudut datang dan sudut biasnya di alat tadi.')),
    langkah('Indeks bias',
      teks('**Indeks bias** memberi tahu berapa kali cahaya melambat di dalam suatu zat.'),
      rumus('n = c / v', ['n', 'indeks bias', 'tanpa satuan'], ['c', 'laju cahaya di udara', '300.000 km/s'], ['v', 'laju cahaya di zat itu', 'km/s']),
      contoh('Plastik bening', 'Laju cahaya di sebuah plastik 240.000 km/s. Berapa indeks biasnya?', [['n = c / v', 'n = 300.000 / 240.000 = 1,25']], '1,25'),
      cekAngka('Laju cahaya di sebuah batu permata 120.000 km/s. Berapa indeks biasnya?', 2.5, '', '300.000 / 120.000 = 2,5.', 'Bagi 300.000 dengan 120.000.', 'n = c / v\nn = 300.000 / 120.000 = 2,5')),
    langkah('Mencari lajunya',
      contoh('Es bening', 'Indeks bias suatu bahan 1,2. Berapa laju cahaya di dalamnya?', [['v = c / n', 'v = 300.000 / 1,2 = 250.000 km/s']], '250.000 km/s'),
      cekAngka('Indeks bias suatu kristal 2. Berapa laju cahaya di dalamnya?', 150000, 'km/s', '300.000 / 2 = 150.000.', 'Laju cahaya di udara dibagi indeks biasnya.', 'v = c / n\nv = 300.000 / 2 = 150.000 km/s')),
    langkah('Pelangi',
      teks('Cahaya putih adalah campuran banyak warna. Saat masuk titik air hujan, tiap warna berbelok dengan sudut yang sedikit berbeda, jadi **terurai**. Namanya **dispersi**.'),
      cek('Di tepi luar pelangi yang utama terlihat warna…', ['Merah', 'Ungu', 'Hijau'], 'Merah paling sedikit dibelokkan dan tampak di sisi luar. Ungu di sisi dalam.', 'Ingat urutannya: merah, jingga, kuning, hijau, biru, nila, ungu.')),
    langkah('Ringkasan',
      catat('Cahaya **merambat lurus**, **dipantulkan**, **dibiaskan**, dan **diuraikan**.', 'Sudut pantul = sudut datang, diukur dari garis normal.', '**n = c / v**. Makin besar n, makin lambat cahayanya dan makin besar beloknya.', '**Dispersi** = cahaya putih terurai menjadi warna-warna.'))
  ],
  latihan: [
    isi('p4a', 1, 'Laju cahaya di suatu kaca 160.000 km/s. Berapa indeks biasnya (c = 300.000 km/s)?', 1.875, '', [], 'n = c / v\nn = 300.000 / 160.000 = 1,875'),
    isi('p4b', 2, 'Indeks bias suatu permata 2,4. Berapa laju cahaya di dalamnya (c = 300.000 km/s)?', 125000, 'km/s', ['km', 's'], 'v = c / n\nv = 300.000 / 2,4 = 125.000 km/s'),
    isi('p4c', 1, 'Sinar mengenai cermin datar dengan sudut datang 48°. Berapa sudut antara sinar datang dan sinar pantul?', 96, '°', [], 'sudut pantul = sudut datang = 48°\nsudut antara keduanya = 48° + 48° = 96°'),
    pg('p4d', 2, 'Kolam jernih sedalam 2 m tampak hanya sekitar 1,5 m. Penyebabnya adalah…', ['Cahaya dari dasar kolam dibiaskan di permukaan', 'Cahaya diserap air kolam', 'Dasar kolam memantulkan semua cahaya', 'Air kolam menguraikan cahaya'], 'Cahaya berbelok saat keluar dari air. Mata menganggapnya lurus, jadi dasar kolam tampak lebih dekat.'),
    bs('p4e', 3, 'Sinar yang datang tegak lurus ke permukaan air tidak berbelok.', true, 'Sudut datangnya 0°, jadi sudut biasnya juga 0°. Cahayanya tetap melambat, tetapi arahnya tidak berubah.'),
    pasang('p4f', 1, 'Pasangkan kejadian dengan sifat cahayanya.', [['Senter menembus celah pintu sebagai garis', 'merambat lurus'], ['Lampu mobil terlihat di jalan basah', 'dipantulkan'], ['Sendok di gelas tampak bengkok', 'dibiaskan']], 'Garis lurus, pantulan, dan pembelokan di batas dua zat.'),
    pg('p4g', 2, 'Zat mana yang paling membelokkan cahaya dari udara?', ['Safir', 'Es', 'Gliserin', 'Ketiganya sama'], 'n = c / v\nMakin kecil laju cahayanya, makin besar indeks biasnya, dan makin besar beloknya. Laju paling kecil ada di safir.', { tabel: [['Zat', 'Laju cahaya (km/s)'], ['Es', '229.000'], ['Gliserin', '204.000'], ['Safir', '169.000']], tabelPolos: true }),
    semua('p4h', 1, 'Pilih semua bukti bahwa cahaya merambat lurus.', ['Bayangan tanganmu di dinding', 'Berkas sinar proyektor di ruang berdebu', 'Gerhana Matahari'], ['Pelangi sesudah hujan'], 'Pelangi terjadi karena cahaya diuraikan.'),
    urut('p4i', 1, 'Urutkan warna pelangi dari yang paling sedikit dibelokkan.', ['Merah', 'Kuning', 'Hijau', 'Ungu'], 'Urutan lengkapnya merah, jingga, kuning, hijau, biru, nila, ungu.'),
    isi('p4j', 2, 'Sinar datang membentuk sudut 25° dengan permukaan cermin. Berapa sudut pantulnya?', 65, '°', [], 'sudut datang = 90° − 25° = 65°\nSudut pantul sama dengan sudut datang, jadi 65°.'),
    isi('p4k', 3, 'Jarak Bulan ke Bumi 384.000 km. Berapa lama cahaya menempuhnya (c = 300.000 km/s)?', 1.28, 's', ['km', 'km/s'], 't = s / v\nt = 384.000 / 300.000 = 1,28 s'),
    baru('p4l', 1, r => { const a = bukan(r, r => r(11, 79), x => [25, 35, 48].includes(x)); return isi('p4l', 1, `Sinar mengenai cermin datar dengan sudut datang ${a}°. Berapa sudut antara sinar datang dan sinar pantul?`, 2 * a, '°', [], `sudut pantul = sudut datang = ${a}°\nsudut antara keduanya = ${a}° + ${a}° = ${2 * a}°`); }),
    baru('p4m', 1, r => { const n = pilih(r, [1.2, 1.25, 2, 2.4, 2.5, 3]), z = pilih(r, ['kaca', 'kristal', 'plastik', 'cairan']); return isi('p4m', 1, `Laju cahaya di suatu ${z} ${angka(Math.round(3e5 / n))} km/s. Berapa indeks biasnya (c = 300.000 km/s)?`, n, '', [], `n = c / v\nn = 300.000 / ${angka(Math.round(3e5 / n))} = ${angka(n)}`); }),
    baru('p4n', 2, r => { const n = pilih(r, [1.2, 1.25, 1.5, 1.6, 2, 2.4, 2.5]); return isi('p4n', 2, `Indeks bias suatu bahan ${angka(n)}. Berapa laju cahaya di dalamnya (c = 300.000 km/s)?`, Math.round(3e5 / n), 'km/s', ['km', 's'], `v = c / n\nv = 300.000 / ${angka(n)} = ${angka(Math.round(3e5 / n))} km/s`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 18, tujuan: ['Menghitung banyak bayangan pada dua cermin datar', 'Menghitung letak dan perbesaran bayangan cermin cekung'],
  langkah: [
    langkah('Rombongan Box',
      bicara(['box', 'Bot! Di ruang cermin ini ada belasan aku!', 'senang'], ['bot', 'Yang asli cuma satu. Sisanya bayangan, dan jumlahnya bisa dihitung.']),
      teks('Bayangan di cermin datar **tegak**, **sama besar**, dan **sama jauhnya** dari cermin seperti bendanya. Letaknya di belakang cermin, jadi tidak bisa ditangkap layar. Itu disebut **maya**.'),
      cekAngka('Aulia berdiri 1,5 m di depan cermin datar. Berapa jarak Aulia ke bayangannya?', 3, 'm', '1,5 m ke cermin, 1,5 m lagi ke bayangan.', 'Bayangannya juga 1,5 m di belakang cermin.', 'jarak = 1,5 m + 1,5 m = 3 m')),
    langkah('Dua cermin',
      alat('DuaCermin', 'Rapatkan kedua cerminnya, lalu hitung bayangan Box.', { misi: { teks: 'Buat tepat 9 bayangan.', hasil: 'Sudutnya 36°. 360° dibagi 36° sama dengan 10, dikurangi 1.', n: 9 } })),
    langkah('Rumusnya',
      rumus('n = 360° / θ − 1', ['n', 'banyak bayangan', 'buah'], ['θ', 'sudut antara kedua cermin', '°']),
      contoh('Lemari kaca', 'Dua cermin membentuk sudut 24°. Berapa bayangan yang terlihat?', [['n = 360° / θ − 1', 'n = 360 / 24 − 1 = 15 − 1 = 14']], '14 bayangan'),
      cekAngka('Dua cermin membentuk sudut 20°. Berapa bayangan yang terlihat?', 17, 'buah', '360 / 20 = 18, dikurangi 1.', 'Bagi 360 dengan 20, lalu kurangi 1.', 'n = 360° / θ − 1\nn = 360 / 20 − 1 = 17 buah')),
    langkah('Cermin cekung',
      teks('Bagian dalam sendok adalah **cermin cekung**. Ia mengumpulkan cahaya di satu titik, yaitu **titik fokus** (F). Jaraknya ke cermin disebut f.'),
      alat('SinarBentuk', 'Geser bendanya. Bayangan ada di tempat kedua sinar bertemu.', { jenis: 'cekung', awal: 56, misi: { teks: 'Buat bayangannya nyata dan sama besar dengan bendanya.', hasil: 'Jarak bendanya 40 cm, dua kali fokusnya. Bayangannya juga di 40 cm.', s: 40 } }),
      cek('Benda digeser sampai lebih dekat daripada titik fokus. Bayangannya…', ['Maya dan tegak', 'Nyata dan terbalik', 'Hilang'], 'Sinarnya menyebar dan seolah datang dari belakang cermin. Itu yang terjadi pada cermin rias.', 'Coba geser bendanya ke 12 cm di alat tadi.')),
    langkah('Menghitung letaknya',
      rumus('1 / f = 1 / s + 1 / s′', ['f', 'jarak fokus', 'cm'], ['s', 'jarak benda', 'cm'], ['s′', 'jarak bayangan', 'cm']),
      contoh('Lilin di depan cermin', 'Lilin berada 36 cm di depan cermin cekung yang fokusnya 12 cm. Di mana bayangannya?', [
        ['1 / s′ = 1 / f − 1 / s', '1 / s′ = 1 / 12 − 1 / 36 = 3 / 36 − 1 / 36 = 2 / 36', 'Samakan penyebutnya dulu. KPK 12 dan 36 adalah 36.'],
        ['s′ = 36 / 2', 's′ = 36 / 2 = 18 cm', 'Balik pecahannya. Yang dicari s′, bukan 1 / s′.']
      ], '18 cm di depan cermin'),
      awas('Jangan berhenti di 1 / s′. **Balik** dulu pecahannya.'),
      cekAngka('Benda 60 cm di depan cermin cekung yang fokusnya 15 cm. Berapa jarak bayangannya?', 20, 'cm', '1 / 15 − 1 / 60 = 3 / 60, lalu dibalik jadi 20.', 'Samakan penyebutnya menjadi 60.', bayang(60, 15).teks)),
    langkah('Perbesaran',
      rumus('M = s′ / s', ['M', 'perbesaran', 'kali'], ['s′', 'jarak bayangan, tanpa tanda minus', 'cm'], ['s', 'jarak benda', 'cm']),
      teks('M lebih dari 1 berarti diperbesar. Tinggi bayangan sama dengan M dikali tinggi benda.'),
      cekAngka('Benda setinggi 2 cm berada 15 cm di depan cermin. Bayangannya nyata di 45 cm. Berapa tinggi bayangannya?', 6, 'cm', 'M = 45 / 15 = 3, jadi tingginya 3 × 2 cm.', 'Cari M dulu, lalu kalikan dengan 2 cm.', 'M = s′ / s\nM = 45 / 15 = 3 kali\ntinggi bayangan = 3 × 2 cm = 6 cm')),
    langkah('Kalau hasilnya minus',
      contoh('Cermin rias', 'Wajah berada 12 cm di depan cermin cekung yang fokusnya 20 cm. Bagaimana bayangannya?', [
        ['1 / s′ = 1 / f − 1 / s', '1 / s′ = 1 / 20 − 1 / 12 = 3 / 60 − 5 / 60 = −2 / 60'],
        ['s′ = −60 / 2', 's′ = −60 / 2 = −30 cm', 'Minus berarti di belakang cermin: maya dan tegak.'],
        ['M = s′ / s', 'M = 30 / 12 = 2,5 kali']
      ], 'Maya, tegak, diperbesar 2,5 kali'),
      cek('Hasil hitungan s′ = 25 cm, tanpa minus. Bayangannya…', ['Nyata dan terbalik', 'Maya dan tegak', 'Pasti lebih besar'], 's′ positif berarti di depan cermin, bisa ditangkap layar.', 'Minus berarti maya. Kalau positif?')),
    langkah('Ringkasan',
      catat('**n = 360° / θ − 1** untuk dua cermin datar.', '**1 / f = 1 / s + 1 / s′** dan **M = s′ / s**', 's′ positif: **nyata, terbalik**. s′ minus: **maya, tegak**.', 'Benda lebih dekat dari fokus: bayangan maya dan diperbesar.'))
  ],
  latihan: [
    isi('p5a', 1, 'Dua cermin datar membentuk sudut 120°. Berapa bayangan yang terlihat?', 2, 'buah', ['°', 'cm'], 'n = 360° / θ − 1\nn = 360 / 120 − 1 = 2 buah'),
    isi('p5b', 2, 'Benda berada 45 cm di depan cermin cekung yang fokusnya 30 cm. Berapa jarak bayangannya?', 90, 'cm', ['kali', 'm'], bayang(45, 30).teks),
    isi('p5c', 2, 'Benda berada 35 cm di depan cermin cekung yang fokusnya 10 cm. Berapa jarak bayangannya?', 14, 'cm', ['kali', 'm'], bayang(35, 10).teks),
    pg('p5d', 3, 'Benda berada 8 cm di depan cermin cekung yang fokusnya 24 cm. Bayangannya…', ['12 cm di belakang cermin, maya', '12 cm di depan cermin, nyata', '6 cm di depan cermin, nyata', '16 cm di belakang cermin, maya'], bayang(8, 24).teks + '\nMinus berarti maya, di belakang cermin.'),
    isi('p5e', 1, 'Benda berjarak 25 cm dari cermin, bayangannya 100 cm. Berapa perbesarannya?', 4, 'kali', ['cm', 'buah'], 'M = s′ / s\nM = 100 / 25 = 4 kali'),
    pg('p5f', 2, 'Fokus cermin cekung 20 cm. Benda diletakkan di 50 cm. Bayangannya…', ['Nyata, terbalik, diperkecil', 'Nyata, terbalik, diperbesar', 'Maya, tegak, diperbesar', 'Maya, tegak, diperkecil'], 'Jarak bendanya lebih dari dua kali fokus (40 cm), jadi bayangannya diperkecil.\n1 / s′ = 1 / 20 − 1 / 50 = 5 / 100 − 2 / 100 = 3 / 100\ns′ = 100 / 3 = 33,3 cm'),
    bs('p5g', 1, 'Bayangan di cermin datar bisa ditangkap dengan layar.', false, 'Bayangannya maya, terbentuk di belakang cermin. Tidak ada cahaya yang benar-benar sampai ke sana.'),
    pg('p5h', 2, 'Cermin untuk memeriksa gigi harus menghasilkan bayangan yang tegak dan diperbesar. Dokter gigi memakai…', ['Cermin cekung, dekat sekali dengan gigi', 'Cermin cekung, jauh dari gigi', 'Cermin cembung', 'Cermin datar'], 'Benda di antara cermin dan fokusnya menghasilkan bayangan maya, tegak, dan diperbesar.'),
    pasang('p5i', 2, 'Fokus cermin cekung 10 cm. Pasangkan jarak benda dengan bayangannya.', [['5 cm', 'maya, diperbesar'], ['20 cm', 'nyata, sama besar'], ['50 cm', 'nyata, diperkecil']], 'Lebih dekat dari fokus: maya. Tepat dua kali fokus: sama besar. Lebih jauh lagi: diperkecil.'),
    isi('p5j', 3, 'Benda setinggi 4 cm berada 30 cm di depan cermin cekung yang fokusnya 20 cm. Berapa tinggi bayangannya?', 8, 'cm', ['kali', 'buah'], bayang(30, 20).teks + '\nM = s′ / s\nM = 60 / 30 = 2 kali\ntinggi bayangan = 2 × 4 cm = 8 cm'),
    urut('p5k', 1, 'Urutkan sudut antara dua cermin dari yang bayangannya paling sedikit.', ['120°', '90°', '60°', '30°'], 'n = 360° / θ − 1\nBerturut-turut 2, 3, 5, dan 11 bayangan. Makin rapat cerminnya, makin banyak bayangannya.'),
    baru('p5l', 1, r => { const q = pilih(r, [120, 90, 40, 36, 30, 24, 20, 18, 15, 12]); return isi('p5l', 1, `Dua cermin datar membentuk sudut ${q}°. Berapa bayangan yang terlihat?`, 360 / q - 1, 'buah', ['°', 'cm'], `n = 360° / θ − 1\nn = 360 / ${q} − 1 = ${360 / q - 1} buah`); }),
    baru('p5m', 2, r => { const [s, f] = pilih(r, [[18, 9], [20, 15], [24, 16], [28, 21], [30, 12], [36, 9], [40, 8], [42, 14], [48, 16], [50, 25], [60, 12], [72, 8], [75, 50], [21, 14], [15, 6], [24, 6], [70, 20], [63, 18]]); return isi('p5m', 2, `Benda berada ${s} cm di depan cermin cekung yang fokusnya ${f} cm. Berapa jarak bayangannya?`, bayang(s, f).h, 'cm', ['kali', 'm'], bayang(s, f).teks); }),
    baru('p5n', 1, r => { const { s, m } = bukan(r, r => ({ s: r(4, 20) * 2, m: pilih(r, [.25, .5, 1.5, 2, 2.5, 3, 4]) }), ({ s, m }) => [10, 12, 20, 30, 40].includes(s) || [10, 12].includes(s * m)); return isi('p5n', 1, `Benda berjarak ${s} cm dari cermin cekung, bayangannya berjarak ${angka(b(s * m))} cm. Berapa perbesarannya?`, m, 'kali', ['cm', 'buah'], `M = s′ / s\nM = ${angka(b(s * m))} / ${s} = ${angka(m)} kali`); })
  ]
};

// ═══ Pertemuan 6 ═══
const P6 = {
  menit: 16, tujuan: ['Menjelaskan bayangan cermin cembung', 'Menentukan bayangan dan fokus lensa cembung'],
  langkah: [
    langkah('Mobil yang mengecil',
      bicara(['box', 'Di spion, truk itu kecil sekali. Berarti masih jauh, kan?', 'biasa'], ['bot', 'Hati-hati. Spion membuat semuanya tampak kecil dan jauh.']),
      cek('Spion sengaja dibuat cembung supaya…', ['Daerah yang terlihat lebih luas', 'Bendanya tampak lebih dekat', 'Bayangannya terbalik'], 'Bayangannya kecil, jadi lebih banyak yang muat di cermin sekecil itu.', 'Kalau semuanya tampak kecil, apa untungnya?')),
    langkah('Cermin cembung',
      alat('SinarBentuk', 'Dekatkan dan jauhkan bendanya. Adakah bayangan yang nyata?', { jenis: 'cembung', awal: 50, misi: { teks: 'Buat perbesarannya tepat 0,5 kali.', hasil: 'Jarak bendanya 20 cm. Di mana pun bendanya, bayangannya selalu maya, tegak, dan diperkecil.', s: 20 } }),
      teks('Cermin cembung **menyebarkan** cahaya. Fokusnya di belakang cermin, jadi **f bernilai minus**.')),
    langkah('Menghitungnya',
      contoh('Cermin tikungan', 'Benda berada 45 cm di depan cermin cembung yang fokusnya −30 cm. Di mana bayangannya?', [
        ['1 / s′ = 1 / f − 1 / s', '1 / s′ = −1 / 30 − 1 / 45 = −3 / 90 − 2 / 90 = −5 / 90'],
        ['s′ = −90 / 5', 's′ = −90 / 5 = −18 cm', 'Selalu minus, jadi selalu maya.'],
        ['M = s′ / s', 'M = 18 / 45 = 0,4 kali']
      ], '18 cm di belakang cermin, diperkecil 0,4 kali'),
      cek('Hitunganmu untuk cermin cembung menghasilkan s′ positif. Artinya…', ['Ada yang salah, kemungkinan lupa minus di f', 'Bayangannya nyata', 'Bendanya terlalu dekat'], 'Bayangan cermin cembung tidak pernah nyata.', 'Pernahkah bayangan cermin cembung nyata di alat tadi?')),
    langkah('Lup di bawah Matahari',
      alat('LupMatahari', 'Jauhkan lup dari kertas sampai cahayanya berkumpul.', { misi: { teks: 'Cari jarak yang membuat titik cahayanya paling kecil.', hasil: '12 cm. Itulah jarak fokus lup ini.' } }),
      awas('Jangan pernah melihat Matahari lewat lup. Jangan juga mencoba ini di dekat daun kering atau tanpa guru.')),
    langkah('Lensa cembung',
      teks('**Lensa cembung** mengumpulkan cahaya, seperti cermin cekung. Bedanya, cahaya **menembus** lensa, jadi bayangan nyatanya ada di seberang.'),
      alat('SinarBentuk', 'Geser bendanya. Lihat bayangan di seberang lensa.', { jenis: 'lensa', awal: 56, misi: { teks: 'Buat bayangan nyata yang diperbesar 2 kali.', hasil: 'Jarak bendanya 30 cm, bayangannya 60 cm. Begitu cara kerja proyektor.', s: 30 } })),
    langkah('Rumusnya sama',
      contoh('Lensa kamera', 'Benda berada 36 cm di depan lensa cembung yang fokusnya 9 cm. Di mana bayangannya?', [
        ['1 / s′ = 1 / f − 1 / s', '1 / s′ = 1 / 9 − 1 / 36 = 4 / 36 − 1 / 36 = 3 / 36'],
        ['s′ = 36 / 3', 's′ = 36 / 3 = 12 cm']
      ], '12 cm di seberang lensa'),
      cekAngka('Benda berada 80 cm di depan lensa cembung yang fokusnya 16 cm. Berapa jarak bayangannya?', 20, 'cm', '5 / 80 − 1 / 80 = 4 / 80, lalu dibalik.', 'Samakan penyebutnya menjadi 80.', bayang(80, 16).teks)),
    langkah('Mengukur fokus lensa',
      contoh('Percobaan di kelas', 'Lilin 40 cm dari lensa. Bayangan paling tajam di layar yang jaraknya 60 cm. Berapa fokus lensanya?', [
        ['1 / f = 1 / s + 1 / s′', '1 / f = 1 / 40 + 1 / 60 = 3 / 120 + 2 / 120 = 5 / 120'],
        ['f = 120 / 5', 'f = 120 / 5 = 24 cm']
      ], '24 cm'),
      cekAngka('Benda 36 cm dari lensa, bayangan tajamnya 18 cm dari lensa. Berapa fokusnya?', 12, 'cm', '1 / 36 + 2 / 36 = 3 / 36, lalu dibalik.', 'Sekarang dijumlahkan, bukan dikurangkan.', '1 / f = 1 / s + 1 / s′\n1 / f = 1 / 36 + 1 / 18 = 1 / 36 + 2 / 36 = 3 / 36\nf = 36 / 3 = 12 cm')),
    langkah('Lensa cekung',
      banding(['Lensa cembung', 'petrol', 'Tengahnya **lebih tebal**', 'Mengumpulkan cahaya, f positif', 'Dipakai di lup, kamera, proyektor'], ['Lensa cekung', 'amber', 'Tengahnya **lebih tipis**', 'Menyebarkan cahaya, f minus', 'Dipakai di kacamata rabun jauh']),
      cek('Lensa yang bisa dipakai membakar kertas dengan cahaya Matahari adalah…', ['Cembung', 'Cekung', 'Keduanya'], 'Hanya lensa cembung yang mengumpulkan cahaya di satu titik.', 'Mana yang mengumpulkan cahaya?')),
    langkah('Ringkasan',
      lab('Cari bayangan yang paling tajam, hitung jarak fokusnya, lalu pakai lensanya sebagai lup.'),
      catat('**Cermin cembung**: selalu maya, tegak, diperkecil. f bernilai minus.', '**Lensa cembung** mengumpulkan cahaya. **Lensa cekung** menyebarkan.', 'Rumusnya sama: **1 / f = 1 / s + 1 / s′** dan **M = s′ / s**.', 'Fokus lensa bisa diukur dengan memusatkan cahaya dari benda yang jauh.'))
  ],
  latihan: [
    isi('p6a', 2, 'Benda berada 54 cm di depan lensa cembung yang fokusnya 18 cm. Berapa jarak bayangannya?', 27, 'cm', ['kali', 'm'], bayang(54, 18).teks),
    isi('p6b', 2, 'Benda 20 cm dari lensa cembung. Bayangan tajamnya 80 cm di seberang lensa. Berapa fokusnya?', 16, 'cm', ['kali', 'm'], '1 / f = 1 / s + 1 / s′\n1 / f = 1 / 20 + 1 / 80 = 4 / 80 + 1 / 80 = 5 / 80\nf = 80 / 5 = 16 cm'),
    pg('p6c', 2, 'Benda berada 60 cm di depan cermin cembung yang fokusnya −30 cm. Jarak bayangannya…', ['−20 cm', '20 cm', '−60 cm', '60 cm'], bayang(60, -30).teks),
    bs('p6d', 1, 'Benda yang didekatkan ke cermin cembung bisa menghasilkan bayangan nyata.', false, 'Bayangan cermin cembung selalu maya, tegak, dan diperkecil, di mana pun bendanya.'),
    pg('p6e', 1, 'Di tikungan jalan yang sempit dipasang cermin besar. Cermin itu cembung karena…', ['Pengemudi bisa melihat daerah yang lebih luas', 'Kendaraan tampak lebih besar', 'Cahaya lampunya berkumpul', 'Lebih murah daripada cermin datar'], 'Bayangan yang diperkecil membuat lebih banyak daerah yang muat di cermin.'),
    isi('p6f', 1, 'Benda berada 12 cm di depan lensa cembung, bayangannya 42 cm di seberang. Berapa perbesarannya?', 3.5, 'kali', ['cm', 'm'], 'M = s′ / s\nM = 42 / 12 = 3,5 kali'),
    pg('p6g', 2, 'Lup adalah lensa cembung. Supaya tulisan tampak tegak dan besar, tulisannya harus berada…', ['Lebih dekat daripada titik fokus', 'Tepat di titik fokus', 'Di dua kali jarak fokus', 'Sejauh mungkin dari lup'], 'Benda di antara lensa dan fokus menghasilkan bayangan maya, tegak, dan diperbesar.'),
    pasang('p6h', 1, 'Pasangkan alat dengan bentuk cermin atau lensanya.', [['Spion motor', 'cermin cembung'], ['Reflektor lampu senter', 'cermin cekung'], ['Lup', 'lensa cembung']], 'Spion memperluas pandangan, reflektor memusatkan sinar, lup memperbesar.'),
    semua('p6i', 1, 'Pilih semua yang mengumpulkan cahaya.', ['Cermin cekung', 'Lensa cembung'], ['Cermin cembung', 'Lensa cekung'], 'Cermin cekung dan lensa cembung mengumpulkan. Dua yang lain menyebarkan.'),
    isi('p6j', 3, 'Gambar setinggi 3 cm berada 21 cm di depan lensa proyektor yang fokusnya 20 cm. Berapa tinggi gambar di layar?', 60, 'cm', ['kali', 'm'], bayang(21, 20).teks + '\nM = s′ / s\nM = 420 / 21 = 20 kali\ntinggi bayangan = 20 × 3 cm = 60 cm'),
    urut('p6k', 3, 'Fokus lensa cembung 10 cm. Urutkan jarak benda dari yang bayangannya paling dekat ke lensa.', ['60 cm', '30 cm', '20 cm', '12 cm'], '1 / s′ = 1 / f − 1 / s\nBayangannya berturut-turut di 12 cm, 15 cm, 20 cm, dan 60 cm.\nMakin jauh bendanya, makin dekat bayangannya ke titik fokus.'),
    baru('p6l', 2, r => { const [s, f] = pilih(r, [[16, 8], [20, 4], [27, 18], [30, 6], [32, 24], [33, 22], [40, 24], [44, 11], [45, 36], [50, 10], [52, 13], [60, 40], [70, 14], [84, 12], [90, 15], [28, 8], [39, 13]].filter(([s, f]) => Number.isInteger(bayang(s, f).h * 2))); return isi('p6l', 2, `Benda berada ${s} cm di depan lensa cembung yang fokusnya ${f} cm. Berapa jarak bayangannya?`, bayang(s, f).h, 'cm', ['kali', 'm'], bayang(s, f).teks); }),
    baru('p6m', 2, r => { const [s, z] = pilih(r, [[12, 24], [15, 30], [18, 36], [24, 48], [30, 60], [12, 36], [15, 60], [20, 30], [30, 45], [40, 40], [28, 28], [10, 40], [36, 72], [21, 42]]), k = s * z / fpb(s, z), D = k / s + k / z; return isi('p6m', 2, `Benda ${s} cm dari lensa cembung, bayangan tajamnya ${z} cm di seberang. Berapa fokus lensanya?`, b(k / D), 'cm', ['kali', 'm'], `1 / f = 1 / s + 1 / s′\n1 / f = 1 / ${s} + 1 / ${z} = ${k / s} / ${k} + ${k / z} / ${k} = ${D} / ${k}\nf = ${k} / ${D} = ${angka(b(k / D))} cm`); }),
    baru('p6n', 3, r => { const [s, f] = pilih(r, [[20, 20], [40, 40], [24, 12], [36, 18], [60, 12], [90, 10], [60, 15], [80, 20], [45, 9], [12, 6]]), h = -bayang(s, -f).h, L = [...new Set([`−${angka(h)} cm`, `${angka(h)} cm`, `−${f} cm`, `${s} cm`, `−${s + f} cm`])].slice(0, 4); return pg('p6n', 3, `Benda berada ${s} cm di depan cermin cembung yang fokusnya −${f} cm. Jarak bayangannya…`, L, bayang(s, -f).teks); })
  ]
};

// ═══ Pertemuan 7 ═══
const P7 = {
  menit: 16, tujuan: ['Menghitung kekuatan lensa', 'Menentukan kacamata untuk rabun jauh dan rabun dekat'],
  langkah: [
    langkah('Resep dari optik',
      bicara(['box', 'Resepku tertulis minus dua koma lima. Mataku kurang dua koma lima?', 'sedih'], ['bot', 'Bukan matamu yang minus. Itu kekuatan lensanya.']),
      cek('Lensa dengan tanda minus adalah lensa…', ['Cekung', 'Cembung', 'Datar'], 'Lensa cekung fokusnya minus, jadi kekuatannya juga minus.', 'Lensa mana yang fokusnya bernilai minus?')),
    langkah('Kekuatan lensa',
      teks('Makin pendek fokusnya, makin kuat lensa membelokkan cahaya. Kekuatannya dinyatakan dalam **dioptri**.'),
      rumus('P = 100 / f', ['P', 'kekuatan lensa', 'dioptri'], ['f', 'jarak fokus', 'cm']),
      contoh('Lensa di laci', 'Fokus sebuah lensa cembung 80 cm. Berapa kekuatannya?', [['P = 100 / f', 'P = 100 / 80 = 1,25 dioptri', 'Positif, karena lensanya cembung.']], '+1,25 dioptri'),
      cekAngka('Fokus sebuah lensa cembung 12,5 cm. Berapa kekuatannya?', 8, 'dioptri', '100 / 12,5 = 8.', 'Bagi 100 dengan fokusnya.', 'P = 100 / f\nP = 100 / 12,5 = 8 dioptri')),
    langkah('Dari resep ke fokus',
      contoh('Lensa minus', 'Kekuatan sebuah lensa −0,5 dioptri. Berapa fokusnya?', [['f = 100 / P', 'f = −100 / 0,5 = −200 cm', 'Minus berarti lensanya cekung.']], '−200 cm'),
      cekAngka('Kacamata baca berkekuatan +2,5 dioptri. Berapa fokusnya?', 40, 'cm', '100 / 2,5 = 40.', 'Bagi 100 dengan kekuatannya.', 'f = 100 / P\nf = 100 / 2,5 = 40 cm')),
    langkah('Di mana bayangannya jatuh?',
      teks('Mata normal menjatuhkan bayangan tepat di **retina**. Pada mata yang rabun, bayangannya jatuh di depan atau di belakang retina.'),
      alat('MataKacamata', 'Ubah kekuatan kacamatanya sampai bayangannya tepat di retina.', { misi: { teks: 'Perbaiki rabun jauh, lalu rabun dekat.', hasil: 'Rabun jauh perlu −2,5 dioptri. Rabun dekat perlu +2 dioptri.' } })),
    langkah('Rabun jauh (miopi)',
      teks('Penderita **miopi** tidak bisa melihat jelas benda yang jauh. Jarak terjauh yang masih jelas disebut **titik jauh** (PR). Ia memakai lensa **cekung**.'),
      rumus('P = −100 / PR', ['P', 'kekuatan kacamata', 'dioptri'], ['PR', 'titik jauh', 'cm']),
      contoh('Kacamata Nisa', 'Titik jauh mata Nisa 80 cm. Berapa kekuatan kacamatanya?', [['P = −100 / PR', 'P = −100 / 80 = −1,25 dioptri']], '−1,25 dioptri'),
      cek('Titik jauh mata Ilham 500 cm. Kacamatanya…', ['−0,2 dioptri', '+0,2 dioptri', '−5 dioptri'], '−100 / 500 = −0,2. Rabunnya ringan.', 'Rabun jauh selalu memakai lensa minus. Bagi 100 dengan 500.')),
    langkah('Rabun dekat (hipermetropi)',
      teks('Penderita **hipermetropi** tidak bisa membaca dari dekat. Jarak terdekat yang jelas disebut **titik dekat** (PP). Mata normal 25 cm. Ia memakai lensa **cembung**.'),
      rumus('P = 4 − 100 / PP', ['P', 'kekuatan kacamata', 'dioptri'], ['4', 'dari 100 / 25, titik dekat normal', 'dioptri'], ['PP', 'titik dekat', 'cm']),
      contoh('Kacamata Nenek', 'Titik dekat mata Nenek 125 cm. Berapa kekuatan kacamata bacanya?', [['P = 4 − 100 / PP', 'P = 4 − 100 / 125 = 4 − 0,8 = 3,2 dioptri']], '+3,2 dioptri'),
      cekAngka('Titik dekat mata Pak Din 80 cm. Berapa kekuatan kacamata bacanya?', 2.75, 'dioptri', '100 / 80 = 1,25, lalu 4 − 1,25.', 'Hitung 100 / 80 dulu, baru kurangkan dari 4.', 'P = 4 − 100 / PP\nP = 4 − 100 / 80 = 4 − 1,25 = 2,75 dioptri')),
    langkah('Dua lagi yang perlu dikenal',
      tabel([['Gangguan', 'Yang terjadi', 'Bantuannya'], ['Presbiopi', 'lensa mata kaku karena usia', 'lensa rangkap'], ['Astigmatisme', 'garis tegak dan mendatar tidak sama jelas', 'lensa silinder']]),
      ingat('Istirahatkan mata: tiap 20 menit, lihat benda yang jauhnya 6 m selama 20 detik.', 'Untuk yang sering menatap layar.'),
      cek('Kakek tidak bisa membaca dari dekat dan juga kabur melihat jauh. Kemungkinan besar ia mengalami…', ['Presbiopi', 'Miopi', 'Astigmatisme'], 'Lensa matanya sudah sulit mencembung dan memipih karena usia.', 'Dua-duanya terganggu, dan ia sudah tua.')),
    langkah('Ringkasan',
      catat('**P = 100 / f**, dengan f dalam cm.', '**Miopi**: lensa cekung, **P = −100 / PR**.', '**Hipermetropi**: lensa cembung, **P = 4 − 100 / PP**.', 'Miopi: bayangan di **depan** retina. Hipermetropi: di **belakang** retina.'))
  ],
  latihan: [
    isi('p7a', 1, 'Fokus sebuah lensa cembung 16 cm. Berapa kekuatannya?', 6.25, 'dioptri', ['cm', 'kali'], 'P = 100 / f\nP = 100 / 16 = 6,25 dioptri'),
    isi('p7b', 1, 'Kekuatan sebuah lensa +4 dioptri. Berapa fokusnya?', 25, 'cm', ['dioptri', 'kali'], 'f = 100 / P\nf = 100 / 4 = 25 cm'),
    pg('p7c', 2, 'Titik jauh mata Fahri 62,5 cm. Kacamata yang ia perlukan…', ['−1,6 dioptri', '+1,6 dioptri', '−0,625 dioptri', '+2,4 dioptri'], 'P = −100 / PR\nP = −100 / 62,5 = −1,6 dioptri'),
    isi('p7d', 2, 'Titik dekat mata seorang guru 62,5 cm. Berapa kekuatan kacamata bacanya?', 2.4, 'dioptri', ['cm', 'kali'], 'P = 4 − 100 / PP\nP = 4 − 100 / 62,5 = 4 − 1,6 = 2,4 dioptri'),
    bs('p7e', 1, 'Pada mata miopi, bayangan benda jauh jatuh di belakang retina.', false, 'Pada miopi bayangannya jatuh di depan retina. Yang di belakang retina adalah hipermetropi.'),
    pg('p7f', 2, 'Haikal bisa membaca buku dengan jelas, tetapi tulisan di papan kabur. Kacamatanya…', ['Berlensa cekung, tandanya minus', 'Berlensa cembung, tandanya plus', 'Berlensa cekung, tandanya plus', 'Berlensa cembung, tandanya minus'], 'Benda jauh kabur berarti miopi. Ia perlu lensa cekung yang menyebarkan cahaya.'),
    semua('p7g', 1, 'Pilih semua yang benar tentang hipermetropi.', ['Titik dekatnya lebih dari 25 cm', 'Dibantu lensa cembung', 'Bayangan benda dekat jatuh di belakang retina'], ['Tidak bisa melihat benda yang jauh'], 'Penderita hipermetropi kesulitan melihat benda yang dekat.'),
    pasang('p7h', 1, 'Pasangkan gangguan mata dengan lensa penolongnya.', [['Miopi', 'cekung'], ['Hipermetropi', 'cembung'], ['Astigmatisme', 'silinder'], ['Presbiopi', 'rangkap']], 'Presbiopi memakai lensa rangkap: bagian atas untuk melihat jauh, bagian bawah untuk membaca.'),
    isi('p7i', 3, 'Kacamata baca seorang nenek +3,6 dioptri. Berapa titik dekat matanya?', 250, 'cm', ['dioptri', 'kali'], 'P = 4 − 100 / PP\n100 / PP = 4 − 3,6 = 0,4\nPP = 100 / 0,4 = 250 cm'),
    urut('p7j', 2, 'Urutkan lensa dari yang kekuatannya paling kecil.', ['Fokus 200 cm', 'Fokus 80 cm', 'Fokus 40 cm', 'Fokus 10 cm'], 'P = 100 / f\nBerturut-turut 0,5, 1,25, 2,5, dan 10 dioptri. Makin pendek fokusnya, makin kuat.'),
    pg('p7k', 3, 'Kacamata Ani −1 dioptri, kacamata Budi −3 dioptri. Pernyataan yang benar adalah…', ['Titik jauh Budi lebih dekat daripada Ani', 'Titik jauh Budi lebih jauh daripada Ani', 'Budi rabun dekat', 'Fokus lensa Budi lebih panjang'], 'PR = 100 / |P|\nAni 100 / 1 = 100 cm\nBudi 100 / 3 = 33,3 cm\nMinus yang lebih besar berarti titik jauhnya lebih dekat.'),
    baru('p7l', 1, r => { const f = pilih(r, [8, 10, 12.5, 32, 40, 62.5, 80, 125, 160, 200]); return isi('p7l', 1, `Fokus sebuah lensa cembung ${angka(f)} cm. Berapa kekuatannya?`, b(100 / f), 'dioptri', ['cm', 'kali'], `P = 100 / f\nP = 100 / ${angka(f)} = ${angka(b(100 / f))} dioptri`); }),
    baru('p7m', 2, r => { const n = pilih(r, ANAK), R = pilih(r, [20, 25, 40, 62.5, 80, 125, 160, 250, 500]), P = b(100 / R); return pg('p7m', 2, `Titik jauh mata ${n} ${angka(R)} cm. Kacamata yang diperlukan…`, [`−${angka(P)} dioptri`, `+${angka(P)} dioptri`, `−${angka(b(P * 10))} dioptri`, `+${angka(b(P + 4))} dioptri`], `P = −100 / PR\nP = −100 / ${angka(R)} = −${angka(P)} dioptri\nRabun jauh selalu memakai lensa cekung.`); }),
    baru('p7n', 2, r => { const n = pilih(r, ['Pak Usman', 'Bu Aminah', 'Kakek', 'Nenek', 'Paman Rahmat']), D = pilih(r, [32, 80, 125, 160, 250, 400, 500]), P = b(4 - 100 / D); return isi('p7n', 2, `Titik dekat mata ${n} ${D} cm. Berapa kekuatan kacamata bacanya?`, P, 'dioptri', ['cm', 'kali'], `P = 4 − 100 / PP\nP = 4 − 100 / ${D} = 4 − ${angka(b(100 / D))} = ${angka(P)} dioptri`); })
  ]
};

// ═══ Pertemuan 8 ═══
const P8 = {
  menit: 13, tujuan: ['Membandingkan mata dan kamera', 'Menghitung perbesaran lup'],
  langkah: [
    langkah('Detektif Box',
      bicara(['box', 'Kameraku punya lensa, layar, dan bukaan. Mirip apa ya?', 'biasa'], ['bot', 'Mirip yang kamu pakai untuk melihat kamera itu.']),
      cek('Bagian mata yang bekerja seperti sensor gambar di kamera adalah…', ['Retina', 'Pupil', 'Kornea'], 'Di retinalah bayangannya jatuh, lalu dikirim ke otak.', 'Sensor adalah tempat bayangan jatuh.')),
    langkah('Mengatur cahaya',
      alat('MataKamera', 'Ubah terangnya cahaya. Lihat lubang di mata dan di kamera.', { misi: { teks: 'Buat cahayanya paling silau.', hasil: 'Pupilnya tinggal 2 mm. Iris melindungi retina dari cahaya yang berlebihan.' } }),
      cek('Lampu kelas tiba-tiba padam. Pupilmu…', ['Melebar', 'Mengecil', 'Tetap'], 'Supaya cahaya yang sedikit itu masuk sebanyak-banyaknya.', 'Cahayanya sedikit. Lubangnya perlu lebih besar atau kecil?')),
    langkah('Bagian yang sepadan',
      tabel([['Tugas', 'Mata', 'Kamera'], ['Membiaskan cahaya', 'lensa mata', 'lensa'], ['Mengatur lebar lubang', 'iris', 'diafragma'], ['Lubang cahaya masuk', 'pupil', 'bukaan'], ['Menangkap bayangan', 'retina', 'sensor']]),
      cekLain({ ...pasang('', 1, 'Pasangkan bagian mata dengan tugasnya.', [['Iris', 'mengatur lebar pupil'], ['Lensa mata', 'membiaskan cahaya'], ['Retina', 'menangkap bayangan']], 'Iris, lensa mata, dan retina.'), ya: 'Bayangan di retina sebenarnya terbalik. Otak yang membuatnya terasa tegak.', tidak: 'Lihat lagi kolom Mata di tabelnya.' })),
    langkah('Memfokuskan',
      banding(['Mata', 'petrol', 'Lensanya **berubah bentuk**', 'Melihat dekat: mencembung. Melihat jauh: memipih', 'Kemampuan ini disebut **akomodasi**'], ['Kamera', 'amber', 'Lensanya **digeser** maju mundur', 'Bentuk lensanya tidak berubah']),
      cek('Kamu beralih dari melihat gunung ke membaca buku. Lensa matamu…', ['Mencembung', 'Memipih', 'Bergeser ke depan'], 'Benda dekat perlu lensa yang lebih kuat. Karena itu membaca lama membuat mata lelah.', 'Benda dekat perlu lensa yang lebih kuat.')),
    langkah('Perbesaran lup',
      teks('Rumus ini untuk mata yang **santai** (tidak berakomodasi). Angka 25 adalah titik dekat mata normal dalam cm.'),
      rumus('M = 25 / f', ['M', 'perbesaran lup', 'kali'], ['f', 'jarak fokus lup', 'cm']),
      alat('LupBesar', 'Ganti lupnya. Bandingkan ukuran semutnya.', { misi: { teks: 'Pilih lup yang memperbesar 4 kali.', hasil: 'Fokusnya 6,25 cm. Semut 3 mm terlihat 12 mm.', M: 4 } }),
      cekAngka('Fokus sebuah lup 2 cm. Berapa perbesarannya?', 12.5, 'kali', '25 / 2 = 12,5.', 'Bagi 25 dengan fokusnya.', 'M = 25 / f\nM = 25 / 2 = 12,5 kali')),
    langkah('Memilih lup',
      contoh('Lup tukang jam', 'Tukang jam memerlukan perbesaran 20 kali. Berapa fokus lupnya?', [['f = 25 / M', 'f = 25 / 20 = 1,25 cm', 'Perbesaran besar perlu fokus yang pendek.']], '1,25 cm'),
      cekAngka('Lup di etalase bertuliskan 2,5 kali. Berapa fokusnya?', 10, 'cm', '25 / 2,5 = 10.', 'Bagi 25 dengan perbesarannya.', 'f = 25 / M\nf = 25 / 2,5 = 10 cm')),
    langkah('Sebesar apa terlihatnya?',
      contoh('Kutu beras', 'Kutu sepanjang 0,8 mm dilihat dengan lup berfokus 12,5 cm. Berapa panjang yang terlihat?', [
        ['M = 25 / f', 'M = 25 / 12,5 = 2 kali'],
        ['ukuran terlihat = M × ukuran asli', 'ukuran terlihat = 2 × 0,8 mm = 1,6 mm']
      ], '1,6 mm'),
      cekAngka('Benih sepanjang 0,6 mm dilihat dengan lup berfokus 2,5 cm. Berapa panjang yang terlihat?', 6, 'mm', 'M = 10 kali, jadi 10 × 0,6 mm.', 'Cari perbesarannya dulu: 25 / 2,5.', 'M = 25 / f\nM = 25 / 2,5 = 10 kali\nukuran terlihat = 10 × 0,6 mm = 6 mm')),
    langkah('Ringkasan',
      catat('Retina seperti sensor, iris seperti diafragma, pupil seperti bukaan.', '**Akomodasi**: lensa mata mencembung untuk melihat dekat.', '**M = 25 / f** untuk mata yang tidak berakomodasi.', '**ukuran terlihat = M × ukuran asli**'))
  ],
  latihan: [
    isi('p8a', 1, 'Fokus sebuah lup 20 cm. Berapa perbesarannya (mata tidak berakomodasi)?', 1.25, 'kali', ['cm', 'mm'], 'M = 25 / f\nM = 25 / 20 = 1,25 kali'),
    isi('p8b', 1, 'Sebuah lup memperbesar 12,5 kali. Berapa fokusnya?', 2, 'cm', ['kali', 'mm'], 'f = 25 / M\nf = 25 / 12,5 = 2 cm'),
    pg('p8c', 1, 'Kemampuan lensa mata mencembung dan memipih disebut…', ['Akomodasi', 'Dispersi', 'Resonansi', 'Refleksi'], 'Akomodasi membuat bayangan selalu jatuh di retina walaupun jarak bendanya berubah.'),
    pasang('p8d', 2, 'Pasangkan keadaan dengan yang terjadi di matamu.', [['Masuk ke gua gelap', 'pupil melebar'], ['Keluar ke lapangan silau', 'pupil mengecil'], ['Mulai membaca buku', 'lensa mata mencembung'], ['Memandang bukit yang jauh', 'lensa mata memipih']], 'Pupil mengatur banyaknya cahaya. Lensa mata mengatur fokus.'),
    bs('p8e', 1, 'Bayangan yang jatuh di retina terbalik.', true, 'Lensa mata cembung menghasilkan bayangan nyata dan terbalik. Otak yang mengartikannya tegak.'),
    isi('p8f', 2, 'Semut sepanjang 1,5 mm dilihat dengan lup berfokus 10 cm. Berapa panjang yang terlihat?', 3.75, 'mm', ['kali', 'cm'], 'M = 25 / f\nM = 25 / 10 = 2,5 kali\nukuran terlihat = 2,5 × 1,5 mm = 3,75 mm'),
    semua('p8g', 2, 'Pilih semua persamaan mata dan kamera.', ['Memakai lensa cembung', 'Bayangannya nyata dan terbalik', 'Lubang masuk cahayanya bisa diatur'], ['Lensanya berubah bentuk untuk memfokuskan'], 'Hanya lensa mata yang berubah bentuk. Lensa kamera digeser.'),
    urut('p8h', 1, 'Urutkan jalan cahaya dari luar sampai menjadi bayangan.', ['Kornea', 'Pupil', 'Lensa mata', 'Retina'], 'Cahaya menembus kornea, masuk lewat pupil, dibiaskan lensa mata, lalu jatuh di retina.'),
    pg('p8i', 1, 'Foto malam hari terlalu gelap. Yang bisa dilakukan pada kamera adalah…', ['Melebarkan bukaannya', 'Mengecilkan bukaannya', 'Menutup lensanya', 'Mengganti sensornya'], 'Bukaan yang lebih lebar memasukkan lebih banyak cahaya, seperti pupil di tempat gelap.'),
    pg('p8j', 2, 'Lup A fokusnya 4 cm, lup B fokusnya 8 cm. Pernyataan yang benar adalah…', ['Perbesaran A dua kali perbesaran B', 'Perbesaran B dua kali perbesaran A', 'Perbesarannya sama', 'A memperbesar 4 kali'], 'M = 25 / f\nA 25 / 4 = 6,25 kali\nB 25 / 8 = 3,125 kali'),
    isi('p8k', 3, 'Biji sepanjang 1,8 mm terlihat 7,2 mm lewat lup. Berapa fokus lupnya?', 6.25, 'cm', ['kali', 'mm'], 'M = 7,2 / 1,8 = 4 kali\nf = 25 / M\nf = 25 / 4 = 6,25 cm'),
    baru('p8l', 1, r => { const f = pilih(r, [1, 1.25, 2, 4, 8, 10, 12.5, 20]); return isi('p8l', 1, `Fokus sebuah lup ${angka(f)} cm. Berapa perbesarannya (mata tidak berakomodasi)?`, b(25 / f), 'kali', ['cm', 'mm'], `M = 25 / f\nM = 25 / ${angka(f)} = ${angka(b(25 / f))} kali`); }),
    baru('p8m', 1, r => { const M = pilih(r, [2, 2.5, 4, 8, 10, 12.5, 20, 25]); return isi('p8m', 1, `Sebuah lup memperbesar ${angka(M)} kali. Berapa fokusnya?`, b(25 / M), 'cm', ['kali', 'mm'], `f = 25 / M\nf = 25 / ${angka(M)} = ${angka(b(25 / M))} cm`); }),
    baru('p8n', 2, r => { const f = pilih(r, [2.5, 5, 6.25, 10, 12.5]), M = 25 / f, u = r(4, 24) / 10, n = pilih(r, ['Serangga', 'Biji', 'Butir pasir', 'Goresan']); return isi('p8n', 2, `${n} sepanjang ${angka(u)} mm dilihat dengan lup berfokus ${angka(f)} cm. Berapa panjang yang terlihat?`, b(M * u), 'mm', ['kali', 'cm'], `M = 25 / f\nM = 25 / ${angka(f)} = ${angka(M)} kali\nukuran terlihat = ${angka(M)} × ${angka(u)} mm = ${angka(b(M * u))} mm`); })
  ]
};

// ═══ Pertemuan 9 ═══
const P9 = {
  menit: 15, tujuan: ['Menghitung perbesaran dan ukuran di mikroskop', 'Menghitung perbesaran dan panjang teleskop'],
  langkah: [
    langkah('Terlalu kecil, terlalu jauh',
      bicara(['box', 'Pagi melihat sel, malam melihat Bulan. Alatnya sama-sama tabung!', 'senang'], ['bot', 'Sama-sama dua lensa juga. Tapi tugasnya berlawanan.']),
      teks('Lensa yang dekat dengan **mata** disebut **okuler**. Lensa yang dekat dengan **objek** disebut **objektif**.'),
      cek('Di mikroskop, lensa yang bisa diputar-putar di atas preparat adalah…', ['Objektif', 'Okuler', 'Kondensor'], 'Letaknya dekat objek, jadi objektif.', 'Lensa itu dekat dengan mata atau dengan preparatnya?')),
    langkah('Perbesaran mikroskop',
      rumus('M total = M objektif × M okuler'),
      alat('SusunLensa', 'Ganti kedua lensanya. Lihat sel bawangnya.', { misi: { teks: 'Susun perbesaran 600 kali.', hasil: 'Objektif 40× dan okuler 15×. Makin besar perbesarannya, makin sedikit sel yang terlihat.', M: 600 } }),
      cekAngka('Objektif 40× dipakai bersama okuler 12×. Berapa perbesaran totalnya?', 480, 'kali', '40 × 12 = 480.', 'Dikalikan, bukan dijumlahkan.', 'M total = M objektif × M okuler\nM total = 40 × 12 = 480 kali')),
    langkah('Seberapa besar tampaknya?',
      contoh('Sel paramesium', 'Sel berukuran 0,03 mm dilihat dengan perbesaran 400 kali. Berapa ukuran yang terlihat?', [['ukuran terlihat = M × ukuran asli', 'ukuran terlihat = 400 × 0,03 mm = 12 mm']], '12 mm'),
      cekAngka('Serbuk sari 0,015 mm dilihat dengan perbesaran 400 kali. Berapa ukuran yang terlihat?', 6, 'mm', '400 × 0,015 = 6.', 'Kalikan perbesaran dengan ukuran aslinya.', 'ukuran terlihat = M × ukuran asli\nukuran terlihat = 400 × 0,015 mm = 6 mm'),
      cek('Okulernya 15×. Guru meminta perbesaran 150 kali. Objektif yang dipakai…', ['10×', '15×', '40×'], '150 / 15 = 10.', 'Bagi perbesaran totalnya dengan okuler.')),
    langkah('Teleskop',
      teks('Teleskop sederhana juga memakai dua lensa cembung. Bedanya, fokus objektifnya **panjang**.'),
      rumus('M = f objektif / f okuler', ['M', 'perbesaran', 'kali'], ['f objektif', 'fokus lensa depan', 'cm'], ['f okuler', 'fokus lensa di dekat mata', 'cm']),
      rumus('d = f objektif + f okuler'),
      contoh('Teleskop sekolah', 'Fokus objektifnya 110 cm dan fokus okulernya 5 cm. Berapa perbesaran dan panjangnya?', [
        ['M = f objektif / f okuler', 'M = 110 / 5 = 22 kali'],
        ['d = f objektif + f okuler', 'd = 110 cm + 5 cm = 115 cm', 'Untuk mata yang tidak berakomodasi.']
      ], '22 kali, panjang 115 cm')),
    langkah('Rakit teleskopmu',
      alat('RakitTeleskop', 'Pilih fokus kedua lensanya.', { misi: { teks: 'Buat perbesaran 35 kali atau lebih, panjangnya paling banyak 75 cm.', hasil: 'Objektif 70 cm dan okuler 2 cm. Perbesarannya 35 kali, panjangnya 72 cm.', M: 35, d: 75 } }),
      cek('Supaya perbesarannya naik tanpa memanjangkan teleskop, ganti okulernya dengan fokus yang…', ['Lebih pendek', 'Lebih panjang', 'Sama'], 'Pembaginya mengecil, jadi hasil baginya membesar.', 'f okuler ada di bawah garis pecahan.')),
    langkah('Mencari fokusnya',
      contoh('Lensa yang hilang', 'Teleskop memperbesar 45 kali dan fokus okulernya 2 cm. Berapa fokus objektifnya?', [['f objektif = M × f okuler', 'f objektif = 45 × 2 cm = 90 cm', 'Kedua ruas dikali f okuler.']], '90 cm'),
      cekAngka('Teleskop memperbesar 16 kali. Fokus okulernya 5 cm. Berapa fokus objektifnya?', 80, 'cm', '16 × 5 = 80.', 'Kalikan perbesaran dengan fokus okuler.', 'f objektif = M × f okuler\nf objektif = 16 × 5 cm = 80 cm')),
    langkah('Bedanya apa?',
      banding(['Mikroskop', 'petrol', 'Untuk benda yang **kecil dan dekat**', 'Fokus objektifnya sangat pendek', 'Perbesarannya **dikalikan**'], ['Teleskop', 'amber', 'Untuk benda yang **besar tetapi jauh**', 'Fokus objektifnya panjang', 'Perbesarannya **dibagi**, dari dua fokus'])),
    langkah('Ringkasan',
      catat('**M total = M objektif × M okuler** untuk mikroskop.', '**ukuran terlihat = M × ukuran asli**', '**M = f objektif / f okuler** untuk teleskop.', '**d = f objektif + f okuler**'))
  ],
  latihan: [
    isi('p9a', 1, 'Mikroskop memakai objektif 4× dan okuler 15×. Berapa perbesaran totalnya?', 60, 'kali', ['mm', 'cm'], 'M total = M objektif × M okuler\nM total = 4 × 15 = 60 kali'),
    isi('p9b', 2, 'Sel berukuran 0,08 mm dilihat dengan objektif 10× dan okuler 10×. Berapa ukuran yang terlihat?', 8, 'mm', ['kali', 'cm'], 'M total = 10 × 10 = 100 kali\nukuran terlihat = 100 × 0,08 mm = 8 mm'),
    isi('p9c', 1, 'Fokus objektif teleskop 80 cm dan fokus okulernya 2,5 cm. Berapa perbesarannya?', 32, 'kali', ['cm', 'mm'], 'M = f objektif / f okuler\nM = 80 / 2,5 = 32 kali'),
    isi('p9d', 1, 'Fokus objektif teleskop 65 cm dan fokus okulernya 5 cm. Berapa panjang teleskopnya?', 70, 'cm', ['kali', 'mm'], 'd = f objektif + f okuler\nd = 65 cm + 5 cm = 70 cm'),
    pg('p9e', 2, 'Okuler mikroskop 12×. Perbesaran totalnya 1.200 kali. Objektif yang dipakai…', ['100×', '40×', '10×', '1.188×'], 'M objektif = M total / M okuler\nM objektif = 1.200 / 12 = 100'),
    bs('p9f', 2, 'Teleskop yang lebih panjang pasti perbesarannya lebih besar.', false, 'Contohnya objektif 100 cm dan okuler 10 cm hanya 10 kali, sedangkan 60 cm dan 2 cm menghasilkan 30 kali. Yang menentukan hasil baginya.'),
    pasang('p9g', 1, 'Pasangkan alat dengan yang dilihatnya.', [['Mikroskop', 'sel bawang'], ['Teleskop', 'kawah Bulan'], ['Lup', 'sidik jari']], 'Mikroskop untuk yang sangat kecil, teleskop untuk yang jauh, lup untuk yang agak kecil.'),
    isi('p9h', 3, 'Teleskop memperbesar 24 kali dengan fokus okuler 3 cm. Berapa panjang teleskopnya?', 75, 'cm', ['kali', 'mm'], 'f objektif = M × f okuler\nf objektif = 24 × 3 cm = 72 cm\nd = f objektif + f okuler\nd = 72 cm + 3 cm = 75 cm'),
    isi('p9i', 3, 'Sebuah sel terlihat 18 mm pada perbesaran 600 kali. Berapa ukuran aslinya?', .03, 'mm', ['kali', 'cm'], 'ukuran asli = ukuran terlihat / M\nukuran asli = 18 / 600 = 0,03 mm'),
    urut('p9j', 2, 'Urutkan teleskop dari perbesaran yang paling kecil.', ['Objektif 50 cm, okuler 5 cm', 'Objektif 60 cm, okuler 4 cm', 'Objektif 40 cm, okuler 2 cm', 'Objektif 90 cm, okuler 2 cm'], 'M = f objektif / f okuler\nBerturut-turut 10, 15, 20, dan 45 kali.'),
    semua('p9k', 1, 'Pilih semua yang benar tentang mikroskop cahaya.', ['Memakai lensa objektif dan okuler', 'Perbesaran totalnya hasil kali kedua lensa', 'Makin besar perbesarannya, makin sempit bidang pandangnya'], ['Dipakai melihat planet'], 'Planet dilihat dengan teleskop.'),
    baru('p9l', 1, r => { const { a, c } = bukan(r, r => ({ a: pilih(r, [4, 10, 40, 45, 60]), c: pilih(r, [5, 8, 10, 12, 15, 20]) }), ({ a, c }) => (a === 40 && c === 10) || (a === 40 && c === 15)); return isi('p9l', 1, `Mikroskop memakai objektif ${a}× dan okuler ${c}×. Berapa perbesaran totalnya?`, a * c, 'kali', ['mm', 'cm'], `M total = M objektif × M okuler\nM total = ${a} × ${c} = ${angka(a * c)} kali`); }),
    baru('p9m', 1, r => { const { o, M } = bukan(r, r => ({ o: pilih(r, [2, 2.5, 3, 4, 5]), M: r(5, 22) * 2 }), ({ o, M }) => (o === 5 && M === 30) || (o === 4 && M === 30) || (o === 3 && M === 30)); return isi('p9m', 1, `Fokus objektif teleskop ${angka(b(o * M))} cm dan fokus okulernya ${angka(o)} cm. Berapa perbesarannya?`, M, 'kali', ['cm', 'mm'], `M = f objektif / f okuler\nM = ${angka(b(o * M))} / ${angka(o)} = ${M} kali`); }),
    baru('p9n', 2, r => { const M = pilih(r, [40, 60, 100, 150, 400, 600]), u = r(2, 24) / 200; return isi('p9n', 2, `Sel berukuran ${angka(u)} mm dilihat dengan perbesaran ${M} kali. Berapa ukuran yang terlihat?`, b(M * u), 'mm', ['kali', 'cm'], `ukuran terlihat = M × ukuran asli\nukuran terlihat = ${M} × ${angka(u)} mm = ${angka(b(M * u))} mm`); })
  ]
};

// ═══ Pertemuan 10 ═══
const P10 = {
  menit: 12, tujuan: ['Memilih rumus yang tepat', 'Mengerjakan soal campuran Bab 5'],
  langkah: [
    langkah('Lab yang berantakan',
      bicara(['box', 'Bandul, slinki, cermin, lensa, teleskop. Rumusnya banyak sekali!', 'sedih'], ['bot', 'Jangan dihafal sekaligus. Cari kata kuncinya di soal, rumusnya ikut sendiri.']),
      alat('Pilah', 'Baca potongan soalnya. Masuk kelompok rumus yang mana?', { sebut: 'Soal', kotak: ['Gelombang', 'Cermin dan lensa', 'Kacamata'], isi: [
        ['Jarak dua puncak ombak 6 m, frekuensinya diketahui', 0, 'Jarak dua puncak adalah λ. Pakai v = λ × f.'],
        ['Lilin 30 cm di depan cermin cekung', 1, 'Ada s dan f. Pakai 1 / f = 1 / s + 1 / s′.'],
        ['Titik jauh mata 200 cm', 2, 'Rabun jauh. Pakai P = −100 / PR.'],
        ['Tali 10 m memuat 5 gelombang', 0, 'Cari λ dulu, lalu cepat rambatnya.'],
        ['Bayangan slide jatuh di layar', 1, 'Proyektor memakai lensa cembung.'],
        ['Titik dekat mata Nenek 90 cm', 2, 'Rabun dekat. Pakai P = 4 − 100 / PP.']
      ], misi: { teks: 'Kelompokkan keenam soal.', hasil: 'Kata kunci di soal menunjukkan rumusnya.' } })),
    langkah('Peta rumus: getaran dan cahaya',
      tabel([['Yang dicari', 'Rumus'], ['Periode', 'T = t / n'], ['Frekuensi', 'f = n / t'], ['Cepat rambat', 'v = λ × f'], ['Jarak dari gema', 'd = v × t / 2'], ['Indeks bias', 'n = c / v'], ['Bayangan dua cermin', 'n = 360° / θ − 1']])),
    langkah('Peta rumus: alat optik',
      tabel([['Yang dicari', 'Rumus'], ['Letak bayangan', '1 / f = 1 / s + 1 / s′'], ['Perbesaran cermin, lensa', 'M = s′ / s'], ['Kekuatan lensa', 'P = 100 / f'], ['Kacamata rabun jauh', 'P = −100 / PR'], ['Kacamata rabun dekat', 'P = 4 − 100 / PP'], ['Lup', 'M = 25 / f'], ['Mikroskop', 'M = M objektif × M okuler'], ['Teleskop', 'M = f objektif / f okuler']])),
    langkah('Dua rumus dalam satu soal',
      contoh('Ombak dan pelampung', 'Periode gelombang 0,4 s dan panjang gelombangnya 3,2 m. Berapa cepat rambatnya?', [
        ['f = 1 / T', 'f = 1 / 0,4 s = 2,5 Hz', 'Yang diketahui periodenya, jadi cari frekuensinya dulu.'],
        ['v = λ × f', 'v = 3,2 m × 2,5 Hz = 8 m/s']
      ], '8 m/s'),
      cekAngka('Periode gelombang 0,5 s dan panjang gelombangnya 7 m. Berapa cepat rambatnya?', 14, 'm/s', 'f = 2 Hz, lalu 7 × 2 = 14.', 'Ubah periode menjadi frekuensi dulu.', 'f = 1 / T\nf = 1 / 0,5 s = 2 Hz\nv = λ × f\nv = 7 m × 2 Hz = 14 m/s')),
    langkah('Lensa dari resepnya',
      contoh('Lensa +5', 'Benda berada 60 cm di depan lensa berkekuatan +5 dioptri. Di mana bayangannya?', [
        ['f = 100 / P', 'f = 100 / 5 = 20 cm'],
        ['1 / s′ = 1 / f − 1 / s', '1 / s′ = 1 / 20 − 1 / 60 = 3 / 60 − 1 / 60 = 2 / 60'],
        ['s′ = 60 / 2', 's′ = 60 / 2 = 30 cm']
      ], '30 cm di seberang lensa'),
      cekAngka('Benda berada 30 cm di depan lensa berkekuatan +10 dioptri. Berapa jarak bayangannya?', 15, 'cm', 'Fokusnya 10 cm, bayangannya 15 cm.', 'Cari fokusnya dulu: 100 / 10.', 'f = 100 / P\nf = 100 / 10 = 10 cm\n' + bayang(30, 10).teks)),
    langkah('Ringkasan',
      catat('Tulis dulu yang **diketahui** beserta satuannya.', 'Cari kata kuncinya, baru pilih rumusnya.', 'Kalau satu rumus belum cukup, cari besaran yang masih kurang.', 'Periksa: masuk akalkah hasil dan satuannya?'))
  ],
  latihan: [
    isi('p10a', 2, 'Periode gelombang 0,25 s dan panjang gelombangnya 1,5 m. Berapa cepat rambatnya?', 6, 'm/s', ['m', 'Hz'], 'f = 1 / T\nf = 1 / 0,25 s = 4 Hz\nv = λ × f\nv = 1,5 m × 4 Hz = 6 m/s'),
    isi('p10b', 1, 'Sonar menerima pantulan 2,4 s sesudah dikirim (v = 1.500 m/s). Berapa kedalaman lautnya?', 1800, 'm', ['s', 'm/s'], 'd = v × t / 2\nd = (1.500 × 2,4) / 2 = 1.800 m'),
    isi('p10c', 2, 'Benda berada 22 cm di depan lensa cembung yang fokusnya 11 cm. Berapa jarak bayangannya?', 22, 'cm', ['kali', 'dioptri'], bayang(22, 11).teks + '\nBendanya di dua kali fokus, jadi bayangannya sama besar.'),
    pg('p10d', 1, 'Soal menyebut "titik jauh mata 150 cm". Rumus yang dipakai…', ['P = −100 / PR', 'P = 4 − 100 / PP', 'M = 25 / f', 'M = s′ / s'], 'Titik jauh yang terbatas berarti rabun jauh.'),
    isi('p10e', 2, 'Mikroskop memakai objektif 40× dan okuler 5×. Sel berukuran 0,06 mm tampak berapa besar?', 12, 'mm', ['kali', 'cm'], 'M total = 40 × 5 = 200 kali\nukuran terlihat = 200 × 0,06 mm = 12 mm'),
    isi('p10f', 1, 'Dua cermin datar membentuk sudut 18°. Berapa bayangan yang terlihat?', 19, 'buah', ['°', 'cm'], 'n = 360° / θ − 1\nn = 360 / 18 − 1 = 19 buah'),
    pasang('p10g', 1, 'Pasangkan soal dengan rumusnya.', [['Lup berfokus 4 cm', 'M = 25 / f'], ['Teleskop dengan dua fokus', 'M = f objektif / f okuler'], ['Lensa kacamata +2 dioptri', 'P = 100 / f']], 'Lup memakai angka 25. Teleskop membagi dua fokus. Dioptri memakai angka 100.'),
    pg('p10h', 3, 'Benda berada 40 cm di depan lensa berkekuatan +5 dioptri. Bayangannya…', ['Nyata, terbalik, sama besar', 'Nyata, terbalik, diperbesar', 'Maya, tegak, diperbesar', 'Tidak terbentuk'], 'f = 100 / P\nf = 100 / 5 = 20 cm\nJarak bendanya tepat dua kali fokus, jadi bayangannya nyata, terbalik, dan sama besar.'),
    bs('p10i', 2, 'Kalau frekuensi bunyi dinaikkan, cepat rambatnya di udara ikut naik.', false, 'Cepat rambat ditentukan zat perantaranya. Kalau f naik, λ yang mengecil.'),
    urut('p10j', 2, 'Urutkan langkah mengerjakan soal hitungan.', ['Tulis yang diketahui dan yang ditanyakan', 'Pilih rumusnya', 'Masukkan angka beserta satuannya', 'Periksa masuk akal atau tidak'], 'Rumus dipilih sesudah tahu apa yang diketahui dan ditanyakan.'),
    isi('p10k', 3, 'Lensa menghasilkan bayangan nyata 60 cm dari lensa saat bendanya 30 cm. Berapa kekuatan lensanya?', 5, 'dioptri', ['cm', 'kali'], '1 / f = 1 / s + 1 / s′\n1 / f = 1 / 30 + 1 / 60 = 2 / 60 + 1 / 60 = 3 / 60\nf = 60 / 3 = 20 cm\nP = 100 / f\nP = 100 / 20 = 5 dioptri'),
    baru('p10l', 2, r => { const { T, l } = bukan(r, r => ({ T: pilih(r, [.2, .25, .4, .5, .8, 1.25]), l: r(2, 16) / 2 }), ({ T, l }) => [.2, .5].includes(T) && l === 3), f = b(1 / T); return isi('p10l', 2, `Periode gelombang ${angka(T)} s dan panjang gelombangnya ${angka(l)} m. Berapa cepat rambatnya?`, b(l * f), 'm/s', ['m', 'Hz'], `f = 1 / T\nf = 1 / ${angka(T)} s = ${angka(f)} Hz\nv = λ × f\nv = ${angka(l)} m × ${angka(f)} Hz = ${angka(b(l * f))} m/s`); }),
    baru('p10m', 3, r => { const [P, s] = pilih(r, [[5, 25], [5, 30], [5, 60], [5, 100], [10, 14], [10, 50], [10, 60], [4, 50], [4, 75], [4, 30], [2, 75], [2, 150], [2.5, 60], [2.5, 120], [12.5, 24], [12.5, 40]]), f = 100 / P; return isi('p10m', 3, `Benda berada ${s} cm di depan lensa berkekuatan +${angka(P)} dioptri. Berapa jarak bayangannya?`, bayang(s, f).h, 'cm', ['kali', 'dioptri'], `f = 100 / P\nf = 100 / ${angka(P)} = ${angka(f)} cm\n${bayang(s, f).teks}`); })
  ]
};

// ═══ Cek awal dan cek akhir: setara nomor demi nomor ═══
const soalCek = (p, ...a) => ({ ...pg(...a), p });
const cekAwal = [
  soalCek(1, 'a1', 1, 'Bandul berayun 32 kali dalam 16 s. Frekuensinya adalah…', ['2 Hz', '0,5 Hz', '48 Hz', '512 Hz'], 'f = n / t\nf = 32 / 16 s = 2 Hz'),
  soalCek(2, 'a2', 1, 'Gelombang memiliki λ = 1,5 m dan f = 8 Hz. Cepat rambatnya adalah…', ['12 m/s', '9,5 m/s', '5,3 m/s', '6,5 m/s'], 'v = λ × f\nv = 1,5 m × 8 Hz = 12 m/s'),
  soalCek(2, 'a3', 1, 'Pada gelombang transversal, arah getarnya…', ['Tegak lurus arah rambat', 'Searah arah rambat', 'Berlawanan arah rambat', 'Melingkar'], 'Contohnya gelombang tali: talinya naik turun, gelombangnya mendatar.'),
  soalCek(3, 'a4', 2, 'Gema terdengar 1,8 s sesudah berteriak (v = 340 m/s). Jarak tebingnya adalah…', ['306 m', '612 m', '189 m', '153 m'], 'd = v × t / 2\nd = (340 × 1,8) / 2 = 306 m'),
  soalCek(4, 'a5', 1, 'Laju cahaya di suatu bahan 100.000 km/s (c = 300.000 km/s). Indeks biasnya adalah…', ['3', '0,33', '200.000', '1,5'], 'n = c / v\nn = 300.000 / 100.000 = 3'),
  soalCek(5, 'a6', 2, 'Benda berada 24 cm di depan cermin cekung yang fokusnya 8 cm. Jarak bayangannya adalah…', ['12 cm', '6 cm', '32 cm', '16 cm'], bayang(24, 8).teks),
  soalCek(6, 'a7', 1, 'Bayangan yang dihasilkan cermin cembung selalu…', ['Maya, tegak, diperkecil', 'Nyata, terbalik, diperkecil', 'Maya, tegak, diperbesar', 'Nyata, tegak, sama besar'], 'Cermin cembung menyebarkan cahaya, jadi bayangannya selalu di belakang cermin dan lebih kecil.'),
  soalCek(6, 'a8', 2, 'Benda berada 20 cm di depan lensa cembung yang fokusnya 16 cm. Jarak bayangannya adalah…', ['80 cm', '8,9 cm', '4 cm', '36 cm'], bayang(20, 16).teks),
  soalCek(7, 'a9', 2, 'Titik jauh mata seorang siswa 160 cm. Kacamatanya…', ['−0,625 dioptri', '+0,625 dioptri', '−1,6 dioptri', '+3,375 dioptri'], 'P = −100 / PR\nP = −100 / 160 = −0,625 dioptri'),
  soalCek(8, 'a10', 1, 'Fokus sebuah lup 10 cm. Perbesarannya untuk mata santai adalah…', ['2,5 kali', '250 kali', '0,4 kali', '35 kali'], 'M = 25 / f\nM = 25 / 10 = 2,5 kali'),
  soalCek(9, 'a11', 1, 'Fokus objektif teleskop 75 cm dan fokus okulernya 3 cm. Perbesarannya adalah…', ['25 kali', '225 kali', '78 kali', '72 kali'], 'M = f objektif / f okuler\nM = 75 / 3 = 25 kali'),
  soalCek(10, 'a12', 2, 'Kekuatan sebuah lensa +2 dioptri. Fokusnya adalah…', ['50 cm', '2 cm', '200 cm', '0,02 cm'], 'f = 100 / P\nf = 100 / 2 = 50 cm')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Bandul berayun 42 kali dalam 14 s. Frekuensinya adalah…', ['3 Hz', '0,33 Hz', '56 Hz', '588 Hz'], 'f = n / t\nf = 42 / 14 s = 3 Hz'),
  soalCek(2, 'b2', 1, 'Gelombang memiliki λ = 2,5 m dan f = 4 Hz. Cepat rambatnya adalah…', ['10 m/s', '6,5 m/s', '1,6 m/s', '1,5 m/s'], 'v = λ × f\nv = 2,5 m × 4 Hz = 10 m/s'),
  soalCek(2, 'b3', 1, 'Pada gelombang longitudinal, arah getarnya…', ['Searah arah rambat', 'Tegak lurus arah rambat', 'Selalu ke atas', 'Melingkar'], 'Contohnya bunyi dan slinki yang didorong.'),
  soalCek(3, 'b4', 2, 'Gema terdengar 2,2 s sesudah peluit ditiup (v = 340 m/s). Jarak bukitnya adalah…', ['374 m', '748 m', '155 m', '187 m'], 'd = v × t / 2\nd = (340 × 2,2) / 2 = 374 m'),
  soalCek(4, 'b5', 1, 'Laju cahaya di suatu bahan 125.000 km/s (c = 300.000 km/s). Indeks biasnya adalah…', ['2,4', '0,42', '175.000', '1,25'], 'n = c / v\nn = 300.000 / 125.000 = 2,4'),
  soalCek(5, 'b6', 2, 'Benda berada 42 cm di depan cermin cekung yang fokusnya 14 cm. Jarak bayangannya adalah…', ['21 cm', '10,5 cm', '56 cm', '28 cm'], bayang(42, 14).teks),
  soalCek(6, 'b7', 1, 'Mobil di belakang tampak kecil di spion karena bayangan cermin cembung…', ['Maya, tegak, diperkecil', 'Nyata, terbalik, diperkecil', 'Nyata, tegak, diperkecil', 'Maya, terbalik, diperkecil'], 'Bayangannya di belakang cermin, tegak, dan lebih kecil daripada bendanya.'),
  soalCek(6, 'b8', 2, 'Benda berada 30 cm di depan lensa cembung yang fokusnya 25 cm. Jarak bayangannya adalah…', ['150 cm', '13,6 cm', '5 cm', '55 cm'], bayang(30, 25).teks),
  soalCek(7, 'b9', 2, 'Titik jauh mata seorang siswa 40 cm. Kacamatanya…', ['−2,5 dioptri', '+2,5 dioptri', '−0,4 dioptri', '+1,5 dioptri'], 'P = −100 / PR\nP = −100 / 40 = −2,5 dioptri'),
  soalCek(8, 'b10', 1, 'Fokus sebuah lup 4 cm. Perbesarannya untuk mata santai adalah…', ['6,25 kali', '100 kali', '0,16 kali', '29 kali'], 'M = 25 / f\nM = 25 / 4 = 6,25 kali'),
  soalCek(9, 'b11', 1, 'Fokus objektif teleskop 88 cm dan fokus okulernya 4 cm. Perbesarannya adalah…', ['22 kali', '352 kali', '92 kali', '84 kali'], 'M = f objektif / f okuler\nM = 88 / 4 = 22 kali'),
  soalCek(10, 'b12', 2, 'Kekuatan sebuah lensa +8 dioptri. Fokusnya adalah…', ['12,5 cm', '8 cm', '800 cm', '0,08 cm'], 'f = 100 / P\nf = 100 / 8 = 12,5 cm')
];

// ═══ Kartu ingat (ditambahkan di belakang 9 kartu topik gelombang) ═══
const kartu = [
  ['Satu getaran', 'Gerak bolak-balik penuh, kembali ke tempat semula. Misalnya A, B, C, B, A.'],
  ['Yang mengatur periode bandul', 'Panjang talinya. Beratnya beban tidak berpengaruh.'],
  ['Panjang gelombang', 'Satu bukit dan satu lembah, atau satu rapatan dan satu renggangan.'],
  ['f naik, v tetap', 'Panjang gelombangnya mengecil, karena v = λ × f.'],
  ['Infrasonik dan ultrasonik', 'Di bawah 20 Hz dan di atas 20.000 Hz. Keduanya tidak terdengar manusia.'],
  ['Guntur dan kilat', 'Jaraknya v × t, tidak dibagi 2, karena bunyinya datang sekali saja.'],
  ['Garis normal', 'Garis tegak lurus permukaan. Sudut datang dan sudut pantul diukur dari sini.'],
  ['Indeks bias', 'n = c / v. Contoh: 300.000 / 240.000 = 1,25.'],
  ['Dua cermin datar', 'n = 360° / θ − 1. Sudut 36° menghasilkan 9 bayangan.'],
  ['Rumus cermin dan lensa', '1 / f = 1 / s + 1 / s′. Jangan lupa membalik pecahannya.'],
  ['s′ bernilai minus', 'Bayangannya maya dan tegak.'],
  ['Benda di dua kali fokus', 'Bayangannya nyata, terbalik, dan sama besar.'],
  ['Cermin cembung', 'Selalu maya, tegak, diperkecil. Fokusnya bernilai minus.'],
  ['Kekuatan lensa', 'P = 100 / f, f dalam cm. Fokus 80 cm berarti 1,25 dioptri.'],
  ['Kacamata rabun jauh', 'P = −100 / PR. Lensanya cekung.'],
  ['Kacamata rabun dekat', 'P = 4 − 100 / PP. Lensanya cembung.'],
  ['Akomodasi', 'Lensa mata mencembung untuk melihat dekat dan memipih untuk melihat jauh.'],
  ['Perbesaran lup', 'M = 25 / f. Fokus 2 cm berarti 12,5 kali.'],
  ['Perbesaran mikroskop', 'M objektif dikali M okuler. Contoh: 40 × 12 = 480 kali.'],
  ['Teleskop', 'M = f objektif / f okuler, panjangnya f objektif + f okuler.']
];

// ═══ Tanya Bot: pertanyaan yang paling sering. Pilihan pertama selalu yang benar, urutannya diacak saat ditampilkan ═══
const tanya = [
  { tanya: 'Periode dan frekuensi sering tertukar. Bedanya?', alur: [
    { bot: 'Kamu bertepuk 10 kali dalam 5 s. Tiap satu tepukan perlu berapa lama?', opsi: ['0,5 s', '2 s'], ya: 'Itu periodenya.', tidak: 'Bagi 5 s dengan 10 tepukan.' },
    { bot: 'Dalam 1 s, berapa kali kamu bertepuk?', opsi: ['2 kali', '10 kali'], ya: 'Itu frekuensinya, 2 Hz.', tidak: '10 tepukan dibagi 5 s.' }
  ], tutup: 'Periode menjawab "berapa lama tiap getaran", satuannya s. Frekuensi menjawab "berapa kali tiap sekon", satuannya Hz.' },
  { tanya: 'Kalau gelombang berjalan, kenapa airnya tidak ikut?', alur: [
    { bot: 'Penonton di stadion membuat ombak: berdiri lalu duduk bergantian. Orangnya pindah kursi?', opsi: ['Tidak', 'Ya'], ya: 'Mereka hanya naik turun.', tidak: 'Tiap orang tetap di kursinya.' },
    { bot: 'Tapi ombaknya mengelilingi stadion. Yang berjalan apanya?', opsi: ['Gerakannya', 'Orangnya'], ya: 'Tepat.', tidak: 'Orangnya masih di kursi masing-masing.' }
  ], tutup: 'Air di gelombang juga begitu: naik turun hampir di tempat. Yang merambat getaran dan energinya.' },
  { tanya: 'Kenapa sonar dibagi 2, tapi guntur tidak?', alur: [
    { bot: 'Bunyi sonar berangkat dari kapal, ke dasar laut, lalu…', opsi: ['Kembali ke kapal', 'Berhenti di dasar'], ya: 'Jadi jaraknya dua kali kedalaman.', tidak: 'Kapal bisa mendengar pantulannya, berarti bunyinya kembali.' },
    { bot: 'Bunyi guntur berangkat dari awan, lalu sampai di telingamu. Ia bolak-balik?', opsi: ['Tidak, sekali jalan', 'Ya'], ya: 'Karena itu tidak dibagi 2.', tidak: 'Kamu tidak mengirim apa-apa ke awan.' }
  ], tutup: 'Tanyakan selalu: bunyinya pergi dan pulang, atau hanya datang? Kalau pergi dan pulang, dibagi 2.' },
  { tanya: 'Kenapa sedotan di gelas tampak patah?', alur: [
    { bot: 'Cahaya dari bagian sedotan di dalam air harus keluar dulu ke udara. Di permukaan, cahayanya…', opsi: ['Berbelok', 'Berhenti'], ya: 'Karena lajunya berubah.', tidak: 'Kalau berhenti, kamu tidak akan melihatnya.' },
    { bot: 'Otakmu mengira cahaya selalu datang…', opsi: ['Lurus', 'Berbelok'], ya: 'Jadi letaknya salah ditebak.', tidak: 'Mata tidak tahu cahayanya sudah berbelok.' }
  ], tutup: 'Bagian yang di dalam air tampak bergeser dari tempat aslinya. Bagian atasnya tidak, jadi terlihat patah di permukaan.' },
  { tanya: '1 / s′ sudah ketemu. Kenapa jawabanku tetap salah?', alur: [
    { bot: 'Misalnya kamu mendapat 1 / s′ = 2 / 36. Yang ditanyakan s′ atau 1 / s′?', opsi: ['s′', '1 / s′'], ya: 'Jadi masih ada satu langkah.', tidak: 'Baca lagi soalnya. Jarak bayangan itu s′.' },
    { bot: 'Supaya s′ sendirian, pecahannya…', opsi: ['Dibalik jadi 36 / 2', 'Dibiarkan 2 / 36'], ya: 's′ = 18 cm.', tidak: 'Kalau 1 / s′ = 1 / 5, s′-nya 5, kan?' }
  ], tutup: 'Balik pecahannya di langkah terakhir. 2 / 36 menjadi 36 / 2 = 18 cm.' },
  { tanya: 'Bagaimana tahu bayangannya nyata atau maya?', alur: [
    { bot: 'Bayangan nyata bisa ditangkap layar. Proyektor di kelas menghasilkan bayangan…', opsi: ['Nyata', 'Maya'], ya: 'Gambarnya jatuh di layar.', tidak: 'Gambarnya terlihat di layar, kan?' },
    { bot: 'Di hitungan, bayangan maya ditandai s′ yang bernilai…', opsi: ['Minus', 'Positif'], ya: 'Benar.', tidak: 'Tanda itu berarti bayangannya di sisi yang tidak dilewati cahaya.' }
  ], tutup: 's′ positif: nyata dan terbalik. s′ minus: maya dan tegak. Bayanganmu di cermin datar juga maya.' },
  { tanya: 'Cermin cekung dan lensa cembung kok mirip?', alur: [
    { bot: 'Arahkan keduanya ke Matahari. Dua-duanya membuat cahaya…', opsi: ['Berkumpul di satu titik', 'Menyebar'], ya: 'Karena itu fokusnya positif.', tidak: 'Ingat lup yang membakar kertas.' },
    { bot: 'Bedanya, cahaya di cermin dipantulkan. Di lensa, cahayanya…', opsi: ['Menembus lensa', 'Dipantulkan juga'], ya: 'Jadi bayangan nyatanya di seberang.', tidak: 'Lensa bening. Cahaya bisa lewat.' }
  ], tutup: 'Yang mengumpulkan: cermin cekung dan lensa cembung. Yang menyebarkan: cermin cembung dan lensa cekung. Rumusnya sama.' },
  { tanya: 'Minus dan plus kacamata, mana untuk rabun apa?', alur: [
    { bot: 'Rabun jauh berarti bayangannya jatuh di depan retina. Cahayanya terlalu cepat berkumpul. Ia perlu lensa yang…', opsi: ['Menyebarkan dulu', 'Mengumpulkan lagi'], ya: 'Itu lensa cekung, minus.', tidak: 'Kalau dikumpulkan lagi, bayangannya makin ke depan.' },
    { bot: 'Rabun dekat kebalikannya. Berarti lensanya…', opsi: ['Cembung, plus', 'Cekung, minus'], ya: 'Tepat.', tidak: 'Bayangannya di belakang retina, jadi perlu dibantu berkumpul.' }
  ], tutup: 'Rabun jauh: cekung, minus. Rabun dekat: cembung, plus.' },
  { tanya: 'Dari mana angka 4 di rumus kacamata baca?', alur: [
    { bot: 'Mata normal bisa membaca paling dekat di jarak…', opsi: ['25 cm', '100 cm'], ya: 'Itu titik dekat normal.', tidak: 'Coba dekatkan bukumu pelan-pelan. Kabur di kira-kira berapa?' },
    { bot: '100 dibagi 25 sama dengan…', opsi: ['4', '0,25'], ya: 'Nah, itu dia.', tidak: 'Berapa kali 25 supaya jadi 100?' }
  ], tutup: 'P = 100 / 25 − 100 / PP. Bagian depannya selalu 4, jadi ditulis singkat P = 4 − 100 / PP.' },
  { tanya: 'Mikroskop dikali, teleskop dibagi. Kenapa?', alur: [
    { bot: 'Angka di lensa mikroskop, misalnya 40×, artinya…', opsi: ['Perbesarannya', 'Fokusnya'], ya: 'Diperbesar 40 kali, lalu diperbesar lagi oleh okuler.', tidak: 'Tanda × dibaca "kali".' },
    { bot: 'Angka di lensa teleskop, misalnya 90 cm, artinya…', opsi: ['Fokusnya', 'Perbesarannya'], ya: 'Jadi perbesarannya harus dihitung dari dua fokus.', tidak: 'Satuannya cm, berarti panjang.' }
  ], tutup: 'Lihat satuannya. Kalau sudah dalam "kali", dikalikan. Kalau dalam cm, fokus objektif dibagi fokus okuler.' }
];

export default {
  id: 'ipa8-5', pertemuan: [P1, P2, P3, P4, P5, P6, P7, P8, P9, P10], cekAwal, cekAkhir, kartu, tanya,
  alat: { Bandul, DuaGelombang, TaliGetar, SonarKapal, Pilah, PantulSinar, BiasCahaya, DuaCermin, SinarBentuk, LupMatahari, MataKacamata, MataKamera, LupBesar, SusunLensa, RakitTeleskop }
};
