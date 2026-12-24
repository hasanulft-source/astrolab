// Ajakan memasang Astrolab ke layar utama. Android memakai dialog bawaan; iPhone memakai tiga langkah lewat tombol Bagikan.
import { useEffect, useState } from 'react';
import { Lembar } from '../rangka';
import { Baris, Bulat, Tmb, Ubin } from '../dasar';
import { Ik, Logo } from '../ikon';

const KUNCI = 'astrolab.pasang.tutupAt', TUJUH_HARI = 7 * 864e5, pendengar = new Set();
let tundaan = null;
if (typeof window !== 'undefined') { window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); tundaan = e; pendengar.forEach(f => f()); }); window.addEventListener('appinstalled', () => { tundaan = null; pendengar.forEach(f => f()); }); }
const terpasang = () => { try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch { return false; } };
const iPhone = () => /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const hp = () => { try { return matchMedia('(pointer: coarse)').matches; } catch { return false; } };
const baruDitutup = () => { try { return Date.now() - Number(localStorage.getItem(KUNCI) || 0) < TUJUH_HARI; } catch { return false; } };

export function KartuPasang() {
  const [tampil, setTampil] = useState(() => hp() && !terpasang() && !baruDitutup()), [lembar, setLembar] = useState(false), [, segar] = useState(0);
  useEffect(() => { const f = () => { segar(n => n + 1); if (terpasang()) setTampil(false); }; pendengar.add(f); return () => pendengar.delete(f); }, []);
  if (!tampil) return null; const ios = iPhone();
  const tutup = () => { try { localStorage.setItem(KUNCI, String(Date.now())); } catch { /* abaikan */ } setTampil(false); };
  const pasang = async api => { const e = tundaan; if (!e) return; try { await e.prompt(); const { outcome } = await e.userChoice; if (outcome === 'accepted') { tundaan = null; api.tutup(); setTampil(false); } } catch { /* lembarnya tetap terbuka */ } };
  return <>
    <div className="a-pasang"><span className="a-pasang-ik"><Logo u={30} /></span><button type="button" onClick={() => setLembar(true)}><b>Pasang di HP-mu</b><small>Buka lebih cepat dan dapat kabar tugas</small></button><Bulat n="tutup" u={19} label="Nanti saja" onClick={tutup} /></div>
    {lembar && <Lembar judul={ios ? 'Pasang di iPhone' : 'Pasang Astrolab'} ket={ios ? 'Tiga langkah, sekali saja.' : 'Terbuka dari layar utama seperti aplikasi biasa.'} onTutup={() => setLembar(false)}>{api => <>
      {ios ? <><Baris kiri={<Ubin>1</Ubin>} judul="Ketuk tombol Bagikan" ket="Di bilah bawah Safari, kotak dengan panah ke atas" kanan={<Ik n="unggah" u={22} />} /><Baris kiri={<Ubin>2</Ubin>} judul="Pilih Tambahkan ke Layar Utama" ket="Geser daftarnya ke bawah kalau belum terlihat" kanan={<Ik n="plus" u={22} />} /><Baris kiri={<Ubin>3</Ubin>} judul="Ketuk Tambah" ket="Lalu buka Astrolab dari ikonnya" kanan={null} /></>
        : tundaan ? <><Baris kiri={<Ubin n="kilat" w="amber" />} judul="Langsung terbuka" ket="Tanpa membuka peramban dulu" /><Baris kiri={<Ubin n="lonceng" />} judul="Kabar tugas dan nilai" ket="Muncul di HP walau Astrolab tertutup" /></>
          : <><Baris kiri={<Ubin>1</Ubin>} judul="Buka menu peramban" ket="Titik tiga di pojok kanan atas" kanan={null} /><Baris kiri={<Ubin>2</Ubin>} judul="Pilih Instal aplikasi" ket="Atau Tambahkan ke layar utama" kanan={null} /></>}
      <div className="a-isi-kaki">{!ios && tundaan ? <Tmb gaya="utama lebar" onClick={() => pasang(api)}>Pasang sekarang</Tmb> : <Tmb gaya="utama lebar" onClick={() => api.tutup()}>Mengerti</Tmb>}</div>
    </>}</Lembar>}
  </>;
}
