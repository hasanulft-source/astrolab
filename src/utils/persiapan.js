// Persiapan SAS: paket soal kembaran per submateri dan kemajuan siswa. Isinya di src/data/persiapan-sas.js, gambarnya di public/persiapan.
// Kemajuan dan skor tersimpan di latihanProgress/{siswaId}/{paketId||subId}, memakai fungsi latihan yang sudah ada.
import { latihanSoalKey as kunciSoal } from "./latihan";
import { JENJANG, daftarMapel, mapelJenjang, tingkat } from "./kelas";
import { useEffect, useSyncExternalStore } from "react";

// Bank soalnya besar, jadi baru diunduh kalau guru sudah mengisi tanggal SAS. Layar yang memakainya memanggil usePaket supaya
// tergambar ulang begitu isinya datang; sebelum itu paketUntuk dan paketSemua belum mengembalikan apa-apa.
let PAKET = null, janji = null; const pendengar = new Set();
const muat = () => (janji ||= import("../data/persiapan-sas").then(m => { PAKET = m.PAKET_PERSIAPAN; pendengar.forEach(f => f()); }).catch(() => { janji = null; }));
export function usePaket(store) {
  const perlu = Object.values(store?.getPersiapan?.() || {}).some(c => c?.tanggal);
  useEffect(() => { if (perlu) muat(); }, [perlu]);
  return useSyncExternalStore(f => { pendengar.add(f); return () => pendengar.delete(f); }, () => PAKET);
}

const HARI = 864e5;
const akhirHari = tgl => new Date(`${tgl}T23:59:59+07:00`).getTime();
// Paket dibentuk dari pengaturan guru (Profil guru → Persiapan SAS): tanggal per mapel + soal simulasi per kelas.
// Kisi-kisi/sub-materi statis (data/persiapan-sas.js) dipakai kalau tanggalnya dekat (±30 hari) dengan paket statis.
// Kartu tampil sejak tanggal diisi sampai sehari setelah ujian.
const fmtTgl = t => new Date(`${t}T00:00:00+07:00`).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
export function paketUntuk(store, jenjang, mapel = null) {
  if (!PAKET) return [];
  const cfg = store?.getPersiapan ? store.getPersiapan() : {};
  return mapelJenjang(jenjang).filter(m => !mapel || m === mapel).map(m => {
    const c = cfg[m] || {};
    if (!c.tanggal || Date.now() > akhirHari(c.tanggal) + HARI) return null;
    const st = PAKET.find(x => x.mapel === m && x.jenjang === tingkat(jenjang) && Math.abs(Date.parse(x.tgl) - Date.parse(c.tanggal)) <= 30 * HARI);
    const sim = c.simulasi && c.simulasi[jenjang] ? Object.values(c.simulasi[jenjang]).filter(q => q && q.pertanyaan) : [];
    return {
      id: st ? st.id : `sas-${c.tanggal}-${m}-${jenjang}`.toLowerCase(), mapel: m, jenjang, tgl: c.tanggal, tanggal: fmtTgl(c.tanggal),
      sub: st ? st.sub : [], simulasi: sim, jumlahSAS: st ? st.jumlahSAS : sim.length, bentuk: st ? st.bentuk : null,
    };
  }).filter(Boolean);
}

// Guru: semua paket yang tanggalnya diisi, tanpa batas waktu tampil (untuk panel progres di Profil guru).
export function paketSemua(store) {
  if (!PAKET) return [];
  const cfg = store?.getPersiapan ? store.getPersiapan() : {};
  const hasil = [];
  for (const [m, js] of daftarMapel().map(m => [m, JENJANG.filter(j => mapelJenjang(j).includes(m))])) {
    const c = cfg[m] || {};
    if (!c.tanggal) continue;
    for (const j of js) {
      const st = PAKET.find(x => x.mapel === m && x.jenjang === tingkat(j) && Math.abs(Date.parse(x.tgl) - Date.parse(c.tanggal)) <= 30 * HARI);
      const sim = c.simulasi && c.simulasi[j] ? Object.values(c.simulasi[j]).filter(q => q && q.pertanyaan) : [];
      if (!st && !sim.length) continue;
      hasil.push({ id: st ? st.id : `sas-${c.tanggal}-${m}-${j}`.toLowerCase(), mapel: m, jenjang: j, tgl: c.tanggal, tanggal: fmtTgl(c.tanggal), sub: st ? st.sub : [], simulasi: sim });
    }
  }
  return hasil;
}

export function progresSub(store, p, s) {
  const seen = store.getLatihanSeen(p.id, s.id);
  const total = s.soal.length;
  const dilatih = s.soal.filter(q => seen.has(kunciSoal(q.pertanyaan))).length;
  const skor = store.getSkorLatihan ? store.getSkorLatihan(p.id, s.id) : null;
  return { total, dilatih, skor };
}

export function progresPaket(store, p) {
  const tuntas = p.sub.filter(x => { const sk = progresSub(store, p, x).skor; return sk && sk.total && sk.terbaik / sk.total >= 0.7; }).length;
  const sim = store.getSkorLatihan ? store.getSkorLatihan(p.id, "simulasi") : null;
  return { tuntas, sim, pct: p.sub.length ? Math.round(tuntas / p.sub.length * 100) : sim && sim.total ? Math.round(sim.terbaik / sim.total * 100) : 0 };
}
