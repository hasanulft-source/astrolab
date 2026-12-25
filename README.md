# Astrolab Classroom

Aplikasi kelas untuk siswa, guru, dan orang tua. Dibuat dengan React 19, Vite 8, dan Firebase Realtime Database, dipasang sebagai PWA di Vercel.

## Menjalankan

```bash
npm install
npm run dev      # coba di komputer
npm run build    # periksa sebelum dikirim
npx eslint src/a6
```

## Letak berkas

| Letak | Isi |
| --- | --- |
| `src/App.jsx` | Data (`useStore`), notifikasi, dan pintu masuk. Tidak ada tampilan di sini. |
| `src/a6/siswa`, `src/a6/guru`, `src/a6/ortu` | Layar tiap peran. `aplikasi.jsx` di tiap folder memetakan nama rute ke layarnya. |
| `src/a6/peta.js` | Menu bawah, menu guru, dan rute yang termasuk tab. |
| `src/a6/rangka.jsx` | Kerangka: tab, layar dorong, lembar, kabar, tombol kembali. |
| `src/a6/dasar.jsx`, `src/a6/ikon.jsx` | Potongan bersama: baris, tombol, sakelar, ikon. |
| `src/a6/pegas.js` | Semua gerak, bunyi, dan getar. |
| `src/a6/soal` | Empat belas bentuk soal: mengerjakan dan pembahasannya. |
| `src/a6/bersama` | Layar yang dipakai lebih dari satu peran: pesan, materi, lab, rekap semester. |
| `src/a6/isi/bab` | Isi bawaan tiap BAB dan katalognya. Lihat bagian di bawah. |
| `src/a6/bab` | Halaman BAB, materi yang dibuka selangkah demi selangkah, cek awal dan cek akhir. |
| `src/a6/alat` | Alat interaktif di dalam materi: grafik, gaya, dan percobaan kecil yang bisa digeser. |
| `src/utils` | Hitungan tanpa tampilan: nilai, tugas, absensi, jadwal, ujian, rapor. |
| `src/utils/kelas.js` | Daftar kelas dan mapelnya. Semua layar membaca dari sini, gurunya mengubah lewat layar Kelas dan mapel. |
| `src/utils/jadwal-sekolah.js` | Jadwal mengajar dan jam bel resmi sekolah, dipakai sebagai isian awal. Ganti berkas ini kalau jadwalnya berganti. |
| `src/utils/layar-ios.js` | Tinggi layar aplikasi yang dipasang di iPhone, dan jarak aman untuk poni. Pasangannya aturan `min-height` di `index.html`. |
| `src/a6/siswa/panggung.js` | Panggung tiga besar di Peringkat, digambar di satu kanvas dari potongan 3D di `src/a6/aset/pg_*.webp`. |
| `public/lab` | Delapan lab dalam enam berkas HTML yang bisa dibuka tanpa internet. |

Tiap peran diunduh terpisah, jadi HP siswa tidak ikut mengunduh layar guru.

Warna, huruf, dan jarak ada di bagian atas `src/a6/gaya.css`. Kelas CSS berawalan `a-`, khusus rekap semester `rp-`.

## Isi bawaan tiap BAB

Materi, latihan, kartu ingat, Tanya Bot, cek awal, dan cek akhir tiap BAB ada di dalam aplikasi, bukan di database. Season dan semester boleh diganti kapan saja, isinya tetap ada.

| Berkas | Isi |
| --- | --- |
| `src/a6/isi/bab/katalog.js` | Enam paket (IPA dan Informatika, kelas VII sampai IX): judul BAB, semester, nama pertemuan, dan lab. BAB tanpa `p` belum ditulis isinya, jadi siswa belum melihatnya. |
| `src/a6/isi/bab/ipa7-4.js` | Isi untuk siswa. Ditulis dengan pembantu di `susun.js`. Pada `pg` dan `cek`, pilihan pertama selalu yang benar, urutannya diacak sendiri. |
| `src/a6/isi/bab/ipa7-4.guru.js` | Bekal mengajar dan paket T1 sampai T4. Tidak diunduh aplikasi siswa. |
| `src/utils/isi-bab.js` | Aturan tampilnya: terbit, jadwal tiap pertemuan, semester, bab semester lalu, dan kemajuan siswa. |
| `src/a6/guru/jadwal-isi.jsx` | Guru mengatur kapan BAB dan tiap pertemuan muncul: sekaligus, bertahap, atau dibuka sendiri. |
| `src/a6/guru/pantau-isi.jsx` | Pantauan satu kelas dan satu siswa: pertemuan tuntas, soal yang masih salah, cek awal dan akhir. |

Yang disimpan di database hanya jadwal terbit dan kemajuan siswa. Rules yang sekarang sudah mengizinkannya.

- `settings/semester/isi/{id}` = `{ terbit, sem, p, k }`. `terbit` boleh tanggal yang belum tiba. `p` berisi waktu buka tiap pertemuan (`p3: 0` berarti ditahan). `k` berisi jadwal khusus satu kelas.
- `latihanProgress/{siswa}/isi||{id}…` = soal yang sudah dicoba (1 betul, 2 salah), skor latihan, waktu materi dibaca, serta hasil cek awal dan akhir.

Menambah BAB baru: tulis dua berkas seperti `ipa7-4`, lalu isi `p`, `muat`, dan `guru` di katalog. BAB baru selalu mulai sebagai draf sampai guru menerbitkannya di Materi, Isi bab.

## Menulis hitungan

Pembagian selalu tampil sebagai pecahan bergaris. Di berkas isi, tugas, dan pembahasan cukup ditulis `v = s / t` dengan spasi; `src/utils/pecahan.js` yang mencari pembilang dan penyebutnya. Satuan ditulis rapat (`m/s`), titik dua hanya untuk perbandingan (`3 : 4`). Tulisan yang memuat hitungan harus lewat `rapat` atau `Tulisan` dari `src/a6/dasar.jsx`.

## Rules Firebase

Ditempel sendiri di Firebase Console, bagian Realtime Database, tab Rules.

| Berkas | Kapan dipakai |
| --- | --- |
| `database.rules.json` | Selama versi lama masih dipakai siswa. Cocok untuk versi lama dan baru. |
| `database.rules.tahap2.json` | Sesudah versi baru terbit di `main`. Lebih ketat: siswa hanya bisa membaca percakapan dan permintaan susulannya sendiri. |
