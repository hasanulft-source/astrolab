// Menyusun ulang daftar dengan menarik pegangannya. Tiap baris perlu data-k, pegangannya data-pegang.
// Tingginya boleh berbeda-beda, dan daftar ikut bergulir kalau jari sampai ke tepi layar.
import { useEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import { B, Bunyi, Detak, getar, seret } from '../pegas';

export function useSusun(el, onPindah, { mati = false, celah = 10 } = {}) {
  const f = useRef(onPindah); f.current = onPindah;
  useEffect(() => {
    const e = el.current; if (!e || mati) return; const sc = e.closest('.a-gulir,.a-gulir-lembar'); let a = null;
    const atur = () => { const t = a.dy + (sc ? sc.scrollTop - a.s0 : 0), tengah = a.K[a.i].y + a.K[a.i].h / 2 + t; B(a.li).set({ y: t }); let ke = a.i; a.K.forEach((k, n) => { if (n > a.i && tengah > k.y + k.h / 2) ke = n; if (n < a.i && tengah < k.y + k.h / 2) ke = Math.min(ke, n); });
      if (ke === a.ke) return; a.ke = ke; getar(6); Bunyi.tik(); const h = a.K[a.i].h + celah; a.L.forEach((l, n) => { if (l !== a.li) B(l).ke({ y: n > a.i && n <= ke ? -h : n < a.i && n >= ke ? h : 0 }, 'lembut'); }); };
    return seret(e, { sumbu: 'xy', akar: sc || e, ambang: 3, saring: v => { const p = v.target.closest('[data-pegang]'); return !!p && p.closest('[data-k]')?.parentElement === e; },
      mulai: s => { const li = s.asal.closest('[data-k]'), L = [...e.children].filter(c => c.dataset.k); if (L.length < 2) return false; a = { li, L, i: L.indexOf(li), ke: L.indexOf(li), dy: 0, y: 0, s0: sc?.scrollTop || 0, K: L.map(l => ({ y: l.offsetTop, h: l.offsetHeight })) }; li.classList.add('a-angkat'); B(li).ke({ s: 1.025 }, 'cepat'); getar(10); Bunyi.letup();
        a.jalan = dt => { if (!a) return false; const H = sc?.clientHeight || 0, tepi = 86, v = !sc ? 0 : a.y < tepi ? -(tepi - a.y) : a.y > H - tepi ? a.y - H + tepi : 0; if (v) { sc.scrollTop += v * 6 * dt; atur(); } }; Detak.tambah(a.jalan); },
      gerak: g => { a.dy = g.dy; a.y = g.y; atur(); },
      lepas: g => { const { li, L, i, ke, K, jalan } = a, h = K[i].h + celah, t = B(li).p.y; Detak.buang(jalan); a = null; const jauh = ke > i ? K.slice(i + 1, ke + 1).reduce((x, k) => x + k.h + celah, 0) : -K.slice(ke, i).reduce((x, k) => x + k.h + celah, 0);
        L.forEach((l, n) => { if (l === li) return; const y = B(l).p.y || 0, tujuan = n > i && n <= ke ? -h : n < i && n >= ke ? h : 0; B(l).set({ y: y - tujuan }); }); if (ke !== i) flushSync(() => f.current(i, ke)); L.forEach(l => { if (l !== li) B(l).ke({ y: 0 }, 'lembut').then(() => { l.style.transform = ''; }); });
        B(li).set({ y: t - jauh, s: 1.025 }).ke({ y: 0, s: 1 }, 'lenting', { y: g.vy }).then(() => { li.classList.remove('a-angkat'); li.style.transform = ''; }); } });
  }, [mati]);
}
export const pindahkan = (a, i, k) => { const x = [...a], [s] = x.splice(i, 1); x.splice(k, 0, s); return x; };
// Panah atas dan bawah di pegangannya, untuk yang memakai papan ketik
export const panahSusun = (i, n, pindah) => e => { const k = e.key === 'ArrowUp' ? i - 1 : e.key === 'ArrowDown' ? i + 1 : -1; if (!['ArrowUp', 'ArrowDown'].includes(e.key)) return; e.preventDefault(); if (k < 0 || k >= n) return; const w = e.currentTarget.closest('[data-k]')?.parentElement; pindah(i, k); requestAnimationFrame(() => [...(w?.children || [])].filter(c => c.dataset.k)[k]?.querySelector('[data-pegang]')?.focus()); };
