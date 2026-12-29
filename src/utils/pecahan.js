// Pembagian di layar selalu ditulis dengan garis pecahan, tidak pernah dengan tanda bagi.
// Di teks sumbernya cukup diketik "v = s / t" (atau tanda bagi pada tugas lama); berkas ini mencari pembilang dan penyebutnya.
//   pecah('a = 12 m/s / 4 s')  →  ['a = ', { a: ['12 m/s'], b: ['4 s'] }]
// Yang tidak disentuh: satuan (m/s, kg/m³), perbandingan (3 : 4), tekanan darah (120/80 mmHg), tanggal, rumus lembar kerja (=B2/C2).
// Pola yang melihat ke belakang (lookbehind) sengaja tidak dipakai: iPhone dengan iOS 16.3 ke bawah gagal membaca seluruh berkasnya.

const SATUAN = 'm|s|km|cm|mm|dm|hm|dam|jam|menit|detik|sekon|hari|minggu|bulan|tahun|kg|g|mg|ton|L|mL|N|J|kJ|W|kW|kWh|kkal|Pa|kPa|atm|Hz|kHz|K|m²|cm²|mm²|m³|cm³|dm³|s²|ha|orang|ekor|siswa|getaran|kali|dioptri|SA|mol|bit|byte|KB|MB|GB|Mbps|MB\\/s';
const SAT1 = new RegExp(`^(?:${SATUAN})$`), SATUAN_PENUH = new RegExp(`^(?:juta |miliar |ribu )?(?:°[CFR]?|%|(?:${SATUAN})(?:\\/(?:${SATUAN}))?)(?![\\p{L}\\d²³])`, 'u');
const ANGKA = /^[−-]?\d+(?:[.,]\d+)*/;
// Besaran satu sampai tiga huruf: s, Δv, F₁, s′, KM, FA
const BUKAN = new Set('di ke itu ini dan ada per dua nol se si ya pun lah kan lu gw tak oh ia'.split(' '));
const lambang = k => /^[|]?[\p{L}Δ][\p{L}\d₀-₉ₐ-ₜ′']{0,2}[|]?$/u.test(k) && !BUKAN.has(k.toLowerCase()) && !/^\p{Ll}{3}$/u.test(k);
// Kata yang boleh menempel di belakang besaran: v akhir, f objektif, w udara
const PENYERTA = new Set('akhir awal total objektif okuler kuasa beban udara air benda besar kecil lup teleskop pantul bias datang hasil cairan zat baru lama rata-rata depan belakang gabungan bawah atas terlarut larutan pelarut bersih sampel hulu hilir pertama kedua ketiga noda baku tanah Bumi Bulan Matahari'.split(' '));
// Kata kalimat biasa: pembilang dan penyebut tidak pernah melewatinya
const KALIMAT = new Set('hitung hitunglah cari tentukan pakai memakai gunakan dengan yaitu adalah ialah menjadi jadi maka lalu kemudian sesudah setelah dan atau tapi tetapi karena supaya agar untuk kalau bila saat dari ke di itu ini rumus rumusnya caranya bentuk tulis bagi yang masih sama dalam pada bahwa bukan sebagai seperti kita kamu baru'.split(' '));

const kosong = c => c === ' ' || c === '\u00a0', digit = c => c >= '0' && c <= '9';
const BATAS = '=≈+;≤≥<>→•\n?!…"“”↔';
const ujung = s => s[s.length - 1];
// Tanda bagi pertama: "÷", " / " berspasi, atau "/" yang menempel pada tanda kurung
function cariTanda(s) {
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '÷') return { i, n: 1, tegas: true }; if (s[i] !== '/' || !i) continue; const a = s[i - 1], z = s[i + 1] ?? ' ';
    if (kosong(a) && kosong(z)) { const x = s[i - 2] ?? ' ', y = s[i + 2] ?? ' '; if (!kosong(x) && x !== '/' && x !== '\n' && !kosong(y) && y !== '/' && y !== '\n') return { i: i - 1, n: 3 }; continue; }
    if ((a === ')' && /[\p{L}\d(]/u.test(z)) || (z === '(' && /[\p{L}\d₀-₉′]/u.test(a))) return { i, n: 1 };
  }
  return null;
}
const PENANDA = 0xE000, lama = c => c >= '\uE000' && c <= '\uF8FF';

// Tanda minus sebagai pengurangan (diapit spasi), bukan minus di depan angka
const kurang = (s, i) => '−–-'.includes(s[i]) && kosong(s[i - 1] ?? 'x') && kosong(s[i + 1] ?? 'x');
const tengah = (s, i) => s[i] === '·' && kosong(s[i - 1] ?? ' ') && kosong(s[i + 1] ?? ' ');
const pemisahAngka = (s, i) => (s[i] === ',' || s[i] === '.') && digit(s[i - 1] ?? '') && digit(s[i + 1] ?? '');

function mundur(s, akhir) {
  let j = akhir - 1, d = 0; while (j >= 0 && kosong(s[j])) j--; const z = j + 1;
  for (; j >= 0; j--) {
    const c = s[j]; if (c === ')') { d++; continue; } if (c === '(') { if (!d) break; d--; continue; } if (d) continue;
    if (BATAS.includes(c) || kurang(s, j) || tengah(s, j)) break; if (',.:'.includes(c) && !pemisahAngka(s, j)) break;
  }
  let a = j + 1; while (a < z && kosong(s[a])) a++;
  // Pembilang boleh berupa perkalian (v × t); hanya faktor pertamanya yang mungkin didahului kata kalimat
  const potong = s.lastIndexOf(' × ', z), isi = s.slice(a, z), f1 = potong >= a ? isi.slice(0, isi.indexOf(' × ')) : isi;
  return [a + awalFaktor(f1), z];
}
function awalFaktor(t) {
  if (t.startsWith('(')) return 0;
  // "(v akhir − v awal)" utuh satu pembilang; "v (km/jam)" hanya keterangan satuan, jadi besaran di depannya ikut
  if (t.endsWith(')')) { let d = 0; for (let i = t.length - 1; i >= 0; i--) { if (t[i] === ')') d++; if (t[i] === '(' && !--d) { if (i && kosong(t[i - 1]) && !/[+−–×÷=\d]/.test(t.slice(i))) return awalFaktor(t.slice(0, i).trimEnd()); while (i > 0 && !kosong(t[i - 1])) i--; return i; } } return 0; }
  const K = [...t.matchAll(/[^\s\u00a0]+/g)].map(m => ({ k: m[0], i: m.index })); if (K.length < 2) return 0; const n = K.length - 1, z = K[n].k, bil = k => /^[−-]?\d/.test(k) || lama(k[0]);
  if (bil(z) || lambang(z)) { // "12 m/s": satuan di belakang angka tetap ikut angkanya
    const y = K[n - 1]; if ((/^[−-]?\d[\d.,]*$/.test(y.k) || lama(y.k[0])) && !bil(z)) return y.i; return K[n].i;
  }
  if (PENYERTA.has(z) && lambang(K[n - 1].k)) return K[n - 1].i;
  let g = null, henti = -1; K.forEach((x, i) => { if (bil(x.k)) g = x; if (KALIMAT.has(x.k.toLowerCase())) henti = i; });
  if (g && K.indexOf(g) > henti && n - K.indexOf(g) <= 3) return g.i; return henti >= 0 && henti < n ? K[henti + 1].i : 0;
}
function maju(s, awal, polos) {
  let a = awal; while (a < s.length && kosong(s[a])) a++;
  if (s[a] === '(') { let d = 0, j = a; for (; j < s.length; j++) { if (s[j] === '(') d++; if (s[j] === ')' && !--d) break; } j = Math.min(s.length, j + 1); const u = SATUAN_PENUH.exec(s.slice(j).replace(/^[ \u00a0]/, '')); return [a, u && kosong(s[j]) ? j + 1 + u[0].length : j]; }
  let j = a, d = 0; if ('−-'.includes(s[j]) && !kosong(s[j + 1] ?? ' ')) j++;
  for (; j < s.length; j++) {
    const c = s[j]; if (c === '(') { d++; continue; } if (c === ')') { if (!d) break; d--; continue; } if (d) continue;
    if (BATAS.includes(c) || c === '×' || c === '÷' || kurang(s, j) || tengah(s, j)) break; if (c === '/' && kosong(s[j - 1]) && kosong(s[j + 1] ?? 'x')) break; if (',.:'.includes(c) && !pemisahAngka(s, j)) break;
  }
  let z = j; while (z > a && kosong(s[z - 1])) z--; const t = s.slice(a, z), m = ANGKA.exec(t), tegas = j >= s.length || '=≈×+)\n'.includes(s[j]) || kurang(s, j);
  if (lama(t[0] || '')) return [a, a + 1];
  if (m) { const sisa = t.slice(m[0].length), lepas = sisa.replace(/^[ \u00a0]/, ''), u = SATUAN_PENUH.exec(lepas); if (u) { if (polos && u[0].includes('/')) return [a, a + m[0].length]; const ekor = lepas.slice(u[0].length), per = tegas && /^[ \u00a0]per[ \u00a0]\p{L}+$/u.exec(ekor); return [a, z - (ekor.length - (per ? ekor.length : 0))]; } return tegas && /^(?:[ \u00a0][\p{L}-]+){1,3}$/u.test(sisa) && !sisa.trim().split(/\s+/).some(k => KALIMAT.has(k)) ? [a, z] : [a, a + m[0].length]; }
  const K = [...t.matchAll(/[^\s\u00a0]+/g)]; if (!K.length) return [a, z];
  if (lambang(K[0][0])) { let n = 0; while (K[n + 1] && PENYERTA.has(K[n + 1][0])) n++; return [a, a + K[n].index + K[n][0].length]; }
  const h = K.findIndex((x, i) => i && KALIMAT.has(x[0].toLowerCase())), n = Math.min(h < 0 ? K.length : h, 5) - 1; return [a, a + K[n].index + K[n][0].length];
}
const kupas = t => { const s = t.trim(); if (s[0] !== '(' || ujung(s) !== ')') return s; let d = 0; for (let i = 0; i < s.length; i++) { if (s[i] === '(') d++; if (s[i] === ')' && !--d && i < s.length - 1) return s; } return s.slice(1, -1).trim(); };

// Pecahan yang ditulis rapat: s/t, 1/s′, 9/5. Satuan seperti m/s dan angka seperti 120/80 dibiarkan.
const NILAI = String.raw`[|]?[\p{L}Δ][\p{L}₀-₉′']{0,2}[|]?|\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d{1,4}(?:,\d+)?`;
const RAPAT = new RegExp(String.raw`(^|[^\p{L}\d/.,:₀-₉′'°])(${NILAI})\/(${NILAI})(?![\p{L}\d/₀-₉′'²³]|[.,:]\d)`, 'gu');
function rapatkan(s, simpan) {
  return s.replace(RAPAT, (m, sela, a, b, i) => {
    const depan = s.slice(0, i + sela.length).trimEnd(), kiri = ujung(depan), kanan = s.slice(i + m.length).trimStart(), k0 = kanan[0], angkaA = /^\d/.test(a), angkaB = /^\d/.test(b);
    if ((SAT1.test(a) && SAT1.test(b)) || (/^[A-Z]{2,}$/.test(a) && /^[A-Z]{2,}$/.test(b))) return m; if ((!angkaA && !lambang(a)) || (!angkaB && !lambang(b))) return m; if (/^mmHg/.test(kanan)) return m;
    if (/^(?:19|20)\d\d$/.test(a) && /^(?:19|20)\d\d$/.test(b)) return m;
    // Salah satu sisinya harus tanda hitung; sisi yang lain boleh kata, tanda baca, atau ujung kalimat
    const lunak = c => c === undefined || /[\p{L},.;:?!]/u.test(c);
    return (op(kiri) && (op(k0) || lunak(k0))) || (op(k0) && lunak(kiri)) || (angkaA && angkaB && /(?:dikali|dikalikan|pecahan|faktor|sebesar)$/i.test(depan)) ? sela + simpan([a], [b]) : m;
  });
}
// "100 m : 20 s = 5 m/s" adalah pembagian kalau hasilnya memang cocok; "6 : 4 = 3 : 2" adalah perbandingan
const keAngka = x => Number(String(x).replace(/\./g, '').replace(',', '.'));
const TITIK2 = /(\d+(?:[.,]\d+)*)((?:[ \u00a0][^\s:=×÷]+)?)[ \u00a0]:[ \u00a0](\d+(?:[.,]\d+)*)((?:[ \u00a0][^\s:=×÷]+)?)[ \u00a0]([=≈])[ \u00a0](\d+(?:[.,]\d+)*)(?![ \u00a0]:)/g;
const titikDua = s => s.replace(TITIK2, (m, a, ua, b, ub, sm, c) => { const x = keAngka(a) / keAngka(b), y = keAngka(c); return Math.abs(x - y) <= Math.max(Math.abs(y) * .006, .006) ? `${a}${ua} ÷ ${b}${ub} ${sm} ${c}` : m; }).replace(/(= ?[\p{L}Δ][₀-₉′]?) : ([\p{L}Δ][₀-₉′]?)(?![\p{L}\d]| :)/gu, '$1 ÷ $2');

const LEMBAR = /(?:^|[\s"“(])=(?:[A-Z]{1,8}\(|[A-Z]\d)/, RUMUS = /[=≈×÷]/;
// Tanpa tanda hitung lain, garis miring berspasi hanya pembagian kalau kedua sisinya angka: "120 m / 80 s", bukan "Ya / Tidak" atau "12 / 05 / 2027"
const ANGKA2 = /\d[\d.,]*(?:[ \u00a0]?[^\s\d/]{1,8})?[ \u00a0]\/[ \u00a0][−-]?\d/, TANGGAL = /\d[ \u00a0]?\/[ \u00a0]?\d+[ \u00a0]?\/[ \u00a0]?\d/;
// Kebalikan satu besaran di tengah kalimat: "jangan berhenti di 1 / s′"
const BALIK = /(?:^|[^\p{L}\d.,/])1[ \u00a0]\/[ \u00a0][a-zT]′?(?![\p{L}\d])/u;
export const adaPecahan = s => (/÷|[^\s]\/[^\s]|[ \u00a0][/:][ \u00a0]/.test(s) && RUMUS.test(s)) || (ANGKA2.test(s) && !TANGGAL.test(s)) || BALIK.test(s);
const op = c => c !== undefined && ('=≈+−–-×÷()≤≥<>'.includes(c) || lama(c));

function satuBaris(baris) {
  if (!adaPecahan(baris) || LEMBAR.test(baris)) return [baris]; const P = [], simpan = (a, b) => { P.push({ a, b }); return String.fromCharCode(PENANDA + P.length - 1); };
  const urai = s => s.split(/([\uE000-\uF8FF])/).filter(x => x !== '').map(x => (lama(x[0]) ? P[x.charCodeAt(0) - PENANDA] : x));
  const rumus = RUMUS.test(baris); let s = titikDua(baris);
  for (let k = 0; k < 24; k++) {
    const m = cariTanda(s); if (!m) break; const [a0, a1] = mundur(s, m.i), [b0, b1] = maju(s, m.i + m.n, /^[−-]?[\d.,]+$/.test(s.slice(a0, a1)));
    // Garis miring di antara kata ("Ya / Tidak") bukan pembagian, kecuali menempel pada tanda hitung
    const A = s.slice(a0, a1), Z = s.slice(b0, b1), bagi = m.tegas || (A === '1' && /^[a-zT]′?$/.test(Z)) || (/[\d\uE000-\uF8FF]/.test(A) && /[\d\uE000-\uF8FF]/.test(Z)) || (rumus && ((lambang(A) && lambang(Z) && A.length + Z.length < 5) || op(ujung(s.slice(0, a0).trimEnd())) || op(s.slice(b1).trimStart()[0])));
    if (a1 <= a0 || b1 <= b0 || !bagi) { s = s.slice(0, m.i) + (m.tegas ? 'dibagi' : s.slice(m.i, m.i + m.n).replace('/', '\u2215')) + s.slice(m.i + m.n); continue; }
    const p = simpan(urai(rapatkan(kupas(s.slice(a0, a1)), simpan)), urai(rapatkan(kupas(s.slice(b0, b1)), simpan))); s = s.slice(0, a0) + p + s.slice(b1);
  }
  s = rapatkan(s, simpan).replace(/\(([\uE000-\uF8FF])\)/g, '$1');
  return urai(s).map(x => (typeof x === 'string' ? x.replaceAll('\u2215', '/') : x));
}
const simpanan = new Map();
// Larik potongan: teks biasa atau { a: pembilang, b: penyebut }, keduanya juga larik potongan
export function pecah(s) {
  const ada = simpanan.get(s); if (ada) return ada; const L = [];
  String(s).split(/(\n)/).forEach(b => { (b === '\n' ? [b] : satuBaris(b)).forEach(x => { if (typeof x === 'string' && typeof ujung(L) === 'string') L[L.length - 1] += x; else if (x !== '') L.push(x); }); });
  if (simpanan.size > 1500) simpanan.clear(); simpanan.set(s, L); return L;
}
const kata = L => L.map(x => (typeof x === 'string' ? x : `${bungkus(x.a)} dibagi ${bungkus(x.b)}`)).join(''), bungkus = L => { const t = kata(L); return /[+×−–]| dibagi /.test(t.slice(1)) ? `(${t})` : t; };
// Untuk tempat yang hanya bisa memuat teks polos
export const pecahanKata = s => (adaPecahan(String(s ?? '')) ? kata(pecah(s)) : String(s ?? '')).replace(/(^|[^\p{L}\d_])_([A-Z][a-z]+(?: [a-z]+)?)_(?![\p{L}\d])/gu, '$1$2');
// Untuk lembar cetak dan laporan yang disusun sebagai HTML
const G = 'display:inline-block;vertical-align:middle;text-align:center;line-height:1.2;margin:0 .15em';
const html = (L, aman) => L.map(x => (typeof x === 'string' ? aman(x) : `<span style="${G}"><span style="display:block;padding:0 .25em .1em;border-bottom:1.2px solid currentColor">${html(x.a, aman)}</span><span style="display:block;padding:.1em .25em 0">${html(x.b, aman)}</span></span>`)).join('');
export const pecahanHtml = (s, aman) => (adaPecahan(String(s ?? '')) ? html(pecah(s), aman) : aman(s));
