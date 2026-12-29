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
const PUNYA = { 'IPA|VII': ['zat', 'kalor', 'gerak'], 'IPA|VIII': ['sel', 'usaha', 'tekanan', 'gelombang'], 'Informatika|VII': ['data', 'algoritma'] };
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
const SUHU = { '°C': [1, 0], K: [1, -273], '°F': [5 / 9, -160 / 9] }, RUMUS_SUHU = { '°C>K': ['K = °C + 273', 'K = °C − 273', 'K = °C × 273'], '°C>°F': ['°F = 9/5 × °C + 32', '°F = 5/9 × °C + 32', '°F = 9/5 × °C − 32'], 'K>°C': ['°C = K − 273', '°C = K + 273', '°C = K / 273'], '°F>°C': ['°C = 5/9 × (°F − 32)', '°C = 5/9 × °F − 32', '°C = 9/5 × (°F − 32)'] };
export const KHUSUS = [
  { id: 'suhu', mapel: 'IPA', jenjang: 'VII', topik: 'kalor', judul: 'Mengubah skala suhu', baku: '°F = 9/5 × °C + 32',
    isian: [{ f: 'dari', nama: 'Suhu di soal', minus: true, sat: ['°C', 'K', '°F'] }, { f: 'ke', nama: 'Diubah ke', pilih: ['K', '°F', '°C'] }],
    alur: ({ dari, ke }) => { const s = dari.s, c = Math.round((dari.v * SUHU[s][0] + SUHU[s][1]) * 1e6) / 1e6, L = []; if (s === ke || c < -273.15) return null; const langkah = (a, z, v) => { const R = RUMUS_SUHU[`${a}>${z}`], h0 = (z === '°C' ? v * SUHU[a][0] + SUHU[a][1] : (v - SUHU[z][1]) / SUHU[z][0]), h = Math.round(h0 * 1e6) / 1e6; L.push(pilihan(`Dari ${a} ke ${z}, rumus mana yang dipakai?`, R[0], R.slice(1), ['Uji dengan air mendidih: 100 °C = 373 K = 212 °F.'], 'Ya, itu rumusnya.')); L.push({ jenis: 'angka', tanya: `Masukkan ${angka(v, 2).replace('-', '−')} ${a}. Hasilnya berapa?`, benar: h, satuan: z, minus: z !== 'K', ya: `Betul, ${angka(h, 1).replace('-', '−')} ${z}.`, salah: () => 'Belum pas. Masukkan angkanya ke rumus, lalu hitung lagi.' }); return h; };
      if (s === '°C') langkah('°C', ke, dari.v); else { langkah(s, '°C', dari.v); if (ke !== '°C') langkah('°C', ke, c); } L.push({ jenis: 'pilih', tanya: 'Satu lagi. Naik 10 °C sama dengan naik berapa kelvin?', opsi: ['283 K', '10 K', '18 K'], benar: 1, sebab: () => 'Yang ditanya kenaikannya, bukan suhunya.', ya: 'Betul. Besar satu skalanya sama, hanya titik nolnya yang beda.' }); return L; } },
  { id: 'pascal', mapel: 'IPA', jenjang: 'VIII', topik: 'tekanan', judul: 'Dongkrak hidrolik', baku: 'F₁ / A₁ = F₂ / A₂',
    isian: [{ f: 'F', nama: 'Gaya yang diketahui', sat: ['N'] }, { f: 'di', nama: 'Gaya itu bekerja di', pilih: ['pengisap kecil', 'pengisap besar'] }, { f: 'a', nama: 'Luas pengisap kecil, A₁', sat: ['cm²', 'm²'] }, { f: 'b', nama: 'Luas pengisap besar, A₂', sat: ['cm²', 'm²'] }],
    alur: ({ F, di, a, b }) => { const L = [], A = x => (x.s === 'm²' ? x.v * 1e4 : x.v), kecil = di === 'pengisap kecil', k = Math.round(A(b) / A(a) * 1e6) / 1e6, h = kecil ? F.v * k : F.v / k; if (!(A(a) > 0) || !(A(b) > A(a)) || !(F.v > 0)) return null;
      if (a.s !== b.s) { const m = a.s === 'm²' ? a : b; L.push({ jenis: 'angka', tanya: `Satuan luasnya disamakan dulu. ${denganSatuan(m.v, 'm²')} itu berapa cm²?`, benar: A(m), satuan: 'cm²', ya: `Betul, ${denganSatuan(A(m), 'cm²')}.`, salah: () => 'Ingat, 1 m² = 10.000 cm². Berarti dikali 10.000.' }); }
      L.push({ jenis: 'angka', tanya: 'Pengisap besar berapa kali lebih luas daripada pengisap kecil?', benar: k, satuan: 'kali', ya: `Betul, ${angka(k, 2)} kali.`, salah: j => (dekat(j, 1 / k) ? 'Terbalik. Bagi luas yang besar dengan yang kecil.' : dekat(j, A(b) - A(a)) ? 'Itu selisihnya. Yang dicari berapa kali, jadi dibagi.' : 'Bagi A₂ dengan A₁.') });
      L.push(pilihan(`Gaya yang diketahui ada di ${di}. Gaya di ${kecil ? 'pengisap besar' : 'pengisap kecil'}…`, kecil ? 'F₂ = F₁ × (A₂ / A₁)' : 'F₁ = F₂ × (A₁ / A₂)', [kecil ? 'F₂ = F₁ / (A₂ / A₁)' : 'F₁ = F₂ × (A₂ / A₁)', kecil ? 'F₂ = F₁ + (A₂ / A₁)' : 'F₁ = F₂ − (A₂ / A₁)'], ['Pengisap yang lebih luas selalu menghasilkan gaya yang lebih besar.', 'Perbandingan luas dipakai untuk mengalikan atau membagi.'], kecil ? 'Ya, itu bentuknya.' : `Ya. Sama saja dengan dibagi ${angka(k, 2)}.`));
      L.push({ jenis: 'angka', tanya: 'Masukkan angkanya. Berapa gayanya?', benar: h, satuan: 'N', akhir: true, ya: `Betul, ${denganSatuan(Math.round(h * 100) / 100, 'N')}. Kamu yang menemukannya.`, salah: j => (dekat(j, kecil ? F.v / k : F.v * k) ? 'Arahnya terbalik. Gaya di pengisap besar harus lebih besar.' : 'Belum pas. Hitung lagi dengan perbandingan luas yang tadi.') }); return L; } },
  { id: 'boyle', mapel: 'IPA', jenjang: 'VIII', topik: 'tekanan', judul: 'Hukum Boyle', baku: 'P₁ × V₁ = P₂ × V₂',
    isian: [{ f: 'P', nama: 'Tekanan awal, P₁', sat: ['atm', 'kPa', 'Pa'] }, { f: 'V', nama: 'Volume awal, V₁', sat: ['L', 'mL'] }, { f: 'cari', nama: 'Yang ditanyakan', pilih: ['tekanan akhir', 'volume akhir'] }, { f: 'x', nama: 'Nilai akhir yang diketahui' }],
    alur: ({ P, V, cari, x }) => { if (!(P.v > 0) || !(V.v > 0) || !(x.v > 0)) return null; const tekan = cari === 'tekanan akhir', kali = P.v * V.v, h = kali / x.v, s = tekan ? P.s : V.s, tahu = denganSatuan(x.v, tekan ? V.s : P.s), naik = h > (tekan ? P.v : V.v); return [
      pilihan(`Aku menganggap nilai akhir yang kamu tulis ${tahu}. Kalau satuannya lain, ubah dulu di awal. ${tekan ? 'Tekanan' : 'Volume'} akhirnya nanti…`, naik ? 'Lebih besar dari semula' : h === (tekan ? P.v : V.v) ? 'Sama dengan semula' : 'Lebih kecil dari semula', [naik ? 'Lebih kecil dari semula' : 'Lebih besar dari semula'], ['Tekanan dan volume berbanding terbalik. Yang satu turun, yang lain naik.'], 'Betul. Nanti hasilmu diperiksa dengan ini.'),
      { jenis: 'angka', tanya: `Hitung dulu P₁ × V₁, yaitu ${denganSatuan(P.v, P.s)} × ${denganSatuan(V.v, V.s)}. Berapa?`, benar: kali, satuan: '', ya: `Betul, ${angka(kali)}. Hasil kali ini tetap sampai akhir.`, salah: () => 'Kalikan tekanan awal dengan volume awal.' },
      pilihan(`${tekan ? 'P₂' : 'V₂'} dicari dengan…`, tekan ? 'P₂ = (P₁ × V₁) / V₂' : 'V₂ = (P₁ × V₁) / P₂', [tekan ? 'P₂ = P₁ × V₁ × V₂' : 'V₂ = P₁ × V₁ × P₂', tekan ? 'P₂ = V₂ / (P₁ × V₁)' : 'V₂ = P₂ / (P₁ × V₁)'], ['Hasil kali di kedua keadaan harus sama. Yang diketahui menjadi pembagi.'], 'Pas. Yang dicari sudah sendirian di kiri.'),
      { jenis: 'angka', tanya: `Sekarang bagi ${angka(kali)} dengan ${angka(x.v)}. Berapa ${tekan ? 'tekanannya' : 'volumenya'}?`, benar: h, satuan: s, akhir: true, ya: `Betul, ${denganSatuan(Math.round(h * 1000) / 1000, s)}. Cocok dengan perkiraanmu.`, salah: j => (dekat(j, x.v / kali) ? 'Pembagiannya terbalik.' : 'Belum pas. Hitung ulang pelan-pelan.') }]; } },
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
