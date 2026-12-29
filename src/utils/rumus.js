// Astrolab — mesin rumus spreadsheet untuk soal Sandbox Terverifikasi (dipakai komponen & import Excel).
// Murni: tidak membaca DOM, store, atau Firebase.
export const SANDBOX_MAX_GAGAL = 3;

// ───────────────────────── Mesin rumus ─────────────────────────
export const colIdx = s => s.split("").reduce((a, ch) => a * 26 + (ch.charCodeAt(0) - 64), 0) - 1;
export const colName = i => { let s = ""; i++; while (i > 0) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
export const addr = (r, c) => colName(c) + (r + 1);
export const parseAddr = a => { const m = String(a).toUpperCase().match(/^([A-Z]+)(\d+)$/); return m ? { r: +m[2] - 1, c: colIdx(m[1]) } : null; };

function tokenize(src) {
  const semi = src.includes(";"); // gaya Excel Indonesia: ; pemisah argumen, , desimal
  const t = []; let i = 0;
  while (i < src.length) {
    const ch = src[i], rest = src.slice(i);
    if (/\s/.test(ch)) { i++; continue; }
    const kutip = rest.match(/^["“”]([^"“”]*)["“”]/);
    if (kutip) { t.push({ k: "str", v: kutip[1] }); i += kutip[0].length; continue; }
    if (/^["“”]/.test(rest)) throw new Error("tanda kutipnya belum ditutup");
    const banding = rest.match(/^(>=|<=|<>|>|<|=)/);
    if (banding) { t.push({ k: "cmp", v: banding[0] }); i += banding[0].length; continue; }
    const num = rest.match(semi ? /^\d+(?:[.,]\d+)?/ : /^\d+(?:\.\d+)?/);
    if (num) { t.push({ k: "num", v: parseFloat(num[0].replace(",", ".")) }); i += num[0].length; continue; }
    const fn = rest.match(/^([A-Za-z]+)\s*\(/);
    if (fn && !/^\$?[A-Za-z]{1,2}\$?\d/.test(rest)) { t.push({ k: "fn", v: fn[1].toUpperCase() }); i += fn[0].length; continue; }
    const ref = rest.match(/^\$?([A-Za-z]{1,2})\$?(\d+)(?::\$?([A-Za-z]{1,2})\$?(\d+))?/);
    if (ref) {
      const a = { r: +ref[2] - 1, c: colIdx(ref[1].toUpperCase()) };
      if (ref[3]) t.push({ k: "range", a, b: { r: +ref[4] - 1, c: colIdx(ref[3].toUpperCase()) } });
      else t.push({ k: "ref", a });
      i += ref[0].length; continue;
    }
    if ("+-*/^()&%".includes(ch)) { t.push({ k: "op", v: ch }); i++; continue; }
    if (ch === "," || ch === ";") { t.push({ k: "sep" }); i++; continue; }
    const kata = rest.match(/^\p{L}[\p{L} ]*/u);
    if (kata) throw new Error(`tulisan "${kata[0].trim()}" harus diapit tanda kutip`);
    throw new Error(`karakter "${ch}" tidak dikenal`);
  }
  return t;
}

export const FUNGSI_DIDUKUNG = {
  SUM: v => v.reduce((a, b) => a + b, 0),
  AVERAGE: v => { if (!v.length) throw new Error("AVERAGE tanpa angka"); return v.reduce((a, b) => a + b, 0) / v.length; },
  COUNT: v => v.length,
  MAX: v => (v.length ? Math.max(...v) : 0),
  MIN: v => (v.length ? Math.min(...v) : 0),
  ROUND: v => { const d = v[1] || 0; return Math.round(v[0] * 10 ** d) / 10 ** d; },
  ABS: v => Math.abs(v[0]),
  SQRT: v => { if (v[0] < 0) throw new Error("akar bilangan negatif"); return Math.sqrt(v[0]); },
};

// Fungsi yang juga membaca teks: tiap argumen berupa { isi: [nilai mentah sel] } untuk rentang, atau { v } untuk satu nilai
const teksDari = v => (v && typeof v === "object" ? String(v.s ?? "") : String(v)), samaTeks = (a, b) => teksDari(a).toLowerCase() === teksDari(b).toLowerCase();
const cocok = (k, a, b) => {
  const A = typeof a === "number" ? a : null, B = typeof b === "number" ? b : null, angka = A !== null && B !== null;
  if (k === "=") return angka ? A === B : samaTeks(a, b);
  if (k === "<>") return !(angka ? A === B : samaTeks(a, b));
  if (!angka) return false;
  return k === ">" ? A > B : k === "<" ? A < B : k === ">=" ? A >= B : A <= B;
};
const syarat = k => { // ">=75", "<>L", "Tuntas", atau 75 → fungsi pemeriksa isi sel
  if (typeof k === "number") return v => v === k;
  const m = teksDari(k).match(/^(>=|<=|<>|>|<|=)?\s*(.*)$/s), n = /^-?\d+(?:[.,]\d+)?$/.test(m[2]) ? parseFloat(m[2].replace(",", ".")) : m[2];
  return v => cocok(m[1] || "=", v ?? "", n);
};
const FUNGSI_TEKS = {
  IF: a => { if (a.length !== 3 || a.some(x => x.isi)) throw new Error("IF perlu tiga bagian: syarat, hasil jika benar, hasil jika salah"); return (typeof a[0].v === "number" ? a[0].v !== 0 : a[0].v === true) ? a[1].v : a[2].v; },
  COUNTA: a => a.flatMap(x => x.isi || [x.v]).filter(v => v !== null).length,
  COUNTIF: a => { if (a.length !== 2 || !a[0].isi || a[1].isi) throw new Error("COUNTIF perlu dua bagian: rentang dan syaratnya"); return a[0].isi.filter(syarat(a[1].v)).length; },
  SUMIF: a => { if (![2, 3].includes(a.length) || !a[0].isi || a[1].isi || (a[2] && !a[2].isi)) throw new Error("SUMIF perlu rentang syarat, syaratnya, dan rentang yang dijumlahkan"); const f = syarat(a[1].v), J = a[2]?.isi || a[0].isi; return a[0].isi.reduce((n, v, i) => n + (f(v) && typeof J[i] === "number" ? J[i] : 0), 0); },
};

// get(r, c) → angka, atau null untuk sel kosong/teks. info mencatat rujukan & fungsi yang dipakai.
function evaluate(src, get, info, mentah = get) {
  const t = tokenize(src); let p = 0;
  const peek = () => t[p], next = () => t[p++];
  const N = v => { if (typeof v === "number") return v; if (v && typeof v === "object") throw new Error(`${v.a} bukan angka`); throw new Error(`"${v}" bukan angka`); };
  const satu = (r, c) => { const v = get(r, c); return v !== null ? v : { s: mentah(r, c), a: addr(r, c) }; };
  const expect = v => { const x = next(); if (!x || x.k !== "op" || x.v !== v) throw new Error("rumus belum lengkap"); };
  function primary() {
    const x = next();
    if (!x) throw new Error("rumus belum lengkap");
    if (x.k === "num") return x.v;
    if (x.k === "op" && x.v === "-") return -N(primary());
    if (x.k === "op" && x.v === "+") return N(primary());
    if (x.k === "op" && x.v === "(") { const v = banding(); expect(")"); return v; }
    if (x.k === "ref") { info.refs++; return satu(x.a.r, x.a.c); }
    if (x.k === "str") return x.v;
    if (x.k === "range") throw new Error("rentang (A1:B3) hanya bisa dipakai di dalam fungsi");
    if (x.k === "fn") {
      if (FUNGSI_TEKS[x.v]) {
        info.fns.add(x.v); const A = [];
        if (!(peek() && peek().k === "op" && peek().v === ")")) do {
          const a = peek();
          if (a && a.k === "range") { next(); info.refs++; const isi = []; for (let r = Math.min(a.a.r, a.b.r); r <= Math.max(a.a.r, a.b.r); r++) for (let c = Math.min(a.a.c, a.b.c); c <= Math.max(a.a.c, a.b.c); c++) isi.push(get(r, c) ?? mentah(r, c)); A.push({ isi }); }
          else { const v = banding(); A.push({ v }); }
        } while (peek() && peek().k === "sep" && next());
        expect(")"); return FUNGSI_TEKS[x.v](A);
      }
      if (!FUNGSI_DIDUKUNG[x.v]) throw new Error(`fungsi ${x.v} belum didukung`);
      info.fns.add(x.v);
      const vals = [];
      if (!(peek() && peek().k === "op" && peek().v === ")")) {
        do {
          const a = peek();
          if (a && a.k === "range") {
            next(); info.refs++;
            for (let r = Math.min(a.a.r, a.b.r); r <= Math.max(a.a.r, a.b.r); r++)
              for (let c = Math.min(a.a.c, a.b.c); c <= Math.max(a.a.c, a.b.c); c++) { const v = get(r, c); if (v !== null) vals.push(v); }
          } else vals.push(N(banding()));
        } while (peek() && peek().k === "sep" && next());
      }
      expect(")");
      return FUNGSI_DIDUKUNG[x.v](vals);
    }
    throw new Error("rumus belum lengkap");
  }
  function persen() { let v = primary(); while (peek() && peek().k === "op" && peek().v === "%") { next(); v = N(v) / 100; } return v; }
  function power() { let v = persen(); while (peek() && peek().k === "op" && peek().v === "^") { next(); v = N(v) ** N(persen()); } return v; }
  function term() { let v = power(); while (peek() && peek().k === "op" && "*/".includes(peek().v)) { const o = next().v; const r = N(power()); v = N(v); if (o === "/" && r === 0) throw new Error("pembagian dengan 0"); v = o === "*" ? v * r : v / r; } return v; }
  function expr() { let v = term(); while (peek() && peek().k === "op" && "+-".includes(peek().v)) { const o = next().v; const r = N(term()); v = N(v); v = o === "+" ? v + r : v - r; } return v; }
  function gabung() { let v = expr(); while (peek() && peek().k === "op" && peek().v === "&") { next(); v = teksDari(v) + teksDari(expr()); } return v; }
  function banding() { const v = gabung(); if (!(peek() && peek().k === "cmp")) return v; const k = next().v; return cocok(k, v, gabung()); }
  let v = banding();
  if (v && typeof v === "object") { if (v.s === null) N(v); v = v.s; }
  if (typeof v === "boolean") v = v ? "TRUE" : "FALSE";
  if (p < t.length) throw new Error("ada bagian rumus yang tidak terbaca");
  if (typeof v === "number" && !Number.isFinite(v)) throw new Error("hasil bukan angka");
  return v;
}

// Hitung semua sel jawaban. formulas: { D2: "=B2/C2", ... }. Hasil: { D2: { v, info } | { err, info } }
// ketat: "12 kg" dianggap teks seperti di Excel, bukan angka 12.
export function hitungSemua(tabel, jawabanSel, formulas, ketat = false) {
  const ans = new Set(jawabanSel);
  const out = {}, stack = new Set();
  const raw = (r, c) => { const a = addr(r, c); return ans.has(a) ? (formulas[a] ?? "") : (tabel[r]?.[c] ?? ""); };
  const get = (r, c) => {
    const a = addr(r, c);
    if (a in out) return out[a].err || typeof out[a].v !== "number" ? null : out[a].v;
    const v = raw(r, c);
    if (typeof v === "string" && v.trim().startsWith("=")) {
      if (stack.has(a)) throw new Error("rumus saling merujuk (lingkaran)");
      stack.add(a);
      const info = { refs: 0, fns: new Set() };
      try { out[a] = { v: evaluate(v.trim().slice(1), get, info, mentah), info }; }
      catch (e) { out[a] = { err: e.message, info }; }
      stack.delete(a);
      return out[a].err || typeof out[a].v !== "number" ? null : out[a].v;
    }
    if (v === "" || v === null || v === undefined) return null;
    if (ketat && typeof v !== "number" && !/^\s*-?\d+(?:[.,]\d+)?\s*$/.test(v)) return null;
    const n = typeof v === "number" ? v : parseFloat(String(v).replace(",", "."));
    return Number.isNaN(n) ? null : n;
  };
  // Isi sel yang bukan angka: teksnya, atau null kalau kosong
  const mentah = (r, c) => { const a = addr(r, c); if (get(r, c) === null && a in out) return out[a].err ? null : out[a].v; const v = raw(r, c); return v === "" || v === null || v === undefined ? null : v; };
  jawabanSel.forEach(a => { const p = parseAddr(a); if (p) { try { get(p.r, p.c); } catch (e) { out[a] = { err: e.message, info: { refs: 0, fns: new Set() } }; } } });
  return out;
}

// Verifikasi tiga syarat per sel: nilai cocok (toleransi), fungsi wajib dipakai, merujuk sel.
export function verifikasiSandbox(soal, formulas = {}) {
  const jw = soal.jawaban || [];
  const out = hitungSemua(soal.tabel || [], jw.map(j => j.sel), formulas, soal.ketat);
  const sel = {};
  let semua = true;
  jw.forEach(j => {
    const f = String(formulas[j.sel] || "").trim(), o = out[j.sel];
    let alasan = null;
    if (!f) alasan = "Belum diisi.";
    else if (!f.startsWith("=")) alasan = "Tulis sebagai rumus, diawali tanda =.";
    else if (!o || o.err) alasan = `Rumus error: ${o?.err || "tidak terbaca"}.`;
    else if (j.harusRujuk !== false && !o.info.refs) alasan = "Gunakan alamat sel, bukan angka yang diketik langsung.";
    else if ((j.fungsi || []).some(fn => !o.info.fns.has(fn))) alasan = `Gunakan fungsi ${(j.fungsi || []).join(", ")}.`;
    else if (typeof j.nilai === "string" && !Number.isFinite(Number(j.nilai.replace(",", ".")))) { if (String(o.v).trim().toLowerCase() !== j.nilai.trim().toLowerCase()) alasan = `Hasilnya "${o.v}", belum tepat. Cek syarat dan urutan hasilnya.`; }
    else if (typeof o.v !== "number" || Math.abs(o.v - Number(j.nilai)) > (Number(j.toleransi) || 0.01)) alasan = "Hasilnya belum tepat. Cek sel yang kamu rujuk.";
    sel[j.sel] = { ok: !alasan, alasan };
    if (alasan) semua = false;
  });
  return { semua, sel, out };
}

// Geser rujukan relatif sebanyak dr baris (untuk "Isi ke bawah"). Nama fungsi tidak ikut tergeser.
export const geserRumus = (f, dr) => String(f).replace(/(\$?)([A-Za-z]{1,2})(\$?)(\d+)/g, (m, d1, col, d2, row, off, s) => {
  if (/[A-Za-z]/.test(s[off - 1] || "")) return m; // bagian dari nama fungsi, mis. LOG10
  return d2 ? m : `${d1}${col}${d2}${+row + dr}`;
});
export const normal = f => String(f || "").replace(/\s+/g, "").toUpperCase();

// Jumlah butir penilaian satu soal (sandbox + tiap PG lanjutan)
export const jumlahButir = s => (s?.type === "sandbox" ? 1 + (s.lanjutan || []).length : 1);
export const sandboxSelesai = (s, a) => !!a && (a.status === "terverifikasi" || a.status === "dilewati") && (s.lanjutan || []).every((_, k) => a.pg?.[k] !== undefined && a.pg?.[k] !== null);

// Nilai satu soal sandbox → entri soalResults. Verifikasi diulang dari rumus (tidak percaya status saja).
export function nilaiSandbox(soal, ans = {}, origIdx) {
  const formulas = ans.formulas || {};
  const lolos = ans.status !== "dilewati" && verifikasiSandbox(soal, formulas).semua;
  const items = [{
    origIdx, soalId: soal.id, bagian: "sandbox", correct: lolos, poinSoal: Number(soal.poinSandbox) || 0,
    status: lolos ? "terverifikasi" : ans.status === "dilewati" ? "dilewati" : "belum", percobaan: ans.gagal || 0, rumus: formulas,
  }];
  (soal.lanjutan || []).forEach((q, k) => {
    const pick = ans.pg?.[k];
    items.push({ origIdx, soalId: `${soal.id}#${k}`, bagian: k, correct: pick === q.jawaban, pickedAnswer: pick ?? null, poinSoal: Number(q.poin) || 0 });
  });
  return items;
}

