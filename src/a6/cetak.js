// Bekal semua lembar cetak: huruf yang sama dengan aplikasinya, logo, dan jendela cetak.
import gabarito from './huruf/gabarito.woff2?url';
import jakarta from './huruf/jakarta.woff2?url';

export const aman = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mutlak = u => new URL(u, window.location.href).href;
// Dipakai di dalam <style>. Jendela cetak tidak punya alamat sendiri, jadi alamat hurufnya harus lengkap.
export const hurufCetak = () => `@font-face{font-family:Gabarito;src:url(${mutlak(gabarito)}) format('woff2');font-weight:400 900}@font-face{font-family:Jakarta;src:url(${mutlak(jakarta)}) format('woff2');font-weight:200 800}:root{--judul:Gabarito,"Avenir Next","Segoe UI",sans-serif;--teks:Jakarta,"Avenir Next","Segoe UI",sans-serif}`;
export const LOGO_CETAK = (l = 22) => `<svg viewBox="-13 -12 26 22" width="${l}" height="${Math.round(l * 22 / 26)}" aria-hidden="true"><g stroke-width="1.6" stroke-linejoin="round"><polygon points="0,-9.92 4.62,-3.62 0,.16 -4.62,-3.62" fill="#07434e" stroke="#07434e"/><polygon points="-5.7,-2.5 -2.76,3.38 -7.8,8 -10.74,2.12" fill="#0f7c8b" stroke="#0f7c8b"/><polygon points="5.7,-2.5 10.74,2.12 7.8,8 2.76,3.38" fill="#0f7c8b" stroke="#0f7c8b"/></g><rect x="-3" y="2.2" width="6" height="2.4" rx="1.2" fill="#f5a524"/></svg>`;
// Pita di atas halaman cetak: apa isinya dan tombol Cetak. Tidak ikut tercetak.
export const PITA_CETAK = '.atas{position:sticky;top:0;z-index:9;display:flex;gap:14px;align-items:center;justify-content:space-between;padding:14px 20px;background:#07343d;color:#fff;font-family:var(--teks)}.atas b{font:700 17px/1.2 var(--judul)}.atas p{margin:0;font-size:14px;opacity:.85}.atas button{flex:none;font:700 16px/1 var(--judul);padding:15px 26px;border:0;border-radius:24px;background:#f5a524;color:#2c1a00;cursor:pointer}@media print{.atas{display:none}}';
export const pitaCetak = (judul, ket) => `<div class="atas"><div><b>${aman(judul)}</b><p>${aman(ket)}</p></div><button onclick="window.print()">Cetak</button></div>`;
// Dibuka langsung dari ketukan supaya tidak dianggap jendela liar oleh peramban. false = diblokir.
export function bukaCetak(html) {
  const w = window.open('', '_blank'); if (!w) return false;
  w.document.open(); w.document.write(html); w.document.close(); return true;
}
