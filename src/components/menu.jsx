// Menu tombol: aksi yang jarang dipakai dikumpulkan di satu tombol supaya halaman tidak ramai.
// Dirender lewat portal dengan posisi fixed, jadi tidak terpotong kartu ber-overflow hidden.
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const LEBAR = 236;

/** items: [{ l, ket, onClick, disabled }] — nilai kosong dilewati. */
export function MenuAksi({ label, className = "gr-btn outline", items }) {
  const [pos, setPos] = useState(null);
  const tombol = useRef(null), daftar = useRef(null);
  const isi = items.filter(Boolean);
  const tutup = (fokus = false) => { setPos(null); if (fokus) tombol.current?.focus({ preventScroll: true }); };

  const buka = () => {
    if (pos) { tutup(); return; }
    const r = tombol.current.getBoundingClientRect();
    // rata kiri tombol; kalau tidak muat, rata kanan
    const muat = r.left + LEBAR <= window.innerWidth - 12;
    const kiri = muat ? r.left : Math.max(12, r.right - LEBAR);
    const asal = muat ? "15%" : "85%";
    const tinggi = isi.length * 46 + 16;
    const keAtas = r.bottom + 8 + tinggi > window.innerHeight && r.top > tinggi;
    setPos(keAtas ? { left: kiri, bottom: window.innerHeight - r.top + 8, transformOrigin: `${asal} 100%` } : { left: kiri, top: r.bottom + 8, transformOrigin: `${asal} 0` });
  };

  useEffect(() => {
    if (!pos) return;
    daftar.current?.querySelector("button:not(:disabled)")?.focus({ preventScroll: true });
    const luar = e => { if (!daftar.current?.contains(e.target) && !tombol.current?.contains(e.target)) setPos(null); };
    const gulir = e => { if (!daftar.current?.contains(e.target)) setPos(null); };
    const ubah = () => setPos(null);
    document.addEventListener("pointerdown", luar);
    window.addEventListener("scroll", gulir, true);
    window.addEventListener("resize", ubah);
    return () => { document.removeEventListener("pointerdown", luar); window.removeEventListener("scroll", gulir, true); window.removeEventListener("resize", ubah); };
  }, [pos]);

  const tuts = e => {
    if (e.key === "Escape") { e.preventDefault(); tutup(true); return; }
    if (e.key === "Tab") { tutup(); return; }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const b = [...daftar.current.querySelectorAll("button:not(:disabled)")];
    const i = b.indexOf(document.activeElement);
    b[(i + (e.key === "ArrowDown" ? 1 : -1) + b.length) % b.length]?.focus();
  };

  return <>
    <button ref={tombol} type="button" className={className} aria-haspopup="menu" aria-expanded={!!pos} onClick={buka}>
      {label}
      <svg className="mn-panah" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
    </button>
    {pos && createPortal(
      <div ref={daftar} className="mn" role="menu" style={{ ...pos, width: LEBAR }} onKeyDown={tuts}>
        {isi.map(x => (
          <button key={x.l} type="button" role="menuitem" disabled={x.disabled} onClick={() => { tutup(); x.onClick(); }}>
            <b>{x.l}</b>{x.ket && <small>{x.ket}</small>}
          </button>
        ))}
      </div>, document.body)}
  </>;
}
