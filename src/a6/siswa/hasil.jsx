// Hasil sesudah mengumpulkan: nilai berguling, EXP terbang ke tingkat, lalu perayaan kalau tingkatnya naik atau lencana baru.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { B, Bunyi, Nilai, getar, guling, jeda, jepit, kotakDi, muncul, ribu, seret, tenang } from '../pegas';
import { useLayar, useRangka } from '../rangka';
import { Maskot, Tmb, aset } from '../dasar';
import { Ik } from '../ikon';
import { apiGambar, tingkat } from './bersama';
import { TIERS, ALL_BADGES } from '../../components/gamification';
import { isLewat, kemajuanKelas } from '../../utils/tugas';

// Benda dimiringkan jari, seperti memegang pin sungguhan
export function useMiring(el, bidang) {
  useEffect(() => { const b = (bidang || el).current, e = el.current; if (!b || !e) return; return seret(b, { sumbu: 'xy', ambang: 2, akar: b, gerak: g => { const rx = jepit(-g.dy * .22, -34, 34), ry = jepit(g.dx * .28, -44, 44); B(e).set({ rx, ry }); e.parentElement?.style.setProperty('--kx', 20 + ry * 1.6 + '%'); }, lepas: () => { B(e).ke({ rx: 0, ry: 0 }, 'riang'); e.parentElement?.style.setProperty('--kx', '20%'); } }); }, []);
}
export function Naik({ L, onLanjut }) {
  const el = useRef(null), img = useRef(null), R = useRangka(), tutup = useRef(() => {});
  useLayoutEffect(() => {
    const n = el.current, bg = n.querySelector('.a-bg'), r = new Nilai(0, x => { bg.style.clipPath = `circle(${(x * 130).toFixed(1)}% at 50% 80%)`; }); r.ambang = .002; r.ke(1, 'layar'); getar([14, 50, 14, 50, 30]); Bunyi.naik(); B(img.current).set({ s: .1, r: -160, y: 240 }).ke({ s: 1, r: 0, y: 0 }, 'riang');
    const cc = n.querySelector('.a-nyala'), pu = new Nilai(0, x => { cc.style.mask = cc.style.webkitMask = x > .998 ? 'none' : `conic-gradient(#000 ${(jepit(x, 0, 1) * 360).toFixed(1)}deg, #0000 0)`; }); pu.ambang = .002; pu.set(0); const t1 = setTimeout(() => pu.ke(1, 'berat'), 260);
    muncul([...n.querySelectorAll('.a-jalur-tingkat img')], { dari: { s: .2 }, pegas: 'riang', selang: 70, tunda: 620 }); muncul([n.querySelector('h1'), n.querySelector('p'), n.querySelector('.a-tmb')], { dari: { y: 34, o: 0 }, pegas: 'lenting', selang: 90, tunda: 280 }); const t2 = setTimeout(() => R.serpih(R.W / 2, R.H * .42, 60, 1.3), 420);
    tutup.current = () => { r.ke(0, 'lembut').then(onLanjut); B(n.lastElementChild).ke({ s: .7, o: 0 }, 'cepat'); }; return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  useMiring(img);
  return <div className="a-naik" role="dialog" aria-modal="true" aria-label={`Naik ke ${L.name}`} ref={el} data-tahan=""><div className="a-bg" /><div><div className="a-lambang"><svg viewBox="-160 -160 320 320" aria-hidden="true"><circle r="146" fill="none" stroke="#ffffff29" strokeWidth="13" strokeDasharray="2.4 10.34" /><circle className="a-nyala" r="146" fill="none" stroke="#f5a524" strokeWidth="13" strokeDasharray="2.4 10.34" /></svg><img ref={img} src={L.gambar} alt="" /></div><h1>{L.name}</h1><p>Tingkat baru. EXP dan lencana ikut terus sampai kamu lulus.</p><div className="a-jalur-tingkat" role="img" aria-label={`Tingkat ${L.urut + 1} dari 5`}>{TIERS.map((t, i) => <img key={t.id} src={aset('tk_' + t.id)} alt="" className={i === L.urut ? 'a-kini' : i > L.urut ? 'a-nanti' : ''} />)}</div><Tmb gaya="utama lebar" onClick={() => tutup.current()}>Lanjut</Tmb></div></div>;
}
export function LencanaBaru({ b, onLanjut }) {
  const el = useRef(null), img = useRef(null), R = useRangka(), tutup = useRef(() => {});
  useLayoutEffect(() => { const n = el.current, bg = n.querySelector('.a-bg'), r = new Nilai(0, x => { bg.style.clipPath = `circle(${(x * 130).toFixed(1)}% at 50% 70%)`; }); r.ambang = .002; r.ke(1, 'layar'); getar([10, 40, 18]); Bunyi.naik(); B(img.current).set({ s: .2, ry: -160, y: 120 }).ke({ s: 1, ry: 0, y: 0 }, 'riang'); muncul([n.querySelector('h1'), ...n.querySelectorAll('p'), n.querySelector('.a-tmb')], { dari: { y: 34, o: 0 }, pegas: 'lenting', selang: 80, tunda: 240 }); const t = setTimeout(() => R.serpih(R.W / 2, R.H * .4, 40, 1.1), 320); tutup.current = () => { r.ke(0, 'lembut').then(onLanjut); B(n.lastElementChild).ke({ s: .7, o: 0 }, 'cepat'); }; return () => clearTimeout(t); }, []);
  useMiring(img);
  return <div className="a-naik" role="dialog" aria-modal="true" aria-label={`Lencana baru ${b.name}`} ref={el} data-tahan=""><div className="a-bg" /><div><div className="a-lambang"><img ref={img} src={aset('bd_' + b.id)} alt="" /></div><h1>{b.name}</h1><p>{b.desc}</p><p className="a-dapat-lencana">Lencana baru, +{b.poin || 0} poin</p><Tmb gaya="utama lebar" onClick={() => tutup.current()}>Simpan</Tmb></div></div>;
}

export function Hasil({ store, navigate, tugasId, H }) {
  const el = useRef(null), R = useRangka(), { aktif } = useLayar(), [rayakan, setRayakan] = useState([]), t = store.getTugas().find(x => x.id === tugasId);
  const poinLencana = (H.lencana || []).reduce((n, id) => n + (ALL_BADGES.find(b => b.id === id)?.poin || 0), 0), dari = H.dari.exp, ke = dari + H.poin + poinLencana, L0 = tingkat(dari), L1 = tingkat(ke), tuntas = H.nilai >= 70, beruntun = H.ontime ? H.dari.beruntun + 1 : 0, bahas = t && isLewat(t);
  const kls = t ? kemajuanKelas(store, t) : null, lanjut = useRef(false);
  useLayoutEffect(() => {
    let mati = false; const e = el.current, q = s => e.querySelector(s), T = x => jeda(tenang() ? 0 : x);
    (async () => {
      const mk = q('.a-maskot'); B(mk).set({ y: 120, s: .5, o: 0 }); muncul([...e.querySelectorAll('.a-dpt')], { dari: { s: .4, o: 0 }, pegas: 'lenting', selang: 110, tunda: 900 }); await T(260); if (mati) return; B(mk).ke({ y: 0, s: 1, o: 1 }, 'riang'); guling(q('.a-skor'), H.nilai, { lama: 1100 }); await T(640); if (mati) return;
      if (tuntas) { R.serpih(R.W / 2, R.H * .36, H.nilai >= 90 ? 56 : 40, 1.15); getar([12, 40, 12]); Bunyi.benar(); } await T(620); if (mati) return;
      const a = kotakDi(q('.a-skor'), R.akar.current), z = kotakDi(q('.a-exp img'), R.akar.current), bar = new Nilai(L0.isi, x => { const i = q('.a-exp .a-lajur i'); if (i) i.style.transform = `scaleX(${jepit(x, 0, 1)})`; }); bar.set(L0.isi); const N = 12;
      if (ke > dari) await R.komet({ x: a.x + a.w / 2, y: a.y + a.h / 2 }, { x: z.x + z.w / 2, y: z.y + z.h / 2 }, N, i => { if (mati) return; const x = dari + (ke - dari) * (i + 1) / N, L = tingkat(x); q('.a-lvx').textContent = ribu(x) + ' EXP'; q('.a-lvn').textContent = L.name; bar.ke(L.isi, 'lembut'); B(q('.a-exp img')).set({ s: 1.12 }).ke({ s: 1 }, 'lenting'); getar(4); Bunyi.nada(520 + i * 40, .07, { kuat: .035 }); });
      if (mati) return; await T(420); if (mati) return; const antre = []; if (L1.id > L0.id) antre.push({ jenis: 'naik', L: L1 }); (H.lencana || []).forEach(id => { const b = ALL_BADGES.find(x => x.id === id); if (b) antre.push({ jenis: 'lencana', b }); }); setRayakan(antre);
    })();
    return () => { mati = true; };
  }, []);
  const r = rayakan[0], habis = () => setRayakan(x => x.slice(1)), pulang = () => { if (lanjut.current) return; lanjut.current = true; navigate('home', {}, { dari: null }); };
  return <div className="a-hasil" ref={el}>
    <div className="a-tengah"><Maskot jenis={tuntas ? 'box_o_lompat' : 'box_o'} raut={tuntas ? 'senang' : 'biasa'} l={168} /><div className="a-skor">0</div><h1>{H.nilai >= 100 ? 'Semua betul' : tuntas ? 'Tuntas' : 'Belum tuntas'}</h1><p>{H.total > H.tunggu ? `${H.benar} dari ${H.total - H.tunggu} soal betul. ` : ''}{H.ontime ? 'Terkumpul tepat waktu.' : 'Terkumpul lewat tenggat.'}{H.tunggu ? ` ${H.tunggu} soal dinilai gurumu menyusul.` : ''}</p>
      <div className="a-dapat"><span className="a-dpt"><img src={apiGambar(beruntun)} alt="" className={beruntun ? '' : 'a-padam'} />{beruntun ? `${beruntun} beruntun` : 'Api padam'}</span><span className="a-dpt"><Ik n="ranking" u={22} />+{H.poin} poin</span></div>
      {kls && kls.total > 1 && <p className="a-urutan">{kls.n >= kls.total ? 'Seluruh kelas sudah mengumpulkan.' : `Kamu pengumpul ke-${Math.max(1, kls.n)} di kelasmu.`}</p>}</div>
    <div className="a-bawah"><div className="a-exp"><img src={L0.gambar} alt="" /><div><b><span className="a-lvn">{L0.name}</span><span className="a-lvx">{ribu(dari)} EXP</span></b><div className="a-lajur"><i style={{ transform: `scaleX(${L0.isi})` }} /></div></div></div><Tmb gaya="utama" onClick={pulang}>Selesai</Tmb>{bahas ? <Tmb gaya="lembut" onClick={() => navigate('review-tugas', { tugasId }, { dari: null })}>Lihat pembahasan</Tmb> : <Tmb gaya="lembut" onClick={() => navigate('leaderboard', {}, { dari: null })}>Lihat peringkat</Tmb>}</div>
    {aktif && r && (r.jenis === 'naik' ? <Naik key={'n' + r.L.id} L={r.L} onLanjut={habis} /> : <LencanaBaru key={r.b.id} b={r.b} onLanjut={habis} />)}
  </div>;
}
