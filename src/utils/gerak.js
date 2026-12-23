// Astrolab — gerak (Des 2026): umpan balik setiap klik + perpindahan layar yang cocok dengan isinya.
// Aturan: singkat (≤ 380 ms), hanya opacity / translate / scale, tidak pernah menahan klik.
// Memakai properti `translate` & `scale` terpisah supaya tidak menimpa `transform` yang sudah ada.
// Pengguna dengan setelan "kurangi gerakan" tidak melihat animasi apa pun.
const LEMBUT = "cubic-bezier(.2,.8,.2,1)", PEGAS = "cubic-bezier(.34,1.5,.64,1)";
const diam = () => typeof window === "undefined" || !Element.prototype.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const main = (el, kf, o) => { try { return el.animate(kf, o); } catch { return null; } };
// Hanya titik awal; titik akhir = gaya asli elemen
const dari = (el, awal, ms, delay = 0, easing = LEMBUT) => main(el, [{ ...awal, offset: 0 }], { duration: ms, delay, easing, fill: "backwards" });

// ── Layar ──
const GAYA = {
  naik:   { awal: { opacity: 0, translate: "0 14px" }, ms: 300, jeda: 40 },               // beranda, daftar kartu
  baris:  { awal: { opacity: 0, translate: "-14px 0" }, ms: 260, jeda: 35 },              // absensi: seperti membuka buku absen
  maju:   { awal: { opacity: 0, translate: "28px 0" }, ms: 280, jeda: 25 },               // masuk ke halaman detail
  mundur: { awal: { opacity: 0, translate: "-28px 0" }, ms: 260, jeda: 0 },               // kembali dari detail
  podium: { awal: { opacity: 0, translate: "0 26px", scale: ".97" }, ms: 380, jeda: 70, easing: PEGAS },
  zoom:   { awal: { opacity: 0, scale: ".97" }, ms: 260, jeda: 30 },                      // profil & rapor
  redup:  { awal: { opacity: 0 }, ms: 200, jeda: 0 },                                     // tabel nilai, chat, kerjakan, ujian
};
const LAYAR = {
  "absensi-guru": "baris", "leaderboard": "podium", "profil": "zoom", "profil-guru": "zoom", "rapor": "zoom",
  "nilai-akhir": "redup", "chat": "redup", "kerjakan": "redup", "ujian": "redup",
};
const DETAIL = new Set(["tugas-detail", "review-tugas", "buat-tugas", "edit-tugas", "analisis-tugas", "nilai-esai", "manajemen-siswa", "badge-manager", "materi-manager", "mission-guru", "ujian-guru", "mission", "persiapan"]);

export function gerakLayar(wadah, route, sebelum) {
  if (!wadah || diam()) return;
  const jenis = DETAIL.has(route) ? "maju" : DETAIL.has(sebelum) ? "mundur" : LAYAR[route] || "naik";
  const g = GAYA[jenis];
  const layar = wadah.querySelector(".page") || wadah.lastElementChild;
  if (!layar) return;
  const isi = g.jeda ? [...layar.children] : [];
  // layar panjang: 8 bagian pertama bergiliran, sisanya ikut bagian terakhir
  if (isi.length > 1) isi.slice(0, 24).forEach((el, i) => dari(el, g.awal, g.ms, Math.min(i, 7) * g.jeda, g.easing));
  else dari(layar, g.awal, g.ms, 0, g.easing);
}

// ── Klik ──
const TEKAN = "button,[role=button],label.btn,summary,a[href]";
const cahaya = warna => [{ boxShadow: `0 0 0 0 ${warna}` }, { boxShadow: `0 0 0 10px ${warna.replace(/[\d.]+\)$/, "0)")}` }];
const bagianSetelah = el => { // isi yang berubah karena tab/saringan = saudara setelah baris kontrolnya
  let n = el;
  while (n.parentElement && !n.parentElement.matches(".page,.modal,.gr-main,.gr-side,.main")) n = n.parentElement;
  const out = []; for (let s = n.nextElementSibling; s && out.length < 8; s = s.nextElementSibling) if (!s.matches(".modal-overlay,.gr-toast,.ab-aksi,.gr-sticky")) out.push(s);
  return out;
};
const nanti = fn => requestAnimationFrame(() => requestAnimationFrame(fn)); // setelah React menggambar ulang

export function pasangGerak() {
  let aktif = null; // { el, a } tombol yang sedang ditekan
  const lepas = () => {
    if (!aktif) return;
    const { el, a, s } = aktif; aktif = null;
    a?.cancel();
    main(el, [{ scale: String(s) }, { scale: "1" }], { duration: 280, easing: PEGAS });
  };
  const turun = e => {
    lepas();
    const el = e.button ? null : e.target.closest?.(TEKAN);
    if (!el || el.disabled || el.matches(".bn") || diam()) return;
    // tombol kecil mengecil lebih terasa, kartu lebar hanya sedikit
    const s = 1 - Math.min(.07, 6 / Math.max(el.offsetWidth, 1));
    aktif = { el, s, a: main(el, [{ scale: "1" }, { scale: String(s) }], { duration: 90, easing: "ease-out", fill: "forwards" }) };
  };
  const klik = e => {
    const t = e.target.closest?.("button,[role=tab]");
    if (!t || t.disabled || diam()) return;

    // Tab & saringan: isi bergeser searah tab yang dipilih
    const tab = t.closest("[role=tab],.na2-saring-b");
    if (tab) {
      const grup = [...tab.parentElement.children];
      const lama = grup.findIndex(x => x.getAttribute("aria-selected") === "true" || x.getAttribute("aria-pressed") === "true");
      const baru = grup.indexOf(tab);
      if (lama === baru) return;
      const x = baru > lama ? 18 : -18;
      nanti(() => { if (!tab.isConnected) return; dari(tab, { scale: ".92" }, 260, 0, PEGAS); bagianSetelah(tab).forEach(el => dari(el, { opacity: 0, translate: `${x}px 0` }, 240)); });
      return;
    }
    // Navigasi: ikon melompat
    const nav = t.closest(".bn,.side-link,.bn-sheet-grid button");
    if (nav) { const ik = nav.querySelector("svg"); if (ik) main(ik, [{ translate: "0 0", scale: "1" }, { translate: "0 -5px", scale: "1.14", offset: .4 }, { translate: "0 0", scale: "1" }], { duration: 360, easing: LEMBUT }); return; }
    // Absensi H/S/I/A: seperti stempel
    if (t.matches(".ab-pil button")) { nanti(() => { main(t, [{ scale: "1.45", opacity: .5 }, { scale: ".9", offset: .55 }, { scale: "1", opacity: 1 }], { duration: 260, easing: "ease-out" }); }); return; }
    // Pilihan jawaban: huruf memantul, tidak mengganggu yang lain
    const opsi = t.closest(".quiz-opt,.uj-opsi button");
    if (opsi) { nanti(() => { const h = opsi.querySelector(".quiz-letter,.uj-huruf"); if (h) main(h, [{ scale: "1" }, { scale: "1.25", offset: .4 }, { scale: "1" }], { duration: 280, easing: LEMBUT }); }); return; }
    // Centang "selesai ditindaklanjuti"
    if (t.matches(".gr-ib.ok")) { main(t, [{ scale: "1", rotate: "0deg" }, { scale: "1.25", rotate: "-10deg", offset: .4 }, { scale: "1", rotate: "0deg" }], { duration: 320, easing: LEMBUT }); return; }
    // Aksi utama: gelombang cahaya; merah untuk aksi berbahaya
    if (t.matches(".btn-danger,.gr-pf-merah,.ab-merah")) main(t, cahaya("rgba(180,35,24,.35)"), { duration: 420, easing: "ease-out" });
    else if (t.matches(".btn-primary,.gr-btn:not(.outline),.ui-btn:not(.soft):not(.outline),.sw-btn-amber")) main(t, cahaya("rgba(20,163,184,.38)"), { duration: 420, easing: "ease-out" });
  };
  const ganti = e => { // pilihan kelas/periode/urutan
    if (diam() || !e.target.matches?.(".na2-kontrol select,.gr-bar-row select")) return;
    const el = e.target; nanti(() => { if (el.isConnected) bagianSetelah(el).forEach(x => dari(x, { opacity: 0, translate: "0 10px" }, 240)); });
  };
  document.addEventListener("pointerdown", turun, { passive: true });
  document.addEventListener("pointerup", lepas, { passive: true });
  document.addEventListener("pointercancel", lepas, { passive: true });
  document.addEventListener("click", klik, true); // capture: baca tab lama sebelum React mengubahnya
  document.addEventListener("change", ganti, true);
  return () => {
    document.removeEventListener("pointerdown", turun); document.removeEventListener("pointerup", lepas); document.removeEventListener("pointercancel", lepas);
    document.removeEventListener("click", klik, true); document.removeEventListener("change", ganti, true);
  };
}
