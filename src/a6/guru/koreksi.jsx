// Koreksi esai: jawaban ditumpuk seperti kertas. Centang rubriknya, cap nilainya, lalu kertas berikutnya naik.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { B, Bunyi, getar, lempar, seret, tenang } from '../pegas';
import { Lembar, useLayar, useLebar, useRangka } from '../rangka';
import { Bagian, Baris, Bulat, CincinIsi, Kepala, KepalaPulang, Muka, Senyap, Tmb, Tulisan, kapital } from '../dasar';
import { Ik } from '../ikon';
import { labelRefleksi } from '../soal/main';
import { Pelengkap, Uraian } from '../soal/bahas';
import { LembarRubrik, nilaiRubrik, rubrikSah } from './rubrik';
import { daftarSoal, depan, lamaHari, tKe } from './bersama';
import { withTimeout } from '../../utils/helpers';

const CEPAT = [0, 50, 70, 85, 100], norma = x => String(x || '').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
// Satu antrean = satu soal di satu tugas. Jawaban yang soalnya sudah dihapus tetap bisa dinilai.
export function antreanEsai(store, tugasId) {
  const T = (tugasId ? store.getTugasSemua || store.getTugas : store.getTugas)().filter(t => !tugasId || t.id === tugasId), subs = store.getSubs(), akun = new Map(store.getAllSiswa().map(s => [s.id, s])), G = [];
  T.forEach(t => {
    const S = subs.filter(x => x.tugasId === t.id); if (!S.length) return; const kenal = new Set(), taruh = (id, q, i, js) => { const b = js.filter(j => j.belum); G.push({ id, t, q, i, js, belum: b.length, t0: Math.min(...(b.length ? b : js).map(j => tKe(j.sub.submittedAt))) }); };
    const buat = (sub, r, q, kunci) => ({ key: `${sub.id}|${kunci}`, sub, r, siswa: akun.get(sub.siswaId) || { id: sub.siswaId, nama: sub.siswaId }, belum: r.statusNilai === 'perlu_dinilai', teks: q.type === 'refleksi' ? ['k1', 'k2', 'k3', 'k4'].map(k => r.jawabanRefleksi?.[k] || '').join(' | ') : r.jawabanEssay || '' });
    daftarSoal(t).forEach((q, i) => { if (q?.type !== 'essay' && q?.type !== 'refleksi') return; const js = S.map(sub => { const r = (sub.soalResults || []).find(x => (x.soalId && x.soalId === q.id) || (!x.soalId && x.origIdx === i)); if (!r?.statusNilai) return null; kenal.add(r); return buat(sub, r, q, q.id || i); }).filter(Boolean); if (js.length) taruh(`${t.id}|${q.id || i}`, q, i, js); });
    const yatim = S.flatMap(sub => (sub.soalResults || []).filter(r => r.statusNilai && !kenal.has(r)).map(r => buat(sub, r, { type: r.jawabanRefleksi ? 'refleksi' : 'essay' }, 'y' + r.origIdx))); if (yatim.length) taruh(`${t.id}|yatim`, { type: yatim[0].r.jawabanRefleksi ? 'refleksi' : 'essay', pertanyaan: 'Soal ini sudah dihapus atau diganti sesudah siswa mengumpulkan. Jawabannya tetap tersimpan.', yatim: true, poin: yatim[0].r.poinSoal }, -1, yatim);
  });
  return G.sort((a, b) => (b.belum > 0) - (a.belum > 0) || a.t0 - b.t0);
}
export const jumlahKoreksi = store => store.getSubs().reduce((n, s) => n + (s.soalResults || []).filter(r => r.statusNilai === 'perlu_dinilai').length, 0);

// Kata kunci dari guru ditandai di jawaban siswa, supaya mata langsung ke sana
function Sorot({ teks, kunci }) {
  const K = String(kunci || '').split(/[,;\n]/).map(x => x.trim()).filter(x => x.length > 2); if (!K.length) return <Tulisan>{teks}</Tulisan>;
  const re = new RegExp(`(${K.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'giu'); return <p className="a-tulisan-panjang">{String(teks).split(re).map((x, i) => (i % 2 ? <mark key={i}>{x}</mark> : x))}</p>;
}
export const IsiJawaban = ({ q, r }) => (q.type === 'refleksi' ? <div className="a-refleksi-baca">{['k1', 'k2', 'k3', 'k4'].map((k, i) => <div key={k}><small>{labelRefleksi(q, i)}</small><p>{r.jawabanRefleksi?.[k] || <em>Kosong</em>}</p></div>)}</div> : String(r.jawabanEssay || '').trim() ? <Sorot teks={r.jawabanEssay} kunci={q.kataKunci} /> : <p className="a-kosong-jawab">Tidak dijawab</p>);

function Kertas({ k, q, urut, pergi, store, onLempar, onNanti, onHabis }) {
  const el = useRef(null), cap = useRef(null), P = useRef({}); P.current = { urut, pergi, onLempar, onNanti };
  useLayoutEffect(() => { if (tenang()) return; B(el.current).set({ y: 60, s: .85, o: 0 }); }, []);
  useLayoutEffect(() => { if (pergi) return; el.current.style.zIndex = 10 - urut; B(el.current).ke({ x: 0, r: 0, y: urut * 14, s: 1 - urut * .045, o: urut > 2 ? 0 : 1 }, 'lenting'); }, [urut, !!pergi]);
  useEffect(() => { // dicap dulu, baru kertasnya pergi
    if (!pergi) return; el.current.style.zIndex = 20; if (tenang()) return void onHabis(); if (cap.current) B(cap.current).set({ s: 2.6, o: 0 }).ke({ s: 1, o: 1 }, 'riang'); getar(14); Bunyi.ketuk(); const a = pergi.arah || 1, t = setTimeout(() => B(el.current).ke({ x: a * (el.current.offsetWidth + 200), r: a * 16 }, 'lembut', { x: pergi.v || a * 600 }).then(onHabis), pergi.nilai === undefined ? 0 : 330); return () => clearTimeout(t);
  }, [!!pergi]);
  useEffect(() => seret(el.current, { sumbu: 'x', akar: el.current.parentElement, mulai: () => P.current.urut === 0 && !P.current.pergi, gerak: g => B(el.current).set({ x: g.dx, r: g.dx * .035 }), lepas: g => { const x = g.dx + lempar(g.vx) * .6, balik = () => B(el.current).ke({ x: 0, r: 0 }, 'lenting', { x: g.vx }); if (!g.batal && x > 150) { if (P.current.onLempar(g.vx) === false) balik(); } else if (!g.batal && x < -150) { if (P.current.onNanti(g.vx) === false) balik(); } else balik(); } }), []);
  const S = k.js.map(j => j.siswa);
  return <article className={'a-esai' + (pergi ? ' a-pergi' : '')} ref={el} inert={urut > 0 || !!pergi} aria-label={`Jawaban ${S.map(depan).join(', ')}`}><div className="a-siapa">{S.length === 1 ? <><Muka nama={S[0].nama} foto={store.getPhoto(S[0].uid || S[0].id)} u={42} /><span>{S[0].nama}<small>{kapital(lamaHari(tKe(k.js[0].sub.submittedAt)))}</small></span></> : <><span className="a-tumpuk-muka">{S.slice(0, 3).map(s => <Muka key={s.id} nama={s.nama} foto={store.getPhoto(s.uid || s.id)} u={38} />)}</span><span>{S.length} siswa menjawab sama<small>{S.map(depan).join(', ')}</small></span></>}</div><div className="a-esai-isi"><IsiJawaban q={q} r={k.js[0].r} /></div>{pergi?.nilai !== undefined && <span className="a-cap-nilai" ref={cap}>{pergi.nilai}</span>}</article>;
}

// Rubrik kalau ada, kalau tidak nilai 0 sampai 100
function Penilaian({ q, rubrik, cek, setCek, nilai, setNilai, onRubrik }) {
  const n = useRef(null), T = rubrik.reduce((a, r) => a + Number(r.poin), 0), dapat = rubrik.reduce((a, r, i) => a + (cek.includes(i) ? Number(r.poin) : 0), 0), tampil = rubrik.length ? dapat : nilai ?? 0, lalu = useRef(tampil);
  useLayoutEffect(() => { if (lalu.current === tampil) return; const naik = tampil > lalu.current; lalu.current = tampil; if (!tenang()) B(n.current).set({ y: naik ? 24 : -24, o: 0 }).ke({ y: 0, o: 1 }, 'lenting'); }, [tampil]);
  return <><div className="a-bagian a-bagian-skor"><h2>{rubrik.length ? 'Rubrik' : 'Nilai'}</h2><span className="a-skor-esai"><b ref={n} className={!rubrik.length && nilai === null ? 'a-belum-nilai' : ''}>{tampil}</b><span>dari {rubrik.length ? T : 100}</span></span></div>
    {rubrik.length ? <div className="a-rubrik">{rubrik.map((r, i) => <button type="button" key={i} aria-pressed={cek.includes(i)} className={cek.includes(i) ? 'a-sudah' : ''} onClick={() => { getar(8); setCek(cek.includes(i) ? cek.filter(x => x !== i) : [...cek, i].sort((a, b) => a - b)); }}><span className="a-kotak-cek"><Ik n="cek" u={18} /></span><span>{r.teks}</span><b>{r.poin}</b></button>)}</div>
      : <><div className="a-nilai-cepat">{CEPAT.map(v => <button type="button" key={v} aria-pressed={nilai === v} onClick={() => { getar(8); setNilai(v); }}>{v}</button>)}</div><div className="a-dalam-baris" style={{ paddingTop: 4 }}><input type="range" className="a-geser-teks" data-tahan="" min="0" max="100" step="5" value={nilai ?? 0} aria-label="Nilai" style={{ '--isi': (nilai ?? 0) / 100 }} onChange={e => { getar(4); Bunyi.tik(); setNilai(+e.target.value); }} /></div></>}
    {!q.yatim && <button type="button" className="a-tautan-kecil" onClick={onRubrik}>{rubrik.length ? 'Ubah rubrik' : 'Pakai rubrik untuk soal ini'}</button>}</>;
}

export function Koreksi({ store, navigate, tugasId }) {
  const R = useRangka(), { dorong } = useLayar(), lebar = useLebar(), G = antreanEsai(store, tugasId), [pilih, setPilih] = useState(null), [sudah, setSudah] = useState(() => new Set()), [ulang, setUlang] = useState([]), [nanti, setNanti] = useState([]), [pergi, setPergi] = useState([]), [cek, setCek] = useState([]), [nilai, setNilai] = useState(null), [komentar, setKomentar] = useState(''), [tulisKomentar, setTulis] = useState(false), [rub, setRub] = useState(false), [soalPenuh, setSoalPenuh] = useState(false), [terakhir, setTerakhir] = useState(null), [ubahNilai, setUbahNilai] = useState(null);
  const sisaDari = g => g.js.filter(j => (j.belum && !sudah.has(j.key)) || ulang.includes(j.key)), g = G.find(x => x.id === pilih) || G.find(x => sisaDari(x).length) || G[0], total = G.reduce((a, x) => a + sisaDari(x).length, 0), rubrik = g ? rubrikSah(g.q.rubrik) : [];
  // Jawaban yang sama persis dinilai sekali untuk semuanya
  const K = useMemo(() => { if (!g) return []; const S = sisaDari(g), H = new Map(); S.forEach(j => { const k = ulang.includes(j.key) ? j.key : norma(j.teks) || '__kosong'; H.set(k, [...(H.get(k) || []), j]); }); return [...H.entries()].map(([k, js]) => ({ key: g.id + k, js })).sort((a, b) => ulang.includes(b.js[0].key) - ulang.includes(a.js[0].key) || nanti.indexOf(a.key) - nanti.indexOf(b.key) || b.js.length - a.js.length || tKe(a.js[0].sub.submittedAt) - tKe(b.js[0].sub.submittedAt)); }, [g?.id, g?.js.map(j => j.key + j.belum).join(), sudah, ulang, nanti]);
  const tumpuk = useRef(null); useLayoutEffect(() => { const t = tumpuk.current, a = t?.querySelector('.a-esai:not(.a-pergi):not([inert])'); if (!a) return; const s = a.querySelector('.a-siapa').offsetHeight + 8 + 36 + [...a.querySelector('.a-esai-isi').children].reduce((n, x) => n + x.offsetHeight, 0); t.style.setProperty('--t', Math.round(Math.max(150, Math.min(lebar ? 420 : 300, s))) + 'px'); }, [K[0]?.key, lebar]);
  const atas = K[0], bersih = () => { setCek([]); setNilai(null); setKomentar(''); setTulis(false); }; useEffect(bersih, [g?.id]);
  const terisi = rubrik.length ? cek.length > 0 : nilai !== null, angkaNilai = rubrik.length ? nilaiRubrik(rubrik, cek) : nilai ?? 0;
  // Kertas berikutnya selalu terlihat, walau tombol simpannya jauh di bawah
  const lihatTumpukan = () => { const t = tumpuk.current, s = t?.closest('.a-gulir'); if (!s) return; const d = t.getBoundingClientRect().top - s.getBoundingClientRect().top; if (d < 70) s.scrollTo({ top: Math.max(0, s.scrollTop + d - 150), behavior: tenang() ? 'auto' : 'smooth' }); };
  const simpan = (v = 0, dariGeser = false) => {
    if (!atas || (dariGeser && !terisi)) { if (dariGeser) { R.kabari(rubrik.length ? 'Centang rubriknya dulu' : 'Pilih nilainya dulu', { ikon: 'seru', w: 'amber' }); getar(24); } return false; }
    const js = atas.js, x = angkaNilai, tulis = komentar.trim(), ok = rubrik.length ? cek : null, tampil = rubrik.length ? rubrik.reduce((a, r, i) => a + (cek.includes(i) ? Number(r.poin) : 0), 0) : x, kunci = js.map(j => j.key);
    setPergi(p => [...p, { ...atas, q: g.q, nilai: tampil, v }]); setSudah(s => new Set([...s, ...kunci])); setUlang(u => u.filter(k => !kunci.includes(k))); setTerakhir({ kartu: atas, id: g.id, cek, nilai, komentar }); bersih(); lihatTumpukan();
    withTimeout(store.nilaiJawabanManual(js.map(j => ({ subId: j.sub.id, soalId: j.r.soalId || null, origIdx: j.r.origIdx })), x, tulis, ok ? { rubrikOk: ok } : {})).catch(e => { setSudah(s => { const n = new Set(s); kunci.forEach(k => n.delete(k)); return n; }); R.kabari(`Nilai ${depan(js[0].siswa)} belum tersimpan`, { sub: e?.message || 'Kertasnya dikembalikan ke tumpukan', ikon: 'seru', w: 'karang', lama: 6000 }); });
  };
  const lewati = v => { if (K.length < 2) return false; setPergi(p => [...p, { ...atas, q: g.q, arah: -1, v, lewat: true }]); setNanti(n => [...n.filter(k => k !== atas.key), atas.key]); bersih(); };
  const kembalikan = () => { const x = terakhir; if (!x) return; setPilih(x.id); setUlang(x.kartu.js.map(j => j.key)); setTimeout(() => { setCek(x.cek); setNilai(x.nilai); setKomentar(x.komentar); }, 30); setTerakhir(null); };
  useEffect(() => { // papan ketik: angka mencentang rubrik, Enter menyimpan
    if (!lebar || !atas) return; const f = e => { if (e.target.closest?.('input:not([type=range]),textarea,[role=dialog]') || e.metaKey || e.ctrlKey) return; const n = Number(e.key); if (rubrik.length && n >= 1 && n <= rubrik.length) { e.preventDefault(); setCek(c => (c.includes(n - 1) ? c.filter(x => x !== n - 1) : [...c, n - 1].sort((a, b) => a - b))); } else if (e.key === 'Enter' && !e.target.closest?.('button')) { e.preventDefault(); simpan(); } }; window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f);
  });
  const kepala = dorong ? <KepalaPulang judul="Koreksi" /> : <Kepala judul="Koreksi" sub={total ? `${total} jawaban menunggu` : 'Tidak ada yang menunggu'} />, kelasLuar = 'a-kolom' + (lebar && g ? ' a-luas' : '');
  if (!g) return <div className="a-gulir">{kepala}<Senyap gambar="bot" judul="Tidak ada yang menunggu">Esai dan refleksi siswa muncul di sini begitu dikumpulkan.</Senyap></div>;
  const antre = G.filter(x => sisaDari(x).length || x.id === g.id), selesaiSemua = !K.length && !pergi.length, dinilai = g.js.filter(j => !j.belum && !ulang.includes(j.key)), berikut = G.find(x => x.id !== g.id && sisaDari(x).length);
  const soal = <button type="button" className="a-soal-koreksi" onClick={() => setSoalPenuh(true)}><span><small>{g.t.judul}{g.i >= 0 ? `, soal ${g.i + 1}` : ''}</small><b>{g.q.pertanyaan}</b></span><Ik n="info" u={20} /></button>;
  const tumpukan = <div className="a-tumpuk-esai" ref={tumpuk}>{K.slice(0, 4).filter(k => !pergi.some(p => p.key === k.key)).map((k, i) => <Kertas key={k.key} k={k} q={g.q} urut={i} store={store} onLempar={v => simpan(v, true)} onNanti={lewati} onHabis={() => {}} />)}{pergi.map(p => <Kertas key={p.key} k={p} q={p.q} urut={0} pergi={p} store={store} onLempar={() => false} onNanti={() => false} onHabis={() => setPergi(x => x.filter(y => y.key !== p.key))} />)}{selesaiSemua && <Beres R={R} g={g} berikut={berikut} onLanjut={() => setPilih(berikut.id)} />}</div>;
  const kontrol = atas && <><Penilaian q={g.q} rubrik={rubrik} cek={cek} setCek={setCek} nilai={nilai} setNilai={setNilai} onRubrik={() => setRub(true)} />{tulisKomentar ? <div className="a-medan" style={{ marginTop: 8 }}><textarea className="a-tulis-lembar" rows={2} autoFocus value={komentar} placeholder="Catatan untuk siswa, terlihat di pembahasannya" aria-label="Catatan untuk siswa" onChange={e => setKomentar(e.target.value)} /></div> : <button type="button" className="a-tautan-kecil" onClick={() => setTulis(true)}>Tulis catatan untuk {atas.js.length > 1 ? 'mereka' : depan(atas.js[0].siswa)}</button>}<div className={'a-kaki-koreksi' + (dorong || lebar ? '' : ' a-di-tab')}><Bulat n="ulang" className="a-isi-lembut a-52" label="Ubah yang tadi" disabled={!terakhir} onClick={kembalikan} /><Tmb gaya="utama" disabled={!terisi && !rubrik.length} onClick={() => simpan()}>{terisi ? (K.length > 1 ? 'Simpan, lanjut' : 'Simpan') : rubrik.length ? 'Tidak ada yang terpenuhi' : 'Pilih nilainya'}</Tmb><Bulat n="panah" className="a-isi-lembut a-52" label="Nanti saja" disabled={K.length < 2} onClick={() => lewati(-600)} /></div></>;
  const daftar = dinilai.length > 0 && <><Bagian judul={`Sudah dinilai, ${dinilai.length}`} />{[...dinilai].sort((a, b) => a.siswa.nama.localeCompare(b.siswa.nama, 'id')).map(j => <Baris key={j.key} sela={58} kiri={<Muka nama={j.siswa.nama} foto={store.getPhoto(j.siswa.uid || j.siswa.id)} u={44} />} judul={j.siswa.nama} ket={j.r.komentarGuru || (j.teks ? String(j.teks).slice(0, 60) : 'Tidak dijawab')} kanan={<CincinIsi u={42} isi={(j.r.nilaiEssay || 0) / 100} w={j.r.nilaiEssay < 60 ? 'var(--amber)' : undefined} dalam={j.r.nilaiEssay} />} onClick={() => setUbahNilai(j)} />)}</>;
  return <div className="a-gulir">{kepala}<div className={kelasLuar}>
    {antre.length > 1 && <div className="a-antre" role="tablist" aria-label="Antrean koreksi">{antre.map(x => <button type="button" role="tab" key={x.id} aria-selected={x.id === g.id} onClick={() => setPilih(x.id)}><span>{x.t.judul}</span><b>{sisaDari(x).length || <Ik n="cek" u={16} />}</b></button>)}</div>}
    {lebar ? <div className="a-dua-kolom"><div>{soal}{tumpukan}{!atas && daftar}</div><div>{kontrol}{atas && daftar}</div></div> : <>{soal}{tumpukan}{kontrol}{daftar}</>}
    {!total && !atas && <div className="a-dalam-baris"><Tmb gaya="lembut lebar" onClick={() => navigate('tugas-guru')}>Lihat semua tugas</Tmb></div>}
  </div>
    {soalPenuh && <Lembar judul={g.i >= 0 ? `Soal ${g.i + 1}` : 'Soal'} ket={`${g.t.judul}, kelas ${g.t.jenjang}`} onTutup={() => setSoalPenuh(false)}><div className="a-baca-soal"><Tulisan>{g.q.pertanyaan}</Tulisan><Pelengkap q={g.q} />{g.q.kataKunci && <p><b>Kata kunci.</b> {g.q.kataKunci}. Kata-kata ini ditandai di jawaban siswa.</p>}{g.q.panduanNilai && <p><b>Panduan.</b> {g.q.panduanNilai}</p>}{g.q.pembahasan && <><h3>Pembahasan</h3><Uraian>{g.q.pembahasan}</Uraian></>}<p className="a-kecil-abu">Nilai 60 ke atas dihitung benar.</p></div></Lembar>}
    {rub && <LembarRubrik soal={g.q} awal={g.q.rubrik} onTutup={() => setRub(false)} onSimpan={async r => { await withTimeout(store.simpanRubrik(g.t.id, g.i, g.q.id, r)); setCek([]); R.kabari('Rubrik dipakai', { sub: 'Semua jawaban soal ini dinilai dengan ukuran yang sama', ikon: 'centang' }); }} />}
    {ubahNilai && <UbahNilai j={ubahNilai} g={g} rubrik={rubrik} store={store} onTutup={() => setUbahNilai(null)} />}
  </div>;
}
function Beres({ R, g, berikut, onLanjut }) { const el = useRef(null); useEffect(() => { if (!tenang()) { B(el.current).set({ s: .7, o: 0 }).ke({ s: 1, o: 1 }, 'riang'); R.serpih(R.W / 2, R.H * .4, 34); } }, []); return <div ref={el}><Senyap gambar="bot" l={120} judul={g.js.length > 1 ? `${g.js.length} jawaban selesai` : 'Selesai'}><p>Nilainya sudah masuk dan siswa bisa melihatnya.</p>{berikut && <Tmb gaya="utama" onClick={onLanjut} style={{ marginTop: 10 }}>Lanjut ke {berikut.t.id === g.t.id ? `soal ${berikut.i + 1}` : berikut.t.judul}</Tmb>}</Senyap></div>; }
function UbahNilai({ j, g, rubrik, store, onTutup }) {
  const R = useRangka(), [cek, setCek] = useState(j.r.rubrikOk || []), [nilai, setNilai] = useState(j.r.nilaiEssay ?? null), [k, setK] = useState(j.r.komentarGuru || ''), [sibuk, setSibuk] = useState(false), pakai = rubrik.length > 0 && Array.isArray(j.r.rubrikOk) ? rubrik : [];
  const simpan = async tutup => { setSibuk(true); try { await withTimeout(store.nilaiJawabanManual([{ subId: j.sub.id, soalId: j.r.soalId || null, origIdx: j.r.origIdx }], pakai.length ? nilaiRubrik(pakai, cek) : nilai ?? 0, k.trim(), pakai.length ? { rubrikOk: cek } : {})); tutup(); R.kabari(`Nilai ${depan(j.siswa)} diubah`); } catch (e) { R.kabari('Belum tersimpan', { sub: e?.message, ikon: 'seru', w: 'karang' }); } finally { setSibuk(false); } };
  return <Lembar penuh judul={j.siswa.nama} ket={g.q.pertanyaan} onTutup={onTutup}>{({ tutup }) => <><div className="a-jawaban-lembar"><IsiJawaban q={g.q} r={j.r} /></div><Penilaian q={{ yatim: true }} rubrik={pakai} cek={cek} setCek={setCek} nilai={nilai} setNilai={setNilai} /><div className="a-medan" style={{ marginTop: 8 }}><textarea className="a-tulis-lembar" rows={2} value={k} placeholder="Catatan untuk siswa" aria-label="Catatan untuk siswa" onChange={e => setK(e.target.value)} /></div><div className="a-isi-kaki"><Tmb gaya="utama lebar" disabled={sibuk} onClick={() => simpan(tutup)}>{sibuk ? 'Menyimpan' : 'Simpan nilai baru'}</Tmb></div></>}</Lembar>;
}
