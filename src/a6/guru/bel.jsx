// Jam bel sekolah. Tiap hari punya susunan sendiri: jam masuk, banyaknya jam pelajaran, dan kegiatan di luar pelajaran.
import { useEffect, useRef, useState } from 'react';
import { B, getar, muncul, tenang } from '../pegas';
import { Ik } from '../ikon';
import { Lembar, useRangka } from '../rangka';
import { Bulat, HARI, HR, Sekat, Tmb } from '../dasar';
import { belHari, kemasBel, susunanHari, tulisMenit, waktuJam } from '../../utils/jadwal';
import { JADWAL_SEKOLAH } from '../../utils/jadwal-sekolah';
import { withTimeout } from '../../utils/helpers';

const H6 = [1, 2, 3, 4, 5, 6], NAMA = ['Istirahat', 'MBG', 'Upacara', 'Yasinan', 'Literasi', 'Salat Duha', 'Salat Zuhur', 'Senam'], LAMA = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 75, 90];
const cat = n => (/istirahat/i.test(n) ? 'amber' : /mbg|makan/i.test(n) ? 'karang' : 'petrol');
// Di layar, kegiatan disimpan sebagai satu daftar supaya mudah ditambah, dipindah, dan dihapus
const keDraf = d => ({ mulai: d.mulai, jp: d.jp, n: d.sendiri === false ? 8 : d.n, K: Object.entries(d.sela).flatMap(([k, L]) => L.map(x => ({ k: +k, nama: x.nama, lama: x.lama }))) });
const dariDraf = x => { const sela = {}; x.K.forEach(y => { if (y.k <= x.n) (sela[y.k] ||= []).push({ nama: y.nama.trim() || 'Istirahat', lama: y.lama }); }); return { mulai: x.mulai, jp: x.jp, n: x.n, sela }; };
const sidik = x => JSON.stringify(susunanHari(dariDraf(x)).map(y => [y.jam || y.nama.toLowerCase(), y.a, y.b])), semua = f => Object.fromEntries(H6.map(h => [h, f(h)])), dariSekolah = () => semua(h => keDraf(JADWAL_SEKOLAH.hari[h]));
export const ringkasBel = bel => { const M = H6.filter(h => belHari(bel, h).n > 0).map(h => [h, waktuJam(bel, 1, h)[0]]), hitung = {}; M.forEach(([, m]) => { hitung[m] = (hitung[m] || 0) + 1; }); const umum = +Object.keys(hitung).sort((a, b) => hitung[b] - hitung[a])[0], beda = M.filter(([, m]) => m !== umum); return `${beda.length ? `${beda.map(([h, m]) => `${HARI[h]} ${tulisMenit(m)}`).join(', ')}, hari lain ` : 'Jam pertama '}${tulisMenit(umum)}`; };

const Langkah = ({ judul, ket, isi, kurang, tambah, bawah, atas }) => <div className="a-atur-baris a-tanpa-ubin"><span><b>{judul}</b><small>{ket}</small></span><span className="a-tambah-kurang"><Bulat n="minus" label={`${judul}, kurangi`} className="a-isi-lembut" disabled={bawah} onClick={() => { getar(6); kurang(); }} /><b>{isi}</b><Bulat n="plus" label={`${judul}, tambah`} className="a-isi-lembut" disabled={atas} onClick={() => { getar(6); tambah(); }} /></span></div>;

export function LembarBel({ store, bel, onTutup }) {
  const R = useRangka(), baru = !bel?.hari, [H, setH] = useState(() => (baru ? dariSekolah() : semua(h => keDraf(belHari(bel, h))))), [h, setHari] = useState(() => new Date().getDay() || 1), [sibuk, setSibuk] = useState(false), isi = useRef(null), arah = useRef(0);
  const d = H[h], ubah = x => setH(o => ({ ...o, [h]: { ...o[h], ...x } })), K = d.K.map((x, i) => ({ ...x, i })).sort((a, b) => a.k - b.k || a.i - b.i), setK = (i, x) => ubah({ K: x ? d.K.map((y, j) => (j === i ? { ...y, ...x } : y)) : d.K.filter((_, j) => j !== i) }), L = susunanHari(dariDraf(d)), sama = x => sidik(H[x]) === sidik(d);
  useEffect(() => { const e = isi.current; if (!arah.current || !e || tenang()) return; B(e).set({ x: arah.current * 34, o: 0 }).ke({ x: 0, o: 1 }, 'lembut'); arah.current = 0; }, [h]);
  const simpan = async tutup => { setSibuk(true); try { const x = kemasBel(semua(k => dariDraf(H[k]))); await withTimeout(store.simpanBel(x)); tutup(); R.kabari('Jam bel tersimpan', { sub: ringkasBel(x), ikon: 'jam' }); } catch (e) { setSibuk(false); R.kabari('Belum tersimpan', { sub: e?.message, ikon: 'seru', w: 'karang' }); } };
  const tambah = () => { const ada = d.K.map(x => x.nama.toLowerCase()), nama = NAMA.find(n => !ada.includes(n.toLowerCase())) || 'Istirahat', it = d.K.find(x => x.nama === 'Istirahat'); ubah({ K: [...d.K, { k: nama === 'MBG' && it ? it.k : nama === 'Istirahat' ? Math.min(4, d.n) : 0, nama, lama: nama === 'Istirahat' ? 20 : 10 }] }); getar(8); };
  return <Lembar penuh judul="Jam bel sekolah" ket="Tiap hari punya susunannya sendiri." onTutup={onTutup}>{({ tutup }) => <><div className="a-dalam-sekat" style={{ paddingTop: 2, paddingBottom: 4 }}><Sekat nama="Hari" isi={H6.map(x => HR[x])} nilai={h - 1} ubah={(i, a) => { arah.current = a || 0; setHari(i + 1); }} /></div>
    {baru && <div className="a-dalam-baris" style={{ paddingBottom: 0 }}><p className="a-kotak-info" style={{ margin: 0 }}><Ik n="info" u={22} /><span>Sudah diisi sesuai jadwal {JADWAL_SEKOLAH.nama}. Periksa tiap hari, lalu simpan.</span></p></div>}
    <div className="a-bel" ref={isi}><div className="a-bel-atur"><h3>{HARI[h]}</h3>
      <Langkah judul="Masuk pukul" ket={d.K.some(x => x.k === 0) && d.n ? `Jam pertama ${tulisMenit(L.find(x => x.jam === 1).a)}` : 'Langsung jam pertama'} isi={tulisMenit(d.mulai)} bawah={d.mulai <= 300} atas={d.mulai >= 840} kurang={() => ubah({ mulai: d.mulai - 5 })} tambah={() => ubah({ mulai: d.mulai + 5 })} />
      <Langkah judul="Jam pelajaran" ket={d.n ? 'dalam sehari' : 'Tidak ada pelajaran'} isi={d.n} bawah={d.n <= 0} atas={d.n >= 12} kurang={() => ubah({ n: d.n - 1 })} tambah={() => ubah({ n: d.n + 1 })} />
      <Langkah judul="Satu jam pelajaran" ket="menit" isi={d.jp} bawah={d.jp <= 20} atas={d.jp >= 60} kurang={() => ubah({ jp: d.jp - 5 })} tambah={() => ubah({ jp: d.jp + 5 })} />
      <span className="a-label-kecil a-atas-18">Di luar pelajaran</span><datalist id="a-acara-bel">{NAMA.map(n => <option key={n} value={n} />)}</datalist>
      <div className="a-acara">{K.map(x => <div key={x.i} data-w={cat(x.nama)}><input className="a-isian" list="a-acara-bel" value={x.nama} maxLength={28} placeholder="Nama kegiatan" aria-label="Nama kegiatan" onChange={e => setK(x.i, { nama: e.target.value })} /><button type="button" className="a-buang-kecil" aria-label={`Hapus ${x.nama || 'kegiatan'}`} onClick={() => setK(x.i, null)}><Ik n="tutup" u={18} /></button><select className="a-isian" value={Math.min(x.k, d.n)} aria-label={`Kapan ${x.nama}`} onChange={e => setK(x.i, { k: +e.target.value })}>{Array.from({ length: d.n + 1 }, (_, k) => <option key={k} value={k}>{k ? `Sesudah jam ke-${k}` : 'Sebelum jam ke-1'}</option>)}</select><select className="a-isian" value={x.lama} aria-label={`Lama ${x.nama}`} onChange={e => setK(x.i, { lama: +e.target.value })}>{[...new Set([...LAMA, x.lama])].sort((a, b) => a - b).map(m => <option key={m} value={m}>{m} menit</option>)}</select></div>)}</div>
      <Tmb gaya="polos kecil" i="plus" onClick={tambah}>Tambah kegiatan</Tmb>
      <span className="a-label-kecil a-atas-18">Pakai susunan {HARI[h]} juga untuk</span><div className="a-pilih-chip a-chip-kecil a-tanpa-tepi">{H6.filter(x => x !== h).map(x => <button type="button" key={x} aria-pressed={sama(x)} onClick={() => { if (sama(x)) return; setH(o => ({ ...o, [x]: { ...d, K: d.K.map(y => ({ ...y })) } })); getar(8); }}>{HARI[x]}</button>)}</div></div>
      <Rangkai L={L} /></div>
    <div className="a-isi-kaki a-kaki-lengket"><Tmb gaya="utama lebar" disabled={sibuk} onClick={() => simpan(tutup)}>{sibuk ? 'Menyimpan' : 'Simpan jam bel'}</Tmb>{!baru && H6.some(x => sidik(H[x]) !== sidik(keDraf(JADWAL_SEKOLAH.hari[x]))) && <Tmb gaya="polos lebar" onClick={() => { setH(dariSekolah()); getar(8); }}>Isi ulang dari jadwal {JADWAL_SEKOLAH.nama}</Tmb>}</div></>}</Lembar>;
}
// Satu hari dari bel masuk sampai pulang
function Rangkai({ L }) {
  const el = useRef(null); useEffect(() => { if (!tenang() && el.current) muncul(el.current.children, { dari: { x: 16, o: 0 }, selang: 16, tunda: 120 }); }, []);
  return <ol className="a-rangkai" ref={el} aria-label="Susunan hari ini">{!L.length ? <li><span>Tidak ada pelajaran</span></li> : <>{L.map((x, i) => <li key={i} data-w={x.jam ? undefined : cat(x.nama)}><time>{tulisMenit(x.a)}</time><b>{x.jam ? `Jam ke-${x.jam}` : x.nama}</b><small>{x.b - x.a} menit</small></li>)}<li className="a-usai"><time>{tulisMenit(L[L.length - 1].b)}</time><b>Selesai</b></li></>}</ol>;
}
