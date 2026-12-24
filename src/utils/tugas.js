// Astrolab — aturan tugas dari sisi siswa (murni, tanpa tampilan). Dipakai Beranda, Tugas, Detail, dan hasil.
import { fmtDl } from "./helpers";

export const ts = v => (v ? new Date(v).getTime() : 0);
export const poinTugas = t => (t.graded === false ? Math.round((t.poinMax || 0) * 0.2) : (t.poinMax || 0));
export const isLewat = t => fmtDl(t.deadline).tone === "bad"; // lewat = sudah lewat hari tenggat
export const untukSaya = (t, uid) => !Array.isArray(t.assignedTo) || t.assignedTo.includes(uid);
export const nSoal = t => t.soal?.length || 0;

// Tenggat tanpa jam = akhir hari itu (23.59 lokal)
export function deadlineEnd(dl) {
  if (!dl) return 0;
  if (typeof dl === "string" && !dl.includes("T")) {
    const [y, m, d] = dl.split("-").map(Number);
    return new Date(y, m - 1, d, 23, 59, 59, 999).getTime();
  }
  return new Date(dl).getTime();
}

// Semua tugas satu siswa, sudah dipilah. Urutan `kerjakan` = tenggat terdekat dulu (susulan memakai tenggat barunya).
export function pilahTugas(store, user, mapel = "semua") {
  const milik = store.getTugas().filter(t => t.jenjang === user.jenjang && (mapel === "semua" || t.mapel === mapel) && untukSaya(t, user.id));
  const semua = milik.filter(t => t.status !== "scheduled"), selesai = [], kerjakan = [], lewat = [];
  semua.forEach(t => {
    const sub = store.getSubBy(user.id, t.id), khusus = Array.isArray(t.assignedTo);
    if (sub) { selesai.push({ t, sub, khusus, tunggu: (sub.soalResults || []).some(r => r.statusNilai && r.statusNilai !== "dinilai") }); return; }
    const basi = isLewat(t), sus = basi && store.isSusulanAktif(t.id, user.id) ? store.getSusulan(t.id, user.id) : null;
    if (basi && !sus) { lewat.push({ t, khusus }); return; }
    if (t.status !== "aktif") return;
    kerjakan.push({ t, khusus, susulan: sus, batas: sus ? ts(sus.deadlineBaru) : deadlineEnd(t.deadline) || Infinity });
  });
  kerjakan.sort((a, b) => a.batas - b.batas || ts(b.t.createdAt) - ts(a.t.createdAt));
  selesai.sort((a, b) => ts(b.sub.submittedAt) - ts(a.sub.submittedAt));
  lewat.sort((a, b) => ts(b.t.deadline) - ts(a.t.deadline));
  const nanti = milik.filter(t => t.status === "scheduled" && t.scheduledAt).sort((a, b) => ts(a.scheduledAt) - ts(b.scheduledAt));
  return { kerjakan, selesai, lewat, nanti };
}

// Boleh dikerjakan sekarang juga?
export function bisaKerja(store, user, t) {
  const sus = store.isSusulanAktif(t.id, user.id), tutup = !!(t.periode && store.isSemesterClosed?.(t.periode));
  return { sus, tutup, bisa: !store.hasSub(user.id, t.id) && t.status === "aktif" && nSoal(t) > 0 && (!isLewat(t) || sus) && !tutup };
}

// Status permintaan akses susulan untuk tugas yang lewat tenggat: "minta" (belum pernah, ditolak, atau susulan lama sudah habis) | "menunggu"
export function statusAkses(store, t, uid) {
  const req = store.getAksesRequest(t.id, uid);
  if (req?.status === "pending") return { kode: "menunggu", req };
  return { kode: "minta", req, catatan: req?.status === "rejected" ? "Permintaan sebelumnya ditolak." : req?.status === "approved" ? "Kesempatan susulan sebelumnya sudah lewat." : null };
}

export const sisaWaktu = ms => {
  const h = Math.floor(ms / 86400000), j = Math.floor((ms % 86400000) / 3600000), m = Math.floor((ms % 3600000) / 60000);
  return h >= 1 ? [h, "hari"] : j >= 1 ? [j, "jam"] : [Math.max(1, m), "menit"];
};

// Teman yang sudah mengumpulkan satu tugas
export function kemajuanKelas(store, t) {
  const siswa = Array.isArray(t.assignedTo) ? store.getAllSiswa(t.jenjang).filter(s => t.assignedTo.includes(s.id)) : store.getAllSiswa(t.jenjang);
  const sudah = new Set(store.getSubs().filter(s => s.tugasId === t.id).map(s => s.siswaId));
  return { siswa, sudah, n: siswa.filter(s => sudah.has(s.id)).length, total: siswa.length };
}
