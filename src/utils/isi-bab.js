// Isi bawaan per BAB: mana yang tampil di semester ini, mana yang sudah lewat, dan sejauh mana siswa mengerjakannya.
//   settings/semester/isi/{id}               { terbit: waktu | null, sem: "Ganjil" | "Genap" | null }   ditulis guru
//   latihanProgress/{siswaId}/isi||{id}         soal latihan yang sudah pernah dicoba
//   latihanProgress/{siswaId}/isi||{id}-p3__skor  hasil latihan satu pertemuan
//   latihanProgress/{siswaId}/isi||{id}__maju     { p1: waktu, …, awal: { b, n, t, j }, akhir: { … }, ulang: { … } }
// Tidak satu pun disentuh saat season atau semester diganti, dan tidak perlu rules baru.
import { useEffect, useState, useSyncExternalStore } from "react";
import { PAKET, cariBab, namaBab } from "../a6/isi/bab/katalog";
import { babCocok, judulBab, nomorBab, urutBab } from "./bab";
import { tingkat } from "./kelas";

const ROMAWI = ["VII", "VIII", "IX"];
export const semesterKini = store => (/genap/i.test(store?.getActivePeriode?.() || "") ? "Genap" : "Ganjil");
export const statusIsi = (store, id) => store?.semesterSettings?.isi?.[id] || {};
export const terbitIsi = (store, b) => !!b?.p && !!statusIsi(store, b.id).terbit;
export const semesterIsi = (store, b) => statusIsi(store, b.id).sem || b.sem;
export const paketBab = (mapel, jenjang) => PAKET[`${mapel}|${tingkat(jenjang)}`] || [];

// Semester yang baru lewat: di Genap, Ganjil kelas yang sama. Di Ganjil, Genap kelas sebelumnya.
export function babLalu(store, mapel, jenjang) {
  const kini = semesterKini(store), t = tingkat(jenjang);
  if (kini === "Genap") return paketBab(mapel, t).filter(b => semesterIsi(store, b) === "Ganjil");
  const i = ROMAWI.indexOf(t); return i > 0 ? paketBab(mapel, ROMAWI[i - 1]).filter(b => semesterIsi(store, b) === "Genap") : [];
}
// Boleh dibuka siswa: sudah terbit, dan semesternya sedang berjalan atau baru lewat
export const bolehDibuka = (store, jenjang, b) => terbitIsi(store, b) && ((paketBab(b.mapel, jenjang).some(x => x.id === b.id) && semesterIsi(store, b) === semesterKini(store)) || babLalu(store, b.mapel, jenjang).some(x => x.id === b.id));

// Semua BAB satu mapel untuk satu siswa. nama = nama-nama yang dipakai guru di materi, tugas, dan soal ("BAB 04", "Bab 4 — …"),
// digabung ke BAB bawaan yang sama. Berkas dari guru selalu tampil; yang mengikuti semester hanya isi bawaannya.
export function susunBab(store, jenjang, mapel, namaGuru) {
  const sisa = new Set(namaGuru), sem = semesterKini(store), paket = paketBab(mapel, jenjang), lalu = babLalu(store, mapel, jenjang), H = { kini: [], lalu: [] };
  const ambil = b => { const L = [...sisa].filter(n => babCocok(n, { nomorBab: b.no, bab: b.judul })); L.forEach(n => sisa.delete(n)); return L; };
  paket.forEach(b => {
    const nama = ambil(b), s = semesterIsi(store, b), tampil = terbitIsi(store, b) && (s === sem || lalu.includes(b));
    if (!nama.length && !tampil) return;
    (lalu.includes(b) ? H.lalu : H.kini).push({ id: b.id, no: b.no, judul: b.judul, bab: nama[0] || namaBab(b), nama: nama.length ? nama : [namaBab(b)], isi: tampil ? { ...b, mapel } : null });
  });
  lalu.filter(b => !paket.includes(b) && terbitIsi(store, b)).forEach(b => H.lalu.push({ id: b.id, no: b.no, judul: b.judul, bab: namaBab(b), nama: [], isi: { ...b, mapel }, tingkat: cariBab(b.id).tingkat }));
  sisa.forEach(n => H.kini.push({ id: null, no: nomorBab(n), judul: judulBab(n) || n, bab: n, nama: [n], isi: null }));
  const urut = (a, b) => urutBab(a.bab, b.bab); return { kini: H.kini.sort(urut), lalu: H.lalu.sort(urut) };
}

// ─── Kemajuan siswa ───
export const LULUS = 0.7;
export function majuIsi(store, b) {
  const m = store.getIsiMaju?.(b.id) || {}, P = (b.p || []).map((_, i) => { const s = store.getSkorLatihan?.("isi", `${b.id}-p${i + 1}`), baca = !!m["p" + (i + 1)], latih = !!s?.total && s.terbaik / s.total >= LULUS; return { baca, skor: s || null, latih, isi: (baca ? 0.5 : 0) + (latih ? 0.5 : s?.total ? 0.25 : 0) }; });
  const beres = P.filter(x => x.baca && x.latih).length, kini = P.findIndex(x => !(x.baca && x.latih));
  return { P, beres, n: P.length, kini: kini < 0 ? P.length : kini + 1, awal: m.awal || null, akhir: m.akhir || null, ulang: m.ulang || null, maju: P.length ? P.reduce((a, x) => a + x.isi, 0) / P.length : 0, mulai: !!m.awal || P.some(x => x.baca || x.skor) };
}

// ─── Memuat isinya ───
// Berkasnya diunduh sekali saat BAB dibuka. Kalau gagal (internet putus), layarnya menawarkan coba lagi.
const SIAP = new Map(), JANJI = new Map(), pendengar = new Set(), kabari = () => pendengar.forEach(f => f());
export function muatIsi(id, jenis = "muat") {
  const k = `${jenis}:${id}`; if (SIAP.has(k)) return Promise.resolve(SIAP.get(k)); if (JANJI.has(k)) return JANJI.get(k);
  const f = cariBab(id)?.[jenis]; if (!f) return Promise.reject(new Error("Isi BAB ini belum ada."));
  const j = f().then(m => { SIAP.set(k, m.default); JANJI.delete(k); kabari(); return m.default; }, e => { JANJI.delete(k); throw e; }); JANJI.set(k, j); return j;
}
export const isiSiap = (id, jenis = "muat") => SIAP.get(`${jenis}:${id}`) || null;
export function useIsi(id, jenis = "muat") {
  const isi = useSyncExternalStore(f => { pendengar.add(f); return () => pendengar.delete(f); }, () => (id ? isiSiap(id, jenis) : null)), [gagal, setGagal] = useState(false), [ke, setKe] = useState(0);
  useEffect(() => { if (!id || isi) return; let hidup = true; muatIsi(id, jenis).catch(() => { if (hidup) setGagal(true); }); return () => { hidup = false; }; }, [id, jenis, isi, ke]);
  return { isi, gagal, ulang: () => { setGagal(false); setKe(n => n + 1); } };
}

// Semua soal latihan bawaan satu BAB. Soal bernomor (kunci) supaya kemajuannya tidak hilang kalau kalimatnya diperbaiki.
// buat = soal hitungan yang angkanya baru tiap kali: { kunci, buat: acak => soal }
export const wujudSoal = (s, acak) => (s.buat ? { ...s.buat(acak), kunci: s.kunci } : s);
export const soalPertemuan = (isi, p) => isi?.pertemuan?.[p - 1]?.latihan || [];
export const soalBab = isi => (isi?.pertemuan || []).flatMap(p => p.latihan || []);
