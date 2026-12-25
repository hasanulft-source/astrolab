// iPhone: aplikasi yang dibuka dari layar utama lahir lebih pendek satu bilah status (WebKit 301108). Aturan min-height di index.html
// membuat iOS memanjangkannya sendiri dalam sekejap. Kalau di suatu versi iOS itu tidak terjadi, tepi bawah aplikasinya memang sudah
// berada di atas garis beranda, jadi jarak aman bawah tidak ditambahkan lagi (html[data-pendek] di gaya.css) dan menunya tidak melayang terlalu tinggi.
// Tinggi bilah status yang menutupi bagian atas aplikasi (0 di HP dan komputer biasa)
export function amanAtas() {
  const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--aman-t")); if (v >= 0) return v;
  const d = document.createElement("i"); d.style.cssText = "position:fixed;top:0;height:env(safe-area-inset-top,0px);visibility:hidden"; document.body.append(d); const h = d.offsetHeight; d.remove(); return h || 0;
}
export function jagaTinggiIos() {
  if (navigator.standalone !== true) return; // hanya ada di iPhone dan iPad yang membuka dari layar utama
  const H = document.documentElement; let id = 0;
  const ukur = () => {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "")) return; // papan ketik juga mengubah tinggi
    const poni = amanAtas(), kurang = Math.max(screen.width, screen.height) - window.innerHeight;
    H.toggleAttribute("data-pendek", window.innerHeight > window.innerWidth && poni > 0 && Math.abs(kurang - poni) < 3);
  };
  const minta = tunda => { clearTimeout(id); id = setTimeout(ukur, tunda); };
  minta(1500); window.addEventListener("resize", () => minta(300)); window.addEventListener("pageshow", () => minta(1500)); document.addEventListener("focusout", () => minta(600));
}
