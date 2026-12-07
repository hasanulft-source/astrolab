// Astrolab — ajakan memasang PWA di HP (mockup SiswaPasang / SiswaPasangAndroid / SiswaPasangIPhone).
// Kartu muncul di Beranda kalau Astrolab dibuka dari browser (belum terpasang) di HP.
// Android: tombol "Pasang sekarang" memanggil dialog install bawaan (beforeinstallprompt).
// iPhone: tidak ada dialog install otomatis, jadi tampil 3 langkah manual lewat tombol Bagikan.
// Tutup kartu = sembunyi 7 hari, lalu muncul lagi.
import { useEffect, useState } from "react";

const KUNCI = "astrolab.pasang.tutupAt";
const TUJUH_HARI = 7 * 864e5;

// beforeinstallprompt bisa terjadi sebelum komponen mana pun terpasang, jadi ditangkap sejak modul dimuat.
let tundaan = null;
const pendengar = new Set();
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); tundaan = e; pendengar.forEach(f => f()); });
  window.addEventListener("appinstalled", () => { tundaan = null; pendengar.forEach(f => f()); });
}

const terpasang = () => {
  try { return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true; } catch { return false; }
};
const iPhone = () => /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const hp = () => { try { return window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 900; } catch { return false; } };
const baruDitutup = () => { try { return Date.now() - Number(localStorage.getItem(KUNCI) || 0) < TUJUH_HARI; } catch { return false; } };

const Ikon = ({ d, s = 16, fill = false }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke={fill ? "none" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);
const LogoPutih = ({ s = 26 }) => (
  <svg width={s} height={s} viewBox="-13 -12 26 22" aria-hidden="true">
    <polygon points="0.00,-9.92 4.62,-3.62 0.00,0.16 -4.62,-3.62" fill="#fff" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
    <polygon points="-5.70,-2.50 -2.76,3.38 -7.80,8.00 -10.74,2.12" fill="#cfe7ea" stroke="#cfe7ea" strokeWidth="1.6" strokeLinejoin="round" />
    <polygon points="5.70,-2.50 10.74,2.12 7.80,8.00 2.76,3.38" fill="#cfe7ea" stroke="#cfe7ea" strokeWidth="1.6" strokeLinejoin="round" />
    <rect x="-3" y="2.2" width="6" height="2.4" rx="1.2" fill="#f59e0b" />
  </svg>
);

export function KartuPasang() {
  const [tampil, setTampil] = useState(() => typeof window !== "undefined" && hp() && !terpasang() && !baruDitutup());
  const [lembar, setLembar] = useState(false);
  const [, segarkan] = useState(0);
  useEffect(() => { const f = () => { segarkan(n => n + 1); if (terpasang()) setTampil(false); }; pendengar.add(f); return () => pendengar.delete(f); }, []);
  if (!tampil) return null;
  const ios = iPhone();

  const tutup = () => { try { localStorage.setItem(KUNCI, String(Date.now())); } catch { /* abaikan */ } setLembar(false); setTampil(false); };
  const pasang = async () => {
    if (!tundaan) return;
    const e = tundaan;
    try { await e.prompt(); const { outcome } = await e.userChoice; if (outcome === "accepted") { tundaan = null; setLembar(false); setTampil(false); } } catch { /* biarkan lembar tetap terbuka */ }
  };

  return (
    <>
      <div className="ps3-kartu">
        <span className="ps3-ic"><LogoPutih /></span>
        <div className="ps3-teks"><strong>Pasang Astrolab di HP-mu</strong><span>Buka lebih cepat dan dapat notifikasi tugas.</span></div>
        <button type="button" className="ps3-btn" onClick={() => setLembar(true)}>Pasang</button>
        <button type="button" className="ps3-x" aria-label="Nanti saja" onClick={tutup}><Ikon d={<path d="M6 6l12 12M18 6 6 18" />} /></button>
      </div>

      {lembar && (
        <div className="ps3-dim" onClick={() => setLembar(false)}>
          <div className="ps3-lembar" role="dialog" aria-modal="true" aria-labelledby="ps3-j" onClick={e => e.stopPropagation()}>
            <span className="ps3-grab" aria-hidden="true" />
            <div className="ps3-app">
              <span className="ps3-ic besar"><LogoPutih s={32} /></span>
              <div>
                <strong id="ps3-j">{ios ? "Pasang di iPhone" : "Pasang Astrolab"}</strong>
                {ios ? <span>3 langkah, sekali saja</span> : <span className="mono">{location.host}</span>}
              </div>
            </div>

            {ios ? (<>
              <div className="ps3-step"><b>1</b><div><strong>Ketuk tombol Bagikan</strong><span>Ada di bar bawah Safari (atau di samping alamat web).</span>
                <span className="ps3-kunci"><Ikon s={16} d={<path d="M12 3v12M7 8l5-5 5 5M5 12v8h14v-8" />} /> Bagikan</span></div></div>
              <div className="ps3-step"><b>2</b><div><strong>Pilih "Tambahkan ke Layar Utama"</strong><span>Geser daftar ke bawah kalau belum kelihatan.</span>
                <span className="ps3-kunci"><Ikon s={16} d={<><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M12 8v8M8 12h8" /></>} /> Tambahkan ke Layar Utama</span></div></div>
              <div className="ps3-step"><b>3</b><div><strong>Ketuk "Tambah"</strong><span>Ikon Astrolab muncul di layar utama. Buka Astrolab dari ikon itu.</span></div></div>
              <button type="button" className="ps3-besar petrol" onClick={() => setLembar(false)}>Mengerti</button>
              <span className="ps3-panah" aria-hidden="true"><Ikon s={26} fill d={<path d="M5 9h14l-7 9z" />} /></span>
            </>) : (<>
              <ul className="ps3-untung">
                <li><i><Ikon d={<path d="M13 2 4 14h7l-1 8 9-12h-7z" />} /></i>Terbuka langsung dari layar utama, tanpa buka browser</li>
                <li><i><Ikon d={<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21h4" />} /></i>Notifikasi tugas baru, nilai, dan pesan guru</li>
                <li><i><Ikon d={<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />} /></i>Tampil layar penuh seperti aplikasi biasa</li>
              </ul>
              {tundaan && <button type="button" className="ps3-besar" onClick={pasang}>Pasang sekarang</button>}
              <div className={`ps3-catat${tundaan ? "" : " utama"}`}>
                {tundaan ? "Tombol di atas tidak jalan? " : ""}Buka menu <b><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ verticalAlign: "-2px" }}><circle cx="12" cy="5" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="12" cy="19" r="2" /></svg></b> di pojok kanan atas Chrome, lalu pilih <b>Tambahkan ke layar utama</b> atau <b>Instal aplikasi</b>.
              </div>
              <button type="button" className="ps3-nanti" onClick={tutup}>Nanti saja</button>
            </>)}
          </div>
        </div>
      )}
    </>
  );
}
