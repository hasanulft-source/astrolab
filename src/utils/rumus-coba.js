// Astrolab — penghitung rumus sederhana untuk soal tipe Excel (siswa mencoba rumus pada tabel kecil).
// ─── EXCEL FORMULA EVALUATOR ───
// Support: SUM, AVERAGE/AVG/MEAN, COUNT, COUNTA, MAX, MIN, IF, ROUND
// Range: A1:A5, A1:C3 (cell refs)
export function evalExcelFormula(formula, tableData) {
  if (!formula || !formula.startsWith("=")) return { error: "Rumus harus diawali dengan =" };
  try {
    const expr = formula.slice(1).trim();
    // Build cell map: A1 -> value, B2 -> value, dst
    const cellMap = {};
    tableData.forEach((row, ri) => {
      row.forEach((cell, ci) => {
        const col = String.fromCharCode(65 + ci); // A, B, C...
        cellMap[`${col}${ri + 1}`] = cell;
      });
    });

    // Resolve range like A1:B3
    function resolveRange(rangeStr) {
      const m = rangeStr.match(/^([A-Z]+)(\d+):([A-Z]+)(\d+)$/);
      if (!m) {
        // single cell
        const val = cellMap[rangeStr];
        return val !== undefined ? [val] : [];
      }
      const c1 = m[1].charCodeAt(0) - 65, r1 = parseInt(m[2]) - 1;
      const c2 = m[3].charCodeAt(0) - 65, r2 = parseInt(m[4]) - 1;
      const vals = [];
      for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {
        for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
          const col = String.fromCharCode(65 + c);
          const v = cellMap[`${col}${r + 1}`];
          if (v !== undefined) vals.push(v);
        }
      }
      return vals;
    }

    function toNum(v) {
      const n = parseFloat(v);
      return isNaN(n) ? 0 : n;
    }

    // Functions
    const FUNCS = {
      SUM: args => args.reduce((s, v) => s + toNum(v), 0),
      AVERAGE: args => args.length ? args.reduce((s, v) => s + toNum(v), 0) / args.length : 0,
      AVG: args => args.length ? args.reduce((s, v) => s + toNum(v), 0) / args.length : 0,
      MEAN: args => args.length ? args.reduce((s, v) => s + toNum(v), 0) / args.length : 0,
      COUNT: args => args.filter(v => !isNaN(parseFloat(v))).length,
      COUNTA: args => args.filter(v => v !== "" && v !== undefined && v !== null).length,
      MAX: args => Math.max(...args.map(toNum)),
      MIN: args => Math.min(...args.map(toNum)),
      ROUND: args => Math.round(toNum(args[0]) * Math.pow(10, toNum(args[1] || 0))) / Math.pow(10, toNum(args[1] || 0)),
    };

    // Parse function call: FN(ARG1, ARG2, ...)
    const fnMatch = expr.match(/^([A-Z]+)\((.+)\)$/i);
    if (fnMatch) {
      const fnName = fnMatch[1].toUpperCase();
      const argsStr = fnMatch[2];
      if (!FUNCS[fnName]) return { error: `Fungsi ${fnName} belum didukung` };

      // Split args (simple split by comma, considering ranges)
      const argParts = argsStr.split(",").map(s => s.trim());
      let args = [];
      argParts.forEach(part => {
        if (/^[A-Z]+\d+:[A-Z]+\d+$/.test(part)) {
          args = args.concat(resolveRange(part));
        } else if (/^[A-Z]+\d+$/.test(part)) {
          const v = cellMap[part];
          if (v !== undefined) args.push(v);
        } else if (!isNaN(parseFloat(part))) {
          args.push(parseFloat(part));
        } else {
          // Try eval as expression (basic: number or string)
          args.push(part.replace(/^["']|["']$/g, ""));
        }
      });

      const result = FUNCS[fnName](args);
      return { value: typeof result === "number" ? (Number.isInteger(result) ? result : Math.round(result * 100) / 100) : result };
    }

    // Simple cell reference: =A1
    if (/^[A-Z]+\d+$/.test(expr)) {
      const v = cellMap[expr];
      return v !== undefined ? { value: v } : { error: `Cell ${expr} kosong` };
    }

    // Simple arithmetic: =A1+B1*2
    let arithExpr = expr.replace(/[A-Z]+\d+/g, (match) => {
      const v = cellMap[match];
      return v !== undefined ? toNum(v) : 0;
    });
    // Only allow safe characters
    if (!/^[\d+\-*/().\s]+$/.test(arithExpr)) {
      return { error: "Rumus tidak dikenali atau mengandung karakter tidak valid" };
    }
    // eslint-disable-next-line no-new-func
    const result = Function(`"use strict"; return (${arithExpr})`)();
    return { value: typeof result === "number" ? (Number.isInteger(result) ? result : Math.round(result * 100) / 100) : result };
  } catch (e) {
    return { error: "Error: " + e.message };
  }
}
