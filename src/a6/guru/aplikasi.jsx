// Aplikasi guru: rute ke layar, menu bawah (HP), menu samping (laptop), dan yang muncul sendiri.
import '../guru.css';
import { Rangka, lebarKini } from '../rangka';
import { Muka, Penjaga } from '../dasar';
import { INDUK, MENU_GURU, SET, TAB_GURU } from '../peta';
import { AjakNotifikasi, useAjak } from '../bersama/ajak';
import { ButirKabar } from '../bersama/butir';
import { Sambungan } from '../bersama/sambungan';
import { Lab } from '../bersama/lab';
import { Materi } from '../bersama/materi';
import { DaftarPesan, Obrolan } from '../bersama/pesan';
import { Bahasan } from '../siswa/bahasan';
import { Lainnya } from './lainnya';
import { HariIni } from './hari';
import { PenjagaWaktu, Sesi } from './sesi';
import { PantauLab } from './pantau';
import { Koreksi, jumlahKoreksi } from './koreksi';
import { DaftarSiswa, LencanaGuru, SatuSiswa } from './siswa';
import { BuatDariPaket, BuatTugas } from './buat';
import { AnalisisTugas, TugasGuru } from './tugas';
import { NilaiAkhir } from './nilai';
import { AbsensiGuru } from './jadwal';
import { MateriGuru } from './rak';
import { IsiBab } from './isi-bab';
import { Cek } from '../bab/cek';
import { Nanti, muatPelajaran } from '../bab/muat';
import { Latihan } from '../siswa/latihan';
import { KartuIngat } from '../siswa/kartu';
import { TanyaBot } from '../siswa/bot';
import { cariBab } from '../isi/bab/katalog';
import { LaporanGuru } from './lapor';
import { ArsipTugas } from './arsip';
import { AkunSiswa } from './akun';
import { OrangTua } from './ortu';
import { BuatUjian, RuangUjian, UjianGuru } from './ujian';
import { KelasMapel } from './kelas-mapel';
import { MisiGuru } from './misi';
import { PapanGuru } from './papan';
import { ProfilGuru } from './profil';

export default function AplikasiGuru({ user, store, jejak, navigate, kembali, onLogout, notifs, dismissNotif, push }) {
  const atas = jejak[jejak.length - 1], [ajak, nanti] = useAjak(push), foto = store.getPhoto(user.uid || user.id), nLapor = store.getUnreadReportCount?.() || 0, nSurat = store.suratOrtu().filter(x => !x.dibaca).length;
  const titik = { 'nilai-esai': jumlahKoreksi(store), chat: store.getUnreadCount(user.id), 'laporan-guru': nLapor, 'orang-tua': nSurat, lainnya: nLapor + nSurat }, isi = t => ({ ...t, titik: titik[t.id] || 0 }), set = () => (lebarKini() ? SET.meja : SET.guru);
  const u = { user, store, navigate };
  return (
    <Rangka jejak={jejak} navigate={navigate} kembali={kembali} tabs={TAB_GURU.map(isi)} menu={MENU_GURU.map(g => ({ ...g, isi: g.isi.map(isi) }))} isiLayar={(r, p) => <Penjaga key={r}>{layar(r, p, u, { keluar: onLogout, push })}</Penjaga>}
      tabDari={r => { const S = set(); if (S.has(r)) return r; const i = INDUK[r]; return i && S.has(i) ? i : lebarKini() ? null : 'lainnya'; }} mundurTab={jejak[0].route === 'home-guru' ? null : () => navigate('home-guru')}
      kakiSamping={<button type="button" className="a-sisi-orang" onClick={() => navigate('profil-guru')}><Muka nama={user.nama} foto={foto} u={42} /><span><b>{'Pak ' + (user.namaDisplay || 'Guru').replace(/^Pak /, '')}</b><small>{user.mapel}</small></span></button>}>
      <Sambungan />
      <ButirKabar notifs={notifs} dismiss={dismissNotif} navigate={navigate} guru atas={atas.route} />
      {ajak && <AjakNotifikasi ket="Siswa mengumpulkan tugas atau mengirim pesan, HP-mu langsung memberi tahu." izinkan={push.requestPushPermission} nanti={nanti} />}
      <PenjagaWaktu />
    </Rangka>
  );
}

function layar(r, p, u, { keluar, push }) {
  const { user, store, navigate } = u, S = { ...u, user: { ...user, jenjang: cariBab(p.isi)?.tingkat || user.jenjang } }; // S: melihat isi bab seperti siswa di tingkat itu
  switch (r) {
    case 'absensi-guru': case 'jadwal': return <AbsensiGuru key={r + JSON.stringify(p)} store={store} navigate={navigate} tab={r === 'jadwal' ? 'jadwal' : p.tab} />;
    case 'tugas-guru': return <TugasGuru {...u} />;
    case 'buat-tugas': return p.paket ? <BuatDariPaket {...u} {...p} /> : <BuatTugas {...u} {...p} />;
    case 'edit-tugas': return <BuatTugas {...u} key={p.tugasId} editId={p.tugasId} />;
    case 'leaderboard': return <PapanGuru store={store} navigate={navigate} />;
    case 'chat': return p.openChat ? <Obrolan user={user} store={store} navigate={navigate} id={p.openChat} /> : <DaftarPesan user={user} store={store} navigate={navigate} />;
    case 'obrolan': return <Obrolan user={user} store={store} navigate={navigate} id={p.id} />;
    case 'materi': return <Materi user={user} store={store} navigate={navigate} materiId={p.materiId} />;
    case 'lab': return <Lab store={store} user={user} {...p} />;
    case 'isi-bab': return <IsiBab {...u} {...p} />;
    case 'pelajaran': return <Nanti nama="Pelajaran" muat={muatPelajaran} {...S} id={p.isi} p={p.p} />;
    case 'latihan': return <Latihan {...S} {...p} />;
    case 'cek': return <Cek key={p.isi + p.jenis} {...S} {...p} />;
    case 'kartu': return <KartuIngat {...S} {...p} />;
    case 'bot': return <TanyaBot {...S} {...p} />;
    case 'kelas': return <DaftarSiswa {...u} />;
    case 'satu-siswa': return <SatuSiswa {...u} id={p.id} />;
    case 'jawaban-siswa': return <Bahasan {...u} tugasId={p.tugasId} siswaId={p.siswaId} />;
    case 'analisis-tugas': return <AnalisisTugas {...u} tugasId={p.tugasId} />;
    case 'badge-manager': return <LencanaGuru store={store} />;
    case 'nilai-esai': return <Koreksi {...u} tugasId={p.tugasId} />;
    case 'arsip-tugas': case 'bank-soal': return <ArsipTugas store={store} navigate={navigate} />;
    case 'manajemen-siswa': return <AkunSiswa store={store} navigate={navigate} kelas={p.jenjang} />;
    case 'kelas-mapel': return <KelasMapel store={store} navigate={navigate} />;
    case 'laporan-guru': return <LaporanGuru {...u} />;
    case 'orang-tua': return <OrangTua key={p.id || '-'} store={store} navigate={navigate} id={p.id} />;
    case 'nilai-akhir': return <NilaiAkhir key={JSON.stringify(p)} store={store} user={user} {...p} />;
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
