// Astrolab — kolam soal latihan mandiri dan tautan materi (murni, dipakai halaman lama dan tampilan baru).

// Key STABIL untuk progress latihan: hash teks pertanyaan.
// Soal dari tugas lama sering TIDAK punya `id` (codebase pakai origIdx sebagai fallback),
// jadi tracking by id gagal diam-diam. Hash teks selalu ada untuk soal sistem & upload.
export function latihanSoalKey(pertanyaan) {
  const str = (pertanyaan || "").trim().toLowerCase().replace(/\s+/g, " ");
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h * 33) ^ str.charCodeAt(i)) >>> 0;
  return "q" + h.toString(36);
}

// Soal bawaan punya kunci sendiri, jadi kemajuannya tidak hilang kalau kalimatnya diperbaiki atau angkanya berganti
export const kunciSoal = s => s.kunci || latihanSoalKey(s.pertanyaan);

// Dedup soal latihan by teks pertanyaan (soal sama bisa datang dari tugas & upload guru).
export function dedupSoal(arr) {
  const seen = new Set();
  const out = [];
  for (const s of arr) {
    const k = (s.pertanyaan || "").trim().toLowerCase();
    if (!k || seen.has(k)) continue;
    seen.add(k); out.push(s);
  }
  return out;
}

// Kolam soal Latihan Mandiri untuk 1 jenjang, SAMA PERSIS yang dilihat siswa:
// gabungan soal SISTEM (PG dari tugas yang sudah lewat deadline) + soal UPLOAD guru (/latihanSoal),
// dikelompokkan { mapel: { bab: soal[] } } dan sudah dedup. Tiap soal ditandai _sumber.
// semuaBentuk: ikutkan semua soal yang bisa dinilai otomatis, bukan cuma pilihan ganda (dipakai latihan di tampilan baru)
const OTOMATIS = ["pg", "tf", "komplex", "pasang", "angka", "urut", "geser", "grafik", "excel", "pseudocode", "debug"];
const layakLatih = (s, semua) => { if (!s.pertanyaan?.trim()) return false; if (s.type === "pg" || !s.type) return s.opsi?.length >= 2 && s.jawaban !== undefined && s.jawaban !== null; return semua && OTOMATIS.includes(s.type); };
export function collectLatihanPool(store, jenjang, semuaBentuk = false) {
  const map = {}; // "mapel||bab" -> soal[]
  const now = Date.now();
  store.getTugas().forEach(t => {
    if (t.jenjang !== jenjang) return;
    if (!t.materi?.trim() || !t.soal?.length || !t.deadline) return;
    const dl = new Date(t.deadline).getTime();
    if (isNaN(dl) || dl > now) return; // hanya tugas yang sudah lewat deadline
    const pg = t.soal.filter(s => s.type && layakLatih(s, semuaBentuk));
    if (!pg.length) return;
    const key = `${t.mapel || "Lainnya"}||${t.materi.trim()}`;
    (map[key] = map[key] || []).push(...pg.map(s => ({ ...s, pembahasan: s.pembahasan || "", _sumber: "sistem" })));
  });
  store.getLatihanSoal().filter(s => s.jenjang === jenjang).forEach(s => {
    const key = `${s.mapel || "Lainnya"}||${s.bab || "Umum"}`;
    (map[key] = map[key] || []).push({ ...s, pembahasan: s.pembahasan || "", _sumber: "upload" });
  });
  const grouped = {};
  Object.entries(map).forEach(([key, arr]) => {
    const [mapel, bab] = key.split("||");
    (grouped[mapel] = grouped[mapel] || {})[bab] = dedupSoal(arr);
  });
  return grouped;
}

// Ekstrak ID video YouTube dari berbagai bentuk URL (watch, youtu.be, embed, shorts, live) atau ID polos.
export function parseYoutubeId(url) {
  if (!url) return null;
  const u = url.toString().trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(u)) return u;
  const m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|[?&]v=)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
}

// Normalisasi URL embed web: tambahkan https:// kalau belum ada protokol.
export function normalizeEmbedUrl(url) {
  if (!url) return null;
  const s = url.toString().trim();
  if (!s) return null;
  const full = /^https?:\/\//i.test(s) ? s : `https://${s}`;
  return /^https?:\/\/[^\s.]+\.[^\s]+/i.test(full) ? full : null;
}
