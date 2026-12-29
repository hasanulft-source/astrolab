// Alat interaktif pengolahan data: mencari alamat sel, lembar kerja mini, urutkan dan saring, memilih grafik, dan membersihkan data.
import { useRef, useState } from 'react';
import { B, Bunyi, getar } from '../pegas';
import { Sekat } from '../dasar';
import { Ik } from '../ikon';
import { KerjakanTabel, LembarTabel } from '../soal/tabel';
import { parseAddr, colName } from '../../utils/rumus';
import { Bacaan, Misi, Panggung, angka } from './dasar-alat';

const goyang = e => { getar(26); Bunyi.salah(); if (e) B(e).set({ x: 10 }).ke({ x: 0 }, 'riang'); };

// ─── Menemukan sel dari alamatnya. tugas: [[perintah, alamat]] ───
export function CariSel({ misi, onBeres, tabel, tugas }) {
  const el = useRef(null), [n, setN] = useState(0), [ket, setKet] = useState(''), [baik, setBaik] = useState([]), habis = n >= tugas.length;
  const tekan = a => { if (habis) return; const p = parseAddr(a); if (a === tugas[n][1]) { setBaik(L => [...L, a]); setN(n + 1); setKet(`Betul. ${a} ada di kolom ${colName(p.c)}, baris ${p.r + 1}.`); getar([8, 20, 8]); Bunyi.letup(); } else { setKet(`Itu ${a}: kolom ${colName(p.c)}, baris ${p.r + 1}. Coba lagi.`); goyang(el.current); } };
  return <><p className="a-perintah-alat" role="status">{habis ? 'Semua ketemu!' : <><b>{n + 1} dari {tugas.length}</b> {tugas[n][0]}</>}</p><div ref={el} className="a-tekan-sel"><LembarTabel soal={{ tabel, ketat: true }} sorot={new Set(baik)} onPilih={tekan} /></div><p className="a-ket-alat" role="status">{ket || 'Kolom ditandai huruf, baris ditandai angka.'}</p>{misi && <Misi {...misi} beres={habis} onBeres={onBeres} />}</>;
}

// ─── Lembar kerja sungguhan yang kecil ───
export function LembarMini({ misi, onBeres, tabel, jawaban, tugas }) {
  const [j, setJ] = useState(undefined);
  return <><KerjakanTabel mini q={{ tabel, jawaban, tugas, ketat: true }} j={j} ubah={setJ} />{misi && <Misi {...misi} beres={j?.status === 'terverifikasi'} onBeres={onBeres} />}</>;
}

// ─── Urutkan dan saring ───
const LOMBA = [['Aulia', 'VII-1', 72], ['Fahri', 'VII-2', 58], ['Haikal', 'VII-1', 91], ['Ilham', 'VII-2', 84], ['Nisa', 'VII-1', 65], ['Rizki', 'VII-2', 76], ['Zahra', 'VII-1', 88]];
export function UrutSaring({ misi, onBeres }) {
  const [u, setU] = useState(0), [s, setS] = useState(0), L = LOMBA.filter(b => (s === 1 ? b[1] === 'VII-1' : s === 2 ? b[2] >= 70 : true)); if (u) L.sort((a, b) => (u === 1 ? b[2] - a[2] : a[2] - b[2]));
  return <><div className="a-sekat-alat"><small>Urutkan</small><Sekat nama="Urutkan" isi={['Nama', 'Tertinggi', 'Terendah']} nilai={u} ubah={i => { setU(i); getar(6); Bunyi.tik(); }} /></div><div className="a-sekat-alat"><small>Saring</small><Sekat nama="Saring" isi={['Semua', 'VII-1', 'Nilai ≥ 70']} nilai={s} ubah={i => { setS(i); getar(6); Bunyi.tik(); }} /></div>
    <LembarTabel soal={{ tabel: [['Nama', 'Kelas', 'Nilai'], ...L], ketat: true }} /><Bacaan isi={[['Terlihat', `${L.length} baris`, 'petrol'], ['Tersembunyi', `${LOMBA.length - L.length} baris`, 'karang']]} /><p className="a-ket-alat" role="status">{s ? 'Baris yang tersembunyi tidak terhapus. Pilih Semua untuk melihatnya lagi.' : 'Mengurutkan memindahkan seluruh baris, bukan hanya satu kolom.'}</p>{misi && <Misi {...misi} beres={u === 1 && s === 2} onBeres={onBeres} />}</>;
}

// ─── Memilih grafik sesuai tujuannya ───
const JENIS = ['Kolom', 'Batang', 'Lingkaran', 'Garis'], WARNA = ['var(--petrol-4)', 'var(--amber)', 'var(--langit)', 'var(--karang)', 'var(--petrol-3)'];
const DATA = [
  { n: 'Ekskul', t: 'Membandingkan banyak anggota tiap ekskul', d: [['Voli', 24], ['Tari', 18], ['Silat', 30], ['Musik', 12]], ya: 0, k: 'Tinggi kolomnya mudah dibandingkan, dan namanya pendek.', s: ['', 'Bisa, tetapi nama yang pendek lebih enak dibaca dengan kolom.', 'Selisih 18 dan 24 sulit dilihat dari irisan.', 'Garis menghubungkan ekskul seolah-olah berurutan waktu.'] },
  { n: 'Uang saku', t: 'Melihat bagian tiap keperluan dari seluruh uang saku', d: [['Jajan', 50], ['Tabung', 30], ['Ongkos', 20]], ya: 2, k: 'Irisannya langsung menunjukkan bagian dari keseluruhan.', s: ['Kolom membandingkan, tetapi tidak menunjukkan keseluruhannya.', 'Batang membandingkan, tetapi tidak menunjukkan keseluruhannya.', '', 'Tidak ada urutan waktu di data ini.'] },
  { n: 'Tinggi cabai', t: 'Melihat perubahan tinggi tanaman tiap minggu', d: [['Mg 1', 4], ['Mg 2', 9], ['Mg 3', 15], ['Mg 4', 17], ['Mg 5', 18]], ya: 3, k: 'Garisnya menunjukkan kapan tumbuh cepat dan kapan melambat.', s: ['Bisa dibaca, tetapi naik turunnya lebih jelas dengan garis.', 'Waktu biasanya berjalan ke kanan, bukan ke bawah.', 'Tinggi tiap minggu bukan bagian dari satu keseluruhan.', ''] },
  { n: 'Judul buku', t: 'Membandingkan peminjaman buku yang judulnya panjang', d: [['Hikayat Putroe Neng', 14], ['Ensiklopedia Laut', 22], ['Cerita Rakyat Gayo', 9]], ya: 1, k: 'Judul yang panjang muat di samping batangnya.', s: ['Judulnya bertabrakan di bawah kolom.', '', 'Irisannya tidak cukup untuk judul panjang.', 'Judul buku tidak berurutan waktu.'] }
];
function Gambar({ d, j }) {
  const M = Math.max(...d.map(x => x[1])), J = d.reduce((a, x) => a + x[1], 0), n = d.length; if (j === 2) { let a = -Math.PI / 2; return <g>{d.map(([t, v], i) => { const b = a + v / J * 2 * Math.PI, p = r => (q => `${(112 + r * Math.cos(q)).toFixed(1)} ${(82 + r * Math.sin(q)).toFixed(1)}`), g = <path key={t} d={`M112 82L${p(66)(a)}A66 66 0 ${b - a > Math.PI ? 1 : 0} 1 ${p(66)(b)}z`} fill={WARNA[i]} stroke="var(--naik)" strokeWidth="3" />; a = b; return g; })}{d.map(([t, v], i) => <g key={t}><rect x="200" y={36 + i * 26} width="14" height="14" rx="4" fill={WARNA[i]} /><text x="221" y={48 + i * 26} className="a-kecil-alat">{t.length > 14 ? t.slice(0, 13) + '…' : t} {angka(v / J * 100, 0)}%</text></g>)}</g>; }
  if (j === 1) return <g>{d.map(([t, v], i) => { const y = 14 + i * (142 / n), h = 142 / n - 12; return <g key={t}><text x="126" y={y + h / 2 + 4} textAnchor="end" className="a-kecil-alat">{t}</text><rect x="134" y={y} width={v / M * 176} height={h} rx="6" fill="var(--petrol-4)" /><text x={140 + v / M * 176} y={y + h / 2 + 4} className="a-kecil-alat a-tebal">{v}</text></g>; })}</g>;
  const X = i => 48 + (i + .5) * 288 / n, Y = v => 138 - v / M * 108; return <g><path d="M36 138H342" stroke="var(--alur)" strokeWidth="3" strokeLinecap="round" />{j === 3 && <polyline points={d.map((x, i) => `${X(i)},${Y(x[1])}`).join(' ')} fill="none" stroke="var(--petrol-4)" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />}{d.map(([t, v], i) => <g key={t}>{j === 3 ? <circle cx={X(i)} cy={Y(v)} r="6" fill="var(--amber)" /> : <rect x={X(i) - 19} y={Y(v)} width="38" height={138 - Y(v)} rx="7" fill="var(--petrol-4)" />}<text x={X(i)} y={Y(v) - 10} textAnchor="middle" className="a-kecil-alat a-tebal">{v}</text><text x={X(i)} y="156" textAnchor="middle" className="a-kecil-alat">{t}</text></g>)}</g>;
}
export function PilihGrafik({ misi, onBeres }) {
  const [k, setK] = useState(0), [P, setP] = useState({}), [ok, setOk] = useState([]), D = DATA[k], j = P[k], benar = j === D.ya;
  const pilih = i => { setP(x => ({ ...x, [k]: i })); if (i === D.ya) { getar([8, 24, 8]); Bunyi.benar(); setOk(L => (L.includes(k) ? L : [...L, k])); } else { getar(14); Bunyi.tik(); } };
  return <><div className="a-sekat-alat"><Sekat nama="Data" isi={DATA.map(x => x.n)} nilai={k} ubah={i => { setK(i); getar(6); }} /></div><p className="a-perintah-alat"><b>Tujuannya</b> {D.t}</p><Panggung t={168} label={j === undefined ? 'Belum ada grafik' : `Grafik ${JENIS[j].toLowerCase()} ${D.n}`}>{j === undefined ? <text x="180" y="88" textAnchor="middle" className="a-kecil-alat">Pilih jenis grafiknya</text> : <Gambar d={D.d} j={j} />}</Panggung>
    <div className="a-ciri-alat" role="group" aria-label="Jenis grafik">{JENIS.map((n, i) => <button type="button" key={n} aria-pressed={j === i} data-w={j === i ? 'ya' : ''} onClick={() => pilih(i)}><i>{j === i && <Ik n={benar ? 'cek' : 'seru'} u={15} />}</i>{n}</button>)}</div><p className="a-ket-alat" role="status">{j === undefined ? 'Data yang sama bisa digambar empat cara, tetapi hanya satu yang paling pas.' : benar ? D.k : D.s[j]}</p>{misi && <Misi {...misi} beres={ok.length === DATA.length} onBeres={onBeres} />}</>;
}

// ─── Data survei yang berantakan ───
const KOTOR = [['Nama', 'JK', 'Jam', 'Nilai'], ['Aulia', 'P', 2, 78], ['Fahri', 'Lk', 1, 64], ['Haikal', 'L', 'dua', 81], ['Nisa', 'P', 3, 90], ['Nisa', 'P', 3, 90], ['Rizki', 'L', 1, 700], ['Zahra', 'P', '', 73]];
const RUSAK = { B3: ['L', 'Penulisan jenis kelamin harus sama semua: L atau P.'], C4: [2, 'Angka yang ditulis dengan huruf tidak ikut dihitung.'], A6: ['×', 'Baris 6 kembar dengan baris 5, jadi dihapus.'], D7: [70, 'Nilai paling tinggi 100. Sesudah dicek di kertas, seharusnya 70.'], C8: [2, 'Selnya kosong. Zahra ditanya lagi, jawabannya 2 jam.'] };
export function BersihkanData({ misi, onBeres }) {
  const el = useRef(null), [B1, setB1] = useState([]), [ket, setKet] = useState(''), T = KOTOR.map(b => [...b]); B1.forEach(a => { const p = parseAddr(a); T[p.r][p.c] = RUSAK[a][0]; }); if (B1.includes('A6')) T[5] = ['', '', '', '']; const N = T.slice(1).map(b => b[2]).filter(x => typeof x === 'number'), V = T.slice(1).map(b => b[3]).filter(x => typeof x === 'number');
  const tekan = a => { let k = a; if (/^[A-D][56]$/.test(a) && !B1.includes('A6')) k = 'A6'; if (B1.includes(k)) return; if (RUSAK[k]) { setB1(L => [...L, k]); setKet(RUSAK[k][1]); getar([8, 24, 8]); Bunyi.letup(); } else { setKet(parseAddr(a).r ? `Isi ${a} tidak bermasalah.` : 'Itu judul kolom.'); goyang(el.current); } };
  return <><div ref={el} className="a-tekan-sel"><LembarTabel soal={{ tabel: T, ketat: true }} sorot={new Set(B1)} onPilih={tekan} /></div><Bacaan isi={[['Jam terbaca', `${N.length} angka`, 'petrol'], ['Rata-rata nilai', angka(V.reduce((a, b) => a + b, 0) / V.length, 1), B1.length === 5 ? 'petrol' : 'karang']]} /><p className="a-ket-alat" role="status">{ket || 'Tekan sel yang isinya bermasalah.'}</p>{misi && <Misi {...misi} beres={B1.length === 5} onBeres={onBeres} />}</>;
}
