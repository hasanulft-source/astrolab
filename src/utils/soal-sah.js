// Kelengkapan satu soal sebelum terbit (murni, tanpa tampilan). Hasilnya kalimat pendek yang menyebut kekurangannya, atau null.
import { bacaAngka } from "./kuis-nilai";

const isi = v => String(v ?? "").trim(), kosong = a => (a || []).some(x => !isi(x)), kembar = a => new Set((a || []).map(x => isi(x).toLowerCase())).size !== (a || []).length;
function opsi(q, banyak) {
  if ((q.opsi || []).length < 2) return "Butuh minimal dua pilihan";
  if (kosong(q.opsi)) return "Ada pilihan yang masih kosong";
  if (kembar(q.opsi)) return "Ada dua pilihan yang sama";
  if (banyak ? !(q.jawaban || []).length : q.jawaban === undefined || q.jawaban === null || q.opsi[q.jawaban] === undefined) return "Jawaban benarnya belum dipilih";
  return null;
}
function tabelLatihan(q) {
  if (!q.tabel?.length) return "Tabelnya belum diambil dari Excel";
  if (!q.jawaban?.length) return "Tabelnya belum punya sel yang berisi rumus";
  for (const [k, x] of (q.lanjutan || []).entries()) { if (!isi(x.pertanyaan)) return `Pertanyaan analisis ${k + 1} masih kosong`; if (kosong(x.opsi)) return `Ada pilihan kosong di analisis ${k + 1}`; }
  return null;
}
export function kurangSoal(q) {
  if (!isi(q?.pertanyaan || q?.soal)) return "Pertanyaannya belum ditulis";
  switch (q.type) {
    case "pg": return opsi(q);
    case "komplex": return opsi(q, true);
    case "tf": return q.jawaban === 0 || q.jawaban === 1 ? null : "Jawaban benarnya belum dipilih";
    case "excel": return !(q.headers || []).length || !(q.table || []).length ? "Tabelnya masih kosong" : opsi(q);
    case "pasang": {
      if ((q.kiri || []).length < 2) return "Butuh minimal dua pasangan"; if (kosong(q.kiri) || kosong(q.kanan)) return "Ada pasangan yang masih kosong";
      return q.kiri.every((_, i) => q.kanan[(q.jawaban || [])[i]] !== undefined) ? null : "Ada yang belum dipasangkan";
    }
    case "sandbox": return tabelLatihan(q);
    case "angka": {
      const a = bacaAngka(q.jawabanAngka); if (a === null) return "Jawabannya belum diisi";
      if (String(Math.abs(a)).replace(".", "").length > 7) return "Jawabannya terlalu panjang untuk papan angka siswa"; // papan angka siswa menerima 7 angka
      return (q.pilihanSatuan || []).length && !q.pilihanSatuan.includes(q.satuan) ? "Satuan yang benar belum ada di pilihannya" : null;
    }
    case "geser": {
      const a = bacaAngka(q.min), b = bacaAngka(q.maks), l = bacaAngka(q.langkah), j = bacaAngka(q.jawabanAngka); if (a === null || b === null || a >= b) return "Batas kiri harus lebih kecil dari batas kanan";
      if (!(l > 0) || (b - a) / l > 2000) return "Jarak antarangkanya belum pas"; if (j === null) return "Jawabannya belum diisi"; return j < a || j > b ? "Jawabannya di luar batas" : null;
    }
    case "urut": return (q.urutan || []).length < 3 ? "Butuh minimal tiga langkah" : kosong(q.urutan) ? "Ada langkah yang masih kosong" : kembar(q.urutan) ? "Ada dua langkah yang sama" : null;
    case "grafik": {
      const T = q.titik || []; if (T.length < 2) return "Butuh minimal dua titik"; if (T.some(p => !isi(p.x) || bacaAngka(p.y) === null)) return "Ada titik yang belum diisi";
      if (kembar(T.map(p => p.x))) return "Ada dua titik di tempat yang sama"; const m = bacaAngka(q.maksY); return m !== null && T.some(p => bacaAngka(p.y) > m) ? "Ada titik yang lebih tinggi dari sumbu tegaknya" : null;
    }
    case "pseudocode": return !isi(q.kode) ? "Programnya belum ditulis" : !isi(q.jawabanBenar) ? "Keluaran yang benar belum ditulis" : null;
    case "debug": return !isi(q.kodeBuggy) ? "Programnya belum ditulis" : !(Number(q.barisBug) >= 1 && Number(q.barisBug) <= String(q.kodeBuggy).split("\n").length) ? "Baris yang salah belum dipilih" : !isi(q.perbaikanBenar) ? "Perbaikannya belum ditulis" : null;
    default: return null;
  }
}

// Angka sumbu yang enak dibaca: kelipatan 1, 2, atau 5, paling banyak sekitar sembilan garis
export function sumbuPas(maks) { const m = Math.max(1e-6, maks), p = 10 ** Math.floor(Math.log10(m)), g = [.1, .2, .5, 1, 2, 5, 10].map(x => +(x * p).toPrecision(6)).find(x => m / x <= 9) || p; return { langkah: g, maks: +(Math.ceil(m / g - 1e-9) * g).toPrecision(8) }; }

// Yang disimpan ke data: teks dirapikan, angka jadi angka, isian kosong dibuang, dan pasangan yang urutannya masih sama persis diacak.
// kunciTetap = true kalau sudah ada yang mengumpulkan, supaya jawaban lama tetap menunjuk pasangan yang sama.
export function rapikanSoal(q, { kunciTetap = false, acak = Math.random } = {}) {
  const x = { ...q, poin: Math.max(1, Number(q.poin) || 10) }, angka = k => { const v = bacaAngka(x[k]); if (v === null) delete x[k]; else x[k] = v; };
  ["pertanyaan", "pembahasan", "kataKunci", "panduanNilai", "satuan"].forEach(k => { if (typeof x[k] === "string") x[k] = x[k].trim(); });
  ["pembahasan", "gambar", "tabel"].forEach(k => { if (!x[k] || (Array.isArray(x[k]) && !x[k].length)) delete x[k]; });
  if (x.type === "angka" || x.type === "geser") { angka("jawabanAngka"); x.toleransi = Math.abs(bacaAngka(x.toleransi) || 0); }
  if (x.type === "angka") { const s = [...new Set((x.pilihanSatuan || []).map(isi).filter(Boolean))]; if (s.length > 1) x.pilihanSatuan = s; else delete x.pilihanSatuan; }
  if (x.type === "geser") ["min", "maks", "langkah"].forEach(angka);
  if (x.type === "grafik") {
    x.titik = (x.titik || []).map(p => ({ x: bacaAngka(p.x) ?? isi(p.x), y: bacaAngka(p.y) ?? 0 })); x.toleransi = Math.abs(bacaAngka(x.toleransi) || 0); angka("maksY"); angka("langkah"); angka("minY");
    const pas = sumbuPas(Math.max(...x.titik.map(p => p.y), 1)); if (!(x.maksY > 0)) x.maksY = pas.maks; if (!(x.langkah > 0)) x.langkah = pas.langkah;
  }
  if (x.type === "urut") x.urutan = x.urutan.map(isi);
  if (x.type === "pasang" && !kunciTetap && x.jawaban.length === x.kanan.length && x.jawaban.length > 1 && x.jawaban.every((j, i) => j === i)) {
    const u = x.kanan.map((_, i) => i); do for (let i = u.length - 1; i > 0; i--) { const j = Math.floor(acak() * (i + 1)); [u[i], u[j]] = [u[j], u[i]]; } while (u.every((v, i) => v === i));
    x.kanan = u.map(i => q.kanan[i]); x.jawaban = q.jawaban.map(j => u.indexOf(j));
  }
  return JSON.parse(JSON.stringify(x)); // membuang undefined, yang ditolak Firebase
}
