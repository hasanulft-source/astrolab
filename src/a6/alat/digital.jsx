// Alat interaktif literasi dan keseimbangan digital: mengolah data, mesin pencari, menilai sumber, cek pesan, lisensi, jejak unggahan, waktu layar, sandi, dan pesan jebakan.
import { useRef, useState } from 'react';
import { B, Bunyi, getar } from '../pegas';
import { Muka, Saklar, Sekat, Tmb, rapat } from '../dasar';
import { Ik } from '../ikon';
import { Bacaan, Geser, Misi, Panggung, angka } from './dasar-alat';

const goyang = e => { getar(26); Bunyi.salah(); if (e) B(e).set({ x: 10 }).ke({ x: 0 }, 'riang'); };
const HARI5 = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum'];

// ─── Angka mentah menjadi informasi ───
export const BOTOL = [24, 31, 28, 35, 22];
const OLAH = [
  ['Jumlah', '140 botol', '24 + 31 + 28 + 35 + 22 = 140 botol', 'Seminggu ada 140 botol yang diisi ulang di dispenser.'],
  ['Rata-rata', '28 botol/hari', '140 / 5 = 28 botol/hari', 'Tiap hari rata-rata 28 botol diisi ulang.'],
  ['Tertinggi', 'Kamis, 35 botol', 'Terbesar: 35 botol', 'Dispenser paling ramai pada hari Kamis.'],
  ['Persen', '25%', '35 / 140 × 100% = 25%', 'Seperempat pengisian seminggu terjadi pada hari Kamis.']
];
export function OlahData({ misi, onBeres }) {
  const [o, setO] = useState(null), [sudah, setSudah] = useState([]), Z = 152, k = 2.7, S = o === null ? null : OLAH[o];
  const pilih = i => { setO(i); setSudah(L => (L.includes(i) ? L : [...L, i])); getar(8); Bunyi.letup(); };
  return <><Panggung t={196} label={S ? `${S[0]}: ${S[1]}. ${S[3]}` : 'Lima angka mentah: 24, 31, 28, 35, dan 22'}>
    {BOTOL.map((v, i) => { const x = 34 + i * 63, nyala = o === null ? 0 : o < 2 ? 1 : i === 3 ? 1 : 0, h = o === null ? 0 : v * k; return <g key={i}><rect x={x} width="42" y={Z - h} height={h} rx="9" fill={nyala ? (o === 0 ? 'var(--petrol-4)' : o === 1 ? 'var(--langit)' : 'var(--amber)') : 'var(--alur)'} style={{ transition: 'y .5s cubic-bezier(.3,1.3,.5,1), height .5s cubic-bezier(.3,1.3,.5,1), fill .3s' }} /><text x={x + 21} y={o === null ? 104 : Z - h - 9} textAnchor="middle" className="a-besar" style={{ fontSize: o === null ? 27 : 17, transition: 'all .4s' }}>{v}</text>{o !== null && <text x={x + 21} y="172" textAnchor="middle" className="a-kecil-alat">{HARI5[i]}</text>}</g>; })}
    {o === 1 && <g><path d={`M24 ${Z - 28 * k}H346`} stroke="var(--karang)" strokeWidth="3" strokeDasharray="7 6" /><text x="346" y={Z - 28 * k - 7} textAnchor="end" className="a-kecil-alat a-tebal" style={{ fill: 'var(--karang-t)' }}>rata-rata 28</text></g>}{o === null ? <text x="180" y="152" textAnchor="middle" className="a-kecil-alat">Angka apa ini? Belum ada artinya.</text> : <path d="M24 153H346" stroke="var(--tinta-3)" strokeWidth="2" />}
  </Panggung><div className="a-simpang-alat a-pendek" role="group" aria-label="Cara mengolah">{OLAH.map(([n], i) => <button type="button" key={n} aria-pressed={o === i} data-nyala={o === i || undefined} onClick={() => pilih(i)}>{n}</button>)}</div>
    <p className="a-ket-alat" role="status">{S ? <>{rapat(S[2])}<br /><b>{S[3]}</b></> : 'Pilih cara mengolahnya, lalu lihat kalimat yang bisa ditulis.'}</p>{misi && <Misi {...misi} beres={sudah.length === 4} onBeres={onBeres} />}</>;
}

// ─── Perayap menjelajah lewat tautan, lalu mencatat kata ke indeks ───
const HAL = [['Beranda Gayo', 180, 30, ['gayo', 'kopi']], ['Kebun Kopi', 74, 92, ['kopi', 'panen']], ['Cuaca Hari Ini', 286, 92, ['cuaca', 'gayo']], ['Resep Kopi Susu', 74, 158, ['kopi', 'resep']], ['Resep Roti', 286, 158, ['resep', 'roti']], ['Tanpa tautan', 180, 158, ['kopi', 'rahasia']]];
const TAUT = [[0, 1], [0, 2], [1, 3], [2, 4]], KATA = ['kopi', 'resep', 'gayo'];
export function Perayap({ misi, onBeres }) {
  const [n, setN] = useState(0), [k, setK] = useState(null), penuh = n >= 5, cocok = i => k !== null && i < n && HAL[i][3].includes(KATA[k]);
  const maju = () => { setN(x => x + 1); getar(8); Bunyi.letup(); };
  return <><Panggung t={192} label={`${n} halaman sudah dikunjungi${k !== null ? `, kata ${KATA[k]} ada di ${HAL.filter((_, i) => cocok(i)).length} halaman` : ''}`}>
    {TAUT.map(([a, b]) => <path key={b} d={`M${HAL[a][1]} ${HAL[a][2]}L${HAL[b][1]} ${HAL[b][2]}`} stroke={b < n ? 'var(--petrol-4)' : 'var(--alur)'} strokeWidth="4" strokeLinecap="round" style={{ transition: 'stroke .4s' }} />)}
    {HAL.map(([t, x, y], i) => { const c = cocok(i), sudah = i < n; return <g key={t} transform={`translate(${x} ${y})`} style={{ opacity: i === 5 ? .75 : 1 }}><rect x="-52" y="-17" width="104" height="34" rx="12" fill={c ? 'var(--amber)' : sudah ? 'var(--petrol-l)' : 'var(--dasar)'} stroke={i === 5 ? 'var(--tinta-3)' : 'none'} strokeDasharray="4 4" style={{ transition: 'fill .35s' }} /><text textAnchor="middle" y="4.5" className="a-kecil-alat a-tebal" style={{ fill: c ? '#2c1a00' : sudah ? 'var(--petrol-t)' : 'var(--tinta-3)' }}>{t}</text></g>; })}
    {n > 0 && n < 6 && <circle cx={HAL[n - 1][1] + 50} cy={HAL[n - 1][2] - 15} r="7" fill="var(--karang)" className="a-kedip-alat" />}
  </Panggung>{penuh ? <div className="a-simpang-alat a-pendek a-tiga-alat" role="group" aria-label="Kata yang dicari">{KATA.map((x, i) => <button type="button" key={x} aria-pressed={k === i} data-nyala={k === i || undefined} onClick={() => { setK(i); getar(8); Bunyi.tik(); }}>{x}</button>)}</div> : <div className="a-kendali-alat"><Tmb gaya="utama kecil" i="cari" onClick={maju}>{n ? 'Ikuti tautan berikutnya' : 'Mulai menjelajah'}</Tmb></div>}
    <p className="a-ket-alat" role="status">{!n ? 'Perayap mulai dari satu halaman, lalu mengikuti tautannya.' : !penuh ? <>Dicatat ke indeks: <b>{HAL[n - 1][3].join(', ')}</b> ada di halaman {HAL[n - 1][0]}.</> : k === null ? 'Lima halaman masuk indeks. Sekarang pilih kata yang dicari.' : <>Kata <b>{KATA[k]}</b> ditemukan di {HAL.filter((_, i) => cocok(i)).length} halaman.{k === 0 ? ' Halaman tanpa tautan juga memuat kata kopi, tetapi tidak pernah dikunjungi.' : ''}</>}</p>{misi && <Misi {...misi} beres={penuh && k === 0} onBeres={onBeres} />}</>;
}

// ─── Mesin pencari mini dengan operator ───
export const INDEKS = [
  ['Sejarah Tari Saman dari Gayo', 'budayagayo.go.id', 'pdf'], ['Tari Saman Tampil di Festival Sekolah', 'kabarsekolah.id', 'html'], ['Video Tari Saman Anak SD', 'tontonseru.com', 'video'], ['Sewa Kostum Tari Saman', 'tokokostum.id', 'html'],
  ['Makna Gerak Tari Saman', 'budayagayo.go.id', 'pdf'], ['Tari Kreasi Baru dari Aceh Besar', 'sanggarkita.id', 'html'], ['Belajar Tari Saman untuk Pemula', 'sanggarkita.id', 'html'], ['Lirik Lagu Pengiring Tari Saman', 'liriklagu.id', 'html'],
  ['Jadwal Latihan Saman dan Tari Piring', 'sanggarkita.id', 'html'], ['Data Sanggar Tari di Aceh', 'budayagayo.go.id', 'pdf'], ['Saman, Nama Bayi yang Populer', 'namabayi.id', 'html'], ['Tiket Festival Tari Daerah', 'tiketku.id', 'html']
];
const OP = [['"…"', 'frasa persis'], ['-kostum', 'buang kata kostum'], ['-lirik', 'buang kata lirik'], ['site:go.id', 'situs pemerintah saja'], ['filetype:pdf', 'berkas PDF saja']];
export const cariHalaman = N => INDEKS.map((h, i) => [i, h]).filter(([, [j, s, f]]) => { const t = j.toLowerCase(); return (N[0] ? t.includes('tari saman') : /\btari\b/.test(t) && /\bsaman\b/.test(t)) && !(N[1] && t.includes('kostum')) && !(N[2] && t.includes('lirik')) && !(N[3] && !s.endsWith('go.id')) && !(N[4] && f !== 'pdf'); });
export function MesinCari({ misi, onBeres }) {
  const [N, setN] = useState([0, 0, 0, 0, 0]), H = cariHalaman(N), T = (N[0] ? '"tari saman"' : 'tari saman') + OP.slice(1).map((o, i) => (N[i + 1] ? ' ' + o[0] : '')).join('');
  return <><div className="a-cari-alat"><p><Ik n="cari" u={18} /><b>{T}</b></p><ul aria-label="Hasil pencarian">{H.slice(0, 8).map(([i, [j, s, f]]) => <li key={i}><b>{j}</b><small>{s}, {f}</small></li>)}</ul></div>
    <div className="a-op-alat" role="group" aria-label="Operator pencarian">{OP.map(([o, k], i) => <button type="button" key={o} aria-pressed={!!N[i]} onClick={() => { setN(L => L.map((x, j) => (j === i ? +!x : x))); getar(8); Bunyi.tik(); }}><b>{o}</b><small>{k}</small></button>)}</div>
    <Bacaan isi={[['Hasil', `${H.length} halaman`, 'petrol'], ['Tersisa', `${angka(H.length / 8 * 100, 1)}%`, 'amber']]} />{misi && <Misi {...misi} beres={!!(N[0] && N[1] && N[2] && !N[3] && !N[4])} onBeres={onBeres} />}</>;
}

// ─── Menilai sumber dengan lima pertanyaan ───
const TANYA = [
  ['C', 'Kebaruan', 'Kapan ditulis? Sekarang tahun 2027.', ['Lebih dari 5 tahun lalu', '3 sampai 5 tahun lalu', 'Paling lama 2 tahun lalu']],
  ['R', 'Kesesuaian', 'Menjawab pertanyaan kita?', ['Tidak membahasnya', 'Membahas sebagian', 'Membahas tepat']],
  ['A', 'Penulis', 'Siapa yang menulis?', ['Tanpa nama', 'Bernama, bukan ahli', 'Ahli atau lembaganya']],
  ['A', 'Bukti', 'Ada data dan rujukan?', ['Tidak ada', 'Ada salah satu', 'Ada keduanya']],
  ['P', 'Tujuan', 'Untuk apa ditulis?', ['Menjual sesuatu', 'Informasi dan iklan', 'Memberi informasi']]
];
const SUMBER = [
  ['Blog', 'Rahasia Laut Asin', '2013, penulis tidak disebut. "Laut asin karena ikan paus menangis!" Tidak ada data. Di akhir tulisan ada tombol membeli garam ajaib.', [0, 2, 0, 0, 0], ['2027 − 2013 = 14 tahun.', 'Isinya memang tentang laut yang asin, walaupun belum tentu benar.', 'Tidak ada nama penulisnya.', 'Tidak ada data dan tidak ada rujukan.', 'Ujungnya berjualan.']],
  ['Museum', 'Mengapa Air Laut Asin?', '2024, ditulis ahli ilmu kelautan. Garam terbawa sungai dari batuan selama jutaan tahun. Ada grafik dan lima rujukan.', [1, 2, 2, 2, 2], ['2027 − 2024 = 3 tahun.', 'Judul dan isinya tepat menjawab pertanyaan.', 'Penulisnya ahli di bidangnya.', 'Ada grafik dan ada rujukan.', 'Tidak menjual apa pun.']],
  ['Video', 'Fakta Laut Seru', '2026, dibawakan Rani, pembuat konten. Kebanyakan tentang ikan, sedikit tentang garam. Ada angka tanpa sumbernya. Disela iklan minuman.', [2, 1, 1, 1, 1], ['2027 − 2026 = 1 tahun.', 'Hanya sedikit menyinggung garam.', 'Ada namanya, tetapi bukan ahli kelautan.', 'Ada angkanya, tidak ada rujukannya.', 'Memberi informasi sambil beriklan.']]
];
export function NilaiSumber({ misi, onBeres }) {
  const el = useRef(null), [s, setS] = useState(0), [J, setJ] = useState([[], [], []]), [ket, setKet] = useState(null), [, judul, isi, kunci, sebab] = SUMBER[s], D = J[s], i = D.length, T = TANYA[Math.min(i, 4)], total = D.reduce((a, b) => a + b, 0);
  const jawab = v => { if (v === kunci[i]) { getar([10, 30, 10]); Bunyi.benar(); setJ(L => L.map((x, k) => (k === s ? [...x, v] : x))); setKet([1, sebab[i]]); } else { goyang(el.current); setKet([0, `Baca lagi keterangannya. ${sebab[i]}`]); } };
  return <><div className="a-sekat-alat"><Sekat nama="Sumber" isi={SUMBER.map(x => x[0])} nilai={s} ubah={k => { setS(k); setKet(null); getar(6); }} /></div>
    <div className="a-sumber-alat"><b>{judul}</b><p>{isi}</p><ol aria-label="Skor tiap kriteria">{TANYA.map((t, k) => <li key={k} data-w={k < i ? D[k] : k === i ? 'kini' : ''}><i>{t[0]}</i><small>{k < i ? D[k] : ''}</small></li>)}</ol></div>
    {i < 5 ? <div ref={el} className="a-tanya-alat"><h4>{T[1]}. {T[2]}</h4><div className="a-simpang-alat a-pendek a-tiga-alat" role="group" aria-label={T[1]}>{T[3].map((o, v) => <button type="button" key={o} onClick={() => jawab(v)}><i>{v}</i>{o}</button>)}</div></div> : <Bacaan isi={[['Total skor', `${total} dari 10`, 'petrol'], ['Dalam persen', `${total * 10}%`, 'amber']]} />}
    <p className="a-ket-alat" role="status">{ket ? ket[1] : i === 5 ? 'Pilih sumber yang lain.' : 'Beri skor 0, 1, atau 2.'}</p>{misi && <Misi {...misi} beres={J.every(x => x.length === 5)} onBeres={onBeres} />}</>;
}

// ─── Memeriksa pesan yang diteruskan ───
const PERIKSA = [['Pengirim', 'orang', 'Pesannya "diteruskan berkali-kali". Tidak ada yang tahu siapa penulis pertamanya.'], ['Tanggal', 'kalender', 'Hanya ditulis "mulai besok". Besoknya kapan? Pesan tanpa tanggal bisa berputar bertahun-tahun.'], ['Sumber resmi', 'sekolah', 'Situs dan papan pengumuman sekolah: kantin buka seperti biasa.'], ['Fotonya', 'gambar', 'Dicari dengan pencarian gambar: foto itu diambil saat libur kenaikan kelas tahun lalu.']];
const SIKAP = [['Teruskan ke grup lain', 0, 'Kalau diteruskan, makin banyak yang tertipu. Pesannya sudah terbukti salah.'], ['Diam saja', 0, 'Teman-teman di grup masih percaya. Kamu punya buktinya, bagikan dengan sopan.'], ['Luruskan dengan bukti', 1, '"Teman-teman, kantin tetap buka. Aku sudah cek pengumuman sekolah." Sopan, singkat, dan ada buktinya.']];
export function CekPesan({ misi, onBeres }) {
  const el = useRef(null), [B1, setB1] = useState([]), [ak, setAk] = useState(null), [p, setP] = useState(null), siap = B1.length === 4, ok = p !== null && SIKAP[p][1];
  return <><div className="a-chat-alat"><div><Muka nama="Reza" u={34} /><p><small>Diteruskan berkali-kali</small>PENTING!!! Mulai besok kantin sekolah DITUTUP sebulan karena ada tikus. SEBARKAN sebelum terlambat!!!</p></div>{p !== null && <div className="a-aku" data-ok={ok || undefined}><p>{ok ? 'Teman-teman, kantin tetap buka. Aku sudah cek pengumuman sekolah, dan fotonya ternyata foto lama.' : p === 0 ? 'Diteruskan ke 3 grup' : '…'}</p></div>}</div>
    <div className="a-ciri-alat" role="group" aria-label="Yang diperiksa">{PERIKSA.map(([n, i], k) => <button type="button" key={n} aria-pressed={ak === k} data-w={B1.includes(k) ? 'ya' : ''} onClick={() => { setAk(k); setP(null); if (!B1.includes(k)) setB1(L => [...L, k]); getar(8); Bunyi.letup(); }}><i><Ik n={B1.includes(k) ? 'cek' : i} u={15} /></i>{n}</button>)}</div>
    <p className="a-ket-alat" role="status">{p !== null ? SIKAP[p][2] : ak === null ? 'Jangan sebar dulu. Periksa keempatnya.' : PERIKSA[ak][2]}</p>
    {siap && <div ref={el} className="a-simpang-alat a-pendek a-tiga-alat" role="group" aria-label="Apa yang kamu lakukan?">{SIKAP.map(([n, b], k) => <button type="button" key={n} aria-pressed={p === k} data-nyala={p === k || undefined} onClick={() => { setP(k); if (b) { getar([10, 30, 10]); Bunyi.benar(); } else goyang(el.current); }}>{n}</button>)}</div>}{misi && <Misi {...misi} beres={!!ok} onBeres={onBeres} />}</>;
}

// ─── Lisensi gambar: dijual atau tidak, diubah atau tidak ───
const LIS = [['CC0', 'bebas', 1, 1, 'Bebas dipakai. Menyebut pembuatnya tidak wajib, tetapi tetap baik.'], ['CC BY', 'sebut pembuat', 1, 1, 'Boleh, asal menyebut pembuatnya.'], ['CC BY-SA', 'lisensi sama', 1, 1, 'Boleh, asal menyebut pembuatnya. Kalau diubah, hasilnya dibagikan dengan lisensi yang sama.'], ['CC BY-NC', 'tidak dijual', 0, 1, 'Boleh hanya kalau tidak untuk mencari untung. Sebut pembuatnya.'], ['CC BY-ND', 'tidak diubah', 1, 0, 'Boleh hanya kalau gambarnya dipakai apa adanya. Sebut pembuatnya.'], ['CC BY-NC-SA', 'tidak dijual, sama', 0, 1, 'Boleh kalau tidak dijual. Sebut pembuatnya, dan hasil ubahannya memakai lisensi yang sama.']];
export function PilihLisensi({ misi, onBeres }) {
  const [j, setJ] = useState(0), [u, setU] = useState(0), [k, setK] = useState(null), boleh = L => (!j || L[2]) && (!u || L[3]), n = LIS.filter(boleh).length;
  const alasan = L => (boleh(L) ? L[4] : j && !L[2] ? 'Tidak boleh. NC berarti tidak untuk mencari untung.' : 'Tidak boleh. ND berarti gambarnya tidak boleh diubah, termasuk dipotong.');
  return <><div className="a-atur-alat"><span><b>Karyaku dijual</b><small>{j ? 'Spanduk jualan, kaus' : 'Tugas sekolah, poster lomba'}</small></span><Saklar nyala={j} ubah={v => setJ(+v)} label="Karyaku dijual" /></div><div className="a-atur-alat"><span><b>Gambarnya kuubah</b><small>{u ? 'Dipotong atau diberi tulisan' : 'Dipakai apa adanya'}</small></span><Saklar nyala={u} ubah={v => setU(+v)} label="Gambarnya kuubah" /></div>
    <div className="a-lisensi-alat" role="group" aria-label="Lisensi">{LIS.map((L, i) => <button type="button" key={L[0]} data-w={boleh(L) ? 'ya' : 'tidak'} aria-pressed={k === i} onClick={() => { setK(i); getar(8); Bunyi.tik(); }}><i><Ik n={boleh(L) ? 'cek' : 'tutup'} u={14} /></i><b>{L[0]}</b><small>{L[1]}</small></button>)}</div>
    <p className="a-ket-alat" role="status">{k === null ? 'Tekan satu lisensi untuk membaca syaratnya.' : alasan(LIS[k])}</p>{misi && <Misi {...misi} beres={!!(j && u && k !== null)} onBeres={onBeres} />}<span className="a-hanya-baca">{n} lisensi boleh dipakai</span></>;
}

// ─── Unggahan yang sudah tersebar tidak bisa ditarik ───
export function SebarUnggahan({ misi, onBeres }) {
  const [j, setJ] = useState(0), [hapus, setHapus] = useState(false), n = j ? (3 ** (j + 1) - 3) / 2 : 0, L = [];
  for (let t = 1; t <= j; t++) for (let i = 0; i < 3 ** t; i++) { const a = -Math.PI / 2 + (i + .5) / 3 ** t * 2 * Math.PI; L.push([180 + Math.cos(a) * [0, 38, 68, 96][t] * 1.45, 104 + Math.sin(a) * [0, 38, 66, 90][t], t]); }
  return <><Panggung t={208} label={`${n} salinan tersebar${hapus ? ', unggahan asli sudah dihapus' : ''}`}>
    {L.map(([x, y, t], i) => <circle key={i} cx={x} cy={y} r={[0, 9, 7, 5][t]} fill={['', 'var(--karang)', 'var(--amber)', 'var(--langit)'][t]} style={{ animation: 'a-datang .4s both' }} />)}
    <g style={{ opacity: hapus ? .28 : 1, transition: 'opacity .5s' }}><rect x="158" y="82" width="44" height="44" rx="14" fill="var(--petrol-5)" /><path d="M167 116l9-11 7 8 5-6 7 9z" fill="#fff" /><circle cx="175" cy="95" r="4" fill="#fff" /></g>{hapus && <path d="M162 86L198 122M198 86L162 122" stroke="var(--karang)" strokeWidth="5" strokeLinecap="round" />}
  </Panggung><Bacaan isi={[['Jam ke-', `${j}`], ['Salinan tersebar', `${n}`, 'karang'], ['Unggahan asli', hapus ? 'Dihapus' : 'Ada', 'petrol']]} />
    <div className="a-kendali-alat"><Tmb gaya="utama kecil" disabled={j >= 3 || hapus} onClick={() => { setJ(x => x + 1); getar(10); Bunyi.letup(); }}>Tunggu 1 jam</Tmb><Tmb gaya="lembut kecil" i="hapus" disabled={hapus} onClick={() => { setHapus(true); getar(20); Bunyi.tik(); }}>Hapus</Tmb>{(j > 0 || hapus) && <Tmb gaya="polos kecil" i="ulang" onClick={() => { setJ(0); setHapus(false); getar(6); }}>Ulangi</Tmb>}</div>
    <p className="a-ket-alat" role="status">{hapus ? (n ? `Aslinya hilang, tetapi ${n} salinan masih ada di HP orang lain.` : 'Belum sempat disimpan siapa pun. Kali ini beruntung.') : j ? 'Tiap orang yang melihat menyimpan dan membagikannya ke 3 orang lagi.' : 'Foto baru saja diunggah.'}</p>{misi && <Misi {...misi} beres={hapus && j === 3} onBeres={onBeres} />}</>;
}

// ─── Waktu layar seminggu dan batasnya ───
export const LAYAR = [140, 160, 150, 130, 190, 320, 310]; const H7 = ['S', 'S', 'R', 'K', 'J', 'S', 'M'];
export function WaktuLayar({ misi, onBeres }) {
  const [a, setA] = useState(200), [b, setB] = useState(330), D = LAYAR.map((v, i) => Math.min(v, i < 5 ? a : b)), J = D.reduce((x, y) => x + y, 0), r = J / 7, Z = 150, k = .36;
  return <><Panggung t={184} label={`Rata-rata ${angka(r, 0)} menit per hari`}>
    {LAYAR.map((v, i) => { const x = 30 + i * 44; return <g key={i}><rect x={x} y={Z - v * k} width="28" height={v * k} rx="7" fill="var(--alur)" /><rect x={x} y={Z - D[i] * k} width="28" height={D[i] * k} rx="7" fill={i < 5 ? 'var(--petrol-4)' : 'var(--langit)'} style={{ transition: 'all .25s' }} /><text x={x + 14} y="170" textAnchor="middle" className="a-kecil-alat a-tebal">{H7[i]}</text><text x={x + 14} y={Z - 8} textAnchor="middle" className="a-kecil-alat a-putih">{D[i]}</text></g>; })}
    <path d={`M20 ${Z - r * k}H342`} stroke="var(--karang)" strokeWidth="3" strokeDasharray="7 6" style={{ transition: 'all .25s' }} /><path d={`M20 ${Z - 160 * k}H342`} stroke="var(--amber)" strokeWidth="2" /><text x="344" y="16" textAnchor="end" className="a-kecil-alat">putus-putus: rata-rata, kuning: target</text>
  </Panggung><Geser nama="Batas Senin sampai Jumat" nilai={a} min={90} maks={200} langkah={10} satuan="menit" w="petrol" ubah={setA} /><Geser nama="Batas Sabtu dan Minggu" nilai={b} min={90} maks={330} langkah={10} satuan="menit" w="langit" ubah={setB} />
    <Bacaan isi={[['Seminggu (menit)', angka(J)], ['Rata-rata (menit)', angka(r, 0), 'karang'], ['Target (menit)', '160', 'amber']]} />{misi && <Misi {...misi} beres={r <= 160} onBeres={onBeres} />}</>;
}

// ─── Banyak kombinasi sandi dan lama menebaknya ───
const HURUF = [['Angka', 10, '0 sampai 9'], ['Huruf kecil', 26, 'a sampai z'], ['Huruf dan angka', 62, 'a–z, A–Z, 0–9']], BESAR = [[1e24, 'septiliun'], [1e21, 'sekstiliun'], [1e18, 'kuintiliun'], [1e15, 'kuadriliun'], [1e12, 'triliun'], [1e9, 'miliar'], [1e6, 'juta']];
const tulisBesar = n => { const b = BESAR.find(([k]) => n >= k); return b ? `${angka(n / b[0], n / b[0] < 10 ? 1 : 0)} ${b[1]}` : angka(n); };
export const tulisLama = s => { if (s < 1) return 'kurang dari 1 detik'; for (const [k, n] of [[31536000, 'tahun'], [86400, 'hari'], [3600, 'jam'], [60, 'menit']]) if (s >= k) return `${tulisBesar(s / k >= 100 ? Math.round(s / k) : Math.round(s / k * 10) / 10)} ${n}`; return `${angka(s, 0)} detik`; };
export function KekuatanSandi({ misi, onBeres }) {
  const [h, setH] = useState(0), [p, setP] = useState(4), n = HURUF[h][1] ** p, s = n / 1e9, m = Math.min(1, Math.max(.03, Math.log10(n) / 20)), w = s < 3600 ? 'var(--karang)' : s < 31536000 * 100 ? 'var(--amber)' : 'var(--petrol-4)';
  return <><div className="a-sekat-alat"><Sekat nama="Karakter yang dipakai" isi={HURUF.map(x => x[0])} nilai={h} ubah={i => { setH(i); getar(6); }} /></div><Panggung t={130} label={`${tulisBesar(n)} kombinasi, ditebak dalam ${tulisLama(s)}`}>
    {Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={18 + i * 27.4} y="18" width="22" height="32" rx="7" fill={i < p ? 'var(--petrol-l)' : 'var(--dasar)'} style={{ transition: 'fill .25s' }} />{i < p && <circle cx={29 + i * 27.4} cy="34" r="4.5" fill="var(--petrol-5)" />}</g>)}
    <rect x="18" y="66" width="324" height="14" rx="7" fill="var(--dasar)" /><rect x="18" y="66" width={324 * m} height="14" rx="7" fill={w} style={{ transition: 'all .35s' }} /><text x="18" y="108" className="a-kecil-alat">Paling lama ditebak dalam</text><text x="342" y="110" textAnchor="end" className="a-besar" style={{ fontSize: 17 }}>{tulisLama(s)}</text>
  </Panggung><Geser nama="Panjang sandi" nilai={p} min={2} maks={12} ubah={setP} tulis={x => `${x} karakter`} /><Bacaan isi={[['Pilihan tiap karakter', `${HURUF[h][1]}`, 'petrol'], ['Banyak kombinasi', tulisBesar(n), 'amber']]} />
    <p className="a-ket-alat">Anggap komputer penebaknya mencoba 1 miliar sandi tiap detik.</p>{misi && <Misi {...misi} beres={s > 31536000 * 100} onBeres={onBeres} />}</>;
}

// ─── Kunci kedua: sandi bocor, akun tetap aman ───
export function DuaKunci({ misi, onBeres }) {
  const [s, setS] = useState(true), [d, setD] = useState(false), [o, setO] = useState(false), masuk = s && (!d || o);
  return <><Panggung t={136} label={masuk ? 'Pencuri berhasil masuk' : 'Pencuri tidak bisa masuk'}><rect x="18" y="16" width="324" height="104" rx="26" fill={masuk ? 'var(--karang-l)' : 'var(--petrol-l)'} style={{ transition: 'fill .3s' }} />
    {[[78, s, 'Sandi'], [180, !d || o, d ? 'Kode HP' : 'Tidak ada']].map(([x, b, n]) => <g key={x} transform={`translate(${x} 60)`}><rect x="-17" y="-6" width="34" height="28" rx="8" fill={b ? 'var(--karang)' : 'var(--petrol-5)'} style={{ transition: 'fill .3s' }} /><path d={b ? 'M-10-6V-16a10 10 0 0 1 19-4' : 'M-10-6V-14a10 10 0 0 1 20 0v8'} fill="none" stroke={b ? 'var(--karang)' : 'var(--petrol-5)'} strokeWidth="5" strokeLinecap="round" /><text y="42" textAnchor="middle" className="a-kecil-alat a-tebal">{n}</text></g>)}
    <text x="284" y="62" textAnchor="middle" className="a-besar" style={{ fontSize: 19, fill: masuk ? 'var(--karang-t)' : 'var(--petrol-t)' }}>{masuk ? 'Terbuka' : 'Aman'}</text><text x="284" y="82" textAnchor="middle" className="a-kecil-alat">{masuk ? 'pencuri masuk' : 'pencuri tertahan'}</text>
  </Panggung>{[['Pencuri tahu sandiku', s, setS], ['Dua faktor kunyalakan', d, v => { setD(v); if (!v) setO(false); }], ['Kode OTP kuberikan', o, setO, !d]].map(([n, v, f, mati]) => <div className="a-atur-alat" key={n} style={{ opacity: mati ? .45 : 1 }}><span><b>{n}</b></span><Saklar nyala={v} ubah={f} label={n} disabled={mati} /></div>)}
    <p className="a-ket-alat" role="status">{!s ? 'Sandinya belum bocor, jadi kunci pertama masih menahan.' : !d ? 'Hanya ada satu kunci. Begitu sandinya bocor, akunnya terbuka.' : o ? 'Kode OTP itu kunci kedua. Kalau diberikan, dua-duanya sudah di tangan pencuri.' : 'Sandinya sudah bocor, tetapi kodenya hanya muncul di HP-mu.'}</p>{misi && <Misi {...misi} beres={s && d && !o} onBeres={onBeres} />}</>;
}

// ─── Memberi tanda bahaya pada pesan atau alamat situs. isi = [[nama, pengirim, pesan, [nomor tanda]]] ───
export function TandaBahaya({ tanda, isi, batas = 2, misi, onBeres, buruk = 'Jebakan', baik = 'Aman' }) {
  const el = useRef(null), [i, setI] = useState(0), [P, setP] = useState(isi.map(() => [])), [ok, setOk] = useState([]), [ket, setKet] = useState(null), [, dari, pesan, K] = isi[i], S = P[i], sah = ok.includes(i), n = K.length;
  const tekan = k => { if (sah) return; setP(L => L.map((x, j) => (j !== i ? x : x.includes(k) ? x.filter(y => y !== k) : [...x, k]))); setKet(null); getar(6); Bunyi.tik(); };
  const periksa = () => { const kurang = K.filter(k => !S.includes(k)), lebih = S.filter(k => !K.includes(k)); if (!kurang.length && !lebih.length) { setOk(L => [...L, i]); getar([10, 30, 10]); Bunyi.benar(); setKet(null); } else { goyang(el.current); setKet(lebih.length ? `Ini tidak ada di pesannya: ${tanda[lebih[0]].toLowerCase()}.` : `Masih ada ${kurang.length} tanda yang terlewat.`); } };
  return <><div className="a-sekat-alat"><Sekat nama="Yang diperiksa" isi={isi.map(x => x[0])} nilai={i} ubah={k => { setI(k); setKet(null); getar(6); }} /></div><div className="a-chat-alat" ref={el}><div><Muka nama={dari} u={34} /><p><small>{dari}</small>{pesan}</p></div></div>
    <div className="a-ciri-alat" role="group" aria-label="Tanda bahaya">{tanda.map((t, k) => <button type="button" key={t} aria-pressed={S.includes(k)} data-w={S.includes(k) ? 'ya' : ''} onClick={() => tekan(k)}><i>{S.includes(k) && <Ik n="seru" u={14} />}</i>{t}</button>)}</div>
    {sah ? <Bacaan isi={[['Skor bahaya', `${n} tanda`, n >= batas ? 'karang' : 'petrol'], ['Kesimpulan', n >= batas ? buruk : baik, n >= batas ? 'karang' : 'petrol']]} /> : <div className="a-kendali-alat"><Tmb gaya="utama kecil" onClick={periksa}>{S.length ? 'Periksa' : 'Tidak ada tanda bahaya'}</Tmb></div>}
    <p className="a-ket-alat" role="status">{ket || (sah ? `${ok.length} dari ${isi.length} sudah diperiksa.` : 'Tekan semua tanda yang kamu temukan.')}</p>{misi && <Misi {...misi} beres={ok.length === isi.length} onBeres={onBeres} />}</>;
}
