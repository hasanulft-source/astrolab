// Semua bahan satu BAB untuk satu siswa: isi bawaan, berkas dari guru, soal, lab, dan tugasnya. Dipakai Mandiri dan halaman BAB.
import { collectLatihanPool, dedupSoal, kunciSoal } from '../../utils/latihan';
import { cariLab } from '../../utils/lab-store';
import { cariTopik } from '../isi/topik';
import { cariBab } from '../isi/bab/katalog';
import { majuIsi, paketBab, semesterIsi, semesterKini, susunBab, terbitIsi } from '../../utils/isi-bab';
import { mapelJenjang } from '../../utils/kelas';

export const TANPA_BAB = 'Umum';
export function bahanMapel(store, user, mapel) {
  const materi = store.getMateriList().filter(m => m.jenjang === user.jenjang && m.mapel === mapel), kolam = collectLatihanPool(store, user.jenjang, true)[mapel] || {}, S = susunBab(store, user.jenjang, mapel, new Set([...materi.map(m => m.bab || TANPA_BAB), ...Object.keys(kolam)]));
  const lengkap = x => {
    const B_ = materi.filter(m => x.nama.includes(m.bab || TANPA_BAB)).sort((a, b) => (a.urutan || 0) - (b.urutan || 0)), berkas = B_.filter(m => m.tipe !== 'lab'), labs = B_.filter(m => m.tipe === 'lab' && cariLab(m.labId)), soal = dedupSoal(x.nama.flatMap(n => kolam[n] || [])), sudah = new Set(x.nama.flatMap(n => [...store.getLatihanSeen(mapel, n)])), dilatih = soal.filter(s => sudah.has(kunciSoal(s))).length;
    // Lab bawaan yang belum dipasang guru tetap bisa dibuka
    Object.values(x.isi?.lab || {}).forEach(id => { if (!labs.some(m => m.labId === id)) labs.push(materiLab(id, user.jenjang)); });
    const m = x.isi ? majuIsi(store, x.isi) : null, total = berkas.length + soal.length + labs.length, nB = berkas.filter(y => store.isMateriDone(y.id)).length + labs.filter(y => store.isMateriDone(y.id) || store.getLabSaya(y.labId)?.tuntas).length;
    return { ...x, mapel, berkas, labs, soal, dilatih, m, maju: m ? m.maju : total ? (nB + dilatih) / total : 0, topik: cariTopik(mapel, x.tingkat || user.jenjang, x.bab)?.[0] };
  };
  return { kini: S.kini.map(lengkap), lalu: S.lalu.map(lengkap) };
}
export const materiLab = (labId, jenjang) => { const l = cariLab(labId); return l && { id: 'lab:' + labId, tipe: 'lab', labId, judul: l.judul, mapel: l.mapel, jenjang, bab: l.bab, bawaan: true }; };
export const ketMaju = x => (x.m ? (x.m.beres === x.m.n ? 'Semua pertemuan tuntas' : x.m.mulai ? `${x.m.beres} dari ${x.m.n} pertemuan tuntas` : `${x.m.n} pertemuan`) : x.maju ? `${Math.round(x.maju * 100)} persen selesai` : 'Belum dimulai');
export const temukanBab = (store, user, mapel, id, bab) => { const { kini, lalu } = bahanMapel(store, user, mapel), cocok = x => (id ? x.id === id : x.nama.includes(bab)); return kini.find(cocok) || (lalu.some(cocok) ? { ...lalu.find(cocok), lewat: true } : null); };
export const mapelBab = id => cariBab(id)?.mapel;
// Bab bawaan yang sudah terbit di semester ini dan belum selesai. Yang sudah mulai dipelajari didahulukan.
export function babBerjalan(store, user) {
  const kini = semesterKini(store);
  return mapelJenjang(user.jenjang).flatMap(m => paketBab(m, user.jenjang)).filter(b => terbitIsi(store, b) && semesterIsi(store, b) === kini).map(b => ({ b: cariBab(b.id), m: majuIsi(store, b) })).filter(x => x.m.beres < x.m.n || !x.m.akhir).sort((x, y) => (y.m.mulai ? 1 : 0) - (x.m.mulai ? 1 : 0) || x.b.no - y.b.no)[0] || null;
}
