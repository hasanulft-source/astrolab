// Orang tua: apa yang tampil ke teman, siapa yang memakai akun ini, salinan data, dan permintaan hapus.
import { useRef, useState } from 'react';
import { B, Bunyi, getar } from '../pegas';
import { Lembar, Tanya, useRangka } from '../rangka';
import { Bagian, Baris, BarisSetelan, Gulir, Kepala, Maskot, Saklar, Sekat, Tmb, Ubin, guruSaya, tulisTgl } from '../dasar';
import { Ik } from '../ikon';
import { HUBUNGAN, panggilanAnak, peranOrtu, waBaku, waTampil } from '../../utils/ortu-store';
import { withTimeout } from '../../utils/helpers';
import { halamanSalinan } from './salinan';
import { ambilNilai } from './nilai';

// Nama yang memakai akun ini. Muncul sekali saat pertama masuk, lalu bisa diubah dari Data anak.
export function LembarDiri({ O, pertama, onTutup }) {
  const R = useRangka(), d = O.milik.diri || {}, [nama, setNama] = useState(d.nama || ''), [h, setH] = useState(Math.max(0, HUBUNGAN.indexOf(d.hubungan))), [wa, setWa] = useState(waTampil(d.wa)), [sibuk, setSibuk] = useState(false), anak = panggilanAnak(O.profil), waSalah = wa.trim() && !waBaku(wa);
  const simpan = async (e, tutup) => { e.preventDefault(); if (nama.trim().length < 2 || waSalah || sibuk) return; setSibuk(true); try { await withTimeout(O.simpanDiri({ nama, hubungan: HUBUNGAN[h], wa })); tutup(); R.kabari(pertama ? `Selamat datang, ${HUBUNGAN[h] === 'Ayah' ? 'Pak' : HUBUNGAN[h] === 'Ibu' ? 'Bu' : ''} ${nama.trim().split(' ')[0]}`.replace('  ', ' ') : 'Tersimpan', { ikon: 'keluarga' }); } catch { setSibuk(false); R.kabari('Belum tersimpan', { sub: 'Cek internet, lalu coba lagi', ikon: 'seru', w: 'karang' }); } };
  return <Lembar kelas={pertama ? 'a-kenal' : ''} judul={pertama ? undefined : 'Yang memakai akun ini'} onTutup={onTutup}>{({ tutup }) => <form onSubmit={e => simpan(e, tutup)}>
    {pertama && <div className="a-pin"><Maskot jenis="box_o" raut="senang" l={100} className="a-melayang" /><h2>Selamat datang</h2><p>Di sini Ibu dan Bapak bisa melihat kabar {anak}, mengirim surat izin, dan menulis pesan ke {guruSaya(O)}. Siapa yang memakai akun ini?</p></div>}
    <div className="a-dalam-sekat"><Sekat nama="Hubungan" isi={HUBUNGAN} nilai={h} ubah={setH} /></div>
    <label className="a-medan"><span>Nama</span><input className="a-isian" value={nama} onChange={e => setNama(e.target.value)} maxLength={60} autoCapitalize="words" autoComplete="name" placeholder={HUBUNGAN[h] === 'Ayah' ? 'Rahmat Hidayat' : 'Ratna Dewi'} /></label>
    <label className="a-medan" style={{ marginTop: 12 }}><span>Nomor WhatsApp, boleh dikosongkan</span><input className="a-isian" type="tel" inputMode="tel" autoComplete="tel" value={wa} onChange={e => setWa(e.target.value)} placeholder="0812-3456-7890" /><small>{waSalah ? 'Nomornya belum lengkap.' : `Hanya ${guruSaya(O)} yang bisa melihatnya, untuk ringkasan pekanan.`}</small></label>
    <div className="a-isi-kaki"><Tmb gaya="utama lebar" type="submit" disabled={nama.trim().length < 2 || !!waSalah || sibuk}>{sibuk ? 'Menyimpan' : pertama ? 'Mulai' : 'Simpan'}</Tmb>{pertama && <Tmb gaya="polos lebar" onClick={() => tutup()}>Nanti saja</Tmb>}</div></form>}</Lembar>;
}

export function DataAnak({ O }) {
  const R = useRangka(), [diri, setDiri] = useState(false), [hapus, setHapus] = useState(false), [ket, setKet] = useState(''), [sibuk, setSibuk] = useState(false), wajib = useRef(null), anak = panggilanAnak(O.profil), guru = guruSaya(O), minta = O.milik.minta?.hapus, wa = waTampil(O.milik.diri?.wa), kabar = O.milik.setelan?.kabar !== false;
  const coba = async (fn, judul) => { try { await withTimeout(fn()); if (judul) R.kabari(judul, { ikon: 'perisai' }); } catch { R.kabari('Belum tersimpan', { sub: 'Cek internet, lalu coba lagi', ikon: 'seru', w: 'karang' }); } };
  const tolak = () => { getar(30); Bunyi.salah(); B(wajib.current).set({ x: 8 }).ke({ x: 0 }, 'riang'); R.kabari('Bagian ini wajib', { sub: 'Guru perlu nilai untuk mengisi rapor', ikon: 'kunci', w: 'karang' }); };
  // Jendelanya dibuka langsung dari ketukan supaya tidak diblokir peramban; isinya menyusul sesudah nilainya diambil
  const unduh = async () => { const w = window.open('', '_blank'); if (!w) return R.kabari('Jendelanya diblokir', { sub: 'Izinkan jendela baru untuk Astrolab', ikon: 'seru', w: 'amber' }); setSibuk(true); w.document.write('<p style="font:16px sans-serif;padding:24px">Menyusun salinan data...</p>'); const N = await ambilNilai(O).catch(() => []); w.document.open(); w.document.write(halamanSalinan(O, N)); w.document.close(); setSibuk(false); };
  const S = (k, j, s, i, warna) => <BarisSetelan key={k} i={i} w={warna} judul={j} ket={s}><Saklar nyala={O.privasi[k] !== false} label={j} ubah={v => coba(() => O.setPrivasi(k, v))} /></BarisSetelan>;
  return <Gulir><Kepala judul="Data anak" sub={`Yang ditutup tidak tampil ke teman ${anak}.`} />
    <BarisSetelan i="grafik" judul="Nilai dan tugas" ket="Dipakai guru untuk mengajar. Wajib selama bersekolah."><span ref={wajib}><Saklar nyala label="Nilai dan tugas" ubah={tolak} /></span></BarisSetelan>
    {S('foto', 'Foto profil', 'Terlihat teman sekelas', 'foto', 'langit')}{S('posisi', 'Nama di peringkat', 'Kalau ditutup, namanya tidak tampil di papan', 'ranking', 'amber')}{S('aktif', 'Terakhir aktif', `Kapan ${anak} membuka Astrolab`, 'jam')}
    <BarisSetelan i="wa" w="hijau" judul="Kabar lewat WhatsApp" ket={wa ? `Ringkasan pekanan ke ${wa.replaceAll('-', '\u2011')}` : 'Isi nomornya dulu di bawah'}><Saklar nyala={kabar && !!wa} disabled={!wa} label="Kabar lewat WhatsApp" ubah={v => coba(() => O.setKabar(v))} /></BarisSetelan>
    <Bagian judul="Akun ini" /><Baris sela={60} kiri={<Ubin n="keluarga" />} judul={O.milik.diri?.nama || 'Belum ada namanya'} ket={`${peranOrtu(O.milik.diri, O.profil)}. Ketuk untuk mengubah`} onClick={() => setDiri(true)} />
    <Bagian judul="Hak Ibu dan Bapak" /><Baris sela={60} kiri={<Ubin n="unduh" />} judul="Ambil salinan data" ket={sibuk ? 'Menyusun...' : `Nilai, tugas, kehadiran, surat, dan pesan tentang ${anak}`} onClick={unduh} />
    {minta ? <Baris sela={60} kiri={<Ubin n="jam" w="amber" />} judul="Penghapusan data sedang diminta" ket={`Dikirim ${tulisTgl(minta.t)}. Ketuk untuk membatalkan`} onClick={() => coba(O.batalMinta, 'Permintaannya dibatalkan')} /> : <Baris sela={60} kiri={<Ubin n="sampah" w="karang" />} judul="Minta data dihapus" ket="Diproses sesudah sekolah menyetujui" onClick={() => setHapus(true)} />}
    <div className="a-kotak-info" style={{ margin: '14px 16px' }}><Ik n="perisai" u={20} /><p>Astrolab tidak menjual data dan tidak memasang iklan. Halaman ini hanya bisa dibuka dengan akun Ibu dan Bapak.</p></div>
    {diri && <LembarDiri O={O} onTutup={() => setDiri(false)} />}
    {hapus && <Tanya judul={`Minta data ${anak} dihapus?`} ket={`Permintaan ini dikirim ke ${guru}. Kalau disetujui, akun, nilai, dan jawaban ${anak} di Astrolab hilang selamanya. Rapor di sekolah tidak ikut terhapus.`} ya="Kirim permintaan" bahaya onTutup={() => setHapus(false)} onYa={() => coba(() => O.mintaHapus(ket), 'Permintaan terkirim')}><label className="a-medan"><span>Alasan, boleh dikosongkan</span><textarea className="a-isian" rows={2} maxLength={300} value={ket} onChange={e => setKet(e.target.value)} /></label></Tanya>}
  </Gulir>;
}
