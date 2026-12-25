// Rekap absensi satu kelas (murni). Yang tidak tercatat s, i, atau a berarti hadir.
import { getSemesterAktif, getTahunAjaran } from "./helpers";
import { dariIso } from "./jadwal";
import { uraiKelas } from "./absensi-store";
import { disembunyikan, kombo } from "./kelas";

// Pasangan kelas dan mapel yang aktif, dengan nama rombelnya. Kelas "VII" dan "VIII" di sekolah ini adalah VII-3 dan VIII-3.
const ROMBEL = { VII: "VII-3", VIII: "VIII-3" };
export const rombelBawaan = j => ROMBEL[j] || j;
export const kelasBawaan = () => kombo().map(k => ({ key: `${k.jenjang}_${k.mapel}`, jenjang: k.jenjang, mapel: k.mapel, rombel: rombelBawaan(k.jenjang) }));
export function daftarKelas(store) {
  const J = store.getKelasAjar(); if (J.length) return J; const B = kelasBawaan();
  return [...new Set([...store.getSemuaKelasAbsensi().filter(k => { const u = uraiKelas(k); return !disembunyikan(u.jenjang, u.mapel); }), ...B.map(k => k.key)])].map(key => B.find(k => k.key === key) || { key, ...uraiKelas(key), rombel: uraiKelas(key).jenjang });
}
export const periodeTgl = t => { const d = dariIso(t); return `Semester ${getSemesterAktif(d)} ${getTahunAjaran(d)}`; };
export function daftarPeriode(store) {
  const S = new Set([store.getActivePeriode()]); store.getSemuaKelasAbsensi().forEach(k => Object.keys(store.getAbsensiKelas(k)).forEach(t => S.add(periodeTgl(t))));
  return [...S].sort((a, b) => b.slice(-9).localeCompare(a.slice(-9)) || (a.includes("Genap") ? -1 : 1));
}
export function hitungRekapAbsen(store, kelas, periode, bulan = null) {
  const rec = store.getAbsensiKelas(kelas.key), siswa = store.getAllSiswa(kelas.jenjang), tgl = Object.keys(rec).filter(t => periodeTgl(t) === periode && (bulan === null || dariIso(t).getMonth() === bulan)).sort();
  const baris = siswa.map(s => { const n = { h: 0, s: 0, i: 0, a: 0 }; tgl.forEach(t => { n[rec[t]?.st?.[s.id] || "h"]++; }); return { siswa: s, ...n, pct: tgl.length ? Math.round(n.h / tgl.length * 100) : null }; });
  const harian = tgl.map(t => { const g = { s: [], i: [], a: [] }; siswa.forEach(s => { const v = rec[t]?.st?.[s.id]; if (g[v]) g[v].push(s); }); return { t, g, n: g.s.length + g.i.length + g.a.length }; }).reverse();
  const tot = baris.reduce((x, b) => ({ h: x.h + b.h, s: x.s + b.s, i: x.i + b.i, a: x.a + b.a }), { h: 0, s: 0, i: 0, a: 0 });
  return { tgl, baris, harian, tot, siswa, rec, pct: tgl.length && siswa.length ? Math.round(tot.h / (tgl.length * siswa.length) * 1000) / 10 : null };
}
