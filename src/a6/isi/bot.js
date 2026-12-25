// Tanya Bot: menuntun siswa menyelesaikan soalnya sendiri dengan angkanya sendiri. Bot bertanya, siswa yang menjawab.
// Tidak ada layanan luar: semua langkahnya disusun dari rumus.js, dan tidak ada yang dikirim ke mana pun.
import { RUMUS, angka, bentuk, denganSatuan, hitung } from './rumus';
import { cariTopik } from './topik';
import { tingkat } from '../../utils/kelas';
import { bacaAngka } from '../../utils/kuis-nilai';

const kapital = s => s[0].toUpperCase() + s.slice(1);
export const dekat = (a, b) => a !== null && b !== null && Math.abs(a - b) <= Math.max(Math.abs(b) * .006, 1e-9);
const acak = L => { const A = L.map((x, i) => [x, i]); for (let i = A.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [A[i], A[j]] = [A[j], A[i]]; } return A; };
const pilihan = (tanya, benar, salah, sebab, ya) => { const A = acak([...new Set([benar, ...salah])]); // angka yang kebetulan sama tidak boleh jadi dua pilihan kembar
  return { jenis: 'pilih', tanya, opsi: A.map(x => x[0]), benar: A.findIndex(x => x[1] === 0), sebab: i => sebab[A[i][1] - 1] || sebab[0], ya }; };

// Soal yang bisa dituntun, disaring menurut kelas dan (kalau ada) bab yang sedang dibuka
export function topikBot(jenjang, mapels, bab, mapel) {
  const T = new Set(); for (const m of mapels) for (const r of RUMUS) if (cariTopikJenjang(jenjang, m, r.topik)) T.add(r.id); const kini = bab ? cariTopik(mapel, jenjang, bab)?.[0] : null;
  return RUMUS.filter(r => T.has(r.id)).sort((a, b) => (b.topik === kini) - (a.topik === kini)).concat(KHUSUS.filter(k => mapels.includes(k.mapel) && k.jenjang === tingkat(jenjang)));
}
const PUNYA = { 'IPA|VII': ['zat', 'kalor', 'gerak'], 'IPA|VIII': ['sel', 'usaha', 'gelombang'], 'Informatika|VII': ['data', 'algoritma'] };
const cariTopikJenjang = (j, m, t) => (PUNYA[`${m}|${tingkat(j)}`] || []).includes(t);

// ─── Alur untuk soal rumus ───
export const langkahTanya = r => ({ jenis: 'pilih', tanya: 'Baca lagi soalmu. Yang ditanyakan apa?', opsi: [r.hasil, ...r.faktor].map(f => kapital(r.q[f].nama)), kunci: [r.hasil, ...r.faktor], bebas: true });
export const isianDiketahui = (r, tanya) => [r.hasil, ...r.faktor].filter(f => f !== tanya).map(f => ({ f, nama: kapital(r.q[f].nama), simbol: r.q[f].simbol, sat: r.q[f].sat.map(s => s[0]) }));

// d = { F: { v: 20, s: 'N' }, … } angka dari soal siswa beserta satuannya
export function alurRumus(r, tanya, d) {
  const L = [], dasar = {}, satuan = f => r.q[f].sat[0][0];
  for (const [f, { v, s }] of Object.entries(d)) {
    const k = r.q[f].sat.find(x => x[0] === s)?.[1] ?? 1, b = v * k; dasar[f] = b; if (s === satuan(f) || Math.abs(k - 1) < 1e-12) continue;
    const bagi = k < 1, kali = bagi ? 1 / k : k;
    L.push({ jenis: 'angka', tanya: `Satuannya disamakan dulu. ${denganSatuan(v, s)} itu berapa ${satuan(f)}?`, benar: b, satuan: satuan(f), salah: j => (dekat(j, bagi ? v * kali : v / kali) ? `Terbalik. 1 ${s} ${bagi ? `lebih kecil dari 1 ${satuan(f)}, jadi angkanya harus mengecil.` : `berisi ${angka(kali)} ${satuan(f)}, jadi angkanya harus membesar.`}` : bagi ? `Ingat, ${angka(kali)} ${s} = 1 ${satuan(f)}. Berarti dibagi ${angka(kali)}.` : `Ingat, 1 ${s} = ${angka(kali)} ${satuan(f)}.`), ya: `Betul, ${denganSatuan(b, satuan(f))}.` });
  }
  const B = bentuk(r, tanya), sama = B.benar.replace(/\s/g, '') === r.baku.replace(/\s/g, ''), nm = kapital(r.q[tanya].nama);
  L.push(pilihan(sama ? 'Rumus mana yang menghubungkan semuanya?' : `Rumus dasarnya ${r.baku}. Kalau ${r.q[tanya].simbol} yang dicari, bentuknya jadi…`, B.benar, B.salah, [`Coba uji dengan rumus dasarnya, ${r.baku}. Bentuk itu tidak cocok.`, 'Pembilang dan penyebutnya terbalik.'], sama ? 'Ya, itu rumusnya.' : 'Pas. Yang dicari sudah sendirian di kiri.'));
  const G = bentuk(r, tanya, f => denganSatuan(dasar[f], satuan(f))), benar = hitung(r, tanya, dasar);
  L.push(pilihan('Sekarang masukkan angkanya. Yang benar yang mana?', G.benar, G.salah, ['Cocokkan lagi dengan rumus yang tadi kamu pilih, satu per satu.'], 'Angkanya sudah di tempat yang benar.'));
  L.push({ jenis: 'angka', tanya: 'Hitung sendiri, boleh di kertas. Hasilnya berapa?', benar, satuan: satuan(tanya), akhir: true, ya: `Betul. ${nm} ${denganSatuan(benar, satuan(tanya))}, dan kamu yang menemukannya.`,
    salah: j => { const kali = Object.values(dasar).reduce((a, x) => a * x, 1), mentah = hitung(r, tanya, Object.fromEntries(Object.entries(d).map(([f, x]) => [f, x.v]))); if (dekat(j, kali) && !dekat(kali, benar)) return 'Itu kalau semuanya dikalikan. Lihat lagi garis pecahannya, yang di bawah itu pembaginya.'; if (benar && dekat(j, 1 / benar)) return 'Pembagiannya terbalik. Yang dibagi ada di atas garis.'; if (!dekat(mentah, benar) && dekat(j, mentah)) return 'Satuannya belum disamakan. Pakai angka yang sudah diubah tadi.'; if (r.k === .5 && dekat(j, benar * 2)) return 'Tinggal satu langkah. Bunyinya pergi dan pulang, jadi dibagi 2.'; if (benar && Math.abs(Math.log10(Math.abs(j / benar))) > .95 && Math.abs(Math.log10(Math.abs(j / benar)) % 1) < .004) return 'Angkanya sudah pas, letak komanya yang belum.'; return 'Belum pas. Hitung ulang pelan-pelan dari baris tadi.'; } });
  if (r.cek) L.push({ jenis: 'pilih', tanya: `Satu lagi, tanpa menghitung. ${r.cek.tanya}`, opsi: r.cek.opsi, benar: r.cek.benar, sebab: () => 'Bayangkan bendanya, lalu lihat rumusnya lagi.', ya: r.cek.sebab });
  return L;
}

// ─── Alur khusus: ubah suhu, persen perubahan, perulangan ───
const SUHU = { '°C': [1, 0], '°F': [5 / 9, -160 / 9], K: [1, -273], '°R': [5 / 4, 0] }, RUMUS_SUHU = { '°C>°F': ['°F = 9/5 × °C + 32', '°F = 5/9 × °C + 32', '°F = 9/5 × °C − 32'], '°C>K': ['K = °C + 273', 'K = °C − 273', 'K = °C × 273'], '°C>°R': ['°R = 4/5 × °C', '°R = 5/4 × °C', '°R = 4/5 × °C + 32'], '°F>°C': ['°C = 5/9 × (°F − 32)', '°C = 9/5 × (°F − 32)', '°C = 5/9 × °F − 32'], 'K>°C': ['°C = K − 273', '°C = K + 273', '°C = K / 273'], '°R>°C': ['°C = 5/4 × °R', '°C = 4/5 × °R', '°C = 5/4 × °R + 32'] };
export const KHUSUS = [
  { id: 'suhu', mapel: 'IPA', jenjang: 'VII', topik: 'kalor', judul: 'Mengubah skala suhu', baku: '°F = 9/5 × °C + 32',
    isian: [{ f: 'dari', nama: 'Suhu di soal', sat: ['°C', '°F', 'K', '°R'] }, { f: 'ke', nama: 'Diubah ke', pilih: ['°F', 'K', '°R', '°C'] }],
    alur: ({ dari, ke }) => { const s = dari.s; if (s === ke) return null; const c = dari.v * SUHU[s][0] + SUHU[s][1], L = []; const langkah = (a, z, v) => { const R = RUMUS_SUHU[`${a}>${z}`], h = (z === '°C' ? v * SUHU[a][0] + SUHU[a][1] : (v - SUHU[z][1]) / SUHU[z][0]); L.push(pilihan(`Dari ${a} ke ${z}, rumus mana yang dipakai?`, R[0], R.slice(1), ['Uji dengan air mendidih: 100 °C = 212 °F = 373 K = 80 °R.'], 'Ya, itu rumusnya.')); L.push({ jenis: 'angka', tanya: `Masukkan ${denganSatuan(v, a)}. Hasilnya berapa?`, benar: h, satuan: z, ya: `Betul, ${denganSatuan(h, z)}.`, salah: j => (z === '°F' && dekat(j, h - 32) ? 'Tinggal ditambah 32.' : z === '°F' && dekat(j, (v + 32) * 9 / 5) ? 'Kalikan dulu, baru ditambah 32.' : 'Belum pas. Kerjakan perkaliannya dulu.') }); return h; };
      if (s === '°C') langkah('°C', ke, dari.v); else { langkah(s, '°C', dari.v); if (ke !== '°C') langkah('°C', ke, c); } L.push({ jenis: 'pilih', tanya: 'Satu lagi. Naik 10 °C sama dengan naik berapa kelvin?', opsi: ['283 K', '10 K', '18 K'], benar: 1, sebab: () => 'Yang ditanya kenaikannya, bukan suhunya.', ya: 'Betul. Besar satu skalanya sama, hanya titik nolnya yang beda.' }); return L; } },
  { id: 'persen', mapel: 'IPA', jenjang: 'VII', topik: 'ekologi', judul: 'Persen perubahan', baku: '% = (akhir − awal) / awal × 100%',
    isian: [{ f: 'awal', nama: 'Nilai awal' }, { f: 'akhir', nama: 'Nilai akhir' }],
    alur: ({ awal, akhir }) => { const a = awal.v, z = akhir.v; if (!a) return null; const b = z - a, p = b / a * 100; return [
      { jenis: 'angka', tanya: 'Cari selisihnya dulu: akhir dikurangi awal. Berapa?', benar: b, satuan: '', minus: true, ya: b < 0 ? 'Betul. Tandanya minus karena jumlahnya turun.' : 'Betul, jumlahnya naik.', salah: j => (dekat(j, -b) ? 'Urutannya terbalik. Yang dikurangi adalah nilai akhir.' : 'Hitung lagi, akhir − awal.') },
      pilihan('Selisih itu dibagi dengan apa?', `Nilai awal, ${angka(a)}`, [`Nilai akhir, ${angka(z)}`, `Jumlah keduanya, ${angka(a + z)}`], ['Kita membandingkan dengan keadaan semula.'], 'Ya, selalu dibandingkan dengan yang awal.'),
      { jenis: 'angka', tanya: 'Sekarang bagi, lalu kali 100%. Berapa persen?', benar: p, satuan: '%', minus: true, akhir: true, ya: `Betul, ${p < 0 ? 'turun' : 'naik'} ${angka(Math.abs(p), 1)}%.`, salah: j => (dekat(j, b / z * 100) ? 'Itu dibagi nilai akhir. Pembaginya nilai awal.' : dekat(j, b / a) ? 'Tinggal dikali 100.' : dekat(j, -p) ? 'Angkanya sudah pas, tandanya yang belum.' : 'Belum pas. Bagi selisihnya dengan nilai awal, lalu kali 100.') }]; } },
  { id: 'ulang', mapel: 'Informatika', jenjang: 'VII', topik: 'algoritma', judul: 'Hasil perulangan', baku: 'x akhir = x awal + banyak ulang × tambahan',
    isian: [{ f: 'x', nama: 'Nilai awal x' }, { f: 'n', nama: 'Diulang berapa kali' }, { f: 'd', nama: 'Tiap ulang, x ditambah' }],
    alur: ({ x, n, d }) => { const N = Math.round(n.v); if (N < 1 || N > 1000) return null; const h = x.v + N * d.v, satu = x.v + d.v; return [
      { jenis: 'angka', tanya: `x = ${angka(x.v)}. Sesudah satu kali ulang, x jadi berapa?`, benar: satu, satuan: '', minus: true, ya: 'Betul. Nilai yang baru menggantikan yang lama.', salah: () => `Ambil x yang sekarang, lalu tambah ${angka(d.v)}.` },
      ...(N > 1 ? [{ jenis: 'angka', tanya: 'Sesudah ulang kedua?', benar: satu + d.v, satuan: '', minus: true, ya: 'Ya. Terus begitu sampai selesai.', salah: j => (dekat(j, satu) ? 'Mulainya dari nilai x yang terakhir, bukan dari awal lagi.' : 'Tambahkan lagi ke nilai x yang barusan.') }] : []),
      pilihan(`Kalau diulang ${N} kali, cara cepatnya…`, `${angka(x.v)} + ${N} × ${angka(d.v)}`, [`(${angka(x.v)} + ${angka(d.v)}) × ${N}`, `${angka(x.v)} × ${N} + ${angka(d.v)}`], ['Nilai awalnya cuma dipakai sekali. Yang berulang tambahannya.'], 'Betul, yang berulang cuma tambahannya.'),
      { jenis: 'angka', tanya: 'Jadi x akhirnya berapa?', benar: h, satuan: '', minus: true, akhir: true, ya: `Betul, ${angka(h)}. Kamu yang menemukannya.`, salah: j => (dekat(j, h - d.v) ? `Kurang satu kali ulang. Hitung lagi, harus ${N} kali.` : dekat(j, h + d.v) ? `Kelebihan satu kali ulang. Cukup ${N} kali.` : 'Belum pas. Kerjakan perkaliannya dulu.') }]; } }
];
export { bacaAngka };
