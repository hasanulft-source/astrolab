// Alat interaktif tentang getaran, gelombang, dan bunyi: bandul, dua jenis gelombang, tali yang digetarkan, dan sonar kapal.
import { useEffect, useRef, useState } from 'react';
import { Bunyi, Detak, getar, tenang } from '../pegas';
import { Sekat, Tmb } from '../dasar';
import { Bacaan, Geser, Misi, Panah, Panggung, angka, sat, useJalan } from './dasar-alat';

// Waktu yang berjalan terus, 30 kali tiap sekon. Kalau gerak dimatikan, diam di satu gambar yang jelas.
export const useWaktu = (diam = 1) => { const [t, setT] = useState(diam); useEffect(() => { if (tenang()) return; let hidup = true, a = 0, T = 0; Detak.tambah(dt => { if (!hidup) return false; T += dt; if (T - a > .032) { a = T; setT(T); } return true; }); return () => { hidup = false; }; }, []); return t; };

// ─── Bandul: periode dari panjang tali ───
const TALI = [25, 36, 49, 64, 81, 100];
export function Bandul({ misi, onBeres }) {
  const [i, setI] = useState(1), [f, setF] = useState('siap'), [t, setT] = useState(0), jalan = useJalan(), L = TALI[i], T = 2 * Math.sqrt(L / 100), a = (f === 'siap' ? 12 : 12 * Math.cos(2 * Math.PI * t / T)) * Math.PI / 180, l = 34 + L * 1.12, x = 128 + l * Math.sin(a), y = 20 + l * Math.cos(a), n = Math.min(5, Math.floor(t / T + 1e-6));
  const mulai = () => { getar(12); Bunyi.letup(); if (tenang()) { setT(5 * T); setF('usai'); return; } setF('jalan'); setT(0); let k = 0; jalan.mulai((dt, w) => { if (w >= 5 * T) { setT(5 * T); setF('usai'); getar([10, 30, 10]); Bunyi.benar(); return false; } setT(w); if (Math.floor(w / T) > k) { k = Math.floor(w / T); Bunyi.tik(); getar(5); } return true; }); };
  return <><Panggung t={196} label={`Bandul dengan tali ${L} sentimeter${f === 'usai' ? `, 5 ayunan dalam ${angka(5 * T, 1)} sekon` : ''}`}><path d="M66 14H190" stroke="#7d9199" strokeWidth="8" strokeLinecap="round" /><path d={`M128 20V${32 + l}`} stroke="var(--garis)" strokeWidth="2" strokeDasharray="4 5" /><path d={`M128 20L${x} ${y}`} stroke="var(--tinta-2)" strokeWidth="2.6" /><circle cx="128" cy="20" r="4" fill="var(--tinta)" /><circle cx={x} cy={y} r="14" fill="#e0912a" stroke="#8a5410" strokeWidth="2.4" />
    <text x="222" y="40" className="a-kecil-alat">stopwatch</text><text x="222" y="68" className="a-besar">{sat(t, 's', 1)}</text><text x="222" y="104" className="a-kecil-alat">banyak ayunan</text><text x="222" y="132" className="a-besar">{f === 'siap' ? 0 : n}</text></Panggung>
    <Geser nama="Panjang tali" nilai={i} min={0} maks={5} w="petrol" tulis={k => sat(TALI[k], 'cm')} mati={f === 'jalan'} ubah={k => { setI(k); setF('siap'); setT(0); }} /><div className="a-kendali-alat"><Tmb gaya="utama kecil" i={f === 'usai' ? 'ulang' : 'main'} disabled={f === 'jalan'} onClick={mulai}>{f === 'usai' ? 'Hitung lagi' : 'Hitung 5 ayunan'}</Tmb></div>
    <Bacaan isi={[['Waktu 5 ayunan', f === 'usai' ? sat(5 * T, 's', 1) : '…', 'petrol'], ['Periode', f === 'usai' ? sat(T, 's', 1) : '…', 'amber'], ['Frekuensi', f === 'usai' ? sat(1 / T, 'Hz', 2) : '…', 'karang']]} />{misi && <Misi {...misi} beres={f === 'usai' && L === misi.L} onBeres={onBeres} />}</>;
}

// ─── Transversal dan longitudinal ───
export function DuaGelombang({ misi, onBeres }) {
  const t = useWaktu(.6), [k, setK] = useState(0), [L, setL] = useState([0]), w = 2 * Math.PI / 108, o = 2 * Math.PI * .55, n = 37, s = 9, pilih = i => { setK(i); setL(A => (A.includes(i) ? A : [...A, i])); getar(6); };
  const P = Array.from({ length: n }, (_, i) => { const x0 = 18 + i * s, f = w * x0 - o * t; return k ? [x0 + 13 * Math.sin(f), 92] : [x0, 92 - 34 * Math.sin(f)]; }), m = 12, [mx, my] = P[m];
  // Letak puncak atau pusat rapatan yang paling kiri, untuk menandai satu panjang gelombang
  const awal = k ? Math.PI : Math.PI / 2, p0 = (((awal + o * t) / w - 40) % 108 + 108) % 108 + 40;
  return <><div className="a-sekat-alat"><Sekat nama="Jenis gelombang" isi={['Transversal', 'Longitudinal']} nilai={k} ubah={pilih} /></div><Panggung t={190} label={k ? 'Gelombang longitudinal, titik bergerak maju mundur searah gelombang' : 'Gelombang transversal, titik bergerak naik turun'}>
    {k ? P.map(([x], i) => <path key={i} d={`M${x} 62V122`} stroke={i === m ? 'var(--karang)' : 'var(--petrol-4)'} strokeWidth={i === m ? 5 : 3} strokeLinecap="round" />) : <><path d={'M' + P.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')} fill="none" stroke="var(--petrol-4)" strokeWidth="3" />{P.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.6" fill="var(--petrol-4)" />)}</>}
    <circle cx={mx} cy={my} r="8" fill="var(--karang)" />{k ? <><Panah x1={126} y1={142} x2={104} y2={142} w="var(--karang)" t={4} /><Panah x1={126} y1={142} x2={148} y2={142} w="var(--karang)" t={4} /></> : <><Panah x1={150} y1={92} x2={150} y2={62} w="var(--karang)" t={4} /><Panah x1={150} y1={92} x2={150} y2={122} w="var(--karang)" t={4} /></>}
    <path d={`M${p0} 40v-8h108v8`} fill="none" stroke="var(--amber)" strokeWidth="3" strokeLinejoin="round" /><text x={p0 + 54} y="24" textAnchor="middle" className="a-tebal">λ</text><Panah x1={248} y1={166} x2={332} y2={166} w="var(--tinta-2)" t={4} /><text x="240" y="170" textAnchor="end">arah rambat</text></Panggung>
    <p className="a-ket-alat" role="status">{k ? 'Titik merah bergerak maju mundur, searah dengan gelombangnya. Yang berjalan rapatan dan renggangannya.' : 'Titik merah hanya naik turun. Yang berjalan ke kanan bentuk gelombangnya.'}</p>{misi && <Misi {...misi} beres={L.length === 2} onBeres={onBeres} />}</>;
}

// ─── Tali yang digetarkan: v tetap, f naik, panjang gelombang turun ───
export function TaliGetar({ misi, onBeres }) {
  const t = useWaktu(.4), [f, setF] = useState(1), v = 6, l = v / f, px = 54, d = Array.from({ length: 109 }, (_, i) => `${(18 + i * 3).toFixed(0)} ${(78 - 30 * Math.sin(2 * Math.PI * (i * 3 / px / l - f * t * .28))).toFixed(1)}`).join('L');
  return <><Panggung t={176} label={`Frekuensi ${f} hertz, panjang gelombang ${angka(l, 2)} meter`}><path d={'M' + d} fill="none" stroke="var(--petrol-4)" strokeWidth="4.5" strokeLinejoin="round" /><circle cx="18" cy={78 - 30 * Math.sin(-2 * Math.PI * f * t * .28)} r="8" fill="var(--karang)" />
    <path d="M18 134H342" stroke="var(--tinta-2)" strokeWidth="2" />{[0, 1, 2, 3, 4, 5, 6].map(m => <g key={m}><path d={`M${18 + m * px} 134v8`} stroke="var(--tinta-2)" strokeWidth="2" /><text x={18 + m * px} y="158" textAnchor="middle">{m}</text></g>)}<text x="342" y="172" textAnchor="end" className="a-kecil-alat">meter</text><path d={`M18 126v-7h${l * px}v7`} fill="none" stroke="var(--amber)" strokeWidth="3.4" strokeLinejoin="round" style={{ transition: 'all .3s' }} /><text x="342" y="20" textAnchor="end" className="a-kecil-alat">gerak diperlambat</text></Panggung>
    <Geser nama="Frekuensi" nilai={f} min={1} maks={6} satuan="Hz" w="karang" ubah={setF} /><Bacaan isi={[['Cepat rambat', sat(v, 'm/s')], ['Frekuensi', sat(f, 'Hz'), 'karang'], ['λ', sat(l, 'm', 2), 'amber']]} />{misi && <Misi {...misi} beres={f === misi.f} onBeres={onBeres} />}</>;
}

// ─── Sonar kapal ───
const PANTUL = [.6, 1, 1.4, 2, 1.8, .8];
export function SonarKapal({ misi, onBeres }) {
  const [p, setP] = useState(0), [K, setK] = useState({}), [g, setG] = useState(null), jalan = useJalan(), sibuk = useRef(false), X = i => 40 + i * 56, Y = i => 50 + PANTUL[i] * 64, d = i => PANTUL[i] * 750;
  const ping = () => { if (sibuk.current) return; getar(12); Bunyi.letup(); const usai = () => { sibuk.current = false; setG(null); setK(A => ({ ...A, [p]: 1 })); getar([10, 30, 10]); }; if (tenang()) return usai(); sibuk.current = true; const T = PANTUL[p] * 1.1, h = Y(p) - 56; jalan.mulai((dt, t) => { if (t >= T) { usai(); return false; } const u = t / T; setG({ y: 56 + h * (u < .5 ? u * 2 : 2 - u * 2), n: u < .5 }); return true; }); };
  useEffect(() => { sibuk.current = false; }, []);
  const ada = Object.keys(K).map(Number).sort((a, b) => a - b), dalam = ada.length && ada.reduce((a, b) => (d(b) > d(a) ? b : a));
  return <><Panggung t={204} label={K[p] ? `Pantulan kembali ${angka(PANTUL[p], 1)} sekon, kedalaman ${angka(d(p))} meter` : 'Kapal siap mengirim bunyi'}><defs><linearGradient id="a-laut" x2="0" y2="1"><stop stopColor="#7cc4d8" /><stop offset="1" stopColor="#124a63" /></linearGradient></defs><rect y="46" width="360" height="158" fill="url(#a-laut)" />
    {ada.map(i => <path key={i} d={`M${X(i) - 28} 204V${Y(i) + 5}Q${X(i)} ${Y(i) - 5} ${X(i) + 28} ${Y(i) + 5}V204z`} fill="#c9a46a" stroke="#8c6b38" strokeWidth="1.6" />)}
    <g style={{ transform: `translateX(${X(p)}px)`, transition: 'transform .35s' }}><path d="M-26 34H26L17 50H-17z" fill="#d2452d" /><path d="M-12 34V22H8V34zM-2 22V10" fill="#fff" stroke="#22333b" strokeWidth="2" /></g>{g && [0, 7].map(k => <path key={k} d={g.n ? `M${X(p) - 14 + k} ${g.y - k}q${14 - k} 9 ${28 - 2 * k} 0` : `M${X(p) - 14 + k} ${g.y + k}q${14 - k}-9 ${28 - 2 * k} 0`} fill="none" stroke="#ffd34d" strokeWidth="3.6" strokeLinecap="round" />)}
    {ada.map(i => <text key={i} x={X(i)} y={Y(i) + 22 > 198 ? 198 : Y(i) + 22} textAnchor="middle" className="a-tebal" fill="#3b2a0c">{angka(d(i))}</text>)}<text x={p > 2 ? 12 : 348} y="20" textAnchor={p > 2 ? 'start' : 'end'} className="a-kecil-alat">kedalaman dalam meter</text></Panggung>
    <Geser nama="Posisi kapal" nilai={p} min={0} maks={5} w="petrol" tulis={x => 'titik ' + (x + 1)} mati={!!g} ubah={setP} /><div className="a-kendali-alat"><Tmb gaya="utama kecil" i="suara" disabled={!!g} onClick={ping}>Kirim bunyi</Tmb></div><Bacaan isi={[['Waktu pantul', K[p] ? sat(PANTUL[p], 's', 1) : '…', 'petrol'], ['Kedalaman', K[p] ? sat(d(p), 'm') : '…', 'amber']]} />{misi && <Misi {...misi} beres={dalam === 3 && ada.length >= 4} onBeres={onBeres} />}</>;
}
