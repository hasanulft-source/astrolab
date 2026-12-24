// Astrolab — PDF materi: mengubah berkas PDF jadi gambar halaman (saat guru mengunggah) dan merakitnya lagi jadi PDF (saat diunduh).

// Helper: convert PDF pages to compressed JPEG base64 array via pdf.js (loaded from CDN on demand)
let _pdfjsLoaded = false;
export async function loadPdfJs() {
  if (_pdfjsLoaded && window.pdfjsLib) return window.pdfjsLib;
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/pdf.min.mjs";
    s.type = "module";
    // pdf.js ESM needs a different loading approach — use globalThis workaround
    const s2 = document.createElement("script");
    s2.type = "module";
    s2.textContent = `import * as pdfjsLib from "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/pdf.min.mjs";pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/pdf.worker.min.mjs";window.pdfjsLib=pdfjsLib;window.dispatchEvent(new Event("pdfjsReady"));`;
    document.head.appendChild(s2);
    const onReady = () => { _pdfjsLoaded = true; window.removeEventListener("pdfjsReady", onReady); resolve(window.pdfjsLib); };
    window.addEventListener("pdfjsReady", onReady);
    setTimeout(() => reject(new Error("Gagal memuat PDF library")), 15000);
  });
}


// Dual quality: HD (7 hari pertama) + compressed (arsip setelahnya)
// Render PDF sekali di resolusi tinggi, lalu downscale untuk versi arsip
export async function pdfToImagesDual(file, onProgress) {
  const pdfjsLib = await loadPdfJs();
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const hdPages = [];
  const loPages = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    if (onProgress) onProgress(i, pdf.numPages);
    const page = await pdf.getPage(i);
    const vp = page.getViewport({ scale: 1 });
    // HD: render besar (max 1800px), quality 0.85
    const hdScale = Math.min(3, 1800 / vp.width);
    const hdVp = page.getViewport({ scale: hdScale });
    const hdC = document.createElement("canvas");
    hdC.width = Math.round(hdVp.width);
    hdC.height = Math.round(hdVp.height);
    await page.render({ canvasContext: hdC.getContext("2d"), viewport: hdVp }).promise;
    hdPages.push(hdC.toDataURL("image/jpeg", 0.85));
    // Arsip: downscale dari HD canvas (max 1200px, quality 0.6)
    const loW = Math.min(hdC.width, 1200);
    const loRatio = loW / hdC.width;
    const loH = Math.round(hdC.height * loRatio);
    const loC = document.createElement("canvas");
    loC.width = loW;
    loC.height = loH;
    loC.getContext("2d").drawImage(hdC, 0, 0, loW, loH);
    loPages.push(loC.toDataURL("image/jpeg", 0.6));
  }
  return { hdPages, loPages, numPages: pdf.numPages };
}

// Helper: load jspdf for PDF download from CDN
let _jspdfLoaded = false;
export async function loadJsPdf() {
  if (_jspdfLoaded && window.jspdf) return window.jspdf;
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js";
    s.onload = () => { _jspdfLoaded = true; resolve(window.jspdf); };
    s.onerror = () => reject(new Error("Gagal memuat jspdf"));
    document.head.appendChild(s);
    setTimeout(() => reject(new Error("Timeout memuat jspdf")), 15000);
  });
}

// Halaman gambar → satu berkas PDF. Ukuran kertas mengikuti gambarnya, jadi tidak ada tepi kosong.
export async function unduhPdf(pages, judul, kabari = () => {}) {
  const { jsPDF } = await loadJsPdf(), muat = src => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = src; });
  let doc = null;
  for (let i = 0; i < pages.length; i++) {
    kabari(i + 1, pages.length); const im = await muat(pages[i]), rebah = im.width > im.height, W = rebah ? 297 : 210, H = W * im.height / im.width, arah = rebah ? "landscape" : "portrait";
    if (doc) doc.addPage([W, H], arah); else doc = new jsPDF({ unit: "mm", format: [W, H], orientation: arah });
    doc.addImage(pages[i], "JPEG", 0, 0, doc.internal.pageSize.getWidth(), doc.internal.pageSize.getHeight());
  }
  doc.save(`${(judul || "materi").replace(/[^a-zA-Z0-9_\- ]/g, "").trim() || "materi"}.pdf`);
}
