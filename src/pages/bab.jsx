// Astrolab — atur bab (guru, Des 2026). Logikanya di utils/bab.js.
//   AturBabModal   : ganti nama bab sekali untuk materi, tugas, dan soal latihan
//   UbahMateriModal: ubah judul dan bab satu materi
//   PilihanBab     : <datalist> nama bab yang sudah dipakai + nama baku, untuk semua kolom Bab
import { useState } from "react";
import { I } from "../components/icons";
import { daftarBab, namaBaku, saranBab } from "../utils/bab";

const jumlah = b => [[b.materi, "materi"], [b.tugas, "tugas"], [b.soal, "soal latihan"]].filter(([n]) => n).map(([n, l]) => `${n} ${l}`).join(" · ");

export function PilihanBab({ id, store, jenjang, mapel }) {
  const nama = [...new Set([...daftarBab(store, jenjang, mapel).map(b => b.nama), ...namaBaku(jenjang, mapel)])];
  return <datalist id={id}>{nama.map(b => <option key={b} value={b} />)}</datalist>;
}

export function AturBabModal({ store, jenjang, onClose, onDone }) {
  const mapels = ["IPA", "Informatika"].filter(m => daftarBab(store, jenjang, m).length);
  const [mapel, setMapel] = useState(mapels[0] || "IPA");
  const [ketik, setKetik] = useState({}); // "mapel|nama lama" → nama baru
  const [sibuk, setSibuk] = useState(false);
  const [galat, setGalat] = useState("");
  const kini = (m, b) => ketik[`${m}|${b.nama}`] ?? b.nama;
  const set = (m, b, v) => setKetik(k => ({ ...k, [`${m}|${b.nama}`]: v }));
  const bab = daftarBab(store, jenjang, mapel);
  const saran = bab.map(b => [b, saranBab(b.nama, jenjang, mapel)]).filter(([b, s]) => s && kini(mapel, b).trim() !== s);
  const ubah = mapels.flatMap(m => daftarBab(store, jenjang, m).map(b => ({ mapel: m, dari: b.nama, ke: kini(m, b).trim() }))).filter(u => u.ke !== u.dari);
  const kosong = ubah.some(u => !u.ke);
  const kembar = b => bab.filter(x => x !== b && kini(mapel, x).trim() === kini(mapel, b).trim()).map(x => x.nama);

  async function simpan() {
    setSibuk(true); setGalat("");
    try { await store.gantiNamaBab(jenjang, ubah); onDone(`${ubah.length} bab diperbarui.`); }
    catch (e) { setGalat("Gagal menyimpan, belum ada yang berubah. " + (e?.message || "Coba lagi.")); setSibuk(false); }
  }
  return (
    <div className="modal-overlay" onClick={() => !sibuk && onClose()}>
      <div className="modal gr-bab-modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="gr-bab-j">
        <h3 id="gr-bab-j">Atur bab · Kelas {jenjang}</h3>
        <p className="gr-muted">Ganti namanya di sini, lalu materi, tugas, dan soal latihan di bab itu ikut berubah. Bab yang namanya sama digabung, dan nilai tugasnya dirata-rata jadi satu di laporan.</p>
        {mapels.length > 1 && (
          <div className="gr-seg gr-mt-tipe" role="tablist" aria-label="Pilih mapel">
            {mapels.map(m => <button key={m} type="button" role="tab" aria-selected={mapel === m} className={mapel === m ? "on" : ""} onClick={() => setMapel(m)}>{m}</button>)}
          </div>
        )}
        {saran.length > 0 && (
          <button type="button" className="gr-btn outline sm gr-bab-saran" disabled={sibuk} onClick={() => setKetik(k => ({ ...k, ...Object.fromEntries(saran.map(([b, s]) => [`${mapel}|${b.nama}`, s])) }))}>
            <I n="sparkle" s={14} /> Isi {saran.length} saran nama
          </button>
        )}
        <div className="gr-bab-daftar">
          {!bab.length && <p className="gr-muted">Belum ada bab {mapel} di Kelas {jenjang}.</p>}
          {bab.map(b => {
            const v = kini(mapel, b), beda = v.trim() !== b.nama, sama = kembar(b);
            return (
              <label key={b.nama} className={beda ? "beda" : ""}>
                <input className="inp" list="gr-bab-pilihan" value={v} disabled={sibuk} onChange={e => set(mapel, b, e.target.value)} aria-label={`Nama bab ${b.nama}`} />
                <small>{beda && <>Sebelumnya <b>{b.nama}</b> · </>}{jumlah(b)}{sama.length > 0 && <em> · digabung dengan {sama.join(", ")}</em>}{!v.trim() && <strong> · nama belum diisi</strong>}</small>
              </label>
            );
          })}
        </div>
        <PilihanBab id="gr-bab-pilihan" store={store} jenjang={jenjang} mapel={mapel} />
        {galat && <p className="gr-warn" role="alert">{galat}</p>}
        <div className="modal-actions">
          <button type="button" className="btn btn-outline btn-sm" disabled={sibuk} onClick={onClose}>Batal</button>
          <button type="button" className="btn btn-primary btn-sm" disabled={sibuk || !ubah.length || kosong} onClick={simpan}>{sibuk ? "Menyimpan…" : ubah.length ? `Simpan ${ubah.length} bab` : "Simpan"}</button>
        </div>
      </div>
    </div>
  );
}

export function UbahMateriModal({ store, materi, onClose, onDone }) {
  const [judul, setJudul] = useState(materi.judul || ""), [bab, setBab] = useState(materi.bab || "");
  const [sibuk, setSibuk] = useState(false), [galat, setGalat] = useState("");
  const pindah = bab.trim() !== (materi.bab || "");
  async function simpan() {
    setSibuk(true); setGalat("");
    const teman = store.getMateriList().filter(m => m.id !== materi.id && m.mapel === materi.mapel && m.jenjang === materi.jenjang && m.bab === bab.trim());
    try {
      await store.updateMateri(materi.id, { judul: judul.trim(), bab: bab.trim(), ...(pindah ? { urutan: teman.length } : {}) });
      onDone(pindah ? `"${judul.trim()}" dipindah ke ${bab.trim()}.` : "Perubahan disimpan.");
    } catch (e) { setGalat("Gagal menyimpan: " + (e?.message || "coba lagi")); setSibuk(false); }
  }
  return (
    <div className="modal-overlay" onClick={() => !sibuk && onClose()}>
      <div className="modal gr-mt-modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="gr-um-j">
        <h3 id="gr-um-j">Ubah materi</h3>
        <div className="gr-mt-form">
          <label className="lebar"><span>Judul</span><input className="inp" value={judul} disabled={sibuk} onChange={e => setJudul(e.target.value)} /></label>
          <label className="lebar"><span>Bab</span><input className="inp" list="gr-um-bab" value={bab} disabled={sibuk} onChange={e => setBab(e.target.value)} placeholder="Pilih bab yang ada atau ketik baru" /></label>
          <PilihanBab id="gr-um-bab" store={store} jenjang={materi.jenjang} mapel={materi.mapel} />
        </div>
        {galat && <p className="gr-warn" role="alert">{galat}</p>}
        <div className="modal-actions">
          <button type="button" className="btn btn-outline btn-sm" disabled={sibuk} onClick={onClose}>Batal</button>
          <button type="button" className="btn btn-primary btn-sm" disabled={sibuk || !judul.trim() || !bab.trim() || (!pindah && judul.trim() === materi.judul)} onClick={simpan}>{sibuk ? "Menyimpan…" : "Simpan"}</button>
        </div>
      </div>
    </div>
  );
}
