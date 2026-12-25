// Aplikasi orang tua: empat tab, datanya sendiri (utils/ortu-store.js), dan tidak pernah memuat data siswa lain.
import { useEffect, useRef, useState } from 'react';
import './ortu.css';
import { Rangka, useRangka } from '../rangka';
import { Baris, Gulir, Kepala, Muka, Penjaga, Senyap, Tmb, bedaHari, dekat, guruSaya, jamTulis, tulisTgl } from '../dasar';
import { Gerhana, Pembuka } from '../masuk';
import { AjakNotifikasi, useAjak } from '../bersama/ajak';
import { Sambungan } from '../bersama/sambungan';
import { Obrolan, Pengumuman, isiSingkat } from '../bersama/pesan';
import { Rapor } from '../siswa/rapor';
import { useOrtu, panggilanAnak, peranOrtu, tulisRentang } from '../../utils/ortu-store';
import { Pekan, TugasAnak } from './pekan';
import { Izin } from './izin';
import { DataAnak, LembarDiri } from './data';

const TAB = [{ id: 'pekan', gerak: 'beranda', l: 'Pekan ini', i: 'beranda' }, { id: 'surat', gerak: 'izin', l: 'Izin', i: 'izin' }, { id: 'chat', gerak: 'pesan', l: 'Pesan', i: 'pesan' }, { id: 'data-anak', gerak: 'perisai', l: 'Data anak', i: 'perisai' }];
const INDUK = { rapor: 'pekan', 'tugas-anak': 'pekan', obrolan: 'chat' }, ID = new Set(TAB.map(t => t.id));

function PesanOrtu({ O, navigate }) {
  const g = O.fbGuru, akhir = O.getLastMsg(), n = O.getUnreadCount(), U = O.getBroadcasts(), kapan = t => (!t ? '' : bedaHari(t) === 0 ? jamTulis(t) : bedaHari(t) > -7 ? dekat(t) : tulisTgl(t, { pendek: true }));
  return <Gulir><Kepala judul="Pesan" sub={`Dengan ${guruSaya(O)}, dan pengumuman sekolah.`} />
    <button type="button" className={'a-baris a-baris-pesan' + (n ? ' a-baru' : '')} style={{ '--sela': '66px' }} onClick={() => navigate('obrolan', { id: g.id })}><Muka nama={g.nama} foto={O.getPhoto(g.id)} u={52} hidup={O.isOnline(g.id)} /><span><b>{g.nama}</b><small>{akhir ? `${akhir.fromId === g.id ? '' : 'Anda: '}${isiSingkat(akhir)}` : `${O.kelas.wali ? `Wali kelas ${O.kelas.rombel}` : `Guru ${g.mapel || ''}`}. Ketuk untuk menulis`}</small></span><span className="a-ujung-pesan"><small>{kapan(akhir?.ts)}</small>{n > 0 && <i>{n > 9 ? '9+' : n}</i>}</span></button>
    {U.length > 0 && <div className="a-umum-ortu">{U.map(b => <Pengumuman key={b.id} b={b} />)}</div>}
    {!U.length && !akhir && <Senyap gambar="bot" judul="Belum ada pesan" raut="biasa">Pengumuman dari guru juga muncul di sini.</Senyap>}</Gulir>;
}

// Pesan baru dan surat yang baru dibaca muncul sebagai butir di atas
function KabarOrtu({ O, navigate, atas }) {
  const { kabari } = useRangka(), pesan = O.getLastMsg(), lalu = useRef(null), dibaca = O.izin.filter(x => x.dibaca).map(x => x.k).join(), baca = useRef(null);
  useEffect(() => { const k = pesan?.key || '-'; if (lalu.current !== null && lalu.current !== k && pesan?.fromId === O.fbGuru.id && !pesan.read && atas !== 'obrolan') kabari(`Pesan dari ${guruSaya(O)}`, { sub: isiSingkat(pesan).slice(0, 90), ikon: 'pesan', w: 'langit', lama: 4600, saat: () => navigate('obrolan', { id: O.fbGuru.id }) }); lalu.current = k; }, [pesan?.key]);
  useEffect(() => { const L = dibaca.split(',').filter(Boolean), dulu = baca.current; baca.current = L; if (!dulu) return; const x = O.izin.find(i => i.dibaca && !dulu.includes(i.k)); if (x && atas !== 'surat') kabari('Suratnya sudah dibaca', { sub: `Izin ${tulisRentang(x.dari, x.sampai)}`, ikon: 'cekdua', w: 'langit', lama: 4600, saat: () => navigate('surat') }); }, [dibaca]);
  return null;
}

export default function AplikasiOrtu({ fb, ext, user, jejak, navigate, kembali, onLogout, push }) {
  const O = useOrtu(fb, user, ext), atas = jejak[jejak.length - 1].route, [ajak, nanti] = useAjak(push), [kenal, setKenal] = useState(false), siap = O.siap;
  useEffect(() => { if (siap) Gerhana.buka(); }, [siap]);
  // Pertama kali masuk: siapa yang memakai akun ini
  const perlu = siap && !!O.milik.akun && !O.milik.diri?.nama; useEffect(() => { if (!perlu) return; let sudah = ''; try { sudah = sessionStorage.getItem('a6.kenal') || ''; } catch { /* abaikan */ } if (sudah) return; const t = setTimeout(() => setKenal(true), 900); return () => clearTimeout(t); }, [perlu]);
  if (!siap) return <Pembuka />;
  if (!O.milik.akun) return <div className="a-hp"><div className="a-belakang"><div className="a-gulir"><div className="a-kolom" style={{ paddingTop: 'calc(var(--atas) + 70px)' }}><Senyap judul="Akses ini belum aktif" raut="biasa"><p>Minta {guruSaya(O)} mengaktifkannya lagi dari menu Orang tua.</p><Tmb gaya="utama" onClick={onLogout} style={{ marginTop: 12 }}>Keluar</Tmb></Senyap></div></div></div></div>;
  const isi = t => ({ ...t, titik: t.id === 'chat' ? O.getUnreadCount() : 0 }), tabs = TAB.map(isi), anak = panggilanAnak(O.profil), siswa = { id: O.anakId, uid: user.anakUid, nama: O.profil.nama, jenjang: O.profil.jenjang, role: 'siswa' };
  const layar = (r, p) => <Penjaga key={r}>{r === 'surat' ? <Izin O={O} /> : r === 'chat' ? (p.openChat ? <Obrolan user={user} store={O} navigate={navigate} id={O.fbGuru.id} /> : <PesanOrtu O={O} navigate={navigate} />) : r === 'obrolan' ? <Obrolan user={user} store={O} navigate={navigate} id={O.fbGuru.id} /> : r === 'data-anak' ? <DataAnak O={O} /> : r === 'rapor' ? <Rapor user={siswa} store={O} navigate={navigate} anak={anak} /> : r === 'tugas-anak' ? <TugasAnak O={O} /> : <Pekan O={O} navigate={navigate} keluar={onLogout} push={push} />}</Penjaga>;
  return <Rangka jejak={jejak} navigate={navigate} kembali={kembali} tabs={tabs} menu={[{ isi: tabs }]} isiLayar={layar} tabDari={r => (ID.has(r) ? r : INDUK[r] || null)} mundurTab={jejak[0].route === 'pekan' ? null : () => navigate('pekan')}
    kakiSamping={<Baris as="div" className="a-sisi-anak" sela={54} kiri={<Muka nama={O.profil.nama} foto={O.getPhoto(O.anakId)} u={42} />} judul={O.profil.nama} ket={`Kelas ${O.kelas.rombel || O.profil.jenjang}. ${peranOrtu(O.milik.diri, O.profil)}`} kanan={null} />}>
    <Sambungan />
    <KabarOrtu O={O} navigate={navigate} atas={atas} />
    {kenal && <LembarDiri O={O} pertama onTutup={() => { setKenal(false); try { sessionStorage.setItem('a6.kenal', '1'); } catch { /* abaikan */ } }} />}
    {ajak && !kenal && !perlu && <AjakNotifikasi ket={`Pesan dari ${guruSaya(O)} dan kabar surat izin langsung muncul di HP Ibu dan Bapak.`} izinkan={push.requestPushPermission} nanti={nanti} />}
  </Rangka>;
}
