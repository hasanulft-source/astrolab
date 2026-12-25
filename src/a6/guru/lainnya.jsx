// Guru, HP: semua menu yang tidak muat di bilah bawah, dikelompokkan menurut pekerjaannya.
import { Bagian, Gulir, Kepala } from '../dasar';
import { Ik } from '../ikon';
import { sesiTerbuka } from '../../utils/lab-store';
import { JENJANG } from '../../utils/kelas';

export function Lainnya({ store, navigate }) {
  const lapor = store.getUnreadReportCount?.() || 0, lab = store.getMateriList().filter(m => m.tipe === 'lab'), dibuka = lab.find(m => sesiTerbuka(m, store.waktuServer())), uji = store.getUjianList?.().find(u => u.status === 'aktif'), misi = JENJANG.filter(j => store.isMissionActive?.(j)), jalan = store.getTugas().filter(t => t.status !== 'scheduled').length;
  const surat = (store.suratOrtu?.() || []).filter(x => !x.dibaca).length, nOrtu = store.daftarOrtu?.().length || 0;
  const G = [
    ['Mengajar', [['buat-tugas', 'pena', 'Buat tugas', 'Tulis, impor Excel, atau dari draf', 1], ['tugas-guru', 'tugas', 'Tugas', `${jalan} tugas dan hasilnya`], ['absensi-guru', 'kalender', 'Absensi dan jadwal', 'Harian, rekap, dan jam mengajar'], ['materi-manager', 'buku', 'Materi', 'Isi bab, berkas, video, dan lab'], ['pantau', 'lab', 'Pantau lab', dibuka ? `${dibuka.judul} sedang dibuka` : lab.length ? `${lab.length} lab terpasang` : 'Belum ada lab', 0, dibuka && { materiId: dibuka.id }], ['mission-guru', 'target', 'Misi', misi.length ? `Berjalan di kelas ${misi.join(' dan ')}` : 'Belajar dari rumah']]],
    ['Nilai', [['nilai-akhir', 'grafik', 'Nilai akhir', 'Sumatif, STS, SAS, dan terbitkan'], ['ujian-guru', 'sidik', 'Mode ujian', uji ? `${uji.judul} sedang berjalan` : 'Ulangan tanpa kertas'], ['leaderboard', 'ranking', 'Peringkat', 'Papan kelas'], ['badge-manager', 'medali', 'Lencana', 'Beri dan atur'], ['arsip-tugas', 'arsip', 'Arsip tugas', 'Terbitkan lagi']]],
    ['Kelas', [['kelas-mapel', 'sekolah', 'Kelas dan mapel', `Kelas ${JENJANG.length > 3 ? `${JENJANG.slice(0, 2).join(', ')}, dan ${JENJANG.length - 2} lagi` : JENJANG.join(', ')}`], ['laporan-guru', 'bendera', 'Laporan siswa', lapor ? `${lapor} belum dibaca` : 'Tidak ada yang baru', 0, null, lapor], ['orang-tua', 'keluarga', 'Orang tua', surat ? `${surat} surat izin baru` : nOrtu ? `${nOrtu} punya akses` : 'Izin, kabar, dan akses', 0, null, surat], ['manajemen-siswa', 'tambahorang', 'Akun siswa', 'Tambah, impor, kartu masuk'], ['profil-guru', 'atur', 'Profil dan setelan', 'Semester, season, cadangan, tampilan']]]
  ];
  return <Gulir><Kepala judul="Lainnya" />{G.map(([j, L]) => <section key={j}><Bagian judul={j} /><div className="a-empat a-empat-menu">{L.map(([k, i, t, s, utama, p, n]) => <button type="button" key={k} data-tumbuh="" data-t={utama ? 'lab' : undefined} onClick={() => navigate(k, p || {})}><Ik n={i} u={26} /><span><b>{t}</b><small>{s}</small></span>{n > 0 && <i className="a-titik-menu">{n}</i>}</button>)}</div></section>)}</Gulir>;
}
