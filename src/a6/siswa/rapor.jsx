// Rapor perkembangan siswa. Hitungannya memakai buildRapor yang sama dengan versi lama; di sini hanya cara menampilkannya.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { getDatabase, ref, get } from 'firebase/database';
import { Nilai, guling, koma } from '../pegas';
import { Baris, Gulir, KepalaPulang, Lipat, Rangka3, Senyap, Tmb, guruSaya } from '../dasar';
import { Lembar } from '../rangka';
import { Ik } from '../ikon';
import { buildRapor } from '../../utils/rapor-hitung';
import { KKTP } from '../../utils/tugas';
import { mapelJenjang, mapelSemua } from '../../utils/kelas';

const kunci = s => s.replace(/[.#$/[\]]/g, '-'), angka = v => koma(v, 1).replace(/,0$/, ''), BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

// Jejak nilai tugas dari waktu ke waktu, dengan garis batas tuntas
export function JejakNilai({ titik, w = 'var(--petrol-4)' }) {
  const el = useRef(null), [W, setW] = useState(340), H = 92, v = titik.map(t => t.nilai), min = Math.min(KKTP - 10, ...v), maks = Math.max(100, ...v), X = i => 8 + i / Math.max(1, titik.length - 1) * (W - 16), Y = n => H - 8 - (n - min) / (maks - min || 1) * (H - 18), d = 'M' + titik.map((t, i) => `${X(i).toFixed(1)} ${Y(t.nilai).toFixed(1)}`).join('L');
  useLayoutEffect(() => { const p = el.current?.querySelector('.a-jalan'); if (!p) return; const n = new Nilai(1, x => p.setAttribute('stroke-dashoffset', x)); n.ambang = .002; n.set(1); const t = setTimeout(() => n.ke(0, 'berat'), 240); return () => clearTimeout(t); }, [titik.length]);
  useLayoutEffect(() => { if (!el.current) return; const ro = new ResizeObserver(([e]) => setW(Math.max(200, Math.round(e.contentRect.width)))); ro.observe(el.current); return () => ro.disconnect(); }, [titik.length < 2]);
  if (titik.length < 2) return null; const bln = [...new Set(titik.map(t => BLN[new Date(t.t).getMonth()]))];
  return <><svg ref={el} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Nilai ${titik.length} tugas terakhir: ${v.join(', ')}`}><line x1="0" x2={W} y1={Y(KKTP)} y2={Y(KKTP)} stroke="var(--tinta-3)" strokeWidth="1.4" strokeDasharray="2 6" /><path className="a-jalan" d={d} fill="none" stroke={w} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset="1" /></svg><div className="a-bulan-rapor" aria-hidden="true">{bln.length > 1 ? bln.map(b => <span key={b}>{b}</span>) : <><span>{titik.length} tugas terakhir</span><span>garis putus: tuntas {KKTP}</span></>}</div></>;
}
export function Batang({ nama, ket, nilai, w, tunda = 0 }) {
  const el = useRef(null); useLayoutEffect(() => { if (typeof nilai !== 'number') return; const n = new Nilai(0, x => { if (el.current) el.current.style.transform = `scaleX(${Math.max(0, x)})`; }); n.ambang = .002; n.set(0); const t = setTimeout(() => n.ke(Math.min(1, nilai / 100), 'lembut'), tunda); return () => clearTimeout(t); }, [nilai]);
  return <div className="a-btg a-btg-ket"><span>{nama}{ket && <small>{ket}</small>}</span><div className="a-lajur"><i ref={el} style={{ transform: 'scaleX(0)', background: nilai < KKTP ? 'var(--amber)' : w }} /><em style={{ left: KKTP + '%' }} /></div><b>{typeof nilai === 'number' ? angka(nilai) : '–'}</b></div>;
}
function Kartu({ r, buka, setBuka, terbit, jejak, guru, navigate, anak, lalu }) {
  const angkaEl = useRef(null), w = r.mapel === 'Informatika' ? 'var(--langit)' : 'var(--petrol-4)', ada = terbit && r.terisi >= 3 && r.nilai !== null, bawah = r.komponen.filter(k => typeof k.val === 'number' && k.val < KKTP), beda = r.sts !== null && r.lanjutan !== null ? Math.round((r.lanjutan - r.sts) * 10) / 10 : null;
  useEffect(() => { if (ada) guling(angkaEl.current, r.nilai, { lama: 1000, desimal: Number.isInteger(Math.round(r.nilai * 10) / 10) ? 0 : 1 }); }, [ada, r.nilai]);
  return <section className={'a-rapor-kartu' + (buka ? ' a-buka' : '')}>
    <button type="button" className="a-rapor-atas" aria-expanded={buka} disabled={!terbit} onClick={() => setBuka(!buka)}><span><h2>{r.mapel}</h2><small>{!terbit ? `Belum diterbitkan ${guru}` : ada ? `${r.nilai >= KKTP ? 'Tuntas' : 'Belum tuntas'}, ${r.terisi} dari 6 komponen terisi` : `Baru ${r.terisi} dari 6 komponen yang dinilai`}</small></span><span className="a-n" ref={angkaEl}>{ada ? '' : '–'}</span></button>
    <JejakNilai titik={jejak} w={w} />
    <Lipat buka={buka && terbit}><div className="a-isi-rapor">
      {r.komponen.map((k, i) => <Batang key={k.key} nama={k.label} ket={[`bobot ${k.bobot}%`, k.det?.replace(/ · /g, ', '), k.boost > 0 && `termasuk bonus ${k.boost}`].filter(Boolean).join(', ')} nilai={k.val} w={w} tunda={i * 60} />)}
      {beda !== null && <div className="a-kotak-info" data-w={beda >= 0 ? 'petrol' : 'amber'}><Ik n={beda >= 0 ? 'naik' : 'turun'} u={20} /><p><b>{beda > 0 ? `Naik ${angka(beda)} poin dari STS.` : beda < 0 ? `Turun ${angka(-beda)} poin dari STS.` : 'Sama dengan STS.'}</b> STS {angka(r.sts)}, Asesmen Lanjutan {angka(r.lanjutan)}. Asesmen Lanjutan tidak mengubah nilai STS dan nilai rapor{anak ? '' : 'mu'}.</p></div>}
      {r.terlewat > 0 && <div className="a-kotak-info" data-w="karang"><Ik n="jam" u={20} /><p>{lalu ? <><b>{r.terlewat} tugas tidak dikerjakan</b>, jadi dihitung 0.</> : <><b>{r.terlewat} tugas lewat tenggat</b> dihitung 0 sampai {anak ? `${anak} mengerjakannya. ${anak} bisa minta susulan dari menu Tugas di akunnya.` : 'kamu mengerjakannya. Minta susulan dari menu Tugas.'}</>}</p></div>}
      {bawah.length > 0 && !lalu && <div className="a-kotak-info"><Ik n="target" u={20} /><p><b>{anak ? 'Perlu dikuatkan' : 'Kejar dulu'}: {bawah.map(k => k.label).join(', ')}.</b> {anak ? `Latihannya ada di menu Mandiri di akun ${anak}.` : `${bawah.some(k => k.key === 'tugasAstrolab') ? 'Tugas berikutnya kumpulkan tepat waktu, lalu ' : 'Untuk itu, '}latih lagi materinya di Mandiri.`}</p></div>}
      {!anak && !lalu && <div className="a-dua-tombol a-kaki-rapor">{r.terlewat > 0 && <Tmb gaya="lembut kecil" onClick={() => navigate('tugas', {}, { dari: null })}>Buka Tugas</Tmb>}<Tmb gaya="lembut kecil" onClick={() => navigate('latihan-mandiri', {}, { dari: null })}>Buka Mandiri</Tmb></div>}
    </div></Lipat>
  </section>;
}

// anak: nama panggilan, kalau yang membuka orang tuanya
export function Rapor({ user, store, navigate, anak }) {
  // Semester yang nilainya pernah terbit tetap bisa dibuka. Selama semester berjalan belum punya nilai, yang tampil semester terakhir yang sudah terbit.
  const kini = { periode: store.getActivePeriode(), jenjang: user.jenjang }, sama = (a, b) => a.periode === b.periode && a.jenjang === b.jenjang, terbitan = store.getSemesterTerbit?.() || [], S = [kini, ...terbitan.filter(x => !sama(x, kini))], [pilih, setPilih] = useState(null), [ganti, setGanti] = useState(false);
  const aktif = pilih || (terbitan.length && !terbitan.some(x => sama(x, kini)) ? S[1] : kini), { periode, jenjang } = aktif, mapels = mapelSemua(jenjang).filter(m => mapelJenjang(jenjang).includes(m) || store.isNilaiPublished(m, jenjang, periode)), [simpanan, setData] = useState(null), [buka, setBuka] = useState(() => ({ [mapels[0]]: true })), guru = guruSaya(store), kode = periode + jenjang + mapels.join(), data = simpanan?.kode === kode ? simpanan.H : null;
  useEffect(() => {
    let hidup = true; (async () => { const db = getDatabase(), H = {}; for (const m of mapels) { const k = kunci(`${user.id}_${m}_${jenjang}_${periode}`); let rec = {}, boosts = {}; try { rec = (await get(ref(db, `nilaiAkhir/${k}`))).val() || {}; } catch { /* belum ada nilai: rules menolak bacaan kunci kosong */ } try { boosts = (await get(ref(db, `nilaiBoost/${k}`))).val() || {}; } catch { /* tidak ada bonus */ } H[m] = { rec, boosts }; } if (hidup) setData({ kode, H }); })();
    return () => { hidup = false; };
  }, [user.id, kode]);
  const subs = store.getSubs(), R = data && mapels.map(m => buildRapor({ ...data[m], tugas: store.tugasSemester(m, jenjang, periode), subs, siswaId: user.id, mapel: m, jenjang, isSusulanAktif: store.isSusulanAktif, tugasAvg: store.getTugasAstrolabAvg(user.id, m, jenjang, periode), tanggalSAS: store.getTanggalSAS?.(periode) || null })), terbit = m => store.isNilaiPublished(m, jenjang, periode);
  const jejak = m => { const T = new Map(store.tugasSemester(m, jenjang, periode).map(t => [t.id, t])); return subs.filter(s => s.siswaId === user.id && typeof s.nilai === 'number' && s.submittedAt && T.has(s.tugasId) && T.get(s.tugasId).graded !== false).map(s => ({ t: +new Date(s.submittedAt), nilai: s.nilai })).sort((a, b) => a.t - b.t).slice(-12); };
  // Judulnya kabar terpenting: kenaikan dari STS, atau nilai yang paling kuat
  const naik = R?.filter(r => terbit(r.mapel) && r.sts !== null && r.lanjutan !== null && r.lanjutan > r.sts).sort((a, b) => (b.lanjutan - b.sts) - (a.lanjutan - a.sts))[0], siap = R?.filter(r => terbit(r.mapel) && r.terisi >= 3 && r.nilai !== null).sort((a, b) => b.nilai - a.nilai)[0];
  const judul = naik ? `Naik ${angka(naik.lanjutan - naik.sts)} poin di ${naik.mapel} sejak STS` : siap ? (siap.nilai >= KKTP ? `${siap.mapel} sudah tuntas` : sama(aktif, kini) ? `${siap.mapel} tinggal ${angka(KKTP - siap.nilai)} poin lagi` : `${siap.mapel} berakhir di ${angka(siap.nilai)}`) : 'Nilainya sedang dikumpulkan';
  return <Gulir><KepalaPulang judul={anak ? `Rapor ${anak}` : 'Rapor perkembangan'} />
    {!R ? <Rangka3 n={4} /> : <><div className="a-judul-besar a-rapat"><h1>{judul}</h1><p>{periode}. Batas tuntas {KKTP}.</p>{S.length > 1 && <Tmb gaya="lembut kecil" i="kalender" onClick={() => setGanti(true)}>Semester lain</Tmb>}</div>
      {R.some(r => terbit(r.mapel)) || R.some(r => jejak(r.mapel).length > 1) ? R.map(r => <Kartu key={r.mapel} r={r} terbit={terbit(r.mapel)} jejak={jejak(r.mapel)} guru={guru} navigate={navigate} anak={anak} lalu={!sama(aktif, kini)} buka={!!buka[r.mapel]} setBuka={v => setBuka({ ...buka, [r.mapel]: v })} />) : <Senyap judul="Belum ada nilai yang terbit" raut="biasa">{`Begitu ${guru} menerbitkan nilai, angkanya muncul di sini.`}</Senyap>}</>}
    {ganti && <Lembar judul="Semester" onTutup={() => setGanti(false)}>{({ tutup }) => S.map(x => <Baris key={x.periode + x.jenjang} className="a-baris-pilih" kiri={<span />} judul={x.periode} ket={sama(x, kini) ? 'Sedang berjalan' : `Kelas ${x.jenjang}`} kanan={sama(x, aktif) ? <Ik n="cek" u={22} /> : <span />} onClick={() => { setPilih(x); tutup(); }} />)}</Lembar>}
  </Gulir>;
}
