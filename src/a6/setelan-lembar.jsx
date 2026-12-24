// Lembar setelan: tampilan malam, bunyi, gerak, ukuran huruf, notifikasi, dan keluar akun. Dipakai siswa dan guru.
import { useState } from 'react';
import { Bunyi, getar } from './pegas';
import { Lembar, Tanya } from './rangka';
import { BarisSetelan, Saklar, Tmb, Ubin } from './dasar';
import { NAMA_UKURAN, ubahSetelan, useSetelan } from './setelan';
import { Gerhana } from './masuk';

export function LembarSetelan({ onTutup, keluar, push, kaki, ketKabar = 'Tugas baru, tenggat, dan pesan' }) {
  const s = useSetelan(), [tanya, setTanya] = useState(false), [izin, setIzin] = useState(push?.pushPermission);
  // Tema berganti seperti gerhana: bayangannya keluar dari saklar yang disentuh
  const malam = async (v, e) => { const r = e.getBoundingClientRect(); await Gerhana.tutup(r.left + r.width / 2, r.top + r.height / 2); ubahSetelan({ malam: v }); Gerhana.buka(); };
  const nyalakan = async () => { await push.requestPushPermission(); setIzin(typeof Notification !== 'undefined' ? Notification.permission : 'denied'); };
  return <Lembar judul="Setelan" onTutup={onTutup}>{({ tutup }) => <>
    <BarisSetelan i="bulan" w="langit" judul="Tampilan malam" ket="Lebih redup untuk belajar malam"><Saklar nyala={s.malam} label="Tampilan malam" ubah={v => malam(v, document.activeElement || document.body)} /></BarisSetelan>
    <BarisSetelan i="suara" w="amber" judul="Bunyi" ket="Ketukan halus dan nada kecil"><Saklar nyala={s.bunyi} label="Bunyi" ubah={v => { ubahSetelan({ bunyi: v }); if (v) { Bunyi.siap(); Bunyi.benar(); } }} /></BarisSetelan>
    <BarisSetelan i="gerak" judul="Kurangi gerak" ket="Perpindahan jadi memudar saja"><Saklar nyala={s.tenang} label="Kurangi gerak" ubah={v => ubahSetelan({ tenang: v })} /></BarisSetelan>
    <div className="a-atur-baris a-atur-huruf"><Ubin n="teks" /><span><b>Ukuran huruf</b><small>{NAMA_UKURAN[s.huruf] || 'Biasa'}</small><input type="range" className="a-geser-teks" data-tahan="" min="0" max="3" step="1" value={s.huruf || 0} aria-label="Ukuran huruf" aria-valuetext={NAMA_UKURAN[s.huruf]} style={{ '--isi': (s.huruf || 0) / 3 }} onChange={e => { getar(5); Bunyi.tik(); ubahSetelan({ huruf: +e.target.value }); }} /></span></div>
    {push && <BarisSetelan i="lonceng" w="karang" judul="Kabar di HP" ket={izin === 'granted' ? 'Menyala di perangkat ini' : izin === 'denied' ? 'Dimatikan dari setelan HP atau perambanmu' : ketKabar}>{izin === 'default' ? <button type="button" className="a-tmb a-lembut a-kecil" onClick={nyalakan}>Nyalakan</button> : <span />}</BarisSetelan>}
    {kaki}
    {keluar && <div className="a-isi-kaki"><Tmb gaya="lembut lebar" i="keluar" onClick={() => setTanya(true)}>Keluar akun</Tmb></div>}
    {tanya && <Tanya judul="Keluar dari akun ini?" ket="Jawaban yang belum dikumpulkan tetap tersimpan di perangkat ini." ya="Keluar" bahaya onTutup={() => setTanya(false)} onYa={() => { tutup(); keluar(); }} />}
  </>}</Lembar>;
}
