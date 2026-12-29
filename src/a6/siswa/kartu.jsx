// Kartu ingat: dibalik dengan sentuhan, dilempar ke kanan kalau sudah ingat. Yang sudah ingat muncul lagi 1, 3, 7, lalu 14 hari kemudian.
import { useEffect, useMemo, useRef, useState } from 'react';
import { B, Bunyi, Nilai, getar, lempar, muncul, seret } from '../pegas';
import { useRangka } from '../rangka';
import { KepalaPulang, Lajur, Maskot, Senyap, Tmb, rapat } from '../dasar';
import { KARTU } from '../isi/kartu';
import { cariTopik } from '../isi/topik';
import { MuatIsi } from '../bab/muat';
import { useIsi } from '../../utils/isi-bab';

const HARI = 86400000, JARAK = [1, 3, 7, 14], kunci = uid => 'a6.kartu.' + uid;
const baca = uid => { try { return JSON.parse(localStorage.getItem(kunci(uid)) || 'null') || {}; } catch { return {}; } };
export const topikKartu = (mapel, jenjang, bab, isi) => { const t = cariTopik(mapel, jenjang, bab)?.[0]; return t && (KARTU[t] || isi?.kartu) ? t : null; };
// Kartu bawaan BAB ditambahkan di belakang kartu topiknya, jadi catatan ingatan yang lama tetap cocok
const dek = (topik, isi) => [...(KARTU[topik] || []), ...(isi?.kartu || [])];
export const jumlahKartu = (topik, isi) => dek(topik, isi).length;
export function jatuhTempo(uid, topik, isi, kini = Date.now()) { const c = baca(uid)[topik] || {}; return dek(topik, isi).map((_, i) => i).filter(i => !c[i] || c[i].t <= kini); }

function Kartu({ d, i, urut, onPergi, onLepas }) {
  const el = useRef(null), balik = useRef(null), b = useRef(false), f = useRef(onPergi); f.current = onPergi; const atas = urut === 0;
  useEffect(() => { const e = el.current, o = B(e), n = new Nilai(0, x => { const b = x > 90; o.p.ry = b ? x - 180 : x; o.tulis(); if (e.dataset.sisi !== (b ? 'b' : 'd')) e.dataset.sisi = b ? 'b' : 'd'; }); // sisinya ditukar tepat saat kartu tegak, jadi tidak bergantung pada lapisan 3D peramban
    n.ambang = .1; balik.current = () => { b.current = !b.current; n.ke(b.current ? 180 : 0, 'lenting'); getar(8); Bunyi.letup(); }; o.set({ y: 90, s: .8, o: 0 });
    return seret(e, { sumbu: 'xy', akar: e.parentElement, gerak: g => o.set({ x: g.dx, y: g.dy * .5, r: g.dx * .05 }), lepas: g => { const x = g.dx + lempar(g.vx) * .7; if (Math.abs(x) > 150) f.current(x > 0, g.vx); else o.ke({ x: 0, y: 0, r: 0 }, 'lenting', { x: g.vx }); }, ketuk: () => balik.current() }); }, []);
  useEffect(() => { const o = B(el.current); if (d.pergi) { o.ke({ x: d.pergi * 560, r: d.pergi * 26, o: 0 }, 'lembut', { x: d.vx || 0 }).then(onLepas); return; } o.ke({ x: 0, r: 0, y: urut * 13, s: 1 - urut * .05, o: urut > 2 ? 0 : 1 }, 'lenting'); }, [urut, d.pergi]);
  return <div className="a-kartu-ingat" ref={el} tabIndex={atas ? 0 : -1} role="button" inert={!atas || !!d.pergi} style={{ zIndex: 20 - urut }} aria-label={`${i[0]}. Sentuh untuk membalik`} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); balik.current(); } if (e.key === 'ArrowRight') f.current(true); if (e.key === 'ArrowLeft') f.current(false); }}><div className="a-muka-kartu a-depan"><b className={i[0].length > 22 ? 'a-panjang' : ''}>{rapat(i[0])}</b><small>Sentuh untuk membalik</small></div><div className="a-muka-kartu a-balik"><span>{rapat(i[1])}</span></div></div>;
}
export function KartuIngat(p) { const { isi, gagal, ulang } = useIsi(p.isi); return p.isi && !isi ? <MuatIsi gagal={gagal} ulang={ulang} judul="Kartu ingat" /> : <Dek {...p} bahan={isi} />; }
function Dek({ user, mapel, bab, tingkat, bahan }) {
  const R = useRangka(), topik = topikKartu(mapel, tingkat || user.jenjang, bab, bahan), isi = topik ? dek(topik, bahan) : [], no = useRef(0), awal = useMemo(() => { if (!topik) return []; const j = jatuhTempo(user.id, topik, bahan); return (j.length ? j : isi.map((_, i) => i)); }, [topik]), ulangSemua = topik ? !jatuhTempo(user.id, topik, bahan).length : false;
  const [tumpuk, setDek] = useState(() => awal.map(i => ({ k: ++no.current, i }))), [ingat, setIngat] = useState(0), selesai = !tumpuk.filter(d => !d.pergi).length, kotak = useRef(null);
  const pergi = (ya, vx = 0) => { const d = tumpuk.find(x => !x.pergi); if (!d) return; getar(10); Bunyi.letup();
    if (ya) { setIngat(n => n + 1); const s = baca(user.id), t = s[topik] || {}, n = Math.min(JARAK.length - 1, (t[d.i]?.n ?? -1) + 1); s[topik] = { ...t, [d.i]: { n, t: Date.now() + JARAK[n] * HARI - 4 * 3600000 } }; try { localStorage.setItem(kunci(user.id), JSON.stringify(s)); } catch { /* penyimpanan penuh */ } }
    setDek(D => [...D.map(x => (x.k === d.k ? { ...x, pergi: ya ? 1 : -1, vx } : x)), ...(ya ? [] : [{ k: ++no.current, i: d.i }])]); };
  useEffect(() => { if (selesai && awal.length) { Bunyi.naik(); R.serpih(R.W / 2, R.H * .45, 40); muncul([kotak.current?.firstElementChild].filter(Boolean), { dari: { s: .7, o: 0 }, pegas: 'riang' }); } }, [selesai]);
  if (!topik) return <div className="a-gulir"><KepalaPulang judul="Kartu ingat" /><Senyap judul="Belum ada kartu untuk bab ini" raut="biasa" /></div>;
  let u = -1; return <div className="a-gulir" data-tahan-tarik=""><KepalaPulang judul="Kartu ingat" /><div className="a-kolom a-kolom-dek"><div className="a-atas-dek"><Lajur isi={ingat / awal.length} pegas="lembut" /><p>{selesai ? `${ingat} kartu` : ulangSemua ? 'Semua sudah kamu ingat. Diulang lagi juga boleh.' : 'Sentuh untuk membalik. Lempar ke kanan kalau sudah ingat.'}</p></div>
    {selesai ? <div className="a-dek a-dek-usai" ref={kotak}><div className="a-senyap"><Maskot jenis="box_o_lompat" raut="senang" l={170} /><h3>{ingat} kartu beres</h3><p>Yang sudah kamu ingat muncul lagi beberapa hari lagi, supaya ingatannya awet.</p><Tmb gaya="utama" onClick={() => R.kembali()} style={{ marginTop: 10 }}>Selesai</Tmb></div></div>
      : <><div className="a-dek" data-tahan="">{tumpuk.map(d => { if (!d.pergi) u++; return <Kartu key={d.k} d={d} i={isi[d.i]} urut={d.pergi ? 0 : u} onPergi={pergi} onLepas={() => setDek(D => D.filter(x => x.k !== d.k))} />; })}</div><div className="a-dek-kaki"><Tmb gaya="lembut" onClick={() => pergi(false)}>Ulangi nanti</Tmb><Tmb gaya="utama" onClick={() => pergi(true)}>Sudah ingat</Tmb></div></>}
  </div></div>;
}
