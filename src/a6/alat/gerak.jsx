// Alat interaktif tentang gerak: jarak, kelajuan, satuan, dan grafiknya. Dipakai materi lewat nama di isi BAB.
import { useEffect, useRef, useState } from 'react';
import { Bunyi, Nilai, getar, jepit, lempar, seret, tenang } from '../pegas';
import { MaskotSvg, Tmb } from '../dasar';
import { Bacaan, Geser, Misi, Panah, Panggung, angka, sat, useJalan } from './dasar-alat';

const lebar = el => el.getBoundingClientRect().width / 360 || 1;
const Roda = ({ x, y, r = 8 }) => <g transform={`translate(${x} ${y})`}><g className="a-roda-alat"><circle r={r} fill="var(--tinta)" /><circle r={r * .42} fill="var(--alur)" /><path d={`M0 ${-r + 1.5}V${r - 1.5}M${-r + 1.5} 0H${r - 1.5}`} stroke="var(--alur)" strokeWidth="1.6" /></g></g>;
const putarRoda = (el, x, r = 8) => el?.querySelectorAll('.a-roda-alat').forEach(k => k.setAttribute('transform', `rotate(${(x / r * 57.3 % 360).toFixed(1)})`));
// Labi-labi dari samping, 90 x 50 satuan, roda menyentuh y = 50
export const LabiLabi = ({ w = 'var(--langit)' }) => <g><path d="M3 41V15q0-9 9-9h47q7 0 11 6l8 13 6 3q5 2 5 7v6z" fill={w} /><path d="M10 11h13v13H10zM27 11h13v13H27zM44 11h13v13H44zM61 11h1q4 0 6 4l5 9H61z" fill="#dff1fb" strokeLinejoin="round" stroke="#dff1fb" strokeWidth="2" /><path d="M3 31h84" stroke="#fff" strokeOpacity=".5" strokeWidth="3" /><path d="M86 33v5" stroke="#ffd98a" strokeWidth="4" strokeLinecap="round" /><Roda x={21} y={42} /><Roda x={68} y={42} /></g>;

// ─── Jarak dan perpindahan: Box digeser sepanjang jalan ───
export function PetaJarak({ misi, onBeres }) {
  const M = 13, X0 = 180, BATAS = 12, svg = useRef(null), tk = useRef(null), n = useRef(null), S = useRef({ x: 0, jarak: 0, ruas: [] }), [v, setV] = useState(S.current), X = m => X0 + m * M;
  const ke = m => { const s = S.current, d = Math.sign(m - s.x); if (!d) return; const R = [...s.ruas], z = R[R.length - 1]; if (z?.d === d) R[R.length - 1] = { ...z, b: m }; else R.push({ a: s.x, b: m, d }); S.current = { x: m, jarak: s.jarak + Math.abs(m - s.x), ruas: R }; setV(S.current); getar(5); Bunyi.tik(); };
  useEffect(() => {
    const x = n.current = new Nilai(0, (a, l) => tk.current?.setAttribute('transform', `translate(${X(a).toFixed(1)} 104) rotate(${jepit(l * .5, -9, 9).toFixed(1)})`)); x.ambang = .01; x.set(0); let m0 = 0;
    return seret(svg.current, { sumbu: 'x', akar: svg.current, ambang: 3, mulai: () => { m0 = x.x; }, gerak: g => { const m = jepit(m0 + g.dx / lebar(svg.current) / M, -BATAS, BATAS); x.x = m; x.tiap(m, g.vx / lebar(svg.current) / M); ke(Math.round(m)); }, lepas: () => { x.ke(S.current.x, 'lenting'); } });
  }, []);
  const langkah = d => { const m = jepit(S.current.x + d, -BATAS, BATAS); ke(m); n.current.ke(m, 'lenting'); }, ulang = () => { S.current = { x: 0, jarak: 0, ruas: [] }; setV(S.current); n.current.ke(0, 'lembut'); getar(10); };
  const R = v.ruas.slice(-4), arah = v.x > 0 ? ' ke timur' : v.x < 0 ? ' ke barat' : '';
  return <><Panggung t={212} svg={svg} label={`Box di jalan lurus. Jarak ${v.jarak} meter, perpindahan ${Math.abs(v.x)} meter${arah}`} data-tahan="" tabIndex={0} className="a-panggung-alat a-bisa-geser" onKeyDown={e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); langkah(d); } }}>
    <rect x="0" y="104" width="360" height="5" fill="var(--alur)" />{Array.from({ length: 25 }, (_, i) => i - 12).map(m => <path key={m} d={`M${X(m)} 109v${m % 5 ? 3 : 7}`} stroke="var(--tinta-3)" strokeWidth="1.6" />)}
    {[-10, -5, 0, 5, 10].map(m => <text key={m} x={X(m)} y="130" textAnchor="middle">{Math.abs(m)}</text>)}<text x="6" y="130" className="a-tebal">Barat</text><text x="354" y="130" textAnchor="end" className="a-tebal">Timur</text>
    <path d={`M${X0} 104V24`} stroke="var(--petrol-4)" strokeWidth="2" strokeDasharray="3 5" />{v.x !== 0 && <><path d={`M${X(v.x)} 44V24`} stroke="var(--amber)" strokeWidth="2" strokeDasharray="3 5" /><Panah x1={X0} y1={24} x2={X(v.x)} y2={24} t={6} /></>}
    {R.map((r, i) => { const y = 148 + i * 17; return <g key={i} stroke="var(--petrol-4)" fill="none" strokeWidth="6" strokeLinecap="round"><path d={`M${X(r.a)} ${y}H${X(r.b)}${i < R.length - 1 ? `q${r.d * 9} 8.5 0 17` : ''}`} /><text x={X(r.d > 0 ? Math.min(r.a, r.b) : Math.max(r.a, r.b)) - r.d * 9} y={y + 4.5} textAnchor={r.d > 0 ? 'end' : 'start'} stroke="none">{Math.abs(r.b - r.a)} m</text></g>; })}
    {!v.jarak && <text x="180" y="164" textAnchor="middle">Jejaknya muncul di sini</text>}
    <g ref={tk}><MaskotSvg jenis="box_o" raut={v.jarak && !v.x ? 'sedih' : 'biasa'} x={-26} y={-59} l={52} /></g>
  </Panggung><Bacaan isi={[['Jarak', sat(v.jarak, 'm'), 'petrol'], ['Perpindahan', sat(Math.abs(v.x), 'm') + arah, 'amber']]} /><div className="a-kendali-alat"><Tmb gaya="lembut kecil" i="kembali" onClick={() => langkah(-1)}>1 m</Tmb><Tmb gaya="polos kecil" i="ulang" disabled={!v.jarak} onClick={ulang}>Ulangi</Tmb><Tmb gaya="lembut kecil" onClick={() => langkah(1)}>1 m<PanahKanan /></Tmb></div>
    {misi && <Misi teks={misi.teks} hasil={misi.hasil} beres={v.jarak === misi.jarak && Math.abs(v.x) === misi.pindah} onBeres={onBeres} />}</>;
}
const PanahKanan = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>;

// ─── Balapan ke kantin: Box memutar lewat lapangan dan sempat berhenti, Bot lurus ───
const BOX = t => (t <= 35 ? 2 * t : t <= 55 ? 70 : Math.min(120, 70 + 2 * (t - 55))), BOT = t => Math.min(80, 2 * t);
export function Lomba({ onBeres }) {
  const el = useRef(null), jalan = useJalan(), [f, setF] = useState('siap');
  const lukis = t => { const s = el.current; if (!s) return; [['box', BOX(t), 120, 80], ['bot', BOT(t), 80, 40]].forEach(([k, d, D, T]) => { const p = s.querySelector(`[data-j=${k}]`), z = p.getPointAtLength(p.getTotalLength() * d / D), lompat = d > 0 && d < D && !(k === 'box' && t > 35 && t < 55) ? Math.abs(Math.sin(t * 1.9)) * 4 : 0; s.querySelector(`[data-o=${k}]`).setAttribute('transform', `translate(${z.x.toFixed(1)} ${(z.y - lompat).toFixed(1)})`); s.querySelector(`[data-t=${k}]`).textContent = `${Math.round(d)} m, ${Math.round(Math.min(t, T))} s`; }); s.querySelector('[data-uang]').setAttribute('opacity', t > 35 && t < 55 ? 1 : 0); };
  useEffect(() => lukis(0), []);
  const mulai = () => { if (tenang()) { lukis(80); setF('usai'); onBeres?.(); return; } setF('lari'); getar(12); Bunyi.letup(); let dua = false; jalan.mulai((_, t) => { const w = t * 10; lukis(w); if (w >= 40 && !dua) { dua = true; getar(14); Bunyi.petik(523); } if (w >= 80) { lukis(80); setF('usai'); Bunyi.benar(); onBeres?.(); return false; } }); };
  return <><Panggung t={206} svg={el} label="Peta sekolah. Box memutar lewat lapangan sejauh 120 meter, Bot lewat koridor sejauh 80 meter">
    <rect x="50" y="12" width="262" height="132" rx="26" fill="var(--petrol-l)" /><text x="66" y="34" className="a-tebal">Lapangan</text><rect x="14" y="160" width="332" height="30" rx="15" fill="var(--alur)" />
    <path data-j="box" d="M34 176C30 96 70 60 112 66S158 128 200 122 246 44 284 62 326 128 326 176" fill="none" stroke="var(--amber)" strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" /><path data-j="bot" d="M34 176H326" fill="none" stroke="var(--petrol-4)" strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
    <text x="10" y="204">Kelas</text><text x="350" y="204" textAnchor="end">Kantin</text><g className="a-angka-lari"><text data-t="box" x="300" y="36" textAnchor="end" fill="var(--amber-t)" /><text data-t="bot" x="180" y="204" textAnchor="middle" fill="var(--petrol-t)" /></g>
    <g data-o="bot"><MaskotSvg jenis="bot" x={-17} y={-33} l={34} /></g><g data-o="box"><MaskotSvg jenis="box_o" raut={f === 'usai' ? 'senang' : 'biasa'} x={-17} y={-35} l={34} /></g>
    <g data-uang="" opacity="0"><rect x="112" y="76" width="112" height="28" rx="14" fill="var(--naik)" stroke="var(--garis)" /><text x="168" y="95" textAnchor="middle" className="a-tebal">Uangku jatuh!</text></g>
  </Panggung><div className="a-kendali-alat"><Tmb gaya={f === 'usai' ? 'lembut kecil' : 'utama kecil'} i={f === 'usai' ? 'ulang' : 'main'} disabled={f === 'lari'} onClick={mulai}>{f === 'usai' ? 'Lihat lagi' : f === 'lari' ? 'Sedang berlari' : 'Mulai'}</Tmb></div></>;
}

// ─── Waktu berhenti ikut dihitung ───
export function HentiHitung({ misi, onBeres }) {
  const [x, setX] = useState(12), el = useRef(null), n = useRef(null), P = 328 / 60, total = 24 + x, v = 12 / (total / 60);
  useEffect(() => { n.current = new Nilai(12, a => { const s = el.current; if (!s) return; const a1 = 16 + 14 * P, b = a1 + Math.max(0, a) * P; s.querySelector('[data-h]').setAttribute('width', Math.max(0, a * P)); s.querySelector('[data-g]').setAttribute('transform', `translate(${b.toFixed(1)} 0)`); s.querySelector('[data-v]').setAttribute('width', (12 / ((24 + a) / 60) / 30 * 328).toFixed(1)); }); n.current.ambang = .02; n.current.set(12); }, []);
  useEffect(() => { n.current.ke(x, 'lenting'); }, [x]);
  return <><Panggung t={190} svg={el} label={`Labi-labi menempuh 12 kilometer, berhenti ${x} menit, kelajuan rata-rata ${angka(v, 1)} kilometer per jam`}>
    <path d="M16 72H344" stroke="var(--alur)" strokeWidth="7" strokeLinecap="round" /><g transform="translate(16 20)"><LabiLabi /></g><g transform="translate(150 24)"><MaskotSvg jenis="box_o" raut={x > 23 ? 'sedih' : 'biasa'} l={38} /></g><text x="344" y="58" textAnchor="end">12 km sampai pasar</text>
    <text x="16" y="96">Waktu seluruh perjalanan</text><rect x="16" y="104" width={14 * P} height="30" rx="8" fill="var(--petrol-4)" /><text x={16 + 7 * P} y="124" textAnchor="middle" className="a-putih">14 menit</text><rect data-h="" x={16 + 14 * P} y="104" height="30" fill="var(--karang)" />{x > 11 && <text x={16 + (14 + x / 2) * P} y="124" textAnchor="middle" className="a-putih">henti {x}</text>}<g data-g=""><rect x="0" y="104" width={10 * P} height="30" rx="8" fill="var(--petrol-4)" /><text x={5 * P} y="124" textAnchor="middle" className="a-putih">10 mnt</text></g>
    <text x="16" y="156">Kelajuan rata-rata</text><rect x="16" y="164" width="328" height="14" rx="7" fill="var(--alur)" /><rect data-v="" x="16" y="164" height="14" rx="7" fill="var(--amber)" />
  </Panggung><Geser nama="Lama berhenti" nilai={x} min={0} maks={36} langkah={6} satuan="menit" ubah={setX} w="karang" /><Bacaan isi={[['Jarak total', sat(12, 'km')], ['Waktu total', sat(total / 60, 'jam', 1), 'karang'], ['Rata-rata', sat(v, 'km/jam', 1), 'amber']]} />
    {misi && <Misi {...misi} beres={x === misi.x} onBeres={onBeres} />}</>;
}

// ─── Dua skala untuk kelajuan yang sama ───
const TANDA = [[1.5, 'Jalan kaki', 0], [5.5, 'Bersepeda', 0], [10, 'Lari cepat', 0], [17.5, 'Motor', 1], [19, 'Kuda pacu', 0], [27.5, 'Mobil di tol', 0]];
export function DuaSkala({ misi, onBeres }) {
  const PX = 17, MAKS = 40, el = useRef(null), pita = useRef(null), n = useRef(null), [v, setV] = useState(1.5), [diam, setDiam] = useState(true), K = useRef(1.5);
  useEffect(() => {
    const x = n.current = new Nilai(1.5, a => { pita.current?.setAttribute('transform', `translate(${(180 - a * PX).toFixed(2)} 0)`); const b = Math.round(jepit(a, 0, MAKS) * 2) / 2; if (b !== K.current) { K.current = b; setV(b); getar(4); Bunyi.tik(); } }); x.ambang = .002; x.set(1.5); let v0 = 0;
    return seret(el.current, { sumbu: 'x', akar: el.current, ambang: 3, mulai: () => { v0 = x.x; setDiam(false); }, gerak: g => { const r = lebar(el.current); x.x = x.ke_ = jepit(v0 - g.dx / r / PX, -.6, MAKS + .6); x.tiap(x.x, 0); }, lepas: g => { const r = lebar(el.current); x.ke(jepit(Math.round((x.x - lempar(g.vx) * .6 / r / PX) * 2) / 2, 0, MAKS), 'lembut', -g.vx / r / PX).then(() => setDiam(true)); } });
  }, []);
  const geser = d => { setDiam(false); n.current.ke(jepit(Math.round((n.current.ke_ + d) * 2) / 2, 0, MAKS), 'cepat').then(() => setDiam(true)); };
  return <><Panggung t={196} svg={el} label={`${angka(v * 3.6, 1)} kilometer per jam sama dengan ${angka(v, 1)} meter per sekon`} data-tahan="" tabIndex={0} className="a-panggung-alat a-bisa-geser" onKeyDown={e => { const d = { ArrowRight: .5, ArrowLeft: -.5 }[e.key]; if (d) { e.preventDefault(); geser(d); } }}>
    <text x="180" y="30" textAnchor="middle" className="a-besar" fill="var(--langit-t)">{sat(v * 3.6, 'km/jam', 1)}</text>
    <g ref={pita}><rect x="-10" y="46" width={MAKS * PX + 20} height="34" rx="10" fill="var(--langit-l)" />{Array.from({ length: MAKS * 3.6 / 5 + 1 }, (_, i) => i * 5).map(k => <g key={k}><path d={`M${k / 3.6 * PX} 80v${k % 10 ? -8 : -13}`} stroke="var(--langit-t)" strokeWidth="2" />{k % 10 === 0 && <text x={k / 3.6 * PX} y="62" textAnchor="middle">{k}</text>}</g>)}
      <rect x="-10" y="114" width={MAKS * PX + 20} height="34" rx="10" fill="var(--petrol-l)" />{Array.from({ length: MAKS + 1 }, (_, i) => i).map(k => <g key={k}><path d={`M${k * PX} 114v${k % 5 ? 8 : 13}`} stroke="var(--petrol-t)" strokeWidth="2" />{k % 5 === 0 && <text x={k * PX} y="142" textAnchor="middle">{k}</text>}</g>)}
      {TANDA.map(([x, t, b]) => <g key={t}><circle cx={x * PX} cy="97" r="3.5" fill="var(--tinta-3)" /><text x={x * PX + (b ? -7 : 7)} y="101" textAnchor={b ? 'end' : 'start'} className="a-kecil-alat">{t}</text></g>)}</g>
    <path d="M180 40V154" stroke="var(--amber)" strokeWidth="4" strokeLinecap="round" /><circle cx="180" cy="97" r="6" fill="var(--amber)" stroke="var(--dasar)" strokeWidth="3" />
    <text x="180" y="182" textAnchor="middle" className="a-besar" fill="var(--petrol-t)">{sat(v, 'm/s', 1)}</text>
  </Panggung><div className="a-kendali-alat"><Tmb gaya="lembut kecil" i="kembali" onClick={() => geser(-.5)}>Kurangi</Tmb><Tmb gaya="lembut kecil" onClick={() => geser(.5)}>Tambah<PanahKanan /></Tmb></div>
    {misi && <Misi {...misi} beres={diam && v === misi.v} onBeres={onBeres} />}</>;
}

// ─── Kertas grafik kecil, dipakai beberapa alat ───
export function Kisi({ L, R, T, Z, xMaks, yMaks, xTiap, yTiap, x, y, tanpaX }) {
  const X = a => L + a / xMaks * (R - L), Y = b => Z - b / yMaks * (Z - T), G = (m, t) => Array.from({ length: Math.round(m / t) + 1 }, (_, i) => i * t);
  return <g>{G(yMaks, yTiap).map(b => <g key={'y' + b}><path d={`M${L} ${Y(b)}H${R}`} stroke="var(--garis)" strokeWidth={b ? 1 : 2} />{(b > 0 || tanpaX) && <text x={L - 6} y={Y(b) + 4} textAnchor="end" className="a-kecil-alat">{b}</text>}</g>)}{G(xMaks, xTiap).map(a => <g key={'x' + a}><path d={`M${X(a)} ${T}V${Z}`} stroke="var(--garis)" strokeWidth={a ? 1 : 2} />{!tanpaX && <text x={a ? X(a) : L - 6} y={Z + (a ? 14 : 13)} textAnchor={a ? 'middle' : 'end'} className="a-kecil-alat">{a}</text>}</g>)}<text x={L + 4} y={T - 6} className="a-kecil-alat a-tebal">{y}</text>{!tanpaX && <text x={R} y={Z + 28} textAnchor="end" className="a-kecil-alat a-tebal">{x}</text>}</g>;
}

// ─── Berjalan sambil menggambar grafik jarak dan waktu ───
const CARA = [[0, 'Diam'], [1, 'Pelan'], [2, 'Cepat']];
export function JalanGrafik({ misi, target, onBeres }) {
  const L = 34, R = 350, T = 104, Z = 244, X = t => L + t / 10 * (R - L), Y = s => Z - s / 20 * (Z - T), el = useRef(null), jalan = useJalan(), V = useRef(1), [v, setV] = useState(1), [f, setF] = useState('siap'), [lalu, setLalu] = useState(''), [jadi, setJadi] = useState(false), [selisih, setSelisih] = useState(null);
  const pilih = x => { V.current = x; setV(x); getar(7); Bunyi.tik(); }, taruh = s => el.current?.querySelector('[data-o]').setAttribute('transform', `translate(${(34 + s / 20 * 300).toFixed(1)} 62)`), garis = () => el.current.querySelector('[data-g]');
  const tuju = t => { let a = target[0], z = target[0]; for (const p of target) { z = p; if (p[0] >= t) break; a = p; } return z[0] === a[0] ? z[1] : a[1] + (z[1] - a[1]) * (t - a[0]) / (z[0] - a[0]); };
  const mulai = () => {
    const P = [[0, 0]]; let w = 0, s = 0, F = [], beda = 0, kali = 0; setLalu(f === 'usai' ? garis().getAttribute('points') || '' : ''); setF('jalan'); getar(12); Bunyi.letup(); taruh(0);
    jalan.mulai(dt => {
      const h = Math.min(dt * 1.25, 10 - w), k = V.current; w += h; s = Math.min(20, s + k * h); if (F.at(-1)?.v === k) F.at(-1).t += h; else F.push({ v: k, t: h }); P.push([w, s]); taruh(s); if (target) { beda += Math.abs(s - tuju(w)); kali++; }
      const g = garis(); if (!g) return false; g.setAttribute('points', P.map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(' ')); const o = el.current.querySelector('[data-k]'); o.setAttribute('cx', X(w)); o.setAttribute('cy', Y(s));
      if (w >= 9.999) { setF('usai'); Bunyi.petik(392); F = F.filter(x => x.t >= .8); if (target) { const m = beda / kali; setSelisih(m); if (m <= 1.1) setJadi(true); } else { const i = F.findIndex((x, i) => x.v === 0 && i > 0 && F[i - 1].v > 0 && F[i + 1]?.v > 0); if (i > 0) setJadi(true); } return false; }
    });
  };
  return <><Panggung t={276} svg={el} label="Box berjalan di koridor sepanjang 20 meter, grafik jarak terhadap waktunya digambar sambil jalan">
    <rect x="0" y="62" width="360" height="6" rx="3" fill="var(--alur)" />{[0, 5, 10, 15, 20].map(m => <text key={m} x={34 + m * 15} y="84" textAnchor="middle" className="a-kecil-alat">{m} m</text>)}<g data-o="" transform="translate(34 62)"><MaskotSvg jenis="box_o" raut={v === 2 ? 'senang' : 'biasa'} x={-22} y={-50} l={44} /></g>
    <Kisi {...{ L, R, T, Z }} xMaks={10} yMaks={20} xTiap={2} yTiap={5} x="waktu (s)" y="jarak (m)" />{target && <polyline points={target.map(([a, b]) => `${X(a)},${Y(b)}`).join(' ')} fill="none" stroke="var(--amber)" strokeWidth="9" strokeOpacity=".38" strokeLinecap="round" strokeLinejoin="round" />}
    {lalu && <polyline points={lalu} fill="none" stroke="var(--tinta-3)" strokeWidth="2.5" strokeDasharray="3 6" strokeLinecap="round" />}<polyline data-g="" fill="none" stroke="var(--petrol-4)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /><circle data-k="" cx={X(0)} cy={Y(0)} r="6.5" fill="var(--petrol-4)" stroke="var(--dasar)" strokeWidth="3" />
  </Panggung><div className="a-pilih-alat" role="group" aria-label="Cara berjalan">{CARA.map(([x, l]) => <button type="button" key={x} aria-pressed={v === x} onPointerDown={() => pilih(x)} onClick={e => { if (!e.detail) pilih(x); }}><b>{l}</b><small>{sat(x, 'm/s')}</small></button>)}</div>
    <div className="a-kendali-alat"><Tmb gaya={f === 'usai' && jadi ? 'lembut kecil' : 'utama kecil'} i={f === 'usai' ? 'ulang' : 'main'} disabled={f === 'jalan'} onClick={mulai}>{f === 'jalan' ? 'Ganti caranya sambil jalan' : f === 'usai' ? 'Coba lagi' : 'Mulai jalan'}</Tmb></div>
    {misi && <Misi teks={f === 'usai' && !jadi ? (selisih === null ? misi.gagal : `Meleset rata-rata ${angka(selisih, 1)} m. ${misi.gagal}`) : misi.teks} hasil={misi.hasil} beres={jadi} onBeres={onBeres} />}</>;
}

// ─── Gas dan rem, grafik kecepatan digambar sambil jalan ───
const FASE = { naik: ['var(--petrol-4)', 'Garis naik. Kecepatannya bertambah: dipercepat.', 2], datar: ['var(--amber)', 'Garis mendatar. Kecepatannya tetap, labi-labinya tetap bergerak.', 0], turun: ['var(--karang)', 'Garis turun. Kecepatannya berkurang: diperlambat.', -4], diam: ['var(--tinta-3)', 'Belum bergerak. Tahan gasnya.', 0] };
export function GasRem({ misi, onBeres }) {
  const L = 34, R = 350, T = 142, Z = 240, LAMA = 14, X = t => L + t / LAMA * (R - L), Y = v => Z - v / 20 * (Z - T), el = useRef(null), jalan = useJalan(), P = useRef(null), [f, setF] = useState('siap'), [fase, setFase] = useState('diam'), [v, setV] = useState(0), [jadi, setJadi] = useState(false);
  const jarum = x => el.current?.querySelector('[data-n]').setAttribute('transform', `rotate(${(-120 + x / 20 * 240).toFixed(1)} 62 66)`); useEffect(() => { jarum(0); const l = () => { P.current = null; }; window.addEventListener('pointerup', l); window.addEventListener('pointercancel', l); return () => { window.removeEventListener('pointerup', l); window.removeEventListener('pointercancel', l); }; }, []);
  const mulai = () => {
    const g = el.current.querySelector('[data-g]'); g.innerHTML = ''; let w = 0, k = 0, s = 0, kini = '', garis = null, U = [], pV = -1; setF('jalan'); setJadi(false);
    jalan.mulai(dt => {
      const h = Math.min(dt * 1.4, LAMA - w), p = P.current, a = p === 'gas' && k < 20 ? 2 : p === 'rem' && k > 0 ? -4 : 0; w += h; k = jepit(k + a * h, 0, 20); s += k * h; const b = a > 0 ? 'naik' : a < 0 ? 'turun' : k > 0 ? 'datar' : 'diam';
      if (b !== kini) { kini = b; setFase(b); U.push({ b, t: 0 }); garis = document.createElementNS('http://www.w3.org/2000/svg', 'polyline'); for (const [n, x] of [['fill', 'none'], ['stroke', FASE[b][0]], ['stroke-width', 5], ['stroke-linecap', 'round'], ['stroke-linejoin', 'round'], ['points', `${X(w - h).toFixed(1)},${Y(k - a * h).toFixed(1)}`]]) garis.setAttribute(n, x); g.append(garis); }
      U.at(-1).t += h; garis.setAttribute('points', garis.getAttribute('points') + ` ${X(w).toFixed(1)},${Y(k).toFixed(1)}`); jarum(k); const e = el.current; if (!e) return false; putarRoda(e, s * 9); e.querySelector('[data-j]').setAttribute('stroke-dashoffset', (s * 9).toFixed(1)); if (Math.round(k * 2) !== pV) { pV = Math.round(k * 2); setV(pV / 2); }
      const J = U.filter(x => x.t >= .7 || x.b === 'turun').map(x => x.b), habis = w >= LAMA - 1e-6; if (k === 0 && b === 'diam' && J.join('>').includes('naik>datar>turun')) { setJadi(true); setF('usai'); return false; } if (habis) { setF('usai'); return false; }
    });
  };
  const tekan = p => e => { e.preventDefault(); if (f !== 'jalan' && p === 'gas') mulai(); if (f === 'jalan' || p === 'gas') { P.current = p; getar(9); Bunyi.ketuk(); } }, kunci = p => ({ onKeyDown: e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) tekan(p)(e); }, onKeyUp: () => { P.current = null; }, onContextMenu: e => e.preventDefault() });
  return <><Panggung t={272} svg={el} label={`Speedometer ${angka(v, 1)} meter per sekon dan grafik kecepatan terhadap waktu`}>
    <circle cx="62" cy="66" r="52" fill="var(--naik)" stroke="var(--alur)" strokeWidth="6" />{Array.from({ length: 5 }, (_, i) => { const a = (-210 + i * 60) / 57.3; return <g key={i}><path d={`M${62 + 44 * Math.cos(a)} ${66 + 44 * Math.sin(a)}L${62 + 37 * Math.cos(a)} ${66 + 37 * Math.sin(a)}`} stroke="var(--tinta-3)" strokeWidth="2.5" /><text x={62 + 28 * Math.cos(a)} y={70 + 28 * Math.sin(a)} textAnchor="middle" className="a-kecil-alat">{i * 5}</text></g>; })}<path data-n="" d="M62 74V28" stroke="var(--karang)" strokeWidth="4" strokeLinecap="round" /><circle cx="62" cy="66" r="5" fill="var(--tinta)" /><text x="62" y="102" textAnchor="middle" className="a-kecil-alat">m/s</text>
    <g transform="translate(196 38)"><LabiLabi /></g><path d="M136 94H350" stroke="var(--alur)" strokeWidth="12" strokeLinecap="round" /><path data-j="" d="M136 94H350" stroke="var(--dasar)" strokeWidth="2.5" strokeDasharray="14 12" />
    <Kisi {...{ L, R, T, Z }} xMaks={LAMA} yMaks={20} xTiap={2} yTiap={5} x="waktu (s)" y="kecepatan (m/s)" /><g data-g="" />
  </Panggung><div className="a-pedal"><button type="button" data-p="rem" disabled={f !== 'jalan'} onPointerDown={tekan('rem')} {...kunci('rem')}><b>Rem</b><small>tahan</small></button><button type="button" data-p="gas" onPointerDown={tekan('gas')} {...kunci('gas')}><b>{f === 'siap' ? 'Gas' : f === 'usai' ? 'Gas, mulai lagi' : 'Gas'}</b><small>tahan</small></button></div>
    <Bacaan isi={[['Kecepatan', sat(v, 'm/s', 1), 'petrol'], ['Percepatan', sat(f === 'jalan' ? FASE[fase][2] : 0, 'm/s²').replace('-', '−'), fase === 'turun' ? 'karang' : 'amber']]} /><p className="a-ket-alat" aria-live="polite">{f === 'usai' ? (jadi ? 'Tahan gas lagi kalau mau mencoba bentuk garis yang lain.' : 'Waktunya habis. Tahan gas lagi untuk mengulang.') : FASE[f === 'jalan' ? fase : 'diam'][1]}{f === 'jalan' && fase === 'datar' ? ' Di sini, kecepatannya dijaga tetap kalau kedua pedal dilepas.' : ''}</p>
    {misi && <Misi {...misi} beres={jadi} onBeres={onBeres} />}</>;
}

// ─── Gerak yang sama di dua grafik ───
const G2 = { v: t => (t <= 4 ? 2 * t : t <= 8 ? 8 : 8 - 4 * (t - 8)), s: t => (t <= 4 ? t * t : t <= 8 ? 16 + 8 * (t - 4) : 48 + 8 * (t - 8) - 2 * (t - 8) ** 2) }, KATA2 = [['Dipercepat', 'Garis kecepatan naik. Garis jarak makin curam.'], ['Kecepatan tetap', 'Garis kecepatan mendatar. Garis jarak lurus miring, jadi labi-labinya tetap maju.'], ['Diperlambat', 'Garis kecepatan turun. Garis jarak makin landai.']];
export function DuaGrafik({ onBeres }) {
  const L = 34, R = 350, el = useRef(null), jalan = useJalan(), [t, setT] = useState(0), [main, setMain] = useState(false), sudah = useRef(false), A = { T: 78, Z: 164 }, Q = { T: 192, Z: 268 }, X = a => L + a / 10 * (R - L), Ys = b => A.Z - b / 60 * (A.Z - A.T), Yv = b => Q.Z - b / 10 * (Q.Z - Q.T);
  const jalur = (f, Y, a, z) => { const P = []; for (let i = a; i <= z + 1e-9; i += .25) P.push(`${X(i).toFixed(1)} ${Y(f(i)).toFixed(1)}`); return 'M' + P.join('L'); }, i = t < 4 ? 0 : t < 8 ? 1 : 2, tuntas = x => { if (x >= 9.9 && !sudah.current) { sudah.current = true; onBeres?.(); } };
  const putar = () => { if (main) { jalan.henti(); setMain(false); return; } setMain(true); getar(9); let k = t >= 9.95 ? 0 : t; jalan.mulai(dt => { k = Math.min(10, k + dt * 1.2); setT(k); tuntas(k); if (k >= 10) { setMain(false); return false; } }); };
  useEffect(() => { putarRoda(el.current, G2.s(t) * 5); }, [t]); const bagian = [[0, 4], [4, 8], [8, 10]], W = ['var(--petrol-4)', 'var(--amber)', 'var(--karang)'];
  return <><Panggung t={302} svg={el} label={`Sekon ke ${angka(t, 1)}. ${KATA2[i][0]}`}>
    <path d="M0 58H360" stroke="var(--alur)" strokeWidth="6" /><g transform={`translate(${(4 + G2.s(t) / 56 * 262).toFixed(1)} 8)`}><LabiLabi /></g>
    <Kisi L={L} R={R} T={A.T} Z={A.Z} xMaks={10} yMaks={60} xTiap={2} yTiap={20} x="" y="jarak (m)" tanpaX /><Kisi L={L} R={R} T={Q.T} Z={Q.Z} xMaks={10} yMaks={10} xTiap={2} yTiap={5} x="waktu (s)" y="kecepatan (m/s)" />
    {bagian.map(([a, z], k) => <g key={k} fill="none" stroke={W[k]} strokeWidth="4.5" strokeLinecap="round" opacity={k === i ? 1 : .32}><path d={jalur(G2.s, Ys, a, z)} /><path d={jalur(G2.v, Yv, a, z)} /></g>)}
    <path d={`M${X(t)} ${A.T}V${Q.Z}`} stroke="var(--tinta-3)" strokeWidth="1.6" strokeDasharray="3 5" /><circle cx={X(t)} cy={Ys(G2.s(t))} r="7" fill={W[i]} stroke="var(--dasar)" strokeWidth="3" /><circle cx={X(t)} cy={Yv(G2.v(t))} r="7" fill={W[i]} stroke="var(--dasar)" strokeWidth="3" />
  </Panggung><Geser nama="Waktu" nilai={Math.round(t * 2) / 2} min={0} maks={10} langkah={.5} satuan="s" ubah={x => { jalan.henti(); setMain(false); setT(x); tuntas(x); }} /><div className="a-kendali-alat"><Tmb gaya="lembut kecil" i={main ? 'jeda' : 'main'} onClick={putar}>{main ? 'Jeda' : t >= 9.95 ? 'Ulangi' : 'Jalankan'}</Tmb></div>
    <p className="a-ket-alat" aria-live="polite"><b style={{ color: W[i] }}>{KATA2[i][0]}.</b> {KATA2[i][1]}</p></>;
}
