// Pantauan isi bab per siswa: kapan materinya dibaca, hasil latihan tiap pertemuan, cek awal dan akhir, soal yang belum betul, lab, dan tugas paketnya.
import '../bab/bab.css';
import './isi-bab.css';
import { useEffect, useMemo, useState } from 'react';
import { getar } from '../pegas';
import { Lembar } from '../rangka';
import { Bagian, Baris, Cap, CincinIsi, Lajur, Lipat, Muka, Tmb, Ubin, dekat, jamTulis, kapital, rapat, tulisBuka, tulisTgl } from '../dasar';
import { Ik } from '../ikon';
import { cariBab } from '../isi/bab/katalog';
import { LULUS, bukaIsi, paketBab, semesterIsi, semesterKini, useIsi } from '../../utils/isi-bab';
import { withTimeout } from '../../utils/helpers';
import { cariLab } from '../../utils/lab-store';
import { mapelJenjang } from '../../utils/kelas';
import { KKTP, depan } from './bersama';

// Catatan latihan beberapa siswa, dibaca sekali saat layarnya dibuka (dan saat disegarkan)
export function useProgres(store, ids) {
  const k = ids.join(), [D, setD] = useState({ k: '', d: null }), [ke, setKe] = useState(0);
  useEffect(() => { if (!k || !store.getProgresLatihanSemua) return; let hidup = true; withTimeout(store.getProgresLatihanSemua(k.split(',')), 20000).then(d => hidup && setD({ k, d })).catch(() => hidup && setD({ k, d: {} })); return () => { hidup = false; }; }, [k, ke]);
  return [k && D.k === k ? D.d : k ? null : {}, () => setKe(n => n + 1)];
}
export const persen = (a, n) => (n ? Math.round(a / n * 100) : 0);
// Kemajuan satu siswa di satu bab
export function bacaMaju(d, b) {
  const m = d?.[`isi||${b.id}__maju`] || {}, P = b.p.map((_, i) => { const k = d?.[`isi||${b.id}-p${i + 1}__skor`]; return { baca: m['p' + (i + 1)] || 0, latih: !!k?.total && k.terbaik / k.total >= LULUS, skor: k || null }; });
  return { P, beres: P.filter(x => x.baca && x.latih).length, awal: m.awal || null, akhir: m.akhir || null, ulang: m.ulang || null, soal: d?.[`isi||${b.id}`] || {}, mulai: !!m.awal || P.some(x => x.baca || x.skor), terakhir: Math.max(0, m.awal?.t || 0, m.akhir?.t || 0, m.ulang?.t || 0, ...P.flatMap(x => [Number(x.baca) || 0, x.skor?.t || 0])) };
}
// Pertanyaan tiap soal latihan bawaan. Soal yang angkanya acak diwakili satu contoh.
// Contoh satu wujud soal acak. Angkanya harus berubah tiap panggilan, karena pembuat soal bisa menolak pasangan angka tertentu dan mengulang.
const contohAcak = () => { let i = 7; return (a, b) => { i = (i * 16807) % 2147483647; return a + Math.floor(i / 2147483647 * (b - a + 1)); }; };
export const kamusSoal = isi => new Map(isi.pertemuan.flatMap((p, i) => p.latihan.map(s => [s.kunci, { p: i + 1, tanya: s.pertanyaan || s.buat(contohAcak()).pertanyaan, acak: !!s.buat }])));
const cekPer = (S, r, p) => { if (!r) return null; const no = S.map((s, k) => [s, k]).filter(([s]) => s.p === p).map(([, k]) => k); return [no.filter(k => String(r.j || '')[k] === '1').length, no.length]; };
const saat = t => `${dekat(t)} ${jamTulis(t)}`;

// ─── Peta kelas: satu baris satu siswa, satu kolom satu pertemuan ───
const KETERANGAN = [['b', 'Tuntas'], ['s', 'Sebagian'], ['', 'Belum'], ['k', 'Belum dibuka']];
export function PetaKelas({ b, L, buka, store, onPilih }) {
  const sel = (x, i) => (x.P[i].baca && x.P[i].latih ? 'b' : x.P[i].baca || x.P[i].skor ? 's' : buka.P[i].boleh ? '' : 'k'), arti = { b: 'tuntas', s: 'sebagian', '': 'belum', k: 'belum dibuka' };
  return <><div className="a-peta-kelas" role="table" data-lebar={b.p.length > 8 ? '' : undefined} aria-label={`Kemajuan Bab ${b.no}`} style={{ '--n': b.p.length }}>
    <div role="row" className="a-peta-atas"><span role="columnheader">Siswa</span><span role="columnheader">Awal</span>{b.p.map((_, i) => <span role="columnheader" key={i} aria-label={`Pertemuan ${i + 1}`}>{i + 1}</span>)}<span role="columnheader">Akhir</span></div>
    {L.map(x => <button type="button" role="row" key={x.s.id} onClick={() => onPilih(x)}><span role="rowheader"><Muka nama={x.s.nama} foto={store.getPhoto(x.s.uid || x.s.id)} u={26} /><b>{depan(x.s)}</b></span><span role="cell" data-c={x.awal ? '' : 'x'}>{x.awal ? x.awal.b : '–'}</span>{x.P.map((_, i) => { const s = sel(x, i); return <span role="cell" key={i} aria-label={arti[s]}><i data-s={s}>{s === 'b' && <Ik n="cek" u={14} />}{s === 'k' && <Ik n="kunci" u={12} />}</i></span>; })}<span role="cell" data-c={x.akhir ? 'a' : 'x'}>{x.akhir ? x.akhir.b : '–'}</span></button>)}</div>
    <p className="a-legenda-peta">{KETERANGAN.map(([s, t]) => <span key={t}><i data-s={s}>{s === 'b' && <Ik n="cek" u={12} />}{s === 'k' && <Ik n="kunci" u={10} />}</i>{t}</span>)}</p></>;
}

// ─── Soal yang masih salah di banyak siswa ───
export function soalSering(L, isi) {
  const H = new Map(); L.forEach(x => Object.entries(x.soal).forEach(([k, v]) => { if (v !== 1 && v !== 2) return; const h = H.get(k) || { salah: 0, n: 0 }; h.n++; if (v === 2) h.salah++; H.set(k, h); }));
  const K = kamusSoal(isi); return [...H].map(([k, h]) => ({ k, ...h, ...K.get(k) })).filter(x => x.tanya && x.n >= 3 && x.salah / x.n >= .4).sort((x, y) => y.salah / y.n - x.salah / x.n || y.n - x.n).slice(0, 3);
}

// ─── Rincian satu siswa di satu bab ───
export function LembarSiswaBab({ s, x, b, isi, store, navigate, onProfil, onTutup }) {
  const [buka, setBuka] = useState(0), J = bukaIsi(store, b, s.jenjang), K = useMemo(() => kamusSoal(isi), [isi]), nm = depan(s), paket = (store.getTugasSemua?.() || store.getTugas()).filter(t => String(t.dariPaket || '').startsWith(b.id + '.') && t.jenjang === s.jenjang && t.status !== 'draft');
  const rinci = isi.pertemuan.map(p => { const L = p.latihan.map(q => [q.kunci, x.soal[q.kunci]]).filter(([, v]) => v); return { coba: L.length, dari: p.latihan.length, salah: L.filter(([, v]) => v === 2).map(([k]) => K.get(k)) }; });
  const lemah = x.akhir ? b.p.map((judul, i) => ({ judul, c: cekPer(isi.cekAkhir, x.akhir, i + 1) })).filter(y => y.c[0] < y.c[1]) : [];
  return <Lembar penuh judul={s.nama} ket={`Bab ${b.no}, ${b.judul}`} onTutup={onTutup}>{({ tutup }) => <>
    <div className="a-siswa-bab"><CincinIsi u={84} tebal={8} isi={x.beres / b.p.length} dalam={<b>{x.beres}/{b.p.length}</b>} /><div><h3>{!x.mulai ? 'Belum mulai' : x.beres === b.p.length ? 'Semua pertemuan tuntas' : `${x.beres} dari ${b.p.length} pertemuan tuntas`}</h3><p>{x.terakhir ? `Terakhir belajar ${saat(x.terakhir)}` : 'Belum pernah membuka bab ini'}</p></div></div>
    {(x.awal || x.akhir) && <div className="a-naik-cek"><div><span>Cek awal</span><Lajur isi={x.awal ? x.awal.b / x.awal.n : 0} w="var(--tinta-3)" /><b>{x.awal ? x.awal.b : '–'}</b></div><div><span>Cek akhir</span><Lajur isi={x.akhir ? x.akhir.b / x.akhir.n : 0} /><b>{x.akhir ? x.akhir.b : '–'}</b></div><p>{x.awal && x.akhir ? (x.akhir.b > x.awal.b ? `Naik ${x.akhir.b - x.awal.b} dari ${x.awal.n} soal.` : 'Belum naik dari cek awal.') : x.awal ? `Cek awal ${saat(x.awal.t)}, dari ${x.awal.n} soal.` : `Cek akhir ${saat(x.akhir.t)}.`}{x.ulang ? ` Diulang lagi, terbaik ${x.ulang.b}.` : ''}{lemah.length > 0 ? ` Di cek akhir masih lemah di ${lemah.map(y => y.judul.toLowerCase()).join(', ')}.` : ''}</p></div>}
    <Bagian judul="Tiap pertemuan" />{b.p.map((judul, i) => { const P = x.P[i], r = rinci[i], a = cekPer(isi.cekAwal, x.awal, i + 1), z = cekPer(isi.cekAkhir, x.akhir, i + 1), kosong = !P.baca && !P.skor, on = buka === i + 1; return <div key={judul} className={'a-pt-siswa' + (on ? ' a-buka' : '')}>
      <button type="button" aria-expanded={on} disabled={kosong && !a && !z} onClick={() => { getar(6); setBuka(on ? 0 : i + 1); }}><span className="a-tanda-pt" data-s={P.baca && P.latih ? 'b' : kosong ? (J.P[i].boleh ? '' : 'k') : 's'}>{P.baca && P.latih ? <Ik n="cek" u={18} /> : kosong && !J.P[i].boleh ? <Ik n="kunci" u={16} /> : i + 1}</span><span><b>{judul}</b><small>{kosong ? (J.P[i].boleh ? 'Belum dibuka siswa' : kapital(tulisBuka(J.P[i].kapan))) : [P.baca ? 'Materi dibaca' : 'Materi belum dibaca', P.skor ? `latihan ${P.skor.terbaik} dari ${P.skor.total}` : 'latihan belum'].join(', ')}</small></span>{!(kosong && !a && !z) && <Ik n="bawah" u={20} />}</button>
      <Lipat buka={on}><dl>{P.baca > 1 && <div><dt>Materi</dt><dd>dibaca {saat(P.baca)}</dd></div>}{P.skor && <div><dt>Latihan</dt><dd>terbaik {P.skor.terbaik} dari {P.skor.total}{P.skor.n > 1 ? `, ${P.skor.n} kali mencoba` : ''}</dd></div>}{P.skor && <div><dt>Terakhir</dt><dd>{P.skor.benar} betul, {saat(P.skor.t)}</dd></div>}{r.coba > 0 && <div><dt>Soal dicoba</dt><dd>{r.coba} dari {r.dari} soal</dd></div>}{a && <div><dt>Cek awal</dt><dd>{a[0]} dari {a[1]} betul</dd></div>}{z && <div><dt>Cek akhir</dt><dd>{z[0]} dari {z[1]} betul</dd></div>}</dl>
        {r.salah.length > 0 && <><h4>{r.salah.length} soal masih salah</h4><ul>{r.salah.map(q => <li key={q.tanya}>{rapat(q.tanya)}{q.acak && <em>angkanya berganti-ganti</em>}</li>)}</ul></>}{P.skor && !r.salah.length && r.coba > 0 && <p className="a-kecil-abu">Tidak ada soal yang tersisa salah.</p>}</Lipat></div>; })}
    {Object.values(b.lab || {}).length > 0 && <><Bagian judul="Lab 3D" />{Object.values(b.lab).map(id => { const l = cariLab(id), h = store.getLabHasil?.(id)?.[s.id]; return l && <Baris key={id} kiri={<Ubin n="lab" w="amber" />} judul={l.judul} ket={h?.tuntas ? 'Selesai' : h?.data ? `${h.data} dari ${l.data} data terisi` : 'Belum dicoba'} kanan={h?.tuntas ? <Cap i="cek">Selesai</Cap> : <span />} />; })}</>}
    {paket.length > 0 && <><Bagian judul="Tugas bab ini" />{paket.map(t => { const sub = store.getSubBy(s.id, t.id); return <Baris key={t.id} kiri={sub ? <CincinIsi u={44} isi={(sub.nilai || 0) / 100} w={sub.nilai < KKTP ? 'var(--amber)' : undefined} dalam={sub.nilai ?? '–'} /> : <Ubin n="tugas" />} judul={t.judul} ket={sub ? `Dikumpulkan ${tulisTgl(sub.submittedAt || t.createdAt, { pendek: true })}` : 'Belum mengumpulkan'} kanan={<span />} />; })}</>}
    <p className="a-kecil-abu a-dalam-baris">Semua ini latihan mandiri dan tidak masuk nilai. Pertemuan tuntas kalau materinya dibaca dan latihannya {LULUS * 10} dari 10.</p>
    <div className="a-isi-kaki a-kaki-lengket">{onProfil ? <Tmb gaya="utama lebar" onClick={() => onProfil(s)}>Buka profil {nm}</Tmb> : <Tmb gaya="utama lebar" onClick={() => { tutup(); navigate('obrolan', { id: s.id }, { dari: null }); }}>Kirim pesan ke {nm}</Tmb>}</div></>}</Lembar>;
}

// ─── Di profil siswa: semua bab yang sudah terbit untuk kelasnya ───
export function BabSiswa({ s, store, navigate }) {
  const kini = semesterKini(store), L = mapelJenjang(s.jenjang).flatMap(m => paketBab(m, s.jenjang)).map(b => cariBab(b.id)).filter(b => b.p && bukaIsi(store, b, s.jenjang).boleh).sort((x, y) => (semesterIsi(store, y) === kini) - (semesterIsi(store, x) === kini) || x.no - y.no), [D] = useProgres(store, L.length ? [s.id] : []), [pilih, setPilih] = useState(null), { isi } = useIsi(pilih?.id || null);
  if (!L.length) return null;
  return <><Bagian judul="Belajar mandiri" />{L.map(b => { const x = D && bacaMaju(D[s.id], b); return <Baris key={b.id} sela={62} kiri={<CincinIsi u={48} isi={x ? x.beres / b.p.length : 0} dalam={x ? `${x.beres}/${b.p.length}` : ''} />} judul={`Bab ${b.no}, ${b.judul}`} ket={!x ? 'Mengambil catatannya' : !x.mulai ? 'Belum mulai' : [`${x.beres} dari ${b.p.length} pertemuan tuntas`, x.awal && `cek awal ${x.awal.b}`, x.akhir && `cek akhir ${x.akhir.b}`].filter(Boolean).join(', ')} onClick={x ? () => setPilih(b) : undefined} />; })}
    {pilih && isi && D && <LembarSiswaBab s={s} b={pilih} x={bacaMaju(D[s.id], pilih)} isi={isi} store={store} navigate={navigate} onTutup={() => setPilih(null)} />}</>;
}
