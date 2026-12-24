// Membuka satu materi: halaman bacaan yang bisa digeser dan diperbesar, video, atau halaman web. Dipakai siswa dan guru.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { B, Bunyi, Nilai, getar, jepit, karet, lempar, seret, tenang } from '../pegas';
import { useRangka } from '../rangka';
import { Bagian, Baris, Bulat, Cap, CincinIsi, KepalaPulang, Senyap, Tmb, Ubin } from '../dasar';
import { Ik } from '../ikon';
import { FotoPenuh } from '../soal/main';
import { JENIS, ketMateri } from '../siswa/mandiri';
import { unduhPdf } from '../../utils/pdf';

// Selesai dihitung dari lamanya materi terbuka. Guru bisa mengatur lama minimal dan selesai otomatis.
function useSelesai(store, user, m) {
  const lama = Math.max(1, Math.round(Number(m.watchSeconds) > 0 ? Number(m.watchSeconds) : 30)), siswa = user.role === 'siswa', selesai = siswa && store.isMateriDone(m.id), [sisa, setSisa] = useState(lama), S = useRef(store); S.current = store;
  useEffect(() => { if (!siswa || selesai) return; const t = setInterval(() => { if (!document.hidden) setSisa(x => Math.max(0, x - 1)); }, 1000); return () => clearInterval(t); }, [siswa, selesai]);
  useEffect(() => { if (siswa && m.autoDone && !selesai && sisa <= 0) S.current.markMateriDone(m.id).catch(() => {}); }, [sisa, selesai]);
  return { siswa, selesai, sisa, lama, otomatis: !!m.autoDone, tandai: () => S.current.markMateriDone(m.id) };
}
function TombolSelesai({ s, teks }) {
  const R = useRangka(), [sibuk, setSibuk] = useState(false), lalu = useRef(s.selesai), el = useRef(null); useEffect(() => { if (s.selesai && !lalu.current) { getar([10, 30, 10]); Bunyi.benar(); R.rayakanDi(el.current, 20, .8); } lalu.current = s.selesai; }, [s.selesai]);
  if (!s.siswa) return null; if (s.selesai) return <span className="a-sudah-selesai" ref={el}><Ik n="centang" u={22} />Sudah selesai</span>;
  const w = <CincinIsi u={34} tebal={4} isi={1 - s.sisa / s.lama} w="var(--amber)" dalam={<small>{s.sisa || ''}</small>} />;
  if (s.otomatis) return <span className="a-sudah-selesai a-tunggu" ref={el}>{w}{s.sisa ? `Selesai sendiri ${s.sisa} detik lagi` : 'Menyimpan'}</span>;
  return <button type="button" ref={el} className={'a-tmb ' + (s.sisa ? 'a-lembut' : 'a-utama')} disabled={!!s.sisa || sibuk} onClick={async () => { setSibuk(true); try { await s.tandai(); } catch { R.kabari('Belum tersimpan', { sub: 'Cek internetmu, lalu coba lagi', ikon: 'seru', w: 'karang' }); } finally { setSibuk(false); } }}>{s.sisa ? w : <Ik n="cek" u={20} />}{teks}</button>;
}
const Lainnya = ({ store, user, m, navigate }) => { const L = store.getMateriList().filter(x => x.jenjang === m.jenjang && x.mapel === m.mapel && x.bab === m.bab && x.id !== m.id && x.tipe !== 'lab').sort((a, b) => (a.urutan || 0) - (b.urutan || 0)); return L.length ? <><Bagian judul="Lainnya di bab ini" />{L.map(x => <Baris key={x.id} kiri={<Ubin n={(JENIS[x.tipe || 'pdf'] || JENIS.pdf)[0]} w={(JENIS[x.tipe || 'pdf'] || JENIS.pdf)[1]} />} judul={x.judul} ket={ketMateri(x)} kanan={user.role === 'siswa' && store.isMateriDone(x.id) ? <Cap i="cek">Selesai</Cap> : undefined} onClick={() => navigate('materi', { materiId: x.id }, { ganti: true, dari: null })} />)}</> : null; };

// ─── Bacaan ───
function Bacaan({ m, store, user, navigate, s }) {
  const R = useRangka(), [hal, setHal] = useState(null), [i, setI] = useState(0), [zoom, setZoom] = useState(false), [unduh, setUnduh] = useState(''), pita = useRef(null), wadah = useRef(null), n = useRef(null), I = useRef(0), N = hal?.length || 0; I.current = i;
  useEffect(() => { let hidup = true; store.loadMateriPages(m.id, m.createdAt).then(p => { if (hidup) setHal(p ? Object.values(p).filter(Boolean) : []); }).catch(() => { if (hidup) setHal([]); }); return () => { hidup = false; }; }, [m.id]);
  const W = () => wadah.current?.offsetWidth || 1, ke = (k, v = 0) => { const x = jepit(k, 0, N - 1); if (x !== I.current) { getar(5); Bunyi.tik(); } setI(x); n.current?.ke(x, 'cepat', v); };
  useLayoutEffect(() => { if (!N) return; const x = n.current = new Nilai(0, v => { if (pita.current) pita.current.style.transform = `translate3d(${(-v * W()).toFixed(1)}px,0,0)`; }); x.ambang = .0008; x.set(0); const ro = new ResizeObserver(() => x.set(I.current)); ro.observe(wadah.current); let x0 = 0;
    const lepas = seret(wadah.current, { sumbu: 'x', akar: wadah.current, saring: e => e.clientX - wadah.current.getBoundingClientRect().left > 34, mulai: () => { x0 = x.x; }, gerak: g => { let v = x0 - g.dx / W(); if (v < 0) v = -karet(-v * W(), 80) / W(); if (v > N - 1) v = N - 1 + karet((v - N + 1) * W(), 80) / W(); x.set(v); }, lepas: g => { const d = -(g.dx + lempar(g.vx) * .35) / W(); ke(Math.round(x0) + (Math.abs(d) > .26 ? Math.sign(d) : 0), -g.vx / W()); }, ketuk: () => setZoom(true) }); return () => { lepas(); ro.disconnect(); }; }, [N]);
  useEffect(() => { const f = e => { if (e.target.closest?.('input,textarea')) return; if (e.key === 'ArrowRight') ke(I.current + 1); if (e.key === 'ArrowLeft') ke(I.current - 1); }; window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f); }, [N]);
  const ambil = async () => { if (unduh) return; try { setUnduh('Menyiapkan'); await unduhPdf(hal, m.judul, (a, b) => setUnduh(`${a} dari ${b}`)); R.kabari('PDF sudah diunduh', { ikon: 'unduh' }); } catch (e) { R.kabari('Belum bisa mengunduh', { sub: e?.message || 'Cek internetmu, lalu coba lagi', ikon: 'seru', w: 'karang' }); } finally { setUnduh(''); } };
  return <><div className="a-gulir a-ada-kaki" data-tahan-tarik=""><KepalaPulang judul={m.judul} kanan={<Bulat n={unduh ? 'jam' : 'unduh'} label={unduh || 'Unduh PDF'} disabled={!N || !!unduh} onClick={ambil} />} /><div className="a-kolom">
    {!hal ? <div className="a-halaman a-muat"><i className="a-rangka" /><p>Mengambil halamannya</p></div> : !N ? <Senyap judul="Materinya kosong" raut="sedih">Coba tutup lalu buka lagi. Kalau tetap kosong, beri tahu gurumu.</Senyap> : <><div className="a-halaman" ref={wadah} data-tahan=""><div className="a-pita-halaman" ref={pita}>{hal.map((src, k) => <div key={k}>{Math.abs(k - i) <= 2 && <img src={src} alt={`Halaman ${k + 1}`} draggable="false" />}</div>)}</div>{i > 0 && <button type="button" className="a-bulat a-kaca a-kiri" aria-label="Halaman sebelumnya" onClick={() => ke(i - 1)}><Ik n="kembali" u={22} /></button>}{i < N - 1 && <button type="button" className="a-bulat a-kaca a-kanan" aria-label="Halaman berikutnya" onClick={() => ke(i + 1)}><Ik n="kanan" u={22} /></button>}</div>
      {N > 1 && <div className="a-geser-halaman"><input type="range" className="a-geser-teks" data-tahan="" min="0" max={N - 1} step="1" value={i} aria-label="Pilih halaman" style={{ '--isi': i / (N - 1) }} onChange={e => ke(+e.target.value)} /><span>{i + 1} dari {N}</span></div>}<p className="a-petunjuk-soal a-tengah">Ketuk halamannya untuk memperbesar.</p></>}
    <Lainnya store={store} user={user} m={m} navigate={navigate} /></div></div>
    {s.siswa && <div className="a-kaki"><div className="a-kolom">{i >= N - 1 || s.selesai ? <TombolSelesai s={s} teks="Tandai selesai" /> : <Tmb gaya="lembut" onClick={() => ke(i + 1)}>Halaman berikutnya</Tmb>}</div></div>}{zoom && <FotoPenuh src={hal[i]} alt={`Halaman ${i + 1}`} onTutup={() => setZoom(false)} />}</>;
}
// ─── Video ───
function Video({ m, store, user, navigate, s }) {
  const id = m.youtubeId, S = useRef(store); S.current = store;
  useEffect(() => {
    if (!id || user.role !== 'siswa') return; let P = null, batal = false; const buat = () => { if (batal || !window.YT?.Player) return; try { P = new window.YT.Player(`yt-${id}`, { events: { onStateChange: e => { if (e.data === 0) S.current.markMateriDone(m.id).catch(() => {}); } } }); } catch { /* tombol selesai tetap bisa dipakai */ } };
    if (window.YT?.Player) buat(); else { const dulu = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = () => { try { dulu?.(); } catch { /* abaikan */ } buat(); }; if (![...document.scripts].some(x => x.src.includes('youtube.com/iframe_api'))) { const x = document.createElement('script'); x.src = 'https://www.youtube.com/iframe_api'; document.head.append(x); } }
    return () => { batal = true; try { P?.destroy?.(); } catch { /* abaikan */ } };
  }, [id]);
  return <><div className={'a-gulir' + (s.siswa ? ' a-ada-kaki' : '')}><KepalaPulang judul={m.judul} /><div className="a-kolom">{id ? <div className="a-video"><iframe id={`yt-${id}`} src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`} title={m.judul} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div> : <Senyap judul="Tautan videonya tidak dikenali" raut="sedih" />}<div className="a-judul-besar a-rapat" style={{ paddingTop: 16 }}><h1>{m.judul}</h1><p>{[m.mapel, m.bab].filter(Boolean).join(', ')}</p></div><Lainnya store={store} user={user} m={m} navigate={navigate} /></div></div>{s.siswa && <div className="a-kaki"><div className="a-kolom"><TombolSelesai s={s} teks="Selesai menonton" /></div></div>}</>;
}
// ─── Halaman web ───
function Web({ m, s }) {
  const [siap, setSiap] = useState(false), f = useRef(null); useEffect(() => { if (siap && !tenang()) B(f.current).set({ o: 0 }).ke({ o: 1 }, 'lembut'); }, [siap]);
  return <div className="a-web"><KepalaPulang judul={m.judul} kanan={<a className="a-bulat" href={m.embedUrl} target="_blank" rel="noopener noreferrer" aria-label="Buka di tab baru"><Ik n="besar" u={21} /></a>} />{m.embedUrl ? <div className="a-bingkai">{!siap && <p>Membuka halamannya</p>}<iframe ref={f} src={m.embedUrl} title={m.judul} onLoad={() => setSiap(true)} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen; web-share" allowFullScreen /></div> : <Senyap judul="Tautannya tidak dikenali" raut="sedih" />}{s.siswa && <div className="a-kaki-web"><TombolSelesai s={s} teks="Tandai selesai" /></div>}</div>;
}
export function Materi({ store, user, materiId, navigate }) { const m = store.getMateriList().find(x => x.id === materiId); return m ? <Isi key={m.id} m={m} store={store} user={user} navigate={navigate} /> : <div className="a-gulir"><KepalaPulang judul="Materi" /><Senyap judul="Materinya sudah tidak ada" raut="biasa" /></div>; }
function Isi(p) { const s = useSelesai(p.store, p.user, p.m), T = p.m.tipe === 'youtube' ? Video : p.m.tipe === 'web' ? Web : Bacaan; return <T {...p} s={s} />; }
