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
| `src/utils` | Hitungan tanpa tampilan: nilai, tugas, absensi, jadwal, ujian, rapor. |
| `src/utils/kelas.js` | Daftar kelas dan mapelnya. Semua layar membaca dari sini, gurunya mengubah lewat layar Kelas dan mapel. |
| `src/utils/jadwal-sekolah.js` | Jadwal mengajar dan jam bel resmi sekolah, dipakai sebagai isian awal. Ganti berkas ini kalau jadwalnya berganti. |
| `src/utils/layar-ios.js` | Tinggi layar aplikasi yang dipasang di iPhone, dan jarak aman untuk poni. Pasangannya aturan `min-height` di `index.html`. |
| `src/a6/siswa/panggung.js` | Panggung tiga besar di Peringkat, digambar di satu kanvas dari potongan 3D di `src/a6/aset/pg_*.webp`. |
| `public/lab` | Delapan lab dalam enam berkas HTML yang bisa dibuka tanpa internet. |

Tiap peran diunduh terpisah, jadi HP siswa tidak ikut mengunduh layar guru.

Warna, huruf, dan jarak ada di bagian atas `src/a6/gaya.css`. Kelas CSS berawalan `a-`, khusus rekap semester `rp-`.

## Rules Firebase

Ditempel sendiri di Firebase Console, bagian Realtime Database, tab Rules.

| Berkas | Kapan dipakai |
| --- | --- |
| `database.rules.json` | Selama versi lama masih dipakai siswa. Cocok untuk versi lama dan baru. |
| `database.rules.tahap2.json` | Sesudah versi baru terbit di `main`. Lebih ketat: siswa hanya bisa membaca percakapan dan permintaan susulannya sendiri. |
