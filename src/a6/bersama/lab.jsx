// Halaman pembuka satu lab 3D, lalu labnya sendiri dibuka penuh layar (LabPenuh memegang simpan otomatis).
import { useEffect, useRef, useState } from 'react';
import { B, jepit, karet, seret, titik } from '../pegas';
import { Bagian, Cap, Gulir, KepalaPulang, Lajur, Senyap, Tmb, aset } from '../dasar';
import { Ik } from '../ikon';
import { LAB_GAMBAR } from '../isi/gambar';
import { LabPenuh } from './lab-layar';
import { cariLab, sesiTerbuka } from '../../utils/lab-store';
import { judulBab } from '../../utils/bab';
import { materiLab } from '../bab/bahan';

const LANGKAH = {
  troli: ['Tarik troli dengan gaya 2, 4, 6, dan 8 N', 'Baca neraca pegas, hitung percepatannya', 'Bandingkan dua grafik, lalu simpulkan'], labi: ['Naik labi-labi menyusuri Banda Aceh', 'Ukur jarak dan waktunya, hitung kelajuannya', 'Baca grafik geraknya'],
  rumput: ['Hitung rumpun di tiga petak', 'Gambar grafiknya, hitung persen perubahannya', 'Bedakan kompetisi dari interaksi lain'], sawah: ['Susun jaring makanan dari kamera jebak', 'Ukur dua sawah, dengan dan tanpa ular', 'Rancang pengendalian tikus'],
  sungai: ['Ukur pH, oksigen, dan jenis ikan di empat titik', 'Cari yang menghabiskan oksigennya', 'Pilih solusi yang masuk anggaran'], waktu: ['Putar bola dunia, ukur berapa derajat tiap jam', 'Isi tabel jam empat kota', 'Atur jam rapat empat kota'],
  musim: ['Ukur lama siang di Oslo dan Banda Aceh', 'Uji dugaan jarak dan kemiringan sumbu', 'Tebak kota misterius dari lama siangnya'], bulan: ['Buat empat fase Bulan', 'Buat gerhana, lalu hitung siklusnya', 'Baca pasang surut di dermaga Lampulo'],
  sorong: ['Kenali empat bagian jangka sorong', 'Ukur kelereng, baut, cincin, dan tutup botol', 'Cari pasak yang pas untuk pipanya'], es: ['Panaskan es, baca suhunya tiap menit', 'Cari dua bagian datar di grafiknya', 'Kenali tiga bubuk putih dari titik lelehnya'],
  kalor: ['Panaskan dua gelas, bandingkan waktunya', 'Susun rumus Q = m × c × ΔT', 'Ramal lama pemanasan, lalu uji'], apung: ['Timbang batu, aluminium, dan besi di udara dan di air', 'Ukur air yang tumpah, temukan FA\u00a0=\u00a0ρ\u00a0×\u00a0g\u00a0×\u00a0V', 'Buat telur melayang, lalu uji tiga ramalanmu'],
  jantung: ['Kenali empat ruang jantung dan ikuti setetes darah', 'Ukur tebal dinding dua biliknya', 'Hitung denyut dan curah jantung saat duduk dan berlari'], tuas: ['Tarik beban dari tiga jarak, baca gayanya', 'Bandingkan usaha tangan dan usaha beban', 'Kenali jenis linggis, gerobak, dan penjepit roti'],
  katrol: ['Angkat beban dengan katrol tetap, bebas, dan majemuk', 'Tarik beban di dua papan miring', 'Buktikan usahanya tetap sama'], lensa: ['Cari bayangan paling tajam dari tiga jarak', 'Hitung jarak fokus lensanya', 'Pakai lensa sebagai lup, lalu uji tiga ramalanmu'],
  saring: ['Saring air laut berpasir tanpa meluber', 'Timbang pasirnya, hitung efisiensinya', 'Uapkan airnya, cari kadar garamnya'], suling: ['Panaskan campuran, baca suhunya', 'Ganti gelas tampung di saat yang tepat', 'Hitung etanol yang berhasil dipisahkan'], mikroskop: ['Cari gambar yang jelas dari lensa 4× sampai 100×', 'Ukur sel pipi dan bakteri', 'Kelompokkan lima preparat dengan kunci dikotomi'],
  mata: ['Ukur pupil saat terang, redup, dan gelap', 'Buka bola mata, cari titik jauh Hana dan Naufal', 'Hitung dan pilih kacamata yang pas'], ercis1: ['Silangkan ercis kuning dan hijau, hitung 40 bijinya', 'Isi papan persilangan, bandingkan persennya', 'Pecahkan misteri tanaman tanpa label'],
  ercis2: ['Susun empat gamet dari BbKk', 'Isi papan enam belas kotak', 'Hitung panen 160 biji, lalu pilih bibitnya'], arus: ['Pasang kabel, amperemeter, dan voltmeter', 'Ukur arus sebelum dan sesudah lampu', 'Hitung muatannya, cari kerusakan senter'],
  ohm: ['Ukur arus dengan 1 sampai 4 baterai', 'Bagi tegangan dengan arus, temukan V\u00a0=\u00a0I\u00a0×\u00a0R', 'Ganti resistornya, bandingkan dua garis'], seri: ['Susun lampu di satu jalur', 'Jumlahkan tegangan tiap lampu', 'Lepas satu lampu, lihat yang terjadi'],
  paralel: ['Beri tiap lampu jalurnya sendiri', 'Bandingkan arus dari baterai', 'Lepas satu lampu, lihat yang terjadi'], medan: ['Taruh kompas di delapan titik', 'Hitung klip yang terangkat lewat kertas', 'Uji enam benda, mana yang ditarik'], induksi: ['Hitung klip dari 10 sampai 40 lilitan', 'Gerakkan magnet, baca galvanometer', 'Ukur tegangan trafo, cari polanya']
};
// Lab bawaan BAB dibuka lewat labId, tanpa menunggu guru memasangnya sebagai materi
export function Lab({ store, user, materiId, labId }) {
  const M = store.getMateriList(), m = M.find(x => x.id === materiId) || (labId && (M.find(x => x.tipe === 'lab' && x.labId === labId && x.jenjang === user.jenjang) || materiLab(labId, user.jenjang))), l = m && cariLab(m.labId), [buka, setBuka] = useState(false), gbr = useRef(null), ph = useRef(null);
  useEffect(() => { const p = ph.current; if (!p) return; return seret(p, { sumbu: 'x', akar: p, saring: e => titik(e, p).x > 34, gerak: d => B(gbr.current).set({ x: karet(d.dx, 46), ry: jepit(d.dx * .04, -7, 7) }), lepas: d => B(gbr.current).ke({ x: 0, ry: 0 }, 'lenting', { x: d.vx * .3 }) }); }, [!!l]);
  if (!m || !l) return <Gulir><KepalaPulang judul="Lab 3D" /><Senyap judul="Lab ini belum bisa dibuka" raut="biasa">Tutup lalu buka lagi Astrolab untuk mengambil versi terbarunya.</Senyap></Gulir>;
  const siswa = user.role === 'siswa', r = siswa ? store.getLabSaya(m.labId) : null, selesai = r?.tuntas || (siswa && store.isMateriDone(m.id)), sesi = sesiTerbuka(m, store.waktuServer?.() || Date.now());
  return <><Gulir kaki={<Tmb gaya="utama" onClick={() => setBuka(true)}>{!siswa ? 'Coba lab ini' : selesai ? 'Buka lagi' : r?.data ? 'Lanjutkan' : 'Buka lab'}</Tmb>}><KepalaPulang gelap />
    <div className="a-pahlawan a-tinggi" data-atas="gelap" data-tahan="" ref={ph}><img ref={gbr} src={aset(LAB_GAMBAR[m.labId] || 'lab-troli')} alt="" draggable="false" /></div>
    <div className="a-judul-besar"><Cap w={sesi ? 'amber' : undefined}>{sesi ? 'Sedang dibuka gurumu' : judulBab(m.bab) || m.bab}</Cap><h1>{m.judul}</h1><p>{l.topik}. {l.lkpd}.</p></div>
    {r && <div className="a-maju-lab"><b>{selesai ? 'Sudah selesai' : `${r.data || 0} dari ${l.data} data terisi`}</b><Lajur isi={selesai ? 1 : (r.data || 0) / l.data} />{r.pasangan && <small>Dikerjakan bersama {store.getAllSiswa(user.jenjang).find(s => s.id === r.pasangan)?.nama || r.pasangan}</small>}</div>}
    <Bagian judul="Yang kamu lakukan" />{(LANGKAH[m.labId] || ['Menduga dulu sebelum mengukur', 'Mengukur dan mencatat datamu sendiri', 'Membandingkan, lalu menyimpulkan']).map((x, i) => <div key={i} className="a-baris" style={{ '--sela': '58px' }}><span className="a-ubin">{i + 1}</span><span>{x}</span><span /></div>)}
    <div className="a-kotak-info"><Ik n="hp" u={20} /><p>Paling enak di laptop, satu komputer berdua. Di HP juga jalan, putar layarnya mendatar. Berkasnya sekitar {l.mb} MB, cukup sekali.</p></div>
  </Gulir>{buka && <LabPenuh materi={m} store={store} user={siswa ? user : null} onBack={() => setBuka(false)} />}</>;
}
