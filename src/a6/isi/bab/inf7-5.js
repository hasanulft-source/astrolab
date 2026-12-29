// Informatika VII, Bab 5: Perkakas TIK. Isi permanen untuk siswa: materi sebelas pertemuan, latihan, cek awal dan akhir, kartu, dan Tanya Bot.
// Ukuran data memakai 1 KB = 1.024 byte, sama dengan UTS sekolah.
import { TandaBahaya } from '../../alat/digital';
import { Betulkan, KirimPaket, LampuBiner, Margin, PohonFolder, RakitKomputer, SusunSurat } from '../../alat/tik';
import { Pilah } from '../../alat/ukur';
import { alat, angka, awas, banding, baru, bicara, bs, catat, cek, cekAngka, cekLain, contoh, ingat, isi, langkah, pasang, pg, pilih, rumus, semua, tabel, teks, urut } from './susun';

const ANAK = ['Nisa', 'Haikal', 'Zahra', 'Fahri', 'Aulia', 'Rizki', 'Cut Meurah', 'Ilham'];
const soalCek = (p, kunci, t, ...x) => ({ ...pg(kunci, t, ...x), p });
const NT = [128, 64, 32, 16, 8, 4, 2, 1], biner = (n, k = 8) => n.toString(2).padStart(k, '0'), jumlahBiner = n => NT.filter(v => n & v).join(' + ');

// ═══ Pertemuan 1 ═══
const P1 = {
  menit: 13, tujuan: ['Mengelompokkan perangkat keras menurut tugasnya', 'Membedakan perangkat keras dan perangkat lunak'],
  langkah: [
    langkah('Yang mana komputernya?',
      bicara(['box', 'Komputerku tipis sekali, cuma satu layar!', 'senang'], ['bot', 'Itu monitornya, Box. Komputernya ada di kotak sebelahnya.', 'biasa']),
      cek('Kalau monitornya dicabut, komputernya…', ['Tetap bekerja, hanya tidak terlihat', 'Langsung rusak', 'Kehilangan semua data'], 'Monitor hanya menampilkan hasil.', 'Monitor menghitung atau hanya menampilkan?')),
    langkah('Masuk, diolah, keluar',
      tabel([['Tugas', 'Artinya', 'Contoh'], ['Input', 'memasukkan data', 'keyboard, mouse, mikrofon'], ['Proses', 'mengolah data', 'prosesor, dibantu RAM'], ['Output', 'menampilkan hasil', 'monitor, printer, pengeras suara'], ['Penyimpanan', 'menyimpan data', 'SSD, hard disk, flash disk']]),
      cek('Kamu mengetik huruf A dan muncul di layar. Urutannya…', ['Input, proses, output', 'Output, proses, input', 'Proses, input, output'], 'Keyboard, prosesor, lalu monitor.', 'Alat mana yang kamu sentuh lebih dulu?')),
    langkah('Rakit komputernya',
      alat('RakitKomputer', 'Pasang bagiannya satu per satu, lalu nyalakan. Coba juga menyalakan saat belum lengkap.', { misi: { teks: 'Buat komputernya menyala dan siap dipakai mengetik.', hasil: 'Prosesor, RAM, SSD, monitor, dan keyboard harus ada. Pengeras suara boleh menyusul.' } })),
    langkah('RAM bukan tempat menyimpan',
      banding(['RAM', 'amber', 'Sementara, saat dipakai', 'Hilang kalau dimatikan', 'Seperti meja kerja'], ['SSD atau hard disk', 'petrol', 'Tetap ada walaupun dimatikan', 'Tempat menyimpan berkas', 'Seperti lemari']),
      awas('Ketikan yang belum disimpan masih ada di RAM. Kalau listrik mati, ketikannya hilang. Biasakan menekan **Ctrl+S**.')),
    langkah('Perangkat lunak',
      teks('**Perangkat lunak** adalah program yang memberi perintah kepada perangkat keras. Kamu bisa memakainya, tetapi tidak bisa memegangnya.'),
      tabel([['Jenis', 'Tugasnya', 'Contoh'], ['Sistem operasi', 'mengatur seluruh komputer', 'Windows, Linux, Android'], ['Aplikasi', 'mengerjakan tugas tertentu', 'Word, Excel, Chrome']])),
    langkah('Keras atau lunak?',
      alat('Pilah', 'Masukkan ke kelompok yang tepat.', { sebut: 'Benda', kotak: ['Perangkat keras', 'Perangkat lunak'], isi: [
        ['Pemindai (scanner)', 0, 'Bisa dipegang. Tugasnya memasukkan gambar.'], ['Android', 1, 'Sistem operasi HP.'], ['Kartu memori', 0, 'Bisa dipegang. Tugasnya menyimpan data.'],
        ['Peramban', 1, 'Aplikasi untuk membuka situs.'], ['Kamera web', 0, 'Bisa dipegang. Tugasnya memasukkan gambar.'], ['Permainan catur di laptop', 1, 'Program, walaupun gambarnya terlihat nyata.']
      ], misi: { teks: 'Masukkan keenamnya.', hasil: 'Keduanya saling memerlukan. Yang satu tidak berguna tanpa yang lain.' } })),
    langkah('Ringkasan',
      catat('**Input** memasukkan, **proses** mengolah, **output** menampilkan, **penyimpanan** menyimpan.', '**RAM** sementara, **SSD** tetap.', 'Perangkat keras bisa dipegang, perangkat lunak berupa program.', 'Sistem operasi mengatur komputer, aplikasi mengerjakan tugas tertentu.'))
  ],
  latihan: [
    pasang('p1a', 1, 'Pasangkan perangkat dengan tugasnya.', [['Mikrofon', 'input'], ['Printer', 'output'], ['Prosesor', 'proses'], ['Flash disk', 'penyimpanan']], 'Mikrofon memasukkan suara, printer mengeluarkan kertas, prosesor mengolah, flash disk menyimpan.'),
    pg('p1b', 1, 'Yang termasuk perangkat lunak adalah…', ['Linux', 'Kabel HDMI', 'Kipas prosesor', 'Proyektor'], 'Linux adalah sistem operasi. Tiga lainnya bisa dipegang.'),
    bs('p1c', 1, 'Data di RAM tetap ada sesudah komputer dimatikan.', false, 'RAM hanya menyimpan sementara, selama komputernya menyala.'),
    pg('p1d', 1, 'Layar sentuh di HP bertugas sebagai…', ['Input dan output', 'Input saja', 'Output saja', 'Penyimpanan'], 'Menampilkan gambar sekaligus menerima sentuhan.'),
    semua('p1e', 1, 'Pilih semua perangkat input.', ['Keyboard', 'Pemindai', 'Kamera web'], ['Pengeras suara', 'Monitor'], 'Ketiganya memasukkan data ke komputer.'),
    isi('p1f', 1, 'Di lab ada 36 perangkat, 9 di antaranya perangkat output. Berapa persen?', 25, '%', [], 'persen = 9 / 36 × 100% = 25%'),
    pg('p1g', 2, 'Komputer menyala, tetapi layarnya tertulis sistem operasi tidak ditemukan. Yang diperiksa lebih dulu…', ['SSD atau hard disk', 'Pengeras suara', 'Mouse', 'Printer'], 'Sistem operasi disimpan di SSD atau hard disk.'),
    pg('p1h', 2, 'Laptop melambat saat 20 tab peramban terbuka. Yang paling mungkin penuh adalah…', ['RAM', 'Monitor', 'Keyboard', 'Printer'], 'Tiap tab yang terbuka memakai tempat di RAM.'),
    urut('p1i', 2, 'Urutkan perjalanan suaramu saat merekam lalu memutarnya.', ['Mikrofon menangkap suara', 'Prosesor mengolahnya', 'SSD menyimpannya', 'Pengeras suara memutarnya'], 'Input, proses, penyimpanan, lalu output.'),
    isi('p1j', 2, 'Tiap komputer lab memerlukan 1 keyboard, 1 mouse, 1 monitor, dan 1 unit utama. Ada 18 komputer. Berapa perangkat semuanya?', 72, 'perangkat', [], 'banyak perangkat = 18 × 4 = 72 perangkat'),
    pg('p1k', 3, 'Sekolah punya Rp6.000.000 dan hanya boleh menambah satu hal. Komputernya sering kehabisan tempat menyimpan berkas. Yang dibeli…', ['SSD yang lebih besar', 'RAM yang lebih besar', 'Monitor baru', 'Mouse nirkabel'], 'Masalahnya tempat menyimpan, jadi SSD yang ditambah. RAM menolong kalau komputernya lambat saat banyak aplikasi terbuka.'),
    baru('p1l', 1, r => { const D = [['Mouse', 'Input'], ['Monitor', 'Output'], ['SSD', 'Penyimpanan'], ['Prosesor', 'Proses'], ['Printer', 'Output'], ['Mikrofon', 'Input'], ['Kartu memori', 'Penyimpanan'], ['Pengeras suara', 'Output']], x = pilih(r, D); return pg('p1l', 1, `${x[0]} termasuk perangkat…`, [x[1], ...['Input', 'Proses', 'Output', 'Penyimpanan'].filter(y => y !== x[1])], { Input: 'Tugasnya memasukkan data.', Output: 'Tugasnya menampilkan atau mengeluarkan hasil.', Proses: 'Tugasnya mengolah data.', Penyimpanan: 'Tugasnya menyimpan data.' }[x[1]]); }),
    baru('p1m', 2, r => { const n = pilih(r, [20, 25, 40]), p = pilih(r, [20, 40, 60]), a = n * p / 100; return isi('p1m', 2, `Dari ${n} komputer lab, ${a} perlu diperbaiki. Berapa persen?`, p, '%', [], `persen = ${a} / ${n} × 100% = ${p}%`); }),
    baru('p1n', 3, r => { const n = r(12, 20), k = r(2, 5), b = r(3, 6); return isi('p1n', 3, `Lab punya ${n} komputer. Tiap komputer memerlukan ${k} kabel, dan ada ${b} kabel cadangan. Berapa kabel semuanya?`, n * k + b, 'kabel', [], `banyak kabel = ${n} × ${k} + ${b} = ${n * k} + ${b} = ${n * k + b} kabel`); })
  ]
};

// ═══ Pertemuan 2 ═══
const P2 = {
  menit: 13, tujuan: ['Merapikan berkas dalam folder', 'Menghitung ukuran berkas dalam KB, MB, dan GB'],
  langkah: [
    langkah('Tugasku di mana?',
      bicara(['box', 'Tugasku ada di Unduhan, di Desktop, atau di… mana ya?', 'kaget'], ['bot', 'Lemari tanpa laci memang begitu, Box.']),
      cek('Mengapa berkas sebaiknya disimpan dalam folder?', ['Mudah ditemukan lagi', 'Ukurannya jadi kecil', 'Komputernya jadi dingin'], 'Kamu cukup membuka folder yang sesuai.', 'Bayangkan mencari satu kaus di tumpukan 200 baju.')),
    langkah('Folder di dalam folder',
      tabel([['Folder', 'Isinya'], ['Tugas VII', 'folder IPA, Informatika, Matematika'], ['Tugas VII > IPA', 'Catatan_Kalor_v1.docx'], ['Tugas VII > Informatika', 'Nilai_Survei.xlsx']]),
      teks('Bagian sesudah titik disebut **ekstensi**. Dari sana komputer tahu aplikasi pembukanya: **.docx** dokumen, **.xlsx** lembar kerja, **.pptx** presentasi, **.jpg** foto, **.mp4** video.')),
    langkah('Rapikan Unduhan',
      alat('PohonFolder', 'Empat berkas menumpuk di Unduhan. Taruh di folder yang sesuai.', { misi: { teks: 'Kosongkan Unduhan. Tiap berkas hanya boleh ada di satu tempat.', hasil: 'Rapi. Pindah memindahkan, salin membuat berkas kedua.' } })),
    langkah('Pintasan yang sering dipakai',
      tabel([['Tombol', 'Gunanya'], ['Ctrl+C', 'menyalin'], ['Ctrl+X', 'memotong, untuk dipindahkan'], ['Ctrl+V', 'menempel'], ['Ctrl+Z', 'membatalkan'], ['F2', 'mengganti nama']]),
      cek('Berkas dipotong dari folder A dan ditempel di folder B. Sekarang berkasnya ada di…', ['B saja', 'A dan B', 'A saja'], 'Potong lalu tempel berarti pindah.', 'Ingat bedanya salin dan potong.')),
    langkah('Ukuran berkas',
      rumus('1 KB = 1.024 byte'),
      tabel([['Satuan', 'Sama dengan', 'Kira-kira'], ['1 KB', '1.024 byte', 'satu halaman teks'], ['1 MB', '1.024 KB', 'satu foto kecil'], ['1 GB', '1.024 MB', 'video sekitar satu jam']]),
      contoh('Muat berapa foto?', 'Sisa tempat di flash disk 2 GB. Tiap foto berukuran 4 MB. Berapa foto yang muat?', [
        ['1 GB = 1.024 MB', '2 GB = 2 × 1.024 MB = 2.048 MB'], ['banyak foto = sisa tempat / ukuran satu foto', 'banyak foto = 2.048 / 4 = 512 foto', 'Satuannya harus sama dulu, baru dibagi.']
      ], 'Muat 512 foto'),
      cekAngka('Ubah 3 GB menjadi MB.', 3072, 'MB', '3 × 1.024 = 3.072 MB.', 'Satu GB sama dengan 1.024 MB.', '3 GB = 3 × 1.024 MB = 3.072 MB')),
    langkah('Menghapus dan mencadangkan',
      teks('Berkas yang dihapus masuk ke **Recycle Bin** dan masih bisa dikembalikan. Berkas di flash disk biasanya langsung hilang.'),
      ingat('Berkas penting disimpan di **dua tempat**, misalnya di laptop dan di penyimpanan awan.')),
    langkah('Ringkasan',
      catat('Simpan berkas di folder yang sesuai, dengan nama yang jelas.', '**Salin** membuat berkas kedua, **pindah** tidak.', '1 KB = 1.024 byte. 1 MB = 1.024 KB. 1 GB = 1.024 MB.', 'Samakan satuannya sebelum membagi.', 'Berkas penting dicadangkan di dua tempat.'))
  ],
  latihan: [
    pasang('p2a', 1, 'Pasangkan ekstensi dengan jenis berkasnya.', [['.pptx', 'presentasi'], ['.jpg', 'foto'], ['.mp4', 'video'], ['.xlsx', 'lembar kerja']], 'Ekstensi memberi tahu komputer aplikasi mana yang membukanya.'),
    pg('p2b', 1, 'Tombol untuk menempel berkas yang sudah disalin…', ['Ctrl+V', 'Ctrl+C', 'Ctrl+X', 'Ctrl+Z'], 'Ctrl+C menyalin, Ctrl+V menempel.'),
    isi('p2c', 1, 'Ubah 5 MB menjadi KB.', 5120, 'KB', [], '5 MB = 5 × 1.024 KB = 5.120 KB'),
    bs('p2d', 1, 'Sesudah Ctrl+C dan Ctrl+V, berkas aslinya hilang dari tempat semula.', false, 'Itu menyalin, jadi berkas aslinya tetap ada.'),
    pg('p2e', 1, 'Nama berkas mana yang paling mudah ditemukan lagi?', ['Laporan_Kecambah_VII-3.docx', 'tugas baru banget.docx', 'aaa.docx', 'Document1.docx'], 'Dari namanya langsung terlihat isi dan kelasnya.'),
    isi('p2f', 2, 'Sisa tempat 1 GB. Tiap lagu berukuran 8 MB. Berapa lagu yang muat?', 128, 'lagu', [], '1 GB = 1.024 MB\nbanyak lagu = 1.024 / 8 = 128 lagu'),
    isi('p2g', 2, 'Flash disk 16 GB sudah terisi 11,5 GB. Berapa GB sisanya?', 4.5, 'GB', [], 'sisa = 16 GB − 11,5 GB = 4,5 GB'),
    urut('p2h', 2, 'Urutkan dari ukuran yang paling kecil.', ['900 byte', '2 KB', '1 MB', '1 GB'], '2 KB = 2.048 byte, sudah lebih besar daripada 900 byte.'),
    semua('p2i', 1, 'Pilih semua kebiasaan menyimpan yang baik.', ['Memberi nama yang jelas', 'Mencadangkan berkas penting', 'Memakai folder per mata pelajaran'], ['Menyimpan semuanya di Desktop', 'Memakai nama yang sama untuk semua berkas'], 'Tiga kebiasaan itu membuat berkas mudah dicari dan tidak mudah hilang.'),
    pg('p2j', 2, 'Berkas yang tidak sengaja dihapus dari laptop biasanya bisa dicari di…', ['Recycle Bin', 'RAM', 'Keyboard', 'Kotak masuk surel'], 'Recycle Bin menampung berkas yang dihapus sampai dikosongkan.'),
    isi('p2k', 3, 'Video 1,5 GB dipecah menjadi bagian 256 MB. Berapa bagian?', 6, 'bagian', [], '1,5 GB = 1,5 × 1.024 MB = 1.536 MB\nbanyak bagian = 1.536 / 256 = 6 bagian'),
    baru('p2l', 1, r => { const n = r(2, 9), s = pilih(r, [['MB', 'KB'], ['GB', 'MB'], ['KB', 'byte']]); return isi('p2l', 1, `Ubah ${n} ${s[0]} menjadi ${s[1]}.`, n * 1024, s[1], [], `${n} ${s[0]} = ${n} × 1.024 ${s[1]} = ${angka(n * 1024)} ${s[1]}`); }),
    baru('p2m', 2, r => { const g = r(1, 4), m = pilih(r, [2, 4, 8, 16, 32]); return isi('p2m', 2, `Sisa tempat ${g} GB. Tiap video pendek ${m} MB. Berapa video yang muat?`, g * 1024 / m, 'video', [], `${g} GB = ${g} × 1.024 MB = ${angka(g * 1024)} MB\nbanyak video = ${angka(g * 1024)} / ${m} = ${angka(g * 1024 / m)} video`); }),
    baru('p2n', 3, r => { const k = pilih(r, [8, 16, 32]), p = pilih(r, [25, 50, 75]), a = k * p / 100; return isi('p2n', 3, `Kartu memori ${k} GB sudah terisi ${p}%. Berapa GB sisanya?`, k - a, 'GB', [], `terisi = ${p}% × ${k} GB = ${a} GB\nsisa = ${k} GB − ${a} GB = ${k - a} GB`); })
  ]
};

// ═══ Pertemuan 3 ═══
const P3 = {
  menit: 12, tujuan: ['Mengetik dan memformat dokumen dengan rapi', 'Menyimpan dokumen dengan cara yang benar'],
  langkah: [
    langkah('Seperti mesin ketik',
      bicara(['box', 'Aku menekan Enter di ujung setiap baris. Rapi, kan?', 'senang'], ['bot', 'Tambahkan satu kata di baris pertama, lalu lihat lagi.', 'biasa']),
      cek('Kapan Enter ditekan di pengolah kata?', ['Saat memulai paragraf baru', 'Di ujung setiap baris', 'Sesudah setiap kata'], 'Pindah baris dikerjakan aplikasinya sendiri.', 'Siapa yang memindahkan kata ke baris berikutnya kalau barisnya penuh?')),
    langkah('Format huruf',
      tabel([['Format', 'Tombol', 'Dipakai untuk'], ['Tebal', 'Ctrl+B', 'judul dan kata penting'], ['Miring', 'Ctrl+I', 'kata asing, nama ilmiah'], ['Garis bawah', 'Ctrl+U', 'secukupnya'], ['Pilih semua', 'Ctrl+A', 'memformat seluruh isi']]),
      ingat('**Pilih dulu teksnya**, baru tekan tombolnya. Kalau belum dipilih, yang berubah hanya ketikan berikutnya.')),
    langkah('Betulkan dokumennya',
      alat('Betulkan', 'Dokumen Box punya empat masalah. Tekan bagian yang perlu dibetulkan.', { isi: [
        { t: 'laporan kebun sekolah', g: { fontSize: 11 }, b: { t: 'Laporan Kebun Sekolah', g: { fontSize: 19, fontWeight: 800, textAlign: 'center' } }, k: 'Judul dibuat lebih besar, tebal, dan berhuruf besar di awal kata.' },
        { t: 'Kebun sekolah\nditanami tomat,\ncabai, dan\nterung sejak Juli.', b: { t: 'Kebun sekolah ditanami tomat, cabai, dan terung sejak Juli.' }, k: 'Enter di ujung baris dihapus, jadi teksnya mengalir sendiri.' },
        { t: 'Panen pertama terjadi pada bulan September.', k: 'Bagian ini sudah baik: hurufnya jelas dan kalimatnya utuh.' },
        { t: 'Hasilnya     cukup      banyak.', g: { whiteSpace: 'pre-wrap' }, b: { t: 'Hasilnya cukup banyak.' }, k: 'Antarkata cukup satu spasi.' },
        { t: 'Kami senang sekali.', g: { fontFamily: 'cursive', fontSize: 20, color: '#c9a800' }, b: { g: { fontSize: 14 } }, k: 'Isi dokumen memakai satu jenis huruf dan warna yang mudah dibaca.' }
      ], misi: { teks: 'Temukan keempat masalahnya.', hasil: 'Judul menonjol, teks mengalir, satu spasi, satu jenis huruf.' } })),
    langkah('Ukuran huruf',
      teks('Ukuran huruf memakai satuan **poin (pt)**. Satu poin kira-kira 0,35 mm.'),
      rumus('tinggi huruf = ukuran poin × 0,35 mm'),
      contoh('Huruf isi dan judul', 'Berapa kira-kira tinggi ruang untuk huruf 12 pt dan 20 pt?', [
        ['tinggi huruf = ukuran poin × 0,35 mm', 'tinggi 12 pt = 12 × 0,35 mm = 4,2 mm'], ['dengan cara yang sama', 'tinggi 20 pt = 20 × 0,35 mm = 7 mm', 'Untuk laporan, isi 11 atau 12 pt sudah nyaman dibaca.']
      ], '12 pt kira-kira 4,2 mm, 20 pt kira-kira 7 mm'),
      cekAngka('Berapa mm kira-kira tinggi huruf 40 pt?', 14, 'mm', '40 × 0,35 mm = 14 mm.', 'Kalikan poinnya dengan 0,35 mm.', 'tinggi 40 pt = 40 × 0,35 mm = 14 mm')),
    langkah('Simpan dan Simpan Sebagai',
      banding(['Simpan (Ctrl+S)', 'petrol', 'Memperbarui berkas yang sama', 'Dipakai sesering mungkin'], ['Simpan Sebagai', 'amber', 'Membuat berkas baru', 'Untuk ganti nama, tempat, atau format']),
      cek('Kamu ingin versi kedua tanpa mengubah yang pertama. Pilih…', ['Simpan Sebagai', 'Simpan', 'Tutup'], 'Berkas lama tetap ada dengan isi lamanya.', 'Mana yang membuat berkas baru?')),
    langkah('Kecepatan mengetik',
      rumus('kecepatan = banyak kata / waktu'),
      cekAngka('Zahra mengetik 150 kata dalam 6 menit. Berapa kata tiap menit?', 25, 'kata/menit', '150 / 6 = 25 kata/menit.', 'Bagi banyak katanya dengan waktunya.', 'kecepatan = 150 / 6 = 25 kata/menit')),
    langkah('Ringkasan',
      catat('**Enter** hanya untuk paragraf baru.', 'Pilih teksnya dulu, baru diformat.', 'Isi 11 atau 12 pt, judul lebih besar dan tebal.', '**Ctrl+S** sesering mungkin. **Simpan Sebagai** membuat berkas baru.', '**kecepatan = banyak kata / waktu**'))
  ],
  latihan: [
    pasang('p3a', 1, 'Pasangkan tombol dengan gunanya.', [['Ctrl+B', 'menebalkan'], ['Ctrl+I', 'memiringkan'], ['Ctrl+S', 'menyimpan'], ['Ctrl+Z', 'membatalkan']], 'B dari bold, I dari italic, S dari save.'),
    pg('p3b', 1, 'Format yang tepat untuk _Oryza sativa_ di laporan IPA adalah…', ['Miring', 'Tebal', 'Berwarna merah', 'Huruf besar semua'], 'Nama ilmiah ditulis miring.'),
    bs('p3c', 1, 'Untuk memberi jarak antarparagraf, sebaiknya menekan Enter lima kali.', false, 'Atur jarak paragrafnya di menu Paragraph, supaya jaraknya selalu sama.'),
    isi('p3d', 1, 'Berapa mm kira-kira tinggi huruf 10 pt? Pakai 1 pt = 0,35 mm.', 3.5, 'mm', [], 'tinggi = 10 × 0,35 mm = 3,5 mm'),
    isi('p3e', 1, 'Rizki mengetik 96 kata dalam 4 menit. Berapa kata tiap menit?', 24, 'kata/menit', [], 'kecepatan = 96 / 4 = 24 kata/menit'),
    urut('p3f', 1, 'Urutkan cara menebalkan satu kata.', ['Memilih katanya', 'Menekan Ctrl+B', 'Memeriksa hasilnya'], 'Katanya dipilih dulu.'),
    pg('p3g', 2, 'Listrik padam dan ketikan 30 menit terakhir hilang. Pencegahannya…', ['Menekan Ctrl+S tiap beberapa menit', 'Mengetik lebih cepat', 'Memperbesar huruf', 'Mengganti monitor'], 'Yang sudah disimpan ada di SSD, jadi tidak ikut hilang.'),
    isi('p3h', 2, 'Laporan 900 kata diketik dengan kecepatan 30 kata/menit. Berapa menit?', 30, 'menit', [], 'waktu = 900 / 30 = 30 menit'),
    semua('p3i', 2, 'Pilih semua ciri dokumen yang rapi.', ['Satu jenis huruf untuk isi', 'Judul lebih besar daripada isi', 'Satu spasi antarkata'], ['Lima warna huruf', 'Enter di ujung tiap baris'], 'Pembaca dituntun oleh judul dan tidak terganggu hiasan.'),
    pg('p3j', 2, 'Berkas .docx ingin dikirim supaya susunannya tidak berubah di HP penerima. Simpan Sebagai…', ['PDF', 'TXT', 'MP3', 'XLSX'], 'PDF menjaga susunan halaman di perangkat apa pun.'),
    isi('p3k', 3, 'Satu halaman memuat 28 baris, tiap baris rata-rata 11 kata. Berapa halaman untuk 1.540 kata?', 5, 'halaman', [], 'kata tiap halaman = 28 × 11 = 308 kata\nbanyak halaman = 1.540 / 308 = 5 halaman'),
    baru('p3l', 1, r => { const v = r(12, 40), t = r(3, 9); return isi('p3l', 1, `${pilih(r, ANAK.slice(0, 4))} mengetik ${v * t} kata dalam ${t} menit. Berapa kata tiap menit?`, v, 'kata/menit', [], `kecepatan = ${v * t} / ${t} = ${v} kata/menit`); }),
    baru('p3m', 2, r => { const v = pilih(r, [20, 25, 30, 40]), t = pilih(r, [8, 10, 12, 15, 20]); return isi('p3m', 2, `Tulisan ${v * t} kata diketik ${v} kata/menit. Berapa menit?`, t, 'menit', [], `waktu = ${v * t} / ${v} = ${t} menit`); }),
    baru('p3n', 3, r => { const b = pilih(r, [20, 25, 30]), k = pilih(r, [10, 12]), h = r(2, 6); return isi('p3n', 3, `Satu halaman memuat ${b} baris, tiap baris ${k} kata. Berapa halaman untuk ${angka(b * k * h)} kata?`, h, 'halaman', [], `kata tiap halaman = ${b} × ${k} = ${b * k} kata\nbanyak halaman = ${angka(b * k * h)} / ${b * k} = ${h} halaman`); })
  ]
};

// ═══ Pertemuan 4 ═══
const P4 = {
  menit: 12, tujuan: ['Menyisipkan dan merapikan tabel', 'Mengubah ukuran gambar tanpa membuatnya gepeng'],
  langkah: [
    langkah('Kucingnya jadi gepeng',
      bicara(['box', 'Kutarik gambarnya ke samping supaya pas. Kucingnya jadi seperti ikan pari!', 'kaget'], ['bot', 'Kamu menarik sisinya, bukan sudutnya.', 'biasa']),
      cek('Supaya gambar tidak gepeng, tarik dari…', ['Sudutnya', 'Sisi kanannya', 'Sisi atasnya'], 'Lebar dan tingginya berubah bersama.', 'Dari mana lebar dan tinggi bisa berubah sekaligus?')),
    langkah('Kapan memakai tabel?',
      banding(['Tabel', 'petrol', 'Data yang punya baris dan kolom', 'Mudah dibandingkan'], ['Daftar', 'amber', 'Bernomor: urutan langkah', 'Bersimbol: tanpa urutan']),
      cek('Langkah membuat pupuk kompos paling rapi ditulis sebagai…', ['Daftar bernomor', 'Tabel', 'Satu paragraf panjang'], 'Urutannya penting, jadi diberi nomor.', 'Apakah urutan langkahnya boleh ditukar?')),
    langkah('Menyisipkan tabel',
      teks('Pilih **Insert, Table**, lalu tentukan banyak kolom dan barisnya. Tekan **Tab** untuk pindah sel. Tab di sel terakhir menambah satu baris.'),
      rumus('banyak sel = banyak baris × banyak kolom'),
      cekAngka('Tabel 6 baris dan 4 kolom. Satu baris dipakai untuk judul. Berapa sel untuk datanya?', 20, 'sel', '5 × 4 = 20 sel.', 'Kurangi dulu baris judulnya.', 'baris data = 6 − 1 = 5 baris\nbanyak sel = 5 × 4 = 20 sel')),
    langkah('Betulkan halamannya',
      alat('Betulkan', 'Tekan bagian yang perlu dibetulkan.', { isi: [
        { t: 'Hasil Pengamatan Kecambah', g: { fontSize: 17, fontWeight: 800 }, k: 'Judulnya sudah jelas.' },
        { tabel: [['Hari', 'Tinggi (cm)'], ['1', '0,5'], ['2', '1,2'], ['3', '2,6']], b: {}, k: 'Garis dan baris judul berwarna membuat tabelnya mudah dibaca.' },
        { gambar: { width: 210, height: 38 }, b: { gambar: { width: 110, height: 74 } }, k: 'Gambarnya ditarik dari sudut, jadi tidak gepeng lagi.' },
        { t: 'gambar', g: { fontSize: 12 }, b: { t: 'Gambar 1. Kecambah pada hari ke-3', g: { fontSize: 12, fontStyle: 'italic' } }, k: 'Keterangan gambar memberi tahu apa yang dilihat pembaca.' }
      ], misi: { teks: 'Temukan ketiga masalahnya.', hasil: 'Tabel bergaris, gambar proporsional, dan ada keterangannya.' } })),
    langkah('Menghitung ukuran gambar',
      rumus('tinggi baru = lebar baru / lebar lama × tinggi lama'),
      contoh('Memperkecil foto', 'Foto berukuran 16 cm × 12 cm ingin dijadikan lebar 8 cm. Berapa tingginya supaya tidak gepeng?', [
        ['tinggi baru = lebar baru / lebar lama × tinggi lama', 'tinggi baru = 8 / 16 × 12 cm = 6 cm', 'Lebarnya menjadi setengah, jadi tingginya juga setengah.']
      ], 'Tingginya 6 cm'),
      cekAngka('Gambar 20 cm × 15 cm dijadikan lebar 12 cm. Berapa cm tingginya?', 9, 'cm', '12 / 20 × 15 cm = 9 cm.', 'Lebarnya menjadi berapa bagian dari semula?', 'tinggi baru = 12 / 20 × 15 cm = 9 cm')),
    langkah('Teks di sekitar gambar',
      teks('Menu **Wrap Text** mengatur letak teks. **In Line** membuat gambar seperti huruf besar di baris itu. **Square** membuat teks mengalir di sampingnya.'),
      awas('Pakai foto milikmu sendiri atau yang boleh dipakai, dan tulis sumbernya.')),
    langkah('Ringkasan',
      catat('Tabel untuk data berbaris dan berkolom, daftar bernomor untuk urutan.', '**banyak sel = banyak baris × banyak kolom**', 'Tarik gambar dari **sudutnya**.', '**tinggi baru = lebar baru / lebar lama × tinggi lama**', 'Beri keterangan pada tabel dan gambar.'))
  ],
  latihan: [
    isi('p4a', 1, 'Tabel 8 baris dan 5 kolom. Berapa selnya?', 40, 'sel', [], 'banyak sel = 8 × 5 = 40 sel'),
    pg('p4b', 1, 'Tombol untuk pindah ke sel berikutnya di tabel…', ['Tab', 'Esc', 'F5', 'Ctrl+P'], 'Tab di sel terakhir juga menambah baris baru.'),
    pasang('p4c', 1, 'Pasangkan isi dengan bentuk yang cocok.', [['Nilai tiga ulangan lima siswa', 'tabel'], ['Cara menyeduh teh', 'daftar bernomor'], ['Alat yang harus dibawa', 'daftar bersimbol']], 'Data berbaris dan berkolom, urutan langkah, dan kumpulan tanpa urutan.'),
    bs('p4d', 1, 'Menarik gambar dari sisi kanannya menjaga perbandingan ukurannya.', false, 'Hanya lebarnya yang berubah, jadi gambarnya gepeng.'),
    isi('p4e', 1, 'Gambar 10 cm × 8 cm dijadikan lebar 5 cm. Berapa cm tingginya?', 4, 'cm', [], 'tinggi baru = 5 / 10 × 8 cm = 4 cm'),
    isi('p4f', 2, 'Foto 24 cm × 18 cm dijadikan lebar 16 cm. Berapa cm tingginya?', 12, 'cm', [], 'tinggi baru = 16 / 24 × 18 cm = 12 cm'),
    pg('p4g', 2, 'Data 12 siswa dengan kolom No, Nama, dan Nilai, ditambah satu baris judul. Ukuran tabelnya…', ['13 baris × 3 kolom', '12 baris × 3 kolom', '3 baris × 12 kolom', '12 baris × 4 kolom'], 'baris = 12 + 1 = 13 baris, dan kolomnya tiga.'),
    pg('p4h', 2, 'Teks ingin mengalir di samping gambar kecil. Pilih…', ['Square', 'Behind Text', 'In Line', 'Merge Cells'], 'Square membuat teks mengalir mengikuti kotak gambarnya.'),
    urut('p4i', 2, 'Urutkan cara menambahkan foto ke laporan.', ['Menaruh kursor di tempatnya', 'Memilih Insert, Pictures', 'Mengatur ukurannya dari sudut', 'Menulis keterangan dan sumbernya'], 'Tentukan tempatnya dulu, dan akhiri dengan keterangannya.'),
    semua('p4j', 1, 'Pilih semua yang membuat tabel mudah dibaca.', ['Baris judul yang ditebalkan', 'Satuan di judul kolom', 'Garis tipis yang jelas'], ['Tiap sel berbeda warna', 'Angka tanpa judul'], 'Pembaca harus langsung tahu arti tiap kolom.'),
    isi('p4k', 3, 'Kertas menyediakan lebar 16 cm. Dua foto sama besar ditaruh berdampingan dengan jarak 1 cm. Berapa cm lebar tiap foto?', 7.5, 'cm', [], 'sisa lebar = 16 cm − 1 cm = 15 cm\nlebar tiap foto = 15 / 2 = 7,5 cm'),
    baru('p4l', 1, r => { const b = r(3, 12), k = r(2, 6); return isi('p4l', 1, `Tabel ${b} baris dan ${k} kolom. Berapa selnya?`, b * k, 'sel', [], `banyak sel = ${b} × ${k} = ${b * k} sel`); }),
    baru('p4m', 2, r => { const [a, b] = pilih(r, [[4, 3], [3, 2], [5, 4], [2, 1]]), m = r(3, 5), n = r(1, 2); return isi('p4m', 2, `Gambar ${a * m} cm × ${b * m} cm dijadikan lebar ${a * n} cm. Berapa cm tingginya?`, b * n, 'cm', [], `tinggi baru = ${a * n} / ${a * m} × ${b * m} cm = ${b * n} cm`); }),
    baru('p4n', 3, r => { const n = r(8, 20), k = r(3, 5), j = k * n; return isi('p4n', 3, `Tabel ${k} kolom memuat ${j} sel data dan satu baris judul. Berapa baris semuanya?`, n + 1, 'baris', [], `baris data = ${j} / ${k} = ${n} baris\nbaris semuanya = ${n} + 1 = ${n + 1} baris`); })
  ]
};

// ═══ Pertemuan 5 ═══
const P5 = {
  menit: 13, tujuan: ['Mengatur kertas, margin, dan arah halaman', 'Menyusun surat resmi yang lengkap'],
  langkah: [
    langkah('Surat tanpa pengirim',
      bicara(['box', 'Suratku sudah jadi: "Besok rapat, datang ya!"', 'senang'], ['bot', 'Dari siapa? Untuk siapa? Pukul berapa?', 'biasa']),
      cek('Mengapa surat resmi punya susunan tetap?', ['Supaya pembaca cepat menemukan yang penting', 'Supaya terlihat panjang', 'Karena kertasnya mahal'], 'Pengirim, hal, dan tujuannya selalu di tempat yang sama.', 'Bayangkan kepala sekolah membaca 50 surat sehari.')),
    langkah('Kertas dan arahnya',
      tabel([['Kertas', 'Lebar × tinggi', 'Dipakai untuk'], ['A4', '21 cm × 29,7 cm', 'laporan, surat'], ['F4 (folio)', '21,5 cm × 33 cm', 'surat dinas'], ['A5', '14,8 cm × 21 cm', 'buku kecil']]),
      teks('**Portrait** berarti tegak, **landscape** berarti mendatar. Tabel yang kolomnya banyak lebih cocok mendatar.')),
    langkah('Margin',
      alat('Margin', 'Margin adalah jarak kosong di tepi kertas. Geser dan lihat lebar tulisannya.', { misi: { teks: 'Atur margin kiri 3 cm dan margin kanan 2 cm.', hasil: 'Lebar tulisannya 16 cm. Sisi kiri lebih lebar supaya bisa dijilid.' } }),
      rumus('lebar tulisan = lebar kertas − margin kiri − margin kanan'),
      cekAngka('Kertas A4 (21 cm), margin kiri 4 cm dan kanan 3 cm. Berapa cm lebar tulisannya?', 14, 'cm', '21 − 4 − 3 = 14 cm.', 'Kurangi lebar kertas dengan kedua marginnya.', 'lebar tulisan = 21 cm − 4 cm − 3 cm = 14 cm')),
    langkah('Susun suratnya',
      alat('SusunSurat', 'Tekan bagian surat sesuai urutannya, dari atas ke bawah.', { misi: { teks: 'Lengkapi ketujuh bagiannya.', hasil: 'Kop, nomor, tujuan, salam, isi, penutup, tanda tangan.' } })),
    langkah('Isi yang lengkap',
      teks('Surat undangan harus menjawab: **apa** acaranya, **siapa** yang diundang, **kapan**, dan **di mana**.'),
      cek('Apa yang kurang dari "Kami mengundang Bapak dan Ibu rapat hari Sabtu di aula"?', ['Tanggal dan pukulnya', 'Tempatnya', 'Siapa yang diundang'], 'Hari Sabtu yang mana, dan pukul berapa?', 'Cek satu per satu: apa, siapa, kapan, di mana.')),
    langkah('Kepala dan kaki halaman',
      teks('**Header** ada di bagian atas dan **footer** di bagian bawah. Isinya muncul di **setiap halaman**, jadi cocok untuk nama sekolah dan nomor halaman.'),
      awas('Nomor surat dibuat oleh tata usaha. Untuk latihan, pakai nama sekolah rekaan, dan jangan menirukan tanda tangan siapa pun.')),
    langkah('Ringkasan',
      catat('A4: 21 cm × 29,7 cm.', '**lebar tulisan = lebar kertas − margin kiri − margin kanan**', 'Urutan surat resmi: kop, nomor dan hal, tujuan, salam, isi, penutup, tanda tangan.', 'Undangan memuat apa, siapa, kapan, dan di mana.', 'Header dan footer muncul di setiap halaman.'))
  ],
  latihan: [
    pg('p5a', 1, 'Bagian paling atas surat resmi adalah…', ['Kop surat', 'Salam pembuka', 'Tanda tangan', 'Penutup'], 'Kop menunjukkan siapa pengirimnya.'),
    urut('p5b', 1, 'Urutkan bagian surat ini dari atas.', ['Nomor dan hal', 'Alamat tujuan', 'Isi surat', 'Tanda tangan'], 'Pembaca tahu halnya dulu, lalu tujuannya, isinya, dan siapa yang bertanggung jawab.'),
    isi('p5c', 1, 'A4 lebarnya 21 cm. Margin kiri dan kanan masing-masing 2,5 cm. Berapa cm lebar tulisannya?', 16, 'cm', [], 'lebar tulisan = 21 cm − 2,5 cm − 2,5 cm = 16 cm'),
    bs('p5d', 1, 'Tulisan di footer hanya muncul di halaman pertama.', false, 'Footer muncul di setiap halaman.'),
    pg('p5e', 1, 'Tabel dengan 12 kolom lebih mudah dibaca kalau halamannya…', ['Landscape', 'Portrait', 'A5', 'Tanpa margin'], 'Halaman mendatar menyediakan lebar lebih banyak.'),
    pasang('p5f', 1, 'Pasangkan bagian surat dengan gunanya.', [['Hal', 'inti isi surat'], ['Kop', 'siapa pengirimnya'], ['Yth.', 'siapa tujuannya']], 'Ketiganya membuat surat cepat dipahami.'),
    isi('p5g', 2, 'A4 tingginya 29,7 cm. Margin atas 3 cm dan bawah 2,7 cm. Berapa cm tinggi tulisannya?', 24, 'cm', [], 'tinggi tulisan = 29,7 cm − 3 cm − 2,7 cm = 24 cm'),
    semua('p5h', 2, 'Pilih semua yang wajib ada di isi surat undangan.', ['Tanggal dan pukul', 'Tempat', 'Nama acara'], ['Harga kertas', 'Hobi pengirim'], 'Yang diundang harus tahu acaranya, waktunya, dan tempatnya.'),
    pg('p5i', 2, 'Kalimat pembuka yang paling sesuai untuk surat resmi…', ['Dengan hormat,', 'Halo semuanya!', 'Woi, baca ini,', 'Apa kabar bestie?'], 'Surat resmi memakai bahasa baku dan sopan.'),
    pg('p5j', 2, 'Margin kiri laporan yang dijilid dibuat lebih lebar karena…', ['Sebagian tertutup jilidan', 'Supaya halamannya banyak', 'Hurufnya jadi besar', 'Printernya rusak'], 'Kalau terlalu sempit, huruf di tepi kiri ikut terjilid.'),
    isi('p5k', 3, 'Tinggi tulisan 24 cm. Tiap baris memerlukan 0,8 cm. Berapa baris yang muat?', 30, 'baris', [], 'banyak baris = 24 / 0,8 = 30 baris'),
    baru('p5l', 1, r => { const a = pilih(r, [2, 2.5, 3, 4]), b = pilih(r, [2, 2.5, 3]); return isi('p5l', 1, `Kertas A4 lebarnya 21 cm. Margin kiri ${angka(a)} cm dan kanan ${angka(b)} cm. Berapa cm lebar tulisannya?`, 21 - a - b, 'cm', [], `lebar tulisan = 21 cm − ${angka(a)} cm − ${angka(b)} cm = ${angka(21 - a - b)} cm`); }),
    baru('p5m', 2, r => { const k = pilih(r, [2, 3, 4]), L = pilih(r, [14, 15, 16]); return isi('p5m', 2, `Lebar kertas 21 cm, margin kiri ${k} cm, lebar tulisan yang diinginkan ${L} cm. Berapa cm margin kanannya?`, 21 - k - L, 'cm', [], `margin kanan = 21 cm − ${k} cm − ${L} cm = ${21 - k - L} cm`); }),
    baru('p5n', 3, r => { const b = pilih(r, [25, 30, 40]), n = r(3, 6), x = pilih(r, [5, 10, 15]), J = b * (n - 1) + x; return isi('p5n', 3, `Satu halaman memuat ${b} baris. Suratnya ${J} baris. Berapa halaman yang diperlukan?`, n, 'halaman', [], `${n - 1} halaman penuh memuat ${n - 1} × ${b} = ${b * (n - 1)} baris\nsisanya ${J} − ${b * (n - 1)} = ${x} baris, jadi perlu satu halaman lagi\nbanyak halaman = ${n - 1} + 1 = ${n} halaman`); })
  ]
};

// ═══ Pertemuan 6 ═══
const P6 = {
  menit: 12, tujuan: ['Membuat slide yang mudah dibaca', 'Merencanakan waktu presentasi'],
  langkah: [
    langkah('Slide sebanyak buku',
      bicara(['box', 'Semua isi laporanku kumasukkan ke satu slide. Lengkap!', 'senang'], ['bot', 'Yang duduk di belakang hanya melihat semut berbaris, Box.', 'biasa']),
      cek('Tugas slide saat presentasi adalah…', ['Membantu orang mengikuti penjelasanmu', 'Menggantikan penjelasanmu', 'Menampung semua isi laporan'], 'Orang mendengarkan kamu, bukan membaca slide.', 'Kalau semua sudah tertulis di slide, untuk apa kamu berbicara?')),
    langkah('Aturan 6 × 6',
      rumus('kata paling banyak = 6 baris × 6 kata = 36 kata'),
      teks('Paling banyak **6 baris** tiap slide, dan kira-kira **6 kata** tiap baris. Isinya kata kunci, bukan kalimat panjang.'),
      cekAngka('Slide berisi 8 baris, masing-masing 7 kata. Berapa kata kelebihannya dari 36 kata?', 20, 'kata', '56 − 36 = 20 kata.', 'Hitung dulu semua kata di slide itu.', 'banyak kata = 8 × 7 = 56 kata\nkelebihan = 56 − 36 = 20 kata')),
    langkah('Betulkan slidenya',
      alat('Betulkan', 'Slide ini akan ditayangkan di kelas. Tekan bagian yang perlu dibetulkan.', { rupa: 'slide', isi: [
        { t: 'manfaat hutan bakau', g: { fontSize: 11 }, b: { t: 'Manfaat Hutan Bakau', g: { fontSize: 24, fontWeight: 800 } }, k: 'Judulnya minimal 36 pt di slide sungguhan, supaya terbaca dari belakang.' },
        { t: 'Hutan bakau atau mangrove adalah hutan yang tumbuh di daerah pantai dan memiliki banyak manfaat, antara lain menahan gelombang laut, menjadi tempat hidup ikan, dan menyimpan karbon dalam jumlah besar.', g: { fontSize: 10 }, b: { t: '• Menahan gelombang\n• Tempat hidup ikan\n• Menyimpan karbon', g: { fontSize: 17, lineHeight: 1.5 } }, k: 'Tiga kata kunci lebih mudah diingat. Sisanya kamu ceritakan.' },
        { gambar: { width: 30, height: 22 }, b: { gambar: { width: 130, height: 66 } }, k: 'Satu gambar yang besar dan jelas lebih baik daripada gambar kecil.' }
      ], misi: { teks: 'Buat slidenya terbaca dari bangku belakang.', hasil: 'Judul besar, kata kunci, satu gambar yang jelas.' } })),
    langkah('Susunan presentasi',
      tabel([['Slide', 'Isinya'], ['1', 'judul, nama, dan kelas'], ['2 sampai 4', 'isi, satu gagasan tiap slide'], ['5', 'kesimpulan dan terima kasih']]),
      cekLain({ type: 'urut', pertanyaan: 'Susun urutan slidenya.', urutan: ['Judul dan nama', 'Mengapa topiknya penting', 'Hasil pengamatan', 'Kesimpulan'], ya: 'Penontonnya dibawa dari alasan sampai jawaban.', tidak: 'Apa yang perlu diketahui penonton sebelum melihat hasilnya?', pembahasan: 'Perkenalan, alasan, isi, lalu kesimpulan.' })),
    langkah('Tombol saat tampil',
      tabel([['Tombol', 'Gunanya'], ['F5', 'mulai dari slide pertama'], ['Shift+F5', 'mulai dari slide ini'], ['Panah kanan', 'slide berikutnya'], ['Esc', 'keluar']])),
    langkah('Membagi waktu',
      rumus('waktu tiap slide = waktu tampil / banyak slide'),
      contoh('Sepuluh menit', 'Waktu tampil 10 menit untuk 8 slide. Dua menit disisihkan untuk tanya jawab. Berapa menit tiap slide?', [
        ['waktu bicara = waktu tampil − tanya jawab', 'waktu bicara = 10 menit − 2 menit = 8 menit'], ['waktu tiap slide = waktu bicara / banyak slide', 'waktu tiap slide = 8 / 8 = 1 menit']
      ], 'Satu menit tiap slide'),
      cekAngka('Waktu bicara 9 menit untuk 6 slide. Berapa menit tiap slide?', 1.5, 'menit', '9 / 6 = 1,5 menit.', 'Bagi waktunya dengan banyak slide.', 'waktu tiap slide = 9 / 6 = 1,5 menit')),
    langkah('Ringkasan',
      catat('Slide berisi **kata kunci**, bukan kalimat panjang.', 'Paling banyak 6 baris × 6 kata = 36 kata.', 'Judul minimal 36 pt, isi minimal 24 pt.', 'F5 mulai dari awal, Esc keluar.', '**waktu tiap slide = waktu tampil / banyak slide**'))
  ],
  latihan: [
    pg('p6a', 1, 'Ukuran huruf isi yang terbaca dari belakang kelas…', ['28 pt', '12 pt', '9 pt', '14 pt'], 'Untuk slide, isi minimal 24 pt.'),
    pasang('p6b', 1, 'Pasangkan tombol dengan gunanya saat presentasi.', [['F5', 'mulai dari awal'], ['Esc', 'keluar'], ['Panah kanan', 'slide berikutnya']], 'Tiga tombol yang paling sering dipakai saat tampil.'),
    isi('p6c', 1, 'Slide berisi 5 baris, masing-masing 6 kata. Berapa kata semuanya?', 30, 'kata', [], 'banyak kata = 5 × 6 = 30 kata'),
    bs('p6d', 1, 'Slide yang baik memuat semua kalimat yang akan diucapkan.', false, 'Cukup kata kuncinya. Kalimat lengkapnya kamu ucapkan.'),
    isi('p6e', 1, 'Waktu bicara 12 menit untuk 8 slide. Berapa menit tiap slide?', 1.5, 'menit', [], 'waktu tiap slide = 12 / 8 = 1,5 menit'),
    pg('p6f', 2, 'Ubahan terbaik dari "Sampah plastik memerlukan waktu yang sangat lama untuk dapat terurai di alam" untuk slide…', ['Plastik lama terurai', 'Kalimat yang sama dengan huruf kecil', 'Plastik', 'Kalimat yang sama, dua kali'], 'Pendek, tetapi maksudnya tetap jelas.'),
    semua('p6g', 1, 'Pilih semua yang ada di slide pertama.', ['Judul', 'Nama', 'Kelas'], ['Daftar pustaka', 'Tabel data lengkap'], 'Slide pertama memperkenalkan topik dan penyajinya.'),
    urut('p6h', 2, 'Urutkan persiapan presentasi.', ['Menentukan pesan utama', 'Menyusun kerangka slide', 'Mengisi teks dan gambar', 'Berlatih sambil menghitung waktu'], 'Pesannya dulu, slidenya mengikuti.'),
    isi('p6i', 2, 'Waktu tampil 15 menit. Tanya jawab 5 menit. Tiap slide dijelaskan 2 menit. Berapa slide paling banyak?', 5, 'slide', [], 'waktu bicara = 15 menit − 5 menit = 10 menit\nbanyak slide = 10 / 2 = 5 slide'),
    pg('p6j', 2, 'Kamu ingin melanjutkan dari slide ke-4 yang sedang dibuka. Tekan…', ['Shift+F5', 'F5', 'Ctrl+S', 'Esc'], 'F5 akan kembali ke slide pertama.'),
    isi('p6k', 3, 'Laporan 540 kata diringkas menjadi 20% untuk slide. Tiap slide paling banyak 36 kata. Berapa slide yang diperlukan?', 3, 'slide', [], 'kata di slide = 20% × 540 = 108 kata\nbanyak slide = 108 / 36 = 3 slide'),
    baru('p6l', 1, r => { const b = r(3, 9), k = r(4, 9); return isi('p6l', 1, `Slide berisi ${b} baris, masing-masing ${k} kata. Berapa kata semuanya?`, b * k, 'kata', [], `banyak kata = ${b} × ${k} = ${b * k} kata`); }),
    baru('p6m', 2, r => { const n = pilih(r, [4, 5, 6, 8, 10]), t = pilih(r, [1, 1.5, 2, 2.5]), q = r(2, 5), T = n * t + q; return isi('p6m', 2, `Waktu tampil ${angka(T)} menit, tanya jawab ${q} menit, ada ${n} slide. Berapa menit tiap slide?`, t, 'menit', [], `waktu bicara = ${angka(T)} menit − ${q} menit = ${angka(n * t)} menit\nwaktu tiap slide = ${angka(n * t)} / ${n} = ${angka(t)} menit`); }),
    baru('p6n', 3, r => { const n = r(3, 8), k = pilih(r, [24, 30, 36]); return isi('p6n', 3, `Ringkasan ${n * k} kata dibagi ke slide yang masing-masing berisi ${k} kata. Tambah satu slide judul. Berapa slide semuanya?`, n + 1, 'slide', [], `slide isi = ${n * k} / ${k} = ${n} slide\nslide semuanya = ${n} + 1 = ${n + 1} slide`); })
  ]
};

// ═══ Pertemuan 7 ═══
const P7 = {
  menit: 12, tujuan: ['Memilih warna dan huruf yang mudah dibaca', 'Memakai transisi dan animasi seperlunya'],
  langkah: [
    langkah('Tulisan yang berputar',
      bicara(['box', 'Tiap huruf kubuat terbang, berputar, dan berbunyi!', 'senang'], ['bot', 'Aku jadi lupa kamu sedang membahas apa.', 'biasa']),
      cek('Animasi yang baik membuat penonton…', ['Memperhatikan bagian yang penting', 'Melihat efeknya', 'Mengantuk'], 'Efek hanya menolong, bukan menjadi bintangnya.', 'Yang ingin kamu sampaikan itu isinya atau efeknya?')),
    langkah('Kontras',
      teks('**Kontras** adalah beda terang antara tulisan dan latarnya. Makin besar bedanya, makin mudah dibaca, apalagi di ruangan yang terang.'),
      tabel([['Tulisan', 'Latar', 'Terbaca?'], ['hitam', 'putih', 'ya'], ['putih', 'biru tua', 'ya'], ['kuning', 'putih', 'tidak'], ['merah', 'hijau', 'tidak']]),
      cek('Pasangan yang paling mudah dibaca…', ['Tulisan putih di latar biru tua', 'Tulisan kuning di latar putih', 'Tulisan abu-abu di latar abu-abu'], 'Yang satu sangat terang, yang satu gelap.', 'Bayangkan proyektornya redup.')),
    langkah('Betulkan desainnya',
      alat('Betulkan', 'Tekan bagian yang membuat slide ini sulit dibaca.', { rupa: 'slide', dasar: { i: 0, g: { background: '#f7e36b' } }, isi: [
        { t: 'Latar kuning menyala', g: { fontSize: 11, color: '#7a6500' }, b: { t: 'Latar terang yang tenang', g: { fontSize: 11, color: '#47626a' } }, k: 'Latar polos dan tenang membuat isinya menonjol.' },
        { t: 'Hemat Air', g: { fontSize: 24, color: '#ffd400', fontWeight: 800 }, b: { g: { fontSize: 24, color: '#0a525c', fontWeight: 800 } }, k: 'Kuning di latar terang hampir tidak terlihat. Warna gelap jauh lebih jelas.' },
        { t: 'Matikan keran saat menyikat gigi', g: { fontFamily: 'cursive', fontSize: 15 }, b: { g: { fontSize: 15 } }, k: 'Huruf tanpa hiasan lebih mudah dibaca dari jauh.' },
        { t: 'Pakai lagi air bekas mencuci sayur', g: { fontSize: 15 }, k: 'Bagian ini sudah baik.' },
        { t: '✦ ★ ✿ ☀ ✦ ★ ✿ ☀', g: { fontSize: 18, textAlign: 'center' }, b: { t: 'Kelompok 3, kelas VII-3', g: { fontSize: 12, textAlign: 'right' } }, k: 'Hiasan yang tidak menjelaskan apa-apa dibuang.' }
      ], misi: { teks: 'Temukan keempat masalahnya.', hasil: 'Latar tenang, kontras kuat, huruf sederhana, tanpa hiasan berlebih.' } })),
    langkah('Tema yang seragam',
      teks('**Tema** mengatur warna dan huruf semua slide sekaligus. Pilih satu tema, lalu pakai **dua atau tiga warna** saja dari awal sampai akhir.'),
      cek('Mengapa semua slide memakai tema yang sama?', ['Supaya penonton tidak bingung', 'Supaya berkasnya berat', 'Karena hanya ada satu tema'], 'Penonton cukup belajar membaca satu tampilan.', 'Bagaimana rasanya membaca buku yang tiap halamannya beda gaya?')),
    langkah('Transisi dan animasi',
      banding(['Transisi', 'petrol', 'Perpindahan antarslide', 'Pilih satu yang halus, misalnya Fade'], ['Animasi', 'amber', 'Gerak benda di dalam slide', 'Untuk memunculkan poin satu per satu']),
      rumus('waktu efek = banyak efek × lama tiap efek'),
      contoh('Efek yang memakan waktu', 'Ada 12 slide. Tiap perpindahan memakai transisi 1,5 detik, dan tiap slide punya 4 animasi yang masing-masing 2 detik. Berapa detik habis untuk efek?', [
        ['waktu transisi = banyak perpindahan × lama tiap transisi', 'waktu transisi = 11 × 1,5 detik = 16,5 detik', 'Dari 12 slide ada 11 perpindahan.'], ['waktu animasi = banyak animasi × lama tiap animasi', 'waktu animasi = 12 × 4 × 2 detik = 96 detik'], ['jumlahkan keduanya', 'waktu efek = 16,5 detik + 96 detik = 112,5 detik']
      ], 'Hampir 2 menit habis untuk efek'),
      cekAngka('Ada 20 animasi, masing-masing 1,5 detik. Berapa detik semuanya?', 30, 'detik', '20 × 1,5 = 30 detik.', 'Kalikan banyaknya dengan lamanya.', 'waktu efek = 20 × 1,5 detik = 30 detik')),
    langkah('Ringkasan',
      catat('Pilih warna yang **kontras**: gelap di atas terang atau sebaliknya.', 'Satu tema, dua atau tiga warna, satu atau dua jenis huruf.', '**Transisi** antarslide, **animasi** di dalam slide.', 'Pakai efek hanya kalau menolong penjelasan.', '**waktu efek = banyak efek × lama tiap efek**'))
  ],
  latihan: [
    pg('p7a', 1, 'Tulisan putih paling mudah dibaca di atas latar…', ['Biru tua', 'Kuning muda', 'Abu-abu muda', 'Krem'], 'Beda terangnya paling besar.'),
    pasang('p7b', 1, 'Pasangkan istilah dengan artinya.', [['Transisi', 'perpindahan antarslide'], ['Animasi', 'gerak benda di dalam slide'], ['Tema', 'kumpulan warna dan huruf']], 'Ketiganya ada di tab Transitions, Animations, dan Design.'),
    bs('p7c', 1, 'Makin banyak jenis animasi, makin baik presentasinya.', false, 'Efek yang berlebihan mengalihkan perhatian dari isinya.'),
    isi('p7d', 1, 'Ada 15 animasi, masing-masing 2 detik. Berapa detik semuanya?', 30, 'detik', [], 'waktu efek = 15 × 2 detik = 30 detik'),
    isi('p7e', 2, 'Dari 9 slide, tiap perpindahan memakai transisi 2 detik. Berapa detik semuanya?', 16, 'detik', [], 'banyak perpindahan = 9 − 1 = 8\nwaktu transisi = 8 × 2 detik = 16 detik'),
    semua('p7f', 1, 'Pilih semua yang membuat slide mudah dibaca.', ['Latar polos', 'Huruf sederhana dan besar', 'Dua atau tiga warna'], ['Foto ramai di belakang tulisan', 'Tulisan miring berwarna kuning'], 'Mata penonton langsung menuju isinya.'),
    pg('p7g', 2, 'Kamu ingin tiga poin muncul satu per satu saat dijelaskan. Pakai…', ['Animasi masuk pada tiap poin', 'Transisi yang berbeda', 'Tiga tema', 'Suara di tiap huruf'], 'Animasi masuk memunculkan benda di dalam slide.'),
    pg('p7h', 2, 'Foto bagus dipakai sebagai latar, tetapi tulisannya jadi sulit dibaca. Perbaikan terbaik…', ['Memberi kotak polos di belakang tulisan', 'Mengecilkan tulisannya', 'Menambah foto kedua', 'Mewarnai tulisan seperti fotonya'], 'Kotak polos mengembalikan kontrasnya.'),
    urut('p7i', 2, 'Urutkan langkah merancang tampilan slide.', ['Memilih satu tema', 'Memasukkan isi', 'Memeriksa kontras dari jauh', 'Menambah animasi seperlunya'], 'Efek ditambahkan paling akhir.'),
    pg('p7j', 2, 'Cara paling jujur menguji slide sebelum tampil…', ['Melihatnya dari jarak beberapa meter', 'Memperbesarnya di laptop', 'Mencetaknya kecil', 'Menghitung warnanya'], 'Penonton duduk jauh, jadi kamu juga harus mencoba dari jauh.'),
    isi('p7k', 3, 'Waktu bicara 6 menit. Efeknya memakan 90 detik. Berapa persen waktu yang habis untuk efek?', 25, '%', [], '6 menit = 6 × 60 = 360 detik\npersen = 90 / 360 × 100% = 25%'),
    baru('p7l', 1, r => { const n = r(6, 24), t = pilih(r, [1, 1.5, 2, 3]); return isi('p7l', 1, `Ada ${n} animasi, masing-masing ${angka(t)} detik. Berapa detik semuanya?`, n * t, 'detik', [], `waktu efek = ${n} × ${angka(t)} detik = ${angka(n * t)} detik`); }),
    baru('p7m', 2, r => { const n = r(6, 16), t = pilih(r, [1, 1.5, 2]); return isi('p7m', 2, `Presentasi ${n} slide memakai transisi ${angka(t)} detik di tiap perpindahan. Berapa detik semuanya?`, (n - 1) * t, 'detik', [], `banyak perpindahan = ${n} − 1 = ${n - 1}\nwaktu transisi = ${n - 1} × ${angka(t)} detik = ${angka((n - 1) * t)} detik`); }),
    baru('p7n', 3, r => { const T = pilih(r, [5, 10]), p = pilih(r, [5, 10, 15, 20]), d = T * 60 * p / 100; return isi('p7n', 3, `Waktu bicara ${T} menit, efeknya memakan ${d} detik. Berapa persen waktunya?`, p, '%', [], `${T} menit = ${T} × 60 = ${T * 60} detik\npersen = ${d} / ${T * 60} × 100% = ${p}%`); })
  ]
};

// ═══ Pertemuan 8 ═══
const P8 = {
  menit: 13, tujuan: ['Memakai tab, penanda, dan riwayat peramban', 'Memeriksa alamat situs sebelum memasukkan data'],
  langkah: [
    langkah('Situs yang mirip sekali',
      bicara(['box', 'Tampilannya persis situs bankku. Pasti asli!', 'senang'], ['bot', 'Tampilan bisa ditiru. Alamatnya yang harus dibaca.', 'biasa']),
      cek('Bagian yang paling sulit ditiru penipu adalah…', ['Nama domain yang asli', 'Warna situsnya', 'Logonya'], 'Domain didaftarkan, dan hanya satu pemiliknya.', 'Logo dan warna bisa disalin dalam satu menit.')),
    langkah('Bagian peramban',
      tabel([['Bagian', 'Gunanya'], ['Bilah alamat', 'menulis dan membaca alamat situs'], ['Tab (Ctrl+T)', 'membuka beberapa situs'], ['Penanda (Ctrl+D)', 'menyimpan situs yang sering dibuka'], ['Riwayat (Ctrl+H)', 'situs yang pernah dibuka']]),
      cek('Situs perpustakaan digital kamu buka setiap hari. Paling praktis disimpan sebagai…', ['Penanda', 'Riwayat', 'Tangkapan layar'], 'Sekali tekan langsung terbuka.', 'Mana yang memang dibuat untuk situs yang sering dibuka?')),
    langkah('Membaca alamat',
      tabel([['Bagian', 'Contoh', 'Artinya'], ['Protokol', 'https://', 'datanya dikirim dalam bentuk tersandi'], ['Domain', 'smpn15bna.sch.id', 'pemilik situsnya'], ['Jalur', '/pengumuman', 'halaman di dalamnya']]),
      teks('Akhiran domain memberi petunjuk: **.sch.id** sekolah, **.go.id** pemerintah, **.ac.id** kampus, **.com** umum. Akhiran .go.id dan .sch.id tidak bisa didaftarkan sembarang orang.')),
    langkah('Domain dibaca dari kanan',
      teks('Pemilik situs ada tepat sebelum garis miring pertama. Pada alamat **bank-aceh.hadiah-kilat.xyz/login**, pemiliknya **hadiah-kilat.xyz**, bukan bank.'),
      cek('Siapa pemilik situs kemendikdasmen.go.id.daftar-beasiswa.top/isi ?', ['daftar-beasiswa.top', 'kemendikdasmen.go.id', 'beasiswa.go.id'], 'Yang tepat sebelum garis miring pertama adalah daftar-beasiswa.top.', 'Cari garis miring pertama, lalu baca ke kiri sampai dua bagian.')),
    langkah('Periksa empat alamat',
      alat('TandaBahaya', 'Tandai semua tanda bahaya pada tiap alamat, lalu tekan Periksa.', { tanda: ['Tanpa https', 'Nama ditiru', 'Akhiran tidak lazim', 'Janji hadiah'], batas: 1, buruk: 'Jangan dibuka', baik: 'Aman dibuka', isi: [
        ['Hadiah', 'Bilah alamat', 'http://kuota-gratis.top/klaim', [0, 2, 3]], ['Sekolah', 'Bilah alamat', 'https://smpn15bna.sch.id/pengumuman', []], ['Belanja', 'Bilah alamat', 'https://toko-pedia-promo.xyz/login', [1, 2]], ['Wiki', 'Bilah alamat', 'https://id.wikipedia.org/wiki/Komputer', []]
      ], misi: { teks: 'Periksa keempat alamatnya.', hasil: 'Dua aman, dua jangan dibuka. Yang kedua memakai https, tetapi namanya tiruan.' } }),
      awas('**https** berarti kiriman datanya tersandi, bukan berarti pemiliknya jujur. Penipu pun bisa memakai https.')),
    langkah('Mengunduh dengan aman',
      catat('Unduh dari situs resmi pembuatnya.', 'Baca ekstensinya: foto tidak berakhiran **.exe** atau **.apk**.', 'Di komputer lab, **keluar dari akun** sebelum pergi.'),
      cekAngka('Dari 25 alamat yang diperiksa, 6 berbahaya. Berapa persen?', 24, '%', '6 / 25 × 100% = 24%.', 'Bagi yang berbahaya dengan semua alamatnya.', 'persen = 6 / 25 × 100% = 24%')),
    langkah('Ringkasan',
      catat('**Penanda** menyimpan situs, **riwayat** mencatat yang pernah dibuka.', 'Baca **domain**, yaitu bagian sebelum garis miring pertama.', '**https** berarti datanya tersandi, bukan berarti pasti jujur.', '.sch.id sekolah, .go.id pemerintah, .ac.id kampus.'))
  ],
  latihan: [
    pasang('p8a', 1, 'Pasangkan akhiran dengan pemiliknya.', [['.go.id', 'pemerintah'], ['.sch.id', 'sekolah'], ['.ac.id', 'kampus']], 'Ketiganya memerlukan dokumen resmi untuk didaftarkan.'),
    pg('p8b', 1, 'Pintasan untuk membuka tab baru…', ['Ctrl+T', 'Ctrl+D', 'Ctrl+P', 'F5'], 'T dari tab. Ctrl+D untuk penanda.'),
    pg('p8c', 1, 'Pada https://perpus.aceh.go.id/koleksi, domainnya adalah…', ['perpus.aceh.go.id', 'https', 'koleksi', '/koleksi'], 'Domain ada di antara // dan garis miring berikutnya.'),
    bs('p8d', 1, 'Situs yang memakai https pasti jujur.', false, 'https hanya menjamin datanya tersandi di perjalanan.'),
    pg('p8e', 2, 'Pemilik situs login.shopee.co.id.promo-spesial.xyz/akun adalah…', ['promo-spesial.xyz', 'shopee.co.id', 'login.shopee', 'akun'], 'Baca dari garis miring pertama ke kiri.'),
    semua('p8f', 1, 'Pilih semua tanda situs yang mencurigakan.', ['Ejaan namanya aneh', 'Meminta PIN', 'Menjanjikan hadiah besar'], ['Berakhiran .sch.id milik sekolahmu', 'Memuat nama penulis dan tanggal'], 'Ejaan aneh, permintaan PIN, dan janji hadiah sering dipakai penipu.'),
    pg('p8g', 2, 'Fahri lupa nama situs yang dibukanya kemarin. Ia bisa mencarinya di…', ['Riwayat', 'Penanda', 'Recycle Bin', 'Pengaturan layar'], 'Riwayat mencatat situs yang pernah dibuka.'),
    pg('p8h', 2, 'Kamu mengunduh "Foto_Kelas.jpg.exe". Yang sebaiknya dilakukan…', ['Tidak membukanya dan menghapusnya', 'Membukanya sebentar', 'Mengirimnya ke teman', 'Mengganti namanya'], 'Ekstensi sebenarnya .exe, yaitu program, bukan foto.'),
    urut('p8i', 2, 'Urutkan sebelum memasukkan sandi di sebuah situs.', ['Membaca domainnya', 'Memastikan ada https', 'Mengetik sandi', 'Keluar dari akun sesudah selesai'], 'Pastikan pemiliknya dulu.'),
    isi('p8j', 1, 'Dari 50 situs yang diperiksa, 8 mencurigakan. Berapa persen?', 16, '%', [], 'persen = 8 / 50 × 100% = 16%'),
    pg('p8k', 3, 'Dua situs memuat formulir beasiswa: A https://beasiswa.kampusku.ac.id dan B https://beasiswa-kampusku-ac-id.site. Yang lebih bisa dipercaya…', ['A, karena akhirannya .ac.id', 'B, karena namanya lebih lengkap', 'Sama saja karena keduanya https', 'Keduanya pasti palsu'], 'B hanya menulis "ac-id" sebagai bagian nama. Akhirannya .site, yang bisa didaftarkan siapa saja.'),
    baru('p8l', 1, r => { const x = pilih(r, [['smpharapan.sch.id', 'Sekolah'], ['dinkes.kotaku.go.id', 'Pemerintah'], ['kampuspesisir.ac.id', 'Kampus'], ['sdmelati.sch.id', 'Sekolah'], ['pajak.contoh.go.id', 'Pemerintah'], ['politeknik.contoh.ac.id', 'Kampus']]); return pg('p8l', 1, `Alamat ${x[0]} milik…`, [x[1], ...['Sekolah', 'Pemerintah', 'Kampus', 'Siapa saja'].filter(y => y !== x[1])], { Sekolah: 'Akhiran .sch.id untuk sekolah.', Pemerintah: 'Akhiran .go.id untuk pemerintah.', Kampus: 'Akhiran .ac.id untuk perguruan tinggi.' }[x[1]]); }),
    baru('p8m', 2, r => { const n = pilih(r, ['bank', 'pulsa', 'sekolah', 'paket']), e = pilih(r, ['xyz', 'top', 'site']), w = pilih(r, ['cepat', 'untung', 'kilat']); return pg('p8m', 2, `Pemilik situs ${n}-aman.co.id.${w}-klik.${e}/masuk adalah…`, [`${w}-klik.${e}`, `${n}-aman.co.id`, 'masuk', 'co.id'], 'Bagian tepat sebelum garis miring pertama adalah pemiliknya.'); }),
    baru('p8n', 3, r => { const n = pilih(r, [40, 50, 80]), p = pilih(r, [10, 20, 30]), a = n * p / 100; return isi('p8n', 3, `Dari ${n} alamat, ${p}% berbahaya. Berapa alamat yang aman?`, n - a, 'alamat', [], `berbahaya = ${p}% × ${n} = ${a} alamat\naman = ${n} − ${a} = ${n - a} alamat`); })
  ]
};

// ═══ Pertemuan 9 ═══
const P9 = {
  menit: 12, tujuan: ['Menulis surel yang sopan dan jelas', 'Memakai CC, BCC, dan lampiran dengan tepat'],
  langkah: [
    langkah('PAK INI TUGAS SAYA',
      bicara(['box', 'Surelku ke guru sudah terkirim. Judulnya kosong, isinya "ini pak".', 'senang'], ['bot', 'Gurumu punya 200 murid, Box. Ini dari siapa?', 'biasa']),
      cek('Mengapa subjek surel harus diisi?', ['Penerima langsung tahu isinya', 'Supaya terlihat panjang', 'Karena wajib huruf besar'], 'Subjek juga membuat surelnya mudah dicari lagi.', 'Apa yang dibaca penerima sebelum membuka surelnya?')),
    langkah('Alamat surel',
      tabel([['Bagian', 'Contoh'], ['nama pengguna', 'zahra.putri'], ['tanda @', 'dibaca "at"'], ['domain', 'gmail.com']]),
      teks('**Surel** adalah surat elektronik, atau email. Pilih nama pengguna yang memakai namamu, karena alamat itu akan dipakai bertahun-tahun.'),
      cek('Alamat mana yang paling cocok untuk mendaftar beasiswa?', ['haikal.ramadhan@gmail.com', 'sikecee123@gmail.com', 'haikal ramadhan@gmail'], 'Memakai nama asli dan penulisannya benar.', 'Alamat surel tidak boleh memuat spasi, dan harus ada domain lengkapnya.')),
    langkah('Betulkan surelnya',
      alat('Betulkan', 'Surel ini akan dikirim ke guru. Tekan bagian yang perlu dibetulkan.', { rupa: 'email', isi: [
        { t: 'Kepada: ibu.guru@sekolah.sch.id', k: 'Alamat tujuannya sudah benar.' },
        { t: 'Subjek: (kosong)', b: { t: 'Subjek: Tugas Informatika, Fahri, VII-3' }, k: 'Subjek memuat isi, nama, dan kelas.' },
        { t: 'BUK INI TUGASNYA!!!', b: { t: 'Yth. Ibu Guru,\nBerikut saya kirimkan tugas Informatika tentang jaringan.' }, k: 'Huruf besar semua terasa seperti berteriak. Mulai dengan sapaan.' },
        { t: 'Lampiran: tidak ada', b: { t: 'Lampiran: Tugas_Jaringan_Fahri_VII-3.pdf (2 MB)' }, k: 'Lampirannya sering terlupa. Periksa sebelum menekan Kirim.' },
        { t: '(langsung dikirim)', b: { t: 'Terima kasih.\nFahri Maulana, VII-3' }, k: 'Tutup dengan terima kasih dan nama lengkap.' }
      ], misi: { teks: 'Temukan keempat kesalahannya.', hasil: 'Subjek, sapaan, lampiran, dan nama. Sekarang siap dikirim.' } })),
    langkah('CC dan BCC',
      banding(['CC', 'petrol', 'Tembusan yang terlihat semua', 'Contoh: wali kelas ikut tahu'], ['BCC', 'amber', 'Tembusan yang alamatnya tersembunyi', 'Contoh: 30 orang tua yang tidak saling kenal']),
      cek('Pengumuman untuk 32 orang tua tanpa membocorkan alamat mereka memakai…', ['BCC', 'CC', 'Balas ke semua'], 'Tiap penerima tidak melihat alamat yang lain.', 'Mana yang menyembunyikan alamat penerima lain?')),
    langkah('Ukuran lampiran',
      teks('Banyak layanan membatasi lampiran sampai **25 MB**. Kalau lebih, simpan di penyimpanan awan, lalu kirim tautannya.'),
      contoh('Berapa foto yang muat?', 'Batas lampiran 25 MB. Sudah ada dokumen 4 MB. Tiap foto 3,5 MB. Berapa foto lagi yang muat?', [
        ['sisa = batas − yang sudah ada', 'sisa = 25 MB − 4 MB = 21 MB'], ['banyak foto = sisa / ukuran satu foto', 'banyak foto = 21 / 3,5 = 6 foto']
      ], 'Muat 6 foto lagi'),
      cekAngka('Batasnya 25 MB. Tiap berkas 5 MB, dan sudah ada 10 MB. Berapa berkas lagi yang muat?', 3, 'berkas', '15 / 5 = 3 berkas.', 'Hitung dulu sisa tempatnya.', 'sisa = 25 MB − 10 MB = 15 MB\nbanyak berkas = 15 / 5 = 3 berkas')),
    langkah('Balas atau balas semua?',
      teks('**Balas** hanya ke pengirimnya. **Balas ke semua** ke semua penerima. **Teruskan** mengirim surel itu ke orang lain.'),
      awas('Surel tak dikenal yang meminta sandi atau membawa lampiran aneh jangan dibuka. Laporkan sebagai spam.')),
    langkah('Ringkasan',
      catat('Subjek memuat isi, nama, dan kelas.', 'Mulai dengan sapaan, tutup dengan terima kasih dan nama.', '**CC** terlihat semua, **BCC** tersembunyi.', 'Periksa lampiran sebelum mengirim. Batasnya biasanya 25 MB.'))
  ],
  latihan: [
    pg('p9a', 1, 'Pada aulia.sari@sekolahku.sch.id, domainnya adalah…', ['sekolahku.sch.id', 'aulia.sari', '@', 'aulia'], 'Domain ada sesudah tanda @.'),
    pg('p9b', 1, 'Subjek yang paling jelas…', ['Izin sakit, Rizki, VII-3', 'Pak', 'PENTING!!!', 'Halo'], 'Penerima langsung tahu isi dan pengirimnya.'),
    pasang('p9c', 1, 'Pasangkan dengan artinya.', [['CC', 'tembusan yang terlihat'], ['BCC', 'tembusan yang tersembunyi'], ['Teruskan', 'mengirim surel itu ke orang lain']], 'Huruf B di BCC dari kata blind, artinya tidak terlihat.'),
    bs('p9d', 1, 'Menulis dengan huruf besar semua membuat surel lebih sopan.', false, 'Pembaca merasa dibentak.'),
    urut('p9e', 1, 'Urutkan bagian isi surel.', ['Sapaan', 'Maksud surel', 'Ucapan terima kasih', 'Nama lengkap dan kelas'], 'Sapa dulu, sampaikan, lalu tutup dengan sopan.'),
    isi('p9f', 1, 'Batas lampiran 25 MB. Tiap foto 2,5 MB. Berapa foto yang muat?', 10, 'foto', [], 'banyak foto = 25 / 2,5 = 10 foto'),
    semua('p9g', 2, 'Pilih semua yang diperiksa sebelum menekan Kirim.', ['Alamat tujuan', 'Lampiran', 'Subjek'], ['Cuaca', 'Warna keyboard'], 'Tiga hal itu yang paling sering salah atau terlupa.'),
    pg('p9h', 2, 'Kamu menerima surel untuk 40 orang, dan jawabanmu hanya perlu dibaca pengirimnya. Tekan…', ['Balas', 'Balas ke semua', 'Teruskan', 'Hapus'], 'Balas ke semua akan mengganggu 39 orang lain.'),
    isi('p9i', 2, 'Lampiran berisi dokumen 3 MB, video 14 MB, dan foto 5 MB. Berapa MB lagi sampai batas 25 MB?', 3, 'MB', [], 'terpakai = 3 MB + 14 MB + 5 MB = 22 MB\nsisa = 25 MB − 22 MB = 3 MB'),
    pg('p9j', 2, 'Video tugas berukuran 180 MB. Cara mengirimnya…', ['Menyimpannya di penyimpanan awan dan mengirim tautannya', 'Melampirkannya langsung', 'Memotong subjeknya', 'Mengirim tanpa keterangan'], 'Ukurannya jauh di atas 25 MB.'),
    pg('p9k', 3, 'Surel dari "admin@sekolahku-sch-id.top" meminta sandi akun belajarmu. Kesimpulannya…', ['Palsu, domainnya bukan milik sekolah', 'Asli, karena ada kata admin', 'Asli, karena menyebut sekolah', 'Boleh dijawab separuh'], 'Domain sekolah berakhiran .sch.id. Yang ini berakhiran .top, dan admin tidak pernah meminta sandi.'),
    baru('p9l', 1, r => { const m = pilih(r, [2, 2.5, 5, 12.5]), b = pilih(r, [10, 20, 25].filter(x => Number.isInteger(x / m))); return isi('p9l', 1, `Batas lampiran ${b} MB. Tiap berkas ${angka(m)} MB. Berapa berkas yang muat?`, b / m, 'berkas', [], `banyak berkas = ${b} / ${angka(m)} = ${b / m} berkas`); }),
    baru('p9m', 2, r => { const n = r(2, 5), m = pilih(r, [2, 3, 4]), a = 25 - n * m; return isi('p9m', 2, `Batas lampiran 25 MB, sudah terpakai ${a} MB. Tiap foto ${m} MB. Berapa foto lagi yang muat?`, n, 'foto', [], `sisa = 25 MB − ${a} MB = ${n * m} MB\nbanyak foto = ${n * m} / ${m} = ${n} foto`); }),
    baru('p9n', 3, r => { const n = r(2, 4), m = pilih(r, [8, 9, 12]), J = n * m + 25; return isi('p9n', 3, `Lampirannya ${J} MB, batasnya 25 MB. Tiap video ${m} MB. Paling sedikit berapa video yang harus dikeluarkan?`, n, 'video', [], `kelebihan = ${J} MB − 25 MB = ${n * m} MB\nyang dikeluarkan = ${n * m} / ${m} = ${n} video`); })
  ]
};

// ═══ Pertemuan 10 ═══
const P10 = {
  menit: 14, tujuan: ['Mengenal jenis jaringan dan alatnya', 'Menghitung lama mengunduh dari kecepatan internet'],
  langkah: [
    langkah('Wi-Fi nyala, internet mati',
      bicara(['box', 'Wi-Fi-ku penuh, tetapi situsnya tidak terbuka!', 'kaget'], ['bot', 'Wi-Fi hanya sampai ke router. Dari router ke luar, itu urusan lain.']),
      cek('Wi-Fi menghubungkan HP-mu dengan…', ['Router di dekatmu', 'Satelit langsung', 'Semua situs sekaligus'], 'Router yang meneruskannya ke internet.', 'Alat apa yang memancarkan Wi-Fi di rumah atau di sekolah?')),
    langkah('Kecil sampai sedunia',
      tabel([['Jaringan', 'Luasnya', 'Contoh'], ['PAN', 'di sekitar badan', 'HP dan earbud'], ['LAN', 'satu ruangan atau gedung', 'lab komputer'], ['MAN', 'satu kota', 'kantor cabang sekota'], ['WAN', 'antarkota sampai dunia', 'internet']]),
      cek('Komputer lab sekolah yang saling terhubung termasuk…', ['LAN', 'PAN', 'WAN'], 'Masih dalam satu gedung.', 'Seberapa jauh jarak antarkomputernya?')),
    langkah('Alat dan alamat',
      tabel([['Alat', 'Tugasnya'], ['Router', 'menghubungkan jaringan ke internet'], ['Switch', 'menghubungkan komputer dalam satu jaringan'], ['Modem', 'mengubah sinyal dari penyedia internet'], ['Access point', 'memancarkan Wi-Fi']]),
      teks('Tiap perangkat punya **alamat IP**, misalnya 192.168.1.24. Tiap bagiannya bernilai 0 sampai 255. Alamat itu dipakai supaya data sampai ke perangkat yang tepat.')),
    langkah('Klien dan server',
      teks('HP-mu yang **meminta** halaman disebut **klien**. Komputer yang **menyediakan** halaman disebut **server**. Halamannya dipecah menjadi **paket** kecil, dikirim, lalu disusun lagi di HP-mu.'),
      cek('Mengapa datanya dipecah menjadi paket?', ['Kalau satu hilang, cukup paket itu yang dikirim ulang', 'Supaya ukurannya bertambah', 'Supaya tidak bisa dibuka'], 'Tidak perlu mengulang semuanya dari awal.', 'Bayangkan mengirim 100 halaman, dan halaman 7 hilang.')),
    langkah('Mengapa 50 Mbps bukan 50 MB?',
      teks('Kecepatan internet ditulis dalam mega**bit** per detik (Mbps), sedangkan ukuran berkas dalam mega**byte** (MB). Satu byte berisi 8 bit.'),
      rumus('kecepatan (MB/s) = kecepatan (Mbps) / 8'), rumus('waktu unduh = ukuran berkas / kecepatan (MB/s)'),
      contoh('Mengunduh video', 'Kecepatan internetnya 40 Mbps. Berapa lama mengunduh video 150 MB?', [
        ['kecepatan (MB/s) = kecepatan (Mbps) / 8', 'kecepatan = 40 / 8 = 5 MB/s'], ['waktu unduh = ukuran berkas / kecepatan (MB/s)', 'waktu unduh = 150 / 5 = 30 detik']
      ], 'Sekitar 30 detik'),
      cekAngka('Kecepatan 80 Mbps. Berapa MB/s?', 10, 'MB/s', '80 / 8 = 10 MB/s.', 'Satu byte berisi 8 bit.', 'kecepatan = 80 / 8 = 10 MB/s')),
    langkah('Kirim paketnya',
      alat('KirimPaket', 'Atur ukuran berkas dan kecepatannya, lalu tekan Unduh. Animasinya dipercepat.', { misi: { teks: 'Unduh berkas 100 MB dalam waktu paling lama 16 detik.', hasil: 'Perlu paling sedikit 50 Mbps, yaitu 6,25 MB/s.' } })),
    langkah('Dipakai bersama',
      rumus('kecepatan tiap perangkat = kecepatan / banyak perangkat'),
      cekAngka('Internet sekolah 100 Mbps dipakai 25 komputer bersamaan. Berapa Mbps tiap komputer?', 4, 'Mbps', '100 / 25 = 4 Mbps.', 'Kecepatannya dibagi rata.', 'kecepatan tiap komputer = 100 / 25 = 4 Mbps')),
    langkah('Ringkasan',
      catat('PAN, LAN, MAN, WAN: dari sekitar badan sampai sedunia.', '**Router** menghubungkan jaringan ke internet.', '**Klien** meminta, **server** menyediakan.', '**MB/s = Mbps / 8**', '**waktu unduh = ukuran berkas / kecepatan (MB/s)**'))
  ],
  latihan: [
    pasang('p10a', 1, 'Pasangkan contoh dengan jaringannya.', [['Jam pintar dan HP', 'PAN'], ['Komputer satu lab', 'LAN'], ['Internet', 'WAN']], 'Dilihat dari luasnya.'),
    pg('p10b', 1, 'Alat yang menghubungkan jaringan rumah ke internet…', ['Router', 'Monitor', 'Flash disk', 'Keyboard'], 'Router meneruskan data dari jaringan rumah ke luar dan sebaliknya.'),
    isi('p10c', 1, 'Kecepatan 24 Mbps sama dengan berapa MB/s?', 3, 'MB/s', [], 'kecepatan = 24 / 8 = 3 MB/s'),
    bs('p10d', 1, 'HP yang membuka situs sekolah berperan sebagai server.', false, 'HP meminta halaman, jadi berperan sebagai klien.'),
    pg('p10e', 1, 'Alamat IP yang penulisannya mungkin benar…', ['192.168.10.7', '192.168.300.7', '192.168.10', '192-168-10-7'], 'Ada empat bagian, dan tiap bagian bernilai 0 sampai 255.'),
    isi('p10f', 2, 'Berkas 90 MB diunduh dengan kecepatan 3 MB/s. Berapa detik?', 30, 'detik', [], 'waktu unduh = 90 / 3 = 30 detik'),
    isi('p10g', 2, 'Kecepatan 32 Mbps. Berapa detik untuk mengunduh 60 MB?', 15, 'detik', [], 'kecepatan = 32 / 8 = 4 MB/s\nwaktu unduh = 60 / 4 = 15 detik'),
    urut('p10h', 2, 'Urutkan perjalanan saat kamu membuka situs.', ['HP mengirim permintaan', 'Router meneruskannya ke internet', 'Server mengirim halaman dalam paket', 'HP menyusun paketnya menjadi halaman'], 'Klien meminta, server menjawab.'),
    pg('p10i', 2, 'Semua komputer lab saling terhubung, tetapi tidak ada yang bisa membuka internet. Yang diperiksa…', ['Router atau modem', 'Keyboard tiap komputer', 'Ukuran monitor', 'Flash disk'], 'Jaringan dalam labnya baik. Yang putus sambungan ke luar.'),
    semua('p10j', 2, 'Pilih semua yang membuat unduhan terasa lambat.', ['Banyak orang memakai bersamaan', 'Jauh dari pemancar Wi-Fi', 'Berkasnya sangat besar'], ['Layarnya kotor', 'Nama berkasnya panjang'], 'Kecepatannya terbagi, sinyalnya lemah, atau datanya memang banyak.'),
    isi('p10k', 3, 'Internet 80 Mbps dipakai rata oleh 10 komputer. Berapa detik tiap komputer mengunduh berkas 12 MB?', 12, 'detik', [], 'kecepatan tiap komputer = 80 / 10 = 8 Mbps\nkecepatan = 8 / 8 = 1 MB/s\nwaktu unduh = 12 / 1 = 12 detik'),
    baru('p10l', 1, r => { const v = r(2, 15); return isi('p10l', 1, `Kecepatan ${v * 8} Mbps sama dengan berapa MB/s?`, v, 'MB/s', [], `kecepatan = ${v * 8} / 8 = ${v} MB/s`); }),
    baru('p10m', 2, r => { const v = r(2, 8), t = pilih(r, [10, 12, 15, 20, 30]); return isi('p10m', 2, `Kecepatan ${v * 8} Mbps. Berapa detik untuk mengunduh ${v * t} MB?`, t, 'detik', [], `kecepatan = ${v * 8} / 8 = ${v} MB/s\nwaktu unduh = ${v * t} / ${v} = ${t} detik`); }),
    baru('p10n', 3, r => { const t = pilih(r, [10, 20, 25]), v = r(2, 6); return isi('p10n', 3, `Berkas ${v * t} MB harus selesai diunduh dalam ${t} detik. Berapa Mbps kecepatan paling sedikit?`, v * 8, 'Mbps', [], `kecepatan = ${v * t} / ${t} = ${v} MB/s\n${v} × 8 = ${v * 8} Mbps`); })
  ]
};

// ═══ Pertemuan 11 ═══
const P11 = {
  menit: 15, tujuan: ['Mengubah bilangan biner ke desimal dan sebaliknya', 'Membaca huruf dari kode ASCII'],
  langkah: [
    langkah('Hanya nyala dan mati',
      bicara(['box', 'Bot, kamu bisa berhitung sampai jutaan. Jarimu berapa?', 'senang'], ['bot', 'Aku hanya punya sakelar: nyala atau mati.', 'biasa']),
      cek('Mengapa komputer memakai dua angka saja?', ['Rangkaiannya punya dua keadaan, ada arus atau tidak', 'Komputer malas menghitung', 'Angka 2 sampai 9 terlalu besar'], 'Ada arus ditulis 1, tidak ada arus ditulis 0.', 'Sebuah sakelar lampu punya berapa keadaan?')),
    langkah('Bit dan byte',
      teks('Satu angka biner disebut **bit**. Delapan bit disebut **byte**. Nilai tempatnya bukan satuan, puluhan, ratusan, melainkan selalu **dua kali lipat** dari kanan.'),
      tabel([['Tempat', 128, 64, 32, 16, 8, 4, 2, 1], ['Contoh', 0, 0, 0, 1, 0, 1, 1, 0]]),
      cek('Berapa nilai contoh 00010110 itu?', ['22', '10110', '3'], '16 + 4 + 2 = 22.', 'Jumlahkan nilai tempat yang angkanya 1.')),
    langkah('Biner ke desimal',
      rumus('desimal = jumlah nilai tempat yang angkanya 1'),
      contoh('Membaca 01100101', 'Berapa nilai desimal dari biner 01100101?', [
        ['cari tempat yang angkanya 1', 'yang bernilai 1 ada di tempat 64, 32, 4, dan 1'], ['desimal = jumlah nilai tempat yang angkanya 1', 'desimal = 64 + 32 + 4 + 1 = 101']
      ], '01100101 bernilai 101'),
      cekAngka('Berapa desimal dari 00101001?', 41, '', '32 + 8 + 1 = 41.', 'Tulis 128, 64, 32, 16, 8, 4, 2, 1 di atas angkanya.', 'desimal = 32 + 8 + 1 = 41')),
    langkah('Delapan lampu',
      alat('LampuBiner', 'Tekan lampunya. Lampu yang nyala dijumlahkan.', { misi: { teks: 'Buat 5, lalu 19, lalu 65.', hasil: '65 dibaca komputer sebagai huruf A.' } })),
    langkah('Desimal ke biner',
      teks('Bagi dengan 2 terus-menerus dan catat **sisanya**. Bacalah sisanya dari **bawah ke atas**.'),
      tabel([['Dibagi 2', 'Hasil', 'Sisa'], ['26', 13, 0], ['13', 6, 1], ['6', 3, 0], ['3', 1, 1], ['1', 0, 1]]),
      contoh('Mengubah 26', 'Ubah desimal 26 menjadi biner.', [
        ['bagi dengan 2, catat hasil dan sisanya', '13 sisa 0, lalu 6 sisa 1, lalu 3 sisa 0, lalu 1 sisa 1, lalu 0 sisa 1', 'Berhenti kalau hasilnya sudah 0.'], ['baca sisanya dari bawah ke atas', 'biner = 11010'], ['periksa kembali', '16 + 8 + 2 = 26']
      ], '26 ditulis 11010'),
      cek('Biner dari 13 adalah…', ['1101', '1011', '1110'], '8 + 4 + 1 = 13.', 'Sisanya: 1, 0, 1, 1. Baca dari bawah ke atas.')),
    langkah('Huruf pun angka',
      teks('**ASCII** adalah kesepakatan nomor untuk huruf dan tanda. Huruf A bernomor 65, dan huruf berikutnya bertambah satu.'),
      tabel([['Huruf', 'A', 'B', 'C', 'D', 'E'], ['Kode', 65, 66, 67, 68, 69]]),
      rumus('kode huruf besar = 64 + urutan huruf dalam abjad'),
      cekAngka('Huruf J urutan ke-10 dalam abjad. Berapa kode ASCII-nya?', 74, '', '64 + 10 = 74.', 'A urutan ke-1 dan kodenya 65.', 'kode J = 64 + 10 = 74')),
    langkah('Memecahkan pesan',
      teks('Pesan 01000001 01000011 01000101 01001000 terdiri dari empat byte, jadi empat huruf.'),
      cek('Nilainya 65, 67, 69, dan 72. Pesannya…', ['ACEH', 'ABCD', 'ACID'], '65 A, 67 C, 69 E, 72 H.', '72 = 64 + 8, jadi huruf ke-8.'),
      ingat('Huruf kecil punya kode sendiri: a bernomor 97. Selisihnya dengan A selalu 32.')),
    langkah('Ringkasan',
      catat('Satu **byte** = 8 **bit**.', 'Nilai tempat biner: 128, 64, 32, 16, 8, 4, 2, 1.', '**desimal = jumlah nilai tempat yang angkanya 1**', 'Desimal ke biner: bagi 2 terus, baca sisanya dari bawah.', '**kode huruf besar = 64 + urutan huruf dalam abjad**'))
  ],
  latihan: [
    isi('p11a', 1, 'Berapa desimal dari 00001101?', 13, '', [], 'desimal = 8 + 4 + 1 = 13'),
    isi('p11b', 1, 'Berapa bit dalam 6 byte?', 48, 'bit', [], 'banyak bit = 6 × 8 = 48 bit'),
    pg('p11c', 1, 'Penulisan yang bukan biner adalah…', ['1021', '1011', '0000', '111'], 'Biner hanya memakai angka 0 dan 1.'),
    isi('p11d', 1, 'Berapa kode ASCII huruf G? Huruf G urutan ke-7.', 71, '', [], 'kode G = 64 + 7 = 71'),
    bs('p11e', 1, 'Nilai tempat biner paling kanan adalah 2.', false, 'Yang paling kanan bernilai 1, lalu 2, 4, 8, dan seterusnya.'),
    isi('p11f', 2, 'Berapa desimal dari 01011010?', 90, '', [], 'desimal = 64 + 16 + 8 + 2 = 90'),
    pg('p11g', 2, 'Biner dari 37 adalah…', ['100101', '101001', '100110', '110101'], '32 + 4 + 1 = 37, jadi yang nyala tempat 32, 4, dan 1.'),
    pg('p11h', 2, 'Kode 83, 77, 80 dibaca…', ['SMP', 'SMA', 'RMP', 'TNP'], '83 = 64 + 19, jadi huruf S\n77 = 64 + 13, jadi huruf M\n80 = 64 + 16, jadi huruf P'),
    urut('p11i', 2, 'Urutkan dari yang nilainya paling kecil.', ['0011', '0101', '0110', '1000'], '0011 bernilai 3, 0101 bernilai 5, 0110 bernilai 6, dan 1000 bernilai 8.'),
    semua('p11j', 2, 'Pilih semua biner yang nilainya ganjil.', ['1001', '0111', '10001'], ['1010', '1100'], 'Angka paling kanannya 1, jadi ada tambahan 1.'),
    isi('p11k', 3, 'Berapa nilai terbesar yang bisa ditulis dengan 6 bit?', 63, '', [], 'semua bit bernilai 1\nnilai = 32 + 16 + 8 + 4 + 2 + 1 = 63'),
    baru('p11l', 1, r => { const n = r(3, 31); return isi('p11l', 1, `Berapa desimal dari ${biner(n, 5)}?`, n, '', [], jumlahBiner(n).includes('+') ? `desimal = ${jumlahBiner(n)} = ${n}` : `Hanya satu angka 1, di tempat ${n}. Jadi nilainya ${n}.`); }),
    baru('p11m', 2, r => { const n = r(1, 26); return isi('p11m', 2, `Huruf ${String.fromCharCode(64 + n)} urutan ke-${n} dalam abjad. Berapa kode ASCII-nya?`, 64 + n, '', [], `kode ${String.fromCharCode(64 + n)} = 64 + ${n} = ${64 + n}`); }),
    baru('p11n', 3, r => { const n = r(65, 90); return pg('p11n', 3, `Byte ${biner(n)} dibaca sebagai huruf…`, [n, n + 1 > 90 ? n - 2 : n + 1, n - 1 < 65 ? n + 2 : n - 1].map(x => String.fromCharCode(x)), `desimal = ${jumlahBiner(n)} = ${n}\n${n} = 64 + ${n - 64}, jadi huruf ke-${n - 64}, yaitu ${String.fromCharCode(n)}.`); })
  ]
};

// ═══ Cek awal dan cek akhir ═══
const cekAwal = [
  soalCek(1, 'a1', 1, 'Mouse termasuk perangkat…', ['Input', 'Output', 'Penyimpanan', 'Proses'], 'Mouse memasukkan perintah ke komputer.'),
  soalCek(1, 'a2', 2, 'Tempat menaruh data sementara selama komputer menyala…', ['RAM', 'SSD', 'Monitor', 'Flash disk'], 'Isi RAM hilang saat komputer dimatikan.'),
  soalCek(2, 'a3', 1, 'Berkas presentasi biasanya berekstensi…', ['.pptx', '.jpg', '.mp3', '.xlsx'], '.pptx dibuka dengan aplikasi presentasi.'),
  soalCek(2, 'a4', 2, 'Sisa 2 GB (1 GB = 1.024 MB), tiap berkas 64 MB. Yang muat…', ['32 berkas', '128 berkas', '16 berkas', '66 berkas'], '2 GB = 2 × 1.024 MB = 2.048 MB\nbanyak berkas = 2.048 / 64 = 32 berkas'),
  soalCek(3, 'a5', 1, 'Tombol untuk menyimpan dokumen…', ['Ctrl+S', 'Ctrl+C', 'Ctrl+V', 'Ctrl+Z'], 'S dari save.'),
  soalCek(3, 'a6', 2, 'Mengetik 210 kata dalam 7 menit. Kecepatannya…', ['30 kata/menit', '217 kata/menit', '203 kata/menit', '21 kata/menit'], 'kecepatan = 210 / 7 = 30 kata/menit'),
  soalCek(4, 'a7', 1, 'Supaya gambar tidak gepeng, tarik dari…', ['Sudut', 'Sisi atas', 'Sisi kiri', 'Tengah'], 'Lebar dan tingginya berubah bersama.'),
  soalCek(4, 'a8', 2, 'Gambar 12 cm × 9 cm dijadikan lebar 8 cm. Tingginya…', ['6 cm', '5 cm', '9 cm', '4 cm'], 'tinggi baru = 8 / 12 × 9 cm = 6 cm'),
  soalCek(5, 'a9', 1, 'Kop surat memuat…', ['Nama dan alamat pengirim', 'Isi undangan', 'Tanda tangan', 'Salam penutup'], 'Kop menunjukkan dari mana surat itu.'),
  soalCek(5, 'a10', 2, 'Lebar kertas 21 cm, margin kiri 3 cm, kanan 3 cm. Lebar tulisannya…', ['15 cm', '18 cm', '27 cm', '12 cm'], 'lebar tulisan = 21 cm − 3 cm − 3 cm = 15 cm'),
  soalCek(6, 'a11', 1, 'Tombol untuk memulai presentasi dari slide pertama…', ['F5', 'Esc', 'F2', 'Tab'], 'F5 memulai dari awal, Esc keluar.'),
  soalCek(6, 'a12', 2, 'Waktu bicara 14 menit untuk 7 slide. Tiap slide…', ['2 menit', '7 menit', '21 menit', '0,5 menit'], 'waktu tiap slide = 14 / 7 = 2 menit'),
  soalCek(7, 'a13', 1, 'Perpindahan dari slide 1 ke slide 2 disebut…', ['Transisi', 'Animasi', 'Tema', 'Kontras'], 'Animasi terjadi di dalam slide.'),
  soalCek(7, 'a14', 2, 'Ada 18 animasi, masing-masing 1,5 detik. Seluruhnya…', ['27 detik', '19,5 detik', '12 detik', '36 detik'], 'waktu efek = 18 × 1,5 detik = 27 detik'),
  soalCek(8, 'a15', 1, 'Situs milik pemerintah Indonesia berakhiran…', ['.go.id', '.com', '.sch.id', '.xyz'], '.go.id hanya untuk lembaga pemerintah.'),
  soalCek(8, 'a16', 2, 'Pemilik situs bank.contoh.co.id.bonus-hari-ini.top/isi adalah…', ['bonus-hari-ini.top', 'bank.contoh.co.id', 'isi', 'co.id'], 'Yang tepat sebelum garis miring pertama.'),
  soalCek(9, 'a17', 1, 'Alamat penerima lain tidak terlihat kalau memakai…', ['BCC', 'CC', 'Subjek', 'Lampiran'], 'B dari blind, artinya tidak terlihat.'),
  soalCek(9, 'a18', 2, 'Batas lampiran 25 MB, terpakai 13 MB. Foto 4 MB yang masih muat…', ['3 foto', '6 foto', '4 foto', '2 foto'], 'sisa = 25 MB − 13 MB = 12 MB\nbanyak foto = 12 / 4 = 3 foto'),
  soalCek(10, 'a19', 1, 'Jaringan di dalam satu lab komputer disebut…', ['LAN', 'WAN', 'PAN', 'MAN'], 'LAN meliputi satu ruangan atau gedung.'),
  soalCek(10, 'a20', 2, 'Kecepatan 56 Mbps sama dengan…', ['7 MB/s', '56 MB/s', '448 MB/s', '8 MB/s'], 'kecepatan = 56 / 8 = 7 MB/s'),
  soalCek(11, 'a21', 1, 'Satu byte sama dengan…', ['8 bit', '2 bit', '10 bit', '1.024 bit'], 'Delapan bit membentuk satu byte.'),
  soalCek(11, 'a22', 2, 'Biner 10011 bernilai…', ['19', '11', '25', '3'], 'desimal = 16 + 2 + 1 = 19')
];
const cekAkhir = [
  soalCek(1, 'b1', 1, 'Pengeras suara termasuk perangkat…', ['Output', 'Input', 'Penyimpanan', 'Proses'], 'Pengeras suara mengeluarkan hasil berupa bunyi.'),
  soalCek(1, 'b2', 2, 'Tempat menyimpan berkas yang tetap ada walaupun komputer dimatikan…', ['SSD', 'RAM', 'Prosesor', 'Keyboard'], 'SSD menyimpan data secara tetap.'),
  soalCek(2, 'b3', 1, 'Berkas lembar kerja biasanya berekstensi…', ['.xlsx', '.docx', '.mp4', '.png'], '.xlsx dibuka dengan aplikasi lembar kerja.'),
  soalCek(2, 'b4', 2, 'Sisa 4 GB (1 GB = 1.024 MB), tiap berkas 128 MB. Yang muat…', ['32 berkas', '64 berkas', '8 berkas', '132 berkas'], '4 GB = 4 × 1.024 MB = 4.096 MB\nbanyak berkas = 4.096 / 128 = 32 berkas'),
  soalCek(3, 'b5', 1, 'Tombol untuk membatalkan perubahan terakhir…', ['Ctrl+Z', 'Ctrl+S', 'Ctrl+B', 'Ctrl+P'], 'Ctrl+Z mengembalikan keadaan sebelumnya.'),
  soalCek(3, 'b6', 2, 'Mengetik 216 kata dalam 8 menit. Kecepatannya…', ['27 kata/menit', '224 kata/menit', '208 kata/menit', '28 kata/menit'], 'kecepatan = 216 / 8 = 27 kata/menit'),
  soalCek(4, 'b7', 1, 'Urutan langkah kerja paling rapi ditulis sebagai…', ['Daftar bernomor', 'Gambar', 'Catatan kaki', 'Kop surat'], 'Nomor menunjukkan urutannya.'),
  soalCek(4, 'b8', 2, 'Gambar 15 cm × 10 cm dijadikan lebar 9 cm. Tingginya…', ['6 cm', '4 cm', '10 cm', '7 cm'], 'tinggi baru = 9 / 15 × 10 cm = 6 cm'),
  soalCek(5, 'b9', 1, 'Bagian paling bawah surat resmi…', ['Tanda tangan dan nama', 'Kop surat', 'Nomor surat', 'Salam pembuka'], 'Yang bertanggung jawab menandatangani di bawah.'),
  soalCek(5, 'b10', 2, 'Lebar kertas 21 cm, margin kiri 4 cm, kanan 2 cm. Lebar tulisannya…', ['15 cm', '17 cm', '19 cm', '13 cm'], 'lebar tulisan = 21 cm − 4 cm − 2 cm = 15 cm'),
  soalCek(6, 'b11', 1, 'Isi slide yang baik berupa…', ['Kata kunci', 'Seluruh isi laporan', 'Kalimat sepanjang mungkin', 'Daftar hadir'], 'Penjelasan lengkapnya diucapkan.'),
  soalCek(6, 'b12', 2, 'Waktu bicara 15 menit untuk 6 slide. Tiap slide…', ['2,5 menit', '9 menit', '21 menit', '3 menit'], 'waktu tiap slide = 15 / 6 = 2,5 menit'),
  soalCek(7, 'b13', 1, 'Beda terang antara tulisan dan latarnya disebut…', ['Kontras', 'Transisi', 'Margin', 'Resolusi'], 'Kontras yang besar mudah dibaca.'),
  soalCek(7, 'b14', 2, 'Ada 14 animasi, masing-masing 2,5 detik. Seluruhnya…', ['35 detik', '16,5 detik', '28 detik', '40 detik'], 'waktu efek = 14 × 2,5 detik = 35 detik'),
  soalCek(8, 'b15', 1, 'Situs milik sekolah di Indonesia berakhiran…', ['.sch.id', '.go.id', '.top', '.com'], '.sch.id untuk sekolah.'),
  soalCek(8, 'b16', 2, 'Pemilik situs paket.contoh.go.id.cek-resi-kilat.site/data adalah…', ['cek-resi-kilat.site', 'paket.contoh.go.id', 'data', 'go.id'], 'Yang tepat sebelum garis miring pertama.'),
  soalCek(9, 'b17', 1, 'Wali kelas ikut menerima surel, dan semua boleh tahu. Pakai…', ['CC', 'BCC', 'Spam', 'Draf'], 'CC adalah tembusan yang terlihat.'),
  soalCek(9, 'b18', 2, 'Batas lampiran 25 MB, terpakai 10 MB. Foto 3 MB yang masih muat…', ['5 foto', '8 foto', '3 foto', '12 foto'], 'sisa = 25 MB − 10 MB = 15 MB\nbanyak foto = 15 / 3 = 5 foto'),
  soalCek(10, 'b19', 1, 'HP yang terhubung ke earbud lewat Bluetooth termasuk…', ['PAN', 'LAN', 'MAN', 'WAN'], 'PAN meliputi jarak di sekitar badan.'),
  soalCek(10, 'b20', 2, 'Kecepatan 72 Mbps sama dengan…', ['9 MB/s', '72 MB/s', '576 MB/s', '8 MB/s'], 'kecepatan = 72 / 8 = 9 MB/s'),
  soalCek(11, 'b21', 1, 'Angka yang dipakai dalam biner…', ['0 dan 1', '1 dan 2', '0 sampai 9', '0 sampai 8'], 'Biner hanya punya dua angka.'),
  soalCek(11, 'b22', 2, 'Biner 11100 bernilai…', ['28', '12', '14', '3'], 'desimal = 16 + 8 + 4 = 28')
];

const kartu = [
  ['Input, proses, output', 'Memasukkan data, mengolahnya, lalu menampilkan hasilnya.'],
  ['RAM dan SSD', 'RAM sementara, isinya hilang saat dimatikan. SSD menyimpan tetap.'],
  ['Perangkat lunak', 'Program. Sistem operasi mengatur komputer, aplikasi mengerjakan tugas tertentu.'],
  ['Ekstensi berkas', '.docx dokumen, .xlsx lembar kerja, .pptx presentasi, .jpg foto.'],
  ['Ctrl+C, Ctrl+X, Ctrl+V', 'Salin, potong, tempel.'],
  ['KB, MB, GB', '1 MB = 1.024 KB. 1 GB = 1.024 MB.'],
  ['Kapan menekan Enter', 'Hanya saat memulai paragraf baru.'],
  ['Simpan dan Simpan Sebagai', 'Simpan memperbarui berkas yang sama. Simpan Sebagai membuat berkas baru.'],
  ['Gambar tidak gepeng', 'Tarik dari sudutnya. Tinggi baru = lebar baru / lebar lama × tinggi lama.'],
  ['Lebar tulisan', 'Lebar kertas − margin kiri − margin kanan. A4 lebarnya 21 cm.'],
  ['Urutan surat resmi', 'Kop, nomor dan hal, tujuan, salam, isi, penutup, tanda tangan.'],
  ['Aturan 6 × 6', 'Paling banyak 6 baris dan 6 kata tiap baris.'],
  ['Huruf di slide', 'Judul minimal 36 pt, isi minimal 24 pt.'],
  ['Transisi dan animasi', 'Transisi antarslide, animasi di dalam slide.'],
  ['Kontras', 'Beda terang tulisan dan latar. Makin besar, makin mudah dibaca.'],
  ['Domain', 'Pemilik situs. Letaknya tepat sebelum garis miring pertama.'],
  ['Arti https', 'Datanya tersandi di perjalanan. Belum tentu pemiliknya jujur.'],
  ['CC dan BCC', 'CC terlihat semua penerima, BCC tersembunyi.'],
  ['PAN, LAN, MAN, WAN', 'Sekitar badan, satu gedung, satu kota, sedunia.'],
  ['Klien dan server', 'Klien meminta, server menyediakan.'],
  ['Mbps ke MB/s', 'Bagi 8. Contoh: 40 Mbps = 5 MB/s.'],
  ['Nilai tempat biner', '128, 64, 32, 16, 8, 4, 2, 1.'],
  ['Desimal ke biner', 'Bagi 2 terus, lalu baca sisanya dari bawah ke atas.'],
  ['ASCII huruf besar', 'A = 65. Kode = 64 + urutan huruf dalam abjad.']
];

const tanya = [
  { tanya: 'Laptopku lambat. Tambah RAM atau SSD?', alur: [
    { bot: 'Lambatnya saat banyak aplikasi terbuka, atau saat baru dinyalakan?', opsi: ['Banyak aplikasi terbuka', 'Baru dinyalakan'], ya: 'Meja kerjanya kurang luas. RAM yang menolong.', tidak: 'Mengambil data dari penyimpanan yang lama. SSD yang menolong.' },
    { bot: 'Sebelum membeli, yang bisa dicoba gratis…', opsi: ['Menutup aplikasi yang tidak dipakai', 'Mematikan monitor'], ya: 'Sering kali sudah cukup.', tidak: 'Monitor tidak memengaruhi kecepatan mengolah.' }
  ], tutup: 'RAM untuk banyak aplikasi sekaligus, SSD untuk menyalakan dan membuka berkas lebih cepat.' },
  { tanya: 'Kenapa flash disk 16 GB terbaca 14,9 GB?', alur: [
    { bot: 'Pabriknya menghitung 1 GB = 1.000 MB. Komputer menghitung…', opsi: ['1.024 MB', '1.000 MB juga'], ya: 'Cara menghitungnya berbeda.', tidak: 'Komputer memakai kelipatan 2, jadi 1.024.' },
    { bot: 'Jadi datanya hilang?', opsi: ['Tidak', 'Ya'], ya: 'Tempatnya sama, hanya satuannya berbeda.', tidak: 'Tenang, tempatnya tetap sama.' }
  ], tutup: 'Tempatnya tidak berkurang. Pabrik dan komputer memakai ukuran GB yang sedikit berbeda.' },
  { tanya: 'Kenapa susunan dokumenku berantakan di komputer lain?', alur: [
    { bot: 'Jenis huruf yang kamu pakai ada di komputer itu?', opsi: ['Belum tentu', 'Pasti ada'], ya: 'Kalau tidak ada, diganti huruf lain, dan barisnya bergeser.', tidak: 'Huruf hiasan dari internet biasanya tidak ada di komputer lain.' },
    { bot: 'Supaya susunannya tetap, kirim sebagai…', opsi: ['PDF', 'DOCX'], ya: 'Hurufnya ikut tersimpan di dalamnya.', tidak: 'DOCX bagus untuk diedit, PDF bagus untuk dibaca.' }
  ], tutup: 'Simpan Sebagai PDF kalau hanya untuk dibaca atau dicetak.' },
  { tanya: 'Berapa kata yang ideal di satu slide?', alur: [
    { bot: 'Penonton bisa membaca panjang sambil mendengarkanmu?', opsi: ['Sulit', 'Mudah'], ya: 'Mereka akan memilih salah satu.', tidak: 'Coba baca berita sambil mendengarkan temanmu bercerita.' },
    { bot: 'Jadi slide sebaiknya berisi…', opsi: ['Kata kunci', 'Paragraf'], ya: 'Paling banyak sekitar 36 kata.', tidak: 'Paragrafnya simpan di catatanmu.' }
  ], tutup: 'Paling banyak 6 baris × 6 kata. Lebih sedikit biasanya lebih baik.' },
  { tanya: 'Ada gemboknya, berarti situsnya aman?', alur: [
    { bot: 'https menjaga datamu saat…', opsi: ['Di perjalanan', 'Sesudah sampai'], ya: 'Orang di tengah jalan tidak bisa membacanya.', tidak: 'Sesudah sampai, pemilik situs bisa membacanya.' },
    { bot: 'Kalau pemilik situsnya penipu?', opsi: ['Datanya sampai ke penipu', 'Datanya hilang'], ya: 'Tersandi rapi, lalu sampai ke tangan yang salah.', tidak: 'Justru sampai dengan selamat ke penipunya.' }
  ], tutup: 'Baca domainnya dulu, baru lihat https-nya. Keduanya perlu.' },
  { tanya: 'Kenapa Mbps harus dibagi 8?', alur: [
    { bot: 'Huruf b kecil di Mbps artinya…', opsi: ['Bit', 'Byte'], ya: 'Sedangkan B besar di MB artinya byte.', tidak: 'Yang kecil bit, yang besar byte.' },
    { bot: 'Satu byte berisi berapa bit?', opsi: ['8', '10'], ya: 'Karena itu dibagi 8.', tidak: 'Ingat delapan lampu biner: delapan.' }
  ], tutup: 'Internet dihitung dalam bit, berkas dalam byte. Bagi 8 supaya satuannya sama.' },
  { tanya: 'Kenapa sisanya dibaca dari bawah?', alur: [
    { bot: 'Sisa pertama saat membagi 2 menunjukkan ganjil atau genap. Itu tempat bernilai…', opsi: ['1', '128'], ya: 'Tempat paling kanan.', tidak: 'Ganjil atau genap ditentukan oleh satuannya.' },
    { bot: 'Jadi sisa yang ditemukan pertama ditulis paling…', opsi: ['Kanan', 'Kiri'], ya: 'Yang terakhir ditemukan menjadi paling kiri.', tidak: 'Tempat bernilai 1 ada di paling kanan.' }
  ], tutup: 'Sisa pertama adalah tempat paling kanan. Karena itu bacanya dari bawah ke atas.' },
  { tanya: 'Emoji juga punya kode angka?', alur: [
    { bot: 'ASCII hanya punya 128 tanda. Cukup untuk huruf Arab, Cina, dan emoji?', opsi: ['Tidak cukup', 'Cukup'], ya: 'Karena itu dibuat daftar yang lebih besar, namanya Unicode.', tidak: 'Huruf Cina saja sudah puluhan ribu.' },
    { bot: 'Di Unicode, huruf A tetap bernomor…', opsi: ['65', '1'], ya: 'Nomor ASCII dipakai lagi di sana.', tidak: 'Nomor lama dipertahankan supaya tulisan lama tetap terbaca.' }
  ], tutup: 'Punya. Daftarnya bernama Unicode, dan 128 nomor pertamanya sama dengan ASCII.' }
];

export default {
  id: 'inf7-5', pertemuan: [P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11], cekAwal, cekAkhir, kartu, tanya,
  alat: { RakitKomputer, Pilah, PohonFolder, Betulkan, Margin, SusunSurat, TandaBahaya, KirimPaket, LampuBiner }
};
