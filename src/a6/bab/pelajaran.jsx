// Satu pelajaran: materi yang mengalir ke bawah, dibuka selangkah demi selangkah. Yang sudah dibaca tetap terlihat di atasnya,
// jadi bisa digulir ulang dan disalin ke buku. Guru melihat semuanya sekaligus.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { B, Bunyi, getar, tenang } from '../pegas';
import { Lembar, useRangka } from '../rangka';
import { Baris, Bulat, Cap, KepalaPulang, Lajur, Maskot, Senyap, Tmb, Ubin } from '../dasar';
import { Ik } from '../ikon';
import { Balok } from './balok';
import { MuatIsi } from './muat';
import { cariBab } from '../isi/bab/katalog';
import { useIsi } from '../../utils/isi-bab';
import { cariLab } from '../../utils/lab-store';

const kunci = uid => 'a6.baca.' + uid, baca = uid => { try { return JSON.parse(localStorage.getItem(kunci(uid)) || 'null') || {}; } catch { return {}; } };
const simpan = (uid, k, v) => { try { localStorage.setItem(kunci(uid), JSON.stringify({ ...baca(uid), [k]: v })); } catch { /* penyimpanan penuh */ } };

export function Pelajaran({ id, p, ...u }) {
  const b = cariBab(id), { isi, gagal, ulang } = useIsi(b ? id : null), P = isi?.pertemuan?.[p - 1];
  if (!b || (isi && !P)) return <div className="a-gulir"><KepalaPulang judul="Materi" /><Senyap judul="Materi ini sudah tidak ada" raut="biasa" /></div>;
  return isi ? <Baca key={id + p} b={b} p={p} P={P} isi={isi} {...u} /> : <MuatIsi gagal={gagal} ulang={ulang} judul={b.p?.[p - 1]} />;
}

const banyakBaris = L => L.isi.reduce((a, x) => a + (x.j === 'contoh' ? x.langkah.length : 0), 0);
// Bagian di dalam satu langkah yang harus dilewati dulu: cek singkat wajib, misi boleh dilewati
const wajib = L => L.isi.map((x, i) => [x, i]).filter(([x]) => x.j === 'cek').map(([, i]) => i), misi = L => L.isi.map((x, i) => [x, i]).filter(([x]) => x.j === 'alat' && (x.atur?.misi || x.harus)).map(([, i]) => i);

function Baca({ b, p, P, isi, user, store, navigate }) {
  const R = useRangka(), L = P.langkah, N = L.length, guru = user.role !== 'siswa', kunciB = `${b.id}.${p}`, [tuntas] = useState(() => guru || !!store.getIsiMaju?.(b.id)?.['p' + p]);
  const [ke, setKe] = useState(() => (tuntas ? N : Math.min(N, Math.max(1, baca(user.id)[kunciB] || 1)))), [baris, setBaris] = useState(() => L.map((x, i) => (tuntas || i < ke - 1 ? banyakBaris(x) : 0))), [beres, setBeres] = useState({}), [usai, setUsai] = useState(tuntas), [daftar, setDaftar] = useState(false), [sibuk, setSibuk] = useState(false), gulir = useRef(null), lalu = useRef(ke), kaki = useRef(null), S = useRef(store); S.current = store;
  const kini = ke - 1, terakhir = L[kini], sisaBaris = banyakBaris(terakhir) - baris[kini], kurangCek = !tuntas && wajib(terakhir).some(i => !beres[`${kini}.${i}`]), kurangMisi = !tuntas && misi(terakhir).some(i => !beres[`${kini}.${i}`]);
  const menuju = (el, langsung) => { const g = gulir.current; if (!g || !el) return; const y = el.offsetTop - (g.querySelector('.a-atas-mt')?.offsetHeight || 66) - 8; g.scrollTo({ top: Math.max(0, y), behavior: tenang() || langsung ? 'auto' : 'smooth' }); }, bagian = i => gulir.current?.querySelector(`[data-lk="${i}"]`);
  // Langkah baru naik dari bawah, lalu layarnya bergulir sampai judulnya terlihat
  useLayoutEffect(() => { if (ke === lalu.current && !usai) return; if (ke > lalu.current) { const e = bagian(ke - 1); lalu.current = ke; if (!tenang()) B(e).set({ y: 46, o: 0 }).ke({ y: 0, o: 1 }, 'lembut').then(() => { if (e?.isConnected) { e.style.transform = ''; e.style.opacity = ''; } }); requestAnimationFrame(() => menuju(e)); } }, [ke]);
  useEffect(() => { if (!tuntas && ke > 1) requestAnimationFrame(() => menuju(bagian(ke - 1), true)); }, []);
  useEffect(() => { if (!guru && !tuntas) simpan(user.id, kunciB, ke); }, [ke]);
  const lapor = (i, k) => el => { setBeres(x => ({ ...x, [`${i}.${k}`]: true })); if (el) R.rayakanDi(el, 14, .6); if (i === kini) B(kaki.current?.querySelector('.a-tmb')).set({ s: .94 }).ke({ s: 1 }, 'riang'); };
  const selesai = async () => { setSibuk(true); getar([10, 30, 10]); try { await Promise.race([S.current.catatIsi(b.id, { ['p' + p]: Date.now() }), new Promise((_, x) => setTimeout(() => x(new Error('lambat')), 9000))]); setUsai(true); Bunyi.naik(); requestAnimationFrame(() => { menuju(gulir.current?.querySelector('.a-akhir-mt')); R.serpih(R.W / 2, R.H * .4, 40, 1); }); } catch { R.kabari('Belum tersimpan', { sub: 'Cek internetmu, lalu tekan Selesai lagi', ikon: 'seru', w: 'karang' }); } finally { setSibuk(false); } };
  const maju = () => { if (sisaBaris > 0) { setBaris(B_ => B_.map((x, i) => (i === kini ? x + 1 : x))); getar(6); Bunyi.letup(); requestAnimationFrame(() => { const e = bagian(kini)?.querySelector('.a-contoh-mt li:last-child'), g = gulir.current, r = e?.getBoundingClientRect(), z = g.getBoundingClientRect(); if (r && r.bottom > z.bottom - 120) g.scrollBy({ top: r.bottom - z.bottom + 150, behavior: tenang() ? 'auto' : 'smooth' }); }); return; } if (ke < N) { setKe(ke + 1); getar(8); Bunyi.ketuk(); } else selesai(); };
  // Latihan menggantikan materinya di tumpukan layar, jadi tombol kembali selalu menuju halaman bab
  const labs = b.lab?.[p] ? cariLab(b.lab[p]) : null, latihan = () => navigate('latihan', { isi: b.id, p }, { ganti: true, dari: null }), nBab = `Pertemuan ${p}`;
  return <><div className="a-gulir a-ada-kaki a-gulir-mt" ref={gulir} data-tahan-tarik=""><header className="a-atas-mt"><Bulat n="tutup" u={24} label="Tutup materi" onClick={() => R.kembali()} /><div><Lajur isi={usai ? 1 : (ke - 1 + (sisaBaris <= 0 && !kurangCek ? .5 : 0)) / N} pegas="lembut" /></div><Bulat n="daftar" label="Isi pelajaran" onClick={() => setDaftar(true)} /></header>
    <div className="a-kolom a-kolom-mt"><div className="a-buka-mt"><Cap>{nBab}</Cap><h1>{b.p[p - 1]}</h1><ul>{P.tujuan.map(t => <li key={t}><Ik n="target" u={18} />{t}</li>)}</ul></div>
      {L.slice(0, ke).map((x, i) => { let k = baris[i]; return <section key={i} data-lk={i} className="a-langkah-mt">{x.judul && <h2>{x.judul}</h2>}{x.isi.map((y, m) => { const n = y.j === 'contoh' ? Math.max(0, Math.min(y.langkah.length, k)) : 0; if (y.j === 'contoh') k -= y.langkah.length; return <Balok key={m} b={y} alat={isi.alat} n={n} benih={user.id} sudah={tuntas && !guru} lab={labs} onBeres={lapor(i, m)} onLab={() => navigate('lab', { labId: labs.id })} />; })}</section>; })}
      {usai && !guru && <div className="a-akhir-mt"><Maskot jenis="box_o_lompat" raut="senang" l={150} /><h2>{nBab} selesai dibaca</h2><p>Sekarang coba soalnya. Kalau 7 dari 10 betul, pertemuan ini tuntas.</p></div>}
      {guru && <p className="a-kecil-abu a-akhir-guru">Ini yang dilihat siswa. Bedanya, siswa membukanya selangkah demi selangkah.</p>}
    </div></div>
    <div className="a-kaki" ref={kaki}><div className="a-kolom">{usai ? <><Tmb gaya="lembut" className="a-dua-mt" onClick={() => R.kembali()}>{guru ? 'Kembali' : 'Ke bab'}</Tmb><Tmb gaya="utama" className="a-dua-mt" i="target" onClick={latihan}>{guru ? 'Coba latihannya' : 'Kerjakan latihan'}</Tmb></>
      : kurangCek && sisaBaris <= 0 ? <Tmb gaya="lembut" disabled>Jawab dulu yang di atas</Tmb> : <Tmb gaya={kurangMisi && sisaBaris <= 0 ? 'lembut' : 'utama'} disabled={sibuk} onClick={maju}>{sibuk ? 'Menyimpan' : sisaBaris > 0 ? (baris[kini] ? 'Langkah berikutnya' : 'Buka caranya') : ke === N ? 'Selesai' : kurangMisi ? 'Lewati dulu' : 'Lanjut'}</Tmb>}</div></div>
    {daftar && <Lembar judul={b.p[p - 1]} ket={`${nBab}, sekitar ${P.menit} menit`} onTutup={() => setDaftar(false)}>{({ tutup }) => <>{L.map((x, i) => <Baris key={i} disabled={i >= ke} className={i >= ke ? 'a-redup' : ''} kiri={<Ubin w={i < ke - 1 || usai ? undefined : i === ke - 1 ? 'amber' : 'langit'}>{i < ke - 1 || usai ? <Ik n="cek" u={20} /> : i + 1}</Ubin>} judul={x.judul} kanan={i >= ke ? <Ik n="kunci" u={18} /> : undefined} onClick={() => tutup().then(() => menuju(bagian(i)))} />)}<div className="a-isi-kaki" /></>}</Lembar>}</>;
}
