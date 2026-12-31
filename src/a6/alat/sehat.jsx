// Alat tentang tubuh yang tersusun dari sel dan saluran napas yang menyempit (IPA VIII Bab 1 dan 2).
import { useState } from 'react';
import { Bacaan, Geser, Misi, Panggung, sat } from './dasar-alat';

// ─── Masuk ke dalam tubuh: dari orang sampai satu sel otot jantung ───
const DAGING = '#f2b8b0', GARIS = '#c9746a', TUA = '#8d3a32';
const TINGKAT = [
  ['Organisme', '1,6 m', 'Seluruh tubuh. Semua sistem organ bekerja bersama.'],
  ['Sistem organ', '1,6 m', 'Jantung, pembuluh, dan darah bersama-sama mengedarkan oksigen dan sari makanan.'],
  ['Organ', '12 cm', 'Jantung tersusun dari beberapa jaringan: otot, saraf, ikat, dan pelapis.'],
  ['Jaringan', '1 mm', 'Kumpulan sel otot jantung yang bentuk dan tugasnya sama.'],
  ['Sel', '0,1 mm', 'Satu sel otot jantung. Intinya mengatur, membrannya membatasi, dan sitoplasmanya tempat kegiatan sel.']
];
const Badan = ({ o = 1 }) => <g opacity={o} fill="#f6dcc8" stroke="#d9b199" strokeWidth="2"><circle cx="180" cy="30" r="20" /><path d="M160 54H200Q216 56 218 74L226 128H212L204 88V200H184V138H176V200H156V88L148 128H134L142 74Q144 56 160 54z" /></g>;
const Jantung = ({ s = 1, x = 186, y = 82 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-6 -14Q-20 -18 -20 -2Q-18 14 4 24Q22 10 18 -6Q12 -18 0 -10z" fill={DAGING} stroke={GARIS} strokeWidth={2 / s + .5} strokeLinejoin="round" /><path d="M-2 -12V-26M6 -13Q8 -26 18 -26" fill="none" stroke={GARIS} strokeWidth="4" strokeLinecap="round" /></g>;
const GAMBAR = [
  <Badan key="0" />,
  <g key="1"><Badan o={.55} /><path d="M184 70V34M184 100V146M176 146V196M192 146V196M172 78L148 122M200 78L212 122" fill="none" stroke="#d2392d" strokeWidth="3" strokeLinecap="round" /><path d="M176 100V146M190 70V38" fill="none" stroke="#4a78c2" strokeWidth="3" strokeLinecap="round" /><Jantung s={.7} /></g>,
  <Jantung key="2" s={3.4} x={184} y={106} />,
  <g key="3">{[0, 1, 2, 3, 4, 5].map(b => [0, 1, 2, 3].map(k => <g key={b + '-' + k}><rect x={34 + k * 76 - (b % 2) * 26} y={16 + b * 31} width="73" height="27" rx="9" fill={DAGING} stroke={GARIS} strokeWidth="1.8" /><ellipse cx={70 + k * 76 - (b % 2) * 26} cy={29.5 + b * 31} rx="8" ry="5" fill={TUA} /></g>))}</g>,
  <g key="4"><rect x="40" y="52" width="280" height="104" rx="34" fill={DAGING} stroke={GARIS} strokeWidth="5" />{[78, 96, 114, 132].map(y => <path key={y} d={`M66 ${y}H294`} stroke="#e29a90" strokeWidth="4" strokeDasharray="15 7" />)}<ellipse cx="180" cy="104" rx="32" ry="22" fill="#b9574c" stroke={TUA} strokeWidth="3" /><text x="180" y="109" textAnchor="middle" className="a-tebal" fill="#fff">inti</text><path d="M66 40L58 56M270 178L246 128" stroke="var(--tinta-2)" strokeWidth="1.6" /><text x="60" y="36" className="a-tebal">membran sel</text><text x="236" y="194" className="a-tebal">sitoplasma</text></g>
];
export function MasukKeSel({ misi, onBeres }) {
  const [i, setI] = useState(0), [L, setL] = useState([0]), [n, u, ket] = TINGKAT[i], ubah = k => { setI(k); setL(A => (A.includes(k) ? A : [...A, k])); };
  return <><Panggung t={208} label={`${n}, ukurannya kira-kira ${u}`}>{GAMBAR[i]}</Panggung>
    <Geser nama="Masuk lebih dalam" nilai={i} min={0} maks={4} w="petrol" tulis={k => TINGKAT[k][0]} ubah={ubah} /><Bacaan isi={[['Tingkat', n, 'petrol'], ['Ukuran', u, 'amber']]} /><p className="a-ket-alat" role="status">{ket}</p>{misi && <Misi {...misi} beres={L.length === 5} onBeres={onBeres} />}</>;
}

// ─── Penampang saluran napas: diameter mengecil, luas jalannya mengecil jauh lebih cepat ───
export function SaluranNapas({ misi, onBeres }) {
  const [d, setD] = useState(10), luas = d * d, R = 74, r = R * d / 10;
  return <><Panggung t={186} label={`Saluran napas berdiameter ${d} milimeter, luas jalannya ${luas} persen`}><circle cx="104" cy="92" r={R + 8} fill="#f4c9c0" stroke={GARIS} strokeWidth="3" /><circle cx="104" cy="92" r={r} fill="#e9f6fb" stroke={TUA} strokeWidth="2" /><path d={`M${104 - r} 92H${104 + r}`} stroke="var(--amber)" strokeWidth="4" /><text x="104" y="84" textAnchor="middle" className="a-tebal">{d} mm</text>
    <text x="272" y="22" textAnchor="middle" className="a-tebal">luas jalan udara</text><rect x="246" y="34" width="52" height="124" rx="8" fill="#eef4f5" stroke="var(--tinta-2)" strokeWidth="1.6" /><rect x="248" y={36 + 120 * (1 - luas / 100)} width="48" height={120 * luas / 100} rx="6" fill="#3f9fd8" /><text x="272" y="176" textAnchor="middle" className="a-tebal">{luas}%</text></Panggung>
    <Geser nama="Diameter saluran" nilai={d} min={4} maks={10} satuan="mm" ubah={setD} /><Bacaan isi={[['Diameter', sat(d, 'mm'), 'amber'], ['Luas jalan', luas + '%', 'petrol']]} /><p className="a-ket-alat" role="status">{d === 10 ? 'Saluran normal. Udara lewat dengan mudah.' : d > 6 ? 'Mulai menyempit. Napas terasa lebih berat.' : 'Sangat sempit. Udara harus dipaksa lewat, jadi terdengar bunyi mengi.'}</p>{misi && <Misi {...misi} beres={d === 5} onBeres={onBeres} />}</>;
}
