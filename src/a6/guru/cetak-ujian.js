// Laporan hasil ujian siap cetak: ringkasan, nilai per siswa, dan soal yang paling sulit.
import { KKTP, fmtDurasi, labelJawaban } from '../../utils/ujian-nilai';
import { jamTulis, tulisTgl } from '../dasar';
import { nipRapi } from './diri';

const aman = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), koma = v => String(v ?? '–').replace('.', ',');
export function cetakUjian(u, lap, diri) {
  const w = window.open('', '_blank'); if (!w) return false; const r = lap.ringkasan, N = (u.soal || []).length, S = [...lap.baris].sort((a, b) => a.siswa.nama.localeCompare(b.siswa.nama, 'id')), Q = [...lap.butir].sort((a, b) => (a.pct ?? 101) - (b.pct ?? 101)), cara = b => (!b.ikut ? 'Tidak ikut' : b.cara === 'dikunci guru' ? 'Dihentikan guru' : b.cara === 'waktu habis' ? 'Waktu habis' : 'Dikumpulkan');
  w.document.open(); w.document.write(`<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Hasil ${aman(u.judul)}</title><style>
@page{size:A4 portrait;margin:14mm}*{box-sizing:border-box}body{font:10pt/1.4 "Plus Jakarta Sans","Avenir Next","Segoe UI",sans-serif;color:#04171c;margin:24px auto;max-width:182mm;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1{font-size:17pt;line-height:1.15;margin:0 0 3px}h2{font-size:12pt;margin:20px 0 7px}.ket{color:#4b6468;margin:0 0 14px}
.angka{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.angka div{background:#eef4f4;border-radius:10px;padding:9px 12px;font-size:9pt}.angka b{display:block;font-size:17pt;line-height:1.15}
table{width:100%;border-collapse:collapse}th{text-align:left;font-size:9pt;color:#4b6468;font-weight:600;border-bottom:1.5px solid #04171c;padding:4px 6px}td{border-bottom:.6px solid #cfdcdd;padding:4.5px 6px;vertical-align:top}.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}th.n{text-align:right}.m{color:#b3341c;font-weight:700}
tr{break-inside:avoid}h2{break-after:avoid}.ttd{margin-top:34px;margin-left:auto;width:72mm;break-inside:avoid}.ttd i{display:block;height:20mm}
</style></head><body><h1>${aman(u.judul)}</h1><p class="ket">${aman(u.mapel)} kelas ${aman(u.jenjang)}, ${aman(diri.sekolah)}. ${u.mulaiAt ? `${tulisTgl(u.mulaiAt, { hari: true, tahun: true })}, pukul ${jamTulis(u.mulaiAt)}. ` : ''}${N} soal, ${aman(u.durasi)} menit.</p>
<div class="angka"><div><b>${koma(r.rata)}</b>rata-rata</div><div><b>${r.max ?? '–'} dan ${r.min ?? '–'}</b>tertinggi dan terendah</div><div><b>${r.tuntas} dari ${r.ikut}</b>mencapai ${KKTP}</div><div><b>${r.ikut} dari ${r.n}</b>siswa ikut</div></div>
<h2>Nilai siswa</h2><table><thead><tr><th class="n">No</th><th>Nama</th><th class="n">Nilai</th><th class="n">Benar</th><th class="n">Lama</th><th class="n">Keluar layar</th><th>Keterangan</th></tr></thead><tbody>${S.map((b, i) => `<tr><td class="n">${i + 1}</td><td>${aman(b.siswa.nama)}</td><td class="n${b.nilai !== null && b.nilai < KKTP ? ' m' : ''}">${b.nilai ?? '–'}</td><td class="n">${b.ikut ? `${b.benar} dari ${N}` : '–'}</td><td class="n">${b.ikut ? fmtDurasi(b.durasi) : '–'}</td><td class="n">${b.keluar ? `${b.keluar} kali` : '–'}</td><td>${cara(b)}</td></tr>`).join('')}</tbody></table>
<h2>Soal dari yang paling sulit</h2><table><thead><tr><th class="n">Nomor</th><th>Soal</th><th>Kunci</th><th class="n">Benar</th></tr></thead><tbody>${Q.map(x => `<tr><td class="n">${x.no}</td><td>${aman(String(x.soal.pertanyaan || '').slice(0, 180))}</td><td>${aman(labelJawaban(x.soal, x.kunci))}</td><td class="n${x.pct !== null && x.pct < 50 ? ' m' : ''}">${x.pct ?? '–'}%</td></tr>`).join('')}</tbody></table>
<div class="ttd">Banda Aceh, ${tulisTgl(Date.now(), { tahun: true })}<br>Guru Mata Pelajaran<i></i><b>${aman(diri.nama)}</b>${diri.nip ? `<br>NIP ${aman(nipRapi(diri.nip))}` : ''}</div>
<script>onload=()=>setTimeout(()=>print(),350)</script></body></html>`); w.document.close(); return true;
}
