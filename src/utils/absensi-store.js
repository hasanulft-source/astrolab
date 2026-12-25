// Astrolab — Absensi kelas & Jadwal Mengajar (pindahan AstroLog, Des 2026). Bagian store, dipanggil dari useStore di App.jsx.
// Firebase dikirim lewat parameter `fb` supaya file ini tidak meng-import App.jsx (hindari import melingkar).
//
// Node Firebase (hanya guru, rules lihat database.rules.json):
//   jadwalMengajar/{kunciPeriode}   { slot: { id: { hari 1–6, mulai, selesai (jam ke-), jenjang, rombel, mapel } }, diubahAt }
//   absensi/{kelasKey}/{yyyy-mm-dd} { st: { siswaId: "s"|"i"|"a" }, t, rombel, sumber? }
//                                   siswa yang tidak ada di `st` = hadir. kelasKey = "VII_IPA", "VII_Informatika", "VIII_IPA".
import { useState, useEffect } from "react";
import { kunciPeriode } from "./rekap-hitung";
import { disembunyikan, urutKelas } from "./kelas";

export const kunciKelas = (jenjang, mapel) => `${jenjang}_${mapel}`;
export const uraiKelas = key => { const [jenjang, ...m] = String(key).split("_"); return { jenjang, mapel: m.join("_") }; };

export function useAbsensiStore(fb, currentUser, ext = {}) {
  const { db, ref, onValue, update } = fb;
  const isGuru = currentUser?.role === "guru";
  const periodeAktif = () => (ext.getActivePeriode ? ext.getActivePeriode() : "");

  const [jadwalSemua, setJadwalSemua] = useState({});
  const [absensi, setAbsensi] = useState({});
  const [siapAbsensi, setSiapAbsensi] = useState(false);
  useEffect(() => {
    if (!isGuru) { setJadwalSemua({}); setAbsensi({}); setSiapAbsensi(false); return; }
    const u1 = onValue(ref(db, "jadwalMengajar"), s => setJadwalSemua(s.val() || {}), () => setJadwalSemua({}));
    const u2 = onValue(ref(db, "absensi"), s => { setAbsensi(s.val() || {}); setSiapAbsensi(true); }, () => { setAbsensi({}); setSiapAbsensi(true); });
    return () => { u1(); u2(); };
  }, [isGuru]);

  // ─── JADWAL ───
  // Sesi untuk kelas atau mapel yang dihapus guru tidak ditampilkan, tapi tetap disimpan supaya kembali kalau kelasnya dikembalikan
  const urutSlot = (a, b) => a.hari - b.hari || a.mulai - b.mulai, tutup = s => disembunyikan(s.jenjang, s.mapel);
  const getJadwal = (periode = periodeAktif()) => {
    const node = jadwalSemua[kunciPeriode(periode)];
    return Object.entries(node?.slot || {}).filter(([, s]) => !tutup(s)).map(([id, s]) => ({ ...s, id })).sort(urutSlot);
  };
  // Jadwal semester sebelumnya yang punya isi (untuk tombol "Salin dari semester lalu")
  const getJadwalTerakhirLain = () => {
    const pk = kunciPeriode(periodeAktif());
    const lain = Object.entries(jadwalSemua).filter(([k, v]) => k !== pk && v?.slot && Object.values(v.slot).some(s => !tutup(s)))
      .sort((a, b) => (b[1].diubahAt || 0) - (a[1].diubahAt || 0));
    if (!lain.length) return null;
    const [k, v] = lain[0];
    return { kunci: k, label: k.replace(/_/g, " ").replace(/(\d{4})-(\d{4})/, "$1/$2"), slot: Object.entries(v.slot).filter(([, s]) => !tutup(s)).map(([id, s]) => ({ ...s, id })).sort(urutSlot) };
  };
  // Sesi jadwal (semua semester) dan tanggal absensi yang pernah ada, supaya kelas yang masih punya catatan tidak dianggap kosong
  const jejakAbsensi = (jenjang, mapel) => Object.values(jadwalSemua).flatMap(n => Object.values(n?.slot || {})).filter(s => s.jenjang === jenjang && (!mapel || s.mapel === mapel)).length
    + Object.entries(absensi).filter(([k]) => { const x = uraiKelas(k); return x.jenjang === jenjang && (!mapel || x.mapel === mapel); }).reduce((n, [, v]) => n + Object.keys(v || {}).length, 0);
  const simpanJadwal = async (slots, periode = periodeAktif()) => {
    const slot = Object.fromEntries(Object.entries(jadwalSemua[kunciPeriode(periode)]?.slot || {}).filter(([, s]) => tutup(s)));
    slots.forEach(s => {
      const id = s.id || Math.random().toString(36).slice(2, 10);
      slot[id] = { hari: Number(s.hari), mulai: Number(s.mulai), selesai: Number(s.selesai), jenjang: s.jenjang, rombel: String(s.rombel || "").trim(), mapel: s.mapel };
    });
    await update(ref(db), { [`jadwalMengajar/${kunciPeriode(periode)}`]: { slot, diubahAt: Date.now() } });
  };
  // Jam bel sekolah, dipakai semua semester. Disimpan di jadwalMengajar/_bel supaya tidak ikut tertimpa saat jadwal disimpan.
  const getBel = () => { const b = jadwalSemua._bel; return b && Number(b.jp) >= 10 && Number(b.mulai) >= 0 ? b : null; };
  const simpanBel = async bel => { await update(ref(db), { "jadwalMengajar/_bel": bel ? { mulai: Number(bel.mulai), jp: Number(bel.jp), jeda: bel.jeda || null, hari: bel.hari || null } : null }); };
  // Kelas yang diajar semester ini (unik per jenjang+mapel), dengan label rombel dari jadwal
  const getKelasAjar = () => {
    const m = new Map();
    getJadwal().forEach(s => { const k = kunciKelas(s.jenjang, s.mapel); if (!m.has(k)) m.set(k, { key: k, jenjang: s.jenjang, mapel: s.mapel, rombel: s.rombel || s.jenjang }); });
    return [...m.values()].sort((a, b) => urutKelas(a.jenjang, b.jenjang) || (a.mapel === "IPA" ? 0 : 1) - (b.mapel === "IPA" ? 0 : 1) || a.mapel.localeCompare(b.mapel, "id"));
  };

  // ─── ABSENSI ───
  const getAbsensi = (kelasKey, tanggal) => absensi[kelasKey]?.[tanggal] || null;
  const getAbsensiKelas = kelasKey => absensi[kelasKey] || {};
  const getSemuaKelasAbsensi = () => Object.keys(absensi);
  const simpanAbsensi = async (kelasKey, tanggal, st, rombel) => {
    const bersih = {};
    Object.entries(st || {}).forEach(([sid, v]) => { if (v === "s" || v === "i" || v === "a") bersih[sid] = v; });
    await update(ref(db), { [`absensi/${kelasKey}/${tanggal}`]: { st: bersih, t: Date.now(), rombel: rombel || null } });
  };
  const hapusAbsensi = async (kelasKey, tanggal) => { await update(ref(db), { [`absensi/${kelasKey}/${tanggal}`]: null }); };
  // Impor massal (migrasi AstroLog). patch: { "VII_IPA/2026-08-04": { st, rombel } } — tidak menimpa tanggal yang sudah ada kecuali timpa=true
  const imporAbsensi = async (entri, timpa = false) => {
    const patch = {}; let dilewati = 0;
    entri.forEach(e => {
      if (!timpa && absensi[e.kelasKey]?.[e.tanggal]) { dilewati++; return; }
      patch[`absensi/${e.kelasKey}/${e.tanggal}`] = { st: e.st || {}, t: Date.now(), rombel: e.rombel || null, sumber: "astrolog" };
    });
    if (Object.keys(patch).length) await update(ref(db), patch);
    return { ditulis: Object.keys(patch).length, dilewati };
  };

  return { jejakAbsensi, getBel, simpanBel, getJadwal, getJadwalTerakhirLain, simpanJadwal, getKelasAjar, getAbsensi, getAbsensiKelas, getSemuaKelasAbsensi, simpanAbsensi, hapusAbsensi, imporAbsensi, siapAbsensi, _absensi: absensi };
}
