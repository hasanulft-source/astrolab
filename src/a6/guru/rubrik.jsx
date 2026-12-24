// Rubrik esai: beberapa butir berisi kalimat dan poin. Dipakai saat membuat tugas dan saat mengoreksi.
import { useRef, useState } from 'react';
import { B, muncul } from '../pegas';
import { Lembar, useRangka } from '../rangka';
import { Bulat, Tmb } from '../dasar';

export const rubrikSah = R => (R || []).filter(r => String(r?.teks || '').trim() && Number(r.poin) > 0);
export const jumlahRubrik = R => rubrikSah(R).reduce((a, r) => a + Number(r.poin), 0);
export const nilaiRubrik = (R, ok) => { const S = rubrikSah(R), T = S.reduce((a, r) => a + Number(r.poin), 0); return T ? Math.round(S.reduce((a, r, i) => a + (ok.includes(i) ? Number(r.poin) : 0), 0) / T * 100) : 0; };
const CONTOH = poin => { const a = Math.max(1, Math.round(poin * .4)), b = Math.max(1, Math.round(poin * .3)); return [{ teks: 'Konsepnya tepat', poin: a }, { teks: 'Alasannya memakai data atau hukum yang benar', poin: b }, { teks: 'Kesimpulannya jelas', poin: Math.max(1, poin - a - b) }]; };

export function LembarRubrik({ soal, awal, onSimpan, onTutup }) {
  const poin = Number(soal.poin) || 10, [R, setR] = useState(() => (rubrikSah(awal).length ? rubrikSah(awal).map(r => ({ ...r })) : CONTOH(poin))), [sibuk, setSibuk] = useState(false), el = useRef(null), Rg = useRangka(), T = jumlahRubrik(R);
  const ubah = (i, x) => setR(p => p.map((r, k) => (k === i ? { ...r, ...x } : r))), tambah = () => { setR(p => [...p, { teks: '', poin: Math.max(1, poin - T) }]); requestAnimationFrame(() => { const b = el.current?.lastElementChild; if (b) { muncul([b], { dari: { y: 20, o: 0 } }); b.querySelector('input')?.focus(); } }); };
  const simpan = async tutup => { const S = rubrikSah(R); if (!S.length) { B(el.current).set({ x: 8 }).ke({ x: 0 }, 'riang'); return; } setSibuk(true); try { await onSimpan(S.map(r => ({ teks: r.teks.trim(), poin: Number(r.poin) }))); tutup(); } catch (e) { Rg.kabari('Belum tersimpan', { sub: e?.message, ikon: 'seru', w: 'karang' }); } finally { setSibuk(false); } };
  return <Lembar penuh judul="Rubrik" ket="Tulis yang harus ada di jawaban, lalu poinnya. Siswa melihat butir mana yang sudah dan belum terpenuhi." onTutup={onTutup}>{({ tutup }) => <><div className="a-sunting-rubrik" ref={el}>{R.map((r, i) => <div key={i}><input className="a-isian" value={r.teks} placeholder={`Butir ${i + 1}`} aria-label={`Butir ${i + 1}`} onChange={e => ubah(i, { teks: e.target.value })} /><input className="a-isian a-angka-kecil" inputMode="numeric" value={r.poin} aria-label={`Poin butir ${i + 1}`} onChange={e => ubah(i, { poin: e.target.value.replace(/\D/g, '').slice(0, 3) })} /><Bulat n="tutup" u={19} label={`Hapus butir ${i + 1}`} disabled={R.length < 2} onClick={() => setR(p => p.filter((_, k) => k !== i))} /></div>)}</div>
    <div className="a-dalam-baris"><Tmb gaya="lembut kecil" i="plus" disabled={R.length >= 8} onClick={tambah}>Tambah butir</Tmb></div><div className="a-isi-kaki"><p className="a-kecil-abu a-tengah">Jumlahnya {T} poin{T !== poin ? `. Soalnya bernilai ${poin} poin, jadi disesuaikan sendiri secara sebanding.` : '.'}</p><Tmb gaya="utama lebar" disabled={sibuk || !T} onClick={() => simpan(tutup)}>{sibuk ? 'Menyimpan' : 'Pakai rubrik ini'}</Tmb></div></>}</Lembar>;
}
