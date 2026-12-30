// Bantuan di rumah untuk orang tua: satu pertanyaan ringan dari topik yang sedang dipelajari, lengkap dengan jawabannya.
// Orang tua tidak perlu hafal pelajarannya. {n} diganti nama panggilan anaknya.
import { cariTopik } from './topik';

export const RUMAH = {
  ilmiah: [
    ['Minta {n} mengukur panjang meja makan, lalu menyebutkan satuannya.', 'Yang dicari: angka beserta satuannya, misalnya 120 cm. Matanya harus tegak lurus di atas garis skala.'],
    ['Tanyakan kenapa dua orang yang mengukur benda yang sama bisa mendapat angka sedikit berbeda.', 'Cara membaca skala dan ketelitian alatnya berbeda. Karena itu pengukuran perlu diulang.'],
    ['Minta {n} merancang cara menguji: tanaman yang disiram atau yang tidak, mana yang lebih cepat layu?', 'Jawaban yang baik: hanya airnya yang dibedakan. Pot, tanah, dan tempatnya sama.']
  ],
  zat: [
    ['Masukkan es batu ke segelas air. Tanyakan kenapa es terapung.', 'Massa jenis es 0,92 g/cm³, lebih kecil daripada air yang 1 g/cm³.'],
    ['Bagian luar gelas es teh basah. Tanyakan dari mana airnya.', 'Dari uap air di udara yang mendingin lalu mengembun, bukan air yang merembes dari dalam gelas.'],
    ['Saat memasak, minta {n} menunjuk satu perubahan fisika dan satu perubahan kimia.', 'Contoh: air mendidih tetap air (fisika), nasi gosong menjadi zat baru (kimia).']
  ],
  kalor: [
    ['Celupkan sendok logam dan sendok kayu ke teh hangat. Tanyakan kenapa gagang yang logam lebih cepat hangat.', 'Logam menghantarkan kalor dengan baik (konduktor). Kayu menghambatnya (isolator).'],
    ['Tanyakan kenapa lantai keramik terasa lebih dingin daripada karpet di ruangan yang sama.', 'Suhunya sama. Keramik lebih cepat mengambil kalor dari kaki.'],
    ['Minta {n} mengubah suhu badan 37 °C ke Kelvin.', '37 + 273 = 310 K.']
  ],
  gerak: [
    ['Minta {n} menjelaskan kenapa badan terdorong ke depan saat motor atau mobil direm.', 'Badan cenderung tetap bergerak. Namanya kelembaman, Hukum I Newton.'],
    ['Tanyakan beda jarak dan perpindahan kalau pergi dari rumah ke pasar, lalu pulang lagi.', 'Jaraknya dua kali rumah ke pasar. Perpindahannya nol, karena kembali ke titik awal.'],
    ['Dorong kursi kosong dan kursi yang diduduki dengan tenaga yang sama. Tanyakan mana yang lebih cepat bergerak, dan kenapa.', 'Kursi yang kosong. Gayanya sama tapi massanya lebih kecil, jadi percepatannya lebih besar (a = F / m).']
  ],
  klasifikasi: [
    ['Di dapur, minta {n} memilah bahan: mana tumbuhan monokotil, mana dikotil.', 'Jagung dan padi monokotil. Kacang hijau, mangga, dan cabai dikotil.'],
    ['Tanyakan apakah paus itu ikan.', 'Bukan. Paus mamalia: bernapas dengan paru-paru dan menyusui anaknya.'],
    ['Tanyakan kenapa jamur bukan tumbuhan.', 'Jamur tidak punya klorofil, jadi tidak bisa membuat makanannya sendiri.']
  ],
  ekologi: [
    ['Di halaman atau di jalan, minta {n} menyebut satu rantai makanan yang benar-benar ada di situ.', 'Contoh: daun, belalang, katak, ular. Panahnya menunjuk ke yang memakan.'],
    ['Tanyakan apa yang terjadi kalau ular di sawah habis diburu.', 'Tikus bertambah banyak, lalu padi yang dimakannya juga bertambah.'],
    ['Pilah sampah hari ini bersama {n}: mana yang mudah terurai, mana yang tidak.', 'Sisa makanan dan daun mudah terurai. Plastik dan kaca bertahan sangat lama.']
  ],
  bumi: [
    ['Malam ini lihat Bulan bersama. Minta {n} menyebut fasenya.', 'Bentuknya berubah karena bagian yang terkena cahaya Matahari kita lihat dari sudut yang berbeda, bukan karena tertutup bayangan Bumi.'],
    ['Tanyakan kenapa di Papua sudah pagi saat di Aceh masih gelap.', 'Bumi berputar dari barat ke timur, jadi wilayah timur lebih dulu menghadap Matahari.'],
    ['Tanyakan apakah musim terjadi karena Bumi dekat atau jauh dari Matahari.', 'Bukan karena jaraknya. Penyebabnya sumbu Bumi yang miring 23,5°.']
  ],
  sel: [
    ['Kupas bawang merah. Tanyakan bagian mana yang dilihat dengan mikroskop.', 'Selaput tipis di bagian dalamnya. Selnya tersusun rapi seperti batu bata.'],
    ['Tanyakan apa yang dimiliki sel tumbuhan tapi tidak dimiliki sel hewan.', 'Dinding sel, kloroplas, dan vakuola yang besar.'],
    ['Tanyakan perbesaran mikroskop dengan lensa okuler 10 kali dan objektif 40 kali.', '10 × 40 = 400 kali.']
  ],
  tubuh: [
    ['Minta {n} menghitung denyut nadi Ibu atau Bapak selama 15 detik, lalu dikali 4.', 'Orang dewasa yang sedang duduk santai umumnya 60 sampai 100 denyut per menit.'],
    ['Minta {n} mengunyah nasi lama-lama sampai terasa manis. Tanyakan kenapa.', 'Enzim amilase di air liur memecah karbohidrat menjadi gula.'],
    ['Tanyakan urutan jalannya makanan dari mulut.', 'Mulut, kerongkongan, lambung, usus halus, lalu usus besar.']
  ],
  usaha: [
    ['Ajak {n} mencari tiga pesawat sederhana di rumah.', 'Contoh: gunting (tuas), papan miring untuk menaikkan motor (bidang miring), dan katrol timba atau tiang bendera.'],
    ['Tanyakan kenapa gagang pintu dipasang jauh dari engselnya.', 'Lengan gayanya lebih panjang, jadi mendorongnya lebih ringan.'],
    ['Nyalakan kipas angin. Tanyakan energi apa berubah menjadi energi apa.', 'Energi listrik menjadi energi gerak, ditambah sedikit panas dan bunyi.']
  ],
  saraf: [
    ['Jepit penggaris di antara jari {n}, lalu lepaskan tiba-tiba. Lihat di angka berapa ia menangkapnya.', 'Makin kecil angkanya, makin cepat waktu reaksinya. Ulangi lima kali lalu rata-rata.'],
    ['Tanyakan kenapa tangan langsung tertarik saat menyentuh panci panas.', 'Itu gerak refleks. Perintahnya dari sumsum tulang belakang, belum menunggu otak.']
  ],
  aditif: [
    ['Ajak {n} membaca bungkus dua jajanan. Cari nama pewarna, pemanis, dan pengawetnya.', 'Biasanya ditulis di bagian komposisi, misalnya tartrazin, sakarin, atau natrium benzoat.'],
    ['Tanyakan kenapa berhenti merokok itu sulit.', 'Nikotin membuat tubuh ketergantungan, jadi muncul rasa gelisah saat tidak merokok.']
  ],
  reproduksi: [
    ['Tanyakan kepada {n}, siapa orang dewasa yang bisa ia tanyai soal perubahan tubuhnya.', 'Yang penting ia punya sedikitnya satu orang yang dipercaya. Beri tahu bahwa Ibu atau Bapak siap ditanya.'],
    ['Tanyakan kenapa remaja perlu makanan yang mengandung zat besi.', 'Untuk membuat hemoglobin. Remaja perempuan lebih mudah kekurangan karena menstruasi.']
  ],
  warisan: [
    ['Tanyakan ciri apa pada {n} yang mirip ayah, ibu, atau neneknya.', 'Setengah gennya dari ibu dan setengah dari ayah. Ciri kakek dan nenek juga bisa muncul lagi.'],
    ['Buat tempe atau roti bersama. Tanyakan kenapa raginya tidak boleh diberi air mendidih.', 'Raginya mati, jadi adonannya tidak mengembang.']
  ],
  listrik: [
    ['Ajak {n} membaca daya tiga alat di rumah, lalu hitung energinya kalau dipakai 2 jam.', 'Energi (kWh) = daya (kW) × lama (jam). Contoh: 0,3 kW × 2 jam = 0,6 kWh.'],
    ['Tanyakan kenapa lampu lain tetap menyala saat satu lampu di rumah mati.', 'Rangkaian di rumah dipasang paralel, jadi tiap lampu punya jalurnya sendiri.']
  ],
  isu: [
    ['Ajak {n} memeriksa tempat yang menampung air di sekitar rumah.', 'Cari jentik di bak, pot, dan talang. Kuras atau tutup kalau ada.'],
    ['Tanyakan dua cara menghemat listrik di rumah.', 'Contohnya mematikan lampu siang hari dan mencabut pengisi daya yang tidak dipakai.']
  ],
  tekanan: [
    ['Minta {n} menekan plastisin atau adonan dengan telapak tangan, lalu dengan ujung jari. Tanyakan mana yang lebih dalam.', 'Ujung jari. Gayanya sama, luasnya lebih kecil, jadi tekanannya lebih besar.'],
    ['Masukkan telur ke segelas air, lalu tambahkan garam sedikit demi sedikit. Tanyakan kenapa telurnya naik.', 'Garam membuat massa jenis air bertambah sampai lebih besar daripada massa jenis telur.'],
    ['Miringkan ceret berisi air. Tanyakan apa yang terjadi pada permukaan airnya di badan dan di cerat.', 'Tetap sama tinggi, karena keduanya tersambung di bawah.']
  ],
  gelombang: [
    ['Saat ada petir, hitung detik antara kilat dan bunyinya dari dalam rumah. Tanyakan artinya.', 'Cahaya jauh lebih cepat daripada bunyi. Tiap 3 detik kira-kira sama dengan jarak 1 km.'],
    ['Masukkan sedotan ke segelas air. Tanyakan kenapa terlihat patah.', 'Cahaya dibelokkan saat berpindah dari air ke udara. Namanya pembiasan.'],
    ['Tanyakan cermin di tikungan jalan itu cembung atau cekung, dan alasannya.', 'Cembung, supaya bidang pandangnya lebih luas. Bayangannya jadi lebih kecil.']
  ],
  tanah: [
    ['Minta {n} memasukkan segenggam tanah halaman ke botol bening berisi air, mengocoknya, lalu mendiamkannya sampai besok. Tanyakan lapisan mana yang turun lebih dulu.', 'Pasir, karena butirnya paling besar. Lalu debu, dan liat paling akhir.'],
    ['Siram tanah di pot dan di halaman dengan segelas air. Tanyakan mana yang lebih cepat meresap dan kenapa.', 'Tanah yang gembur dan berpori besar lebih cepat meresapkan air.'],
    ['Pisahkan sampah dapur hari ini bersama {n}. Tanyakan mana yang bisa menjadi kompos.', 'Sisa sayur, kulit buah, ampas teh, dan daun. Plastik dan kaleng tidak bisa.']
  ],
  unsur: [
    ['Minta {n} membaca label garam atau air mineral, lalu menyebut satu unsur di dalamnya.', 'Contoh: natrium (Na) di garam, kalsium (Ca) dan magnesium (Mg) di air mineral.'],
    ['Tanyakan apakah teh manis termasuk campuran homogen atau heterogen.', 'Homogen, karena gulanya larut merata. Kopi tubruk yang ampasnya mengendap termasuk heterogen.'],
    ['Minta {n} memberi contoh unsur, senyawa, dan campuran dari dapur.', 'Contoh: aluminium foil (unsur), garam dapur (senyawa, NaCl), air sirup (campuran).']
  ],
  lempeng: [
    ['Tanyakan apa yang harus {n} lakukan kalau gempa terjadi saat sedang di dalam rumah.', 'Merunduk, lindungi kepala, dan berpegangan di bawah meja yang kuat. Sesudah berhenti, keluar lewat jalan yang aman. Kalau tinggal dekat pantai dan gempanya kuat atau lama, segera ke tempat tinggi.'],
    ['Tanyakan kenapa Sumatra sering gempa.', 'Di sebelah baratnya, Lempeng Indo-Australia menunjam ke bawah Lempeng Eurasia.'],
    ['Tentukan bersama titik kumpul keluarga kalau terjadi bencana.', 'Pilih tempat terbuka yang semua anggota keluarga tahu, dan sepakati satu nomor yang dihubungi.']
  ],
  berpikir: [
    ['Minta {n} menulis langkah memasak mi instan, lalu ikuti persis tulisannya.', 'Kalau ada langkah yang terlewat, hasilnya salah. Itulah pentingnya langkah yang lengkap dan berurutan.'],
    ['Ajak {n} memecah satu pekerjaan besar, misalnya membereskan rumah, menjadi tugas-tugas kecil.', 'Namanya dekomposisi, salah satu cara berpikir komputasional.'],
    ['Tanyakan angka berikutnya dari 3, 6, 12, 24.', '48, karena tiap angka dikali 2.']
  ],
  data: [
    ['Minta {n} mencatat belanja lima hari di tabel, lalu menghitung rata-ratanya.', 'Jumlahkan, lalu bagi 5. Di Excel: =AVERAGE(B2:B6).'],
    ['Tanyakan rumus menjumlahkan sepuluh angka di Excel.', '=SUM(A1:A10).'],
    ['Tanyakan apa yang terjadi pada rata-rata kalau satu angka salah ketik, misalnya 50 menjadi 500.', 'Rata-ratanya melonjak. Karena itu data diperiksa dulu sebelum dihitung.']
  ],
  algoritma: [
    ['Minta {n} membuat kalimat "jika, maka, selain itu" dari kejadian di rumah.', 'Contoh: jika hujan maka jemuran diangkat, selain itu dibiarkan.'],
    ['Minta {n} menceritakan satu program yang pernah ia buat dan bagian mana yang diulang.', 'Perulangan dipakai supaya perintah yang sama tidak ditulis berkali-kali.'],
    ['Tanyakan kenapa urutan penting saat memakai kaus kaki dan sepatu.', 'Kaus kaki harus lebih dulu. Urutan yang salah memberi hasil yang salah, sama seperti program.']
  ],
  jaringan: [
    ['Tanyakan beda Wi-Fi dan internet.', 'Wi-Fi menghubungkan HP ke router di rumah. Internet menghubungkan router itu ke seluruh dunia.'],
    ['Minta {n} menilai kata sandi Wi-Fi rumah: sudah kuat atau belum?', 'Yang kuat itu panjang, paling sedikit 12 huruf, dan tidak mudah ditebak seperti nama atau tanggal lahir.'],
    ['Tanyakan cara mengenali tautan yang menipu.', 'Alamatnya aneh, isinya mendesak, atau meminta kata sandi dan kode OTP. Jangan dibuka dan jangan diisi.']
  ],
  dampak: [
    ['Sepakati bersama {n} jam berapa HP disimpan pada malam hari.', 'Sebaiknya satu jam sebelum tidur, dan tidak dibawa ke kasur.'],
    ['Tanyakan data apa saja yang tidak boleh dibagikan di internet.', 'Alamat rumah, nomor KK, kata sandi, kode OTP, dan lokasi terkini.'],
    ['Tanyakan apa yang {n} lakukan kalau melihat temannya diejek di grup.', 'Tidak ikut menyebarkan, simpan buktinya, dukung temannya, lalu beri tahu orang dewasa.']
  ],
  komputer: [
    ['Minta {n} menunjuk perangkat keras dan perangkat lunak di HP Ibu atau Bapak.', 'Layar, kamera, dan baterai perangkat keras. WhatsApp dan sistem Android atau iOS perangkat lunak.'],
    ['Tanyakan beda RAM dan penyimpanan.', 'RAM tempat kerja sementara dan kosong saat dimatikan. Penyimpanan tetap ada, seperti foto.'],
    ['Minta {n} menunjukkan cara mencadangkan foto di HP.', 'Fotonya disalin ke tempat lain, misalnya Google Foto atau laptop, supaya tidak hilang kalau HP rusak.']
  ],
  umum: [
    ['Tanyakan satu hal yang baru {n} pahami, dan minta ia menjelaskannya dengan kata-katanya sendiri.', 'Kalau penjelasannya lancar tanpa melihat catatan, berarti sudah paham.'],
    ['Minta {n} menunjukkan satu soal yang pernah salah dan cara membetulkannya.', 'Mengulang soal yang salah lebih berguna daripada mengulang yang sudah bisa.'],
    ['Tanyakan bagian pelajaran mana yang paling sulit bagi {n} minggu ini.', 'Kalau ada, tulis pesan ke gurunya. Lebih cepat ketahuan, lebih mudah dibantu.']
  ]
};

const PEKAN = 7 * 86400000;
// Satu saran tiap pekan, dari topik tugas terakhir. Pekan yang sama selalu memberi saran yang sama.
export function saranRumah(tugas, jenjang, nama, kini = Date.now()) {
  const t = [...tugas].sort((a, b) => (b.dibuat || 0) - (a.dibuat || 0)).find(x => cariTopik(x.mapel, jenjang, x.bab || x.materi)), topik = t && cariTopik(t.mapel, jenjang, t.bab || t.materi)?.[0], L = RUMAH[topik] || RUMAH.umum, [tanya, jawab] = L[Math.floor((kini + 3 * 86400000) / PEKAN) % L.length];
  return { tanya: tanya.replaceAll('{n}', nama), jawab, topik: topik || 'umum' };
}
