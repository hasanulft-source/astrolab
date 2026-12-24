// Peta seluruh aplikasi: rute → layar, menu bawah, menu samping, kabar, dan ajakan notifikasi.
import { useEffect, useRef, useState } from 'react';
import { Lembar, Rangka, lebarKini, useLayar, useRangka } from './rangka';
import { KepalaPulang, Maskot, Muka, Penjaga, Tmb } from './dasar';
import { Lainnya } from './guru/lainnya';
import { HariIni } from './guru/hari';
import { PenjagaWaktu, Sesi } from './guru/sesi';
import { PantauLab } from './guru/pantau';
import { Koreksi, jumlahKoreksi } from './guru/koreksi';
import { DaftarSiswa, LencanaGuru, SatuSiswa } from './guru/siswa';
import { BuatTugas } from './guru/buat';
import { AnalisisTugas, TugasGuru } from './guru/tugas';
import { NilaiAkhir } from './guru/nilai';
import { AbsensiGuru } from './guru/jadwal';
import { MateriGuru } from './guru/rak';
import { LaporanGuru } from './guru/lapor';
import { ArsipTugas } from './guru/arsip';
import { AkunSiswa } from './guru/akun';
import { BuatUjian, RuangUjian, UjianGuru } from './guru/ujian';
import { MisiGuru } from './guru/misi';
import { PapanGuru } from './guru/papan';
import { ProfilGuru } from './guru/profil';
import { Beranda } from './siswa/beranda';
import { DaftarTugas, DetailTugas } from './siswa/tugas';
import { Kuis } from './siswa/kuis';
import { Hasil } from './siswa/hasil';
import { Bahasan } from './siswa/bahasan';
import { Peringkat } from './siswa/peringkat';
import { Profil, terbuka } from './siswa/profil';
import { Rapor } from './siswa/rapor';
import { Mandiri } from './siswa/mandiri';
import { Latihan } from './siswa/latihan';
import { KartuIngat } from './siswa/kartu';
import { TanyaBot } from './siswa/bot';
import { Persiapan } from './siswa/persiapan';
import { Misi } from './siswa/misi';
import { Ujian } from './siswa/ujian';
import { Materi } from './bersama/materi';
import { Lab } from './bersama/lab';
import { DaftarPesan, Obrolan } from './bersama/pesan';
import * as L from './lama';

// Halaman lama di dalam kerangka baru. judul diisi kalau halamannya tidak punya tombol kembali sendiri.
export function Lama({ judul, children, tanpaAtas }) {
  const { dorong } = useLayar();
  return <div className={'a-gulir a-gulir-lama' + (judul && dorong ? ' a-berkepala' : '')}>{judul && dorong && <KepalaPulang judul={judul} />}<div className={'a-lama' + (tanpaAtas ? ' a-tanpa-atas' : '')}><main className="main">{children}</main></div></div>;
}

const TAB_SISWA = [{ id: 'home', gerak: 'beranda', l: 'Beranda', i: 'beranda' }, { id: 'leaderboard', gerak: 'ranking', l: 'Peringkat', i: 'ranking' }, { id: 'tugas', gerak: 'tugas', l: 'Tugas', i: 'tugas' }, { id: 'latihan-mandiri', gerak: 'mandiri', l: 'Mandiri', i: 'mandiri' }, { id: 'chat', gerak: 'pesan', l: 'Pesan', i: 'pesan' }, { id: 'profil', gerak: 'profil', l: 'Profil', i: 'profil' }];
const TAB_GURU = [{ id: 'home-guru', gerak: 'beranda', l: 'Hari ini', i: 'beranda' }, { id: 'nilai-esai', gerak: 'tugas', l: 'Koreksi', i: 'tugas' }, { id: 'kelas', gerak: 'siswa', l: 'Siswa', i: 'orang' }, { id: 'chat', gerak: 'pesan', l: 'Pesan', i: 'pesan' }, { id: 'lainnya', gerak: 'lainnya', l: 'Lainnya', i: 'kisi' }];
const MENU_GURU = [
  { isi: [{ id: 'home-guru', l: 'Hari ini', i: 'beranda' }, { id: 'nilai-esai', l: 'Koreksi', i: 'tugas' }, { id: 'kelas', l: 'Siswa', i: 'orang' }, { id: 'chat', l: 'Pesan', i: 'pesan' }] },
  { judul: 'Mengajar', isi: [{ id: 'absensi-guru', l: 'Absensi dan jadwal', i: 'kalender' }, { id: 'tugas-guru', l: 'Tugas', i: 'pena' }, { id: 'materi-manager', l: 'Materi', i: 'buku' }, { id: 'pantau', l: 'Pantau lab', i: 'lab' }, { id: 'mission-guru', l: 'Misi', i: 'bendera' }, { id: 'ujian-guru', l: 'Mode ujian', i: 'sidik' }] },
  { judul: 'Nilai', isi: [{ id: 'nilai-akhir', l: 'Nilai akhir', i: 'grafik' }, { id: 'leaderboard', l: 'Peringkat', i: 'ranking' }, { id: 'arsip-tugas', l: 'Arsip tugas', i: 'arsip' }] },
  { judul: 'Kelas', isi: [{ id: 'manajemen-siswa', l: 'Akun siswa', i: 'tambahorang' }, { id: 'badge-manager', l: 'Lencana', i: 'medali' }, { id: 'laporan-guru', l: 'Laporan siswa', i: 'bendera' }] }
];
const SET = { siswa: new Set(TAB_SISWA.map(t => t.id)), guru: new Set(TAB_GURU.map(t => t.id)), meja: new Set(MENU_GURU.flatMap(g => g.isi.map(x => x.id))) };
// Rute tab = lapisan dasar. Dengan parameter (mis. koreksi satu tugas) ia dibuka sebagai layar di atasnya.
export const adalahTab = guru => (r, p) => !Object.keys(p || {}).length && (guru ? (lebarKini() ? SET.meja.has(r) : SET.guru.has(r)) : SET.siswa.has(r));
// Layar dorong menyalakan tab asalnya di menu
const INDUK = { materi: 'latihan-mandiri', latihan: 'latihan-mandiri', kartu: 'latihan-mandiri', bot: 'latihan-mandiri', lab: 'latihan-mandiri', 'tugas-detail': 'tugas', 'review-tugas': 'tugas', kerjakan: 'tugas', hasil: 'tugas', rapor: 'profil', persiapan: 'latihan-mandiri', mission: 'home', ujian: 'home', obrolan: 'chat', 'buat-tugas': 'tugas-guru', 'edit-tugas': 'tugas-guru', 'analisis-tugas': 'tugas-guru', 'profil-guru': 'lainnya', sesi: 'home-guru', jadwal: 'absensi-guru', 'satu-siswa': 'kelas', 'jawaban-siswa': 'kelas', 'buat-ujian': 'ujian-guru', 'ruang-ujian': 'ujian-guru' };

// Kabar dari kait notifikasi lama ditampilkan sebagai butir di atas
function Kabar({ notifs, dismiss, navigate, guru, atas }) {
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

function AjakNotifikasi({ guru, izinkan, nanti }) {
  return <Lembar onTutup={nanti}>{({ tutup }) => <div className="a-pin a-ajak"><Maskot jenis="bot" raut="senang" l={150} className="a-melayang" /><h2>Nyalakan kabar</h2><p>{guru ? 'Siswa mengumpulkan tugas atau mengirim pesan, HP-mu langsung memberi tahu.' : 'Tugas baru, tenggat yang hampir lewat, dan pesan dari guru langsung muncul di HP-mu.'}</p><Tmb gaya="utama lebar" onClick={() => { izinkan(); tutup(); }}>Nyalakan</Tmb><Tmb gaya="polos lebar" onClick={() => tutup()}>Nanti saja</Tmb></div>}</Lembar>;
}

export function Aplikasi({ user, store, jejak, navigate, kembali, onLogout, notifs, dismissNotif, push, K }) {
  const guru = user.role === 'guru', atas = jejak[jejak.length - 1], [ajak, setAjak] = useState(false);
  useEffect(() => { if (!push.showPushPrompt) return; let kapan = 0; try { kapan = +localStorage.getItem('a6.ajak') || 0; } catch { /* abaikan */ } if (Date.now() - kapan < 2 * 86400000) return; const t = setTimeout(() => setAjak(true), 2600); return () => clearTimeout(t); }, [push.showPushPrompt]);
  const foto = store.getPhoto(user.uid || user.id), nPesan = store.getUnreadCount(user.id), nLapor = guru ? store.getUnreadReportCount?.() || 0 : 0;
  const titik = { 'nilai-esai': guru ? jumlahKoreksi(store) : 0, chat: nPesan, 'laporan-guru': nLapor, lainnya: nLapor };
  const isi = t => ({ ...t, titik: titik[t.id] || 0, muka: t.id === 'profil' ? <Muka nama={user.nama} foto={foto} u={25} /> : undefined });
  const tabs = (guru ? TAB_GURU : TAB_SISWA).map(isi), menu = guru ? MENU_GURU.map(g => ({ ...g, isi: g.isi.map(isi) })) : [{ isi: TAB_SISWA.map(t => ({ ...isi(t), muka: undefined })) }];
  // Yang dimatikan teman di "Siapa yang melihat apa" tidak ditampilkan ke siswa lain; guru tetap melihat semuanya
  const tutup = (id, k) => id !== user.id && id !== user.uid && !terbuka(store, id, k), toko = guru ? store : { ...store, getPhoto: id => (tutup(id, 'foto') ? null : store.getPhoto(id)), isOnline: id => !tutup(id, 'aktif') && store.isOnline(id), getLastSeen: id => (tutup(id, 'aktif') ? null : store.getLastSeen(id)) };
  const s = { user, store: toko, navigate, K, keluar: onLogout, push };
  const kunci = r => r === 'kerjakan' || r === 'ujian';
  const layar = (r, p) => <Penjaga key={r}>{guru ? layarGuru(r, p, s) : layarSiswa(r, p, s)}</Penjaga>;
  return (
    <Rangka jejak={jejak} navigate={navigate} kembali={kembali} tabs={tabs} menu={menu} isiLayar={layar} terkunci={kunci}
      tabDari={r => { const set = guru ? (lebarKini() ? SET.meja : SET.guru) : SET.siswa; if (set.has(r)) return r; const i = INDUK[r]; return i && set.has(i) ? i : guru ? (lebarKini() ? null : 'lainnya') : null; }}
      mundurTab={jejak[0].route === (guru ? 'home-guru' : 'home') ? null : () => navigate(guru ? 'home-guru' : 'home')}
      kakiSamping={<button type="button" className="a-sisi-orang" onClick={() => navigate(guru ? 'profil-guru' : 'profil')}><Muka nama={user.nama} foto={foto} u={42} /><span><b>{guru ? 'Pak ' + (user.namaDisplay || 'Guru').replace(/^Pak /, '') : user.namaDisplay}</b><small>{guru ? user.mapel : 'Kelas ' + user.jenjang}</small></span></button>}>
      <Kabar notifs={notifs} dismiss={dismissNotif} navigate={navigate} guru={guru} atas={atas.route} />
      {ajak && !kunci(atas.route) && <AjakNotifikasi guru={guru} izinkan={push.requestPushPermission} nanti={() => { setAjak(false); push.dismissPushPrompt(); try { localStorage.setItem('a6.ajak', String(Date.now())); } catch { /* abaikan */ } }} />}
      {guru && <PenjagaWaktu />}
      {!guru && <L.RekapOtomatis store={store} tahan={ajak || push.showPushPrompt || kunci(atas.route)} />}
    </Rangka>
  );
}

function layarSiswa(r, p, { user, store, navigate, keluar, push }) {
  const u = { user, store, navigate };
  switch (r) {
    case 'leaderboard': return <Peringkat {...u} />;
    case 'tugas': return <DaftarTugas {...u} />;
    case 'tugas-detail': return <DetailTugas {...u} tugasId={p.tugasId} />;
    case 'review-tugas': return <Bahasan {...u} tugasId={p.tugasId} />;
    case 'kerjakan': return <Kuis {...u} tugasId={p.tugasId} />;
    case 'hasil': return <Hasil {...u} tugasId={p.tugasId} H={p.H} />;
    case 'profil': return <Profil {...u} keluar={keluar} push={push} />;
    case 'rapor': return <Rapor {...u} />;
    case 'latihan-mandiri': return <Mandiri {...u} />;
    case 'latihan': return <Latihan {...u} {...p} />;
    case 'kartu': return <KartuIngat user={user} mapel={p.mapel} bab={p.bab} />;
    case 'bot': return <TanyaBot user={user} mapel={p.mapel} bab={p.bab} />;
    case 'materi': return <Materi {...u} materiId={p.materiId} />;
    case 'lab': return <Lab store={store} user={user} materiId={p.materiId} />;
    case 'persiapan': return <Persiapan {...u} paketId={p.paketId} mapel={p.mapel} />;
    case 'mission': return <Misi {...u} />;
    case 'ujian': return <Ujian user={user} store={store} />;
    case 'chat': return p.openChat ? <Obrolan {...u} id={p.openChat} /> : <DaftarPesan {...u} />;
    case 'obrolan': return <Obrolan {...u} id={p.id} />;
    default: return <Beranda {...u} />;
  }
}

function layarGuru(r, p, { user, store, navigate, keluar, push }) {
  const u = { user, store, navigate };
  switch (r) {
    case 'absensi-guru': case 'jadwal': return <AbsensiGuru key={r + JSON.stringify(p)} store={store} navigate={navigate} tab={r === 'jadwal' ? 'jadwal' : p.tab} />;
    case 'tugas-guru': return <TugasGuru {...u} />;
    case 'buat-tugas': return <BuatTugas {...u} {...p} />;
    case 'edit-tugas': return <BuatTugas {...u} key={p.tugasId} editId={p.tugasId} />;
    case 'leaderboard': return <PapanGuru store={store} navigate={navigate} />;
    case 'chat': return p.openChat ? <Obrolan user={user} store={store} navigate={navigate} id={p.openChat} /> : <DaftarPesan user={user} store={store} navigate={navigate} />;
    case 'obrolan': return <Obrolan user={user} store={store} navigate={navigate} id={p.id} />;
    case 'materi': return <Materi user={user} store={store} navigate={navigate} materiId={p.materiId} />;
    case 'lab': return <Lab store={store} user={user} materiId={p.materiId} />;
    case 'kelas': return <DaftarSiswa {...u} />;
    case 'satu-siswa': return <SatuSiswa {...u} id={p.id} />;
    case 'jawaban-siswa': return <Bahasan {...u} tugasId={p.tugasId} siswaId={p.siswaId} />;
    case 'analisis-tugas': return <AnalisisTugas {...u} tugasId={p.tugasId} />;
    case 'badge-manager': return <LencanaGuru store={store} />;
    case 'nilai-esai': return <Koreksi {...u} tugasId={p.tugasId} />;
    case 'arsip-tugas': case 'bank-soal': return <ArsipTugas store={store} navigate={navigate} />;
    case 'manajemen-siswa': return <AkunSiswa store={store} navigate={navigate} />;
    case 'laporan-guru': return <LaporanGuru {...u} />;
    case 'nilai-akhir': return <NilaiAkhir key={JSON.stringify(p)} store={store} {...p} />;
    case 'profil-guru': return <ProfilGuru {...u} keluar={keluar} push={push} />;
    case 'materi-manager': return <MateriGuru store={store} navigate={navigate} {...p} />;
    case 'mission-guru': return <MisiGuru {...u} />;
    case 'ujian-guru': return <UjianGuru store={store} navigate={navigate} />;
    case 'buat-ujian': return <BuatUjian store={store} navigate={navigate} {...p} />;
    case 'ruang-ujian': return <RuangUjian {...u} id={p.id} />;
    case 'sesi': return <Sesi {...u} {...p} />;
    case 'pantau': return <PantauLab {...u} materiId={p.materiId} />;
    case 'lainnya': return <Lainnya store={store} navigate={navigate} />;
    default: return <HariIni {...u} keluar={keluar} push={push} />;
  }
}
