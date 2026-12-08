// Astrolab — komponen dasar redesign (Fase 0c, Okt 2026)
// Dipakai semua layar yang sudah dirombak. Tampilan saja: tidak membaca store atau Firebase.
// Prinsip: satu warna utama (teal), amber untuk perhatian, status ditulis dengan kata, KKTP sebagai garis tipis.
import "../styles/ui.css";

export const KKTP = 70;

// size: "narrow" (480 px, default) | "mid" (680 px di laptop) | "wide" (960 px di laptop). `wide` lama tetap jalan.
// v3 (gaya lavoisier): isi penting di atas aurora, daftar di lembar putih membulat
export function Layar({ hero, size = "mid", cls = "", children }) {
  const sz = size === "narrow" ? "" : " " + size;
  return (
    <div className={`v3 ${cls}`}>
      <section className="v3-hero"><div className={`ui-page${sz}`}>{hero}</div></section>
      <div className="v3-sheet"><span className="v3-grab" aria-hidden="true" /><div className={`ui-page${sz}`}>{children}</div></div>
    </div>
  );
}

export function Page({ wide = false, size, children }) {
  const sz = size || (wide ? "wide" : "narrow");
  return <div className={`ui-page${sz === "narrow" ? "" : " " + sz}`}>{children}</div>;
}

// Topbar HP (main.css menyembunyikannya di layar >= 768px; judul halaman tetap tampil di PageHeader)
export function TopBar({ title, onBack }) {
  return (
    <div className="topbar">
      <button className="topbar-back" onClick={onBack} aria-label="Kembali">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <div className="topbar-title">{title}</div>
      <div style={{ width: 36 }} />
    </div>
  );
}

export function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <header className="ui-head">
      {eyebrow && <span className="ui-head-ey">{eyebrow}</span>}
      <h1>{title}</h1>
      {subtitle && <span className="ui-head-sub">{subtitle}</span>}
    </header>
  );
}

// Kartu bagian: label huruf kapital kecil di kiri, keterangan mono di kanan (opsional)
export function Card({ label, aside, center = false, ariaLabel, children }) {
  return (
    <section className={`ui-card${center ? " center" : ""}`} aria-label={ariaLabel || label}>
      {(label || aside) && (
        <div className="ui-label-row">{label && <span className="ui-label">{label}</span>}{aside && <span className="ui-aside">{aside}</span>}</div>
      )}
      {children}
    </section>
  );
}

export function Tabs({ items, value, onChange }) {
  return (
    <div className="ui-tabs" role="tablist">
      {items.map(it => {
        const key = typeof it === "string" ? it : it.value;
        const label = typeof it === "string" ? it : it.label;
        return <button key={key} role="tab" aria-selected={key === value} onClick={() => onChange(key)}>{label}</button>;
      })}
    </div>
  );
}

// Titik kecil: berapa dari sekian bagian yang sudah terisi
export function Dots({ filled }) {
  return <div className="ui-dots" aria-hidden="true">{filled.map((on, i) => <i key={i} className={on ? "on" : ""} />)}</div>;
}

// Angka besar + penjelasan di sampingnya
export function StatBlock({ value, children, dots }) {
  return (
    <div className="ui-stat">
      <div className="ui-stat-num">{value}</div>
      <div>{children}{dots && <Dots filled={dots} />}</div>
    </div>
  );
}

export function ScoreBar({ value, kktp = KKTP }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="ui-bar">
      <i className={value < kktp ? "below" : ""} style={{ width: `${v}%` }} />
      <span className="ref" style={{ left: `${kktp}%` }} />
    </div>
  );
}

export function KktpLegend({ kktp = KKTP }) {
  return <span className="ui-legend"><i />KKTP {kktp}</span>;
}

// Satu baris komponen nilai: nama + bobot, bar, angka (atau "Belum"), keterangan
export function ScoreRow({ label, weight, value, detail, kktp = KKTP }) {
  const has = typeof value === "number";
  const below = has && value < kktp;
  return (
    <div className="ui-row">
      <div className="ui-row-name">{label}{weight != null && <small>{weight}%</small>}</div>
      <div className={`ui-row-val ${has ? (below ? "below" : "") : "none"}`}>{has ? Math.round(value) : "Belum"}</div>
      <div>
        {has && <ScoreBar value={value} kktp={kktp} />}
        {detail && <div className="ui-row-det" style={{ marginTop: has ? 5 : 0 }}>{detail}</div>}
      </div>
    </div>
  );
}

export function ScoreRows({ children }) {
  return <div className="ui-rows">{children}</div>;
}

// tone: "teal" (default) | "amber" | "muted" | "danger"
export function StatusChip({ tone = "teal", children }) {
  return <span className={`ui-chip${tone === "teal" ? "" : " " + tone}`}>{children}</span>;
}

export function DeltaBadge({ delta, unit = "poin" }) {
  const sign = delta > 0 ? "+" : delta < 0 ? "−" : "±";
  const angka = String(Math.round(Math.abs(delta) * 100) / 100).replace(".", ","); // maks. 2 angka di belakang koma
  return <span className={`ui-badge${delta < 0 ? " down" : ""}`}>{sign}{angka} {unit}</span>;
}

// "Yang bisa kamu lakukan": satu hal yang perlu ditindaklanjuti + tombolnya
export function ActionCallout({ title, note, actionLabel, onAction, tone = "amber" }) {
  return (
    <div className={`ui-callout${tone === "teal" ? " teal" : ""}`}>
      <p>{title}{note && <span>{note}</span>}</p>
      {actionLabel && onAction && <button type="button" onClick={onAction}>{actionLabel}</button>}
    </div>
  );
}

export function EmptyState({ title, children }) {
  return (
    <div className="ui-empty">
      <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M8 12h8" /></g></svg>
      <div className="ui-title">{title}</div>
      {children && <p className="ui-text">{children}</p>}
    </div>
  );
}

// Garis gerak dari → ke pada skala 0–100, dengan garis KKTP
export function MoveTrack({ from, to, kktp = KKTP, labelFrom = "awal", labelTo = "akhir" }) {
  const W = 360, X = v => 12 + v / 100 * (W - 24);
  const up = to >= from, col = up ? "var(--accent-mid)" : "var(--warn)";
  return (
    <svg className="ui-move" viewBox={`0 0 ${W} 56`} role="img" aria-label={`${labelFrom} ${from}, ${labelTo} ${to}, KKTP ${kktp}, skala 0 sampai 100`}>
      <rect x={X(0)} y="22" width={X(100) - X(0)} height="8" rx="4" fill="var(--line-soft)" />
      {[0, 50, 100].map(v => <text key={v} x={X(v)} y="52" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="11" fill="var(--ink-3)">{v}</text>)}
      <line x1={X(kktp)} y1="13" x2={X(kktp)} y2="39" stroke="var(--ink)" strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="3 3" />
      <text x={X(kktp)} y="9" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="10.5" fill="var(--ink-2)">KKTP</text>
      <line x1={X(from)} y1="26" x2={X(to)} y2="26" stroke={col} strokeWidth="5" strokeLinecap="round" />
      <circle cx={X(from)} cy="26" r="7" fill="var(--surface)" stroke="var(--ink-4)" strokeWidth="2.5" />
      <circle cx={X(to)} cy="26" r="8" fill={col} stroke="var(--surface)" strokeWidth="2.5" />
    </svg>
  );
}

// ─── Fase 1 ───

// Tombol. variant: "primary" | "outline" | "amber". full = selebar kartu.
// size: "md" (default) | "sm" (tombol di dalam baris daftar)
export function Button({ variant = "primary", full = false, size = "md", children, ...rest }) {
  return <button type="button" className={`ui-btn ${variant}${full ? " full" : ""}${size === "sm" ? " sm" : ""}`} {...rest}>{children}</button>;
}

// Daftar baris yang bisa diketuk (tugas, siswa, dll). Dipakai di dalam Card.
export function Items({ children }) {
  return <div className="ui-items">{children}</div>;
}

// icon: elemen ikon; tone ikon: "teal" | "amber" | "muted"
// badge: chip status di samping judul; end: angka/ikon di kanan (ikut area ketuk);
// action: tombol di kanan yang TERPISAH dari area ketuk baris (mis. "Kerjakan")
export function Item({ icon, tone = "teal", title, badge, meta, end, action, onClick, dim = false }) {
  const Tag = onClick ? "button" : "div";
  const row = (
    <Tag type={onClick ? "button" : undefined} className={`ui-item${dim ? " dim" : ""}`} onClick={onClick}>
      {icon && <span className={`ui-item-ic ${tone}`} aria-hidden="true">{icon}</span>}
      <span className="ui-item-main">
        <span className="ui-item-title"><b>{title}</b>{badge}</span>
        {meta && <small>{meta}</small>}
      </span>
      {end != null && <span className="ui-item-end">{end}</span>}
    </Tag>
  );
  if (!action) return row;
  return <div className="ui-item-wrap">{row}<span className="ui-item-act">{action}</span></div>;
}

// Angka kecil berderet: [{ label, value }]
export function Facts({ items }) {
  return (
    <dl className="ui-facts">
      {items.map(it => <div key={it.label}><dt>{it.label}</dt><dd>{it.value}</dd></div>)}
    </dl>
  );
}

// Bar kemajuan polos (tanpa garis KKTP), mis. "12 dari 34 sudah mengerjakan"
export function Meter({ value, max = 100, label }) {
  const pct = max > 0 ? Math.max(0, Math.min(100, value / max * 100)) : 0;
  return <div className="ui-meter" role="img" aria-label={label || `${value} dari ${max}`}><i style={{ width: `${pct}%` }} /></div>;
}

// Tabel di dalam soal — tampil seperti lembar spreadsheet (huruf kolom + nomor baris), mirip gambar tabel di soal SAS.
// tabel: array baris, baris pertama = judul kolom. Contoh: [["Nama","Nilai"],["Aisyah",85],["Budi",78]]
const HURUF_KOLOM = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
export function TabelSoal({ tabel }) {
  const baris = (Array.isArray(tabel) ? tabel : Object.values(tabel || {})).map(r => (Array.isArray(r) ? r : Object.values(r || {})));
  if (!baris.length) return null;
  const nKol = Math.max(...baris.map(r => r.length));
  const angka = v => v !== "" && v !== null && v !== undefined && !isNaN(Number(String(v).replace(",", ".")));
  return (
    <div className="ui-tabel-wrap">
      <table className="ui-tabel">
        <thead><tr><th aria-hidden="true" />{Array.from({ length: nKol }, (_, i) => <th key={i} scope="col">{HURUF_KOLOM[i]}</th>)}</tr></thead>
        <tbody>
          {baris.map((r, i) => (
            <tr key={i}>
              <th scope="row">{i + 1}</th>
              {Array.from({ length: nKol }, (_, k) => { const v = r[k] ?? ""; return <td key={k} className={`${i === 0 ? "judul" : ""}${i > 0 && angka(v) ? " num" : ""}`}>{String(v)}</td>; })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
// "Nama;Nilai | Aisyah;85" atau satu baris per baris teks → array baris (untuk impor Excel)
export function parseTabel(teks) {
  const t = String(teks || "").trim();
  if (!t) return null;
  const rows = t.split(/\r?\n|\s*\|\s*/).map(r => r.trim()).filter(Boolean).map(r => r.split(";").map(c => { const x = c.trim(); return x !== "" && !isNaN(Number(x)) ? Number(x) : x; }));
  return rows.length ? rows : null;
}
