// Astrolab — Lab 3D: daftar lab bawaan, hitungan untuk layar Pantau, dan bagian store (dipanggil dari useStore di App.jsx).
// Firebase dikirim lewat parameter `fb` supaya file ini tidak meng-import App.jsx (hindari import melingkar).
//
// Lab = satu berkas HTML mandiri di public/lab/{id}.html, dibuka dalam iframe (pages/lab.jsx) dan mengirim kemajuan lewat postMessage.
//
// Node Firebase (rules lihat database.rules.json):
//   materiLatihan/{id}                { tipe:"lab", labId, judul, mapel, jenjang, bab, sesi? }  sesi = waktu guru membuka sesi
//   labHasil/{labId}/{siswaId}        { oleh, pasangan, fase, baris, data, coba, dugaan:{d1,d2}, salah:{jenis:n}, kotak,
//                                       mulai, t, tuntas, keadaan }
//     `kotak` = hasil tantangan akhir. Troli: {x,M,F} (ukuran, massa asli, gaya). Labi-labi: {tingkat,skor}.
//               Lab Bab 6 dan 7: angka utama siswa, ditambah `skor` (atau `sehat` & `biaya`) setelah tantangannya selesai.
//     Ditulis akun yang login (`oleh`) untuk dirinya DAN teman sekomputernya. Guru membaca semua, siswa hanya miliknya.
//     `keadaan` = seluruh keadaan lab (JSON), supaya bisa dilanjutkan di perangkat lain.
import { useState, useEffect } from "react";
import { withTimeout } from "./helpers";

// Menambah lab baru: taruh berkasnya di public/lab/, lalu tambah satu entri di sini. Layar siswa dan Pantau ikut dengan sendirinya.
//   url         : satu berkas boleh memuat dua bagian (?bagian=1 dan ?bagian=2), masing-masing punya id dan catatan sendiri
//   data & sela : jumlah data yang dihitung siswa, dan jeda gambar kemajuan setelah data ke-berapa
//   langkah     : nama tahap di layar Pantau, teks atau fungsi (r) => teks
//   sabar       : menit tanpa kemajuan yang masih wajar di tahap yang dikerjakan di kertas (bawaan 5)
//   dugaan      : kunci d1 dan d2, `benar` = indeks pilihan yang terbukti dari data
//   tantangan   : cara mengurutkan dan menulis hasil tantangan akhir (`kotak`). `ada` = tantangannya sudah dikerjakan (bawaan: selalu)
const kg = x => `${String(Math.round(x * 100) / 100).replace(".", ",")} kg`;
const TINGKAT = { a: "Mudah", b: "Sedang", c: "Sulit" };
const satuDesimal = x => String(Math.round(x * 10) / 10).replace(".", ",");
const HITUNG = { tukar: "Nilai awal dan akhir tertukar", baca: "Salah mengambil angka dari tabel", pembagi: "Dibagi nilai akhir, seharusnya nilai awal", tanda: "Tanda plus dan minus tertukar", hitung: "Hitungannya belum tepat" };
const LAB_BAB_6_7 = [
  {
    id: "rumput", judul: "Lab Sawah bagian 1", topik: "Kompetisi dua rumput", lkpd: "LKPD 6.3 versi Lab",
    mapel: "IPA", jenjang: "VII", nomorBab: 6, bab: "Bab 6 — Ekologi dan Pelestarian Lingkungan",
    url: "/lab/sawah.html?bagian=1", mb: 3, data: 10, sela: 8, temuan: "arti kompetisi", isi: "hasil hitung rumpun, dugaan, dan poin detektif",
    langkah: {
      dugaan1: "Menebak dulu", rancang: "Merancang tiga petak", hitung: r => `Menghitung rumpun, ${Math.min(4, (r.baris || 0) + 1)} dari 4`, grafik: "Menggambar grafik", persen: "Menghitung persen perubahan",
      dugaan2: "Menebak lagi, P untung?", pembanding: r => `Menghitung petak ${r.baris ? "Q" : "P"} saja`, banding: "Membandingkan dengan petak pembanding", tantangan: r => `Detektif interaksi, kasus ${Math.min(5, (r.baris || 0) + 1)} dari 5`,
    },
    sabar: { hitung: 7, grafik: 12, pembanding: 7 },
    dugaan: [
      { kunci: "d1", tanya: "P dan Q ditanam di satu petak. Empat bulan kemudian…", opsi: ["P dan Q sama-sama bertambah", "Yang satu bertambah, yang lain berkurang", "Jumlahnya tetap"], benar: 1 },
      { kunci: "d2", tanya: "P bertambah selama tumbuh bersama Q. Apakah P untung?", opsi: ["Ya, P untung", "Tidak, P juga rugi", "Belum bisa dijawab"], benar: 1 },
    ],
    salah: {
      pembanding: "Lupa membuat petak pembanding", untung: "Mengira P untung karena jumlahnya bertambah", jenis: "Rumput P dan Q tertukar saat dihitung", lewat: "Ada rumpun yang terlewat",
      bacagrafik: "Belum bisa membaca \"dua kali lipat\" di grafik", ...HITUNG, istilah: "Kompetisi tertukar dengan interaksi lain", jenis_interaksi: "Detektif: jenis interaksi tidak cocok dengan datanya",
    },
    tantangan: { judul: "Detektif interaksi, poin terbaik", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 15`, asli: () => "" },
  },
  {
    id: "sawah", judul: "Lab Sawah bagian 2", topik: "Jaring makanan dan hilangnya ular", lkpd: "LKPD 6.4 versi Lab",
    mapel: "IPA", jenjang: "VII", nomorBab: 6, bab: "Bab 6 — Ekologi dan Pelestarian Lingkungan",
    url: "/lab/sawah.html?bagian=2", mb: 3, data: 14, sela: 8, temuan: "akibat ular hilang", isi: "jaring makanan, hasil ukur dua sawah, dugaan, dan rancangan",
    langkah: {
      jaring: r => `Membuat jaring makanan, foto ${Math.min(8, (r.data || 0) + 1)} dari 8`, peran: "Menentukan tingkat konsumen", duga: "Menebak akibat ular diburu",
      ukur: r => `Mengukur Sawah ${(r.baris || 0) < 3 ? "A" : "B"}, data ${(r.baris || 0) % 3 + 1} dari 3`, persen: "Menghitung persen perubahan", banding: "Mencocokkan tebakan dan data",
      dugaan2: "Menebak: tangkap semua tikus?", cara: "Menguji tiga cara", rancang: "Merancang pengendalian tikus",
    },
    sabar: { peran: 8, cara: 7 },
    dugaan: [
      { kunci: "d1", tanya: "Ular diburu sampai tinggal 20%. Jumlah tikus akan…", opsi: ["Naik", "Turun", "Tetap"], benar: 0 },
      { kunci: "d2", tanya: "Semua tikus ditangkap malam ini, ular tetap diburu. Setahun lagi…", opsi: ["Tikusnya habis selamanya", "Tikusnya banyak lagi", "Tikusnya tetap sedikit"], benar: 1 },
    ],
    salah: {
      arah: "Panah terbalik, dari pemakan ke yang dimakan", pasangan: "Salah membaca foto kamera jebak", tingkat: "Salah menghitung tingkat konsumen", hitungekor: "Salah menghitung tikus atau elang", timbang: "Salah membaca jarum timbangan",
      satuan: "Hasil timbangan tidak ditulis dalam kg", ...HITUNG, tukar: "Sawah A dan B tertukar", pembagi: "Dibagi nilai Sawah B, seharusnya Sawah A", sebab: "Katak naik belum dihubungkan dengan ular", kenapabanyak: "Tikus naik lagi belum dihubungkan dengan pemangsa",
    },
    tantangan: { judul: "Pengendalian tikus, panen terbanyak", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${satuDesimal(k.skor)} ton/ha`, asli: () => "Sawah A 16,8 ton/ha" },
  },
  {
    id: "sungai", judul: "Lab Sungai", topik: "Kualitas air dan pencemaran", lkpd: "LKPD 6.7 versi Lab",
    mapel: "IPA", jenjang: "VII", nomorBab: 6, bab: "Bab 6 — Ekologi dan Pelestarian Lingkungan",
    url: "/lab/sungai.html", mb: 2, data: 16, sela: 12, temuan: "penyebab oksigen habis", isi: "data empat titik, dugaan, dan usulan solusi",
    langkah: {
      dugaan1: "Menebak dulu", ukur: r => `Titik ${Math.min(4, Math.floor((r.data || 0) / 3) + 1)}, ${["mengukur pH", "mengukur oksigen", "menghitung jenis ikan"][r.baris || 0] || "mengukur"}`, bod: "Mengukur BOD di Lab IPA", kriteria: "Memilih titik yang airnya baik",
      persen: r => (r.baris ? "Membaca grafik oksigen dan BOD" : "Menghitung persen turunnya oksigen"), dugaan2: "Menebak yang menghabiskan oksigen", coba: "Percobaan tiga akuarium", solusi: "Memilih solusi",
    },
    sabar: {},
    dugaan: [
      { kunci: "d1", tanya: "Kenapa ikan di dekat pasar bisa mati?", opsi: ["Airnya keruh, jadi ikan tidak bisa melihat", "Oksigen di dalam air berkurang", "Sampahnya melukai badan ikan"], benar: 1 },
      { kunci: "d2", tanya: "Di titik yang banyak sampah, yang memakai oksigennya…", opsi: ["Sampahnya", "Bakteri yang menguraikan sampah", "Cahaya matahari"], benar: 1 },
    ],
    salah: {
      cocokwarna: "Warna pH belum cocok dengan kartu", tunggu: "Oksigen dicatat sebelum tulisan STABIL", lewat: "Ada jenis ikan yang terlewat", encer: "BOD pasar belum dikali 2", ...HITUNG,
      syarat: "Titik yang tidak memenuhi syarat ikut dipilih", batas: "BOD ≤ 3 dikira harus kurang dari 3", selisih: "Salah membandingkan penurunan di grafik", pembanding: "Belum paham guna akuarium C", penyebab: "Mengira sampahnya langsung menghabiskan oksigen",
    },
    tantangan: { judul: "Sungai paling sehat, biaya paling hemat", ada: k => k.sehat != null, jarak: k => (k.biaya || 0) - 1000 * k.sehat, hasil: k => `${k.sehat} dari 4 titik`, asli: k => `Rp${k.biaya} juta` },
  },
  {
    id: "waktu", judul: "Lab Bumi bagian 1", topik: "Rotasi dan zona waktu", lkpd: "LKPD 7.3 versi Lab",
    mapel: "IPA", jenjang: "VII", nomorBab: 7, bab: "Bab 7 — Bumi dan Tata Surya",
    url: "/lab/bumi.html?bagian=1", mb: 2, data: 11, sela: 2, temuan: "15° setiap jam", isi: "hasil ukur, tabel jam, dugaan, dan jam rapat",
    langkah: {
      dugaan1: "Menebak dulu", urut: "Mengurutkan kota yang pagi dulu", ukur: "Mengukur laju putaran Bumi", zona: r => `Mengisi tabel jam, baris ${Math.min(3, (r.baris || 0) + 1)} dari 3`, bujur: "Menghitung waktu dari bujur",
      dugaan2: "Menebak: Jakarta atau Banda Aceh dulu?", wib: "Beda pagi di zona yang sama", rapat: "Tantangan rapat empat kota",
    },
    sabar: {},
    dugaan: [
      { kunci: "d1", tanya: "Pukul 09.00 WIB. Di London sekarang…", opsi: ["Pukul 09.00 juga", "Pukul 16.00 sore", "Pukul 02.00 dini hari"], benar: 2 },
      { kunci: "d2", tanya: "Banda Aceh dan Jakarta sama-sama WIB. Matahari terbit lebih dulu di…", opsi: ["Banda Aceh", "Jakarta", "Bersamaan, karena sama-sama WIB"], benar: 1 },
    ],
    salah: {
      arahwaktu: "Kota di timur dikurangi, seharusnya ditambah", arahputar: "Arah putaran Bumi terbalik", urutan: "Urutan kota yang pagi dulu belum tepat", zona: "Selisih zona waktu belum tepat", bacabujur: "Salah membaca skala bujur", jam: "Membaca bujur sebelum jamnya tepat",
      selisih: "Selisih bujur belum tepat", lama: "Lama waktu belum tepat", ...HITUNG, tukar: "Bujur dua kapal tertukar", baca: "Salah mengambil bujur dari soal", rapat: "Rapat di jam tidur salah satu kota",
    },
    tantangan: { judul: "Rapat empat kota, poin terbaik", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 10`, asli: k => `mulai ${k.jam} WIB` },
  },
  {
    id: "musim", judul: "Lab Bumi bagian 2", topik: "Revolusi dan musim", lkpd: "LKPD 7.4 versi Lab",
    mapel: "IPA", jenjang: "VII", nomorBab: 7, bab: "Bab 7 — Bumi dan Tata Surya",
    url: "/lab/bumi.html?bagian=2", mb: 2, data: 12, sela: 9, temuan: "penyebab musim", isi: "lama siang tiap kota, dugaan, dan poin kota misterius",
    langkah: {
      dugaan1: "Menebak dulu", ukur: r => `Mengukur lama siang, ${["Oslo Juni", "Oslo Desember", "Banda Aceh Juni"][r.baris || 0] || "Banda Aceh"}`, tabel: "Menghitung selisih lama siang", jarak: "Menguji dugaan jarak",
      dugaan2: "Menebak: sumbu Bumi tegak", miring: "Menguji kemiringan sumbu", grafik: "Menggambar dan membaca grafik", tantangan: "Tantangan kota misterius",
    },
    sabar: { grafik: 12 },
    dugaan: [
      { kunci: "d1", tanya: "Siang di Oslo 19 jam di bulan Juni, 6 jam di Desember. Penyebabnya…", opsi: ["Jarak Bumi ke Matahari berubah", "Sumbu Bumi miring", "Panas Matahari berubah-ubah"], benar: 1 },
      { kunci: "d2", tanya: "Kalau sumbu Bumi tegak, siang di Oslo bulan Juni…", opsi: ["Tetap 18,8 jam", "Sekitar 12 jam", "Hampir 24 jam"], benar: 1 },
    ],
    salah: {
      musim: "Mengira dekat Matahari berarti musim panas", penyebab: "Penyebab musim belum dihubungkan dengan sumbu miring", desimal: "Menit ditulis sebagai desimal tanpa dibagi 60", waktu: "Salah mengurangkan jam dan menit", tanda: "Terbit atau terbenam ditandai terlalu jauh",
      urut: "Terbenam ditandai sebelum terbit", hitung: "Hitungannya belum tepat", bacatabel: "Selisih terkecil belum ditemukan", bacajarak: "Salah mencari jarak terdekat", interpolasi: "Belum bisa membaca di antara dua titik grafik", belahan: "Belahan utara dan selatan tertukar", lintang: "Tebakan lintangnya jauh",
    },
    tantangan: { judul: "Kota misterius, poin terbaik", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 9`, asli: () => "" },
  },
  {
    id: "bulan", judul: "Lab Bulan", topik: "Fase, gerhana, dan pasang surut", lkpd: "LKPD 7.5 versi Lab",
    mapel: "IPA", jenjang: "VII", nomorBab: 7, bab: "Bab 7 — Bumi dan Tata Surya",
    url: "/lab/bulan.html", mb: 1, data: 14, sela: 6, temuan: "waktu pasang tertinggi", isi: "posisi fase dan gerhana, bacaan papan duga, dugaan, dan skor jam melaut",
    langkah: {
      dugaan1: "Menebak dulu", fase: r => ((r.data || 0) < 4 ? `Membuat fase ${(r.data || 0) + 1} dari 4` : "Melihat fase dari atas"), gerhana: r => ["Membuat gerhana matahari", "Membuat gerhana bulan", "Menyalin tabel gerhana"][r.baris || 0] || "Membuat gerhana",
      setahun: "Menghitung gerhana selama 2027", siklus: "Menghitung siklus dan tanggal purnama", laut: r => `Membaca papan duga, ${Math.min(4, (r.baris || 0) + 1)} dari 4`, grafik: "Menggambar dan membaca grafik pasang surut",
      dugaan2: "Menebak pasang paling tinggi", purnama: "Mengukur pasang di empat fase", tantangan: "Tantangan jam melaut",
    },
    sabar: { gerhana: 7, grafik: 12, tantangan: 8 },
    dugaan: [
      { kunci: "d1", tanya: "Kenapa bentuk Bulan berubah-ubah?", opsi: ["Tertutup bayangan Bumi", "Bagian terangnya terlihat dari arah berbeda", "Tertutup awan"], benar: 1 },
      { kunci: "d2", tanya: "Dalam sebulan, pasang paling tinggi terjadi saat…", opsi: ["Purnama saja", "Bulan baru dan purnama", "Bulan separuh"], benar: 1 },
    ],
    salah: {
      bayangan: "Fase masih dihubungkan dengan bayangan Bumi", terang: "Mengira bagian Bulan yang kena sinar berubah-ubah", posisi: "Posisi Bulan belum cocok dengan fasenya", segaris: "Gerhana dibuat sebelum segaris", urutan: "Urutan Matahari, Bumi, Bulan tertukar", fasegerhana: "Fase Bulan saat gerhana tertukar",
      miring: "Gerhana belum dihubungkan dengan orbit miring", hitungtitik: "Salah menghitung titik di grafik", persen: "Persennya belum tepat", siklus: "Lama satu siklus belum tepat", tanggal: "Lupa jumlah hari di bulan Mei", skala: "Papan duga salah dibaca", selisih: "Pasang tertinggi atau surut terendah salah dipilih",
      jarakpasang: "Pasang ke surut dikira pasang ke pasang", interpolasi: "Belum bisa membaca titik potong grafik", hitung: "Hitungannya belum tepat", jadwal: "Jam pulang kapal sebelum berangkat", kandas: "Kapal kandas karena airnya kurang",
    },
    tantangan: { judul: "Jam melaut, terlama", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${satuDesimal(k.skor)} jam`, asli: () => "dari 50 jam" },
  },
];
const LAB_BAB_1_5 = [
  {
    id: "sorong", judul: "Lab Ukur", topik: "Jangka sorong sampai 0,1 mm", lkpd: "Anchor Sheet P3 versi Lab",
    mapel: "IPA", jenjang: "VII", nomorBab: 1, bab: "Bab 1 — Hakikat Ilmu Sains dan Metode Ilmiah",
    url: "/lab/ukur.html", mb: 1, data: 8, sela: 5, temuan: "kesalahan nol", isi: "lima hasil ukur, tebal cincin, dugaan, dan skor tantangan",
    langkah: {
      dugaan1: "Menebak dulu", kenal: r => `Mengenal bagian, ${Math.min(4, (r.baris || 0) + 1)} dari 4`, ukur: r => `Mengukur ${["kelereng", "baut", "diameter luar cincin", "diameter dalam cincin", "kedalaman tutup botol"][r.baris || 0] || "benda"}`, tebal: "Menghitung tebal cincin",
      dugaan2: "Menebak akibat alat yang tidak nol", nol: r => (r.baris ? "Mengoreksi kesalahan nol" : "Mengukur koin dengan alat tua"), tantangan: "Tantangan mencari pasak yang pas",
    },
    sabar: {},
    dugaan: [
      { kunci: "d1", tanya: "Kira-kira setebal apa logam cincinnya di satu sisi?", opsi: ["Sekitar 1 mm", "Sekitar 2 mm", "Sekitar 4 mm"], benar: 1 },
      { kunci: "d2", tanya: "Rahangnya rapat, tetapi skalanya 0,3 mm. Hasil bacaannya nanti…", opsi: ["Terlalu besar", "Terlalu kecil", "Tetap benar"], benar: 0 },
    ],
    salah: {
      kenal: "Bagian jangka sorong tertukar", tunjuk: "Minta ditunjukkan bagiannya", bagian: "Memilih rahang yang tidak cocok", longgar: "Dibaca sebelum rahangnya menyentuh benda", utama: "Salah membaca skala utama", nonius: "Garis nonius yang segaris belum ketemu",
      ...HITUNG, bagidua: "Tebal belum dibagi dua sisi", tanda: "Kesalahan nol ditambahkan, seharusnya dikurangkan", pasak: "Pasak yang dipilih tidak pas",
    },
    tantangan: { judul: "Pasak yang pas, skor terbaik", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 5`, asli: () => "" },
  },
  {
    id: "es", judul: "Lab Pemanasan bagian 1", topik: "Es sampai mendidih", lkpd: "LKPD 2.2 versi Lab",
    mapel: "IPA", jenjang: "VII", nomorBab: 2, bab: "Bab 2 — Zat dan Perubahannya",
    url: "/lab/pemanasan.html?bagian=1", mb: 1, data: 10, sela: 6, temuan: "ke mana kalornya saat suhu diam", isi: "suhu tiap menit, titik leleh dan titik didih, dugaan, dan skor bubuk misteri",
    langkah: {
      dugaan1: "Menebak dulu", siap: "Memasang termometer", catat: r => `Membaca suhu, ${Math.min(6, (r.data || 0) + 1)} dari 6`, grafik: r => ["Mencari garis yang mendatar", "Melihat isi gelas saat suhunya diam", "Membaca titik leleh dan titik didih"][r.baris || 0] || "Membaca grafik",
      dugaan2: "Menebak ke mana kalornya", hitung: "Menghitung kalor untuk melelehkan dan memanaskan", tantangan: r => `Mengenali bubuk putih ${"ABC"[r.baris || 0] || ""}`,
    },
    sabar: {},
    dugaan: [
      { kunci: "d1", tanya: "Es dipanaskan dengan api yang sama terus. Suhunya…", opsi: ["Naik terus sampai mendidih", "Naik, tetapi berhenti dua kali", "Naik, tetapi berhenti satu kali"], benar: 1 },
      { kunci: "d2", tanya: "Suhunya diam, apinya tetap menyala. Kalornya…", opsi: ["Hilang ke udara", "Dipakai untuk mengubah wujudnya", "Tersimpan di gelasnya"], benar: 1 },
    ],
    salah: {
      termometer: "Letak ujung termometer belum tepat", minus: "Tanda minus di bawah 0 °C terlewat", campur: "Mengira saat mencair hanya ada satu wujud", grafik: "Bagian mendatar belum terbaca", lama: "Lama waktunya salah hitung", ...HITUNG, baca: "Salah membaca termometer", tukar: "Titik leleh dan titik didih tertukar",
      misteri: "Titik leleh dari grafik belum cocok dengan zatnya",
    },
    tantangan: { judul: "Bubuk putih yang dikenali", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 3`, asli: () => "" },
  },
  {
    id: "kalor", judul: "Lab Pemanasan bagian 2", topik: "Menemukan Q = m × c × ΔT", lkpd: "LKPD 3.5 versi Lab",
    mapel: "IPA", jenjang: "VII", nomorBab: 3, bab: "Bab 3 — Suhu, Kalor, dan Pemuaian",
    url: "/lab/pemanasan.html?bagian=2", mb: 1, data: 9, sela: 3, temuan: "kenapa air lebih lama panas", isi: "perbandingan kalor, rumus, dugaan, dan ramalan waktu",
    langkah: {
      dugaan1: "Menebak dulu", coba: r => `Percobaan ${Math.min(3, (r.baris || 0) + 1)} dari 3`, rumus: r => ["Menyusun rumus kalor", "Menghitung Q dengan rumus", "Mencocokkan dengan kalor dari api", "Mencari kalor jenis minyak", "Membandingkan kalor jenis"][r.baris || 0] || "Menyusun rumus kalor",
      dugaan2: "Menebak mana yang lebih lama panas", dingin: "Melihat air dan minyak mendingin", tantangan: r => `Ramalan ${Math.min(3, (r.baris || 0) + 1)} dari 3`,
    },
    sabar: { tantangan: 7 },
    dugaan: [
      { kunci: "d1", tanya: "Air dan minyak sama banyak, apinya sama. Yang lebih cepat mencapai 70 °C…", opsi: ["Air", "Minyak goreng", "Sama saja"], benar: 1 },
      { kunci: "d2", tanya: "Keduanya 70 °C, lalu api dimatikan. Setelah 10 menit yang lebih panas…", opsi: ["Air", "Minyak goreng", "Sama saja"], benar: 0 },
    ],
    salah: {
      variabel: "Yang dibedakan di percobaan belum ketemu", penentu: "Memilih hal yang tidak menentukan kalor", satuan: "Gram belum diubah ke kilogram", deltat: "ΔT bukan selisih suhu akhir dan awal", ...HITUNG, tukar: "Gelas A dan gelas B tertukar", ramalq: "Q di ramalan salah hitung", ramalbagi: "Q benar, pembagiannya belum tepat",
    },
    tantangan: { judul: "Ramalan pemanasan yang tepat", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 3`, asli: () => "" },
  },
  {
    id: "mikroskop", judul: "Lab Mikroskop", topik: "Sel dan lima kingdom", lkpd: "LKPD 5.4 versi Lab",
    mapel: "IPA", jenjang: "VII", nomorBab: 5, bab: "Bab 5 — Karakteristik dan Klasifikasi Makhluk Hidup",
    url: "/lab/mikroskop.html", mb: 1, data: 22, sela: 15, temuan: "seberapa kecil bakteri", isi: "ciri sel lima preparat, ukuran sel, kingdomnya, dan skor preparat misteri",
    langkah: {
      dugaan1: "Menebak dulu", siap: r => ["Memasang preparat 1", "Mencari gambar pertama", "Menghitung perbesaran"][r.baris || 0] || "Menyiapkan mikroskop", amati: r => `Mengamati ${["daun Hydrilla", "jamur tiram", "sel pipi", "paramesium", "bakteri yoghurt"][r.baris || 0] || "preparat"}`,
      dugaan2: "Menebak ukuran bakteri", ukur: r => ["Mengukur sel pipi", "Mengukur bakteri", "Membandingkan ukurannya", "Membandingkan ukurannya"][r.baris || 0] || "Mengukur sel", kunci: r => `Kunci dikotomi, preparat ${Math.min(5, (r.baris || 0) + 1)} dari 5`, tantangan: r => `Preparat misteri ${"ABCD"[r.baris || 0] || ""}`,
    },
    sabar: {},
    dugaan: [
      { kunci: "d1", tanya: "Yang pasti ada pada daun, jamur, pipi, paramesium, dan bakteri…", opsi: ["Inti sel", "Butir hijau (kloroplas)", "Sel"], benar: 2 },
      { kunci: "d2", tanya: "Sel pipi berapa kali lebih panjang daripada bakteri yoghurt?", opsi: ["2 kali", "12 kali", "1.000 kali"], benar: 1 },
    ],
    salah: {
      jumlah: "Perbesaran dijumlahkan, seharusnya dikalikan", kasar: "Memutar sekrup kasar di lensa 40× atau 100×", bantu: "Minta Bot menjelaskan gambarnya", jumlahsel: "Satu sel dan banyak sel tertukar", inti: "Belum menemukan inti selnya", warna: "Warna pewarna dikira kloroplas", nol: "Ujung sel tidak tepat di angka 0",
      ...HITUNG, tukar: "Sel pipi dan bakteri tertukar", baca: "Salah mengambil angka", selisih: "Mencari selisih, seharusnya berapa kali", jalur: "Salah belok di kunci dikotomi", misteri: "Kingdom preparat misteri belum tepat",
    },
    tantangan: { judul: "Preparat misteri yang dikenali", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 4`, asli: () => "" },
  },
];
const LAB_VIII = [
  {
    id: "apung", judul: "Lab Archimedes", topik: "Gaya apung, terapung, dan tenggelam", lkpd: "LKPD 4.4 versi Lab",
    mapel: "IPA", jenjang: "VIII", nomorBab: 4, bab: "Bab 4 — Tekanan pada Zat",
    url: "/lab/archimedes.html", mb: 1, data: 16, sela: 5, temuan: "apa yang menentukan gaya apung", isi: "berat di udara dan di air, volume air tumpah, gaya apung, dugaan, dan skor ramalan",
    langkah: {
      dugaan1: "Menebak dulu", ukur: r => `Menimbang dan mencelupkan ${["batu", "aluminium", "besi"][r.baris || 0] || "benda"}`, banding: "Membandingkan gaya apung tiga benda", dalam: "Mencelupkan besi makin dalam", hukum: "Membaca hukum Archimedes",
      dugaan2: "Menebak nasib telur", garam: r => ["Menambah garam sampai telurnya melayang", "Menambah garam sekali lagi", "Mencari apa yang berubah"][r.baris || 0] || "Menambah garam", tantangan: r => `Ramalan ${Math.min(3, (r.baris || 0) + 1)} dari 3`,
    },
    sabar: { ukur: 7, tantangan: 7 },
    dugaan: [
      { kunci: "d1", tanya: "Batu yang digantung di neraca pegas dicelupkan ke air. Angkanya…", opsi: ["Tetap", "Berkurang", "Bertambah"], benar: 1 },
      { kunci: "d2", tanya: "Telur tenggelam di air tawar. Kalau airnya diberi garam, telurnya…", opsi: ["Tetap tenggelam", "Naik dan terapung"], benar: 1 },
    ],
    salah: {
      penentu: "Mengira gaya apung ditentukan berat atau bahan benda", kedalaman: "Mengira gaya apung terus berubah kalau makin dalam", telur: "Mengira telurnya yang berubah, bukan airnya", satuan: "Mengubah mL ke m³ belum tepat",
      neraca: "Salah membaca neraca pegas", volume: "Salah membaca gelas ukur", ...HITUNG, tukar: "Berat di udara dan di air tertukar", baca: "Salah mengambil angka", balik: "Dikali, seharusnya dibagi",
      ramalfa: "Gaya apung di ramalan salah hitung", ramalw: "FA benar, tetapi belum dikurangkan dari berat di udara", ramalrho: "Massa jenis di ramalan salah hitung", ramalkeadaan: "Massa jenis benar, keadaannya salah tebak",
    },
    tantangan: { judul: "Ramalan yang tepat", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 3`, asli: () => "" },
  },
  {
    id: "jantung", judul: "Lab Jantung", topik: "Ruang jantung, peredaran darah, dan curah jantung", lkpd: "LKPD 1.3 versi Lab",
    mapel: "IPA", jenjang: "VIII", nomorBab: 1, bab: "Bab 1 — Sistem Pencernaan dan Peredaran Darah pada Manusia",
    url: "/lab/jantung.html", mb: 3, data: 22, sela: 5, temuan: "ke mana tiap bilik memompa darah", isi: "nama ruang, jalur darah, tebal dinding, denyut, curah jantung, dugaan, dan skor ramalan",
    langkah: {
      dugaan1: "Menebak dulu", kenali: "Mengenali empat ruang jantung", ikuti: r => `Mengikuti setetes darah, ${Math.min(5, (r.baris || 0) + 1)} dari 5`, dinding: "Mengukur tebal dinding bilik", dugaan2: "Menebak jantung saat berlari",
      denyut: r => `Menghitung denyut saat ${["istirahat", "olahraga ringan", "olahraga berat"][r.baris || 0] || "istirahat"}`, banding: "Membandingkan tiga kondisi", tantangan: r => `Ramalan ${Math.min(3, (r.baris || 0) + 1)} dari 3`,
    },
    sabar: { denyut: 6, tantangan: 7 },
    dugaan: [
      { kunci: "d1", tanya: "Bilik kanan memompa darah ke…", opsi: ["Seluruh tubuh", "Paru-paru", "Serambi kiri"], benar: 1 },
      { kunci: "d2", tanya: "Saat kamu berolahraga, yang bertambah dari jantungmu…", opsi: ["Denyutnya saja", "Volume tiap detaknya saja", "Denyut dan volume tiap detaknya"], benar: 2 },
    ],
    salah: {
      sisi: "Kanan dan kiri jantung tertukar", ruang: "Serambi dan bilik tertukar", jalur: "Urutan peredaran darahnya belum tepat", dinding: "Tebal dinding belum dihubungkan dengan jauhnya jalan darah", mistar: "Salah membaca mistar", balik: "Pembagian terbalik",
      lupdup: "Satu detak dihitung dua (lub dan dub)", denyut: "Jumlah detaknya salah hitung", pengali: "60 detik belum dibagi 10 detik", nol: "Banyak nol atau satuan mL dan liter keliru", ...HITUNG, tukar: "Bilik kanan dan kiri tertukar",
      ramalcurah: "Curah jantung di ramalan salah hitung", ramalliter: "mL belum tepat diubah ke liter", ramaldenyut: "Denyut di ramalan salah hitung", ramalkonsep: "Arteri dan vena pulmonalis, atau tugas katup, belum paham",
    },
    tantangan: { judul: "Ramalan yang tepat", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 3`, asli: () => "" },
  },
  {
    id: "tuas", judul: "Lab Pesawat Sederhana: Tuas", topik: "Keuntungan mekanis dan tiga jenis tuas", lkpd: "LKPD 3.3 versi Lab",
    mapel: "IPA", jenjang: "VIII", nomorBab: 3, bab: "Bab 3 — Usaha, Energi, dan Pesawat Sederhana",
    url: "/lab/pesawat.html?bagian=1", mb: 2, data: 13, sela: 5, temuan: "gaya kecil dibayar dengan jarak", isi: "gaya di neraca, jarak tarikan, keuntungan mekanis, dugaan, dan skor ramalan",
    langkah: {
      dugaan1: "Menebak dulu", ukur: r => `Mengukur gaya, lengan kuasa ${[10, 20, 40][r.baris || 0] || 10} cm`, banding: "Mencari pola lengan dan gaya", usaha: "Membandingkan usaha", dugaan2: "Menebak penjepit roti", jenis: r => `Mengenali jenis tuas, alat ${Math.min(3, (r.baris || 0) + 1)} dari 3`, tantangan: r => `Ramalan ${Math.min(3, (r.baris || 0) + 1)} dari 3`,
    },
    sabar: { ukur: 7, tantangan: 7 },
    dugaan: [
      { kunci: "d1", tanya: "Tarikan makin jauh dari titik tumpu, gayanya…", opsi: ["Makin besar", "Makin kecil", "Tetap"], benar: 1 },
      { kunci: "d2", tanya: "Saat memakai penjepit roti, gaya jarimu…", opsi: ["Lebih kecil dari bebannya", "Sama dengan bebannya", "Lebih besar dari bebannya"], benar: 2 },
    ],
    salah: {
      neraca: "Salah membaca neraca pegas", mistar: "Salah membaca mistar", lengan: "Lengan tidak diukur dari titik tumpu", usaha: "Mengira tuas menghemat usaha", jenis: "Yang di tengah (tumpu, beban, kuasa) belum tepat", satuan: "Mengubah cm ke m belum tepat", ...HITUNG, tukar: "Lengan beban dan lengan kuasa tertukar",
      ramalf: "Gaya di ramalan salah hitung", ramallk: "Lengan kuasa di ramalan salah hitung", ramalkm: "Keuntungan mekanis di ramalan salah hitung",
    },
    tantangan: { judul: "Ramalan yang tepat", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 3`, asli: () => "" },
  },
  {
    id: "katrol", judul: "Lab Pesawat Sederhana: Katrol dan Papan", topik: "Katrol tetap, bebas, majemuk, dan bidang miring", lkpd: "LKPD 3.4 versi Lab",
    mapel: "IPA", jenjang: "VIII", nomorBab: 3, bab: "Bab 3 — Usaha, Energi, dan Pesawat Sederhana",
    url: "/lab/pesawat.html?bagian=2", mb: 2, data: 16, sela: 5, temuan: "banyak tali penopang menentukan gayanya", isi: "gaya tiap katrol, tali yang ditarik, gaya di papan miring, usaha, dugaan, dan skor ramalan",
    langkah: {
      dugaan1: "Menebak dulu", ukur: r => `Mengukur ${["katrol tetap", "katrol bebas", "katrol majemuk"][r.baris || 0] || "katrol"}`, banding: "Mencari pola tali dan gaya", dugaan2: "Menebak papan yang lebih landai", miring: r => `Menarik beban di papan, tinggi ${[30, 15][r.baris || 0] || 15} cm`, usaha: "Membandingkan usaha", tantangan: r => `Ramalan ${Math.min(3, (r.baris || 0) + 1)} dari 3`,
    },
    sabar: { ukur: 7, tantangan: 7 },
    dugaan: [
      { kunci: "d1", tanya: "Beban 4 N digantung di katrol bebas. Neraca menunjuk…", opsi: ["4 N, sama dengan bebannya", "2 N, setengahnya", "8 N, dua kalinya"], benar: 1 },
      { kunci: "d2", tanya: "Papannya dibuat lebih landai. Gaya tariknya…", opsi: ["Makin kecil", "Makin besar", "Tetap"], benar: 0 },
    ],
    salah: {
      penopang: "Salah menghitung tali penopang", neraca: "Salah membaca neraca pegas", mistar: "Salah membaca mistar", ...HITUNG, balik: "Pembagian terbalik", arah: "Mengira katrol tetap memperkecil gaya", usaha: "Mengira papan panjang menghemat usaha",
      ramalf: "Gaya di ramalan salah hitung", ramalkm: "Keuntungan mekanis di ramalan salah hitung", ramals: "Panjang papan di ramalan salah hitung",
    },
    tantangan: { judul: "Ramalan yang tepat", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 3`, asli: () => "" },
  },
  {
    id: "lensa", judul: "Lab Lensa", topik: "Bayangan pada lensa cembung", lkpd: "LKPD 5.6 versi Lab",
    mapel: "IPA", jenjang: "VIII", nomorBab: 5, bab: "Bab 5 — Gelombang, Cahaya, dan Alat Optik",
    url: "/lab/lensa.html", mb: 1, data: 13, sela: 5, temuan: "jarak fokus lensa selalu sama", isi: "jarak bayangan, tinggi bayangan, jarak fokus, dugaan, dan skor ramalan",
    langkah: {
      dugaan1: "Menebak dulu", ukur: r => `Mencari bayangan tajam, lampu ${[15, 20, 30][r.baris || 0] || 15} cm`, banding: "Membandingkan tiga jarak fokus", jalan: "Menjauhkan lampunya", hukum: "Membaca rumus lensa", dugaan2: "Menebak kalau lampunya terlalu dekat", dekat: "Mencari bayangan di jarak 5 cm", lup: "Memakai lensa sebagai lup", tantangan: r => `Ramalan ${Math.min(3, (r.baris || 0) + 1)} dari 3`,
    },
    sabar: { ukur: 7, tantangan: 7 },
    dugaan: [
      { kunci: "d1", tanya: "Huruf F di depan lensa cembung. Bayangannya di layar…", opsi: ["Tegak, sama seperti aslinya", "Terbalik", "Tidak muncul"], benar: 1 },
      { kunci: "d2", tanya: "Lampu didekatkan sampai 5 cm dari lensa. Bayangan di layar…", opsi: ["Tetap bisa tajam, asal layarnya digeser", "Tidak pernah tajam"], benar: 1 },
    ],
    salah: {
      tajam: "Dicatat sebelum bayangannya tajam", mistar: "Salah membaca mistar", tinggi: "Salah mengukur tinggi bayangan", pecahan: "Menyamakan penyebut belum tepat", balik: "1 / f belum dibalik menjadi f", ...HITUNG, tanda: "Tanda minus hilang", duaf: "Belum paham bayangan di 2f", jauh: "Mengira bayangan makin jauh kalau lampu dijauhkan", maya: "Bayangan maya dikira bisa ditangkap layar",
      ramalx: "Jarak bayangan di ramalan salah hitung", ramalf: "Jarak fokus di ramalan salah hitung", ramalm: "Perbesaran di ramalan salah hitung",
    },
    tantangan: { judul: "Ramalan yang tepat", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 3`, asli: () => "" },
  },
  {
    id: "saring", judul: "Lab Pemisahan: Pasir dan Garam", topik: "Filtrasi dan evaporasi", lkpd: "LKPD 6.3 versi Lab",
    mapel: "IPA", jenjang: "VIII", nomorBab: 6, bab: "Bab 6 — Pemisahan Campuran dan Aplikasinya",
    url: "/lab/pemisahan.html?bagian=1", mb: 2, data: 10, sela: 5, temuan: "garam ikut lolos dari saringan", isi: "residu dan filtrat, massa pasir, efisiensi, kadar garam, dugaan, dan skor ramalan",
    langkah: {
      dugaan1: "Menebak dulu", saring: "Menyaring air laut berpasir", timbang: "Menimbang pasir, menghitung efisiensi", dugaan2: "Menebak sisa penguapan", uapkan: "Menguapkan filtratnya", garam: "Menghitung kadar garam", tantangan: r => `Ramalan ${Math.min(3, (r.baris || 0) + 1)} dari 3`,
    },
    sabar: { saring: 6, tantangan: 7 },
    dugaan: [
      { kunci: "d1", tanya: "Air laut berpasir disaring. Yang lolos ke gelas bawah…", opsi: ["Air saja", "Air dan garamnya", "Air, garam, dan pasir halus"], benar: 1 },
      { kunci: "d2", tanya: "Filtratnya diuapkan sampai kering. Yang tersisa…", opsi: ["Tidak ada, airnya kan sudah bening", "Garam", "Pasir halus"], benar: 1 },
    ],
    salah: {
      luber: "Menuang terlalu penuh", residu: "Belum tahu apa yang menjadi residu", filtrat: "Mengira filtrat hanya air", neraca: "Salah membaca neraca", wadah: "Massa kertas atau cawan belum dikurangkan", persen: "Persennya belum tepat", ...HITUNG,
      ramalair: "Massa air laut di ramalan salah hitung", ramalef: "Efisiensi di ramalan salah hitung", ramalcara: "Cara pemisahannya belum cocok",
    },
    tantangan: { judul: "Ramalan yang tepat", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 3`, asli: () => "" },
  },
  {
    id: "suling", judul: "Lab Pemisahan: Penyulingan", topik: "Destilasi dan titik didih", lkpd: "LKPD 6.5 versi Lab",
    mapel: "IPA", jenjang: "VIII", nomorBab: 6, bab: "Bab 6 — Pemisahan Campuran dan Aplikasinya",
    url: "/lab/pemisahan.html?bagian=2", mb: 2, data: 10, sela: 5, temuan: "yang titik didihnya rendah keluar dulu", isi: "suhu tiap menit, titik didih, volume etanol, efisiensi, dugaan, dan skor ramalan",
    langkah: {
      dugaan1: "Menebak dulu", suling: r => `Menyuling, suhu ke-${Math.min(4, (r.data || 0) + 1)}`, hasil: "Menghitung hasil dan efisiensi", dugaan2: "Menebak kalau pendinginnya mati", dingin: "Mematikan air pendingin", tantangan: r => `Ramalan ${Math.min(3, (r.baris || 0) + 1)} dari 3`,
    },
    sabar: { suling: 7, tantangan: 7 },
    dugaan: [
      { kunci: "d1", tanya: "Campuran etanol dan air dipanaskan. Yang keluar lebih dulu…", opsi: ["Etanol, titik didihnya 78 °C", "Air, titik didihnya 100 °C", "Keduanya bersamaan"], benar: 0 },
      { kunci: "d2", tanya: "Air pendinginnya dimatikan. Tetesannya…", opsi: ["Tetap menetes seperti biasa", "Berhenti, uapnya lolos ke udara", "Menetes lebih cepat"], benar: 1 },
    ],
    salah: {
      termometer: "Salah membaca termometer", tampung: "Belum tahu cairan apa yang tertampung", tukar: "Gelas tampungnya terlambat atau terlalu cepat diganti", grafik: "Belum bisa membaca bagian mendatar di grafik", volume: "Salah membaca gelas ukur", persen: "Persennya belum tepat", balik: "Pembagian terbalik", kondensor: "Belum paham tugas kondensor",
      baca: "Salah mengambil angka dari tabel", hitung: "Hitungannya belum tepat", ramaldidih: "Salah menebak zat yang keluar dulu", ramalef: "Efisiensi di ramalan salah hitung", ramalcara: "Cara pemisahannya belum cocok",
    },
    tantangan: { judul: "Ramalan yang tepat", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 3`, asli: () => "" },
  },
];
// Lab IPA kelas IX
const LAB_IX = [
  {
    id: "mata", judul: "Lab Bola Mata", topik: "Pupil, akomodasi, dan kacamata", lkpd: "LKPD 1.3 versi Lab",
    mapel: "IPA", jenjang: "IX", nomorBab: 1, bab: "Bab 1 — Sistem Koordinasi dan Homeostasis Tubuh Manusia",
    url: "/lab/mata.html", mb: 1, data: 13, sela: 5, temuan: "di mana bayangan jatuh di dalam mata", isi: "garis tengah pupil, titik jauh dua pasien, kekuatan kacamata, dugaan, dan skor ramalan",
    langkah: {
      dugaan1: "Menebak dulu", pupil: r => `Mengukur pupil saat ${["terang", "redup", "gelap"][r.baris || 0] || "gelap"}`, luas: "Membandingkan luas pupil", dugaan2: "Menebak lensa mata", akomodasi: "Mendekatkan papan huruf",
      titikjauh: r => `Mengukur titik jauh ${r.baris ? "Naufal" : "Hana"}`, kacamata: r => `Memilih kacamata ${r.baris ? "Naufal" : "Hana"}`, tebal: "Membandingkan dua kacamata", nenek: "Memeriksa mata Nenek", tantangan: r => `Ramalan ${Math.min(3, (r.baris || 0) + 1)} dari 3`,
    },
    sabar: { titikjauh: 7, kacamata: 6, tantangan: 7 },
    dugaan: [
      { kunci: "d1", tanya: "Lampu kamar tiba-tiba padam. Pupilmu akan…", opsi: ["Mengecil", "Tetap", "Melebar"], benar: 2 },
      { kunci: "d2", tanya: "Papan yang jauh didekatkan. Supaya tetap tajam, lensa mata…", opsi: ["Menipis", "Tetap", "Menebal"], benar: 2 },
    ],
    salah: {
      mistar: "Salah membaca mistar pupil", kuadrat: "Luas belum dikuadratkan dari garis tengahnya", pita: "Salah membaca pita ukur", titikjauh: "Titik jauh diambil bukan di batas tajam", lensa: "Lensa kacamata yang dicoba belum pas", bayangan: "Letak bayangan terhadap retina belum tepat", minus: "Mengira titik jauh yang dekat perlu minus kecil", data: "Salah mengambil angka PR", balik: "Pembagian terbalik", ...HITUNG,
    },
    tantangan: { judul: "Ramalan yang tepat", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 3`, asli: () => "" },
  },
  {
    id: "ercis1", judul: "Lab Kebun Ercis: Satu Sifat", topik: "Dominan, resesif, dan perbandingan 3 : 1", lkpd: "LKPD 4.2 versi Lab",
    mapel: "IPA", jenjang: "IX", nomorBab: 4, bab: "Bab 4 — Pewarisan Sifat dan Bioteknologi",
    url: "/lab/ercis.html?bagian=1", mb: 1, data: 8, sela: 5, temuan: "sifat resesif bisa tersembunyi lalu muncul lagi", isi: "banyak biji kuning dan hijau dari tiga persilangan, peluang, dugaan, dan skor ramalan",
    langkah: {
      dugaan1: "Menebak dulu", silang1: "Menyilangkan KK × kk", papan1: "Mengisi papan KK × kk", dugaan2: "Menebak biji keturunan kedua", silang2: "Menyilangkan Kk × Kk", papan2: "Mengisi papan Kk × Kk", banyak: "Menambah data sampai 800 biji", misteri: "Menguji tanaman tanpa label", tantangan: r => `Ramalan ${Math.min(3, (r.baris || 0) + 1)} dari 3`,
    },
    sabar: { silang2: 6, papan2: 7, tantangan: 7 },
    dugaan: [
      { kunci: "d1", tanya: "Ercis kuning (KK) disilangkan dengan hijau (kk). Biji anaknya…", opsi: ["Kuning semua", "Separuh kuning, separuh hijau", "Hijau kekuningan"], benar: 0 },
      { kunci: "d2", tanya: "Kk × Kk, keduanya kuning. Biji hijau pada 40 keturunannya…", opsi: ["Tidak ada sama sekali", "Muncul, kira-kira seperempatnya", "Muncul, kira-kira separuhnya"], benar: 1 },
    ],
    salah: {
      hitungb: "Salah menghitung biji di baki", papan: "Salah mengisi papan persilangan", peluang: "Peluangnya belum tepat", dominan: "Mengira gen resesifnya hilang", banyakdata: "Belum melihat pengaruh banyaknya data", uji: "Uji silang belum paham", balik: "Dibagi, seharusnya dikali", ...HITUNG,
    },
    tantangan: { judul: "Ramalan yang tepat", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 3`, asli: () => "" },
  },
  {
    id: "ercis2", judul: "Lab Kebun Ercis: Dua Sifat", topik: "Gamet, papan 16 kotak, dan 9 : 3 : 3 : 1", lkpd: "LKPD 4.3 versi Lab",
    mapel: "IPA", jenjang: "IX", nomorBab: 4, bab: "Bab 4 — Pewarisan Sifat dan Bioteknologi",
    url: "/lab/ercis.html?bagian=2", mb: 1, data: 11, sela: 5, temuan: "tiap sifat diturunkan sendiri-sendiri", isi: "macam gamet, isi papan, hasil 160 biji, peluang bulat hijau, dugaan, dan skor ramalan",
    langkah: {
      dugaan1: "Menebak dulu", gamet: "Menyusun gamet BbKk", papan4: "Mengisi papan 16 kotak", panen4: "Menghitung panen 160 biji", banding: "Membandingkan hasil dan ramalan", bibit: "Memilih bibit yang tidak berubah", tantangan: r => `Ramalan ${Math.min(3, (r.baris || 0) + 1)} dari 3`,
    },
    sabar: { papan4: 7, panen4: 7, tantangan: 7 },
    dugaan: [
      { kunci: "d1", tanya: "Dua tanaman bulat kuning disilangkan. Bisakah muncul biji bulat hijau?", opsi: ["Bisa", "Tidak mungkin"], benar: 0 },
    ],
    salah: {
      gamet: "Macam gametnya belum tepat", papan: "Salah mengisi papan 16 kotak", hitungb: "Salah menghitung biji di baki", bibit: "Homozigot dan heterozigot tertukar", peluang: "Peluangnya belum tepat", ...HITUNG,
    },
    tantangan: { judul: "Ramalan yang tepat", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 3`, asli: () => "" },
  },
  {
    id: "arus", judul: "Lab Rangkaian Listrik: Arus dan Tegangan", topik: "Memasang amperemeter dan voltmeter", lkpd: "LKPD 5.2 versi Lab",
    mapel: "IPA", jenjang: "IX", nomorBab: 5, bab: "Bab 5 — Listrik, Magnet, dan Energi Alternatif",
    url: "/lab/listrik.html?bagian=1", mb: 1, data: 6, sela: 5, temuan: "arus sebelum dan sesudah lampu sama", isi: "tegangan, kuat arus, muatan yang lewat, dugaan, dan skor ramalan",
    langkah: {
      dugaan1: "Menebak dulu", pasang: r => `Merangkai, langkah ${Math.min(3, (r.baris || 0) + 1)} dari 3`, ukur: r => `Mengukur dengan ${(r.baris || 0) + 1} baterai`, pindah: "Mengukur sesudah lampu", muatan: "Menghitung muatan", tantangan: r => `Ramalan ${Math.min(3, (r.baris || 0) + 1)} dari 3`,
    },
    sabar: { pasang: 7, ukur: 6, tantangan: 7 },
    dugaan: [
      { kunci: "d1", tanya: "Arus sebelum masuk lampu 0,20 A. Arus sesudah keluar dari lampu…", opsi: ["Kurang dari 0,20 A", "Tetap 0,20 A", "0 A, sudah habis"], benar: 1 },
    ],
    salah: {
      bantuan: "Meminta bantuan saat merangkai", meter: "Salah membaca jarum alat ukur", habis: "Mengira arus habis dipakai lampu", satuan: "Menit belum diubah ke sekon", batas: "Rumus batas ukur belum tepat", muatan: "Rumus Q = I × t belum tepat", jam: "Sekon belum tepat diubah ke jam", rusak: "Letak kerusakan rangkaian salah tebak", ...HITUNG,
    },
    tantangan: { judul: "Ramalan yang tepat", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 3`, asli: () => "" },
  },
  {
    id: "ohm", judul: "Lab Rangkaian Listrik: Hukum Ohm", topik: "Tegangan, arus, dan hambatan", lkpd: "LKPD 5.3 versi Lab",
    mapel: "IPA", jenjang: "IX", nomorBab: 5, bab: "Bab 5 — Listrik, Magnet, dan Energi Alternatif",
    url: "/lab/listrik.html?bagian=2", mb: 1, data: 13, sela: 5, temuan: "arus sebanding dengan tegangan", isi: "tegangan dan arus dua resistor, hambatan, dugaan, dan skor ramalan",
    langkah: {
      dugaan1: "Menebak dulu", ukur: r => `Resistor 20 Ω, ${(r.baris || 0) + 1} baterai`, grafik: "Membaca grafik", bagi: "Membagi tegangan dengan arus", dugaan2: "Menebak resistor yang lebih besar", ukur2: r => `Resistor 47 Ω, ${(r.baris || 0) + 1} baterai`, banding: "Membandingkan dua garis", tantangan: r => `Ramalan ${Math.min(3, (r.baris || 0) + 1)} dari 3`,
    },
    sabar: { ukur: 6, ukur2: 6, tantangan: 7 },
    dugaan: [
      { kunci: "d1", tanya: "Tegangan pada resistor dibuat dua kali lipat. Arusnya…", opsi: ["Tetap", "Dua kali lipat", "Setengahnya"], benar: 1 },
      { kunci: "d2", tanya: "Resistor 20 Ω diganti 47 Ω pada tegangan yang sama. Arusnya…", opsi: ["Lebih besar", "Sama saja", "Lebih kecil"], benar: 2 },
    ],
    salah: {
      meter: "Salah membaca jarum alat ukur", mili: "mA belum tepat diubah ke A", ohm: "Rumus hukum Ohm terbalik", grafik: "Belum bisa membaca bentuk grafik", curam: "Mengira garis curam berarti hambatan besar", kawat: "Pengaruh ukuran kawat atau hambatan tubuh belum paham", ...HITUNG,
    },
    tantangan: { judul: "Ramalan yang tepat", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 3`, asli: () => "" },
  },
  {
    id: "seri", judul: "Lab Rangkaian Listrik: Seri", topik: "Arus tetap, tegangan terbagi", lkpd: "LKPD 5.4 versi Lab",
    mapel: "IPA", jenjang: "IX", nomorBab: 5, bab: "Bab 5 — Listrik, Magnet, dan Energi Alternatif",
    url: "/lab/listrik.html?bagian=3", mb: 1, data: 6, sela: 5, temuan: "di rangkaian seri tegangannya terbagi", isi: "arus dan tegangan tiap lampu, dugaan, dan skor ramalan",
    langkah: {
      dugaan1: "Menebak dulu", ukur: r => `Mengukur dengan ${(r.baris || 0) + 1} lampu`, banding: "Membaca grafik arus", dugaan2: "Menebak kalau satu lampu dilepas", copot: "Melepas satu lampu", tantangan: r => `Ramalan ${Math.min(3, (r.baris || 0) + 1)} dari 3`,
    },
    sabar: { ukur: 7, tantangan: 7 },
    dugaan: [
      { kunci: "d1", tanya: "Lampu kedua disusun berbaris di jalur yang sama. Terangnya…", opsi: ["Tetap terang", "Keduanya lebih redup", "Hanya lampu kedua yang redup"], benar: 1 },
      { kunci: "d2", tanya: "Satu dari tiga lampu seri dilepas. Lampu lainnya…", opsi: ["Ikut mati", "Tetap menyala", "Menyala lebih terang"], benar: 0 },
    ],
    salah: {
      bantuan: "Meminta bantuan saat merangkai", meter: "Salah membaca jarum alat ukur", jumlah: "Tegangan tiap lampu belum tepat dijumlahkan", ganti: "Hambatan pengganti belum tepat", rumah: "Susunan lampu di rumah belum tepat", ohm: "Rumus hukum Ohm terbalik", bagi: "Pembagian tegangan belum tepat", ...HITUNG,
    },
    tantangan: { judul: "Ramalan yang tepat", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 3`, asli: () => "" },
  },
  {
    id: "paralel", judul: "Lab Rangkaian Listrik: Paralel", topik: "Tegangan sama, arus bercabang", lkpd: "LKPD 5.5 versi Lab",
    mapel: "IPA", jenjang: "IX", nomorBab: 5, bab: "Bab 5 — Listrik, Magnet, dan Energi Alternatif",
    url: "/lab/listrik.html?bagian=4", mb: 1, data: 6, sela: 5, temuan: "arus dari baterai adalah jumlah arus cabangnya", isi: "arus dari baterai dan tegangan tiap lampu, dugaan, dan skor ramalan",
    langkah: {
      dugaan1: "Menebak dulu", ukur: r => `Mengukur dengan ${(r.baris || 0) + 1} lampu`, banding: "Membaca grafik arus", dugaan2: "Menebak kalau satu lampu dilepas", copot: "Melepas satu lampu", tantangan: r => `Ramalan ${Math.min(3, (r.baris || 0) + 1)} dari 3`,
    },
    sabar: { ukur: 7, tantangan: 7 },
    dugaan: [
      { kunci: "d1", tanya: "Lampu kedua dipasang di jalurnya sendiri. Arus dari baterai…", opsi: ["Tetap", "Berkurang", "Bertambah"], benar: 2 },
      { kunci: "d2", tanya: "Satu dari tiga lampu paralel dilepas. Lampu lainnya…", opsi: ["Ikut mati", "Tetap menyala", "Menyala lebih terang"], benar: 1 },
    ],
    salah: {
      bantuan: "Meminta bantuan saat merangkai", meter: "Salah membaca jarum alat ukur", jumlah: "Arus cabang belum tepat dijumlahkan", ganti: "Hambatan pengganti belum tepat", rumah: "Susunan lampu di rumah belum tepat", ohm: "Rumus hukum Ohm terbalik", mcb: "Jumlah arus belum dibandingkan dengan batasnya", ...HITUNG,
    },
    tantangan: { judul: "Ramalan yang tepat", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 3`, asli: () => "" },
  },
  {
    id: "medan", judul: "Lab Magnet: Medan Magnet", topik: "Garis medan, jarak, dan benda yang ditarik", lkpd: "LKPD 5.7 versi Lab",
    mapel: "IPA", jenjang: "IX", nomorBab: 5, bab: "Bab 5 — Listrik, Magnet, dan Energi Alternatif",
    url: "/lab/magnet.html?bagian=1", mb: 1, data: 19, sela: 5, temuan: "garis medan keluar dari kutub U dan masuk ke S", isi: "arah kompas di delapan titik, banyak klip, hasil uji enam benda, dugaan, dan skor ramalan",
    langkah: {
      dugaan1: "Menebak dulu", kompas: "Memindahkan kompas ke delapan titik", serbuk: "Menaburkan serbuk besi", dugaan2: "Menebak pengaruh kertas", klip: r => `Menghitung klip, ${[0, 5, 10, 15, 20][r.baris || 0] || 0} lembar kertas`, banding: "Membaca grafik klip", benda: r => `Menguji benda ${Math.min(6, (r.baris || 0) + 1)} dari 6`, tantangan: r => `Ramalan ${Math.min(3, (r.baris || 0) + 1)} dari 3`,
    },
    sabar: { klip: 6, tantangan: 7 },
    dugaan: [
      { kunci: "d1", tanya: "Kompas di dekat kutub U magnet. Ujung merah jarumnya…", opsi: ["Menjauhi kutub U", "Menuju kutub U", "Tetap ke arah utara Bumi"], benar: 0 },
      { kunci: "d2", tanya: "Kertas diselipkan, klip yang terangkat berkurang karena…", opsi: ["Jaraknya bertambah", "Kertas menyerap magnetnya", "Kertasnya berat"], benar: 0 },
    ],
    salah: {
      klip: "Salah menghitung klip yang menggantung", arah: "Arah garis medan tertukar", rapat: "Mengira medan paling kuat di tengah magnet", uji: "Belum bisa memisahkan satu variabel", logam: "Mengira semua logam ditarik magnet, atau sebaliknya", kutub: "Tarik-menarik dan tolak-menolak kutub tertukar", selisih: "Selisihnya salah hitung", persen: "Persennya salah hitung", ...HITUNG,
    },
    tantangan: { judul: "Ramalan yang tepat", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 3`, asli: () => "" },
  },
  {
    id: "induksi", judul: "Lab Magnet: Elektromagnet dan Trafo", topik: "Lilitan, arus induksi, dan trafo", lkpd: "LKPD 5.8 versi Lab",
    mapel: "IPA", jenjang: "IX", nomorBab: 5, bab: "Bab 5 — Listrik, Magnet, dan Energi Alternatif",
    url: "/lab/magnet.html?bagian=2", mb: 1, data: 19, sela: 5, temuan: "arus induksi timbul hanya kalau medannya berubah", isi: "banyak klip empat lilitan, arah jarum galvanometer, tegangan trafo, dugaan, dan skor ramalan",
    langkah: {
      dugaan1: "Menebak dulu", lilit: r => `Menghitung klip, ${[10, 20, 30, 40][r.baris || 0] || 10} lilitan`, banding: "Membaca grafik lilitan", dugaan2: "Menebak magnet yang diam", gerak: r => `Menggerakkan magnet, ${Math.min(4, (r.baris || 0) + 1)} dari 4`, trafo: r => `Mengukur trafo, ${[100, 300, 600][r.baris || 0] || 100} lilitan`, pola: "Mencari pola trafo", searah: "Memberi trafo arus searah", tantangan: r => `Ramalan ${Math.min(3, (r.baris || 0) + 1)} dari 3`,
    },
    sabar: { lilit: 6, trafo: 6, tantangan: 7 },
    dugaan: [
      { kunci: "d1", tanya: "Lilitan elektromagnet dibuat dua kali lebih banyak. Klip yang terangkat…", opsi: ["Tetap", "Kira-kira dua kalinya", "Setengahnya"], benar: 1 },
      { kunci: "d2", tanya: "Magnet diam di dalam kumparan. Jarum galvanometer…", opsi: ["Menyimpang terus", "Menunjuk nol"], benar: 1 },
    ],
    salah: {
      klip: "Salah menghitung klip yang menggantung", rata: "Rata-ratanya salah hitung", grafik: "Belum bisa membaca grafik lilitan", induksi: "Arah atau besar arus induksi belum tepat", meter: "Salah membaca jarum voltmeter", searah: "Mengira trafo bekerja dengan arus searah", sebanding: "Klip tiap lilitan belum tepat", balik: "Lilitan primer dan sekunder tertukar", konsep: "Penerapan elektromagnet dan induksi belum paham", ...HITUNG,
    },
    tantangan: { judul: "Ramalan yang tepat", ada: k => k.skor != null, jarak: k => -k.skor, hasil: k => `${k.skor} dari 3`, asli: () => "" },
  },
];

export const DAFTAR_LAB = [
  {
    id: "labi", judul: "Lab Labi-labi", topik: "Percepatan dan grafik v–t", lkpd: "LKPD 4.3 versi Lab",
    mapel: "IPA", jenjang: "VII", nomorBab: 4, bab: "Bab 4 — Gerak dan Gaya",
    url: "/lab/labi.html", mb: 3, data: 4, sela: 3, temuan: "arti percepatan", isi: "data perjalanan, dugaan, dan skor tiru grafik",
    langkah: {
      dugaan1: "Menebak dulu", jalan1: "Menyetir, Perjalanan 1", baca: r => `Membaca speedometer, foto ${(r.baris || 0) + 1}`, ubah: "Mengubah km/jam ke m/s", salin: "Menyalin ke LKPD",
      grafik: "Menggambar grafik v–t", hitung: r => `Menghitung percepatan, bagian ${Math.min(3, (r.baris || 0) + 1)} dari 3`, makna: "Mengartikan tanda minus", dugaan2: "Menebak lagi, gasnya diganti",
      jalan2: "Menyetir, Perjalanan 2", baca2: "Membaca foto Perjalanan 2", hitung2: "Menghitung percepatan gas kedua", banding: "Membandingkan dua gas", tiru: "Tantangan tiru grafik",
    },
    sabar: { salin: 8, grafik: 12 },
    dugaan: [
      { kunci: "d1", tanya: "Jarum speedometer ditahan di 43 km/jam. Garis v–t-nya…", opsi: ["Naik, labi-labi terus melaju", "Mendatar, labi-labinya diam", "Mendatar, kecepatannya tetap"], benar: 2 },
      { kunci: "d2", tanya: "GAS DALAM dibanding GAS PELAN, garis naiknya…", opsi: ["Lebih curam", "Sama curam", "Lebih landai"], benar: 0 },
    ],
    salah: {
      diam: "Garis mendatar dikira labi-labi diam", mundur: "Tanda minus dikira mundur", tanda: "Tanda minus saat REM hilang", waktu: "Memakai waktu sejak berangkat, bukan lama bagiannya",
      bagi: "Perubahan kecepatan belum dibagi waktu", awal: "v awal belum dikurangkan", tukar: "v awal dan v akhir tertukar", balik: "Pembagian terbalik", kali: "Dikali, padahal seharusnya dibagi",
      satuan: "km/jam dan m/s tercampur", selang: "Salah menghitung lama bagiannya", ambil: "Kecepatan diambil dari foto lain", koma: "Letak koma bergeser", skala: "Satu garis kecil dibaca 5 km/jam",
      ubah: "Mengubah km/jam ke m/s belum tepat", hitung: "Hasil bagi belum tepat", baca: "Jarum speedometer salah dibaca",
    },
    tantangan: { judul: "Tiru grafik, skor terbaik", jarak: k => -(k.skor + "abc".indexOf(k.tingkat) / 10), hasil: k => `${k.skor}%`, asli: k => TINGKAT[k.tingkat] || "" },
  },
  {
    id: "troli", judul: "Lab Troli", topik: "Hukum Newton II", lkpd: "LKPD 4.4 versi Lab",
    mapel: "IPA", jenjang: "VII", nomorBab: 4, bab: "Bab 4 — Gerak dan Gaya",
    url: "/lab/troli.html", mb: 2, data: 8, sela: 4, temuan: "a = F / m", isi: "hasil ukur, dugaan, dan kotak misteri",
    langkah: {
      dugaan1: "Menebak dulu", p1: r => `Percobaan 1, data ${Math.min(4, (r.baris || 0) + 1)} dari 4`, banding1: "Membandingkan data Percobaan 1", grafik1: "Menggambar grafik",
      dugaan2: "Menebak lagi, massa diubah", p2: r => `Percobaan 2, data ${Math.min(4, (r.baris || 0) + 1)} dari 4`, banding2: "Membandingkan data Percobaan 2", simpul: "Menyimpulkan", misteri: "Kotak misteri",
    },
    sabar: { grafik1: 12 },
    dugaan: [
      { kunci: "d1", tanya: "Gaya tarik 2 kali lipat, percepatannya…", opsi: ["Tetap sama", "2 kali lipat", "4 kali lipat"], benar: 1 },
      { kunci: "d2", tanya: "Massa 2 kali lipat, percepatannya…", opsi: ["2 kali lipat", "Tetap sama", "Jadi setengahnya"], benar: 2 },
    ],
    salah: {
      balik: "Pembagian terbalik, waktu dibagi kecepatan", tukar: "Kecepatan dan waktu tertukar", kali: "Kecepatan dikali waktu",
      jumlah: "Kecepatan dan waktu dijumlah atau dikurang", v: "Kecepatan akhir ditulis sebagai percepatan", t: "Waktu ditulis sebagai percepatan",
      koma: "Letak koma bergeser", baca: "Salah membaca layar pencatat", hitung: "Hasil bagi belum tepat",
    },
    tantangan: { judul: "Kotak misteri, ukuran paling dekat", jarak: k => Math.abs(k.x - k.M), hasil: k => kg(k.x), asli: k => `sebenarnya ${kg(k.M)}` },
  },
  ...LAB_BAB_6_7,
  ...LAB_BAB_1_5,
  ...LAB_VIII,
  ...LAB_IX,
];
export const cariLab = id => DAFTAR_LAB.find(l => l.id === id) || null;
// Selama sesi, kartu lab tampil di Beranda siswa. Tertutup sendiri setelah 12 jam kalau guru lupa menutupnya.
export const sesiTerbuka = (m, now) => !!m.sesi && now - m.sesi < 12 * 3600000;

const UMUM = { buka: "Baru masuk", selesai: "Rangkuman", bebas: "Main bebas" };
export const labelLangkah = (r, lab) => { const l = lab.langkah[r.fase] || UMUM[r.fase] || "Berjalan"; return typeof l === "function" ? l(r) : l; };

const MENIT = 60000;
// Kelompok yang memanggil guru dan belum dijawab. Panggilan lebih dari 40 menit dianggap sudah lewat.
export const angkatTangan = (r, now) => !!r?.tangan && !(r.dijawab >= r.tangan) && now - r.tangan < 40 * MENIT;
// Alasan sebuah komputer perlu didatangi guru, atau null. Lebih dari 3 jam diam = pelajarannya memang sudah selesai.
export function perluBantuan(r, now, lab) {
  if (r.tuntas) return null;
  if ((r.coba || 0) >= 3) return `${r.coba} kali salah di langkah yang sama`;
  const diam = Math.floor((now - (r.t || now)) / MENIT);
  return diam >= (lab.sabar[r.fase] || 5) && diam < 180 ? `${diam} menit tidak ada kemajuan` : null;
}

// Satu komputer = satu kelompok (operator + pencatat). Siswa di luar `siswa` (kelas lain, akun terhapus) diabaikan.
export function kelompokLab(hasil, siswa, now, lab) {
  const akun = new Map(siswa.map(s => [s.id, s])), grup = new Map();
  Object.entries(hasil || {}).forEach(([sid, r]) => {
    if (!r || !akun.has(sid)) return;
    const id = akun.has(r.oleh) ? r.oleh : sid, g = grup.get(id) || { id, anggota: [], r };
    g.anggota.push(akun.get(sid));
    if (sid === id) g.r = r;
    grup.set(id, g);
  });
  const nilai = g => (g.bantu ? 0 : g.r.tuntas ? 2 : 1);
  return [...grup.values()].map(g => ({ ...g, anggota: g.anggota.sort((a, b) => (b.id === g.id) - (a.id === g.id)), bantu: perluBantuan(g.r, now, lab) }))
    .sort((a, b) => nilai(a) - nilai(b) || (a.r.data || 0) - (b.r.data || 0) || String(a.anggota[0].nama).localeCompare(String(b.anggota[0].nama), "id"));
}

// Bahan diskusi kelas: sebaran dugaan awal, kesalahan yang paling banyak muncul, dan hasil tantangan terbaik.
export function bahanDiskusi(lab, kelompok) {
  const dugaan = lab.dugaan.map(d => {
    const n = d.opsi.map((_, i) => kelompok.filter(g => g.r.dugaan?.[d.kunci] === i).length);
    return { ...d, n, total: n.reduce((a, b) => a + b, 0) };
  }).filter(d => d.total > 0);
  const salah = Object.entries(lab.salah).map(([jenis, label]) => ({ jenis, label, n: kelompok.filter(g => g.r.salah?.[jenis] > 0).length })).filter(x => x.n > 0).sort((a, b) => b.n - a.n).slice(0, 4);
  const terbaik = kelompok.filter(g => g.r.kotak && (lab.tantangan.ada?.(g.r.kotak) ?? true)).sort((a, b) => lab.tantangan.jarak(a.r.kotak) - lab.tantangan.jarak(b.r.kotak)).slice(0, 3);
  return { dugaan, salah, terbaik };
}

export function useLabStore(fb, currentUser) {
  const { db, ref, get, onValue, update, serverTimestamp } = fb;
  const isGuru = currentUser?.role === "guru", myId = currentUser?.id || null;
  const [semua, setSemua] = useState({});         // guru: { labId: { siswaId: catatan } }
  const [milik, setMilik] = useState({});         // siswa: { labId: catatan }
  const [labDitolak, setLabDitolak] = useState(false); // rules labHasil belum di-publish

  useEffect(() => {
    setSemua({}); setMilik({}); setLabDitolak(false);
    if (!myId) return;
    // Firebase membatalkan listener permanen saat ditolak, jadi dipasang ulang tiap 30 detik sampai rules di-publish
    const dengar = (path, onData) => {
      let lepas = () => {}, mati = false, t = null;
      const pasang = () => { lepas = onValue(ref(db, path), s => { setLabDitolak(false); onData(s.val()); }, () => { setLabDitolak(true); if (!mati) t = setTimeout(pasang, 30000); }); };
      pasang();
      return () => { mati = true; clearTimeout(t); lepas(); };
    };
    const u = isGuru ? [dengar("labHasil", v => setSemua(v || {}))] : DAFTAR_LAB.map(l => dengar(`labHasil/${l.id}/${myId}`, v => setMilik(p => ({ ...p, [l.id]: v }))));
    return () => u.forEach(f => f());
  }, [myId, isGuru]);

  const getLabHasil = labId => semua[labId] || {};
  const getLabSaya = labId => milik[labId] || null;
  const isLabTuntas = (siswaId, labId) => !!(isGuru ? semua[labId]?.[siswaId] : siswaId === myId ? milik[labId] : null)?.tuntas;

  // Data terakhir langsung dari server saat lab dibuka. Internet putus → null, lab memakai salinan di perangkat.
  const muatLab = async labId => {
    if (!myId || isGuru) return null;
    try { return (await withTimeout(get(ref(db, `labHasil/${labId}/${myId}`)), 6000)).val(); } catch { return getLabSaya(labId); }
  };

  // Dipanggil tiap ada kemajuan. Catatan sendiri wajib berhasil; catatan teman boleh gagal (mis. dia sudah punya data dari akunnya sendiri).
  const simpanLab = async (labId, { keadaan, ringkas }) => {
    if (!myId || isGuru) return;
    const r = JSON.parse(JSON.stringify(ringkas)); // Firebase menolak seluruh catatan kalau ada satu nilai undefined
    const lama = getLabSaya(labId), teman = r.pasangan && r.pasangan !== myId ? r.pasangan : null;
    const isi = {
      oleh: myId, pasangan: teman, fase: r.fase, baris: r.baris || 0, data: r.data || 0, coba: r.coba || 0,
      dugaan: { d1: r.dugaan?.[0] ?? null, d2: r.dugaan?.[1] ?? null }, salah: r.salah || null, kotak: r.kotak || null, keadaan, t: serverTimestamp(),
    };
    if (r.fase === "dugaan1") isi.mulai = serverTimestamp();
    if (!r.tuntas) isi.tuntas = null; else if (!lama?.tuntas) isi.tuntas = serverTimestamp();
    await update(ref(db, `labHasil/${labId}/${myId}`), isi);
    if (lama?.pasangan && lama.pasangan !== teman) update(ref(db), { [`labHasil/${labId}/${lama.pasangan}`]: null }).catch(() => {});
    if (teman) update(ref(db, `labHasil/${labId}/${teman}`), { ...isi, pasangan: myId }).catch(() => {});
  };

  // Siswa menekan "Panggil guru" dari dalam lab; guru menjawabnya dari layar Pantau dan siswanya langsung melihat jawabannya.
  const panggilGuru = async (labId, nyala) => { if (!myId || isGuru) return; await update(ref(db, `labHasil/${labId}/${myId}`), nyala ? { tangan: serverTimestamp(), dijawab: null } : { tangan: null, dijawab: null }); };
  const jawabTangan = async (labId, siswaId) => { await update(ref(db, `labHasil/${labId}/${siswaId}`), { dijawab: serverTimestamp() }); };

  const kosongkanLab = async (labId, ids) => {
    const patch = {};
    ids.forEach(id => { if (semua[labId]?.[id]) patch[`labHasil/${labId}/${id}`] = null; });
    if (Object.keys(patch).length) await update(ref(db), patch);
  };

  return { panggilGuru, jawabTangan, getLabHasil, getLabSaya, isLabTuntas, muatLab, simpanLab, kosongkanLab, isLabDitolak: () => labDitolak };
}
