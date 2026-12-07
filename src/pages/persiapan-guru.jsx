// Astrolab — Progres Persiapan SAS untuk guru (Profil guru).
// Membaca latihanProgress/{siswaId} tiap siswa (rules: guru boleh baca per siswa, bukan node induk),
// lalu menampilkan per paket: siapa yang sudah membuka, sub-materi tuntas (skor terbaik ≥ 70%), dan skor simulasi.
// Desktop: panel penuh di Profil guru. HP: kartu ringkas yang membuka layar penuh.
import { useEffect, useMemo, useState } from "react";
import { paketSemua } from "./persiapan";
import { withTimeout } from "../utils/helpers";

const kunci = (paketId, bab) => `${paketId}||${bab}`.replace(/[.#$/[\]]/g, "-");
const fmtPendek = t => new Date(`${t}T00:00:00+07:00`).toLocaleDateString("id-ID", { day: "numeric", month: "short" });
const inisial = n => String(n || "?").split(/\s+/).filter(w => /^[A-Za-z]/.test(w)).slice(0, 2).map(w => w[0]).join("").toUpperCase() || "?";
const namaDepan = n => String(n || "").replace(/^(M\.?|Muhammad)\s+/i, "").split(/\s+/)[0] || n;

// Status satu siswa untuk satu paket. lp = isi latihanProgress/{siswaId}.
function statusSiswa(lp, p) {
  const sub = p.sub.map(s => {
    const sk = lp[`${kunci(p.id, s.id)}__skor`];
    const seen = lp[kunci(p.id, s.id)];
    const coba = !!sk || (seen && Object.keys(seen).some(k => !k.startsWith("_")));
    if (sk && sk.total && (sk.terbaik || 0) / sk.total >= 0.7) return "t";
    return coba ? "c" : "-";
  });
  const sk = lp[`${kunci(p.id, "simulasi")}__skor`];
  const sim = sk && sk.total ? Math.round((sk.terbaik || 0) / sk.total * 100) : null;
  const t = sub.filter(x => x === "t").length, c = sub.filter(x => x === "c").length;
  return { sub, sim, t, c, buka: t + c > 0 || sim != null };
}

function ringkas(p, siswa, data) {
  const baris = siswa.map(s => ({ s, ...statusSiswa(data[s.id] || {}, p) }));
  const buka = baris.filter(b => b.buka).sort((a, b) => b.t - a.t || (b.sim ?? -1) - (a.sim ?? -1) || a.c - b.c || String(a.s.nama).localeCompare(String(b.s.nama), "id"));
  const belum = baris.filter(b => !b.buka);
  const sims = buka.filter(b => b.sim != null);
  const perhatian = buka.filter(b => (b.c >= 2 && b.c > b.t) || (b.sim != null && b.sim < 50));
  return {
    buka, belum, perhatian,
    tuntasSemua: p.sub.length ? buka.filter(b => b.t === p.sub.length).length : null,
    simN: sims.length, simRata: sims.length ? Math.round(sims.reduce((a, b) => a + b.sim, 0) / sims.length) : null,
  };
}

const Dots = ({ p, sub }) => (
  <div className="pp-dots">{sub.map((x, i) => <i key={i} className={`pp-dot ${x === "t" ? "t" : x === "c" ? "c" : ""}`} title={`${p.sub[i].nama}: ${x === "t" ? "tuntas" : x === "c" ? "di bawah 70%" : "belum"}`} />)}</div>
);
const SimChip = ({ v }) => v == null
  ? <span className="pp-chip abu">belum</span>
  : <span className={`pp-chip mono ${v >= 80 ? "ok" : v >= 70 ? "kuning" : "merah"}`}>{v}%</span>;

function chipPerhatian(b) {
  const bag = [];
  if (b.c > 0) bag.push(`${b.c} sub < 70%`);
  if (b.sim != null) bag.push(`sim ${b.sim}%`);
  return bag.join(" · ");
}

export function ProgresPersiapanGuru({ store, user }) {
  const paket = useMemo(() => paketSemua(store), [store.getPersiapan && JSON.stringify(store.getPersiapan())]); // eslint-disable-line react-hooks/exhaustive-deps
  const [pilih, setPilih] = useState(null);
  const [data, setData] = useState(null);
  const [galat, setGalat] = useState("");
  const [layar, setLayar] = useState(false); // HP: layar penuh
  const [semua, setSemua] = useState(false);
  const [tanya, setTanya] = useState(false);
  const [kirim, setKirim] = useState({}); // paketId -> "sibuk" | jumlah terkirim
  const siswaSemua = store.getAllSiswa();
  const idKey = siswaSemua.map(s => s.id).join(",");

  useEffect(() => {
    if (!paket.length || !store.getProgresLatihanSemua) return;
    let hidup = true;
    setGalat("");
    withTimeout(store.getProgresLatihanSemua(siswaSemua.map(s => s.id)), 20000)
      .then(d => { if (hidup) setData(d); })
      .catch(e => { if (hidup) setGalat(e?.message?.includes("PERMISSION_DENIED") ? "Akses ditolak saat membaca progres siswa." : "Gagal memuat progres: " + (e?.message || "coba lagi")); });
    return () => { hidup = false; };
  }, [paket.length, idKey]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!paket.length) return null;
  const hariIni = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
  const p = paket.find(x => x.id === pilih) || paket.find(x => x.tgl >= hariIni) || paket[0];
  const siswa = siswaSemua.filter(s => s.jenjang === p.jenjang);
  const r = data ? ringkas(p, siswa, data) : null;
  const status = kirim[p.id];

  const kirimPengingat = async () => {
    setTanya(false);
    setKirim(k => ({ ...k, [p.id]: "sibuk" }));
    let n = 0;
    for (const b of r.belum) {
      const teks = `Halo ${namaDepan(b.s.namaDisplay || b.s.nama)}, kamu belum membuka Persiapan SAS ${p.mapel}. SAS-nya ${p.tanggal}. Yuk mulai dari sub-materi pertama, ada ringkasan dan pembahasannya.`;
      try { await store.sendMessage(user.id, b.s.id, teks, { type: "persiapan-ingat", meta: { paketId: p.id, mapel: p.mapel } }); n++; } catch { /* lanjut ke siswa berikutnya */ }
    }
    setKirim(k => ({ ...k, [p.id]: n }));
  };

  const tab = (pendek) => (
    <div className="pp-tab" role="tablist" aria-label="Paket Persiapan SAS">
      {paket.map(x => (
        <button key={x.id} type="button" role="tab" aria-selected={x.id === p.id} onClick={() => { setPilih(x.id); setSemua(false); }}>
          {pendek ? `${x.mapel === "Informatika" ? "Inf" : x.mapel} ${x.jenjang}` : `${x.mapel} ${x.jenjang}`}{!pendek && <small>{fmtPendek(x.tgl)}</small>}
        </button>
      ))}
    </div>
  );

  const statistik = (hp) => r && (
    <div className={`pp-stat${hp ? " hp" : ""}`}>
      <div><span>Sudah membuka</span><b>{r.buka.length} <small>/ {siswa.length}{hp ? "" : " siswa"}</small></b></div>
      {p.sub.length > 0
        ? <div><span>{hp ? "Sub tuntas semua" : "Semua sub-materi tuntas"}</span><b>{r.tuntasSemua}{!hp && <small> siswa</small>}</b></div>
        : <div><span>Sub-materi</span><b>–</b></div>}
      <div><span>{hp ? "Simulasi" : "Simulasi dikerjakan"}</span><b>{r.simN}{r.simRata != null && <small> · {hp ? "" : "rata-rata "}{r.simRata}%</small>}</b></div>
      <div className="warn"><span>{hp ? "Belum membuka" : "Belum membuka sama sekali"}</span><b>{r.belum.length}{!hp && <small> siswa</small>}</b></div>
    </div>
  );

  const lewat = p.tgl < hariIni; // SAS sudah lewat: pengingat tidak relevan lagi
  const tombolIngat = (label) => r && r.belum.length > 0 && (
    lewat ? <p className="pp-terkirim lewat">SAS {p.mapel} {p.jenjang} sudah lewat, pengingat tidak dikirim lagi.</p>
      : status === "sibuk" ? <button type="button" className="pp-amber" disabled>Mengirim…</button>
      : typeof status === "number" ? <p className="pp-terkirim" role="status">Pengingat terkirim ke {status} siswa.</p>
        : <button type="button" className="pp-amber" onClick={() => setTanya(true)}>{label}</button>
  );

  const legenda = (hp) => (
    <div className="pp-leg"><span><i className="t" />{hp ? "Tuntas" : "Tuntas (≥ 70%)"}</span><span><i className="c" />{hp ? "< 70%" : "Dicoba, di bawah 70%"}</span><span><i />Belum</span>{!hp && <span className="kanan">Arahkan kursor ke kotak untuk nama sub-materi</span>}</div>
  );

  const konfirmasi = tanya && r && (
    <div className="modal-overlay" onClick={() => setTanya(false)}>
      <div className="modal" onClick={e => e.stopPropagation()} role="dialog" aria-labelledby="pp-tanya-j" style={{ maxWidth: 440 }}>
        <h3 id="pp-tanya-j">Kirim pengingat ke {r.belum.length} siswa?</h3>
        <p style={{ fontSize: 13, color: "var(--ink-2)", margin: "4px 0 10px" }}>Dikirim sebagai pesan pribadi dari kamu, dengan tombol langsung ke Persiapan SAS {p.mapel}. Contoh untuk {namaDepan(r.belum[0].s.namaDisplay || r.belum[0].s.nama)}:</p>
        <div className="pp-contoh">Halo {namaDepan(r.belum[0].s.namaDisplay || r.belum[0].s.nama)}, kamu belum membuka Persiapan SAS {p.mapel}. SAS-nya {p.tanggal}. Yuk mulai dari sub-materi pertama, ada ringkasan dan pembahasannya.</div>
        <div className="modal-actions">
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setTanya(false)}>Batal</button>
          <button type="button" className="btn btn-primary btn-sm" onClick={kirimPengingat}>Kirim ke {r.belum.length} siswa</button>
        </div>
      </div>
    </div>
  );

  const memuat = !r && !galat && <p className="pp-muted">Memuat progres siswa…</p>;

  return (
    <>
      {/* Desktop: panel penuh */}
      <section className="gr-card pp-panel" aria-label="Progres Persiapan SAS">
        <div className="pp-atas">
          <div className="pp-judul"><span className="pp-ey">PERSIAPAN SAS · PROGRES SISWA</span><h2>Siapa yang sudah berlatih?</h2></div>
          {tab(false)}
        </div>
        {galat && <p className="gr-warn" role="alert">{galat}</p>}
        {memuat}
        {r && <>
          {statistik(false)}
          <div className="pp-isi">
            <div>
              {r.buka.length === 0 ? <p className="pp-muted">Belum ada siswa {p.jenjang} yang membuka paket ini.</p> : <>
                <div className="pp-baris pp-kepala"><span /><span>Siswa</span><span>{p.sub.length ? `${p.sub.length} sub-materi` : ""}</span><span className="ka">Tuntas</span><span>Simulasi</span></div>
                {r.buka.map(b => (
                  <div key={b.s.id} className="pp-baris">
                    <span className="pp-av">{inisial(b.s.nama)}</span>
                    <strong className="pp-nama">{b.s.nama}</strong>
                    {p.sub.length ? <Dots p={p} sub={b.sub} /> : <span />}
                    <span className="pp-n mono ka">{p.sub.length ? `${b.t}/${p.sub.length}` : ""}</span>
                    <SimChip v={b.sim} />
                  </div>
                ))}
                {p.sub.length > 0 && legenda(false)}
              </>}
            </div>
            <div className="pp-kanan">
              {r.belum.length > 0 && (
                <div className="pp-belum">
                  <strong>Belum membuka ({r.belum.length})</strong>
                  <p>Belum pernah mengerjakan satu sub-materi atau simulasi pun.</p>
                  <div className="pp-tags">{r.belum.map(b => <span key={b.s.id}>{b.s.nama}</span>)}</div>
                  {tombolIngat(`Kirim pengingat ke ${r.belum.length} siswa`)}
                  {!lewat && <p className="kecil">Dikirim sebagai pesan pribadi dari guru, berisi tautan langsung ke Persiapan SAS.</p>}
                </div>
              )}
              {r.perhatian.length > 0 && (
                <div className="pp-perhatian">
                  <strong>Perlu perhatian</strong>
                  <p>Sudah mencoba, tapi skornya rendah merata.</p>
                  {r.perhatian.map(b => <div key={b.s.id} className="pp-ph"><strong className="pp-nama">{b.s.nama}</strong><span className="pp-chip merah">{chipPerhatian(b)}</span></div>)}
                </div>
              )}
            </div>
          </div>
        </>}
      </section>

      {/* HP: kartu ringkas → layar penuh */}
      <button type="button" className="pf2-link pp-link" onClick={() => setLayar(true)}>
        <span className="pf2-ib"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg></span>
        <span className="pf2-link-t"><b>Progres Persiapan SAS</b><small>{r ? `${p.mapel} ${p.jenjang}: ${r.buka.length}/${siswa.length} siswa sudah membuka` : "Siapa yang sudah berlatih"}</small></span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
      </button>
      {layar && (
        <div className="pp-layar" role="dialog" aria-modal="true" aria-label="Progres Persiapan SAS">
          <header><button type="button" className="pp-kembali" onClick={() => setLayar(false)} aria-label="Kembali">‹</button><strong>Progres Persiapan SAS</strong></header>
          <div className="pp-layar-isi">
            {tab(true)}
            {galat && <p className="gr-warn" role="alert">{galat}</p>}
            {memuat}
            {r && <>
              {statistik(true)}
              {r.belum.length > 0 && (
                <div className="pp-belum">
                  <strong>{r.belum.length} siswa belum membuka</strong>
                  <p>{r.belum.slice(0, 6).map(b => namaDepan(b.s.namaDisplay || b.s.nama)).join(", ")}{r.belum.length > 6 ? `, +${r.belum.length - 6} lainnya` : ""}</p>
                  {tombolIngat("Kirim pengingat")}
                </div>
              )}
              {r.buka.length > 0 && (
                <section className="pp-daftar">
                  {(semua ? r.buka : r.buka.slice(0, 9)).map(b => (
                    <div key={b.s.id} className="pp-hr">
                      <div className="kiri"><strong className="pp-nama">{b.s.nama}</strong>{p.sub.length > 0 && <Dots p={p} sub={b.sub} />}</div>
                      <div className="kanan">{p.sub.length > 0 && <span className="mono">{b.t}/{p.sub.length}</span>}<SimChip v={b.sim} /></div>
                    </div>
                  ))}
                  {!semua && r.buka.length > 9 && <button type="button" className="pp-lagi" onClick={() => setSemua(true)}>+ {r.buka.length - 9} siswa lainnya</button>}
                </section>
              )}
              {p.sub.length > 0 && r.buka.length > 0 && legenda(true)}
            </>}
          </div>
        </div>
      )}
      {konfirmasi}
    </>
  );
}
