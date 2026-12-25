// Peringkat siswa: podium tiga Box, lalu tangga orang-orang di sekitarnya. Kenaikan sejak terakhir dibuka diputar sebagai perjalanan.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { B, Bunyi, Detak, getar, guling, kotakDi, ribu, tenang } from '../pegas';
import { Lembar, useLayar, useRangka } from '../rangka';
import { Bagian, Gulir, Kepala, Muka, Senyap, Ubin, aset, inisial, tulisTgl, warnaMuka } from '../dasar';
import { Panggung, TINGGI, siapkanGambar } from './panggung';
import { Ik } from '../ikon';
import { hitungSorotan } from '../../utils/peringkat';
import { LembarTeman, terbuka } from './profil';

const depan = n => String(n || '').trim().split(/\s+/)[0] || '?';
const nama = s => s.namaDisplay || depan(s.nama);
// Panggungnya satu kanvas. Pembuka panjang (datang satu per satu) hanya kalau tiga besarnya berganti atau harinya baru, selain itu cukup bersorak.
const INGAT = 'a6.podium', baruDatang = kunci => { const k = `${new Date().toDateString()}|${kunci}`; try { const d = JSON.parse(localStorage.getItem(INGAT) || '[]'); if (d.includes(k)) return false; localStorage.setItem(INGAT, JSON.stringify([k, ...d].slice(0, 6))); } catch { /* penyimpanan ditutup: putar yang panjang saja */ } return true; };
export function Podium({ tiga, aku, foto, onOrang }) {
  const P = useRef(null), K = useRef(null), M = useRef(null), lihat = useRef(true), suara = useRef(false), { aktif } = useLayar(), [siap, setSiap] = useState(false), [gagal, setGagal] = useState(false), urut = [tiga[1], tiga[0], tiga[2]], iAku = tiga.findIndex(s => s.id === aku), kunci = tiga.map(s => s.id).join('|'), F = tiga.map(s => foto?.(s) || null);
  useEffect(() => { let mati = false; Promise.all([siapkanGambar(aset), document.fonts?.load?.('700 40px Gabarito').catch(() => 0)]).then(([g]) => { if (mati || !K.current) return; const s = f => (...x) => { if (suara.current) f(...x); }; K.current.__p = M.current = new Panggung(K.current, g, { aku: iAku, bunyi: { ketuk: s(() => Bunyi.ketuk()), letup: s(() => Bunyi.letup()), naik: s(() => Bunyi.naik()), getar: s(getar) } }); setSiap(true); }).catch(e => { console.warn('[Peringkat]', e); if (!mati) setGagal(true); }); return () => { mati = true; M.current = null; }; }, []);
  useLayoutEffect(() => { // ukuran kanvas mengikuti lebar kolomnya
    const p = P.current; if (!p) return; const pas = () => { const w = p.clientWidth, h = p.clientHeight; if (!w || !h) return; p.style.setProperty('--k', h / TINGGI); const m = M.current; if (m) { m.ukur(w, h, Math.min(window.devicePixelRatio || 1, 2.5)); m.gambar(); } }; pas(); const ro = new ResizeObserver(pas); ro.observe(p); return () => ro.disconnect();
  }, [siap, gagal]);
  useEffect(() => { const m = M.current; if (!siap || !m) return; m.aku = iAku; let hidup = true; Promise.all(tiga.map((s, i) => m.setFoto(i, F[i], inisial(s.nama), warnaMuka(s.nama)))).then(() => { if (hidup && M.current === m) m.gambar(); }); return () => { hidup = false; }; }, [siap, kunci, F.map(f => (f ? f.length : 0)).join()]);
  useEffect(() => { // bergerak hanya selama layarnya benar-benar dilihat
    const m = M.current; if (!siap || !m || !aktif) return; if (tenang()) { m.diamkan(); return; }
    suara.current = baruDatang(kunci); if (suara.current) m.datang(); else m.sapa();
    let nyala = true, sisa = 0; const io = new IntersectionObserver(([e]) => { lihat.current = e.isIntersecting; }); io.observe(P.current);
    Detak.tambah(dt => { if (!nyala) return false; if (!lihat.current) return; sisa += dt; if (sisa < (m.ramai || m.konfeti.length ? .012 : .03)) return; m.maju(Math.min(sisa, .12)); sisa = 0; m.gambar(); }); return () => { nyala = false; io.disconnect(); lihat.current = true; };
  }, [siap, aktif, kunci]);
  const kaki = <div className="a-kaki-podium">{urut.map(s => <button type="button" key={s.id} disabled={!onOrang || s.id === aku} onClick={() => onOrang(s)}><b>{nama(s)}{s.id === aku ? ' (kamu)' : ''}</b><span>{ribu(s.poin || 0)} poin</span></button>)}</div>;
  if (gagal) return <><div className="a-podium a-polos" ref={P}><div className="a-lantai"><i /></div>{urut.map((s, i) => <span key={s.id} data-k={[1, 0, 2][i]}><Muka nama={s.nama} foto={F[[1, 0, 2][i]]} u={i === 1 ? 104 : 84} /><b>{[2, 1, 3][i]}</b></span>)}</div>{kaki}</>;
  return <><div className="a-podium" ref={P}><div className="a-lantai"><i /></div><canvas ref={K} aria-hidden="true" />{[1, 2, 0].map(i => <button type="button" key={i} className="a-tokoh" data-k={i} aria-label={`Peringkat ${i + 1}, ${tiga[i].nama}, ${ribu(tiga[i].poin || 0)} poin. Ketuk untuk merayakan`} onClick={() => { suara.current = true; M.current?.ketuk(i); }} />)}</div>{kaki}</>;
}

export const Geser = ({ n }) => (n === null || n === undefined ? null : n === 0 ? null : <span className={'a-geseran ' + (n > 0 ? 'a-naik-dia' : 'a-turun-dia')} aria-label={`${n > 0 ? 'naik' : 'turun'} ${Math.abs(n)}`}><Ik n={n > 0 ? 'naik' : 'turun'} u={14} />{Math.abs(n)}</span>);
export const BarisPeringkat = ({ s, aku, foto, geser, onClick }) => <button type="button" disabled={!onClick} className={'a-baris-rank' + (aku ? ' a-aku' : '')} onClick={onClick}><span className="a-no">{s.rank}</span><Muka nama={s.nama} foto={foto} u={40} /><span className="a-nama-rank"><b>{aku ? 'Kamu' : s.nama}</b>{(s.streak || 0) >= 3 && <small>{s.streak} tugas tepat waktu beruntun</small>}</span><Geser n={geser} /><span className="a-poin">{ribu(s.poin || 0)}</span></button>;

const T = 66;
function Tangga({ lb, aku, store, geser, onOrang }) {
  const el = useRef(null), poin = useRef(null), { aktif } = useLayar(), R = useRangka(), KUNCI = 'a6.papan.' + aku;
  const iz = lb.findIndex(s => s.id === aku), [awal] = useState(() => { try { return JSON.parse(localStorage.getItem(KUNCI) || 'null'); } catch { return null; } });
  const lama = awal && typeof awal[aku] === 'number' ? [...lb].map(s => ({ id: s.id, poin: typeof awal[s.id] === 'number' ? awal[s.id] : s.poin || 0 })).sort((a, b) => b.poin - a.poin) : null, ia = lama ? lama.findIndex(s => s.id === aku) : iz, naik = useRef(!!lama && iz < ia), sudah = useRef(false);
  const a = Math.max(0, Math.min(iz - (naik.current ? 1 : 3), lb.length - 6)), z = Math.min(lb.length, Math.max(a + 6, naik.current ? Math.min(ia + 2, iz + 7) : iz + 4)), lihat = lb.slice(a, z);
  const letak = (urutan, gerak) => { [...(el.current?.children || [])].forEach(li => { const i = Math.min(z - 1 + .001, Math.max(a, urutan(li.dataset.id))), y = (Math.round(i) - a) * T; if (gerak) B(li).ke({ y }, 'berat'); else B(li).set({ y }); }); };
  const kini = id => lb.findIndex(s => s.id === id);
  useLayoutEffect(() => { if (naik.current && !sudah.current) { const L = lihat.map(s => s.id), s = [...L].sort((x, y) => lama.findIndex(k => k.id === x) - lama.findIndex(k => k.id === y)); letak(id => a + s.indexOf(id)); } else letak(kini, sudah.current); }, [lb.map(s => s.id + s.poin).join()]);
  useEffect(() => {
    if (!aktif) return; const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(Object.fromEntries(lb.map(s => [s.id, s.poin || 0])))); } catch { /* abaikan */ } };
    if (!naik.current || sudah.current) { sudah.current = true; simpan(); return; }
    const t = setTimeout(() => { sudah.current = true; naik.current = false; simpan(); letak(kini, true); const me = el.current?.querySelector('.a-aku'); if (!me) return; guling(poin.current, lb[iz].poin || 0, { dari: awal[aku], lama: 1300 }); B(me.querySelector('.a-muka')).set({ s: 1.3 }).ke({ s: 1 }, 'riang'); getar([6, 60, 6, 60, 6]); Bunyi.naik(); setTimeout(() => { if (me.isConnected && !tenang()) { const r = kotakDi(me, R.akar.current); R.serpih(r.x + r.w / 2, r.y + 20, 24, .8); } }, 900); }, 560); return () => clearTimeout(t);
  }, [aktif, lb.map(s => s.poin).join()]);
  return <ol className="a-tangga" ref={el} style={{ height: (z - a) * T }}>{lihat.map(s => <li key={s.id} data-id={s.id} className={s.id === aku ? 'a-aku' : ''}>{s.id !== aku && !s.samar && <button type="button" className="a-tutupi" aria-label={`Lihat ${s.nama}`} onClick={() => onOrang(s)} />}<span className="a-no">{s.rank}</span><Muka nama={s.nama} foto={s.samar ? null : store.getPhoto(s.id)} u={40} /><b>{s.id === aku ? 'Kamu' : s.nama}</b><span className="a-kanan-rank"><Geser n={geser(s.id)} /><span className="a-poin" ref={s.id === aku ? poin : undefined}>{ribu(s.poin || 0)}</span></span></li>)}</ol>;
}

const IKON_SOROT = { top: ['piala', 'amber'], lonjak: ['naik', 'karang'], sempurna: ['target', 'petrol'], tepat: ['jam', 'langit'], naik: ['grafik', 'petrol'] };
export const Sorotan = ({ lb, subs, aku }) => { const S = hitungSorotan(lb, subs); return S.length ? <><Bagian judul="Sorotan kelas" />{S.filter(n => !n.siswa.samar).map(n => <div className="a-baris" key={n.key} style={{ '--sela': '58px' }}><Ubin n={IKON_SOROT[n.key][0]} w={IKON_SOROT[n.key][1]} /><span><b>{nama(n.siswa)}{n.siswa.id === aku ? ' (kamu)' : ''}</b><small>{n.label}. {n.sub}</small></span><span /></div>)}</> : null; };

export function Peringkat({ user, store }) {
  // Di luar tiga teratas, nama teman yang menyembunyikan posisinya tidak ditampilkan. Yang ditutup orang tuanya tidak tampil di peringkat berapa pun.
  const tutup = s => s.id !== user.id && ((s.rank > 3 && !terbuka(store, s.id, 'posisi')) || store.privasiOrtu?.[s.id]?.posisi === false);
  const lb = store.getLeaderboard(user.jenjang).map(s => (tutup(s) ? { ...s, nama: 'Siswa lain', namaDisplay: 'siswa di atasmu', samar: true } : s)), [teman, setTeman] = useState(null), i = lb.findIndex(s => s.id === user.id), aku = lb[i], atas = lb[i - 1], [semua, setSemua] = useState(false), snap = store.getRankSnapshot(user.jenjang) || {}, ada = Object.keys(snap).some(k => k !== '_savedAt'), geser = id => (ada ? store.getRankMovement(user.jenjang, id) : null), S = store.getSeason?.();
  return <Gulir>
    <Kepala judul="Peringkat" sub={`Kelas ${user.jenjang}, ${S?.nomor > 1 ? `Season ${S.nomor}` : 'semester ini'}`} />
    {!lb.length ? <Senyap judul="Papan ini masih kosong" raut="biasa">Peringkat muncul sesudah ada tugas yang dikumpulkan.</Senyap> : <>
      {lb.length >= 3 && <Podium tiga={lb.slice(0, 3)} aku={user.id} foto={s => (s.samar ? null : store.getPhoto(s.uid || s.id))} onOrang={setTeman} />}
      {aku && <><Bagian judul="Sekitarmu" aksi={lb.length > 6 ? 'Sepuluh besar' : undefined} onAksi={() => setSemua(true)} /><Tangga lb={lb} aku={user.id} store={store} geser={geser} onOrang={setTeman} />
        <p className="a-jarak">{atas ? `Kurang ${ribu(Math.max(1, (atas.poin || 0) - (aku.poin || 0) + 1))} poin untuk menyalip ${nama(atas)}.` : 'Kamu di posisi teratas. Pertahankan.'}{ada && snap._savedAt ? ` Panah dihitung sejak ${tulisTgl(snap._savedAt)}.` : ''}</p></>}
      <Sorotan lb={lb} subs={store.getSubs()} aku={user.id} />
    </>}
    {semua && <Lembar judul="Sepuluh besar" ket={`Kelas ${user.jenjang}. Kamu di urutan ${i + 1} dari ${lb.length}.`} onTutup={() => setSemua(false)}>{lb.slice(0, 10).map(s => <BarisPeringkat key={s.id} s={s} aku={s.id === user.id} foto={s.samar ? null : store.getPhoto(s.id)} geser={geser(s.id)} onClick={s.id === user.id || s.samar ? undefined : () => setTeman(s)} />)}{i >= 10 && <BarisPeringkat s={aku} aku foto={store.getPhoto(user.id)} geser={geser(user.id)} />}</Lembar>}
    {teman && <LembarTeman s={teman} store={store} onTutup={() => setTeman(null)} />}
  </Gulir>;
}
