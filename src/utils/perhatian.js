// "Siswa perlu perhatian" — SATU definisi untuk Dashboard dan halaman Siswa (Des 2026).
// Murni: hanya membaca store, bisa dites tanpa Firebase.
//   nilai_rendah    rata-rata tugas di bawah KKTP
//   kumpul_rendah   mengumpulkan kurang dari 70% tugas yang tenggatnya sudah lewat
//   tren_turun      3 nilai terakhir menurun berturut-turut per mapel
//   absen_berturut  2+ tugas terakhir tidak dikumpulkan (tanpa susulan aktif)
//   login_lama      tidak login > 7 hari PADAHAL ada tugas berjalan, terbit ≥ 3 hari, yang belum dikumpulkan.
//                   Libur (tidak ada tugas) dan minggu pertama setelah libur tidak membuat satu kelas ditandai.
import { mapelJenjang } from "./kelas";
import { fmtDl } from "./helpers";

const KKTP = 70, BATAS_KUMPUL = 70, BATAS_LOGIN = 7, JEDA_TERBIT = 3, HARI = 864e5;
const waktu = v => (typeof v === "number" ? v : Date.parse(v) || 0); // submittedAt tersimpan sebagai teks ISO

export function hitungPerhatian(store, jenjang, now = Date.now()) {
  const subs = store.getSubs();
  const tugas = store.getTugas().filter(t => t.jenjang === jenjang && t.status !== "scheduled");
  const lewat = t => fmtDl(t.deadline).tone === "bad";
  const mapels = mapelJenjang(jenjang);
  const hasil = [];
  store.getAllSiswa(jenjang).forEach(s => {
    const triggers = [];
    const milik = tugas.filter(t => !Array.isArray(t.assignedTo) || t.assignedTo.includes(s.id));
    const punya = new Map(milik.map(t => [t.id, t]));
    const ss = subs.filter(x => x.siswaId === s.id && punya.has(x.tugasId));
    const sudah = new Set(ss.map(x => x.tugasId));
    const dinilai = ss.filter(x => typeof x.nilai === "number" && punya.get(x.tugasId).graded !== false);

    if (dinilai.length) {
      const rata = Math.round(dinilai.reduce((n, x) => n + x.nilai, 0) / dinilai.length);
      if (rata < KKTP) triggers.push({ type: "nilai_rendah", label: `Rata-rata tugas ${rata}` });
    }

    const wajib = milik.filter(t => lewat(t) || sudah.has(t.id)).length;
    if (wajib && Math.round(ss.length / wajib * 100) < BATAS_KUMPUL) triggers.push({ type: "kumpul_rendah", label: `Mengumpulkan ${ss.length} dari ${wajib} tugas` });

    mapels.forEach(mapel => {
      const tiga = dinilai.filter(x => punya.get(x.tugasId).mapel === mapel)
        .sort((a, b) => waktu(b.submittedAt) - waktu(a.submittedAt)).slice(0, 3).map(x => x.nilai);
      if (tiga.length === 3 && tiga[0] < tiga[1] && tiga[1] < tiga[2]) triggers.push({ type: "tren_turun", label: `Tren turun ${mapel} (${tiga[2]}→${tiga[1]}→${tiga[0]})` });
    });

    let absen = 0;
    for (const t of milik.filter(lewat).sort((a, b) => new Date(b.deadline) - new Date(a.deadline))) {
      if (sudah.has(t.id) || store.isSusulanAktif(t.id, s.id)) break;
      if (++absen >= 3) break;
    }
    if (absen >= 2) triggers.push({ type: "absen_berturut", label: `Absen ${absen}${absen >= 3 ? "+" : ""} tugas berturut` });

    const terakhir = store.getLastSeen(s.id);
    const terbit = t => Math.max(waktu(t.createdAt), waktu(t.scheduledAt));
    if (terakhir && milik.some(t => !lewat(t) && !sudah.has(t.id) && now - terbit(t) >= JEDA_TERBIT * HARI)) {
      const hari = Math.floor((now - terakhir) / HARI);
      if (hari > BATAS_LOGIN) triggers.push({ type: "login_lama", label: `Tidak login ${hari} hari` });
    }

    if (triggers.length) hasil.push({ siswa: s, triggers, severity: triggers.length });
  });
  return hasil.sort((a, b) => b.severity - a.severity || a.siswa.nama.localeCompare(b.siswa.nama));
}

// Dipisah menurut tindak lanjut: siswa dianggap selesai kalau semua pemicunya sudah pernah ditandai;
// pemicu baru memunculkannya lagi. Kedua halaman memakai angka `perlu` yang sama.
export function pisahPerhatian(store, jenjang, now = Date.now()) {
  const tl = store.getTindakLanjut ? store.getTindakLanjut() : {};
  const beres = p => { const r = tl[p.siswa.id]; return !!r && p.triggers.every(x => (r.tipe || []).includes(x.type)); };
  const semua = hitungPerhatian(store, jenjang, now);
  return { perlu: semua.filter(p => !beres(p)), selesai: semua.filter(beres) };
}
