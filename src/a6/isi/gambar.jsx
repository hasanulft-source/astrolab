// Gambar untuk tugas, materi, dan bab. Bab yang punya render 3D memakainya; sisanya digambar dari cincin dan ikon topiknya.
import { aset } from '../dasar';
import { Ik } from '../ikon';
import { cariTopik } from './topik';

export const LAB_GAMBAR = { troli: 'lab-troli', labi: 'lab-labi', rumput: 'lab-sawah', sawah: 'lab-sawah', sungai: 'lab-sungai', waktu: 'lab-bumi', musim: 'lab-bumi', bulan: 'lab-bulan', sorong: 'lab-ukur', es: 'lab-pemanasan', kalor: 'lab-pemanasan', mikroskop: 'lab-mikroskop', apung: 'lab-archimedes', lensa: 'lab-lensa', tuas: 'lab-tuas', katrol: 'lab-katrol', saring: 'lab-saring', suling: 'lab-suling', jantung: 'lab-jantung', mata: 'lab-mata', ercis1: 'lab-ercis', ercis2: 'lab-ercis', arus: 'lab-listrik', ohm: 'lab-listrik', seri: 'lab-paralel', paralel: 'lab-paralel', medan: 'lab-magnet', induksi: 'lab-induksi' };
export const wMapel = m => (m === 'Informatika' ? 'langit' : m === 'IPA' || !m ? 'petrol' : 'amber');
export const ikonMapel = m => ({ IPA: 'lab', Informatika: 'komputer', Fisika: 'kilat', Matematika: 'kisi', 'Koding dan KA': 'kode' }[m] || (m ? 'buku' : 'lab'));
export const renderBab = (mapel, jenjang, bab) => { const r = cariTopik(mapel, jenjang, bab)?.[3]; return r ? aset(r) : null; };
export const ikonBab = (mapel, jenjang, bab) => cariTopik(mapel, jenjang, bab)?.[2] || ikonMapel(mapel);

export function GambarBab({ mapel, jenjang = 'VII', bab, u = 96 }) {
  const src = renderBab(mapel, jenjang, bab); if (src) return <img src={src} alt="" draggable="false" />;
  return <span className="a-gambar-bab" data-w={wMapel(mapel)} aria-hidden="true">
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#fff">{[46, 70, 94, 118].map((r, i) => <circle key={r} cx="100" cy="100" r={r} strokeOpacity={.26 - i * .05} strokeWidth={i === 1 ? 10 : 1.4} strokeDasharray={i === 2 ? '2 9' : undefined} />)}</g><path d="M100 24l7 11-7 14-7-14z" fill="#f5a524" /></svg>
    <Ik n={ikonBab(mapel, jenjang, bab)} u={u} />
  </span>;
}
