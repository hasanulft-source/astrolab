// Ringkasan satu pekan untuk orang tua. Murni: dipakai layar orang tua dan pesan WhatsApp yang ditulis dari sisi guru.
import { dariIso, isoTgl } from '../../utils/jadwal';
import { deadlineEnd } from '../../utils/tugas';
import { izinPada, panggilanAnak } from '../../utils/ortu-store';
import { saranRumah } from '../isi/rumah';

export const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], KODE = { h: 'hadir', s: 'sakit', i: 'izin', a: 'tanpa kabar' };
const URUT = { h: 0, i: 1, s: 2, a: 3 }, BL = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'], rataan = L => L.reduce((a, b) => a + b, 0) / L.length;
export const dan = L => (L.length < 3 ? L.join(' dan ') : `${L.slice(0, -1).join(', ')}, dan ${L[L.length - 1]}`);
const kata = n => ['Tidak ada', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan'][n] || String(n);

// Satu hari: 'h' 's' 'i' 'a' dari absensi, atau 'surat' (izin sudah dikirim), 'kini', 'nanti', 'belum' (tidak diabsen), 'kosong' (tidak ada pelajaran)
export function statusHari(iso, { hadir, izin, jadwal, kini }) {
  const r = hadir?.[iso], hariIni = isoTgl(kini);
  if (r) { const st = Object.values(r).sort((a, b) => URUT[b] - URUT[a])[0]; return { iso, st, mapel: Object.keys(r).sort(), rinci: r }; }
  const slot = Object.values(jadwal || {}).filter(s => s.hari === dariIso(iso).getDay()).sort((a, b) => a.mulai - b.mulai), mapel = [...new Set(slot.map(s => s.mapel))], x = izinPada(izin, iso);
  if (x && iso >= hariIni) return { iso, st: 'surat', mapel, izin: x };
  if (!slot.length) return { iso, st: 'kosong', mapel };
  return { iso, st: iso === hariIni ? 'kini' : iso > hariIni ? 'nanti' : 'belum', mapel };
}
// Senin sampai Jumat pekan berjalan (Sabtu ikut kalau ada pelajaran atau catatannya). Mulai Minggu sudah menampilkan pekan berikutnya.
export function pekanIni(D) {
  const d = new Date(D.kini); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() === 0 ? -1 : d.getDay() - 1));
  const L = Array.from({ length: 6 }, (_, i) => statusHari(isoTgl(new Date(d.getFullYear(), d.getMonth(), d.getDate() + i)), D));
  return L[5].st === 'kosong' ? L.slice(0, 5) : L;
}

// Tugas yang relevan untuk anak ini, sudah dipilah
export function pilah(tugas, sub, susulan, kini) {
  const R = { selesai: [], kerjakan: [], lewat: [] };
  tugas.forEach(t => { const s = sub(t.id), b = susulan(t.id) ? new Date(susulan(t.id)).getTime() : deadlineEnd(t.deadline) || Infinity; if (s) R.selesai.push({ t, s, w: Date.parse(s.submittedAt) || 0, batas: b }); else if (b > kini) R.kerjakan.push({ t, batas: b }); else R.lewat.push({ t, batas: b }); });
  R.selesai.sort((a, b) => b.w - a.w); R.kerjakan.sort((a, b) => a.batas - b.batas); R.lewat.sort((a, b) => b.batas - a.batas); return R;
}
// Perkembangan nilai tugas satu mapel: rata-rata tiga terakhir dibandingkan tiga pertama
export function perkembangan(P, mapel) {
  const N = P.selesai.filter(x => x.t.mapel === mapel && !x.t.latihan && typeof x.s.nilai === 'number').sort((a, b) => a.w - b.w); if (!N.length) return null;
  const v = N.map(x => x.s.nilai), akhir = Math.round(rataan(v.slice(-3))), awal = v.length >= 5 ? Math.round(rataan(v.slice(0, 3))) : null;
  return { mapel, n: v.length, rata: Math.round(rataan(v)), akhir, awal, beda: awal === null ? null : akhir - awal, sejak: N[0].w };
}
export const tulisPerkembangan = p => (p.beda !== null && p.beda >= 3 ? { j: `${p.mapel} naik ${p.beda} poin`, k: `Dari rata-rata ${p.awal} di bulan ${BL[new Date(p.sejak).getMonth()]}` } : p.beda !== null && p.beda <= -5 ? { j: `${p.mapel} turun ${-p.beda} poin`, k: `Tiga tugas terakhir rata-ratanya ${p.akhir}` } : { j: `Rata-rata tugas ${p.mapel} ${p.rata}`, k: `Dari ${p.n} tugas yang sudah dinilai` });

export function judulPekan({ nama, W, P, kini }) {
  const hariIni = isoTgl(kini), cari = st => W.find(x => x.st === st), a = W.filter(x => x.st === 'a'), h = x => HARI[dariIso(x.iso).getDay()], izin = W.find(x => x.iso === hariIni && (x.st === 'surat' || x.st === 'i')), sakit = cari('s'), lewat = P.lewat.filter(x => !x.t.latihan && kini - x.batas < 7 * 86400000).length;
  if (a.length) return a.length === 1 ? `${nama} tidak hadir ${a[0].iso === hariIni ? 'hari ini' : h(a[0])}, tanpa kabar` : `${nama} ${a.length} kali tidak hadir pekan ini`;
  if (izin) return izin.izin?.jenis === 'sakit' ? `${nama} istirahat dulu hari ini` : `${nama} izin hari ini`;
  if (sakit) return sakit.iso === hariIni ? `${nama} sakit hari ini` : `${nama} sempat sakit pekan ini`;
  if (lewat) return `${kata(lewat)} tugas ${nama} terlewat`;
  if (!W.some(x => 'hsia'.includes(x.st) || x.st === 'kini' || x.st === 'nanti') && !P.kerjakan.length) return 'Belum ada pelajaran pekan ini';
  return `${nama} baik-baik saja pekan ini`;
}

// Kalimat untuk satu hari di cincin
export function kalimatHari(x, { nama, guru, P, sas, kini, jam }) {
  const L = [], iso = x.iso, hariIni = isoTgl(kini), M = dan(x.mapel), kumpul = P.selesai.filter(y => isoTgl(y.w) === iso), tenggat = [...P.kerjakan, ...P.lewat].filter(y => Number.isFinite(y.batas) && isoTgl(y.batas) === iso);
  if (x.rinci) { const V = Object.entries(x.rinci), sama = new Set(V.map(v => v[1])).size === 1; L.push(sama ? { h: `${nama} hadir di ${M}.`, s: `${nama} sakit, jadi tidak ikut ${M}.`, i: `${nama} izin dari ${M}.`, a: `${nama} tidak hadir di ${M}, dan belum ada kabarnya.` }[x.st] : V.map(([m, v]) => `${m}: ${KODE[v]}`).join('. ') + '.'); if (x.st === 'a') L.push(`Kalau ini keliru, kabari ${guru}.`); }
  else if (x.st === 'surat') L.push(x.izin.dibaca ? `${nama} izin. Suratnya sudah dibaca ${guru}.` : `${nama} izin. Suratnya sudah sampai.`);
  else if (x.st === 'kini' || x.st === 'nanti') L.push(`Ada ${M}${jam ? `, ${jam}` : ''}.`);
  else if (x.st === 'belum') L.push(`Absensi ${M} belum diisi.`);
  kumpul.forEach(y => L.push(`${y.t.judul} dikumpulkan${typeof y.s.nilai === 'number' ? `, nilainya ${y.s.nilai}` : ''}.`));
  tenggat.forEach(y => L.push(iso < hariIni || y.batas < kini ? `${y.t.judul} terlewat.` : `Tenggat ${y.t.judul}.`));
  if (sas === iso) L.push('Sumatif Akhir Semester.');
  if (!L.length) L.push(iso === hariIni ? `Tidak ada pelajaran ${guru} hari ini.` : dariIso(iso).getDay() % 6 === 0 ? 'Akhir pekan.' : `Tidak ada pelajaran ${guru}.`);
  return L.slice(0, 3);
}

// Pesan WhatsApp: kehadiran, tugas, nilai, dan satu hal yang bisa dibantu di rumah
export function pesanPekan({ anak, sapa, salam, guru, hadir, izin, jadwal, tugas, sub, susulan, pesan, kini = Date.now() }) {
  const nama = panggilanAnak(anak), W = pekanIni({ hadir, izin, jadwal, kini }), P = pilah(tugas, sub, susulan, kini), senin = +dariIso(W[0].iso), ada = W.filter(x => x.rinci), tidak = ada.filter(x => x.st !== 'h'), baru = P.selesai.filter(x => x.w >= senin), mapel = [...new Set([...Object.values(jadwal || {}).map(s => s.mapel), ...tugas.map(t => t.mapel)])].sort(), G = mapel.map(m => perkembangan(P, m)).filter(Boolean), s = saranRumah(tugas, anak.jenjang, nama, kini), L = [];
  L.push(`${salam}, ${sapa}. Kabar ${nama} pekan ini${mapel.length ? ` di pelajaran ${dan(mapel)}` : ''}:`, '');
  if (ada.length) L.push(`Kehadiran: ${tidak.length ? `${tidak.map(x => `${KODE[x.st]} ${HARI[dariIso(x.iso).getDay()]}`).join(', ')}${tidak.length < ada.length ? ', selebihnya hadir' : ''}` : `hadir semua (${ada.length} pertemuan)`}.`);
  const nilai = baru.filter(x => typeof x.s.nilai === 'number' && !x.t.latihan).map(x => x.s.nilai), T = [];
  if (baru.length) T.push(`${baru.length} selesai${nilai.length ? `, nilai ${dan(nilai.map(String))}` : ''}`);
  if (P.kerjakan.length) T.push(`${P.kerjakan.length} belum dikerjakan (${P.kerjakan.slice(0, 2).map(x => x.t.judul).join(', ')}${P.kerjakan.length > 2 ? ', dan lainnya' : ''})`);
  const lw = P.lewat.filter(x => !x.t.latihan && kini - x.batas < 14 * 86400000); if (lw.length) T.push(`${lw.length} lewat tenggat (${lw.slice(0, 2).map(x => x.t.judul).join(', ')})`);
  L.push(`Tugas: ${T.length ? T.join('. ') : 'tidak ada yang baru'}.`);
  if (G.length) L.push(`Rata-rata tugas: ${G.map(g => (G.length > 1 ? `${g.mapel} ${g.rata}` : g.rata)).join(', ')}.`);
  if (pesan) L.push('', pesan);
  L.push('', `Yang bisa dibantu di rumah: ${s.tanya} (${s.jawab})`, '', guru);
  return L.join('\n');
}
