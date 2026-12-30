// Alat interaktif Bab Zat Aditif dan Zat Adiktif: batas asupan pengawet, gula dalam minuman, label makanan, dan biaya rokok.
import { useState } from 'react';
import { getar } from '../pegas';
import { Sekat } from '../dasar';
import { Bacaan, Geser, Misi, Panggung, angka, sat } from './dasar-alat';

const Pilihan = ({ nama, isi, nilai, ubah }) => <div className="a-sekat-alat"><small>{nama}</small><Sekat nama={nama} isi={isi} nilai={nilai} ubah={i => { ubah(i); getar(6); }} /></div>;

// ─── Batas asupan: 5 mg tiap kg massa tubuh, satu bungkus berisi 45 mg (angka pengandaian) ───
export function BatasAsupan({ misi, onBeres }) {
  const [m, setM] = useState(40), [n, setN] = useState(2), B = 5 * m, a = 45 * n, lewat = a > B, H = 116, k = H / 450;
  return <><Panggung t={176} label={`Batas ${B} miligram, asupan ${a} miligram${lewat ? ', melewati batas' : ''}`}>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${18 + (i % 3) * 46} ${112 - Math.floor(i / 3) * 46})`}><path d="M0 4L4 0L8 4L12 0L16 4L20 0L24 4L28 0L32 4L36 0V38L32 34L28 38L24 34L20 38L16 34L12 38L8 34L4 38L0 34z" fill={['#e0563c', '#e0a21a', '#3b7fd0'][i % 3]} /><rect x="6" y="13" width="24" height="11" rx="3" fill="#fff" opacity=".85" /></g>)}
    <path d="M196 150H346M196 150V26" stroke="var(--tinta)" strokeWidth="2" />{[0, 150, 300, 450].map(v => <g key={v}><path d={`M196 ${150 - v * k}H346`} stroke="var(--garis)" /><text x="190" y={154 - v * k} textAnchor="end" className="a-kecil-alat">{v}</text></g>)}<rect x="206" y={150 - Math.min(a, 450) * k} width="46" height={Math.min(a, 450) * k} rx="6" fill={lewat ? '#d2483a' : '#3f8f5f'} style={{ transition: 'all .3s' }} /><path d={`M200 ${150 - B * k}H344`} stroke="var(--tinta)" strokeWidth="3" strokeDasharray="7 5" style={{ transition: 'd .3s' }} /><text x="344" y={144 - B * k} textAnchor="end" className="a-kecil-alat">batas {B} mg</text><text x="196" y="17" className="a-kecil-alat">pengawet (mg)</text><text x="200" y="168" className="a-kecil-alat">asupan hari ini</text></Panggung>
    <Geser nama="Massa tubuh" nilai={m} min={15} maks={70} langkah={5} satuan="kg" w="petrol" ubah={setM} /><Geser nama="Banyak bungkus" nilai={n} min={0} maks={9} satuan="bungkus" w="karang" ubah={setN} /><Bacaan isi={[['Batas sehari', sat(B, 'mg'), 'petrol'], ['Asupan', sat(a, 'mg'), 'karang']]} />{misi && <Misi {...misi} beres={m === misi.m && n === misi.n} onBeres={onBeres} />}</>;
}

// ─── Gula dalam minuman. Isi tiap gelas adalah perkiraan ───
const MINUM = [['Air putih', 0, '#cfe9f5'], ['Teh manis', 20, '#c77a36'], ['Soda', 35, '#5a2b1c'], ['Boba', 45, '#c9a27a']];
export function GulaMinuman({ misi, onBeres }) {
  const [k, setK] = useState(2), [n, setN] = useState(2), [nm, g, w] = MINUM[k], G = g * n, s = G / 12.5;
  return <><Pilihan nama="Minuman" isi={MINUM.map(x => x[0])} nilai={k} ubah={setK} /><Panggung t={164} label={`${n} gelas ${nm}, gula ${G} gram`}>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${16 + i * 40} 40)`}><path d="M0 0H32L27 62Q16 66 5 62z" fill="#eef6f8" stroke="#8fb0ba" strokeWidth="2" /><path d="M1.5 14H30.5L26 59Q16 63 6 59z" fill={w} />{k === 3 && [8, 14, 20, 11, 17].map((x, j) => <circle key={j} cx={x} cy={54 - (j % 2) * 5} r="2.6" fill="#33201a" />)}</g>)}
    <text x="196" y="30" className="a-kecil-alat">gula, dalam sendok makan</text>{Array.from({ length: 16 }, (_, i) => { const p = Math.max(0, Math.min(1, s - i)); return <g key={i}><rect x={196 + (i % 8) * 19} y={42 + Math.floor(i / 8) * 26} width="15" height="19" rx="4" fill="var(--alur)" /><rect x={196 + (i % 8) * 19} y={42 + Math.floor(i / 8) * 26 + 19 * (1 - p)} width="15" height={19 * p} rx="4" fill={i < 4 ? '#e0a21a' : '#d2483a'} /></g>; })}<text x="196" y="112" className="a-kecil-alat">oranye: sampai batas 50 g</text><text x="196" y="142" className="a-besar">{sat(G, 'g')}</text></Panggung>
    <Geser nama="Banyak gelas" nilai={n} min={1} maks={4} satuan="gelas" w="amber" ubah={setN} /><Bacaan isi={[['Gula seluruhnya', sat(G, 'g'), 'karang'], ['Dari batas 50 g', `${angka(G / 50 * 100)}%`, 'petrol']]} />{misi && <Misi {...misi} beres={k === misi.k && G <= 50} onBeres={onBeres} />}</>;
}

// ─── Biaya rokok. Harganya pengandaian ───
export function BiayaRokok({ misi, onBeres }) {
  const [b, setB] = useState(1), [t, setT] = useState(1), Rp = 30000 * b * 30 * t, isi = [['sepatu sekolah', 300000], ['sepeda', 1800000], ['HP', 2700000], ['laptop', 5400000], ['motor bekas', 9000000]].filter(x => x[1] <= Rp).pop() || ['buku tulis', 5000];
  return <><Panggung t={150} label={`${b} bungkus sehari selama ${t} bulan menghabiskan ${angka(Rp)} rupiah`}><rect x="22" y="26" width="104" height="98" rx="10" fill="#e8eef0" stroke="#5a6a70" strokeWidth="3" /><path d="M58 26V16H90V26" fill="none" stroke="#5a6a70" strokeWidth="5" /><rect x="30" y={118 - 84 * Math.min(1, Rp / 21600000)} width="88" height={84 * Math.min(1, Rp / 21600000)} rx="4" fill="#3f8f5f" style={{ transition: 'all .3s' }} /><text x="74" y="142" textAnchor="middle" className="a-kecil-alat">kalau ditabung</text><text x="150" y="40" className="a-kecil-alat">uang yang habis</text><text x="150" y="70" className="a-besar">Rp{angka(Rp)}</text><text x="150" y="102" className="a-kecil-alat">cukup untuk membeli</text><text x="150" y="124" className="a-tebal" style={{ fontSize: 15 }}>{isi[0]}</text></Panggung>
    <Geser nama="Rokok tiap hari" nilai={b} min={1} maks={2} satuan="bungkus" w="karang" ubah={setB} /><Geser nama="Lama" nilai={t} min={1} maks={12} satuan="bulan" w="petrol" ubah={setT} />{misi && <Misi {...misi} beres={b === misi.b && t === misi.t} onBeres={onBeres} />}</>;
}
