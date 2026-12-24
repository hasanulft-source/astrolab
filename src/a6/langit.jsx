// Langit dengan cincin yang bisa diputar jari: hari untuk siswa dan orang tua, jam mengajar untuk guru.
import { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { B, Nilai, getar, karet, tarikBawah, tenang } from './pegas';
import { Dial } from './cincin';
import { useSetelan } from './setelan';
import { useLayar } from './rangka';

// atur: pilihan untuk Dial. tanda/busur/label boleh berubah kapan saja; sisanya dibaca sekali saat dipasang.
export const Langit = forwardRef(function Langit({ atur, label, className = '', children, siang }, luar) {
  const el = useRef(null), kv = useRef(null), D = useRef(null), a = useRef(atur), { malam } = useSetelan(), { aktif } = useLayar(); a.current = atur;
  useLayoutEffect(() => {
    const f = n => (...x) => a.current[n]?.(...x), o = { ...atur, tempat: el.current };
    for (const n of ['lewat', 'pilih', 'putar', 'pegang', 'label', 'tujuan', 'bulan']) if (atur[n]) o[n] = f(n);
    D.current = new Dial(kv.current, o); if (atur.dariTampil !== undefined) { D.current.o.dari = atur.dariTampil; D.current.o.sampai = atur.sampaiTampil; }
    return () => D.current.buang();
  }, []);
  useEffect(() => { D.current.ubah({ tanda: atur.tanda, busur: atur.busur, kini: atur.kini }); }, [atur.tanda, atur.busur, atur.kini]);
  useEffect(() => { const id = requestAnimationFrame(() => D.current?.gambar()); return () => cancelAnimationFrame(id); }, [malam, aktif]);
  useImperativeHandle(luar, () => ({ get dial() { return D.current; }, get el() { return el.current; } }), []);
  return <div className={`a-langit${siang ? ' a-siang' : ''} ${className}`} ref={el}><canvas ref={kv} aria-label={label} />{children}</div>;
});

// Salam tenggelam lebih pelan daripada isi saat digulir
export function useSalam(gulir, salam) {
  useEffect(() => { const g = gulir.current, s = salam.current; if (!g || !s) return; const f = () => { const y = Math.max(0, g.scrollTop); if (y < 420 && !tenang()) { s.style.transform = `translate3d(0,${y * .28}px,0)`; s.style.opacity = 1 - y / 190; } }; g.addEventListener('scroll', f, { passive: true }); return () => g.removeEventListener('scroll', f); }, []);
}
// Tarik ke bawah: jarumnya berputar lalu kembali ke hari ini
export function useTarikSegar(gulir, langit, segarkan) {
  const f = useRef(segarkan); f.current = segarkan;
  useEffect(() => {
    const g = gulir.current; if (!g) return; let lalu = 0;
    tarikBawah(g, { boleh: e => !(e.target.closest && e.target.closest('.a-langit') && e.pointerType === 'mouse'), gerak: d => { const x = karet(d, 130); g.style.transform = `translate3d(0,${x}px,0)`; const n = Math.floor(x / 12); if (n !== lalu) { lalu = n; langit?.current?.dial?.paku.ke(0, 'riang', 4); if (x > 54) getar(4); } },
      lepas: d => { const x = karet(d, 130), n = new Nilai(x, y => { g.style.transform = y ? `translate3d(0,${y}px,0)` : ''; }); n.ambang = .2; n.set(x); n.ke(0, 'lembut'); if (x > 54) { const D = langit?.current?.dial; if (D) { D.n.ke(D.o.mulai, 'dial', -9); D.ke(D.o.mulai); } f.current?.(); } } });
  }, []);
}
export { B };
