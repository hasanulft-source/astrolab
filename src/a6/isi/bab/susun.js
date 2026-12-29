// Pembantu menulis isi BAB, supaya berkas isinya terbaca sebagai pelajaran, bukan sebagai kode.
import { angka } from '../rumus';

export { angka };
// ─── Potongan materi ───
export const teks = t => ({ j: 'teks', t });
export const bicara = (...isi) => ({ j: 'bicara', isi });
export const alat = (nama, ajakan, atur, harus) => ({ j: 'alat', nama, ajakan, atur, harus });
export const rumus = (r, ...ket) => ({ j: 'rumus', rumus: r, ket });
export const contoh = (judul, soal, langkah, hasil) => ({ j: 'contoh', judul, soal, langkah: langkah.map(([r, h, k]) => ({ r, h, k })), hasil });
export const awas = (t, judul) => ({ j: 'awas', t, judul });
export const ingat = (t, judul) => ({ j: 'ingat', t, judul });
export const banding = (...isi) => ({ j: 'banding', isi: isi.map(([judul, w, ...poin]) => ({ judul, w, poin })) });
export const tabel = (isi, sorot) => ({ j: 'tabel', isi, sorot });
export const kode = (judul, ...baris) => ({ j: 'kode', judul, baris });
export const grafik = g => ({ j: 'grafik', ...g });
export const tiga = (y, ...isi) => ({ j: 'tiga', y, isi });
export const catat = (...isi) => ({ j: 'catat', isi });
export const lab = ket => ({ j: 'lab', ket });
export const langkah = (judul, ...isi) => ({ judul, isi });

// ─── Soal ───
// Pilihan pertama selalu yang benar. Letaknya diacak tetap dari kuncinya, jadi tidak berpindah tiap kali dibuka.
const urutan = (n, benih) => { let h = 2166136261; for (const c of benih) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; const r = () => ((h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0) / 4294967296), a = Array.from({ length: n }, (_, i) => i); for (let i = 0; i < 3; i++) r(); for (let i = n - 1; i > 0; i--) { const k = Math.floor(r() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; };
export const susunOpsi = (opsi, benih) => { const u = urutan(opsi.length, benih); return { opsi: u.map(i => opsi[i]), jawaban: u.indexOf(0) }; };
export const pg = (kunci, t, pertanyaan, opsi, pembahasan, x) => ({ kunci, t, type: 'pg', pertanyaan, ...susunOpsi(opsi, kunci), pembahasan, ...x });
export const bs = (kunci, t, pertanyaan, benar, pembahasan) => ({ kunci, t, type: 'tf', pertanyaan, jawaban: benar ? 0 : 1, pembahasan });
export const semua = (kunci, t, pertanyaan, benar, salah, pembahasan) => { const O = [...benar, ...salah], u = urutan(O.length, kunci); return { kunci, t, type: 'komplex', pertanyaan, opsi: u.map(i => O[i]), jawaban: u.map((i, k) => [i, k]).filter(([i]) => i < benar.length).map(([, k]) => k), pembahasan }; };
export const pasang = (kunci, t, pertanyaan, pasangan, pembahasan) => { const R = [...new Set(pasangan.map(p => p[1]))], u = urutan(R.length, kunci); return { kunci, t, type: 'pasang', pertanyaan, kiri: pasangan.map(p => p[0]), kanan: u.map(i => R[i]), jawaban: pasangan.map(p => u.indexOf(R.indexOf(p[1]))), pembahasan }; };
export const isi = (kunci, t, pertanyaan, jawabanAngka, satuan, lain, pembahasan, toleransi = 0) => { const S = [satuan, ...lain]; return { kunci, t, type: 'angka', pertanyaan, jawabanAngka, satuan, ...(lain.length ? { pilihanSatuan: urutan(S.length, kunci).map(i => S[i]) } : {}), toleransi, pembahasan }; };
export const urut = (kunci, t, pertanyaan, U, pembahasan) => ({ kunci, t, type: 'urut', pertanyaan, urutan: U, pembahasan });
export const kira = (kunci, t, pertanyaan, jawabanAngka, satuan, { min = 0, maks = 100, langkah = 1, toleransi = 3 }, pembahasan) => ({ kunci, t, type: 'geser', pertanyaan, jawabanAngka, satuan, min, maks, langkah, toleransi, pembahasan });
export const gambar = (kunci, t, pertanyaan, titik, { x = 'Waktu (s)', y, langkah, maks }, pembahasan) => ({ kunci, t, type: 'grafik', pertanyaan, titik: titik.map(([a, b]) => ({ x: String(a), y: String(b) })), sumbuX: x, sumbuY: y, langkah, maksY: maks, toleransi: 0, pembahasan });
// Soal hitungan yang angkanya baru tiap kali. buat menerima acak(a, b) yang mengembalikan bilangan bulat dari a sampai b.
// Letak jawaban pilihan gandanya diacak dari kalimat soalnya, supaya tidak selalu di tempat yang sama.
const kocok = q => { if (q.type !== 'pg') return q; const u = urutan(q.opsi.length, q.pertanyaan); return { ...q, opsi: u.map(i => q.opsi[i]), jawaban: u.indexOf(q.jawaban) }; };
export const baru = (kunci, t, buat) => ({ kunci, t, buat: r => ({ t, ...kocok(buat(r)), kunci }) });
export const pilih = (r, L) => L[r(0, L.length - 1)];
// Pertanyaan cek singkat di dalam materi
export const cek = (pertanyaan, opsi, ya, tidak, x) => ({ j: 'cek', q: { type: 'pg', pertanyaan, ...susunOpsi(opsi, pertanyaan), ya, tidak, ...x } });
export const cekAngka = (pertanyaan, jawabanAngka, satuan, ya, tidak, pembahasan, toleransi = 0) => ({ j: 'cek', q: { type: 'angka', pertanyaan, jawabanAngka, satuan, toleransi, ya, tidak, pembahasan } });
export const cekLain = q => ({ j: 'cek', q });

// Gambar grafik untuk soal, berdiri sendiri supaya bisa diperbesar
export function gambarGrafik({ x = 'waktu (s)', y, xMaks, yMaks, xTiap, yTiap, garis }) {
  const L = 54, R = 344, T = 34, Z = 206, X = a => (L + a / xMaks * (R - L)).toFixed(1), Y = b => (Z - b / yMaks * (Z - T)).toFixed(1), G = (m, t) => Array.from({ length: Math.round(m / t) + 1 }, (_, i) => i * t), W = ['#0f7c8b', '#e0563c'];
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 250" width="720" height="500" font-family="system-ui,sans-serif" font-size="13" font-weight="600" fill="#47626a"><rect width="360" height="250" rx="18" fill="#fff"/>${G(yMaks, yTiap).map(b => `<path d="M${L} ${Y(b)}H${R}" stroke="#dbe7e8" stroke-width="${b ? 1 : 2}"/><text x="${L - 8}" y="${+Y(b) + 4.5}" text-anchor="end">${angka(b)}</text>`).join('')}${G(xMaks, xTiap).map(a => `<path d="M${X(a)} ${T}V${Z}" stroke="#dbe7e8" stroke-width="${a ? 1 : 2}"/><text x="${X(a)}" y="${Z + 18}" text-anchor="middle">${angka(a)}</text>`).join('')}<text x="${L}" y="20" fill="#0b2a31">${y}</text><text x="${R}" y="242" text-anchor="end" fill="#0b2a31">${x}</text>${garis.map((g, i) => `<polyline points="${g.p.map(([a, b]) => X(a) + ',' + Y(b)).join(' ')}" fill="none" stroke="${W[i]}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${g.nama ? `<text x="${+X(g.p.at(-1)[0]) - 8}" y="${+Y(g.p.at(-1)[1]) - 9}" text-anchor="end" fill="${W[i]}" font-size="16">${g.nama}</text>` : ''}`).join('')}</svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(s);
}
