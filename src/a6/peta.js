// Peta rute yang dibutuhkan sejak awal, sebelum layar tiap perannya selesai dimuat.
import { lebarKini } from './rangka';

export const TAB_SISWA = [{ id: 'home', gerak: 'beranda', l: 'Beranda', i: 'beranda' }, { id: 'leaderboard', gerak: 'ranking', l: 'Peringkat', i: 'ranking' }, { id: 'tugas', gerak: 'tugas', l: 'Tugas', i: 'tugas' }, { id: 'latihan-mandiri', gerak: 'mandiri', l: 'Mandiri', i: 'mandiri' }, { id: 'chat', gerak: 'pesan', l: 'Pesan', i: 'pesan' }, { id: 'profil', gerak: 'profil', l: 'Profil', i: 'profil' }];
export const TAB_GURU = [{ id: 'home-guru', gerak: 'beranda', l: 'Hari ini', i: 'beranda' }, { id: 'nilai-esai', gerak: 'tugas', l: 'Koreksi', i: 'tugas' }, { id: 'kelas', gerak: 'siswa', l: 'Siswa', i: 'orang' }, { id: 'chat', gerak: 'pesan', l: 'Pesan', i: 'pesan' }, { id: 'lainnya', gerak: 'lainnya', l: 'Lainnya', i: 'kisi' }];
export const MENU_GURU = [
  { isi: [{ id: 'home-guru', l: 'Hari ini', i: 'beranda' }, { id: 'nilai-esai', l: 'Koreksi', i: 'tugas' }, { id: 'kelas', l: 'Siswa', i: 'orang' }, { id: 'chat', l: 'Pesan', i: 'pesan' }] },
  { judul: 'Mengajar', isi: [{ id: 'absensi-guru', l: 'Absensi dan jadwal', i: 'kalender' }, { id: 'tugas-guru', l: 'Tugas', i: 'pena' }, { id: 'materi-manager', l: 'Materi', i: 'buku' }, { id: 'pantau', l: 'Pantau lab', i: 'lab' }, { id: 'mission-guru', l: 'Misi', i: 'bendera' }, { id: 'ujian-guru', l: 'Mode ujian', i: 'sidik' }] },
  { judul: 'Nilai', isi: [{ id: 'nilai-akhir', l: 'Nilai akhir', i: 'grafik' }, { id: 'leaderboard', l: 'Peringkat', i: 'ranking' }, { id: 'arsip-tugas', l: 'Arsip tugas', i: 'arsip' }] },
  { judul: 'Kelas', isi: [{ id: 'kelas-mapel', l: 'Kelas dan mapel', i: 'sekolah' }, { id: 'manajemen-siswa', l: 'Akun siswa', i: 'tambahorang' }, { id: 'orang-tua', l: 'Orang tua', i: 'keluarga' }, { id: 'badge-manager', l: 'Lencana', i: 'medali' }, { id: 'laporan-guru', l: 'Laporan siswa', i: 'bendera' }] }
];
export const SET = { ortu: new Set(['pekan', 'surat', 'chat', 'data-anak']), siswa: new Set(TAB_SISWA.map(t => t.id)), guru: new Set(TAB_GURU.map(t => t.id)), meja: new Set(MENU_GURU.flatMap(g => g.isi.map(x => x.id))) };
// Rute tab = lapisan dasar. Dengan parameter (mis. koreksi satu tugas) ia dibuka sebagai layar di atasnya.
export const adalahTab = peran => (r, p) => !Object.keys(p || {}).length && (peran === 'guru' ? (lebarKini() ? SET.meja.has(r) : SET.guru.has(r)) : peran === 'ortu' ? SET.ortu.has(r) : SET.siswa.has(r));
// Layar dorong menyalakan tab asalnya di menu
export const INDUK = { materi: 'latihan-mandiri', bab: 'latihan-mandiri', pelajaran: 'latihan-mandiri', cek: 'latihan-mandiri', latihan: 'latihan-mandiri', kartu: 'latihan-mandiri', bot: 'latihan-mandiri', lab: 'latihan-mandiri', 'tugas-detail': 'tugas', 'review-tugas': 'tugas', kerjakan: 'tugas', hasil: 'tugas', rapor: 'profil', persiapan: 'latihan-mandiri', mission: 'home', ujian: 'home', obrolan: 'chat', 'buat-tugas': 'tugas-guru', 'edit-tugas': 'tugas-guru', 'isi-bab': 'materi-manager', 'analisis-tugas': 'tugas-guru', 'profil-guru': 'lainnya', sesi: 'home-guru', jadwal: 'absensi-guru', 'satu-siswa': 'kelas', 'jawaban-siswa': 'kelas', 'buat-ujian': 'ujian-guru', 'ruang-ujian': 'ujian-guru' };

