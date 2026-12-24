// Lab 3D penuh layar di dalam iframe. Dipakai siswa (kemajuannya tersimpan ke labHasil lewat utils/lab-store.js) dan guru (mencoba, tidak tersimpan).
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Tmb, aset } from '../dasar';
import { Ik } from '../ikon';
import { usePenutup, useRangka } from '../rangka';
import { LAB_GAMBAR } from '../isi/gambar';
import { getFirstName } from '../../utils/helpers';
import { angkatTangan, cariLab } from '../../utils/lab-store';

const panggilan = s => s.namaDisplay || getFirstName(s.nama || '') || s.nama;

// Siswa memanggil guru tanpa meninggalkan komputernya. Tandanya muncul di layar Pantau guru, dan jawabannya muncul di sini.
function PanggilGuru({ lab, store }) {
  const r = store.getLabSaya(lab.id), [sibuk, setSibuk] = useState(false); if (!r?.oleh || r.tuntas || !store.panggilGuru) return null;
  const kini = store.waktuServer(), minta = angkatTangan(r, kini), dijawab = !minta && !!r.tangan && r.dijawab >= r.tangan && kini - r.dijawab < 4 * 60000, sapa = /^(bu|buk|ibu)\b/i.test(store.fbGuru?.namaDisplay || '') ? 'Ibu' : 'Bapak';
  const alih = async () => { if (sibuk) return; setSibuk(true); try { await store.panggilGuru(lab.id, !minta); } catch { /* internet putus: tombolnya kembali seperti semula */ } setSibuk(false); };
  return <button type="button" className={'a-lab-panggil' + (minta ? ' a-minta' : dijawab ? ' a-dijawab' : '')} onClick={alih} aria-pressed={minta}><Ik n={dijawab ? 'cek' : 'lonceng'} u={19} />{minta ? 'Menunggu guru' : dijawab ? `${sapa} ke situ` : 'Panggil guru'}</button>;
}

export function LabPenuh({ materi, store, user, onBack }) {
  const lab = cariLab(materi.labId), siswa = user?.role === 'siswa' ? user : null, bingkai = useRef(null), kini = useRef({}), [siap, setSiap] = useState(false), [lambat, setLambat] = useState(false), [ulang, setUlang] = useState(0), R = useRangka();
  usePenutup(onBack);
  useEffect(() => { kini.current = { materi, store, siswa, onBack }; }); // pendengar di bawah selalu memakai isi terbaru
  useEffect(() => { if (siap) return; const t = setTimeout(() => setLambat(true), 12000); return () => clearTimeout(t); }, [siap, ulang]);
  useEffect(() => {
    if (!lab) return;
    const terima = async e => {
      const w = bingkai.current?.contentWindow, d = e.data; if (!w || e.source !== w || e.origin !== window.location.origin || d?.lab !== lab.id) return;
      const { materi, store, siswa, onBack } = kini.current, balas = (jenis, isi) => w.postMessage({ lab: lab.id, jenis, ...isi }, window.location.origin);
      if (d.jenis === 'keluar') onBack();
      else if (d.jenis === 'siap') {
        const r = siswa ? await store.muatLab(lab.id) : null, orang = s => ({ id: s.id, nama: s.nama || panggilan(s), panggilan: panggilan(s) });
        balas('mulai', { guru: !siswa, siswa: siswa ? orang(siswa) : null, teman: siswa ? store.getAllSiswa(siswa.jenjang).filter(s => s.id !== siswa.id).map(orang) : [], keadaan: r?.keadaan || null, pasangan: r?.pasangan || null });
        setSiap(true); w.focus(); // tombol panah langsung memutar kenop
      } else if (d.jenis === 'simpan' && siswa) {
        try { await store.simpanLab(lab.id, d); balas('tersimpan'); if (d.ringkas?.tuntas && !store.isMateriDone(materi.id)) store.markMateriDone(materi.id).catch(() => {}); } catch { balas('gagal'); }
      }
    };
    window.addEventListener('message', terima); return () => window.removeEventListener('message', terima);
  }, [lab]);
  return createPortal(<div className="a-lab-penuh" role="dialog" aria-modal="true" aria-label={materi.judul}>
    {lab && <iframe key={ulang} ref={bingkai} src={`${lab.url}${lab.url.includes('?') ? '&' : '?'}astrolab=1`} title={materi.judul} allow="fullscreen; autoplay" allowFullScreen />}
    {siap && siswa && <PanggilGuru lab={lab} store={store} />}
    {!siap && <div className="a-lab-muat" role="status"><img src={aset(LAB_GAMBAR[materi.labId] || 'lab-troli')} alt="" draggable="false" /><h2>{lab ? `Membuka ${materi.judul}` : 'Lab ini belum ada di aplikasimu'}</h2><p>{!lab ? 'Tutup lalu buka lagi Astrolab untuk mengambil versi terbarunya.' : lambat ? `Internetnya sedang lambat. Berkas lab ini sekitar ${lab.mb} MB dan cukup diunduh sekali.` : 'Alat-alatnya sedang disiapkan.'}</p>{lab && !lambat && <i className="a-lab-jalan" aria-hidden="true" />}
      <div>{lab && lambat && <Tmb gaya="utama" onClick={() => { setLambat(false); setUlang(n => n + 1); }}>Coba lagi</Tmb>}<Tmb gaya="polos" onClick={onBack}>Kembali</Tmb></div></div>}
  </div>, R.akar.current);
}
