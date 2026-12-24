// Guru, HP: semua menu yang tidak muat di bilah bawah.
import { Gulir, Kepala } from '../dasar';
import { Ik } from '../ikon';

export function Lainnya({ store, navigate }) {
  const lapor = store.getUnreadReportCount?.() || 0;
  const isi = [
    ['buat-tugas', 'pena', 'Buat tugas', 'Tulis, impor Excel, atau dari draf', 1], ['tugas-guru', 'tugas', 'Tugas', 'Yang berjalan dan hasilnya'],
    ['absensi-guru', 'kalender', 'Absensi dan jadwal', 'Harian, rekap, dan jam mengajar'], ['nilai-akhir', 'grafik', 'Nilai akhir', 'Sumatif, STS, SAS, dan terbitkan'],
    ['materi-manager', 'buku', 'Materi', 'Bab, berkas, video, dan lab'], ['ujian-guru', 'sidik', 'Mode ujian', 'Layar siswa terkunci'],
    ['laporan-guru', 'bendera', 'Laporan siswa', lapor ? `${lapor} belum dibaca` : 'Tidak ada yang baru'], ['mission-guru', 'target', 'Misi', 'Tugas belajar dari rumah'],
    ['arsip-tugas', 'arsip', 'Arsip tugas', 'Terbitkan lagi'], ['leaderboard', 'ranking', 'Peringkat', 'Papan kelas'],
    ['badge-manager', 'medali', 'Lencana', 'Beri dan atur'], ['manajemen-siswa', 'tambahorang', 'Akun siswa', 'Tambah, impor, kartu masuk'], ['profil-guru', 'profil', 'Profil dan setelan', 'Season, cadangan, tampilan']
  ];
  return <Gulir><Kepala judul="Lainnya" /><div className="a-empat a-empat-menu">{isi.map(([k, i, j, s, u]) => <button type="button" key={k} data-tumbuh="" data-t={u ? 'lab' : undefined} onClick={() => navigate(k)}><Ik n={i} u={27} /><span><b>{j}</b><small>{s}</small></span></button>)}</div></Gulir>;
}
