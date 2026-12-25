// Salinan data anak: satu halaman siap cetak atau simpan sebagai PDF, disusun di HP orang tua dari data yang boleh ia baca.
import { deadlineEnd } from '../../utils/tugas';
import { dariIso } from '../../utils/jadwal';
import { JENIS_IZIN, isiSurat, peranOrtu, tulisRentang, waTampil } from '../../utils/ortu-store';
import { PITA_CETAK, aman, hurufCetak, pitaCetak } from '../cetak';
import { KODE } from './hitung';

const tgl = d => new Date(d).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), jam = d => new Date(d).toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const tabel = (kepala, isi) => (isi.length ? `<table><thead><tr>${kepala.map(k => `<th>${k}</th>`).join('')}</tr></thead><tbody>${isi.map(b => `<tr>${b.map(x => `<td>${aman(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '<p class="kosong">Tidak ada data.</p>');

export function halamanSalinan(O, nilai = [], kini = Date.now()) {
  const p = O.profil, tugas = new Map(O.getTugas().map(t => [t.id, t])), S = [...O.getSubs()].sort((a, b) => Date.parse(b.submittedAt) - Date.parse(a.submittedAt)), belum = O.getTugas().filter(t => !O.getSubBy(null, t.id)), H = Object.entries(O.milik.hadir || {}).flatMap(([t, r]) => Object.entries(r).map(([m, v]) => [t, m, v])).sort((a, b) => (a[0] < b[0] ? 1 : -1)), T = O.getThread(), tutup = Object.entries(O.privasi || {}).filter(([, v]) => v === false).map(([k]) => ({ foto: 'foto profil', posisi: 'nama di peringkat', aktif: 'terakhir aktif' }[k] || k));
  const surat = { anak: p, guru: { nama: O.fbGuru.nama, panggilan: O.fbGuru.namaDisplay, mapel: O.fbGuru.mapel }, wali: O.kelas.wali, rombel: O.kelas.rombel || p.jenjang, diri: O.milik.diri };
  return `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Salinan data ${aman(p.nama)}</title><style>
@page{size:A4;margin:16mm}${hurufCetak()}*{box-sizing:border-box}body{font:500 11pt/1.5 var(--teks);color:#04171c;margin:0;background:#eef4f4;-webkit-print-color-adjust:exact;print-color-adjust:exact}
${PITA_CETAK}
main{max-width:180mm;margin:20px auto;background:#fff;padding:14mm;border-radius:10px}h1{font:700 21pt/1.15 var(--judul);margin:0 0 2mm}h2{font:700 14pt/1.2 var(--judul);margin:8mm 0 2mm;break-after:avoid}p{margin:0 0 2mm}.kosong{color:#4b6468}
table{width:100%;border-collapse:collapse;font-size:10pt}th{text-align:left;font-weight:700;border-bottom:.4mm solid #07434e;padding:1.6mm 2mm}td{padding:1.6mm 2mm;border-bottom:.2mm solid #d5e0e1;vertical-align:top}tr{break-inside:avoid}dl{display:grid;grid-template-columns:46mm 1fr;gap:1mm 4mm;margin:0}dt{color:#4b6468}dd{margin:0;font-weight:600}
@media screen and (max-width:640px){main{margin:0;padding:22px 18px 60px;border-radius:0}h1{font-size:19pt}dl{grid-template-columns:38% 1fr}th,td{padding:7px 5px}td{overflow-wrap:anywhere}}
@media print{body{background:#fff}main{margin:0;padding:0;max-width:none;border-radius:0}}</style></head><body>
${pitaCetak(`Salinan data ${p.nama}`, 'Cetak, atau simpan sebagai PDF')}<main>
<h1>Salinan data ${aman(p.nama)}</h1><p>Diambil dari Astrolab Classroom, ${jam(kini)}, atas permintaan orang tua.</p>
<h2>Data diri</h2><dl><dt>Nama</dt><dd>${aman(p.nama)}</dd><dt>Kelas</dt><dd>${aman(O.kelas.rombel || p.jenjang)}</dd><dt>Akun orang tua</dt><dd>${aman(O.milik.diri?.nama ? `${O.milik.diri.nama}, ${peranOrtu(O.milik.diri, p)}` : peranOrtu(null, p))}</dd>${O.milik.diri?.wa ? `<dt>Nomor WhatsApp</dt><dd>${waTampil(O.milik.diri.wa)}</dd>` : ''}<dt>Poin dan EXP</dt><dd>${O.stats.poin || 0} poin, ${(O.stats.xpBawaan || 0) + (O.stats.poin || 0)} EXP</dd><dt>Tidak ditampilkan ke teman</dt><dd>${tutup.length ? aman(tutup.join(', ')) : 'Semuanya boleh tampil'}</dd></dl>
<h2>Nilai semester</h2>${tabel(['Mata pelajaran', 'Komponen', 'Nilai'], nilai)}
<h2>Tugas yang dikumpulkan</h2>${tabel(['Tugas', 'Mata pelajaran', 'Dikumpulkan', 'Nilai', 'Komentar guru'], S.map(s => { const t = tugas.get(s.tugasId); return [t?.judul || 'Tugas lama', t?.mapel || '', s.submittedAt ? jam(s.submittedAt) : '', s.nilai ?? 'belum dinilai', (s.soalResults || []).map(r => r.komentarGuru).filter(Boolean).join(' / ')]; }))}
<h2>Tugas yang belum dikumpulkan</h2>${tabel(['Tugas', 'Mata pelajaran', 'Tenggat'], belum.map(t => [t.judul, t.mapel, t.deadline ? tgl(deadlineEnd(t.deadline)) : 'tanpa tenggat']))}
<h2>Kehadiran</h2>${tabel(['Tanggal', 'Mata pelajaran', 'Catatan'], H.map(([t, m, v]) => [tgl(dariIso(t)), m, KODE[v]]))}
<h2>Surat izin</h2>${tabel(['Untuk', 'Alasan', 'Isi', 'Dikirim', 'Dibaca'], O.izin.map(x => { const s = isiSurat({ ...surat, izin: x }); return [tulisRentang(x.dari, x.sampai), JENIS_IZIN[x.jenis], `${s.isi} ${s.ket}`.trim(), jam(x.t), x.dibaca ? jam(x.dibaca) : 'belum']; }))}
<h2>Pesan orang tua dan guru</h2>${tabel(['Waktu', 'Dari', 'Pesan'], T.map(m => [jam(m.ts), m.fromId === O.fbGuru.id ? O.fbGuru.nama : O.namaSaya, m.text || '(foto)']))}
<h2>Yang tidak ada di salinan ini</h2><p>Percakapan ${aman(p.panggilan || p.nama)} dengan guru dan temannya, jawaban soal satu per satu, dan catatan pribadi guru. Untuk itu, tulis pesan ke ${aman(O.fbGuru.nama)}.</p></main></body></html>`;
}
