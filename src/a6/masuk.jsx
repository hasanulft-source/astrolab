// Layar masuk: cincin besar bisa diputar, logo merakit diri, lalu gerhana membuka aplikasi.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { B, Bunyi, Nilai, getar, jepit, jeda, kotakDi, muncul, tenang } from './pegas';
import { Dial } from './cincin';
import { Maskot, Tmb } from './dasar';
import { Ik, Logo } from './ikon';

// Bayangan bulat keluar dari tombol yang disentuh, lalu langit terbuka dari titik yang sama
export const Gerhana = {
  el: null, janji: null, x: 0, y: 0, R: 0,
  tutup(x, y) {
    if (this.el) return this.janji; const g = this.el = document.createElement('div'); g.className = 'a-tirai-gerhana'; Object.assign(this, { x, y, R: Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 20 }); document.body.append(g);
    if (tenang()) { g.style.clipPath = 'none'; return (this.janji = Promise.resolve()); }
    const n = new Nilai(0, v => { g.style.clipPath = `circle(${Math.max(0, v * this.R).toFixed(0)}px at ${x}px ${y}px)`; }); n.ambang = .004; n.set(0); return (this.janji = n.ke(1.02, 'layar').then(() => { g.style.clipPath = 'none'; }));
  },
  async buka() {
    const g = this.el; if (!g) return; await this.janji; await jeda(60); this.el = this.janji = null; const { x, y, R } = this; g.style.pointerEvents = 'none';
    if (tenang()) return g.remove();
    const m = new Nilai(0, v => { const q = Math.max(0, v * R); g.style.webkitMaskImage = g.style.maskImage = `radial-gradient(circle at ${x}px ${y}px,#0000 ${q}px,#000 ${q + 1}px)`; }); m.ambang = .004; m.set(0); m.ke(1.02, 'layar').then(() => g.remove()); setTimeout(() => g.remove(), 2500);
  },
  batal() { this.el?.remove(); this.el = this.janji = null; }
};

export function rakitLogo(akar) {
  const L = akar?.querySelector('.a-logo'); if (!L || tenang()) return;
  [['a', 0, -26], ['b', -28, 18], ['c', 28, 18]].forEach(([k, x, y], i) => { const g = L.querySelector('.a-lg-' + k), o = g.getAttribute('opacity') || 1; g.style.transformBox = 'view-box'; const n = new Nilai(1, t => { g.style.transform = `translate(${x * t}px,${y * t}px)`; g.style.opacity = jepit(1.15 - t, 0, 1) * o; }); n.set(1); setTimeout(() => n.ke(0, 'lenting'), 180 + i * 90); });
  const br = L.querySelector('.a-lg-d'); br.style.transformBox = 'fill-box'; br.style.transformOrigin = '50% 50%'; const q = new Nilai(0, t => { br.style.transform = `scaleX(${t})`; }); q.set(0); setTimeout(() => q.ke(1, 'riang'), 560);
}

export function Pembuka() { // selama akun dan data disiapkan
  const el = useRef(null), [lama, setLama] = useState(false); useLayoutEffect(() => { rakitLogo(el.current); }, []);
  useEffect(() => { const t = setTimeout(() => setLama(true), 6000); return () => clearTimeout(t); }, []);
  return <div className="a-hp a-masuk a-pembuka" ref={el} role="status" aria-label="Membuka Astrolab"><div><Logo u={92} gelap />{lama && <p>Menunggu internet. Astrolab terbuka sendiri begitu tersambung.</p>}</div></div>;
}

// Galat yang merobohkan seluruh aplikasi. Jawaban yang belum dikumpulkan tersimpan di perangkat ini; membuangnya pilihan terakhir.
export function Gangguan() {
  const [n] = useState(() => { try { const k = (Number(sessionStorage.getItem('a6.gangguan')) || 0) + 1; sessionStorage.setItem('a6.gangguan', String(k)); return k; } catch { return 1; } }), [yakin, setYakin] = useState(false);
  const buang = () => { if (!yakin) return setYakin(true); try { Object.keys(localStorage).filter(k => k.startsWith('astrolab.quiz.')).forEach(k => localStorage.removeItem(k)); } catch { /* penyimpanan ditutup */ } window.location.reload(); };
  return <div className="a-hp a-masuk a-pembuka" role="alert"><div><Maskot jenis="box_o" raut="sedih" l={150} /><h1>Astrolab tersangkut</h1><p>Biasanya cukup dimuat ulang. Jawaban yang belum kamu kumpulkan tetap tersimpan di perangkat ini.</p><Tmb gaya="utama lebar" onClick={() => window.location.reload()}>Muat ulang</Tmb>{n > 1 && <Tmb gaya="polos lebar" onClick={buang}>{yakin ? 'Ketuk lagi, jawaban sementara dihapus' : 'Masih tersangkut juga'}</Tmb>}</div></div>;
}

const BENDA = ['Gerak', 'Gaya', 'Kalor', 'Zat', 'Sel', 'Data', 'Bumi', 'Bulan'];
export function Masuk({ masuk }) {
  const el = useRef(null), kv = useRef(null), pintu = useRef(null), merek = useRef(null), dial = useRef(null), tombol = useRef(null);
  const [id, setId] = useState(''), [sandi, setSandi] = useState(''), [lihat, setLihat] = useState(false), [galat, setGalat] = useState(''), [sibuk, setSibuk] = useState(false);
  useLayoutEffect(() => {
    const e = el.current, susun = () => { const yP = kotakDi(pintu.current, e).y, y1 = Math.max(150, Math.round(yP - (innerWidth >= 1000 ? 96 : 104))), m = merek.current; m.style.height = Math.max(96, y1 - 52) + 'px'; m.classList.toggle('a-kecil', y1 < 330); m.classList.toggle('a-mungil', y1 < 210); return y1; };
    const D = dial.current = new Dial(kv.current, { tempat: e, langkah: innerWidth >= 1000 ? 4 : 9, gigi: 5, dari: -400, sampai: 400, mulai: -7, y1: susun(), label: i => ({ bawah: BENDA[((i % 8) + 8) % 8] }) });
    const t = setTimeout(() => D.n.ke(0, 'berat'), 60), ukur = () => { D.o.y1 = susun(); D.ukur(); }; addEventListener('resize', ukur); rakitLogo(e);
    muncul([...merek.current.querySelectorAll('h1,p'), ...pintu.current.children], { dari: { y: 34, o: 0 }, selang: 60, tunda: 260 });
    return () => { clearTimeout(t); removeEventListener('resize', ukur); D.buang(); };
  }, []);
  const gagal = teks => { setGalat(teks); setSibuk(false); getar(30); Bunyi.salah(); B(pintu.current).set({ x: 10 }).ke({ x: 0 }, 'riang'); };
  const kirim = async e => {
    e.preventDefault(); if (sibuk) return; if (!id.trim()) return gagal('ID belum diisi.'); if (!sandi.trim()) return gagal('Kata sandi belum diisi.');
    setSibuk(true); setGalat(''); document.activeElement?.blur();
    try { await masuk(id, sandi, () => { getar(10); Bunyi.letup(); const r = tombol.current.getBoundingClientRect(); return Gerhana.tutup(r.left + r.width / 2, r.top + r.height / 2); }); } catch (x) { Gerhana.batal(); gagal(x.message || 'Belum bisa masuk. Coba lagi.'); }
  };
  return (
    <div className="a-hp a-masuk" ref={el} data-atas="gelap">
      <canvas ref={kv} aria-hidden="true" />
      <div className="a-merek" ref={merek}><Logo u={84} gelap /><h1>Astrolab Classroom</h1><p>Kelas, lab, dan langit dalam satu genggaman.</p></div>
      <form className="a-pintu a-pintu-isi" ref={pintu} onSubmit={kirim} noValidate>
        <label className="a-kotak-isi"><Ik n="orang" u={21} /><span>ID</span><input value={id} onChange={e => { setId(e.target.value); setGalat(''); }} placeholder="Contoh: raka" autoCapitalize="none" autoCorrect="off" spellCheck="false" autoComplete="username" name="username" enterKeyHint="next" /></label>
        <label className="a-kotak-isi"><Ik n="kunci" u={21} /><span>Kata sandi</span><input type={lihat ? 'text' : 'password'} value={sandi} onChange={e => { setSandi(e.target.value); setGalat(''); }} placeholder="Dari kartu masukmu" autoComplete="current-password" name="password" enterKeyHint="go" /><button type="button" className="a-bulat" aria-label={lihat ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'} aria-pressed={lihat} onClick={() => setLihat(v => !v)}><Ik n={lihat ? 'tutupmata' : 'lihat'} u={21} /></button></label>
        <p className="a-galat" role="alert">{galat}</p>
        <button type="submit" className="a-tmb a-utama a-lebar" ref={tombol} disabled={sibuk}>{sibuk ? 'Memeriksa...' : 'Masuk'}</button>
        <p className="a-contoh">Lupa kata sandi? Minta kartu masuk yang baru ke gurumu.</p>
      </form>
    </div>
  );
}
