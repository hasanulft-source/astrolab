// Astrolab — hitungan rapor perkembangan (murni, tanpa Firebase). Dipakai layar Rapor siswa, Rapor orang tua, dan salinan data.
import { fmtDl } from "./helpers";

export function buildRapor({ rec = {}, boosts = {}, tugas = [], subs = [], siswaId, mapel, jenjang, isSusulanAktif = () => false, tugasAvg = null, tanggalSAS = null }) {
  const boostArr = Object.values(boosts || {});
  const boostOf = key => boostArr.filter(b => b.komponen === key).reduce((a, b) => a + (Number(b.nilai) || 0), 0);
  const nums = o => Object.values(o || {}).filter(v => typeof v === "number");
  const avg = a => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);

  // Tugas yang dihitung sudah disaring tugasSemester (utils/tugas.js), sama dengan yang dipakai rata-ratanya
  const relevan = tugas.filter(t => t.mapel === mapel && t.jenjang === jenjang && t.status !== "scheduled" && t.graded !== false
    && (!Array.isArray(t.assignedTo) || t.assignedTo.includes(siswaId)));
  const subOf = id => subs.find(s => s.siswaId === siswaId && s.tugasId === id);
  const dikerjakan = relevan.filter(t => subOf(t.id)).length;
  const terlewatList = relevan.filter(t => !subOf(t.id) && fmtDl(t.deadline).tone === "bad" && !isSusulanAktif(t.id, siswaId));

  const sumatifVals = nums(rec.sumatif), kuisVals = nums(rec.kuis);
  const withBoost = (base, key) => {
    const boost = boostOf(key);
    if (typeof base !== "number") return { val: null, boost: 0 };
    return { val: Math.min(100, base + boost), boost };
  };
  const det = {
    sumatif: sumatifVals.length ? `${sumatifVals.length} bab dinilai` : "Belum dinilai",
    tugasAstrolab: relevan.length ? `${dikerjakan} dikerjakan${terlewatList.length ? ` · ${terlewatList.length} terlewat` : ""}` : "Belum ada tugas",
    uts: "", uas: tanggalSAS && new Date() < new Date(`${tanggalSAS}T00:00:00`)
      ? `Dijadwalkan ${new Date(`${tanggalSAS}T00:00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "long" })}`
      : "Belum dilaksanakan", kuis: kuisVals.length ? `${kuisVals.length} kuis` : "Belum dinilai", portofolio: "Belum dinilai",
  };
  const komponen = [
    { key: "sumatif", label: "Sumatif per bab", bobot: 10, ...withBoost(avg(sumatifVals), "sumatif") },
    { key: "tugasAstrolab", label: "Tugas Astrolab", bobot: 20, ...withBoost(tugasAvg, "tugasAstrolab") },
    { key: "uts", label: "STS", bobot: 20, ...withBoost(rec.uts, "uts") },
    { key: "uas", label: "SAS", bobot: 20, ...withBoost(rec.uas, "uas") },
    { key: "kuis", label: "Kuis harian", bobot: 10, ...withBoost(avg(kuisVals), "kuis") },
    { key: "portofolio", label: "Portofolio", bobot: 20, ...withBoost(rec.portofolio, "portofolio") },
  ].map(k => ({ ...k, det: typeof k.val === "number" ? (k.key === "uts" || k.key === "uas" || k.key === "portofolio" ? "" : det[k.key]) : (det[k.key] || "Belum dinilai") }));
  // Tugas Astrolab yang 0 karena semua terlewat tetap ditampilkan, detailnya menjelaskan kenapa.
  const terisi = komponen.filter(k => typeof k.val === "number");
  const tb = terisi.reduce((a, k) => a + k.bobot, 0);
  const nilai = tb ? terisi.reduce((a, k) => a + k.val * k.bobot, 0) / tb : null;
  const sts = typeof rec.uts === "number" ? rec.uts : null;
  const lanjutan = typeof rec.asesmenLanjutan === "number" ? rec.asesmenLanjutan : null;
  return { mapel, komponen, terisi: terisi.length, nilai, sts, lanjutan, terlewat: terlewatList.length };
}
