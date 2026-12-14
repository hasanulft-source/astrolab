// Astrolab — Absensi kelas + Jadwal Mengajar (guru). Pindahan AstroLog (Des 2026).
// Data & simpan lewat store (utils/absensi-store.js). Siswa diambil dari akun Classroom per jenjang.
import { useState, useEffect } from "react";
import { I } from "../components/icons";
import { skorNama } from "./guru";
import { kunciKelas, uraiKelas } from "../utils/absensi-store";
import { exportRekapAbsensi } from "../utils/excel";
import { getSemesterAktif, getTahunAjaran } from "../utils/helpers";
import "../styles/absensi.css";

const NAMA_HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const ST = [
  { k: "h", l: "Hadir", s: "H" }, { k: "s", l: "Sakit", s: "S" },
  { k: "i", l: "Izin", s: "I" }, { k: "a", l: "Alpha", s: "A" },
];
const DEFAULT_KELAS = [
  { key: "VII_IPA", jenjang: "VII", mapel: "IPA", rombel: "VII-3" },
  { key: "VII_Informatika", jenjang: "VII", mapel: "Informatika", rombel: "VII-3" },
  { key: "VIII_IPA", jenjang: "VIII", mapel: "IPA", rombel: "VIII-3" },
];
const pad = n => String(n).padStart(2, "0");
const isoTgl = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dariIso = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const tglPanjang = s => { const d = dariIso(s); return `${NAMA_HARI[d.getDay()]}, ${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`; };
const jamLabel = s => s.mulai === s.selesai ? `Jam ${s.mulai}` : `Jam ${s.mulai}–${s.selesai}`;
const jp = s => s.selesai - s.mulai + 1;
const periodeDari = s => { const d = dariIso(s); return `Semester ${getSemesterAktif(d)} ${getTahunAjaran(d)}`; };
const labelKelas = k => `${k.rombel} ${k.mapel}`;

function daftarKelas(store) {
  const dariJadwal = store.getKelasAjar ? store.getKelasAjar() : [];
  if (dariJadwal.length) return dariJadwal;
  // Belum ada jadwal: pakai kelas yang punya data absensi, lalu kelas bawaan
  const ada = new Set((store.getSemuaKelasAbsensi ? store.getSemuaKelasAbsensi() : []));
  DEFAULT_KELAS.forEach(k => ada.add(k.key));
  return [...ada].map(key => DEFAULT_KELAS.find(k => k.key === key) || { key, ...uraiKelas(key), rombel: uraiKelas(key).jenjang });
}

// ─── HALAMAN ───
export function AbsensiGuru({ store, params = {} }) {
  const [tab, setTab] = useState(params.tab || "absen");
  const [buka, setBuka] = useState({ kelasKey: params.kelasKey, tanggal: params.tanggal });
  const [toast, setToast] = useState(null);
  const kabar = t => { setToast(t); clearTimeout(window.__abT); window.__abT = setTimeout(() => setToast(null), 2600); };
  const keAbsen = (kelasKey, tanggal) => { setBuka({ kelasKey, tanggal, n: Date.now() }); setTab("absen"); window.scrollTo(0, 0); };

  return (
    <div className="page gr ab">
      <div className="gr-head">
        <div>
          <span className="gr-mono">{store.getActivePeriode().toUpperCase()}</span>
          <h1>Absensi</h1>
        </div>
        <div className="gr-seg" role="tablist" aria-label="Bagian absensi">
          {[["absen", "Absen"], ["rekap", "Rekap"], ["jadwal", "Jadwal Mengajar"]].map(([k, l]) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>
          ))}
        </div>
      </div>
      {tab === "absen" && <IsiAbsen key={buka.n || "awal"} store={store} awal={buka} kabar={kabar} keJadwal={() => setTab("jadwal")} />}
      {tab === "rekap" && <Rekap store={store} keAbsen={keAbsen} kabar={kabar} />}
      {tab === "jadwal" && <JadwalEditor store={store} kabar={kabar} />}
      {toast && <div className="gr-toast" role="status">{toast}</div>}
    </div>
  );
}

// ─── ISI ABSEN ───
function IsiAbsen({ store, awal, kabar, keJadwal }) {
  const kelasList = daftarKelas(store);
  const jadwal = store.getJadwal ? store.getJadwal() : [];
  const [tanggal, setTanggal] = useState(awal.tanggal || isoTgl());
  const hari = dariIso(tanggal).getDay();
  const slotHari = jadwal.filter(s => s.hari === hari);
  const pilihAwal = () => {
    if (awal.kelasKey && kelasList.some(k => k.key === awal.kelasKey)) return awal.kelasKey;
    const s = slotHari[0];
    return s ? kunciKelas(s.jenjang, s.mapel) : kelasList[0]?.key;
  };
  const [kelasKey, setKelasKey] = useState(pilihAwal);
  const kelas = kelasList.find(k => k.key === kelasKey) || kelasList[0];
  const siswa = kelas ? store.getAllSiswa(kelas.jenjang) : [];
  const tersimpan = kelas ? store.getAbsensi(kelas.key, tanggal) : null;
  const [st, setSt] = useState({});
  const [ubah, setUbah] = useState(false);
  const [sibuk, setSibuk] = useState(false);
  const [yakinHapus, setYakinHapus] = useState(false);

  // Muat ulang isian saat kelas/tanggal berganti atau data dari server tiba (kecuali sedang diubah)
  const sidik = JSON.stringify(tersimpan?.st || {}) + (tersimpan?.t || "");
  useEffect(() => { if (!ubah) setSt(tersimpan?.st || {}); }, [kelasKey, tanggal, sidik]);
  useEffect(() => { setUbah(false); setYakinHapus(false); }, [kelasKey, tanggal]);

  const ganti = (sid, k) => { setSt(p => { const n = { ...p }; if (k === "h") delete n[sid]; else n[sid] = k; return n; }); setUbah(true); };
  const hitung = { h: 0, s: 0, i: 0, a: 0 };
  siswa.forEach(s => { hitung[st[s.id] || "h"]++; });
  const slotKelasIni = slotHari.filter(s => kunciKelas(s.jenjang, s.mapel) === kelas?.key);

  const simpan = async () => {
    setSibuk(true);
    try {
      const bersih = {}; siswa.forEach(s => { if (st[s.id]) bersih[s.id] = st[s.id]; });
      await store.simpanAbsensi(kelas.key, tanggal, bersih, kelas.rombel);
      setUbah(false); kabar(`Absensi ${labelKelas(kelas)} tersimpan.`);
    } catch (e) { kabar("Gagal menyimpan: " + (e?.message || "coba lagi")); }
    finally { setSibuk(false); }
  };
  const hapus = async () => {
    setSibuk(true);
    try { await store.hapusAbsensi(kelas.key, tanggal); setUbah(false); setSt({}); setYakinHapus(false); kabar("Catatan absensi tanggal ini dihapus."); }
    catch (e) { kabar("Gagal menghapus: " + (e?.message || "coba lagi")); }
    finally { setSibuk(false); }
  };
  const geserHari = n => { const d = dariIso(tanggal); d.setDate(d.getDate() + n); setTanggal(isoTgl(d)); };

  if (!kelas) return <div className="gr-card"><p className="gr-empty pad">Belum ada kelas. Isi <button type="button" className="gr-link" onClick={keJadwal}>jadwal mengajar</button> dulu.</p></div>;

  return (
    <>
      <div className="ab-bar">
        <div className="ab-tgl">
          <button type="button" className="ab-ic" aria-label="Hari sebelumnya" onClick={() => geserHari(-1)}><I n="chevL" s={16} /></button>
          <label className="ab-tgl-isi">
            <span>{tglPanjang(tanggal)}{tanggal === isoTgl() ? " · hari ini" : ""}</span>
            <input type="date" value={tanggal} max={isoTgl()} onChange={e => e.target.value && setTanggal(e.target.value)} aria-label="Pilih tanggal" />
          </label>
          <button type="button" className="ab-ic" aria-label="Hari berikutnya" disabled={tanggal >= isoTgl()} onClick={() => geserHari(1)}><I n="chevR" s={16} /></button>
        </div>
        <div className="ab-kelas" role="tablist" aria-label="Pilih kelas">
          {kelasList.map(k => {
            const terjadwal = slotHari.some(s => kunciKelas(s.jenjang, s.mapel) === k.key);
            const sudah = !!store.getAbsensi(k.key, tanggal);
            return (
              <button key={k.key} type="button" role="tab" aria-selected={k.key === kelas.key} className={k.key === kelas.key ? "on" : ""} onClick={() => setKelasKey(k.key)}>
                <b>{k.rombel}</b><span>{k.mapel}</span>
                {(terjadwal || sudah) && <i className={sudah ? "ok" : "jd"}>{sudah ? "tercatat" : "terjadwal"}</i>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="ab-info">
        {slotKelasIni.length > 0
          ? <span className="gr-chip teal">{slotKelasIni.map(s => `${jamLabel(s)} · ${jp(s)} JP`).join(", ")}</span>
          : <span className="gr-chip amber">Bukan jadwal {labelKelas(kelas)} di hari {NAMA_HARI[hari]}</span>}
        {tersimpan
          ? <span className="gr-mono">{ubah ? "Ada perubahan belum disimpan" : `Tersimpan ${new Date(tersimpan.t).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}${tersimpan.sumber === "astrolog" ? " · dari AstroLog" : ""}`}</span>
          : <span className="gr-mono">{ubah ? "Belum disimpan" : "Belum diabsen"}</span>}
      </div>

      <div className="ab-ringkas">
        {ST.map(x => <div key={x.k} className={`ab-r ${x.k}`}><b>{hitung[x.k]}</b><span>{x.l}</span></div>)}
      </div>

      <div className="gr-card list ab-list">
        {siswa.length === 0 && <p className="gr-empty pad">Belum ada siswa Kelas {kelas.jenjang} di Classroom.</p>}
        {siswa.map((s, i) => {
          const v = st[s.id] || "h";
          return (
            <div key={s.id} className={`ab-row ${v}`}>
              <span className="ab-no">{i + 1}</span>
              <span className="ab-nama">{s.nama}</span>
              <div className="ab-pil" role="radiogroup" aria-label={`Status ${s.nama}`}>
                {ST.map(x => (
                  <button key={x.k} type="button" role="radio" aria-checked={v === x.k} aria-label={x.l} className={`${x.k} ${v === x.k ? "on" : ""}`} onClick={() => ganti(s.id, x.k)}>{x.s}</button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="ab-aksi">
        {tersimpan && (yakinHapus
          ? <><span className="gr-mono">Hapus catatan tanggal ini?</span><button type="button" className="gr-btn outline sm" onClick={() => setYakinHapus(false)}>Batal</button><button type="button" className="gr-btn sm ab-merah" disabled={sibuk} onClick={hapus}>Hapus</button></>
          : <button type="button" className="gr-link ab-hapus" onClick={() => setYakinHapus(true)}>Hapus catatan</button>)}
        <span className="ab-sp" />
        {(hitung.s + hitung.i + hitung.a > 0) && <button type="button" className="gr-btn outline sm" onClick={() => { setSt({}); setUbah(true); }}>Semua hadir</button>}
        <button type="button" className="gr-btn" disabled={sibuk || (!ubah && !!tersimpan) || !siswa.length} onClick={simpan}>
          <I n="check" s={15} /> {sibuk ? "Menyimpan…" : tersimpan && !ubah ? "Tersimpan" : "Simpan"}
        </button>
      </div>
    </>
  );
}

// ─── REKAP ───
function hitungRekap(store, kelas, periode, bulan) {
  const rec = store.getAbsensiKelas(kelas.key);
  const tgl = Object.keys(rec).filter(t => periodeDari(t) === periode && (bulan === "semua" || dariIso(t).getMonth() === Number(bulan))).sort();
  const siswa = store.getAllSiswa(kelas.jenjang);
  const baris = siswa.map(s => {
    const n = { h: 0, s: 0, i: 0, a: 0 };
    tgl.forEach(t => { n[rec[t]?.st?.[s.id] || "h"]++; });
    return { siswa: s, ...n, pct: tgl.length ? Math.round((n.h / tgl.length) * 100) : null };
  });
  const harian = tgl.map(t => {
    const g = { s: [], i: [], a: [] };
    siswa.forEach(s => { const v = rec[t]?.st?.[s.id]; if (g[v]) g[v].push(s.nama); });
    return { t, g, n: g.s.length + g.i.length + g.a.length, sumber: rec[t]?.sumber };
  }).reverse();
  const tot = baris.reduce((a, b) => ({ s: a.s + b.s, i: a.i + b.i, a: a.a + b.a, h: a.h + b.h }), { h: 0, s: 0, i: 0, a: 0 });
  const pct = tgl.length && siswa.length ? Math.round((tot.h / (tgl.length * siswa.length)) * 1000) / 10 : null;
  return { tgl, baris, harian, tot, pct, siswa, rec };
}

function Rekap({ store, keAbsen, kabar }) {
  const kelasList = daftarKelas(store);
  const [kelasKey, setKelasKey] = useState(kelasList[0]?.key);
  const kelas = kelasList.find(k => k.key === kelasKey) || kelasList[0];
  const aktif = store.getActivePeriode();
  const pSet = new Set([aktif]);
  store.getSemuaKelasAbsensi().forEach(k => Object.keys(store.getAbsensiKelas(k)).forEach(t => pSet.add(periodeDari(t))));
  const periodeList = [...pSet].sort((a, b) => b.slice(-9).localeCompare(a.slice(-9)) || (a.includes("Genap") ? -1 : 1));
  const [periode, setPeriode] = useState(aktif);
  const [bulan, setBulan] = useState("semua");
  const [lihat, setLihat] = useState("siswa");
  const [impor, setImpor] = useState(false);
  const bulanList = periode.includes("Ganjil") ? [6, 7, 8, 9, 10, 11] : [0, 1, 2, 3, 4, 5];
  if (!kelas) return null;
  const r = hitungRekap(store, kelas, periode, bulan);
  const lingkup = bulan === "semua" ? periode : `${BULAN[bulan]} · ${periode}`;
  const ekspor = async () => {
    if (!r.tgl.length) { kabar("Belum ada pertemuan di rentang ini."); return; }
    try { await exportRekapAbsensi({ kelas: labelKelas(kelas), lingkup, tgl: r.tgl, siswa: r.siswa, rec: r.rec, baris: r.baris }); }
    catch (e) { kabar("Gagal membuat Excel: " + (e?.message || "coba lagi")); }
  };

  return (
    <>
      <div className="ab-bar">
        <div className="ab-kelas" role="tablist" aria-label="Pilih kelas">
          {kelasList.map(k => (
            <button key={k.key} type="button" role="tab" aria-selected={k.key === kelas.key} className={k.key === kelas.key ? "on" : ""} onClick={() => setKelasKey(k.key)}><b>{k.rombel}</b><span>{k.mapel}</span></button>
          ))}
        </div>
        <div className="ab-filter">
          <select className="inp" value={periode} onChange={e => { setPeriode(e.target.value); setBulan("semua"); }} aria-label="Semester">
            {periodeList.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
          <select className="inp" value={bulan} onChange={e => setBulan(e.target.value)} aria-label="Bulan">
            <option value="semua">Satu semester</option>
            {bulanList.map(b => <option key={b} value={b}>{BULAN[b]}</option>)}
          </select>
        </div>
      </div>

      <div className="gr-tiles">
        <div><span>Pertemuan tercatat</span><b>{r.tgl.length}</b><small>{lingkup}</small></div>
        <div><span>Kehadiran rata-rata</span><b>{r.pct == null ? "—" : `${String(r.pct).replace(".", ",")}%`}</b><small>{r.siswa.length} siswa</small></div>
        <div><span>Sakit · Izin</span><b>{r.tot.s} · {r.tot.i}</b><small>total catatan</small></div>
        <div><span>Alpha</span><b className={r.tot.a ? "amber" : ""}>{r.tot.a}</b><small>{r.baris.filter(b => b.a >= 3).length} siswa alpha 3 kali atau lebih</small></div>
      </div>

      <div className="ab-bar">
        <div className="gr-seg" role="tablist" aria-label="Tampilan rekap">
          {[["siswa", "Per siswa"], ["harian", "Per pertemuan"]].map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={lihat === k} className={lihat === k ? "on" : ""} onClick={() => setLihat(k)}>{l}</button>)}
        </div>
        <div className="gr-actions">
          <button type="button" className="gr-btn outline sm" onClick={() => setImpor(true)}><I n="upload" s={14} /> Impor AstroLog</button>
          <button type="button" className="gr-btn sm" onClick={ekspor}><I n="download" s={14} /> Excel</button>
        </div>
      </div>

      {r.tgl.length === 0 ? (
        <div className="gr-card"><p className="gr-empty pad">Belum ada absensi {labelKelas(kelas)} pada {lingkup}.</p></div>
      ) : lihat === "siswa" ? (
        <div className="gr-card ab-tabel-wrap">
          <table className="ab-tabel">
            <thead><tr><th>No</th><th className="kiri">Nama</th><th>S</th><th>I</th><th>A</th><th>Hadir</th></tr></thead>
            <tbody>
              {r.baris.map((b, i) => (
                <tr key={b.siswa.id} className={b.a >= 3 ? "waspada" : ""}>
                  <td>{i + 1}</td><td className="kiri">{b.siswa.nama}</td>
                  <td className={b.s ? "s" : "nol"}>{b.s}</td><td className={b.i ? "i" : "nol"}>{b.i}</td><td className={b.a ? "a" : "nol"}>{b.a}</td>
                  <td><span className="ab-pct"><i style={{ width: `${b.pct || 0}%` }} />{b.pct}%</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="gr-card list">
          {r.harian.map(h => (
            <button key={h.t} type="button" className="ab-hari" onClick={() => keAbsen(kelas.key, h.t)}>
              <div className="ab-hari-top"><b>{tglPanjang(h.t)}</b><span className={`gr-chip ${h.n ? "amber" : "teal"}`}>{h.n ? `${h.n} tidak hadir` : "Hadir semua"}</span></div>
              {h.n > 0 && <div className="ab-hari-isi">
                {[["s", "Sakit"], ["i", "Izin"], ["a", "Alpha"]].map(([k, l]) => h.g[k].length > 0 && <span key={k} className={k}><b>{l}:</b> {h.g[k].join(", ")}</span>)}
              </div>}
            </button>
          ))}
        </div>
      )}
      {r.tgl.length > 0 && <p className="gr-muted">Rekap ini hanya pertemuan {labelKelas(kelas)}. Untuk e-Rapor, ketidakhadiran wali kelas tetap mengacu ke absensi harian sekolah.</p>}
      {impor && <ImporAstrolog store={store} onClose={() => setImpor(false)} kabar={kabar} />}
    </>
  );
}

// ─── JADWAL MENGAJAR ───
const SLOT_BARU = { hari: 1, mulai: 1, selesai: 2, jenjang: "VII", rombel: "VII-3", mapel: "IPA" };
function JadwalEditor({ store, kabar }) {
  const tersimpan = store.getJadwal();
  const [draf, setDraf] = useState(null); // null = tidak sedang mengedit
  const [form, setForm] = useState(null); // { ...slot, idx } — idx null = slot baru
  const [sibuk, setSibuk] = useState(false);
  const lalu = !tersimpan.length && store.getJadwalTerakhirLain ? store.getJadwalTerakhirLain() : null;
  const list = draf || tersimpan;
  const edit = draf !== null;
  const hariAda = [1, 2, 3, 4, 5, 6].filter(h => h <= 5 || list.some(s => s.hari === 6));
  const totalJp = list.reduce((a, s) => a + jp(s), 0);
  const perKelas = {};
  list.forEach(s => { const k = `${s.rombel} ${s.mapel}`; perKelas[k] = (perKelas[k] || 0) + jp(s); });

  const bentrok = f => list.some((s, i) => i !== f.idx && s.hari === Number(f.hari) && !(Number(f.selesai) < s.mulai || Number(f.mulai) > s.selesai));
  const simpanForm = () => {
    const f = { ...form, hari: Number(form.hari), mulai: Number(form.mulai), selesai: Number(form.selesai) };
    if (f.selesai < f.mulai) { kabar("Jam selesai tidak boleh sebelum jam mulai."); return; }
    if (!String(f.rombel).trim()) { kabar("Isi nama rombel, misalnya VII-3."); return; }
    if (bentrok(f)) { kabar(`Jam itu bertabrakan dengan jadwal lain di hari ${NAMA_HARI[f.hari]}.`); return; }
    const { idx, ...slot } = f;
    const baru = [...list];
    if (idx == null) baru.push(slot); else baru[idx] = { ...baru[idx], ...slot };
    setDraf(baru.sort((a, b) => a.hari - b.hari || a.mulai - b.mulai)); setForm(null);
  };
  const simpanSemua = async () => {
    setSibuk(true);
    try { await store.simpanJadwal(draf); setDraf(null); kabar("Jadwal mengajar tersimpan."); }
    catch (e) { kabar("Gagal menyimpan jadwal: " + (e?.message || "coba lagi")); }
    finally { setSibuk(false); }
  };
  const salinLalu = () => { setDraf(lalu.slot.map(s => { const c = { ...s }; delete c.id; return c; })); kabar(`Disalin dari ${lalu.label}. Periksa lalu simpan.`); };

  return (
    <>
      <div className="ab-bar">
        <div>
          <p className="gr-muted">Jadwal ini berlaku untuk {store.getActivePeriode()}. Absensi dan dashboard memakai jadwal ini untuk tahu kelas yang Anda ajar tiap hari.</p>
        </div>
        <div className="gr-actions">
          {!edit && list.length > 0 && <button type="button" className="gr-btn" onClick={() => setDraf([...tersimpan])}><I n="edit" s={14} /> Ubah jadwal</button>}
          {edit && <>
            <button type="button" className="gr-btn outline" onClick={() => { setDraf(null); setForm(null); }}>Batal</button>
            <button type="button" className="gr-btn" disabled={sibuk} onClick={simpanSemua}><I n="check" s={15} /> {sibuk ? "Menyimpan…" : "Simpan jadwal"}</button>
          </>}
        </div>
      </div>

      {!list.length && !edit && (
        <div className="gr-card ab-kosong">
          <b>Jadwal mengajar semester ini belum diisi</b>
          <p className="gr-muted">Isi sekali tiap awal semester. Kalau jadwal berubah di tengah semester, cukup ubah di sini.</p>
          <div className="gr-actions">
            {lalu && <button type="button" className="gr-btn outline" onClick={salinLalu}>Salin dari {lalu.label}</button>}
            <button type="button" className="gr-btn" onClick={() => { setDraf([]); setForm({ ...SLOT_BARU, idx: null }); }}><I n="plus" s={14} /> Isi jadwal</button>
          </div>
        </div>
      )}

      {(list.length > 0 || edit) && (
        <>
          <div className="ab-ringkas jd">
            <div className="ab-r"><b>{totalJp}</b><span>JP per minggu</span></div>
            {Object.entries(perKelas).map(([k, n]) => <div key={k} className="ab-r"><b>{n}</b><span>{k}</span></div>)}
          </div>
          <div className="ab-minggu">
            {hariAda.map(h => {
              const isi = list.map((s, idx) => ({ s, idx })).filter(x => x.s.hari === h);
              return (
                <div key={h} className={`ab-hr ${h === new Date().getDay() ? "kini" : ""}`}>
                  <h3>{NAMA_HARI[h]}</h3>
                  {isi.length === 0 && <p className="ab-libur">Tidak mengajar</p>}
                  {isi.map(({ s, idx }) => (
                    <div key={idx} className={`ab-slot ${s.mapel === "Informatika" ? "inf" : ""}`}>
                      <span className="gr-mono">{jamLabel(s)} · {jp(s)} JP</span>
                      <b>{s.rombel}</b><span>{s.mapel}</span>
                      {edit && <div className="ab-slot-aksi">
                        <button type="button" aria-label="Ubah" onClick={() => setForm({ ...s, idx })}><I n="edit" s={14} /></button>
                        <button type="button" aria-label="Hapus" onClick={() => setDraf(list.filter((_, i) => i !== idx))}><I n="trash" s={14} /></button>
                      </div>}
                    </div>
                  ))}
                  {edit && <button type="button" className="ab-tambah" onClick={() => setForm({ ...SLOT_BARU, hari: h, idx: null })}><I n="plus" s={14} /> Tambah</button>}
                </div>
              );
            })}
          </div>
        </>
      )}

      {form && (
        <div className="modal-overlay" onClick={() => setForm(null)}>
          <div className="modal ab-modal" onClick={e => e.stopPropagation()} role="dialog" aria-labelledby="ab-f-j">
            <h3 id="ab-f-j">{form.idx == null ? "Tambah jam mengajar" : "Ubah jam mengajar"}</h3>
            <div className="ab-form">
              <label><span>Hari</span>
                <select className="inp" value={form.hari} onChange={e => setForm({ ...form, hari: e.target.value })}>{[1, 2, 3, 4, 5, 6].map(h => <option key={h} value={h}>{NAMA_HARI[h]}</option>)}</select>
              </label>
              <label><span>Jam ke</span>
                <div className="ab-jam">
                  <select className="inp" value={form.mulai} onChange={e => setForm({ ...form, mulai: e.target.value, selesai: Math.max(Number(e.target.value), Number(form.selesai)) })}>{Array.from({ length: 10 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</select>
                  <span>sampai</span>
                  <select className="inp" value={form.selesai} onChange={e => setForm({ ...form, selesai: e.target.value })}>{Array.from({ length: 10 }, (_, i) => <option key={i} value={i + 1} disabled={i + 1 < Number(form.mulai)}>{i + 1}</option>)}</select>
                </div>
              </label>
              <label><span>Jenjang</span>
                <div className="gr-seg">{["VII", "VIII"].map(j => <button key={j} type="button" className={form.jenjang === j ? "on" : ""} onClick={() => setForm({ ...form, jenjang: j, rombel: String(form.rombel).startsWith(form.jenjang + "-") ? form.rombel.replace(form.jenjang, j) : form.rombel })}>Kelas {j}</button>)}</div>
              </label>
              <label><span>Rombel</span><input className="inp" value={form.rombel} onChange={e => setForm({ ...form, rombel: e.target.value })} placeholder="VII-3" /></label>
              <label><span>Mapel</span>
                <div className="gr-seg">{["IPA", "Informatika"].map(m => <button key={m} type="button" className={form.mapel === m ? "on" : ""} onClick={() => setForm({ ...form, mapel: m })}>{m}</button>)}</div>
              </label>
            </div>
            <p className="gr-muted">{jp({ mulai: Number(form.mulai), selesai: Number(form.selesai) })} JP · siswa diambil dari akun Kelas {form.jenjang} di Classroom.</p>
            <div className="modal-actions">
              <button type="button" className="gr-btn outline" onClick={() => setForm(null)}>Batal</button>
              <button type="button" className="gr-btn" onClick={simpanForm}>{form.idx == null ? "Tambah" : "Terapkan"}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ─── KARTU DASHBOARD: jadwal hari ini ───
export function JadwalHariIni({ store, navigate }) {
  if (!store.getJadwal) return null;
  const jadwal = store.getJadwal();
  const hariIni = new Date().getDay(), tgl = isoTgl();
  const isi = jadwal.filter(s => s.hari === hariIni);
  let berikut = null;
  if (!isi.length && jadwal.length) {
    for (let n = 1; n <= 7 && !berikut; n++) { const h = (hariIni + n) % 7; if (jadwal.some(s => s.hari === h)) berikut = { h, n, slot: jadwal.filter(s => s.hari === h) }; }
  }
  return (
    <section>
      <div className="gr-sh"><h2>Mengajar hari ini</h2><button type="button" className="gr-link" onClick={() => navigate("absensi-guru")}>Absensi</button></div>
      <div className="gr-card list">
        {!jadwal.length && <div className="ab-dash-kosong"><span>Jadwal mengajar semester ini belum diisi.</span><button type="button" className="gr-btn outline sm" onClick={() => navigate("absensi-guru", { tab: "jadwal" })}>Isi jadwal</button></div>}
        {jadwal.length > 0 && !isi.length && <p className="gr-empty">Tidak ada jam mengajar hari ini.{berikut ? ` Berikutnya ${berikut.n === 1 ? "besok" : NAMA_HARI[berikut.h]}: ${berikut.slot.map(s => `${s.rombel} ${s.mapel}`).join(", ")}.` : ""}</p>}
        {isi.map(s => {
          const key = kunciKelas(s.jenjang, s.mapel);
          const sudah = store.getAbsensi(key, tgl);
          const tidak = sudah ? Object.keys(sudah.st || {}).length : 0;
          return (
            <div key={s.id} className="ab-dash">
              <div className={`ab-dash-jam ${s.mapel === "Informatika" ? "inf" : ""}`}><b>{s.mulai === s.selesai ? s.mulai : `${s.mulai}–${s.selesai}`}</b><span>jam ke</span></div>
              <div className="ab-dash-txt"><b>{s.rombel} · {s.mapel}</b><span>{jp(s)} JP · {sudah ? (tidak ? `${tidak} tidak hadir` : "hadir semua") : "belum diabsen"}</span></div>
              <button type="button" className={`gr-btn sm ${sudah ? "outline" : ""}`} onClick={() => navigate("absensi-guru", { kelasKey: key, tanggal: tgl })}>{sudah ? "Lihat" : "Absen"}</button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ─── IMPOR DARI ASTROLOG (sekali pakai, migrasi Semester Ganjil) ───
// Berkas JSON: { kelas: { "vii3-ipa": { siswa: [{ id, nama }], rekaman: { "2026-08-04": { sid: "hadir"|"sakit"|"izin"|"alpha" } } } } }
const PETA_ASTROLOG = { "vii3-ipa": "VII_IPA", "vii3-info": "VII_Informatika", "viii3-ipa": "VIII_IPA" };
const KODE = { sakit: "s", izin: "i", alpha: "a" };
function ImporAstrolog({ store, onClose, kabar }) {
  const [data, setData] = useState(null);
  const [galat, setGalat] = useState("");
  const [pilih, setPilih] = useState({}); // `${kelasAL}|${sidAL}` → siswaId Classroom ("" = abaikan)
  const [sibuk, setSibuk] = useState(false);

  const baca = async f => {
    setGalat("");
    try {
      const j = JSON.parse(await f.text());
      if (!j?.kelas) throw new Error("Bukan berkas ekspor AstroLog.");
      const awal = {};
      Object.entries(j.kelas).forEach(([k, v]) => {
        const target = DEFAULT_KELAS.find(x => x.key === PETA_ASTROLOG[k]);
        if (!target) return;
        const cs = store.getAllSiswa(target.jenjang);
        (v.siswa || []).forEach(s => {
          const kand = cs.map(c => ({ c, sk: skorNama(s.nama, c.nama) })).sort((a, b) => b.sk - a.sk);
          awal[`${k}|${s.id}`] = kand[0] && kand[0].sk >= 0.6 ? kand[0].c.id : "";
          awal[`${k}|${s.id}#skor`] = kand[0]?.sk || 0;
        });
      });
      setPilih(awal); setData(j);
    } catch (e) { setGalat(e?.message || "Berkas tidak terbaca."); }
  };

  const ringkas = data ? Object.entries(data.kelas).filter(([k]) => PETA_ASTROLOG[k]).map(([k, v]) => {
    const target = DEFAULT_KELAS.find(x => x.key === PETA_ASTROLOG[k]);
    const tgl = Object.keys(v.rekaman || {}).sort();
    const sudahAda = tgl.filter(t => store.getAbsensi(target.key, t)).length;
    const siswa = (v.siswa || []).map(s => ({ ...s, ke: pilih[`${k}|${s.id}`], skor: pilih[`${k}|${s.id}#skor`] }));
    const hilang = siswa.filter(s => !s.ke).reduce((a, s) => a + tgl.filter(t => KODE[v.rekaman[t]?.[s.id]]).length, 0);
    return { k, v, target, tgl, sudahAda, siswa, hilang };
  }) : [];

  const jalankan = async () => {
    setSibuk(true);
    try {
      const entri = [];
      ringkas.forEach(({ k, v, target, tgl }) => tgl.forEach(t => {
        const st = {};
        Object.entries(v.rekaman[t] || {}).forEach(([sid, status]) => { const ke = pilih[`${k}|${sid}`]; if (ke && KODE[status]) st[ke] = KODE[status]; });
        entri.push({ kelasKey: target.key, tanggal: t, st, rombel: target.rombel });
      }));
      const h = await store.imporAbsensi(entri);
      kabar(`${h.ditulis} pertemuan diimpor${h.dilewati ? `, ${h.dilewati} dilewati karena sudah ada` : ""}.`);
      onClose();
    } catch (e) { kabar("Gagal mengimpor: " + (e?.message || "coba lagi")); setSibuk(false); }
  };

  return (
    <div className="modal-overlay" onClick={() => !sibuk && onClose()}>
      <div className="modal ab-modal lebar" onClick={e => e.stopPropagation()} role="dialog" aria-labelledby="ab-i-j">
        <h3 id="ab-i-j">Impor absensi dari AstroLog</h3>
        {!data && <>
          <p className="gr-muted">Pilih berkas <b>astrolog-ekspor.json</b>. Nama siswa dicocokkan otomatis ke akun Classroom; yang ragu bisa dipilih manual sebelum diimpor. Tanggal yang sudah ada di Classroom tidak ditimpa.</p>
          <label className="ab-file"><I n="upload" s={16} /> Pilih berkas JSON<input type="file" accept=".json,application/json" onChange={e => e.target.files[0] && baca(e.target.files[0])} /></label>
          {galat && <p className="ab-galat">{galat}</p>}
          <div className="modal-actions"><button type="button" className="gr-btn outline" onClick={onClose}>Tutup</button></div>
        </>}
        {data && <>
          <div className="ab-impor">
            {ringkas.map(({ k, target, tgl, sudahAda, siswa, hilang }) => {
              const cs = store.getAllSiswa(target.jenjang);
              const ragu = siswa.filter(s => !s.ke || s.skor < 0.86);
              return (
                <div key={k} className="ab-impor-kls">
                  <div className="ab-hari-top"><b>{labelKelas(target)}</b><span className="gr-mono">{tgl.length} pertemuan · {siswa.length - ragu.length}/{siswa.length} nama cocok{sudahAda ? ` · ${sudahAda} sudah ada` : ""}</span></div>
                  {ragu.map(s => (
                    <div key={s.id} className="ab-cocok">
                      <span>{s.nama}</span>
                      <select className="inp" value={s.ke || ""} onChange={e => setPilih(p => ({ ...p, [`${k}|${s.id}`]: e.target.value }))}>
                        <option value="">Abaikan siswa ini</option>
                        {cs.map(c => <option key={c.id} value={c.id}>{c.nama}</option>)}
                      </select>
                    </div>
                  ))}
                  {hilang > 0 && <p className="ab-galat">{hilang} catatan sakit/izin/alpha ikut terbuang karena siswanya diabaikan.</p>}
                </div>
              );
            })}
          </div>
          <div className="modal-actions">
            <button type="button" className="gr-btn outline" disabled={sibuk} onClick={onClose}>Batal</button>
            <button type="button" className="gr-btn" disabled={sibuk} onClick={jalankan}>{sibuk ? "Mengimpor…" : "Impor sekarang"}</button>
          </div>
        </>}
      </div>
    </div>
  );
}
