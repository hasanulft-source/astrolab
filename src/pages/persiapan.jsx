// Astrolab — Persiapan SAS (Latihan Mandiri, Nov 2026)
// Bank soal KEMBARAN per sub-materi (indikator sama dengan SAS, angka & konteks berbeda) + ringkasan + pembahasan.
// Data: src/data/persiapan-sas.js (statis, ikut deploy). Gambar: public/persiapan/.
// Progres & skor disimpan di latihanProgress/{siswaId}/{paketId||subId} (pakai fungsi latihan yang sudah ada).
import { useState } from "react";
import { I } from "../components/icons";
import { shuffle } from "../utils/helpers";
import { LatihanQuiz } from "./materi";
import { PAKET_PERSIAPAN } from "../data/persiapan-sas";
import "../styles/persiapan.css";

const HARI = 864e5;
const akhirHari = tgl => new Date(`${tgl}T23:59:59+07:00`).getTime();
// Paket dibentuk dari pengaturan guru (Profil guru → Persiapan SAS): tanggal per mapel + soal simulasi per kelas.
// Kisi-kisi/sub-materi statis (data/persiapan-sas.js) dipakai kalau tanggalnya dekat (±30 hari) dengan paket statis.
// Kartu tampil sejak tanggal diisi sampai sehari setelah ujian.
const MAPEL_J = j => (j === "VII" ? ["IPA", "Informatika"] : ["IPA"]);
const fmtTgl = t => new Date(`${t}T00:00:00+07:00`).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
export function paketUntuk(store, jenjang, mapel = null) {
  const cfg = store?.getPersiapan ? store.getPersiapan() : {};
  return MAPEL_J(jenjang).filter(m => !mapel || m === mapel).map(m => {
    const c = cfg[m] || {};
    if (!c.tanggal || Date.now() > akhirHari(c.tanggal) + HARI) return null;
    const st = PAKET_PERSIAPAN.find(x => x.mapel === m && x.jenjang === jenjang && Math.abs(Date.parse(x.tgl) - Date.parse(c.tanggal)) <= 30 * HARI);
    const sim = c.simulasi && c.simulasi[jenjang] ? Object.values(c.simulasi[jenjang]).filter(q => q && q.pertanyaan) : [];
    return {
      id: st ? st.id : `sas-${c.tanggal}-${m}-${jenjang}`.toLowerCase(), mapel: m, jenjang, tgl: c.tanggal, tanggal: fmtTgl(c.tanggal),
      sub: st ? st.sub : [], simulasi: sim, jumlahSAS: st ? st.jumlahSAS : sim.length, bentuk: st ? st.bentuk : null,
    };
  }).filter(Boolean);
}

// Guru: semua paket yang tanggalnya diisi, tanpa batas waktu tampil (untuk panel progres di Profil guru).
export function paketSemua(store) {
  const cfg = store?.getPersiapan ? store.getPersiapan() : {};
  const hasil = [];
  for (const [m, js] of [["IPA", ["VII", "VIII"]], ["Informatika", ["VII"]]]) {
    const c = cfg[m] || {};
    if (!c.tanggal) continue;
    for (const j of js) {
      const st = PAKET_PERSIAPAN.find(x => x.mapel === m && x.jenjang === j && Math.abs(Date.parse(x.tgl) - Date.parse(c.tanggal)) <= 30 * HARI);
      const sim = c.simulasi && c.simulasi[j] ? Object.values(c.simulasi[j]).filter(q => q && q.pertanyaan) : [];
      if (!st && !sim.length) continue;
      hasil.push({ id: st ? st.id : `sas-${c.tanggal}-${m}-${j}`.toLowerCase(), mapel: m, jenjang: j, tgl: c.tanggal, tanggal: fmtTgl(c.tanggal), sub: st ? st.sub : [], simulasi: sim });
    }
  }
  return hasil;
}

function hMinus(p) {
  const hariIni = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10); // tanggal WIB
  const d = Math.round((Date.parse(p.tgl) - Date.parse(hariIni)) / HARI);
  return d > 1 ? `H-${d}` : d === 1 ? "Besok" : d === 0 ? "Hari ini" : "Selesai";
}

function progresSub(store, p, s) {
  const seen = store.getLatihanSeen(p.id, s.id);
  const total = s.soal.length;
  const dilatih = s.soal.filter(q => seen.has(kunciSoal(q.pertanyaan))).length;
  const skor = store.getSkorLatihan ? store.getSkorLatihan(p.id, s.id) : null;
  return { total, dilatih, skor };
}
// HARUS sama dengan latihanSoalKey di materi.jsx (dipakai LatihanQuiz untuk menandai soal sudah dilatih)
function kunciSoal(pertanyaan) {
  const str = (pertanyaan || "").trim().toLowerCase().replace(/\s+/g, " ");
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h * 33) ^ str.charCodeAt(i)) >>> 0;
  return "q" + h.toString(36);
}

// ─── Kartu di halaman Mandiri (krem + tombol amber, mockup SiswaMandiri) ───
function progresPaket(store, p) {
  const tuntas = p.sub.filter(x => { const sk = progresSub(store, p, x).skor; return sk && sk.total && sk.terbaik / sk.total >= 0.7; }).length;
  const sim = store.getSkorLatihan ? store.getSkorLatihan(p.id, "simulasi") : null;
  return { tuntas, sim, pct: p.sub.length ? Math.round(tuntas / p.sub.length * 100) : sim && sim.total ? Math.round(sim.terbaik / sim.total * 100) : 0 };
}
export function PersiapanKartu({ user, store, navigate, mapel = null }) {
  const list = paketUntuk(store, user.jenjang, mapel);
  if (!list.length) return null;
  return list.map(p => {
    const g = progresPaket(store, p);
    const ada = p.sub.length > 0 || p.simulasi.length > 0;
    return (
      <section key={p.id} className="ps2-kartu" aria-label={`Persiapan SAS ${p.mapel}`}>
        <div className="ps2-kartu-top"><span className="ps2-ey">PERSIAPAN UJIAN · {p.tanggal.toUpperCase()}</span><span className="ps2-hmin">{hMinus(p)}</span></div>
        <strong>Persiapan SAS {p.mapel}</strong>
        <span className="ps2-desc">{!ada ? "Soal persiapan sedang disiapkan guru." : p.sub.length ? `${g.tuntas} dari ${p.sub.length} sub-materi tuntas · soal kembar + pembahasan` : `Simulasi ${p.simulasi.length} soal + pembahasan${g.sim ? ` · terbaik ${g.sim.terbaik}/${g.sim.total}` : ""}`}</span>
        <div className="ps2-kartu-bawah">
          <div className="ps2-bar"><i style={{ width: `${g.pct}%` }} /></div>
          <button type="button" className="ps2-btn" disabled={!ada} onClick={() => navigate("persiapan", { paketId: p.id, mapel: p.mapel })}>{g.pct > 0 ? "Lanjutkan" : "Mulai"}</button>
        </div>
      </section>
    );
  });
}

// ─── Halaman (rute "persiapan") ───
export function PersiapanSAS({ user, store, navigate, paketId, mapel }) {
  const semua = paketUntuk(store, user.jenjang);
  const p = semua.find(x => x.id === paketId) || semua.find(x => x.mapel === mapel) || semua[0];
  const [subId, setSubId] = useState(null);
  const [kuis, setKuis] = useState(null); // { mode: "sub" | "simulasi", sub?, pilihan? }
  if (!p) {
    return <div className="sw"><div className="ui-page"><section className="ui-card center"><div className="ui-empty"><I n="target" s={28} /><div className="ui-title">Belum ada persiapan ujian</div><p className="ui-text">Persiapan ujian untuk kelasmu belum tersedia.</p></div><button type="button" className="ui-btn" onClick={() => navigate("latihan-mandiri")}>Kembali</button></section></div></div>;
  }

  if (kuis) {
    const selesai = (benar, total) => {
      if (store.simpanSkorLatihan) store.simpanSkorLatihan(p.id, kuis.mode === "simulasi" ? "simulasi" : kuis.sub.id, benar, total).catch?.(() => {});
    };
    if (kuis.mode === "simulasi") return <LatihanQuiz key="sim" mapel={p.id} bab="simulasi" judul="Simulasi SAS" soalPool={kuis.pilihan} pilihan={kuis.pilihan} store={store} onHasil={selesai} onBack={() => setKuis(null)} />;
    return <LatihanQuiz key={kuis.sub.id + kuis.n} mapel={p.id} bab={kuis.sub.id} judul={kuis.sub.nama} soalPool={kuis.sub.soal} store={store} onHasil={selesai} onBack={() => setKuis(null)} />;
  }

  const s = subId ? p.sub.find(x => x.id === subId) : null;
  if (s) return <SubMateri p={p} s={s} store={store} onBack={() => setSubId(null)} onMulai={n => setKuis({ mode: "sub", sub: s, n })} />;

  function mulaiSimulasi() {
    // Soal unggahan guru (Excel) diutamakan; kalau belum ada, ambil acak per sub-materi sesuai komposisi kisi-kisi
    const pilihan = p.simulasi.length ? shuffle([...p.simulasi]) : p.sub.flatMap(x => shuffle([...x.soal]).slice(0, x.jumlahSAS));
    setKuis({ mode: "simulasi", pilihan });
  }
  const g = progresPaket(store, p);
  const skorSim = g.sim;
  const nSim = p.simulasi.length || p.jumlahSAS || 0;
  const lemah = p.sub.map(x => ({ x, sk: progresSub(store, p, x).skor })).filter(o => o.sk && o.sk.terbaik / o.sk.total < 0.7);
  const saran = !p.sub.length ? (skorSim ? `Skor simulasi terbaikmu ${skorSim.terbaik}/${skorSim.total}. Ulangi sampai di atas 70%.` : "Coba simulasi sekali untuk melihat posisimu.")
    : lemah.length ? `Ulangi ${lemah.map(o => o.x.nama).slice(0, 2).join(" dan ")} dulu, skornya masih di bawah 70.` : g.tuntas === p.sub.length ? "Semua sub-materi tuntas. Tutup dengan simulasi lengkap." : "Kerjakan sub-materi yang belum dicoba, lalu simulasi.";
  const totalRing = p.sub.length || 1, isiRing = p.sub.length ? g.tuntas : (skorSim ? skorSim.terbaik / skorSim.total : 0);

  return (
    <div className="sw">
      <div className="ui-page mid ps2">
        <button type="button" className="ps2-back" onClick={() => navigate("latihan-mandiri")}><I n="chevL" s={14} /> Mandiri</button>
        <header className="ps2-judul">
          <h1>Persiapan SAS {p.mapel} <span className="ps2-hmin">{hMinus(p)}</span></h1>
          <p>{p.sub.length ? "Ringkasan kisi-kisi per sub-materi, soal kembar, dan pembahasan." : "Simulasi soal SAS dari guru, lengkap dengan pembahasan."} {p.tanggal}.</p>
        </header>

        <section className="ps2-ringkas">
          <div className="ps2-ring" style={{ "--pct": `${Math.round(isiRing / totalRing * 100)}%` }}><span>{p.sub.length ? `${g.tuntas}/${p.sub.length}` : skorSim ? `${Math.round(skorSim.terbaik / skorSim.total * 100)}%` : "–"}</span></div>
          <div><strong>{p.sub.length ? "sub-materi tuntas" : "skor simulasi terbaik"}</strong><span>{saran}</span></div>
        </section>

        {p.sub.length > 0 && (
          <section className="ps2-daftar">
            <div className="ps2-head"><h2>Per sub-materi</h2><span>ringkasan + latihan</span></div>
            {p.sub.map((x, i) => {
              const sk = progresSub(store, p, x).skor;
              const nilai = sk && sk.total ? Math.round(sk.terbaik / sk.total * 100) : null;
              const tone = nilai == null ? "" : nilai >= 70 ? "ok" : "low";
              return (
                <button key={x.id} type="button" className="ps2-row" onClick={() => setSubId(x.id)}>
                  <span className={`ps2-no ${tone}`}>K{i + 1}</span>
                  <span className="ps2-row-t"><b>{x.nama}</b><small>{nilai == null ? "belum dicoba" : `skor terbaik ${nilai}`} · ringkasan + {x.soal.length} soal</small></span>
                  {nilai == null ? <span className="ps2-chip">mulai</span> : <span className={`ps2-chip ${tone}`}>{nilai}</span>}
                </button>
              );
            })}
          </section>
        )}

        <section className="ps2-sim">
          <div>
            <span className="ps2-ey light">SIMULASI LENGKAP</span>
            <strong>{p.simulasi.length ? `${nSim} soal dari guru, diacak` : p.bentuk || `${nSim} soal acak`}</strong>
            <span>{skorSim ? `Terakhir ${skorSim.benar}/${skorSim.total} · terbaik ${skorSim.terbaik}/${skorSim.total}` : "Mirip suasana SAS. Pembahasan muncul setelah tiap jawaban."}</span>
          </div>
          <button type="button" className="ps2-btn" disabled={!nSim} onClick={mulaiSimulasi}>{skorSim ? "Ulangi" : "Mulai"}</button>
        </section>
        <p className="ps-catatan">Latihan tidak masuk nilai. Soal di sini dibuat mirip SAS supaya kamu punya gambaran, tetapi bukan soal yang sama.</p>
      </div>
    </div>
  );
}

function SubMateri({ p, s, store, onBack, onMulai }) {
  const [n, setN] = useState(0);
  const g = progresSub(store, p, s);
  const r = s.ringkasan || {};
  const habis = g.dilatih >= g.total;
  return (
    <div className="sw">
      <div className="topbar">
        <button className="topbar-back" onClick={onBack} aria-label="Kembali"><I n="chevL" s={18} /></button>
        <div className="topbar-title" style={{ fontSize: 13 }}>{s.nama}</div>
        <div style={{ width: 36 }} />
      </div>
      <div className="ui-page mid">
        <header className="ui-head">
          <span className="ui-head-ey">Persiapan SAS · {p.mapel} Kelas {p.jenjang}</span>
          <h1>{s.nama}</h1>
          <span className="ui-head-sub">{s.jumlahSAS} soal di SAS{r.pola ? ` · ${r.pola}` : ""}</span>
        </header>

        <section className="ui-card ps-ring">
          <div className="ui-label-row"><span className="ui-label">Ringkasan</span></div>
          {r.rumus && <div className="ps-rumus">{r.rumus.map(x => <code key={x}>{x}</code>)}</div>}
          {r.langkah && <ol className="ps-langkah">{r.langkah.map(x => <li key={x}>{x}</li>)}</ol>}
          {r.poin && <ul className="ps-poin">{r.poin.map(x => <li key={x}>{x}</li>)}</ul>}
          {r.wajib && <div className="ps-note wajib"><span>Wajib hafal</span><p>{r.wajib}</p></div>}
          {r.jebakan && <div className="ps-note jebakan"><span>Jebakan</span><p>{r.jebakan}</p></div>}
          {r.trik && <div className="ps-note trik"><span>Trik</span><p>{r.trik}</p></div>}
        </section>

        <section className="ui-card ps-mulai">
          <div>
            <b>Latihan {Math.min(10, g.total)} soal</b>
            <p className="ui-text">{habis ? "Semua soal sudah kamu coba. Ulangi untuk mengecek pemahaman." : `${g.total - g.dilatih} soal belum pernah kamu coba. Soal yang belum dicoba didahulukan.`}</p>
            {g.skor && <span className={`ui-chip ${g.skor.benar / g.skor.total < 0.7 ? "amber" : ""}`}>Terakhir {g.skor.benar}/{g.skor.total} · terbaik {g.skor.terbaik}/{g.skor.total}</span>}
          </div>
          <span className="ps-mulai-act">
            {g.dilatih > 0 && <button type="button" className="ui-btn outline sm" onClick={() => { store.resetLatihanProgress(p.id, s.id); setN(x => x + 1); }}><I n="rotate" s={12} /> Ulang dari awal</button>}
            <button type="button" className="ui-btn" onClick={() => onMulai(n)}>{g.dilatih ? "Lanjut latihan" : "Mulai latihan"}</button>
          </span>
        </section>
      </div>
    </div>
  );
}
