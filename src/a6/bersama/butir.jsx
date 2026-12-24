// Kabar dari kait notifikasi ditampilkan sebagai butir di atas layar
import { useEffect, useRef } from 'react';
import { useRangka } from '../rangka';

export function ButirKabar({ notifs, dismiss, navigate, guru, atas }) {
  const { kabari } = useRangka(), sudah = useRef(new Set());
  useEffect(() => {
    notifs.forEach(n => {
      if (sudah.current.has(n.id)) return; sudah.current.add(n.id);
      if (n.type === 'badge' && (atas === 'hasil' || atas === 'kerjakan')) return dismiss(n.id); // sudah dirayakan di layar hasil
      const m = { tugas: ['tugas', 'amber', 'tugas'], submission: ['cekdua', 'petrol', 'tugas-guru'], pesan: ['pesan', 'langit', 'chat'], badge: ['medali', 'amber', 'profil'] }[n.type] || ['lonceng', 'petrol', null];
      kabari(n.title.replace(/!$/, '').replace(/^Badge/, 'Lencana'), { sub: n.message, ikon: m[0], w: m[1], lama: 4600, saat: m[2] && !(guru && m[2] === 'profil') ? () => navigate(m[2]) : undefined }); dismiss(n.id);
    });
  }, [notifs]);
  return null;
}
