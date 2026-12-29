// Hubungan antarbesaran yang dipelajari di kelas VII dan VIII. Dipakai Tanya Bot (menuntun siswa) dan Draf Soal (membuat soal angka).
// Tiap hubungan ditulis sebagai perkalian: hasil = k × faktor1 × faktor2. Bentuk baginya diturunkan sendiri.
const S = (nama, simbol, sat) => ({ nama, simbol, sat }); // sat: [[satuan, kali ke satuan pertama]]
const M = { massa: [['kg', 1], ['g', .001]], panjang: [['m', 1], ['km', 1000], ['cm', .01]], waktu: [['s', 1], ['menit', 60], ['jam', 3600]] };

export const RUMUS = [
  { id: 'massajenis', topik: 'zat', judul: 'Massa jenis', baku: 'ρ = m / V', hasil: 'm', faktor: ['rho', 'V'],
    q: { rho: S('massa jenis', 'ρ', [['g/cm³', 1]]), m: S('massa', 'm', [['g', 1], ['kg', 1000]]), V: S('volume', 'V', [['cm³', 1], ['mL', 1], ['L', 1000]]) },
    cek: { tanya: 'Batunya dipotong jadi dua sama besar. Massa jenis tiap potongannya…', opsi: ['tetap', 'jadi separuh', 'jadi dua kali'], benar: 0, sebab: 'Massa dan volumenya sama-sama jadi separuh, jadi hasil baginya tetap.' },
    draf: { tanya: 'rho', nilai: r => { const V = r(2, 12) * 5, d = [1.2, 1.5, 2.5, 2.7, 7.9][r(0, 4)]; return { V, m: +(d * V).toFixed(1) }; }, soal: n => `Sebuah benda bermassa ${n.m} g. Saat dimasukkan ke gelas ukur, air naik ${n.V} cm³. Berapa massa jenis benda itu?`, urut: [0, 0] } },
  { id: 'kalor', topik: 'kalor', judul: 'Kalor untuk menaikkan suhu', baku: 'Q = m × c × ΔT', hasil: 'Q', faktor: ['m', 'c', 'dT'],
    q: { Q: S('kalor', 'Q', [['J', 1], ['kJ', 1000]]), m: S('massa', 'm', M.massa), c: S('kalor jenis', 'c', [['J/(kg·°C)', 1]]), dT: S('kenaikan suhu', 'ΔT', [['°C', 1]]) },
    cek: { tanya: 'Airnya dua kali lebih banyak, kenaikan suhunya sama. Kalornya…', opsi: ['sama', 'dua kali', 'separuh'], benar: 1, sebab: 'Q sebanding dengan massa.' },
    draf: { tanya: 'Q', nilai: r => ({ m: [.5, 1, 2, 3][r(0, 3)], c: 4200, dT: r(1, 6) * 10 }), soal: n => `Air ${n.m} kg dipanaskan sampai suhunya naik ${n.dT} °C. Kalor jenis air 4.200 J/(kg·°C). Berapa kalor yang diperlukan?`, urut: [0, 0, 0] } },
  { id: 'kelajuan', topik: 'gerak', judul: 'Kelajuan', baku: 'v = s / t', hasil: 's', faktor: ['v', 't'],
    q: { v: S('kelajuan', 'v', [['m/s', 1], ['km/jam', 1 / 3.6]]), s: S('jarak', 's', M.panjang), t: S('waktu', 't', M.waktu) },
    cek: { tanya: 'Jaraknya sama, waktunya jadi separuh. Kelajuannya…', opsi: ['jadi separuh', 'tetap', 'jadi dua kali'], benar: 2, sebab: 'Lebih cepat sampai berarti lebih laju.' },
    draf: { tanya: 'v', nilai: r => { const t = r(2, 12) * 10, v = r(2, 9); return { s: v * t, t }; }, soal: n => `Seorang siswa bersepeda sejauh ${n.s} m dalam waktu ${n.t} s. Berapa kelajuannya?`, urut: [0, 0] } },
  { id: 'percepatan', topik: 'gerak', judul: 'Percepatan dari perubahan kecepatan', baku: 'a = Δv / t', hasil: 'dv', faktor: ['a', 't'],
    q: { a: S('percepatan', 'a', [['m/s²', 1]]), dv: S('perubahan kecepatan', 'Δv', [['m/s', 1]]), t: S('waktu', 't', M.waktu.slice(0, 2)) },
    cek: { tanya: 'Kecepatannya tetap 10 m/s selama 5 s. Percepatannya…', opsi: ['2 m/s²', '0 m/s²', '50 m/s²'], benar: 1, sebab: 'Kecepatannya tidak berubah, jadi Δv = 0.' },
    draf: { tanya: 'a', nilai: r => { const t = r(2, 8), a = r(1, 5); return { dv: a * t, t }; }, soal: n => `Labi-labi yang semula diam bergerak sampai kecepatannya ${n.dv} m/s dalam ${n.t} s. Berapa percepatannya?`, urut: [0, 0] } },
  { id: 'newton2', topik: 'gerak', judul: 'Hukum II Newton', baku: 'F = m × a', hasil: 'F', faktor: ['m', 'a'],
    q: { F: S('gaya', 'F', [['N', 1]]), m: S('massa', 'm', M.massa), a: S('percepatan', 'a', [['m/s²', 1]]) },
    cek: { tanya: 'Gayanya tetap, massanya dua kali lebih besar. Percepatannya…', opsi: ['jadi separuh', 'jadi dua kali', 'tetap'], benar: 0, sebab: 'Benda yang lebih berat lebih sulit dipercepat.' },
    draf: { tanya: 'a', nilai: r => { const m = r(2, 10), a = r(2, 8); return { F: m * a, m }; }, soal: n => `Troli bermassa ${n.m} kg ditarik dengan gaya ${n.F} N di lantai licin. Berapa percepatannya?`, urut: [0, 0] } },
  { id: 'berat', topik: 'gerak', judul: 'Berat benda', baku: 'w = m × g', hasil: 'w', faktor: ['m', 'g'],
    q: { w: S('berat', 'w', [['N', 1]]), m: S('massa', 'm', M.massa), g: S('percepatan gravitasi', 'g', [['m/s²', 1]]) },
    cek: { tanya: 'Batu dibawa ke Bulan. Yang berubah…', opsi: ['massanya saja', 'beratnya saja', 'dua-duanya'], benar: 1, sebab: 'Massa tidak berubah. Gravitasi Bulan lebih kecil, jadi beratnya berkurang.' },
    draf: { tanya: 'w', nilai: r => ({ m: r(2, 20), g: 10 }), soal: n => `Sebuah karung beras bermassa ${n.m} kg. Percepatan gravitasi 10 m/s². Berapa beratnya?`, urut: [0, 0] } },
  { id: 'usaha', topik: 'usaha', judul: 'Usaha', baku: 'W = F × s', hasil: 'W', faktor: ['F', 's'],
    q: { W: S('usaha', 'W', [['J', 1], ['kJ', 1000]]), F: S('gaya', 'F', [['N', 1]]), s: S('perpindahan', 's', M.panjang) },
    cek: { tanya: 'Kamu mendorong tembok sekuat tenaga, temboknya diam. Usahanya…', opsi: ['besar sekali', 'nol', 'sama dengan gayanya'], benar: 1, sebab: 'Perpindahannya 0 m, jadi W = 0 J.' },
    draf: { tanya: 'W', nilai: r => ({ F: r(2, 20) * 5, s: r(2, 10) }), soal: n => `Meja didorong dengan gaya ${n.F} N sampai berpindah ${n.s} m searah gayanya. Berapa usahanya?`, urut: [0, 0] } },
  { id: 'daya', topik: 'usaha', judul: 'Daya', baku: 'P = W / t', hasil: 'W', faktor: ['P', 't'],
    q: { P: S('daya', 'P', [['W', 1]]), W: S('usaha', 'W', [['J', 1], ['kJ', 1000]]), t: S('waktu', 't', M.waktu.slice(0, 2)) },
    cek: { tanya: 'Usahanya sama, waktunya lebih singkat. Dayanya…', opsi: ['lebih besar', 'lebih kecil', 'tetap'], benar: 0, sebab: 'Daya itu usaha tiap detik.' },
    draf: { tanya: 'P', nilai: r => { const t = r(2, 10), P = r(2, 20) * 10; return { W: P * t, t }; }, soal: n => `Mesin melakukan usaha ${n.W} J dalam ${n.t} s. Berapa dayanya?`, urut: [0, 0] } },
  { id: 'potensial', topik: 'usaha', judul: 'Energi potensial', baku: 'Ep = m × g × h', hasil: 'Ep', faktor: ['m', 'g', 'h'],
    q: { Ep: S('energi potensial', 'Ep', [['J', 1], ['kJ', 1000]]), m: S('massa', 'm', M.massa), g: S('percepatan gravitasi', 'g', [['m/s²', 1]]), h: S('ketinggian', 'h', M.panjang.filter(x => x[0] !== 'km')) },
    cek: { tanya: 'Kelapa di ketinggian 6 m jatuh sampai 3 m. Energi potensialnya…', opsi: ['habis', 'tinggal separuh', 'tetap'], benar: 1, sebab: 'Tingginya tinggal separuh, jadi Ep juga separuh.' },
    draf: { tanya: 'Ep', nilai: r => ({ m: r(1, 5), g: 10, h: r(2, 12) }), soal: n => `Kelapa bermassa ${n.m} kg tergantung ${n.h} m di atas tanah. Percepatan gravitasi 10 m/s². Berapa energi potensialnya?`, urut: [0, 0, 0] } },
  { id: 'tekanan', topik: 'tekanan', judul: 'Tekanan zat padat', baku: 'P = F / A', hasil: 'F', faktor: ['P', 'A'],
    q: { P: S('tekanan', 'P', [['Pa', 1], ['kPa', 1000]]), F: S('gaya tekan', 'F', [['N', 1]]), A: S('luas bidang tekan', 'A', [['m²', 1], ['cm²', .0001]]) },
    cek: { tanya: 'Gayanya tetap, luas bidang tekannya jadi separuh. Tekanannya…', opsi: ['jadi separuh', 'jadi dua kali', 'tetap'], benar: 1, sebab: 'Tekanan berbanding terbalik dengan luas.' },
    draf: { tanya: 'P', nilai: r => { const A = [.02, .04, .05, .1, .2][r(0, 4)], P = r(2, 20) * 100; return { F: +(P * A).toFixed(2), A }; }, soal: n => `Sebuah kotak seberat ${angka(n.F)} N menekan lantai pada luas ${angka(n.A)} m². Berapa tekanannya?`, urut: [0, 0] } },
  { id: 'hidrostatik', topik: 'tekanan', judul: 'Tekanan hidrostatik', baku: 'Ph = ρ × g × h', hasil: 'Ph', faktor: ['rho', 'g', 'h'],
    q: { Ph: S('tekanan hidrostatik', 'Ph', [['Pa', 1], ['kPa', 1000]]), rho: S('massa jenis zat cair', 'ρ', [['kg/m³', 1], ['g/cm³', 1000]]), g: S('gravitasi', 'g', [['N/kg', 1]]), h: S('kedalaman', 'h', [['m', 1], ['cm', .01]]) },
    cek: { tanya: 'Kolamnya dibuat dua kali lebih lebar, dalamnya tetap. Tekanan di dasarnya…', opsi: ['tetap', 'jadi dua kali', 'jadi separuh'], benar: 0, sebab: 'Lebar kolam tidak ada di rumusnya.' },
    draf: { tanya: 'Ph', nilai: r => ({ rho: [1000, 1025, 800][r(0, 2)], g: 10, h: r(2, 20) }), soal: n => `Berapa tekanan hidrostatik pada kedalaman ${n.h} m di zat cair bermassa jenis ${angka(n.rho)} kg/m³ (g = 10 N/kg)?`, urut: [0, 0, 0] } },
  { id: 'apung', topik: 'tekanan', judul: 'Gaya apung', baku: 'FA = ρ × g × V', hasil: 'FA', faktor: ['rho', 'g', 'V'],
    q: { FA: S('gaya apung', 'FA', [['N', 1]]), rho: S('massa jenis zat cair', 'ρ', [['kg/m³', 1], ['g/cm³', 1000]]), g: S('gravitasi', 'g', [['N/kg', 1]]), V: S('volume yang tercelup', 'V', [['m³', 1], ['L', .001], ['cm³', .000001]]) },
    cek: { tanya: 'Batu yang sudah tercelup seluruhnya diturunkan lebih dalam. Gaya apungnya…', opsi: ['bertambah', 'berkurang', 'tetap'], benar: 2, sebab: 'Volume yang tercelup tidak berubah lagi.' },
    draf: { tanya: 'FA', nilai: r => ({ rho: [1000, 800][r(0, 1)], g: 10, V: r(2, 30) / 1e4 }), soal: n => `Benda bervolume ${angka(n.V)} m³ tercelup seluruhnya di zat cair bermassa jenis ${angka(n.rho)} kg/m³ (g = 10 N/kg). Berapa gaya apungnya?`, urut: [0, 0, 0] } },
  { id: 'gelombang', topik: 'gelombang', judul: 'Cepat rambat gelombang', baku: 'v = λ × f', hasil: 'v', faktor: ['lam', 'f'],
    q: { v: S('cepat rambat', 'v', [['m/s', 1]]), lam: S('panjang gelombang', 'λ', M.panjang.filter(x => x[0] !== 'km')), f: S('frekuensi', 'f', [['Hz', 1], ['kHz', 1000]]) },
    cek: { tanya: 'Cepat rambatnya tetap, frekuensinya naik dua kali. Panjang gelombangnya…', opsi: ['naik dua kali', 'tetap', 'jadi separuh'], benar: 2, sebab: 'Hasil kali λ × f harus tetap.' },
    draf: { tanya: 'v', nilai: r => ({ lam: r(1, 8) / 2, f: r(2, 20) * 10 }), soal: n => `Gelombang bunyi berfrekuensi ${n.f} Hz punya panjang gelombang ${n.lam} m. Berapa cepat rambatnya?`, urut: [0, 0] } },
  { id: 'frekuensi', topik: 'gelombang', judul: 'Frekuensi getaran', baku: 'f = n / t', hasil: 'n', faktor: ['f', 't'],
    q: { f: S('frekuensi', 'f', [['Hz', 1]]), n: S('banyak getaran', 'n', [['getaran', 1]]), t: S('waktu', 't', M.waktu.slice(0, 2)) },
    cek: { tanya: 'Frekuensinya 4 Hz. Satu getaran butuh waktu…', opsi: ['4 s', '0,25 s', '0,4 s'], benar: 1, sebab: 'T = 1 / f = 1 / 4 = 0,25 s.' },
    draf: { tanya: 'f', nilai: r => { const t = r(2, 10), f = r(2, 12); return { n: f * t, t }; }, soal: n => `Bandul berayun ${n.n} kali dalam ${n.t} s. Berapa frekuensinya?`, urut: [0, 0] } },
  { id: 'sonar', topik: 'gelombang', judul: 'Kedalaman laut dari pantulan bunyi', baku: 's = v × t / 2', hasil: 's', faktor: ['v', 't'], k: .5,
    q: { s: S('kedalaman', 's', M.panjang.slice(0, 2)), v: S('cepat rambat bunyi', 'v', [['m/s', 1]]), t: S('waktu pergi dan pulang', 't', [['s', 1]]) },
    cek: { tanya: 'Kenapa harus dibagi 2?', opsi: ['Karena airnya asin', 'Karena bunyinya pergi lalu pulang', 'Karena kapalnya bergerak'], benar: 1, sebab: 'Waktu yang tercatat dipakai untuk dua kali kedalaman.' },
    draf: { tanya: 's', nilai: r => ({ v: 1500, t: r(1, 12) / 2 }), soal: n => `Kapal mengirim bunyi ke dasar laut dan menerima pantulannya ${n.t} s kemudian. Cepat rambat bunyi di air laut 1.500 m/s. Berapa kedalaman lautnya?`, urut: [0, 0] } },
  { id: 'mikroskop', topik: 'sel', judul: 'Perbesaran mikroskop', baku: 'M = okuler × objektif', hasil: 'M', faktor: ['ok', 'ob'],
    q: { M: S('perbesaran total', 'M', [['kali', 1]]), ok: S('lensa okuler', 'okuler', [['', 1]]), ob: S('lensa objektif', 'objektif', [['', 1]]) },
    cek: { tanya: 'Lensa yang dekat dengan mata disebut…', opsi: ['objektif', 'okuler', 'kondensor'], benar: 1, sebab: 'Objektif berada dekat objeknya.' },
    draf: { tanya: 'M', nilai: r => ({ ok: [10, 15][r(0, 1)], ob: [4, 10, 40, 45][r(0, 3)] }), soal: n => `Mikroskop memakai lensa okuler ${n.ok} kali dan objektif ${n.ob} kali. Berapa perbesaran totalnya?`, urut: [0, 0] } },
  { id: 'rata', topik: 'data', judul: 'Rata-rata', baku: 'rata-rata = jumlah / banyak data', hasil: 'jml', faktor: ['rt', 'n'],
    q: { rt: S('rata-rata', 'rata-rata', [['', 1]]), jml: S('jumlah semua nilai', 'jumlah', [['', 1]]), n: S('banyak data', 'banyak data', [['', 1]]) },
    cek: { tanya: 'Rumus di Google Sheets untuk rata-rata sel B2 sampai B6…', opsi: ['=SUM(B2:B6)', '=AVERAGE(B2:B6)', '=COUNT(B2:B6)'], benar: 1, sebab: 'AVERAGE menjumlahkan lalu membagi dengan banyaknya angka.' },
    draf: { tanya: 'rt', nilai: r => { const n = r(4, 10), rt = r(70, 90); return { jml: rt * n, n }; }, soal: n => `Jumlah nilai dari ${n.n} siswa adalah ${n.jml}. Berapa rata-ratanya?`, urut: [0, 0] } }
];
export const cariRumus = id => RUMUS.find(r => r.id === id);

export const angka = (x, d = 4) => { const v = +Number(x).toPrecision(8), [b, p] = String(Math.abs(v) >= 1e15 ? v : +v.toFixed(d)).split('.'); return b.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (p ? ',' + p : ''); };
export const denganSatuan = (x, s) => `${angka(x).replace(/^-/, '−')}${s ? ' ' + s : ''}`;

// Nilai besaran yang ditanya. n = nilai yang diketahui dalam satuan dasar
export function hitung(r, tanya, n) { const k = r.k || 1; if (tanya === r.hasil) return r.faktor.reduce((x, f) => x * n[f], k); return n[r.hasil] / r.faktor.filter(f => f !== tanya).reduce((x, f) => x * n[f], k); }
const sm = (r, f) => r.q[f].simbol;
// "a = F / m", dan dua bentuk keliru yang paling sering ditulis siswa
export function bentuk(r, tanya, ganti = f => sm(r, f)) {
  const lain = r.faktor.filter(f => f !== tanya), kali = L => L.map(ganti).join(' × '), kurung = L => (L.length > 1 ? `(${kali(L)})` : kali(L)), T = sm(r, tanya), dua = r.k === .5;
  if (tanya === r.hasil) { const [a, ...b] = r.faktor; return { benar: `${T} = ${kali(r.faktor)}${dua ? ' / 2' : ''}`, salah: [`${T} = ${ganti(a)} / ${kurung(b)}`, dua ? `${T} = ${kali(r.faktor)}` : `${T} = ${kurung(b)} / ${ganti(a)}`] }; }
  return { benar: `${T} = ${dua ? '2 × ' : ''}${ganti(r.hasil)} / ${kurung(lain)}`, salah: [`${T} = ${ganti(r.hasil)} × ${kali(lain)}`, `${T} = ${kurung(lain)} / ${ganti(r.hasil)}`] };
}
