// Setelan tampilan per perangkat: malam, bunyi, kurangi gerak, ukuran huruf. Tidak ikut terhapus saat keluar akun.
import { useSyncExternalStore } from 'react';
import { Setelan } from './pegas';

const KUNCI = 'a6.setelan', dengar = new Set();
export const UKURAN = [1, 1.08, 1.16, 1.25], NAMA_UKURAN = ['Biasa', 'Agak besar', 'Besar', 'Sangat besar'];
let potret = { ...Setelan };

function terap() {
  const h = document.documentElement;
  h.dataset.tema = Setelan.malam ? 'malam' : 'siang';
  h.style.setProperty('--sk', UKURAN[Setelan.huruf] || 1); h.dataset.huruf = Setelan.huruf || 0;
  h.classList.toggle('a-tenang', !!Setelan.tenang);
  potret = { ...Setelan };
}
export function muatSetelan() {
  try { const s = JSON.parse(localStorage.getItem(KUNCI) || '{}'); for (const k of ['tenang', 'bunyi', 'malam']) if (typeof s[k] === 'boolean') Setelan[k] = s[k]; if (UKURAN[s.huruf]) Setelan.huruf = s.huruf; } catch { /* penyimpanan diblokir: pakai bawaan */ }
  terap();
}
export function ubahSetelan(o) {
  Object.assign(Setelan, o); terap();
  try { localStorage.setItem(KUNCI, JSON.stringify(potret)); } catch { /* tetap berlaku sampai aplikasi ditutup */ }
  dengar.forEach(f => f());
}
export const useSetelan = () => useSyncExternalStore(f => { dengar.add(f); return () => dengar.delete(f); }, () => potret);
