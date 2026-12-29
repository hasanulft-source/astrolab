// Alat interaktif tentang tekanan: pasir, bata, menyelam, botol bocor, bentuk wadah, dongkrak, selang, neraca pegas di air,
// telur dan garam, perahu plastisin, keripik di gunung, sedotan, dan suntikan tertutup.
import { useState } from 'react';
import { Bunyi, getar } from '../pegas';
import { MaskotSvg, Sekat, Tmb } from '../dasar';
import { Bacaan, Geser, Misi, Panah, Panggung, angka, sat } from './dasar-alat';

const acak = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); }; // tetap sama tiap digambar
const jepit = (x, a, b) => Math.max(a, Math.min(b, x)), HALUS = 'all .45s cubic-bezier(.3,1.1,.5,1)', AIR = '#a9dbef', AIRG = '#5fb2d3';
const Pilihan = ({ nama, isi, nilai, ubah }) => <div className="a-sekat-alat"><Sekat nama={nama} isi={isi} nilai={nilai} ubah={i => { ubah(i); getar(6); }} /></div>;

// ─── Berdiri di pasir ───
const SIKAP = [['Berjinjit', .002], ['Dua kaki', .02], ['Rebahan', .1]];
export function PasirTekan({ misi, onBeres }) {
  const [k, setK] = useState(0), [F, setF] = useState(60), A = SIKAP[k][1], P = F / A, d = jepit(4 + 15 * Math.log10(P / 200), 2, 42), L = [34, 62, 112][k], y = 118 + d;
  return <><Pilihan nama="Cara berdiri" isi={SIKAP.map(x => x[0])} nilai={k} ubah={setK} /><Panggung t={196} label={`${SIKAP[k][0]}, tekanan ${angka(P)} pascal`}>
    <circle cx="316" cy="36" r="17" fill="#f7c948" /><path d="M0 98Q60 90 120 98T240 98T360 98V122H0z" fill="#8fd0e6" /><rect y="116" width="360" height="80" fill="#e6c88f" />
    <g style={{ transform: `translate(180px,${y}px) rotate(${k === 2 ? 90 : k ? 0 : 9}deg)`, transition: HALUS }}><g transform={k === 2 ? 'translate(-26 0)' : ''}><MaskotSvg jenis="box_o" raut={P > 9000 ? 'sedih' : 'senang'} x={-37} y={k === 2 ? -40 : -76} l={74} /></g></g>
    <path d={`M0 118H${180 - L}Q${180 - L * .8} ${118 + d * .2} ${180 - L * .72} ${118 + d * .72}Q${180 - L * .6} ${122 + d} 180 ${122 + d}T${180 + L * .72} ${118 + d * .72}Q${180 + L * .8} ${118 + d * .2} ${180 + L} 118H360V196H0z`} fill="#dcb878" style={{ transition: HALUS }} />{[[24, 150], [70, 176], [118, 184], [250, 182], [300, 158], [338, 180], [206, 186], [40, 186]].map(([a, b]) => <circle key={a} cx={a} cy={b} r="2" fill="#b98f4c" />)}
    <text x="14" y="28" className="a-kecil-alat">tekanan pada pasir</text><text x="14" y="58" className="a-besar">{sat(P, 'Pa')}</text></Panggung>
    <Geser nama="Berat" nilai={F} min={20} maks={120} langkah={20} satuan="N" w="karang" ubah={setF} /><Bacaan isi={[['Luas yang menekan', sat(A, 'm²'), 'petrol'], ['Tekanan', sat(P, 'Pa'), 'karang']]} />{misi && <Misi {...misi} beres={Math.abs(P - misi.P) < .5} onBeres={onBeres} />}</>;
}

// ─── Satu bata, tiga posisi ───
const POSISI = [['Tidur', 24, 12, 6], ['Miring', 24, 6, 12], ['Berdiri', 12, 6, 24]];
export function BataTiga({ misi, onBeres }) {
  const [k, setK] = useState(0), [, p, l, t] = POSISI[k], A = p * l, P = 36 / (A / 10000), s = 5, W = p * s, H = t * s, D = l * s * .5, x = 116 - W / 2, y = 168;
  return <><Pilihan nama="Posisi bata" isi={POSISI.map(q => q[0])} nilai={k} ubah={setK} /><Panggung t={198} label={`Bata ${POSISI[k][0]}, luas alas ${A} sentimeter persegi, tekanan ${angka(P)} pascal`}>
    <path d={`M0 ${y - 34}H360V198H0z`} fill="var(--alur)" /><path d={`M${x - 5} ${y + 5}H${x + W + 3}L${x + W + D + 9} ${y - D - 3}H${x + D}z`} fill="var(--amber)" style={{ transition: HALUS }} />
    <g strokeLinejoin="round" stroke="#8a3f26" strokeWidth="2"><path d={`M${x} ${y}V${y - H}H${x + W}V${y}z`} fill="#cf6a45" style={{ transition: HALUS }} /><path d={`M${x} ${y - H}L${x + D} ${y - H - D}H${x + W + D}L${x + W} ${y - H}z`} fill="#e38a65" style={{ transition: HALUS }} /><path d={`M${x + W} ${y - H}L${x + W + D} ${y - H - D}V${y - D}L${x + W} ${y}z`} fill="#ad5334" style={{ transition: HALUS }} /></g>
    <text x="236" y="40" className="a-kecil-alat">luas alas</text><text x="236" y="62" className="a-tebal" style={{ fontSize: 15 }}>{A} cm²</text><text x="236" y="92" className="a-kecil-alat">tekanan</text><text x="236" y="120" className="a-besar">{sat(P, 'Pa')}</text></Panggung>
    <Bacaan isi={[['Berat bata', sat(36, 'N')], ['Luas alas', sat(A / 10000, 'm²'), 'amber'], ['Tekanan', sat(P, 'Pa'), 'karang']]} />{misi && <Misi {...misi} beres={k === misi.k} onBeres={onBeres} />}</>;
}

// ─── Menyelam ───
const CAIR = [['Air tawar', 1000, '#8fd0ea', '#1d5f86'], ['Air laut', 1025, '#7cc4d8', '#124a63'], ['Minyak', 800, '#f3d67a', '#a87516']];
export function SelamDalam({ misi, onBeres }) {
  const [z, setZ] = useState(0), [h, setH] = useState(2), [n, ro, a, b] = CAIR[z], P = ro * 10 * h, y = 40 + h * 8.4, r = 6 + P / 205000 * 34;
  return <><Pilihan nama="Zat cair" isi={CAIR.map(x => x[0])} nilai={z} ubah={setZ} /><Panggung t={246} label={`${n}, kedalaman ${h} meter, tekanan ${angka(P)} pascal`}><defs><linearGradient id="a-cair" x2="0" y2="1"><stop stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
    <rect y="40" width="360" height="206" fill="url(#a-cair)" /><path d="M0 40q15-7 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="3" />
    <path d={`M52 40V${y}`} stroke="#fff" strokeWidth="4" strokeLinecap="round" style={{ transition: 'all .2s' }} />{[0, 5, 10, 15, 20].map(m => <g key={m}><path d={`M44 ${40 + m * 8.4}h16`} stroke="#fff" strokeWidth="2" /><text x="38" y={44 + m * 8.4} textAnchor="end" fill={m ? '#fff' : 'var(--tinta)'} className="a-tebal">{m}</text></g>)}<text x="14" y="20" className="a-kecil-alat">kedalaman (m)</text>
    <g style={{ transform: `translateY(${y}px)`, transition: 'transform .2s' }}><MaskotSvg jenis="box_o" raut={h > 9 ? 'sedih' : 'senang'} x={168} y={-26} l={52} />{h > 0 && [[0, -1], [-1, 0], [1, 0], [0, 1]].map(([i, j]) => <Panah key={i + ',' + j} x1={194 + i * (38 + r)} y1={j * (34 + r)} x2={194 + i * 36} y2={j * 32} w="#ffd34d" t={5} />)}</g></Panggung>
    <Geser nama="Kedalaman" nilai={h} min={0} maks={20} satuan="m" w="petrol" ubah={setH} /><Bacaan isi={[['Massa jenis', sat(ro, 'kg/m³'), 'petrol'], ['Tekanan hidrostatik', sat(P, 'Pa'), 'karang']]} />{misi && <Misi {...misi} beres={P === misi.P} onBeres={onBeres} />}</>;
}

// ─── Botol berlubang tiga, berdiri di atas bangku setinggi 20 cm ───
export function BotolBocor({ misi, onBeres }) {
  const [t, setT] = useState(20), s = 3.8, meja = 186, dasar = meja - 20 * s, L = [15, 10, 5].map(y => ({ y, h: Math.max(0, t - y) })), W = ['#e0912a', '#0f7c8b', '#d2452d'];
  return <><Panggung t={204} label={L.map(l => `lubang kedalaman ${l.h} sentimeter`).join(', ')}><rect y={meja} width="360" height="18" fill="var(--alur)" /><path d={`M22 ${dasar}H104V${dasar + 9}H22zM30 ${dasar + 9}h10V${meja}H30zM86 ${dasar + 9}h10V${meja}H86z`} fill="#a5713f" />
    <rect x="34" y={dasar - t * s} width="56" height={t * s} fill={AIR} style={{ transition: 'all .25s' }} /><path d={`M32 ${dasar - 96}V${dasar - 5}q0 5 5 5H87q5 0 5-5V${dasar - 96}`} fill="none" stroke="#7d9199" strokeWidth="4" strokeLinecap="round" />
    {L.map(({ y, h }, i) => { const J = Array.from({ length: 21 }, (_, q) => { const X = 2 * Math.sqrt(h * (y + 20)) * q / 20; return `${(92 + X * s).toFixed(1)} ${(dasar - y * s + (h ? X * X / (4 * h) : 0) * s).toFixed(1)}`; }); return <g key={y}><circle cx="92" cy={dasar - y * s} r="3.4" fill={W[i]} />{h > 0 && <><path d={'M' + J.join('L')} fill="none" stroke={W[i]} strokeOpacity=".9" strokeWidth={2 + h * .16} strokeLinecap="round" /><ellipse cx={J[20].split(' ')[0]} cy={meja} rx="11" ry="3" fill={W[i]} opacity=".5" /></>}</g>; })}
    <text x="118" y="22" className="a-tebal" fill="var(--amber-t)">atas</text><text x="190" y="22" className="a-tebal" fill="var(--petrol-t)">tengah</text><text x="278" y="22" className="a-tebal" fill="var(--karang-t)">bawah</text>{L.map((l, i) => <text key={i} x={[118, 190, 278][i]} y="40">{l.h} cm</text>)}</Panggung>
    <Geser nama="Tinggi air" nilai={t} min={0} maks={20} satuan="cm" w="petrol" ubah={setT} /><Bacaan isi={L.map((l, i) => [['Atas', 'Tengah', 'Bawah'][i], sat(l.h * 100, 'Pa'), ['amber', 'petrol', 'karang'][i]])} />{misi && <Misi {...misi} beres={t <= 10 && t > 5} onBeres={onBeres} />}</>;
}

// ─── Tiga wadah, satu kedalaman ───
export function BentukWadah({ misi, onBeres }) {
  const [t, setT] = useState(10), y = 150 - t * 2.3, f = t / 50, P = t * 100, a = (-120 + P / 5000 * 240) * Math.PI / 180, B = [['Lurus', 62, `M40 150V${y}H84V150z`, 'M38 28V150H86V28'], ['Melebar', 180, `M166 150L${166 - 32 * f} ${y}H${194 + 32 * f}L194 150z`, 'M132.6 28L166 150H194L227.4 28'], ['Miring', 298, `M262 150L${262 + 40 * f} ${y}H${290 + 40 * f}L290 150z`, 'M304.4 28L262 150H290L332.4 28']];
  return <><Panggung t={216} label={`Tinggi zat cair ${t} sentimeter di tiga wadah, tekanan dasarnya sama ${angka(P)} pascal`}>{B.map(([n, x, isi, d]) => { const X = n === 'Miring' ? 276 : x; return <g key={n}><path d={isi} fill={AIR} style={{ transition: 'all .25s' }} /><path d={d} fill="none" stroke="#7d9199" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" /><circle cx={X} cy="174" r="21" fill="#fff" stroke="#47626a" strokeWidth="3" /><path d={`M${X} 174L${X + 14 * Math.sin(a)} ${174 - 14 * Math.cos(a)}`} stroke="var(--karang)" strokeWidth="3.4" strokeLinecap="round" /><circle cx={X} cy="174" r="3" fill="#22333b" /><text x={X} y="211" textAnchor="middle" className="a-tebal">{n}</text></g>; })}<path d={`M20 ${y}H340`} stroke={AIRG} strokeWidth="1.6" strokeDasharray="5 5" /><text x="118" y="16" className="a-kecil-alat">jarum menunjuk tekanan di dasar</text></Panggung>
    <Geser nama="Tinggi air" nilai={t} min={10} maks={50} langkah={5} satuan="cm" w="petrol" ubah={setT} /><Bacaan isi={B.map(([n]) => [n, sat(P, 'Pa'), 'petrol'])} />{misi && <Misi {...misi} beres={t === misi.t} onBeres={onBeres} />}</>;
}

// ─── Dongkrak hidrolik ───
export function Dongkrak({ misi, onBeres }) {
  const [F, setF] = useState(100), [a, setA] = useState(5), [b, setB] = useState(200), r = b / a, G = F * r, naik = G >= 9000, w1 = 13 + a * 2.2, w2 = 72 + b * .16, x1 = 70, x2 = 250, y1 = naik ? 134 : 100, y2 = naik ? 96 : 118;
  return <><Panggung t={208} label={`Gaya angkat ${angka(G)} newton. ${naik ? 'Mobil terangkat' : 'Mobil belum terangkat'}`}>
    <path d={`M${x1 - w1 / 2} ${y1}V188H${x2 + w2 / 2}V${y2}H${x2 - w2 / 2}V164H${x1 + w1 / 2}V${y1}z`} fill="#e9b949" style={{ transition: HALUS }} /><path d={`M${x1 - w1 / 2} 78V190H${x2 + w2 / 2}V88M${x2 - w2 / 2} 88V164H${x1 + w1 / 2}V78`} fill="none" stroke="#7d9199" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" style={{ transition: HALUS }} />
    <g style={{ transform: `translateY(${y1}px)`, transition: HALUS }}><rect x={x1 - w1 / 2 + 2} y="-9" width={w1 - 4} height="10" fill="#4d626b" /><rect x={x1 - 3} y="-46" width="6" height="38" fill="#4d626b" /><Panah x1={x1} y1={-92} x2={x1} y2={-52} w="var(--karang)" t={4 + F / 40} /></g>
    <g style={{ transform: `translateY(${y2}px)`, transition: HALUS }}><rect x={x2 - w2 / 2 + 2} y="-9" width={w2 - 4} height="10" fill="#4d626b" /><g transform={`translate(${x2 - 52} -60)`}><path d="M3 38V27q0-6 7-7l14-2 13-13q3-3 8-3h22q5 0 8 4l11 13 13 3q5 1 5 7v9z" fill="#2f6fae" /><path d="M30 18L40 8q2-1 4-1h9v11zM57 7h11q3 0 5 2l7 9H57z" fill="#dff1fb" /><circle cx="25" cy="39" r="10" fill="#22333b" /><circle cx="25" cy="39" r="4" fill="#cfd9dc" /><circle cx="82" cy="39" r="10" fill="#22333b" /><circle cx="82" cy="39" r="4" fill="#cfd9dc" /></g></g>
    <text x="110" y="24" className="a-kecil-alat">gaya angkat</text><text x="110" y="50" className="a-besar" style={{ fontSize: 20 }}>{sat(G, 'N')}</text><text x="352" y="24" textAnchor="end" className="a-kecil-alat">mobil</text><text x="352" y="42" textAnchor="end" className="a-tebal">{sat(9000, 'N')}</text></Panggung>
    <Geser nama="Doronganmu, F₁" nilai={F} min={20} maks={200} langkah={10} satuan="N" w="karang" ubah={setF} /><Geser nama="Luas pengisap kecil, A₁" nilai={a} min={2} maks={10} satuan="cm²" w="petrol" ubah={setA} /><Geser nama="Luas pengisap besar, A₂" nilai={b} min={100} maks={400} langkah={50} satuan="cm²" ubah={setB} /><Bacaan isi={[['A₂ dibanding A₁', angka(r, 1) + ' kali', 'petrol'], ['Mobil', naik ? 'terangkat' : 'belum naik', naik ? 'petrol' : 'karang']]} />{misi && <Misi {...misi} beres={naik && F <= misi.F} onBeres={onBeres} />}</>;
}

// ─── Selang bening berbentuk U ───
export function SelangU({ misi, onBeres }) {
  const [k, setK] = useState(0), [m, setM] = useState(false), s = 5, dasar = 176, kn = k * s * .5, y0 = 112 - k * 1.1, yk = m ? y0 - 6 * s : y0, yb = m ? y0 + 4 * s : y0, yr = m ? y0 - 4 * s : y0, X = 108, Y = 252;
  const jalur = (a, b) => `M${X} ${a}V${dasar - 34}Q${X} ${dasar} ${X + 36} ${dasar}H${Y - 36 - kn * .2}Q${Y} ${dasar} ${Y} ${dasar - 34 - kn}V${b}`;
  return <><Panggung t={206} label={m ? 'Ada minyak di kiri. Permukaan kiri 2 sentimeter lebih tinggi' : `Ujung kanan diangkat ${k} sentimeter. Permukaan air tetap sama tinggi`}>
    <path d={jalur(24, 24 - k * 1.1)} fill="none" stroke="#7d9199" strokeWidth="27" strokeLinecap="butt" style={{ transition: HALUS }} /><path d={jalur(22, 22 - k * 1.1)} fill="none" stroke="var(--naik)" strokeWidth="20" style={{ transition: HALUS }} /><path d={jalur(yb, yr)} fill="none" stroke="#6bbbe0" strokeWidth="20" style={{ transition: HALUS }} />{m && <path d={`M${X} ${yk}V${yb}`} stroke="#f0b93a" strokeWidth="20" />}
    <path d={`M${X - 40} ${yk}H${Y + 44}`} stroke="var(--karang)" strokeWidth="2.4" strokeDasharray="6 5" style={{ transition: HALUS }} />{m && <><path d={`M${X - 40} ${yr}H${Y + 44}`} stroke="var(--karang)" strokeWidth="2.4" strokeDasharray="6 5" /><text x="180" y={yk - 9} textAnchor="middle" className="a-tebal" fill="var(--karang-t)">beda 2 cm</text><text x={X - 18} y={yb - 18} textAnchor="end" className="a-tebal">minyak</text></>}{!m && <text x="180" y={y0 - 9} textAnchor="middle" className="a-tebal" fill="var(--karang-t)">sama tinggi</text>}<text x="180" y="200" textAnchor="middle" className="a-kecil-alat">selang berisi air</text></Panggung>
    <Geser nama="Angkat ujung kanan" nilai={k} min={0} maks={16} satuan="cm" w="petrol" ubah={setK} /><div className="a-kendali-alat"><Tmb gaya={m ? 'lembut kecil' : 'utama kecil'} i={m ? 'ulang' : 'plus'} onClick={() => { setM(!m); getar(12); Bunyi.letup(); }}>{m ? 'Buang minyaknya' : 'Tuang minyak ke kiri'}</Tmb></div>
    <p className="a-ket-alat" role="status">{m ? 'Minyak lebih ringan daripada air pada volume yang sama, jadi kolomnya harus lebih tinggi supaya tekanannya seimbang.' : 'Selangnya miring atau tegak, permukaan airnya tetap segaris.'}</p>{misi && <Misi {...misi} beres={k >= misi.k && !m} onBeres={onBeres} />}</>;
}

// ─── Neraca pegas dan batu ───
const CAIR2 = [['Air', 1, AIR], ['Air garam', 1.2, '#9ccfe0'], ['Minyak', .8, '#f3d98a']];
export function CelupPegas({ misi, onBeres }) {
  const [z, setZ] = useState(0), [t, setT] = useState(0), [n, ro, w] = CAIR2[z], f = jepit((t - 2) / 6, 0, 1), FA = 3 * ro * f, W = 7.5 - FA, by = 62 + t * 8, muka = 128 - f * 14;
  return <><Pilihan nama="Zat cair" isi={CAIR2.map(x => x[0])} nilai={z} ubah={setZ} /><Panggung t={250} label={`Neraca menunjuk ${angka(W, 1)} newton. Gaya apung ${angka(FA, 1)} newton`}>
    <g transform="translate(0 26)"><rect x="62" y={muka} width="116" height={216 - muka} fill={w} style={{ transition: 'all .2s' }} /><g style={{ transform: `translateY(${by - 62}px)`, transition: 'transform .2s' }}><rect x="106" y="-22" width="28" height="56" rx="8" fill="#fff" stroke="#47626a" strokeWidth="2.6" /><rect x="112" y="-17" width="16" height="32" fill="var(--alur)" />{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M112 ${-13 + i * 6}h7`} stroke="#47626a" strokeWidth="1.4" />)}<path d={`M110 ${-15 + W * 3.3}h20`} stroke="var(--karang)" strokeWidth="3" /><text x="120" y="29" textAnchor="middle" className="a-tebal" fill="#0b2a31">{angka(W, 1)}</text><path d="M120 34V60" stroke="#47626a" strokeWidth="2" /><path d="M96 74Q92 62 110 60Q130 56 142 66Q152 80 140 96Q122 108 104 98Q92 90 96 74z" fill="#9a8f86" stroke="#5d554e" strokeWidth="2" />{f > 0 && <Panah x1={120} y1={92} x2={120} y2={92 - 9 * FA} w="#ffd34d" t={6} />}</g>
    <rect x="62" y={muka} width="116" height={216 - muka} fill={w} opacity=".32" /><path d="M58 104V210Q58 218 66 218H174Q182 218 182 210V104" fill="none" stroke="#7d9199" strokeWidth="4.5" strokeLinecap="round" />
    <text x="214" y="40" className="a-kecil-alat">volume yang tercelup</text><text x="214" y="64" className="a-besar" style={{ fontSize: 20 }}>{sat(Math.round(300 * f), 'mL')}</text><text x="214" y="98" className="a-kecil-alat">berat {n.toLowerCase()} sebanyak itu</text><text x="214" y="122" className="a-besar" style={{ fontSize: 20 }}>{sat(FA, 'N', 1)}</text></g></Panggung>
    <Geser nama="Turunkan batunya" nilai={t} min={0} maks={10} w="petrol" tulis={() => 'geser'} ubah={setT} /><Bacaan isi={[['Di udara', sat(7.5, 'N')], ['Sekarang', sat(W, 'N', 1), 'petrol'], ['Gaya apung', sat(FA, 'N', 1), 'amber']]} />{misi && <Misi {...misi} beres={f === 1 && z === misi.z} onBeres={onBeres} />}</>;
}

// ─── Telur di air garam ───
export function TelurGaram({ misi, onBeres }) {
  const [g, setG] = useState(0), ro = 1 + g * .02, e = 1.08, d = ro - e, keadaan = Math.abs(d) < .001 ? 'melayang' : d < 0 ? 'tenggelam' : 'terapung', y = d < -.001 ? 158 : d < .001 ? 118 : 86 - 40 * (1 - e / ro);
  return <><Panggung t={200} label={`Massa jenis air ${angka(ro, 2)}, telur ${keadaan}`}><rect x="92" y="66" width="176" height="122" fill="#a9dbef" /><rect x="92" y="66" width="176" height="122" fill="#fff" opacity={g * .045} />{Array.from({ length: g * 3 }, (_, i) => <circle key={i} cx={104 + acak(i, 1) * 152} cy={82 + acak(i, 2) * 96} r="1.8" fill="#fff" />)}<g style={{ transform: `translateY(${y}px)`, transition: 'transform .7s cubic-bezier(.3,1.2,.5,1)' }}><path d="M154 2Q156-19 182-20Q210-18 210 2Q208 22 182 22Q156 22 154 2z" fill="#f2d3b1" stroke="#b98a5e" strokeWidth="2.4" /></g><rect x="92" y="66" width="176" height="122" fill="#a9dbef" opacity=".25" /><path d="M88 34V182Q88 192 98 192H262Q272 192 272 182V34" fill="none" stroke="#7d9199" strokeWidth="5" strokeLinecap="round" /><text x="180" y="24" textAnchor="middle" className="a-tebal" style={{ fontSize: 16 }}>Telurnya {keadaan}</text></Panggung>
    <Geser nama="Garam" nilai={g} min={0} maks={10} satuan="sendok" ubah={setG} /><Bacaan isi={[['Massa jenis telur', sat(1.08, 'g/cm³')], ['Massa jenis air', sat(ro, 'g/cm³', 2), 'amber']]} />{misi && <Misi {...misi} beres={keadaan === misi.jadi} onBeres={onBeres} />}</>;
}

// ─── Plastisin: bola atau perahu ───
export function PerahuPlastisin({ misi, onBeres }) {
  const [k, setK] = useState(0), [m, setM] = useState(0), M = 120 + (k ? m : 0), V = k ? 300 : 80, r = M / V, karam = r >= 1, y = karam ? (k ? 140 : 150) : 84 - 42 * (1 - r);
  return <><Pilihan nama="Bentuk" isi={['Bola', 'Perahu']} nilai={k} ubah={setK} /><Panggung t={196} label={`${k ? 'Perahu' : 'Bola'}, massa jenis rata-rata ${angka(r, 2)}. ${karam ? 'Tenggelam' : 'Terapung'}`}><rect x="42" y="84" width="276" height="100" fill={AIR} /><g style={{ transform: `translateY(${y}px)`, transition: 'transform .6s cubic-bezier(.3,1.2,.5,1)' }}>{k ? <>{Array.from({ length: m / 20 }, (_, i) => <circle key={i} cx={154 + (i % 6) * 10.5} cy={24 - Math.floor(i / 6) * 9} r="5" fill="#f2c14b" stroke="#a87516" strokeWidth="1.4" />)}<path d="M118 0H128L138 30H222L232 0H242L230 38Q228 42 222 42H138Q132 42 130 38z" fill="#c4527a" stroke="#7d2c4a" strokeWidth="2" strokeLinejoin="round" /></> : <circle cx="180" cy="10" r="23" fill="#c4527a" stroke="#7d2c4a" strokeWidth="2" />}</g><path d="M42 84H318" stroke={AIRG} strokeWidth="3" /><rect x="42" y="84" width="276" height="100" fill={AIR} opacity=".3" /><path d="M42 44V176Q42 186 52 186H308Q318 186 318 176V44" fill="none" stroke="#7d9199" strokeWidth="5" strokeLinecap="round" /><text x="180" y="28" textAnchor="middle" className="a-tebal" style={{ fontSize: 16 }}>{karam ? 'Tenggelam' : 'Terapung'}</text></Panggung>
    <Geser nama="Koin di perahu" nilai={m} min={0} maks={240} langkah={20} satuan="g" mati={!k} ubah={setM} /><Bacaan isi={[['Massa total', sat(M, 'g')], ['Volume total', sat(V, 'cm³'), 'petrol'], ['Massa jenis', sat(r, 'g/cm³', 2), karam ? 'karang' : 'amber']]} /><p className="a-ket-alat">{k ? 'Volumenya termasuk rongga berisi udara di dalam perahu.' : 'Plastisinnya 120 g, digulung menjadi bola tanpa rongga.'}</p>{misi && <Misi {...misi} beres={!!k && m === misi.m} onBeres={onBeres} />}</>;
}

// ─── Keripik naik gunung ───
const UDARA = [100, 95, 90, 85, 80, 75, 70, 66, 62];
export function KeripikGunung({ misi, onBeres }) {
  const [h, setH] = useState(0), P = UDARA[h / 500], f = h / 4000, x = 46 + f * 196, y = 164 - f * 104, s = Math.pow(100 / P, .9);
  return <><Panggung t={206} label={`Ketinggian ${h} meter, tekanan udara ${P} kilopascal`}><rect width="360" height="206" fill="#d5ecf6" /><path d="M0 206V178L46 172L120 134L176 96L242 62L262 52L284 74L318 118L360 146V206z" fill="#7fa383" /><path d="M224 72L242 62L262 52L284 74L272 82L258 72L246 82z" fill="#fff" /><path d="M0 190Q24 184 46 188V206H0z" fill="#8fd0e6" />{[[170, 34], [338, 30]].map(([a, b]) => <path key={a} d={`M${a} ${b}q-14 0-14-9q2-9 13-8q5-10 16-7q10-3 13 7q13 0 12 9q-1 8-12 8z`} fill="#fff" opacity=".9" />)}
    <g style={{ transform: `translate(${x}px,${y}px)`, transition: 'transform .3s' }}><g style={{ transform: `scale(${(.9 + (s - 1) * .5).toFixed(3)},${s.toFixed(3)})`, transition: 'transform .3s' }}><path d={`M-17-22L-13-18L-9-22L-5-18L0-22L5-18L9-22L13-18L17-22Q${20 + (s - 1) * 12} 0 17 22L13 18L9 22L5 18L0 22L-5 18L-9 22L-13 18L-17 22Q${-20 - (s - 1) * 12} 0-17-22z`} fill="#e0563c" stroke="#8d2c1a" strokeWidth="1.6" strokeLinejoin="round" /><ellipse rx="10" ry="8" fill="#ffd34d" /></g></g><text x="14" y="24" className="a-kecil-alat" fill="#24424b">tekanan udara luar</text><text x="14" y="50" className="a-besar" fill="#0b2a31">{sat(P, 'kPa')}</text></Panggung>
    <Geser nama="Ketinggian" nilai={h} min={0} maks={4000} langkah={500} satuan="m" w="petrol" ubah={setH} /><Bacaan isi={[['Udara luar', sat(P, 'kPa'), 'petrol'], ['Bungkusnya', h ? 'makin kembung' : 'biasa', 'karang']]} />{misi && <Misi {...misi} beres={P === misi.P} onBeres={onBeres} />}</>;
}

// ─── Sedotan ───
export function Sedotan({ misi, onBeres }) {
  const [d, setD] = useState(0), n = Math.min(20, d * 10), muka = 142, s = 4.2;
  return <><Panggung t={204} label={`Tekanan di dalam sedotan ${angka(100 - d, 1)} kilopascal, air naik ${n} sentimeter`}><rect x="82" y={muka} width="96" height="52" fill="#f3a65a" /><path d={`M120 188V${muka - 20 * s}`} stroke="#fff" strokeWidth="14" /><path d={`M120 188V${muka - n * s}`} stroke="#f08a2c" strokeWidth="11" style={{ transition: HALUS }} /><path d={`M113 188V${muka - 20 * s}M127 188V${muka - 20 * s}`} stroke="#7d9199" strokeWidth="2.4" /><path d="M78 104V188Q78 198 88 198H172Q182 198 182 188V104" fill="none" stroke="#7d9199" strokeWidth="4.5" strokeLinecap="round" />
    <MaskotSvg jenis="box_o" raut={n >= 20 ? 'senang' : 'biasa'} x={94} y={2} l={56} />{[96, 146, 166].map(x => <Panah key={x} x1={x} y1={100} x2={x} y2={134} w="var(--petrol-4)" t={5} />)}<text x="204" y="124" className="a-tebal">udara luar 100 kPa</text><text x="204" y="141">menekan permukaan</text><text x="204" y="54" className="a-tebal">di dalam sedotan</text><text x="204" y="80" className="a-besar" style={{ fontSize: 20 }}>{sat(100 - d, 'kPa', 1)}</text></Panggung>
    <Geser nama="Isapan Box" nilai={d} min={0} maks={2.5} langkah={.5} w="karang" tulis={x => (x ? 'turun ' + sat(x, 'kPa', 1) : 'belum diisap')} ubah={setD} /><Bacaan isi={[['Beda tekanan', sat(d, 'kPa', 1), 'karang'], ['Minuman naik', sat(n, 'cm') + (n >= 20 ? ', sampai' : ''), 'amber']]} />{misi && <Misi {...misi} beres={n >= 20} onBeres={onBeres} />}</>;
}

// ─── Suntikan tertutup dan hukum Boyle ───
const BUTIR = Array.from({ length: 26 }, (_, i) => [((i + acak(i, 3) * .8) / 26), acak(i, 5)]);
export function SuntikBoyle({ misi, onBeres }) {
  const [V, setV] = useState(48), P = 4800 / V, L = V * 3.1, a = (-125 + P / 400 * 250) * Math.PI / 180;
  return <><Panggung t={190} label={`Volume ${V} mililiter, tekanan ${angka(P, 1)} kilopascal`}><circle cx="54" cy="60" r="36" fill="#fff" stroke="#47626a" strokeWidth="4" />{[0, 100, 200, 300, 400].map(p => { const q = (-125 + p / 400 * 250) * Math.PI / 180; return <path key={p} d={`M${54 + 27 * Math.sin(q)} ${60 - 27 * Math.cos(q)}L${54 + 32 * Math.sin(q)} ${60 - 32 * Math.cos(q)}`} stroke="#47626a" strokeWidth="2.4" />; })}<path d={`M54 60L${54 + 24 * Math.sin(a)} ${60 - 24 * Math.cos(a)}`} stroke="var(--karang)" strokeWidth="4" strokeLinecap="round" /><circle cx="54" cy="60" r="4" fill="#22333b" /><path d="M54 96V134H84" fill="none" stroke="#7d9199" strokeWidth="7" strokeLinejoin="round" />
    <rect x="84" y="108" width={L} height="52" fill="var(--amber-l)" />{BUTIR.map(([u, v], i) => <circle key={i} cx={90 + u * (L - 12)} cy={114 + v * 40} r="3" fill="var(--petrol-4)" style={{ transition: 'cx .15s' }} />)}<path d="M280 106H84V162H280" fill="none" stroke="#7d9199" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" /><rect x={84 + L} y="109" width="12" height="50" rx="3" fill="#5f7681" /><rect x={96 + L} y="129" width="58" height="10" fill="#8fa1a9" /><rect x={150 + L} y="112" width="9" height="44" rx="4" fill="#8fa1a9" /><text x="110" y="42" className="a-kecil-alat">tekanan</text><text x="110" y="68" className="a-besar">{sat(P, 'kPa', 1)}</text><text x="84" y="182" className="a-tebal">{sat(V, 'mL')}</text></Panggung>
    <Geser nama="Volume" nilai={V} min={12} maks={60} langkah={4} satuan="mL" w="petrol" ubah={setV} /><Bacaan isi={[['V', sat(V, 'mL'), 'petrol'], ['P', sat(P, 'kPa', 1), 'karang'], ['P × V', angka(4800), 'amber']]} />{misi && <Misi {...misi} beres={V === misi.V} onBeres={onBeres} />}</>;
}
