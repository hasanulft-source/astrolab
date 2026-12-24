// Astrolab — menilai tugas (murni, tanpa tampilan dan tanpa Firebase). Aturannya sama persis dengan versi lama di App.jsx,
// ditambah empat bentuk soal baru: angka, urut, geser, grafik.
import { fuzzyMatchText } from "./helpers";
import { jumlahButir, nilaiSandbox, sandboxSelesai } from "./rumus";

export const MANUAL = ["essay", "refleksi"];
export const isManual = s => MANUAL.includes(s?.type);

// Sidik soal: berubah kalau soal ditambah, dihapus, diurutkan ulang, atau diganti tipenya.
export const sidikSoal = soal => (soal || []).map((s, i) => s?.id || `#${i}:${s?.type || "?"}:${String(s?.pertanyaan || s?.soal || "").slice(0, 40)}`).join("|");

// "9,8" dan "9.8" sama. Titik ribuan tidak dipakai di soal, jadi titik selalu dibaca sebagai desimal.
export const bacaAngka = v => { const s = String(v ?? "").trim().replace(",", "."); return s === "" || Number.isNaN(Number(s)) ? null : Number(s); };
const dekat = (a, b, tol) => a !== null && b !== null && Math.abs(a - b) <= (Number(tol) || 0) + 1e-9;

export function terjawab(s, a) {
  if (a === undefined || a === null) return false;
  if (s?.type === "sandbox") return !!sandboxSelesai(s, a);
  if (s?.type === "pseudocode" || s?.type === "essay") return !!String(a).trim();
  if (s?.type === "debug") return !!a.baris && !!String(a.perbaikan || "").trim();
  if (s?.type === "refleksi") return ["k1", "k2", "k3", "k4"].every(k => String(a[k] || "").trim());
  if (s?.type === "pasang") return (s.kiri || []).every((_, k) => a[k] !== undefined && a[k] !== null && a[k] !== "");
  if (s?.type === "angka") return bacaAngka(a.angka) !== null && (!(s.pilihanSatuan || []).length || !!a.satuan);
  if (s?.type === "grafik") return (s.titik || []).every((_, k) => typeof a[k] === "number");
  if (Array.isArray(a)) return a.length > 0;
  return true;
}
// Sudah disentuh walau belum lengkap (untuk "Keluar dulu?" dan tombol Lanjut)
export const adaIsi = a => a !== undefined && a !== null && a !== "" && !(Array.isArray(a) && !a.length) && !(typeof a === "object" && !Array.isArray(a) && !Object.values(a).some(v => v !== null && v !== undefined && v !== "" && !(typeof v === "object" && !Object.keys(v).length)));

// true | false | null (perlu dinilai guru)
export function benarSoal(s, a) {
  switch (s.type) {
    case "pg": case "tf": case "excel": return a === s.jawaban;
    case "komplex": return (a || []).slice().sort().join(",") === (s.jawaban || []).slice().sort().join(",");
    case "pasang": return !!s.jawaban?.every((j, ki) => (a || {})[ki] === j);
    case "pseudocode": return fuzzyMatchText(a, s.jawabanBenar);
    case "debug": return Number(a?.baris) === Number(s.barisBug) && fuzzyMatchText(a?.perbaikan, s.perbaikanBenar);
    case "essay": case "refleksi": return null;
    case "angka": return dekat(bacaAngka(a?.angka), bacaAngka(s.jawabanAngka), s.toleransi) && (!(s.pilihanSatuan || []).length || a?.satuan === s.satuan);
    case "geser": return dekat(bacaAngka(a), bacaAngka(s.jawabanAngka), s.toleransi);
    case "urut": return Array.isArray(a) && a.length === (s.urutan || []).length && a.every((x, i) => x === i);
    case "grafik": return (s.titik || []).length > 0 && s.titik.every((p, k) => dekat(typeof a?.[k] === "number" ? a[k] : null, bacaAngka(p.y), s.toleransi));
    default: return false;
  }
}

// Jawaban yang disimpan di submission untuk pembahasan dan analisis guru
export function catatJawaban(s, a) {
  switch (s.type) {
    case "pg": case "tf": case "excel": return { pickedAnswer: a ?? null };
    case "komplex": return { pickedMulti: a || [] };
    case "pasang": return { pickedPasang: a || {} };
    case "pseudocode": return { pickedText: a || "" };
    case "debug": return { pickedDebug: { baris: a?.baris ?? null, perbaikan: a?.perbaikan || "" } };
    case "essay": return { jawabanEssay: a || "", statusNilai: "perlu_dinilai" };
    case "refleksi": return { jawabanRefleksi: a || { k1: "", k2: "", k3: "", k4: "" }, statusNilai: "perlu_dinilai" };
    case "angka": return { pickedAngka: a?.angka ?? null, pickedSatuan: a?.satuan ?? null };
    case "geser": return { pickedAngka: a ?? null };
    case "urut": return { pickedUrut: a || [] };
    case "grafik": return { pickedTitik: a || {} };
    default: return {};
  }
}

// soal = daftar soal sesuai urutan TAMPIL (tiap soal membawa _origIdx), jawaban = { indeksTampil: jawaban }
export function nilaiTugas(t, soal, jawaban, susulan) {
  let totalPoin = 0, correctCount = 0; const soalResults = [], total = soal.length;
  soal.forEach((s, i) => {
    const a = jawaban[i];
    if (s.type === "sandbox") { nilaiSandbox(s, a, s._origIdx ?? i).forEach(it => { if (it.correct) { totalPoin += it.poinSoal; correctCount++; } soalResults.push(it); }); return; }
    const poinSoal = s.poin || Math.floor(t.poinMax / total), correct = benarSoal(s, a);
    if (correct === true) { totalPoin += poinSoal; correctCount++; }
    soalResults.push({ origIdx: s._origIdx ?? i, soalId: s.id, correct, poinSoal, ...catatJawaban(s, a) });
  });
  const otomatis = (t.soal || []).filter(s => !isManual(s)).reduce((n, s) => n + jumlahButir(s), 0) || 1;
  let nilai = Math.round((correctCount / otomatis) * 100);
  // Susulan dengan nilai maksimal: nilai dan poinnya diturunkan sebanding
  if (susulan && typeof susulan.nilaiMaks === "number" && nilai > susulan.nilaiMaks) { totalPoin = Math.round(totalPoin * (nilai > 0 ? susulan.nilaiMaks / nilai : 0)); nilai = susulan.nilaiMaks; }
  if (t.graded === false) totalPoin = Math.round(totalPoin * 0.2); // latihan khusus: 20 persen poin
  return { nilai, poinDapat: totalPoin, correctCount, total: soal.reduce((n, s) => n + jumlahButir(s), 0), soalResults, hasEssay: (t.soal || []).some(isManual) };
}

// Status satu soal di pembahasan: "b" benar, "s" salah, "t" menunggu guru
export function statusSoal(s, r, byId = {}) {
  if (s.type === "sandbox") return [r, ...(s.lanjutan || []).map((_, k) => byId[`${s.id}#${k}`])].every(x => x?.correct) ? "b" : "s";
  if (isManual(s)) return r?.statusNilai === "dinilai" ? ((r.nilaiEssay || 0) >= 60 ? "b" : "s") : "t";
  return r?.correct === true ? "b" : "s";
}
export function hasilPerSoal(t, sub) {
  const byIdx = {}, byId = {}; (sub?.soalResults || []).forEach(r => { byIdx[r.origIdx] = r; if (r.soalId) byId[r.soalId] = r; });
  return (t.soal || []).map((soal, idx) => { const r = byId[soal.id] || byIdx[idx], lanjut = (soal.lanjutan || []).map((_, k) => byId[`${soal.id}#${k}`]); return { soal, idx, r, lanjut, status: statusSoal(soal, r, byId) }; });
}

export const HURUF = "ABCDEFGHIJ";
export const NAMA_TIPE = { pg: "Pilihan ganda", tf: "Benar atau salah", komplex: "Pilih beberapa", pasang: "Memasangkan", essay: "Esai", excel: "Rumus tabel", sandbox: "Tabel latihan", pseudocode: "Algoritma", debug: "Cari kesalahan", refleksi: "Refleksi", angka: "Isi angka", urut: "Mengurutkan", geser: "Perkiraan", grafik: "Gambar grafik" };
