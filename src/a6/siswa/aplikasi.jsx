// Aplikasi siswa: rute ke layar, menu, dan yang muncul sendiri (kabar, ajakan notifikasi, rekap semester).
import { Rangka } from '../rangka';
import { Muka, Penjaga } from '../dasar';
import { INDUK, SET, TAB_SISWA } from '../peta';
import { AjakNotifikasi, useAjak } from '../bersama/ajak';
import { ButirKabar } from '../bersama/butir';
import { Sambungan } from '../bersama/sambungan';
import { Lab } from '../bersama/lab';
import { Materi } from '../bersama/materi';
import { DaftarPesan, Obrolan } from '../bersama/pesan';
import { RekapOtomatis } from '../bersama/rekap';
import { Beranda } from './beranda';
import { DaftarTugas, DetailTugas } from './tugas';
import { Kuis } from './kuis';
import { Hasil } from './hasil';
import { Bahasan } from './bahasan';
import { Peringkat } from './peringkat';
import { Profil, terbuka } from './profil';
import { Rapor } from './rapor';
import { Mandiri } from './mandiri';
import { Latihan } from './latihan';
import { KartuIngat } from './kartu';
import { TanyaBot } from './bot';
import { Persiapan } from './persiapan';
import { Misi } from './misi';
import { Ujian } from './ujian';

export default function AplikasiSiswa({ user, store, jejak, navigate, kembali, onLogout, notifs, dismissNotif, push }) {
  const atas = jejak[jejak.length - 1], [ajak, nanti, menunggu] = useAjak(push), foto = store.getPhoto(user.uid || user.id), nPesan = store.getUnreadCount(user.id);
  const tabs = TAB_SISWA.map(t => ({ ...t, titik: t.id === 'chat' ? nPesan : 0, muka: t.id === 'profil' ? <Muka nama={user.nama} foto={foto} u={25} /> : undefined }));
  // Yang dimatikan teman di "Siapa yang melihat apa" tidak ditampilkan ke siswa lain
  const tutup = (id, k) => id !== user.id && id !== user.uid && !terbuka(store, store.getAllSiswa().find(a => a.uid === id)?.id || id, k), toko = { ...store, getPhoto: id => (tutup(id, 'foto') ? null : store.getPhoto(id)), isOnline: id => !tutup(id, 'aktif') && store.isOnline(id), getLastSeen: id => (tutup(id, 'aktif') ? null : store.getLastSeen(id)) };
  const kunci = r => r === 'kerjakan' || r === 'ujian', u = { user, store: toko, navigate };
  return (
    <Rangka jejak={jejak} navigate={navigate} kembali={kembali} tabs={tabs} menu={[{ isi: tabs.map(t => ({ ...t, muka: undefined })) }]} isiLayar={(r, p) => <Penjaga key={r}>{layar(r, p, u, { keluar: onLogout, push })}</Penjaga>} terkunci={kunci}
      tabDari={r => (SET.siswa.has(r) ? r : INDUK[r] && SET.siswa.has(INDUK[r]) ? INDUK[r] : null)} mundurTab={jejak[0].route === 'home' ? null : () => navigate('home')}
      kakiSamping={<button type="button" className="a-sisi-orang" onClick={() => navigate('profil')}><Muka nama={user.nama} foto={foto} u={42} /><span><b>{user.namaDisplay}</b><small>Kelas {user.jenjang}</small></span></button>}>
      <Sambungan ket={kunci(atas.route) ? ', jawabanmu aman' : ''} />
      <ButirKabar notifs={notifs} dismiss={dismissNotif} navigate={navigate} atas={atas.route} />
      {ajak && !kunci(atas.route) && <AjakNotifikasi ket="Tugas baru, tenggat yang hampir lewat, dan pesan dari guru langsung muncul di HP-mu." izinkan={push.requestPushPermission} nanti={nanti} />}
      <RekapOtomatis store={store} tahan={ajak || menunggu || kunci(atas.route)} />
    </Rangka>
  );
}

function layar(r, p, u, { keluar, push }) {
  const { user, store } = u;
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
