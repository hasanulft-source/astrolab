// Mengerjakan tugas. Aturan simpan otomatis, soal yang berubah, dan pengumpulannya sama dengan versi lama.
import { useEffect, useRef, useState } from 'react';
import { B, Bunyi, getar, muncul } from '../pegas';
import { Lembar, useRangka } from '../rangka';
import { Bulat, Ganti, Lajur, Senyap, Tmb, TombolTahan, jamTulis, useKini } from '../dasar';
import { Soal, adaBentuk } from '../soal/main';
import { adaIsi, isManual, nilaiTugas, sidikSoal, terjawab } from '../../utils/kuis-nilai';
import { deadlineEnd } from '../../utils/tugas';
import { fmtDl, shuffle, withTimeout } from '../../utils/helpers';
import { checkAutoBadges } from '../../components/gamification';

export const kunciSimpan = (uid, tid) => `astrolab.quiz.${uid}.${tid}`;
export function bacaSimpan(uid, tid) { try { return JSON.parse(localStorage.getItem(kunciSimpan(uid, tid)) || 'null'); } catch { return null; } }
export const jumlahSimpan = (uid, tid) => Object.values(bacaSimpan(uid, tid)?.answers || {}).filter(adaIsi).length;

export function Kuis({ user, store, tugasId, navigate }) {
  const t = store.getTugas().find(x => x.id === tugasId), R = useRangka(), kini = useKini(20000), KUNCI = kunciSimpan(user.id, tugasId);
  // Urutan soal diacak sekali lalu disimpan. Simpanan yang tidak cocok dengan soal terkini dibuang.
  const [awal] = useState(() => {
    if (!t?.soal?.length) return { soal: [], i: 0, J: {}, T: {}, fp: '', berubah: false };
    const fp = sidikSoal(t.soal), n = t.soal.length, d = bacaSimpan(user.id, tugasId), sah = o => Array.isArray(o) && o.length === n && new Set(o).size === n && o.every(i => Number.isInteger(i) && i >= 0 && i < n);
    const cocok = d && sah(d.order) && (d.fp ? d.fp === fp : true), order = cocok ? d.order : shuffle(t.soal.map((_, i) => i));
    try { localStorage.setItem(KUNCI, JSON.stringify(cocok ? { ...d, fp } : { order, fp })); } catch { /* penyimpanan penuh: tetap bisa dikerjakan */ }
    return { soal: order.map(i => ({ ...t.soal[i], _origIdx: i })), i: cocok ? Math.min(n - 1, Math.max(0, d.idx || 0)) : 0, J: cocok ? d.answers || {} : {}, T: cocok ? d.tanda || {} : {}, fp, berubah: !!(d && (d.order || d.answers) && !cocok) };
  });
  const S = awal.soal, N = S.length, [i, setI] = useState(awal.i), [arah, setArah] = useState(1), [J, setJ] = useState(awal.J), [T, setT] = useState(awal.T), [keluar, setKeluar] = useState(false), [kirim, setKirim] = useState(false), [galat, setGalat] = useState(null);
  const kunci = useRef(false), maju = useRef(null), Jr = useRef(J); Jr.current = J;
  const simpan = o => { try { localStorage.setItem(KUNCI, JSON.stringify({ ...(bacaSimpan(user.id, tugasId) || {}), ...o })); } catch { /* abaikan */ } };
  useEffect(() => { if (awal.berubah) R.kabari('Soalnya sempat diubah guru', { sub: 'Jawaban lama direset, kerjakan dari awal', ikon: 'seru', w: 'amber', lama: 7000 }); }, []);
  const sudah = t ? store.hasSub(user.id, t.id) : false;
  useEffect(() => { if (sudah && !kunci.current) { R.kabari('Tugas ini sudah terkumpul', { sub: 'Mungkin dari perangkat lain' }); navigate('tugas-detail', { tugasId }, { dari: null }); } }, [sudah]);
  if (!t || !N) return <div className="a-gulir"><div className="a-kolom" style={{ paddingTop: 80 }}><Senyap judul="Soalnya belum ada" raut="biasa"><p>Tunggu gurumu menambahkan soal.</p><Tmb gaya="lembut" onClick={() => R.kembali()} style={{ marginTop: 12 }}>Kembali</Tmb></Senyap></div></div>;

  const q = S[i], isi = k => terjawab(S[k], J[k]), nIsi = S.filter((_, k) => isi(k)).length, ringkas = i === N, belum = S.map((_, k) => k).filter(k => !isi(k));
  const ke = (n, a = Math.sign(n - i) || 1) => { setArah(a); setI(n); if (n < N) simpan({ idx: n }); };
  const jawab = (k, v) => { const dulu = terjawab(S[k], Jr.current[k]), B_ = { ...Jr.current }; if (v === undefined) delete B_[k]; else B_[k] = v; Jr.current = B_; setJ(B_); simpan({ answers: B_, idx: k }); if (!dulu && terjawab(S[k], v)) requestAnimationFrame(() => maju.current && B(maju.current).set({ s: .94 }).ke({ s: 1 }, 'lenting')); };
  const tandai = e => { const n = { ...T, [i]: !T[i] }; setT(n); simpan({ tanda: n }); B(e.currentTarget).set({ r: -26 }).ke({ r: 0 }, 'riang'); R.kabari(n[i] ? 'Soal ditandai' : 'Tanda dilepas', { ikon: 'bendera', w: 'karang', lama: 1800 }); };

  const kumpul = async tombol => {
    if (kunci.current) return; setGalat(null);
    if (store.hasSub(user.id, t.id)) { R.kabari('Tugas ini sudah terkumpul', { sub: 'Mungkin dari perangkat lain' }); return navigate('tugas-detail', { tugasId }, { dari: null }); }
    // Guru mengubah soal saat siswa sedang mengerjakan: jangan dinilai dengan soal lama
    if (awal.fp && sidikSoal(t.soal) !== awal.fp) { try { localStorage.removeItem(KUNCI); } catch { /* abaikan */ } R.kabari('Guru baru saja mengubah soalnya', { sub: 'Buka lagi tugasnya, lalu isi ulang jawabanmu', ikon: 'seru', w: 'amber', lama: 8000 }); return navigate('tugas-detail', { tugasId }, { dari: null }); }
    kunci.current = true; setKirim(true);
    const H = nilaiTugas(t, S, Jr.current, store.getSusulan(t.id, user.id)), ontime = fmtDl(t.deadline).tone !== 'bad', st = store.getStats(user.id), lb = store.getLeaderboard(user.jenjang);
    const lencana = checkAutoBadges(st, { nilai: H.nilai, ontime, poinDapat: H.poinDapat, publishedAt: t.createdAt ? new Date(t.createdAt).getTime() : 0 }, lb.length > 0 && lb[0].id === user.id, lb.slice(0, 3).some(s => s.id === user.id), store.getBadges(user.id));
    const punya = store.getBadges(user.id), dari = { exp: (st.xpBawaan || 0) + (st.poin || 0), beruntun: st.streak || 0 };
    try {
      await withTimeout(store.kumpulkanTugas({ siswaId: user.id, tugasId: t.id, nilai: H.nilai, poinDapat: H.poinDapat, correctCount: H.correctCount, total: H.total, ontime, soalResults: H.soalResults, hasEssay: H.hasEssay }, { perfect: H.nilai === 100, badges: lencana }));
      try { localStorage.removeItem(KUNCI); } catch { /* abaikan */ }
      navigate('hasil', { tugasId, H: { nilai: H.nilai, poin: H.poinDapat, benar: H.correctCount, total: H.total, ontime, lencana: lencana.filter(b => !punya.includes(b)), dari, tunggu: S.filter(isManual).length } }, { ganti: true, dari: tombol });
    } catch (e) {
      if (e?.message === 'SUDAH_TERKUMPUL') { try { localStorage.removeItem(KUNCI); } catch { /* abaikan */ } R.kabari('Tugas ini sudah tercatat'); return navigate('tugas-detail', { tugasId }, { dari: null }); }
      kunci.current = false; setKirim(false); setGalat(e?.message || 'Coba lagi sebentar.'); getar(30); Bunyi.salah(); // tidak ada yang tertulis sebagian, jadi aman diulang
    }
  };
  const pergi = () => { if (kirim) return; if (!Object.values(J).some(adaIsi)) return R.kembali(); setKeluar(true); };
  const akhir = deadlineEnd(t.deadline), sus = store.isSusulanAktif(t.id, user.id) ? new Date(store.getSusulan(t.id, user.id).deadlineBaru).getTime() : 0, batas = sus || akhir, sisa = batas - kini, poin = q && !isManual(q) ? q.type === 'sandbox' ? null : q.poin || Math.floor(t.poinMax / N) : q?.poin;
  return (
    <div className="a-kuis">
      <div className="a-kuis-atas"><Bulat n="tutup" u={24} label="Keluar" onClick={pergi} /><Lajur isi={ringkas ? 1 : (i + (isi(i) ? 1 : .35)) / N} pegas="lembut" />{ringkas ? <span className="a-bulat a-kosong" /> : <Bulat n="bendera" label="Tandai soal ini" aria-pressed={!!T[i]} style={{ color: T[i] ? 'var(--karang)' : undefined }} onClick={tandai} />}</div>
      <Ganti kunci={i} arah={arah} className="a-soal">
        {ringkas ? <Ringkas S={S} isi={isi} T={T} belum={belum} ke={ke} galat={galat} /> : <Soal key={i} q={q} j={J[i]} benih={user.id} ubah={v => jawab(i, v)} poin={poin} ke={`Soal ${i + 1} dari ${N}${sisa > 0 && sisa < 6 * 3600000 ? `, tutup ${jamTulis(batas)}` : ''}`} />}
      </Ganti>
      <div className="a-kuis-bawah">
        {ringkas ? <TombolTahan disabled={kirim} onTahan={kumpul}>{kirim ? 'Mengirim jawaban' : galat ? 'Tahan untuk mencoba lagi' : 'Tahan untuk mengumpulkan'}</TombolTahan> : <>
          {i > 0 && <button type="button" className="a-bulat a-isi-lembut" aria-label="Soal sebelumnya" style={{ width: 52, height: 52 }} onClick={() => ke(i - 1, -1)}><Ikon /></button>}
          <button type="button" ref={maju} className={`a-tmb ${isi(i) ? 'a-utama' : 'a-lembut'}`} onClick={() => ke(i + 1, 1)}>{isi(i) || !adaBentuk(q.type) ? (i === N - 1 ? 'Periksa semua' : 'Lanjut') : 'Lewati dulu'}</button></>}
      </div>
      {keluar && <Lembar judul="Keluar dulu?" ket={`${nIsi} jawabanmu tersimpan di perangkat ini. Kamu bisa lanjut ${Number.isFinite(batas) && batas ? 'sebelum tenggat' : 'kapan saja'}.`} onTutup={() => setKeluar(false)}>{({ tutup }) => <div className="a-isi-kaki"><Tmb gaya="utama lebar" onClick={() => tutup()}>Lanjut mengerjakan</Tmb><Tmb gaya="polos lebar" onClick={() => { tutup(); R.kembali(); }}>Simpan dan keluar</Tmb></div>}</Lembar>}
    </div>
  );
}
const Ikon = () => <svg className="a-ik" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>;

export function Ringkas({ S, isi, T = {}, belum, ke, galat, catatan }) {
  const el = useRef(null); useEffect(() => { muncul([...el.current.children], { dari: { s: .5, o: 0 }, pegas: 'lenting', selang: 34, tunda: 160 }); }, []);
  const nT = Object.values(T).filter(Boolean).length;
  return <><h2>{belum.length ? `${belum.length} soal belum dijawab` : 'Semua soal sudah dijawab'}</h2><div className="a-ringkas-soal" ref={el}>{S.map((_, k) => <button type="button" key={k} className={(isi(k) ? 'a-ada' : 'a-belum') + (T[k] ? ' a-ditandai' : '')} aria-label={`Soal ${k + 1}, ${isi(k) ? 'sudah dijawab' : 'belum dijawab'}${T[k] ? ', ditandai' : ''}`} onClick={() => ke(k, -1)}>{k + 1}</button>)}</div><p style={{ color: 'var(--tinta-2)' }}>{nT ? `${nT} soal kamu tandai. ` : ''}Sentuh nomornya kalau mau mengubah jawaban. {catatan || 'Setelah dikumpulkan, jawaban tidak bisa diubah lagi.'}</p>{galat && <div className="a-kotak-galat" role="alert"><b>Belum terkirim</b><p>{galat} Jawabanmu masih tersimpan.</p></div>}</>;
}
