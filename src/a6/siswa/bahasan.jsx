// Pembahasan tugas yang sudah dikumpulkan. Guru memakai layar yang sama untuk membaca jawaban satu siswa (siswaId).
import { useEffect, useRef, useState } from 'react';
import { tenang } from '../pegas';
import { useRangka } from '../rangka';
import { CincinIsi, Gulir, KepalaPulang, Sekat, Senyap, Tmb, rapat, tulisTgl, useMuncul } from '../dasar';
import { Ik } from '../ikon';
import { guruSaya } from './bersama';
import { IsiBahas, Pelengkap, Uraian } from '../soal/bahas';
import { NAMA_TIPE, hasilPerSoal, isManual } from '../../utils/kuis-nilai';
import { deadlineEnd, isLewat } from '../../utils/tugas';

const TANDA = { b: ['cek', '', 'Betul'], s: ['tutup', ' a-x', 'Belum betul'], t: ['jam', ' a-t', 'Menunggu dinilai'] };
export function Bahasan({ user, store, tugasId, siswaId, navigate }) {
  const guru = user.role === 'guru', sid = guru ? siswaId : user.id, anak = guru ? store.getAllSiswa().find(x => x.id === sid) : null;
  const R = useRangka(), gulir = useRef(null), [saring, setSaring] = useState(0), t = store.getTugas().find(x => x.id === tugasId) || store.getTugasSemua?.().find(x => x.id === tugasId), sub = t && store.getSubBy(sid, t.id);
  const isi = useMuncul('b' + saring, { selang: 40, maks: 6 }), tuju = useRef(null);
  useEffect(() => { if (tuju.current === null) return; const el = gulir.current?.querySelector(`[data-soal="${tuju.current}"]`); tuju.current = null; el?.scrollIntoView({ behavior: tenang() ? 'auto' : 'smooth', block: 'start' }); });
  if (!t || !sub) return <Gulir><KepalaPulang judul="Pembahasan" /><Senyap judul={t ? (guru ? 'Belum dikumpulkan' : 'Tugas ini belum kamu kerjakan') : 'Tugasnya tidak ditemukan'} raut="biasa"><Tmb gaya="lembut" onClick={() => R.kembali()}>Kembali</Tmb></Senyap></Gulir>;
  if (!guru && !isLewat(t) && deadlineEnd(t.deadline) !== Infinity) return <Gulir><KepalaPulang judul="Pembahasan" /><Senyap judul="Dibuka sesudah tenggat" raut="biasa"><p>Supaya adil untuk teman yang belum mengerjakan.</p><Tmb gaya="lembut" onClick={() => R.kembali()}>Kembali</Tmb></Senyap></Gulir>;
  const H = hasilPerSoal(t, sub), salah = H.filter(x => x.status === 's'), tunggu = H.filter(x => x.status === 't').length, betul = H.filter(x => x.status === 'b').length, tampil = saring ? salah : H;
  const ke = i => { tuju.current = i; if (saring) setSaring(0); else setSaring(s => s); const el = gulir.current?.querySelector(`[data-soal="${i}"]`); if (!saring && el) { tuju.current = null; el.scrollIntoView({ behavior: tenang() ? 'auto' : 'smooth', block: 'start' }); } };
  return <Gulir gulirRef={gulir}>
    <KepalaPulang judul={guru ? t.judul : 'Pembahasan'} />
    <div className="a-judul-besar a-rapat"><h1>{guru ? anak?.nama || sid : t.judul}</h1></div>
    <div className="a-nilai-detail"><CincinIsi u={88} tebal={8} isi={(sub.nilai || 0) / 100} w={sub.nilai < 70 ? 'var(--amber)' : undefined} dalam={<b>{sub.nilai ?? '–'}</b>} /><div><h3>{betul} dari {H.length} soal betul</h3><p>{tunggu ? `${tunggu} soal menunggu dinilai${guru ? '' : ' ' + guruSaya(store)}. ` : ''}{sub.poinDapat || 0} poin{guru ? `, dikumpulkan ${tulisTgl(sub.submittedAt || Date.now())}` : ' untukmu'}.</p></div></div>
    <div className="a-peta-soal" role="group" aria-label="Lompat ke soal">{H.map(x => <button type="button" key={x.idx} data-s={x.status} aria-label={`Soal ${x.idx + 1}, ${TANDA[x.status][2].toLowerCase()}`} onClick={() => ke(x.idx)}>{x.idx + 1}</button>)}</div>
    {salah.length > 0 && <div className="a-dalam-sekat"><Sekat nama="Saring pembahasan" isi={['Semua', `Yang belum betul, ${salah.length}`]} nilai={saring} ubah={setSaring} /></div>}
    <div ref={isi}>{tampil.map(({ soal: q, idx, r, lanjut, status }) => { const [ik, k, nama] = TANDA[status]; return <article className="a-bahas" key={idx} data-soal={idx}>
      <span className={'a-tanda' + k} aria-label={nama}><Ik n={ik} u={18} /></span>
      <div><small className="a-ke">Soal {idx + 1}{isManual(q) ? `, ${NAMA_TIPE[q.type].toLowerCase()}${r?.statusNilai === 'dinilai' ? ` ${r.nilaiEssay} dari 100` : ''}` : ''}</small><h3>{rapat(q.pertanyaan || q.soal)}</h3><Pelengkap q={q} /><IsiBahas soal={q} r={r} lanjut={lanjut} milik={guru ? 'Jawabannya' : undefined} /><Uraian>{q.pembahasan}</Uraian></div>
    </article>; })}</div>
    {guru ? tunggu > 0 && <div className="a-isi-kaki"><Tmb gaya="utama lebar" onClick={() => navigate('nilai-esai', { tugasId: t.id }, { dari: null })}>Nilai esainya</Tmb></div> : <div className="a-isi-kaki"><Tmb gaya="lembut lebar" i="mandiri" onClick={() => navigate('latihan-mandiri', {}, { dari: null })}>Latihan soal yang mirip</Tmb></div>}
  </Gulir>;
}
