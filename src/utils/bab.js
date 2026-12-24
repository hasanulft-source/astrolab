// Astrolab — nama bab (Des 2026). Bab bukan node sendiri di Firebase: namanya teks di tiga tempat, yaitu
// materiLatihan.bab, tugas.materi, dan latihanSoal.bab. Daftar, urutan, saran, dan penggantian namanya
// dikumpulkan di sini supaya ketiganya selalu ditulis sama.

const ROMAWI = ["", "i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"];
const AWALAN = /^\s*bab\s*(\d+|[ivx]+)\b[\s—–:.-]*/i;

// "Bab 4 — …", "BAB 04", "Bab IV: …" → 4. Tanpa nomor → 0, dan tampilan tidak boleh mengarang nomor sendiri.
export const nomorBab = b => { const m = /\bbab\s*(\d+|[ivx]+)\b/i.exec(String(b || "")); return m ? Number(m[1]) || Math.max(0, ROMAWI.indexOf(m[1].toLowerCase())) : 0; };
export const judulBab = b => String(b || "").replace(AWALAN, "").trim();
export const urutBab = (a, b) => (nomorBab(a) || 999) - (nomorBab(b) || 999) || String(a).localeCompare(String(b), "id", { numeric: true });

const kata = b => judulBab(b).toLowerCase().match(/[a-z]{4,}/g) || [];
// Bab yang sudah ada dipakai untuk lab kalau nomornya sama dan judulnya kosong ("BAB 06") atau memang serupa.
export const babCocok = (b, l) => nomorBab(b) === l.nomorBab && (!kata(b).length || kata(b).some(k => kata(l.bab).includes(k)));

const BAKU = {
  "IPA|VII": ["Hakikat Ilmu Sains dan Metode Ilmiah", "Zat dan Perubahannya", "Suhu, Kalor, dan Pemuaian", "Gerak dan Gaya", "Klasifikasi Makhluk Hidup", "Ekologi dan Pelestarian Lingkungan", "Bumi dan Tata Surya"],
};
// Saran nama lengkap untuk "BAB 03" atau "Suhu & Kalor". null kalau sudah pas atau tidak yakin.
export function saranBab(nama, jenjang, mapel) {
  const daftar = BAKU[`${mapel}|${jenjang}`];
  if (!daftar) return null;
  const k = kata(nama), n = nomorBab(nama);
  let pilih = 0, skor = 0;
  daftar.forEach((j, i) => { const s = kata(j).filter(x => k.includes(x)).length; if (s > skor) { skor = s; pilih = i + 1; } });
  if (!skor && !k.length && daftar[n - 1]) pilih = n;
  if (!pilih) return null;
  const baru = `Bab ${pilih} — ${daftar[pilih - 1]}`;
  return baru === nama ? null : baru;
}
export const namaBaku = (jenjang, mapel) => (BAKU[`${mapel}|${jenjang}`] || []).map((j, i) => `Bab ${i + 1} — ${j}`);

const rapikan = x => String(x || "").trim();
// Semua nama bab yang dipakai satu kelas dan mapel, beserta isinya.
export function daftarBab(store, jenjang, mapel) {
  const m = new Map();
  const tambah = (nama, jenis) => { const r = m.get(nama) || { nama, materi: 0, tugas: 0, soal: 0 }; r[jenis]++; m.set(nama, r); };
  const cocok = x => x.jenjang === jenjang && x.mapel === mapel;
  store.getMateriList().filter(cocok).forEach(x => tambah(rapikan(x.bab) || "Umum", "materi"));
  store.getTugasSemua().filter(x => cocok(x) && rapikan(x.materi)).forEach(x => tambah(rapikan(x.materi), "tugas"));
  store.getLatihanSoal().filter(cocok).forEach(x => tambah(rapikan(x.bab) || "Umum", "soal"));
  return [...m.values()].sort((a, b) => urutBab(a.nama, b.nama));
}

// Kunci progres latihan siswa: latihanProgress/{siswaId}/{kunci}
export const kunciLatihan = (mapel, bab) => `${mapel}||${bab}`.replace(/[.#$/[\]]/g, "-");

// Ganti nama bab. ubah = [{ mapel, dari, ke }]. Hasilnya satu patch untuk update() di akar, jadi semuanya berubah
// bersamaan atau tidak sama sekali. Progres latihan siswa ikut pindah supaya tidak kembali ke nol.
export function rencanaGantiBab({ materi, tugas, soal, progres }, jenjang, ubah) {
  const patch = {}, tujuan = new Map(ubah.map(u => [`${u.mapel}|${u.dari}`, rapikan(u.ke)]));
  const ke = (x, nama) => (x.jenjang === jenjang && tujuan.get(`${x.mapel}|${nama}`)) || null;
  materi.forEach(x => { const k = ke(x, rapikan(x.bab) || "Umum"); if (k) patch[`materiLatihan/${x.id}/bab`] = k; });
  tugas.forEach(x => { const k = rapikan(x.materi) && ke(x, rapikan(x.materi)); if (k) patch[`tugas/${x.id}/materi`] = k; });
  soal.forEach(x => { const k = ke(x, rapikan(x.bab) || "Umum"); if (k) patch[`latihanSoal/${x.id}/bab`] = k; });
  Object.entries(progres || {}).forEach(([id, p]) => {
    ["", "__skor"].forEach(akhir => {
      const pindah = ubah.map(u => [kunciLatihan(u.mapel, u.dari) + akhir, kunciLatihan(u.mapel, rapikan(u.ke)) + akhir]).filter(([a, b]) => a !== b);
      const asal = new Set(pindah.map(x => x[0]));
      if (![...asal].some(k => p[k])) return;
      const hasil = {};
      pindah.forEach(([, b]) => { if (p[b] && !asal.has(b)) hasil[b] = { ...p[b] }; });
      pindah.forEach(([a, b]) => { if (p[a]) hasil[b] = { ...p[a], ...hasil[b] }; });
      new Set(pindah.flat()).forEach(k => { if (p[k] || hasil[k]) patch[`latihanProgress/${id}/${k}`] = hasil[k] || null; });
    });
  });
  return patch;
}
