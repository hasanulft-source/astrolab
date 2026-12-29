// Potongan-potongan materi: teks, percakapan, alat interaktif, rumus, contoh bertahap, cek singkat, tabel, grafik, dan catatan buku.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { B, Bunyi, getar, muncul, tenang } from '../pegas';
import { Ik } from '../ikon';
import { Cap, Maskot, Tmb, aset, rapat } from '../dasar';
import { TempatJawab } from '../soal/main';
import { Hitung, IsiBahas, Uraian } from '../soal/bahas';
import { Kisi } from '../alat/gerak';
import { LAB_GAMBAR } from '../isi/gambar';
import { benarSoal, catatJawaban, terjawab } from '../../utils/kuis-nilai';

// **tebal** di dalam kalimat
export const Kaya = ({ children }) => String(children || '').split('**').map((x, i) => (i % 2 ? <b key={i}>{rapat(x)}</b> : rapat(x)));
const WARNA = { petrol: 'var(--petrol-4)', amber: 'var(--amber)', karang: 'var(--karang)', langit: 'var(--langit)' };

// ─── Box dan Bot berbicara ───
function Bicara({ isi }) {
  const el = useRef(null); useEffect(() => { muncul([...el.current.children], { dari: { y: 18, s: .92, o: 0 }, pegas: 'lenting', selang: 320, tunda: 120 }); }, []);
  return <div className="a-bicara-mt" ref={el}>{isi.map(([k, t, raut], i) => <div key={i} data-k={k}><Maskot jenis={k === 'bot' ? 'bot' : 'box_o'} raut={raut || 'biasa'} l={k === 'bot' ? 66 : 58} /><p><Kaya>{t}</Kaya></p></div>)}</div>;
}

// ─── Rumus dengan arti tiap hurufnya ───
const Rumus = ({ rumus, ket = [] }) => <div className={'a-rumus-mt' + (rumus.length > 33 ? ' a-panjang' : '')}><b>{rapat(rumus)}</b>{ket.length > 0 && <dl>{ket.map(([h, n, s]) => <div key={h}><dt>{h}</dt><dd>{rapat(n)}{s && <small>{s}</small>}</dd></div>)}</dl>}</div>;

// ─── Contoh soal, dibuka selangkah demi selangkah ───
// Tiap langkah: r = rumusnya, h = hitungannya, k = alasannya. n = banyak langkah yang sudah dibuka.
function Contoh({ judul, soal, langkah, hasil, n }) {
  const el = useRef(null), lalu = useRef(n), habis = n >= langkah.length; useLayoutEffect(() => { if (n <= lalu.current) return; lalu.current = n; const b = [...el.current.children].slice(-1)[0]; if (b && !tenang()) B(b).set({ y: 22, o: 0 }).ke({ y: 0, o: 1 }, 'lembut'); }, [n]);
  return <div className="a-contoh-mt"><header><Cap w="langit" i="pena">Contoh</Cap>{judul && <h3>{judul}</h3>}<p><Kaya>{soal}</Kaya></p></header><ol ref={el}>{langkah.slice(0, n).map((x, i) => <li key={i}><i>{i + 1}</i><div>{x.r && <span className="a-rumus">{rapat(x.r)}</span>}{x.h && <span className="a-hitungan"><Hitung>{x.h}</Hitung></span>}{x.k && <small><Kaya>{x.k}</Kaya></small>}</div></li>)}</ol>{habis && hasil && <p className="a-jadi"><Ik n="cek" u={20} /><b>{rapat(hasil)}</b></p>}</div>;
}

// ─── Cek singkat: salah boleh dicoba lagi, benar membuka langkah berikutnya ───
const SEKETIKA = ['pg', 'tf'];
function Cek({ q, benih, sudah, onBeres }) {
  const el = useRef(null), [j, setJ] = useState(undefined), [luput, setLuput] = useState([]), [betul, setBetul] = useState(false), [coba, setCoba] = useState(0), [buka, setBuka] = useState(false), soal = useMemo(() => ({ ...q, id: q.id || 'cek' }), [q]);
  const goyang = e => B(e).set({ x: 11 }).ke({ x: 0 }, 'riang'), jadi = () => { setBetul(true); getar([10, 30, 10]); Bunyi.benar(); onBeres?.(el.current); }, gagal = e => { getar(26); Bunyi.salah(); goyang(e); setCoba(c => c + 1); };
  const pilih = (i, e) => { if (betul || luput.includes(i)) return; if (i === q.jawaban) { setJ(i); jadi(); } else { setLuput(L => [...L, i]); gagal(e.currentTarget); } }, periksa = () => (benarSoal(soal, j) === true ? jadi() : gagal(el.current)), sat = q.satuan && j?.satuan && q.pilihanSatuan?.length && j.satuan !== q.satuan;
  const opsi = q.type === 'tf' ? ['Benar', 'Salah'] : q.opsi, tutup = betul || buka;
  return <div className={'a-cek-mt' + (betul ? ' a-beres' : '')} ref={el}><header><Cap w={betul ? undefined : 'amber'} i={betul ? 'cek' : 'tanya'}>{betul ? 'Betul' : 'Coba jawab'}</Cap>{q.pertanyaan && <h3><Kaya>{q.pertanyaan}</Kaya></h3>}</header>{q.grafik && <GrafikMt {...q.grafik} />}
    {SEKETIKA.includes(q.type) ? <div className="a-opsi-mt">{opsi.map((o, i) => <button type="button" key={i} className={'a-opsi' + (betul && i === q.jawaban ? ' a-betul' : luput.includes(i) ? ' a-luput' : betul ? ' a-redup' : '')} disabled={betul || luput.includes(i)} onClick={e => pilih(i, e)}><span className="a-huruf">{betul && i === q.jawaban ? <Ik n="cek" u={18} /> : luput.includes(i) ? <Ik n="tutup" u={18} /> : 'ABCDEF'[i]}</span><span>{rapat(o)}</span></button>)}</div>
      : tutup ? <IsiBahas soal={soal} r={{ correct: betul, ...catatJawaban(soal, j) }} /> : <><TempatJawab q={soal} j={j} ubah={setJ} benih={benih} sendiri /><Tmb gaya={terjawab(soal, j) ? 'utama lebar' : 'lembut lebar'} disabled={!terjawab(soal, j)} onClick={periksa}>Periksa</Tmb></>}
    {!betul && coba > 0 && !buka && <div className="a-petunjuk-mt" key={coba} role="status"><Ik n="lampu" u={20} /><p><Kaya>{sat ? `Angkanya boleh jadi pas, satuannya yang belum. Yang ditanya dalam ${q.satuan}.` : q.tidak || 'Belum tepat. Baca lagi penjelasan di atas, lalu coba lagi.'}</Kaya></p></div>}
    {!betul && !buka && coba > 1 && !SEKETIKA.includes(q.type) && <Tmb gaya="polos lebar kecil" onClick={() => { setBuka(true); onBeres?.(null); }}>Lihat caranya</Tmb>}
    {(betul ? q.ya || q.pembahasan : buka && q.pembahasan) && <div className="a-ya-mt" role="status">{betul && q.ya ? <p><Kaya>{q.ya}</Kaya></p> : <Uraian>{q.pembahasan}</Uraian>}</div>}{sudah && !betul && !buka && <small className="a-kecil-abu">Pernah kamu jawab. Boleh dicoba lagi.</small>}</div>;
}

// ─── Grafik diam ───
export function GrafikMt({ x = 'waktu (s)', y, xMaks, yMaks, xTiap, yTiap, garis, daerah, tulis = [], label }) {
  const L = 40, R = 346, T = 24, Z = 158, X = a => L + a / xMaks * (R - L), Y = b => Z - b / yMaks * (Z - T), jalur = p => p.map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(' ');
  return <svg className="a-panggung-alat a-grafik-mt" viewBox="0 0 360 192" role="img" aria-label={label || `Grafik ${y} terhadap ${x}`}><Kisi {...{ L, R, T, Z, xMaks, yMaks, xTiap, yTiap, x, y }} />{daerah && <polygon points={jalur(daerah)} fill="var(--amber)" opacity=".28" />}{garis.map((g, i) => <g key={i}><polyline points={jalur(g.p)} fill="none" stroke={WARNA[g.w] || WARNA.petrol} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />{g.titik && g.p.map(([a, b], k) => <circle key={k} cx={X(a)} cy={Y(b)} r="5.5" fill={WARNA[g.w] || WARNA.petrol} />)}{g.nama && <text x={X(g.p.at(-1)[0]) - 8} y={Y(g.p.at(-1)[1]) - 9} textAnchor="end" className="a-tebal">{g.nama}</text>}</g>)}{tulis.map(([a, b, t]) => <text key={t} x={X(a)} y={Y(b)} textAnchor="middle" className="a-tebal">{t}</text>)}</svg>;
}
const RUPA = { naik: 'M12 58L88 14', datar: 'M12 34H88', turun: 'M12 14L88 58', lengkung: 'M12 58Q60 56 88 10', landai: 'M12 58L88 40', curam: 'M12 58L46 8' };
const TigaGrafik = ({ y, isi }) => <div className="a-tiga-mt">{isi.map(([r, j, k, w]) => <figure key={j}><svg viewBox="0 0 100 72" role="img" aria-label={`Garis ${j.toLowerCase()}`}><path d="M8 6V62H94" fill="none" stroke="var(--tinta-3)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /><path d={RUPA[r]} fill="none" stroke={WARNA[w] || WARNA.petrol} strokeWidth="5.5" strokeLinecap="round" /></svg><figcaption><b>{j}</b><small>{rapat(k)}</small></figcaption></figure>)}{y && <p>Sumbu tegak: {y}. Sumbu mendatar: waktu.</p>}</div>;

const TabelMt = ({ isi, sorot }) => <div className={'a-tabel-mt' + (isi[0].length > 7 ? ' a-padat' : '') + (isi.some(b => b.slice(1).some(x => String(x).length > 11)) ? ' a-kata' : '') + (isi.flat().some(x => String(x).split(/[\s-]+/).some(k => k.length > 15)) ? ' a-berkas' : '')} data-tahan=""><table><tbody>{isi.map((b, i) => <tr key={i}>{b.map((x, k) => (k ? <td key={k} className={sorot?.includes(k) ? 'a-sorot' : ''}>{rapat(x)}</td> : <th key={k} scope="row">{rapat(x)}</th>))}</tr>)}</tbody></table></div>;
// Algoritma dalam kata-kata: HURUF BESAR adalah kata kunci, dua spasi di depan berarti menjorok
const Kode = ({ judul, baris }) => <figure className={'a-kode-mt' + (baris[0][0] === '=' ? ' a-sel-mt' : '')}>{judul && <figcaption>{judul}</figcaption>}<ol>{baris.map((b, i) => <li key={i} style={{ '--j': (b.length - b.trimStart().length) / 2 }}><span>{b.trim().split(/(\b[A-Z]{4,}\b)/).map((x, k) => (k % 2 ? <b key={k}>{x}</b> : x))}</span></li>)}</ol></figure>;
const Banding = ({ isi }) => <div className="a-banding-mt">{isi.map(({ judul, w, poin }) => <section key={judul} data-w={w}><h3>{judul}</h3><ul>{poin.map(p => <li key={p}><Kaya>{p}</Kaya></li>)}</ul></section>)}</div>;
const Kotak = ({ w, i, judul, t }) => <div className="a-kotak-mt" data-w={w}><Ik n={i} u={22} /><p>{judul && <b>{judul} </b>}<Kaya>{t}</Kaya></p></div>;
// Ringkasan yang siap disalin ke buku
export const Catatan = ({ isi, judul = 'Catat di buku' }) => <div className="a-catat-mt"><h3><Ik n="buku" u={20} />{judul}</h3><ol>{isi.map(x => <li key={x}><Kaya>{x}</Kaya></li>)}</ol></div>;
function PintuLab({ lab, ket, onLab }) { return lab ? <button type="button" className="a-lab-mt" data-tumbuh="" onClick={onLab}><img src={aset(LAB_GAMBAR[lab.id] || 'lab-troli')} alt="" draggable="false" /><span><Cap w="amber" i="lab">Lab 3D</Cap><b>{lab.judul}</b><small>{rapat(ket || lab.topik)}</small></span></button> : null; }

export function Balok({ b, alat, benih, n, sudah, lab, onBeres, onLab }) {
  switch (b.j) {
    case 'teks': return <p className="a-teks-mt"><Kaya>{b.t}</Kaya></p>;
    case 'bicara': return <Bicara isi={b.isi} />;
    case 'alat': { const A = alat[b.nama]; return A ? <figure className="a-alat">{b.ajakan && <figcaption>{b.ajakan}</figcaption>}<A {...b.atur} onBeres={onBeres} /></figure> : null; }
    case 'rumus': return <Rumus {...b} />;
    case 'contoh': return <Contoh {...b} n={n} />;
    case 'cek': return <Cek q={b.q} benih={benih} sudah={sudah} onBeres={onBeres} />;
    case 'awas': return <Kotak w="karang" i="seru" judul={b.judul || 'Hati-hati.'} t={b.t} />;
    case 'ingat': return <Kotak w="amber" i="lampu" judul={b.judul} t={b.t} />;
    case 'banding': return <Banding isi={b.isi} />;
    case 'tabel': return <TabelMt {...b} />;
    case 'kode': return <Kode {...b} />;
    case 'grafik': return <GrafikMt {...b} />;
    case 'tiga': return <TigaGrafik {...b} />;
    case 'catat': return <Catatan isi={b.isi} />;
    case 'lab': return <PintuLab lab={lab} ket={b.ket} onLab={onLab} />;
    default: return null;
  }
}
