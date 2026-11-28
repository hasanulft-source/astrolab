// Astrolab — Mission Mode (siswa), redesign Fase 2 (Okt 2026)
// Halaman (rute "mission") dan modal (dari Beranda). Logika kehadiran & isi pesan ke guru SAMA dengan versi lama
// di App.jsx — termasuk perbedaan format pesan antara halaman (teks) dan modal (kartu "mission-attendance").
// Yang berubah: tampilan memakai teal Astrolab, tidak lagi palet khusus Mission.
import { useState } from "react";
import { I } from "../components/icons";
import { withTimeout, getFirstName } from "../utils/helpers";
import { ConfettiRain } from "../components/visual";
import { Page, TopBar, PageHeader, Card, Items, Item, Button, Meter, StatusChip } from "../components/ui";
import { Angkasa } from "./siswa";
import "../styles/siswa.css";

export function labelMisi(misi, store) {
  if (misi.tipe === "tugas") { const t = store.getTugas().find(x => x.id === misi.refId); return t ? t.judul : "(tugas terhapus)"; }
  const m = store.getMateriList().find(x => x.id === misi.refId); return m ? m.judul : "(materi terhapus)";
}

function useMisi(user, store) {
  const mission = store.getMission(user.jenjang);
  const misi = [...(mission?.misi || [])].sort((a, b) => (a.urutan || 0) - (b.urutan || 0));
  const wajib = misi.filter(m => m.wajib);
  const wajibSelesai = wajib.filter(m => store.isMisiSelesai(m, user.id)).length;
  const sessionId = mission?.sessionId;
  const sudahHadir = mission ? store.hasAttended(user.jenjang, sessionId, user.id) : false;
  return { mission, misi, wajib, wajibSelesai, sessionId, sudahHadir };
}

const tglJam = () => {
  const now = new Date();
  return { tgl: now.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }), jam: now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) };
};

// Baris misi (mockup SiswaMisi): kotak ikon (petrol + centang kalau selesai), judul dicoret kalau selesai, tombol Buka
function DaftarMisi({ misi, store, user, onOpen }) {
  return (
    <div className="ms2-list">
      {misi.map(m => {
        const selesai = store.isMisiSelesai(m, user.id);
        return (
          <div key={m.key} className={`ms2-row${selesai ? " done" : ""}`}>
            <span className="ms2-ic"><I n={selesai ? "check" : m.tipe === "tugas" ? "book" : "fileText"} s={18} /></span>
            <span className="ms2-row-t"><b>{labelMisi(m, store)}</b><small>{m.tipe === "tugas" ? "Tugas" : "Materi"} · {m.wajib ? "Wajib" : "Opsional"}</small></span>
            {selesai ? <span className="ms2-chip">selesai</span> : <button type="button" className="ms2-buka" onClick={() => onOpen(m)}>Buka</button>}
          </div>
        );
      })}
    </div>
  );
}

function KartuHadir({ sudahHadir, sending, onHadir }) {
  return (
    <section className={`ms2-hadir${sudahHadir ? " done" : ""}`}>
      <span className="ms2-hadir-ic"><I n={sudahHadir ? "checkCircle" : "rocket"} s={20} /></span>
      <div><strong>{sudahHadir ? "Kehadiran tercatat" : "Konfirmasi kehadiran"}</strong><span>{sudahHadir ? "Sudah dikirim ke guru" : "Tercatat di absensi PJJ guru"}</span></div>
      {!sudahHadir && <button type="button" className="ms2-btn" disabled={sending} onClick={onHadir}>{sending ? "Mengirim…" : "Hadir"}</button>}
    </section>
  );
}

const hariIni = () => new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "short" }).toUpperCase();

// ─── Halaman (rute "mission") ───
export function MisiSiswa({ user, store, navigate }) {
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState("");
  const { mission, misi, wajib, wajibSelesai, sessionId, sudahHadir } = useMisi(user, store);
  if (!mission || !mission.active) {
    return (
      <div className="sw"><Page>
        <Card center><div className="ui-empty"><I n="target" s={28} /><div className="ui-title">Mission Mode tidak aktif</div><p className="ui-text">Belum ada misi untuk kelasmu saat ini.</p><Button onClick={() => navigate("home")}>Kembali ke Beranda</Button></div></Card>
      </Page></div>
    );
  }
  const open = m => (m.tipe === "tugas" ? navigate("tugas-detail", { tugasId: m.refId }) : navigate("latihan-mandiri"));
  async function hadir() {
    if (sending || sudahHadir) return;
    setSending(true); setErr("");
    const lengkap = wajib.length > 0 && wajibSelesai === wajib.length;
    try {
      const res = await store.markAttendance(user.jenjang, sessionId, { nama: user.nama, kelas: user.kelas || `Kelas ${user.jenjang}`, selesaiWajib: wajibSelesai, totalWajib: wajib.length, lengkap });
      if (!res.already) {
        const { tgl, jam } = tglJam();
        const guruId = store.fbGuru?.id || "fata";
        const text = `📍 KONFIRMASI KEHADIRAN — MISSION MODE\n\nNama: ${user.nama}\nKelas: ${user.kelas || `Kelas ${user.jenjang}`}\nTanggal: ${tgl}\nMisi wajib selesai: ${wajibSelesai}/${wajib.length}\nStatus misi: ${lengkap ? "selesai" : "belum selesai"}\nWaktu konfirmasi: ${jam}`;
        try { await withTimeout(store.sendMessage(user.id, guruId, text)); }
        catch { setErr("Kehadiran tercatat, tapi notifikasi chat ke guru gagal terkirim."); }
      }
    } catch (e) { setErr("Gagal mengirim kehadiran: " + (e?.message || "coba lagi")); }
    finally { setSending(false); }
  }

  return (
    <div className="sw">
      <div className="ui-page ms2">
        <header className="ms2-judul"><span className="ms2-ey">MISSION MODE AKTIF · {hariIni()}</span><h1>{mission.judul || "Misi hari ini"}</h1><p>Selesaikan misi wajib untuk memenuhi pembelajaran hari ini.</p></header>
        <KartuHadir sudahHadir={sudahHadir} sending={sending} onHadir={hadir} />
        {err && <p className="ui-text" style={{ color: "var(--bad)" }}>{err}</p>}
        <section className="ms2-kartu">
          <div className="ms2-head"><h2>Misi wajib</h2><span>{wajibSelesai}/{wajib.length}</span></div>
          <div className="ms2-bar"><i style={{ width: `${wajib.length ? wajibSelesai / wajib.length * 100 : 0}%` }} /></div>
          <DaftarMisi misi={misi} store={store} user={user} onOpen={open} />
        </section>
        {mission.instruksi && <section className="ms2-kartu"><div className="ms2-head"><h2>Petunjuk</h2></div><p className="ui-text sw-desc">{mission.instruksi}</p></section>}
        {!sudahHadir && wajib.length > 0 && wajibSelesai < wajib.length && <p className="rk-note">Kamu tetap bisa konfirmasi hadir meski misi wajib belum selesai. Statusnya tercatat.</p>}
      </div>
    </div>
  );
}

// ─── Modal (dibuka dari Beranda) ───
export function MisiModal({ user, store, navigate, onClose }) {
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState("");
  const { mission, misi, wajib, wajibSelesai, sessionId, sudahHadir } = useMisi(user, store);
  if (!mission || !mission.active) return null;
  // Kehadiran = misi wajib pertama
  const total = wajib.length + 1;
  const done = (sudahHadir ? 1 : 0) + wajibSelesai;
  const allDone = sudahHadir && wajibSelesai === wajib.length;
  const open = m => { onClose(); m.tipe === "tugas" ? navigate("tugas-detail", { tugasId: m.refId }) : navigate("latihan-mandiri"); };
  async function hadir() {
    if (sending || sudahHadir) return;
    setSending(true); setErr("");
    try {
      const kelas = user.kelas || `Kelas ${user.jenjang}`;
      const res = await store.markAttendance(user.jenjang, sessionId, { nama: user.nama, kelas });
      if (!res.already) {
        const { tgl, jam } = tglJam();
        const guruId = store.fbGuru?.id || "fata";
        const text = `📍 Konfirmasi kehadiran Mission Mode — ${user.nama} (${kelas}), ${tgl} ${jam}.`;
        try { await withTimeout(store.sendMessage(user.id, guruId, text, { type: "mission-attendance", meta: { nama: user.nama, kelas, tgl, jam } })); }
        catch { setErr("Kehadiran tercatat, tapi notifikasi chat ke guru gagal terkirim."); }
      }
    } catch (e) { setErr("Gagal mengirim kehadiran: " + (e?.message || "coba lagi")); }
    finally { setSending(false); }
  }

  return (
    <div className="modal-overlay ms2-overlay" style={{ zIndex: 9998 }} onClick={onClose}>
      <div className="ms2-sheet" role="dialog" aria-modal="true" aria-labelledby="ms-h" onClick={e => e.stopPropagation()}>
        <header className="ms2-sheet-band">
          <Angkasa />
          <div className="ms2-sheet-band-in">
            <span className="ms2-ey light">MISSION MODE · {hariIni()}</span>
            <h2 id="ms-h">{allDone ? "Semua misi selesai" : mission.judul || "Misi hari ini"}</h2>
            <div className="ms2-sheet-prog"><div className="ms2-bar dark"><i style={{ width: `${done / total * 100}%` }} /></div><span>{done}/{total}</span></div>
          </div>
          <button type="button" className="ms2-x" onClick={onClose} aria-label="Tutup"><I n="x" s={16} /></button>
        </header>
        <div className="ms2-sheet-body">
          {allDone ? (
            <div className="ms2-done">
              <ConfettiRain intensity="high" />
              <div className="ms2-done-ring"><span><I n="check" s={34} /></span></div>
              <b>Keren, {user.namaDisplay || getFirstName(user.nama || "")}!</b>
              <p>Kamu sudah menyelesaikan {total} dari {total} misi hari ini. Terus jaga ritme belajarmu.</p>
              <button type="button" className="ms2-btn wide" onClick={onClose}>Selesai</button>
            </div>
          ) : (
            <>
              <KartuHadir sudahHadir={sudahHadir} sending={sending} onHadir={hadir} />
              {err && <p className="ui-text" style={{ color: "var(--bad)" }}>{err}</p>}
              <section className="ms2-kartu">
                <div className="ms2-head"><h2>Misi wajib</h2><span>{wajibSelesai}/{wajib.length}</span></div>
                <DaftarMisi misi={misi} store={store} user={user} onOpen={open} />
              </section>
              {mission.instruksi && <section className="ms2-kartu"><div className="ms2-head"><h2>Petunjuk</h2></div><p className="ui-text sw-desc">{mission.instruksi}</p></section>}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
