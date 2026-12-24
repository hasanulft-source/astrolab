// Alat kelas: waktu kerja, undi satu siswa, dan bagi kelompok.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { B, Bunyi, Detak, Nilai, getar, jepit, kotakDi, tenang } from '../pegas';
import { CincinWaktu } from '../cincin';
import { Lembar, useRangka } from '../rangka';
import { Bulat, Muka, Tmb } from '../dasar';
import { Waktu, tulisSisa, useWaktu } from './waktu';
import { depan } from './bersama';

const acak = a => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [x[i], x[j]] = [x[j], x[i]]; } return x; };

export function LembarWaktu({ onTutup }) {
  const w = useWaktu(), kv = useRef(null), mm = useRef(null), C = useRef(null), menit = useRef(w.lama), ada = w.jalan || w.sisa > 0;
  useLayoutEffect(() => {
    const c = C.current = new CincinWaktu(kv.current, { menit: w.jalan || w.sisa ? Waktu.sisa() / 60000 : w.lama, ubah: x => { menit.current = x; Waktu.atur(x); mm.current.textContent = x + '.00'; B(mm.current).set({ s: 1.05 }).ke({ s: 1 }, 'cepat'); } }); c.jalan = w.jalan;
    if (!(w.jalan || w.sisa)) mm.current.textContent = w.lama + '.00'; return () => c.buang();
  }, []);
  useEffect(() => { C.current.jalan = w.jalan; if (!w.jalan) { if (w.sisa) mm.current.textContent = tulisSisa(w.sisa); return; } const f = () => { const s = Waktu.sisa(); if (mm.current) mm.current.textContent = tulisSisa(s); C.current.m.x = s / 60000; C.current.gambar(); return Waktu.get().jalan ? undefined : false; }; Detak.tambah(f); return () => Detak.buang(f); }, [w.jalan]);
  const tekan = () => (w.jalan ? Waktu.jeda() : Waktu.mulai(w.sisa || menit.current * 60000));
  return <Lembar judul="Waktu kerja" ket={w.jalan ? 'Boleh ditutup, waktunya tetap berjalan.' : 'Putar cincinnya untuk mengatur menit.'} onTutup={onTutup}><div className="a-waktu" data-tahan=""><div className="a-bidang"><canvas ref={kv} aria-label="Cincin menit" /><div className="a-angka"><span ref={mm} role="timer" /><small>menit</small></div></div></div>
    <div className="a-isi-kaki"><Tmb gaya="utama lebar" i={w.jalan ? 'jeda' : 'main'} onClick={tekan}>{w.jalan ? 'Jeda' : ada ? 'Lanjut' : 'Mulai'}</Tmb>{ada && <Tmb gaya="polos lebar" onClick={() => { Waktu.henti(); C.current.m.ke(menit.current, 'berat'); mm.current.textContent = menit.current + '.00'; }}>Ulang dari awal</Tmb>}</div></Lembar>;
}

// Roda nama yang melambat lalu jatuh di satu siswa. Yang sudah terpilih hari ini tidak diundi lagi.
export function LembarUndi({ siswa, kunci, foto, onTutup }) {
  const R = useRangka(), roda = useRef(null), nilai = useRef(null), sibuk = useRef(false), baca = () => { try { return JSON.parse(sessionStorage.getItem('a6.undi.' + kunci) || '[]'); } catch { return []; } }, [sudah, setSudah] = useState(baca), [kini, setKini] = useState(null);
  const U = useMemo(() => acak(siswa), [siswa.map(s => s.id).join()]), n = U.length, H = 118, sisa = U.filter(s => !sudah.includes(s.id));
  const tulis = x => { [...(roda.current?.children || [])].forEach((o, i) => { let d = ((i - x) % n + n) % n; if (d > n / 2) d -= n; const a = Math.abs(d); if (a > 2.2) { o.style.visibility = 'hidden'; return; } o.style.visibility = ''; o.style.transform = `translate3d(0,${(d * H - 52).toFixed(1)}px,0) scale(${(1.12 - a * .26).toFixed(3)})`; o.style.opacity = (1 - a * .42).toFixed(2); }); };
  useLayoutEffect(() => { let lalu = 0; const v = nilai.current = new Nilai(0, x => { const b = Math.round(x); if (b !== lalu) { lalu = b; getar(4); Bunyi.tik(); } tulis(x); }); v.ambang = .002; v.set(0); return () => { v.tiap = null; Detak.buang(v.tik); }; }, [n]);
  const undi = async () => {
    if (sibuk.current || !n) return; const kolam = sisa.length ? sisa : U, s = kolam[Math.random() * kolam.length | 0]; sibuk.current = true; setKini(null); const p = nilai.current, i = U.indexOf(s), a = p.x; let ke = Math.floor(a / n) * n + i; while (ke < a + Math.min(26, n * 1.2)) ke += n;
    if (tenang()) p.set(ke); else { const t0 = performance.now(); await new Promise(r => Detak.tambah((dt, t) => { const u = jepit(((t ?? performance.now()) - t0) / 2300, 0, 1); p.x = a + (ke + .18 - a) * (1 - Math.pow(1 - u, 3.2)); p.tiap?.(p.x); if (u >= 1) { r(); return false; } })); await p.ke(ke, 'riang'); }
    const o = roda.current?.children[i]; if (!o) return; const m = o.querySelector('.a-muka'); B(m).set({ s: 1 }).ke({ s: 1.22 }, 'riang'); setTimeout(() => B(m).ke({ s: 1 }, 'lembut'), 900); const r = kotakDi(o, R.akar.current); R.serpih(r.x + r.w / 2, r.y + r.h / 2, 30, .9); Bunyi.benar(); getar([10, 40, 20]);
    const baru = [...(sisa.length ? sudah : []), s.id]; setSudah(baru); setKini(s); try { sessionStorage.setItem('a6.undi.' + kunci, JSON.stringify(baru)); } catch { /* abaikan */ } sibuk.current = false;
  };
  return <Lembar judul={kini ? depan(kini) : 'Undi satu siswa'} ket={!n ? 'Tidak ada siswa yang hadir.' : sudah.length ? `${sudah.length} dari ${n} sudah terpilih hari ini. ${sisa.length ? 'Mereka tidak diundi lagi.' : 'Undian berikutnya mulai dari awal.'}` : 'Yang sudah terpilih hari ini tidak diundi lagi.'} onTutup={onTutup}><div className="a-undi" data-tahan=""><div className="a-roda" ref={roda}>{U.map(s => <div className="a-orang" key={s.id}><Muka nama={s.nama} foto={foto(s)} u={72} /><span>{s.nama.split(' ').slice(0, 2).join(' ')}</span></div>)}</div></div><div className="a-isi-kaki"><Tmb gaya="utama lebar" i="acak" disabled={!n} onClick={undi}>{kini ? 'Undi lagi' : 'Undi'}</Tmb></div></Lembar>;
}

// Kelompok campuran: siswa diurutkan menurut nilai lalu dibagi bolak-balik, jadi tiap kelompok berisi yang cepat dan yang perlu dibantu
export const bagiKelompok = (siswa, rata, n) => { const S = acak(siswa).map(s => [s, rata(s) ?? 60 + Math.random()]).sort((a, b) => b[1] - a[1]), K = Array.from({ length: n }, () => []); S.forEach(([s], i) => { const b = Math.floor(i / n), k = i % n; K[b % 2 ? n - 1 - k : k].push(s); }); return K; };
export function LembarKelompok({ siswa, rata, foto, judul, onTutup }) {
  const R = useRangka(), N = siswa.length, maks = Math.max(2, Math.min(12, Math.floor(N / 2))), [n, setN] = useState(() => jepit(Math.round(N / 5), 2, maks)), [K, setK] = useState(() => bagiKelompok(siswa, rata, jepit(Math.round(N / 5), 2, maks))), el = useRef(null), angka = useRef(null), letak = useRef(null);
  const ubah = (m, arah = 0) => { if (m < 2 || m > maks) { B(angka.current).set({ x: 9 }).ke({ x: 0 }, 'riang'); return; } letak.current = new Map([...el.current.querySelectorAll('[data-n]')].map(m => [m.dataset.n, m.getBoundingClientRect()])); setN(m); setK(bagiKelompok(siswa, rata, m)); getar(10); if (arah) requestAnimationFrame(() => B(angka.current).set({ y: -arah * 26, o: 0 }).ke({ y: 0, o: 1 }, 'lenting')); };
  useLayoutEffect(() => { if (tenang()) return; const L = letak.current; [...el.current.querySelectorAll('[data-n]')].forEach((m, i) => { const r = m.getBoundingClientRect(), a = L?.get(m.dataset.n); if (a) B(m).set({ x: a.left - r.left, y: a.top - r.top }); else B(m).set({ y: -60, s: .3, o: 0 }); setTimeout(() => B(m).ke({ x: 0, y: 0, s: 1, o: 1 }, 'lenting'), 120 * !a + i * 9); }); }, [K]);
  const teks = () => `${judul}\n` + K.map((k, i) => `\nKelompok ${i + 1}\n${k.map((s, j) => `${j + 1}. ${s.nama}`).join('\n')}`).join('\n');
  const salin = async () => { try { await navigator.clipboard.writeText(teks()); R.kabari('Daftar kelompok disalin', { sub: 'Tinggal ditempel di mana saja', ikon: 'salin' }); } catch { R.kabari('Belum bisa menyalin', { ikon: 'seru', w: 'karang' }); } }, a = Math.floor(N / n), z = Math.ceil(N / n);
  return <Lembar penuh besar judul="Bagi kelompok" ket={`${a === z ? a : `${a} sampai ${z}`} orang per kelompok, dicampur menurut nilai tugas. Hanya yang hadir.`} onTutup={onTutup}><div className="a-langkah"><Bulat n="minus" u={24} label="Kurangi kelompok" onClick={() => ubah(n - 1, -1)} /><b ref={angka}>{n}</b><Bulat n="plus" u={24} label="Tambah kelompok" onClick={() => ubah(n + 1, 1)} /></div>
    <div className="a-kelompok" ref={el}>{K.map((k, i) => <div key={i}><h3>Kelompok {i + 1}</h3><div className="a-isi">{k.map(s => <span key={s.id} data-n={s.id} className="a-anggota"><Muka nama={s.nama} foto={foto(s)} u={30} />{depan(s)}</span>)}</div></div>)}</div>
    <div className="a-isi-kaki a-dua-tombol"><Tmb gaya="lembut" i="acak" onClick={() => ubah(n)}>Acak lagi</Tmb><Tmb gaya="utama" i="salin" onClick={salin}>Salin daftar</Tmb></div></Lembar>;
}
