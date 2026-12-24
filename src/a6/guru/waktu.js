// Penghitung waktu kelas. Hidup di luar lembarnya, jadi tetap berjalan walau lembarnya ditutup atau pindah layar.
import { useSyncExternalStore } from 'react';

let S = { akhir: 0, sisa: 0, jalan: false, lama: 10 }; const dengar = new Set(); let id = 0;
const ubah = x => { S = { ...S, ...x }; dengar.forEach(f => f()); };
const cek = () => { clearTimeout(id); if (!S.jalan) return; const sisa = S.akhir - Date.now(); if (sisa <= 0) { ubah({ jalan: false, sisa: 0, habis: (S.habis || 0) + 1 }); return; } id = setTimeout(cek, Math.min(sisa, 1000)); };
export const Waktu = {
  get: () => S, sisa: () => (S.jalan ? Math.max(0, S.akhir - Date.now()) : S.sisa),
  mulai: ms => { ubah({ akhir: Date.now() + ms, jalan: true, sisa: ms }); cek(); }, jeda: () => ubah({ sisa: Waktu.sisa(), jalan: false }), atur: menit => ubah({ lama: menit, sisa: 0, jalan: false }), henti: () => ubah({ sisa: 0, jalan: false })
};
export const useWaktu = () => useSyncExternalStore(f => { dengar.add(f); return () => dengar.delete(f); }, () => S);
export const tulisSisa = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}.${String(s % 60).padStart(2, '0')}`; };
