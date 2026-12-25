// Menampilkan satu soal yang sudah dikerjakan: jawaban siswa, kunci, lalu uraiannya. Dipakai siswa dan guru.
import { Ik } from '../ikon';
import { Fragment } from 'react';
import { Tulisan, potongHitungan, rapat } from '../dasar';
import { Foto, Kode, Tabel, labelRefleksi } from './main';
import { koma } from '../pegas';
import { HURUF, bacaAngka } from '../../utils/kuis-nilai';
import { BahasTabel } from './tabel';

const angka = v => String(v ?? '').replace('.', ',');
const Kosong = ({ children = 'Tidak dijawab' }) => <em className="a-kosong-jawab">{children}</em>;
export const Jawab = ({ label = 'Jawabanmu', w, mono, children }) => <div className="a-jawab" data-w={w}><small>{label}</small><div className={mono ? 'a-mono' : ''}>{children}</div></div>;

// Hitungan yang tidak muat satu baris patah tepat sebelum tanda sama dengan
export const Hitung = ({ children }) => potongHitungan(children).map((x, i) => (i > 1 ? <Fragment key={i}>{' '}<span>= {x}</span></Fragment> : <Fragment key={i}>{i ? ' = ' : ''}{x}</Fragment>));
// Baris pendek yang berisi "=" adalah rumus atau hitungan: rumusnya disorot (yang pertama kalau diawali besarannya, dan yang tanpa angka), hitungannya di bawahnya
const BarisRumus = /^(?=.{3,70}$)(?!.*[.!?]\s+\p{L})[^=]{1,40}=[^=]{1,40}(=[^=]{1,30})?$/u;
export function Uraian({ children }) {
  const L = String(children || '').split('\n').map(x => x.trim()).filter(Boolean); if (!L.length) return null; let rumus = false;
  return <div className="a-uraian">{L.map((x, i) => { const r = BarisRumus.test(x) && x.split(/\s+/).length < 16, pertama = r && ((!rumus && /^\p{L}/u.test(x)) || !/\d/.test(x)); if (r) rumus = true; return r ? <span key={i} className={pertama ? 'a-rumus' : 'a-hitungan'}>{pertama ? rapat(x) : <Hitung>{x}</Hitung>}</span> : <Tulisan key={i}>{x}</Tulisan>; })}</div>;
}

function Opsi({ opsi, kunci, pilih, milik }) {
  const K = i => (Array.isArray(kunci) ? kunci.includes(i) : kunci === i), P = i => (Array.isArray(pilih) ? pilih.includes(i) : pilih === i);
  return <ul className="a-opsi-bahas">{opsi.map((o, i) => { const k = K(i), p = P(i); return <li key={i} className={k ? 'a-kunci' : p ? 'a-keliru' : ''}><span className="a-huruf">{k ? <Ik n="cek" u={17} /> : p ? <Ik n="tutup" u={17} /> : HURUF[i]}</span><span>{rapat(o)}</span>{(k || p) && <small>{k && p ? `${milik}, benar` : k ? 'Kunci' : milik}</small>}</li>; })}</ul>;
}
function GrafikBahas({ q, pilih }) {
  const T = q.titik || [], n = T.length, maks = Number(q.maksY) || Math.max(1, ...T.map(p => bacaAngka(p.y) || 0)), xs = T.map(p => bacaAngka(p.x)), A = xs.every(x => x !== null), x0 = A ? Math.min(0, ...xs) : 0, x1 = A ? Math.max(...xs) : 1;
  const X = k => (A ? 40 + (xs[k] - x0) / (x1 - x0 || 1) * 262 : 40 + (k + .5) / n * 276), Y = v => 150 - v / maks * 134, garis = f => T.map((p, k) => [X(k), f(p, k)]).filter(([, y]) => y !== null).sort((a, b) => a[0] - b[0]).map(([x, y]) => `${x.toFixed(1)},${Y(y).toFixed(1)}`).join(' '), J = pilih || {}, jw = k => (typeof J[k] === 'number' ? J[k] : null);
  return <><svg className="a-grafik-soal a-diam" viewBox="0 0 320 196" role="img" aria-label="Grafik kunci dan jawaban"><path d="M40 12V150H316" fill="none" stroke="var(--garis)" strokeWidth="2" />{T.map((p, k) => <text key={k} x={X(k)} y="170" textAnchor="middle">{angka(p.x)}</text>)}<text x="34" y="20" textAnchor="end">{koma(maks, maks % 1 ? 1 : 0)}</text><text x="34" y="154" textAnchor="end">0</text><text x="316" y="190" textAnchor="end">{q.sumbuX}</text><polyline points={garis((_, k) => jw(k))} fill="none" stroke="var(--karang)" strokeWidth="3" strokeDasharray="5 6" strokeLinecap="round" /><polyline points={garis(p => bacaAngka(p.y))} fill="none" stroke="var(--petrol-4)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />{T.map((p, k) => <g key={k}>{jw(k) !== null && <circle cx={X(k)} cy={Y(jw(k))} r="5" fill="var(--latar)" stroke="var(--karang)" strokeWidth="3" />}<circle cx={X(k)} cy={Y(bacaAngka(p.y) || 0)} r="5.5" fill="var(--petrol-4)" /></g>)}</svg><p className="a-legenda"><span><i style={{ background: 'var(--petrol-4)' }} />Kunci</span><span><i style={{ background: 'var(--karang)' }} />Jawaban</span></p></>;
}

// milik: "Jawabanmu" untuk siswa, "Jawabannya" untuk guru
export function IsiBahas({ soal: q, r, lanjut = [], milik = 'Jawabanmu' }) {
  const betul = r?.correct === true, w = betul ? 'petrol' : 'karang', satuan = r?.pickedSatuan || (q.pilihanSatuan?.length ? '' : q.satuan) || '';
  switch (q.type) {
    case 'pg': case 'excel': return <Opsi opsi={q.opsi || []} kunci={q.jawaban} pilih={r?.pickedAnswer} milik={milik} />;
    case 'tf': return <Opsi opsi={['Benar', 'Salah']} kunci={q.jawaban} pilih={r?.pickedAnswer} milik={milik} />;
    case 'komplex': return <Opsi opsi={q.opsi || []} kunci={q.jawaban || []} pilih={r?.pickedMulti || []} milik={milik} />;
    case 'pasang': return <ul className="a-pasangan">{(q.kiri || []).map((k, i) => { const kunci = (q.jawaban || [])[i], p = (r?.pickedPasang || {})[i], ok = p === kunci; return <li key={i} className={ok ? '' : 'a-keliru'}><span>{rapat(k)}</span><Ik n="panah" u={18} /><span><b>{rapat(q.kanan?.[kunci] ?? '–')}</b>{!ok && <small>{milik}: {p !== undefined && p !== null ? rapat(q.kanan?.[p]) : 'tidak dijawab'}</small>}</span></li>; })}</ul>;
    case 'angka': case 'geser': return <div className="a-dua-jawab"><Jawab label={milik} w={w}>{r?.pickedAngka !== null && r?.pickedAngka !== undefined && r?.pickedAngka !== '' ? `${angka(r.pickedAngka)} ${q.type === 'geser' ? q.satuan || '' : satuan}` : <Kosong />}</Jawab>{!betul && <Jawab label="Kunci" w="petrol">{angka(q.jawabanAngka)} {q.satuan}{Number(q.toleransi) ? <small className="a-sempit">boleh meleset {angka(q.toleransi)}</small> : null}</Jawab>}</div>;
    case 'urut': return <ol className="a-urut-bahas">{(q.urutan || []).map((x, i) => { const letak = (r?.pickedUrut || []).indexOf(i); return <li key={i} className={letak === i ? '' : 'a-keliru'}><span className="a-no">{i + 1}</span><span>{rapat(x)}</span>{letak !== i && <small>{letak < 0 ? 'Tidak dijawab' : `${milik}: urutan ${letak + 1}`}</small>}</li>; })}</ol>;
    case 'grafik': return <GrafikBahas q={q} pilih={r?.pickedTitik} />;
    case 'essay': return <><Jawab label={milik}>{r?.jawabanEssay ? <Tulisan>{r.jawabanEssay}</Tulisan> : <Kosong />}</Jawab><Nilaian r={r} q={q} /></>;
    case 'refleksi': return <>{['k1', 'k2', 'k3', 'k4'].map((k, i) => <Jawab key={k} label={labelRefleksi(q, i)}>{r?.jawabanRefleksi?.[k] ? <Tulisan>{r.jawabanRefleksi[k]}</Tulisan> : <Kosong />}</Jawab>)}<Nilaian r={r} q={q} /></>;
    case 'pseudocode': return <><Kode teks={q.kode} /><div className="a-dua-jawab"><Jawab label={milik} w={w} mono>{r?.pickedText || <Kosong />}</Jawab>{!betul && <Jawab label="Kunci" w="petrol" mono>{q.jawabanBenar}</Jawab>}</div></>;
    case 'debug': { const p = r?.pickedDebug; return <><Kode teks={q.kodeBuggy} bug={Number(q.barisBug)} /><Jawab label={p?.baris ? `${milik}, baris ${p.baris}` : milik} w={w} mono>{p?.perbaikan || <Kosong />}</Jawab>{!betul && <Jawab label={`Kunci, baris ${q.barisBug}`} w="petrol" mono>{q.perbaikanBenar}</Jawab>}</>; }
    case 'sandbox': return <><BahasTabel soal={q} results={[r, ...lanjut].filter(Boolean)} milik={milik} />{(q.lanjutan || []).map((x, k) => <div key={k} className="a-lanjutan"><h4>{rapat(x.pertanyaan)}</h4><Opsi opsi={x.opsi || []} kunci={x.jawaban} pilih={lanjut[k]?.pickedAnswer} milik={milik} /><Uraian>{x.pembahasan}</Uraian></div>)}</>;
    default: return null;
  }
}
// Hasil penilaian guru: rubrik yang dicentang dan komentarnya
function Nilaian({ r, q }) {
  if (r?.statusNilai !== 'dinilai') return null; const R = q.rubrik || [], ada = Array.isArray(r.rubrikOk) ? r.rubrikOk : null;
  return <>{R.length > 0 && ada && <ul className="a-rubrik-hasil">{R.map((x, i) => <li key={i} className={ada.includes(i) ? 'a-ya' : ''}><Ik n={ada.includes(i) ? 'cek' : 'minus'} u={17} />{rapat(x.teks)}</li>)}</ul>}{r.komentarGuru && <Jawab label="Catatan guru" w="amber"><Tulisan>{r.komentarGuru}</Tulisan></Jawab>}</>;
}
export const Pelengkap = ({ q }) => <>{q.tabel && q.type !== 'sandbox' && <Tabel isi={q.tabel} huruf={!q.tabelPolos} />}{q.gambar && <Foto src={q.gambar} />}</>;
