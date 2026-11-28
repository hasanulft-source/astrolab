// Astrolab — Chat & Broadcast
// Extracted from App.jsx (Wave 5)

import { useState, useEffect, useRef } from "react";
import { I } from '../components/icons';
import { fmtLastSeen, withTimeout, getFirstName } from '../utils/helpers';

// Inlined here to avoid changing the module import graph.
// Importing compressImage from helpers.js triggers a Rolldown TDZ bug
// due to module initialization ordering between App.jsx, chat.jsx, and banksoal.jsx.
async function compressImageChat(file, maxWidth = 600, quality = 0.5) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
import { UserAvatar, OnlineDot, Card } from '../components/visual';
import { LevelBadge, xpDari } from '../components/gamification';

// ─── Read receipt: double checkmark (grey = sent, blue = read) ───
function ReadCheck({ read }) {
  const c = read ? "#088395" : "#8EA3AA";
  return (
    <svg width="16" height="11" viewBox="0 0 16 11" style={{ marginLeft: 3, flexShrink: 0, verticalAlign: "text-bottom" }}>
      <path d="M11.07.65a.46.46 0 0 0-.3-.1.49.49 0 0 0-.38.18L4.2 8.36 2.19 6.27a.46.46 0 0 0-.34-.16.46.46 0 0 0-.34.16.43.43 0 0 0-.1.34c0 .12.05.23.15.32l2.34 2.43a.5.5 0 0 0 .35.16.49.49 0 0 0 .36-.16L11.15 1.27a.46.46 0 0 0-.08-.62z" fill={c}/>
      <path d="M15.07.65a.46.46 0 0 0-.3-.1.49.49 0 0 0-.38.18L8.2 8.36l-1.2-1.25-.35.43 1.22 1.28a.5.5 0 0 0 .35.16.49.49 0 0 0 .36-.16l6.55-8.09a.46.46 0 0 0-.08-.62z" fill={c}/>
    </svg>
  );
}

function BroadcastBox({ broadcasts, isGuru, onEdit, onDelete }) {
  if (!broadcasts.length) return null;
  const fmtSisa = (exp) => {
    const diff = exp - Date.now();
    if (diff <= 0) return "Berakhir";
    const h = Math.floor(diff / 3600000);
    const d = Math.floor(diff / 86400000);
    if (d > 0) return `${d} hari lagi`;
    return `${h} jam lagi`;
  };
  const kapan = ts => {
    if (!ts) return "";
    const d = Math.floor((Date.now() - ts) / 86400000);
    return d <= 0 ? "HARI INI" : d === 1 ? "KEMARIN" : new Date(ts).toLocaleDateString("id-ID", { weekday: "long" }).toUpperCase();
  };
  // Redesign (mockup Pesan): kartu pita petrol + ikon pengeras suara amber
  return (
    <div className="bc2-list">
      {broadcasts.map(b => (
        <section key={b.id} className="bc2">
          <span className="bc2-ic" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10v4h3l6 4V6L7 10zM17 9a4 4 0 0 1 0 6" /></svg></span>
          <div className="bc2-isi">
            <span className="bc2-ey">PENGUMUMAN{b.createdAt ? ` · ${kapan(b.createdAt)}` : ""} · {b.target === "semua" ? "SEMUA KELAS" : `KELAS ${b.target}`}</span>
            <p>{b.pesan}</p>
            <span className="bc2-sisa">{fmtSisa(b.expiresAt)}</span>
          </div>
          {isGuru && (
            <div className="bc2-aksi">
              <button type="button" aria-label="Edit pengumuman" onClick={() => onEdit(b)}><I n="edit" s={14} /></button>
              <button type="button" aria-label="Hapus pengumuman" onClick={() => onDelete(b.id)}><I n="trash" s={14} /></button>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

function BroadcastModal({ existing, onSave, onClose }) {
  const [pesan, setPesan] = useState(existing?.pesan || "");
  const [target, setTarget] = useState(existing?.target || "semua");
  const [durasi, setDurasi] = useState(existing?.durasiHari || 3);
  const [err, setErr] = useState("");

  function submit() {
    if (!pesan.trim()) { setErr("Pesan tidak boleh kosong."); return; }
    onSave({ pesan, target, durasi });
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ maxWidth: 440 }} onClick={e => e.stopPropagation()}>
        <h3>{existing ? "Edit Pengumuman" : "Buat Pengumuman"}</h3>
        <p style={{ marginBottom: 16 }}>Broadcast akan otomatis hilang setelah masa waktu habis.</p>
        <div className="fg" style={{ marginBottom: 12 }}>
          <label className="lbl">Pesan</label>
          <textarea className="inp" rows={3} value={pesan} onChange={e => { setPesan(e.target.value); setErr(""); }} placeholder="Tulis pengumuman..." />
        </div>
        <div className="g2" style={{ marginBottom: 12 }}>
          <div className="fg">
            <label className="lbl">Target kelas</label>
            <select className="inp" value={target} onChange={e => setTarget(e.target.value)}>
              <option value="semua">Semua Kelas</option>
              <option value="VII">Kelas VII</option>
              <option value="VIII">Kelas VIII</option>
            </select>
          </div>
          <div className="fg">
            <label className="lbl">Durasi</label>
            <select className="inp" value={durasi} onChange={e => setDurasi(Number(e.target.value))}>
              <option value={1}>1 hari</option>
              <option value={3}>3 hari</option>
              <option value={7}>7 hari</option>
              <option value={14}>14 hari</option>
              <option value={30}>30 hari</option>
            </select>
          </div>
        </div>
        {err && <div style={{ fontSize: 12, color: "var(--bad)", marginBottom: 10 }}>{err}</div>}
        <div className="modal-actions">
          <button className="btn btn-outline btn-sm" onClick={onClose}>Batal</button>
          <button className="btn btn-primary btn-sm" onClick={submit}><I n="send" s={13} /> {existing ? "Simpan" : "Kirim"}</button>
        </div>
      </div>
    </div>
  );
}


function fmtTime(ts) {
  if (!ts) return "";
  const d = new Date(ts);
  const now = new Date();
  const isToday = d.toDateString() === now.toDateString();
  if (isToday) return d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
}

// ─── Mini modal: guru set deadline + nilai maks saat approve akses ───
function ApproveAksesModal({ meta, onApprove, onClose }) {
  // Default deadline = 3 hari dari sekarang
  const defaultDl = new Date(Date.now() + 3 * 86400000);
  const fmtDate = d => d.toISOString().slice(0, 16); // YYYY-MM-DDTHH:MM
  const [deadline, setDeadline] = useState(fmtDate(defaultDl));
  const [nilaiMaks, setNilaiMaks] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit() {
    if (!deadline) return;
    setSaving(true);
    const dlDate = new Date(deadline).toISOString();
    const cap = nilaiMaks.trim() ? Number(nilaiMaks) : null;
    await onApprove(meta.tugasId, meta.siswaId, dlDate, cap);
    setSaving(false);
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 350 }}>
      <div className="modal" style={{ maxWidth: 380 }} onClick={e => e.stopPropagation()}>
        <h3 style={{ fontSize: 16, marginBottom: 4 }}>Izinkan Akses Susulan</h3>
        <p style={{ fontSize: 13, color: "var(--ink-3)", marginBottom: 16 }}>
          <b>{meta.siswaName}</b> meminta akses untuk mengerjakan <b>"{meta.tugasJudul}"</b>
        </p>
        <div className="fg" style={{ marginBottom: 12 }}>
          <label className="lbl">Deadline Baru *</label>
          <input className="inp" type="datetime-local" value={deadline} onChange={e => setDeadline(e.target.value)} />
        </div>
        <div className="fg" style={{ marginBottom: 16 }}>
          <label className="lbl">Nilai Maksimal (opsional)</label>
          <input className="inp" type="number" min={0} max={100} placeholder="Contoh: 80 (kosongkan = tanpa batas)"
            value={nilaiMaks} onChange={e => setNilaiMaks(e.target.value)} />
          <div style={{ fontSize: 11, color: "var(--ink-4)", marginTop: 4 }}>Kosongkan jika tidak ingin membatasi nilai</div>
        </div>
        <div className="modal-actions">
          <button className="btn btn-outline btn-sm" onClick={onClose}>Batal</button>
          <button className="btn btn-primary btn-sm" onClick={submit} disabled={saving || !deadline}>
            {saving ? "Menyimpan..." : "Izinkan Akses"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Completion badge for akses cards ───
function AksesDoneBadge({ sub }) {
  if (!sub) return null;
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 5, marginTop: 8,
      padding: "7px 10px", borderRadius: 10,
      background: "var(--accent-tint)"
    }}>
      <I n="check" s={13} style={{ color: "var(--good)" }} />
      <span style={{ fontSize: 12, fontWeight: 700, color: "var(--good)" }}>Sudah Dikerjakan</span>
      {typeof sub.nilai === "number" && (
        <span style={{ fontSize: 12, fontWeight: 600, color: "var(--ink-2)", marginLeft: "auto" }}>Nilai: {sub.nilai}</span>
      )}
    </div>
  );
}

// ─── System message card for akses-request / akses-response ───
function AksesMessageCard({ m, user, store, navigate }) {
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [rejecting, setRejecting] = useState(false);
  const isGuru = user.role === "guru";
  const meta = m.meta || {};

  // Check current status from aksesRequests (live state, not message snapshot)
  const aksReq = store.getAksesRequest?.(meta.tugasId, meta.siswaId || m.fromId);
  const liveStatus = aksReq?.status;

  // Check if student already completed this tugas (for completion indicator)
  const siswaId = meta.siswaId || (m.type === "akses-request" ? m.fromId : (isGuru ? m.toId : user.id));
  const sub = meta.tugasId ? store.getSubBy?.(siswaId, meta.tugasId) : null;

  if (m.type === "akses-request") {
    const isPending = liveStatus === "pending";
    const isApproved = liveStatus === "approved";
    const isRejected = liveStatus === "rejected";

    return (
      <div style={{
        background: "var(--surface)", border: "1.5px solid var(--line)",
        borderRadius: 14, padding: "12px 14px", maxWidth: 300, width: "100%"
      }}>
        {showApproveModal && (
          <ApproveAksesModal
            meta={meta}
            onApprove={store.approveAkses}
            onClose={() => setShowApproveModal(false)}
          />
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8, display: "grid", placeItems: "center",
            background: isApproved ? "var(--accent-tint)" : isRejected ? "var(--line-soft)" : "var(--warn-bg)"
          }}>
            <I n={isApproved ? "check" : isRejected ? "x" : "clock"} s={14}
              style={{ color: isApproved ? "var(--accent)" : isRejected ? "var(--ink-3)" : "var(--warn)" }} />
          </div>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".04em",
            color: isApproved ? "var(--accent)" : isRejected ? "var(--ink-3)" : "var(--warn)"
          }}>
            {isApproved ? "Diizinkan" : isRejected ? "Ditolak" : "Permintaan Akses"}
          </div>
        </div>
        <div style={{ fontSize: 13, color: "var(--ink)", lineHeight: 1.5, marginBottom: 8 }}>{m.text}</div>
        <div className="msg-time">{fmtTime(m.ts)}</div>

        {/* Guru action buttons — only show if still pending */}
        {isGuru && isPending && (
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <button onClick={() => setShowApproveModal(true)} style={{
              flex: 1, padding: "8px 0", borderRadius: 9, border: "none",
              background: "var(--accent)",
              color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 4
            }}><I n="check" s={14} /> Izinkan</button>
            <button onClick={async () => {
              setRejecting(true);
              await store.rejectAkses(meta.tugasId, meta.siswaId);
              setRejecting(false);
            }} disabled={rejecting} style={{
              flex: 1, padding: "8px 0", borderRadius: 9, border: "1px solid var(--line)",
              background: "var(--surface)",
              color: "var(--ink-2)", fontWeight: 700, fontSize: 13,
              cursor: rejecting ? "not-allowed" : "pointer", opacity: rejecting ? .6 : 1,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 4
            }}>{rejecting ? "..." : <><I n="x" s={14} /> Tolak</>}</button>
          </div>
        )}

        {/* Completion indicator — shown when approved and student has submitted */}
        {isApproved && <AksesDoneBadge sub={sub} />}
      </div>
    );
  }

  if (m.type === "akses-response") {
    const isApproved = meta.status === "approved";
    const sudahDikerjakan = isApproved && !!sub;
    const showKerjakan = isApproved && !isGuru && navigate && meta.tugasId && !sudahDikerjakan;
    return (
      <div style={{
        background: isApproved ? "var(--accent-tint)" : "var(--surface)",
        border: `1.5px solid ${isApproved ? "var(--accent-light)" : "var(--line)"}`,
        borderRadius: 14, padding: "12px 14px", maxWidth: 300, width: "100%"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
          <I n={isApproved ? "check" : "x"} s={14}
            style={{ color: isApproved ? "var(--accent)" : "var(--ink-3)" }} />
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".04em",
            color: isApproved ? "var(--accent)" : "var(--ink-3)"
          }}>
            {isApproved ? "Akses Diizinkan" : "Akses Ditolak"}
          </div>
        </div>
        <div style={{ fontSize: 13, color: "var(--ink)", lineHeight: 1.5, marginBottom: 4 }}>{m.text}</div>
        <div className="msg-time">{fmtTime(m.ts)}</div>
        {showKerjakan && (
          <button onClick={() => navigate("tugas-detail", { tugasId: meta.tugasId })} style={{
            width: "100%", padding: "8px 0", borderRadius: 9, border: "none", marginTop: 8,
            background: "var(--accent)",
            color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 5
          }}><I n="book" s={14} /> Kerjakan</button>
        )}

        {/* Completion indicator — shown when approved and student has submitted */}
        {sudahDikerjakan && <AksesDoneBadge sub={sub} />}
      </div>
    );
  }

  return null;
}

// ─── Kartu kehadiran Mission Mode (gaya mirip kartu akses, tanpa tombol & tanpa jumlah misi) ───
function MissionAttendanceCard({ m }) {
  const meta = m.meta || {};
  return (
    <div style={{
      background: "var(--surface)", border: "1.5px solid var(--accent-light)",
      borderRadius: 14, padding: "12px 14px", maxWidth: 300, width: "100%"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 9 }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, display: "grid", placeItems: "center", background: "var(--accent-tint)" }}>
          <I n="mapPin" s={15} style={{ color: "var(--accent)" }} />
        </div>
        <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".04em", color: "var(--accent)" }}>
          Konfirmasi Kehadiran
        </div>
      </div>
      {(meta.nama || meta.kelas || meta.tgl || meta.jam) ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 6 }}>
          {meta.nama && <Row label="Nama" val={meta.nama} />}
          {meta.kelas && <Row label="Kelas" val={meta.kelas} />}
          {meta.tgl && <Row label="Tanggal" val={meta.tgl} />}
          {meta.jam && <Row label="Waktu" val={meta.jam} />}
        </div>
      ) : (
        <div style={{ fontSize: 13, color: "var(--ink)", lineHeight: 1.5, marginBottom: 6 }}>{m.text}</div>
      )}
      <div className="msg-time">{fmtTime(m.ts)}</div>
    </div>
  );
}
function Row({ label, val }) {
  return <div style={{ display: "flex", gap: 8, fontSize: 12.5, lineHeight: 1.45 }}>
    <span style={{ color: "var(--ink-3)", minWidth: 58, flexShrink: 0 }}>{label}</span>
    <span style={{ color: "var(--ink)", fontWeight: 600 }}>{val}</span>
  </div>;
}

function ChatThread({ user, contact, store, onBack, navigate }) {
  const [text, setText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [imgPreview, setImgPreview] = useState(null);
  const [imgData, setImgData] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const [imgError, setImgError] = useState(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const fileRef = useRef(null);
  const msgs = store.getThread(user.id, contact.id);

  // Image sending only allowed between siswa↔guru
  const isGuruThread = contact.role === "guru" || user.role === "guru";

  useEffect(() => {
    store.markRead(user.id, contact.id);
  }, [msgs.length]);

  useEffect(() => {
    const el = document.getElementById("chat-msgs-end");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, [msgs.length]);

  async function handleImagePick(e) {
    const file = e.target.files[0];
    if (!file) return;
    setImgError(null);
    setIsCompressing(true);
    try {
      const compressed = await compressImageChat(file);
      setImgData(compressed);
      setImgPreview(compressed);
    } catch {
      setImgError("Gagal memproses gambar. Coba foto lain.");
    } finally {
      setIsCompressing(false);
    }
    e.target.value = "";
  }

  function clearImage() { setImgPreview(null); setImgData(null); setImgError(null); }

  async function send() {
    // Image send
    if (imgData) {
      setIsSending(true);
      setImgError(null);
      try {
        await withTimeout(store.sendMessage(user.id, contact.id, text.trim(), { type: "image", imageData: imgData }), 20000);
        clearImage();
        setText("");
      } catch (e) {
        setImgError("Gagal mengirim foto. " + (e?.message || "Coba lagi."));
      } finally {
        setIsSending(false);
      }
      return;
    }
    // Text send
    if (!text.trim() || isSending) return;
    const t = text;
    setText("");
    setIsSending(true);
    try {
      await withTimeout(store.sendMessage(user.id, contact.id, t));
    } catch (e) {
      setText(t);
      alert("Pesan gagal terkirim.\n\n" + (e?.message || "Coba lagi."));
    } finally {
      setIsSending(false);
    }
  }

  const canSend = imgData || text.trim();

  return (
    <div className="chat-thread">
      {/* Lightbox — full screen image viewer */}
      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,.88)", zIndex: 999,
          display: "grid", placeItems: "center", cursor: "zoom-out", padding: 16
        }}>
          <img src={lightbox} alt="" style={{ maxWidth: "92vw", maxHeight: "85vh", borderRadius: 8, objectFit: "contain" }} />
          <button onClick={() => setLightbox(null)} style={{
            position: "absolute", top: 16, right: 16, width: 36, height: 36, borderRadius: "50%",
            background: "rgba(255,255,255,.15)", color: "#fff", border: "none", fontSize: 20,
            cursor: "pointer", display: "grid", placeItems: "center"
          }}>&times;</button>
        </div>
      )}

      {/* Header */}
      <div className="chat-thread-hdr">
        <button className="topbar-back" onClick={onBack}><I n="chevL" s={18} /></button>
        <UserAvatar userId={contact.id} name={contact.nama} size="md" store={store} showOnline />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{contact.nama}</span>
            {contact.role !== "guru" && <LevelBadge poin={xpDari(store.getStats(contact.id))} size="xs" />}
          </div>
          {(() => {
            const online = store.isOnline(contact.id);
            if (online) return <div style={{ fontSize: 11, color: "var(--good)", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}><OnlineDot size={7} /> Online</div>;
            const ls = fmtLastSeen(store.getLastSeen(contact.id));
            return <div style={{ fontSize: 11, color: "var(--ink-3)" }}>{ls ? `Terakhir online ${ls}` : (contact.role === "guru" ? "Guru · IPA & Informatika" : `Kelas ${contact.jenjang}`)}</div>;
          })()}
        </div>
      </div>

      {/* Messages */}
      <div className="chat-msgs" style={{ background: "var(--bg)" }}>
        {msgs.length === 0 && (
          <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--ink-3)", fontSize: 13 }}>
            <div style={{ marginBottom: 8, opacity: .3 }}><I n="chat" s={32} /></div>
            Belum ada pesan. Mulai percakapan!
          </div>
        )}
        {msgs.map((m, i) => {
          const isMe = m.fromId === user.id;
          const allAcc = store.getAllSiswa ? [...store.getAllSiswa(), store.fbGuru].filter(Boolean) : [];
          const sender = allAcc.find(a => a.id === m.fromId) || { namaDisplay: m.fromId };
          const prevMsg = msgs[i - 1];
          const showName = !isMe && (!prevMsg || prevMsg.fromId !== m.fromId);

          // System messages — akses-request & akses-response
          if (m.type === "akses-request" || m.type === "akses-response") {
            return (
              <div key={m.key || i} style={{ display: "flex", flexDirection: "column", alignItems: isMe ? "flex-end" : "flex-start", width: "100%" }}>
                {showName && <div className="msg-name" style={{ marginLeft: 4 }}>{sender?.namaDisplay || getFirstName(sender?.nama || "")}</div>}
                <AksesMessageCard m={m} user={user} store={store} navigate={navigate} />
              </div>
            );
          }

          // Kartu kehadiran Mission Mode
          if (m.type === "mission-attendance") {
            return (
              <div key={m.key || i} style={{ display: "flex", flexDirection: "column", alignItems: isMe ? "flex-end" : "flex-start", width: "100%" }}>
                {showName && <div className="msg-name" style={{ marginLeft: 4 }}>{sender?.namaDisplay || getFirstName(sender?.nama || "")}</div>}
                <MissionAttendanceCard m={m} />
              </div>
            );
          }

          // Image messages
          if (m.type === "image" && m.imageData) {
            return (
              <div key={m.key || i} style={{ display: "flex", flexDirection: "column", alignItems: isMe ? "flex-end" : "flex-start" }}>
                {showName && <div className="msg-name" style={{ marginLeft: 4 }}>{sender?.namaDisplay || getFirstName(sender?.nama || "")}</div>}
                <div className={`msg ${isMe ? "msg-me" : "msg-them"}`} style={{ padding: 4, maxWidth: 260 }}>
                  <img
                    src={m.imageData} alt="Foto"
                    onClick={() => setLightbox(m.imageData)}
                    style={{ borderRadius: 8, width: "100%", maxWidth: 252, cursor: "pointer", display: "block" }}
                  />
                  {m.text && <div style={{ padding: "5px 8px 2px", fontSize: 13, lineHeight: 1.4 }}>{m.text}</div>}
                  <div style={{ padding: "2px 8px 4px", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 2 }}>
                    <span className="msg-time" style={{ marginTop: 0 }}>
                      {fmtTime(m.ts)}
                      {isMe && <ReadCheck read={!!m.read} />}
                    </span>
                  </div>
                </div>
              </div>
            );
          }

          return (
            <div key={m.key || i} style={{ display: "flex", flexDirection: "column", alignItems: isMe ? "flex-end" : "flex-start" }}>
              {showName && <div className="msg-name" style={{ marginLeft: 4 }}>{sender?.namaDisplay || getFirstName(sender?.nama || "")}</div>}
              <div className={`msg ${isMe ? "msg-me" : "msg-them"}`}>
                {m.text}
                <span className="msg-time" style={{ display: "inline-flex", alignItems: "center", gap: 2, marginLeft: 8, marginTop: 0, position: "relative", top: 3 }}>
                  {fmtTime(m.ts)}
                  {isMe && <ReadCheck read={!!m.read} />}
                </span>
              </div>
            </div>
          );
        })}
        <div id="chat-msgs-end" />
      </div>

      {/* Error banner — visible inline, no alert() dependency */}
      {imgError && (
        <div style={{
          padding: "8px 16px", background: "var(--bad-bg)", borderTop: "1px solid var(--line)",
          display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--bad)"
        }}>
          <I n="alert" s={16} />
          <span style={{ flex: 1 }}>{imgError}</span>
          <button onClick={() => setImgError(null)} style={{ background: "none", border: "none", color: "var(--bad)", cursor: "pointer", fontWeight: 700, fontSize: 16, padding: "0 4px" }}>&times;</button>
        </div>
      )}

      {/* Compressing indicator */}
      {isCompressing && (
        <div style={{
          padding: "10px 16px", background: "var(--surface-alt)", borderTop: "1px solid var(--line)",
          display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--ink-3)"
        }}>
          <span className="dot-pulse" style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: "var(--accent)", animation: "pulse .8s ease infinite alternate" }} />
          Memproses foto...
        </div>
      )}

      {/* Image preview strip — shown when image selected, before sending */}
      {imgPreview && (
        <div style={{
          padding: "8px 16px", background: "var(--surface-alt)", borderTop: "1px solid var(--line)",
          display: "flex", alignItems: "flex-end", gap: 10
        }}>
          <div style={{ position: "relative", flexShrink: 0 }}>
            <img src={imgPreview} alt="Preview" style={{ width: 72, height: 72, objectFit: "cover", borderRadius: 10, border: "1.5px solid var(--line)" }} />
            <button onClick={clearImage} style={{
              position: "absolute", top: -6, right: -6, width: 22, height: 22, borderRadius: "50%",
              background: "var(--ink)", color: "#fff", border: "2px solid var(--surface-alt)",
              fontSize: 13, lineHeight: 1, cursor: "pointer", display: "grid", placeItems: "center", padding: 0
            }}>&times;</button>
          </div>
          <div style={{ fontSize: 12, color: "var(--ink-3)", flex: 1, lineHeight: 1.4 }}>
            Foto siap dikirim. Tambahkan keterangan di bawah (opsional).
          </div>
        </div>
      )}

      {/* Input */}
      <div className="chat-input-wrap">
        {isGuruThread && (
          <>
            <button onClick={() => fileRef.current?.click()} disabled={isSending} style={{
              width: 40, height: 40, borderRadius: "50%", background: "transparent",
              color: "var(--ink-3)", border: "none", cursor: isSending ? "default" : "pointer",
              display: "grid", placeItems: "center", flexShrink: 0, opacity: isSending ? .4 : 1
            }}>
              <I n="camera" s={20} />
            </button>
            <input ref={fileRef} type="file" accept="image/*" capture="environment" style={{ display: "none" }} onChange={handleImagePick} />
          </>
        )}
        <textarea className="chat-input" rows={1} placeholder={imgPreview ? "Tambah keterangan..." : "Tulis pesan..."} value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
          style={{ boxShadow: "var(--shadow-sm)" }}
        />
        <button onClick={send} disabled={!canSend || isSending} style={{ width: 40, height: 40, borderRadius: "50%", background: (canSend && !isSending) ? "var(--accent)" : "var(--surface-alt)", color: (canSend && !isSending) ? "#fff" : "var(--ink-4)", border: "none", cursor: (canSend && !isSending) ? "pointer" : "default", display: "grid", placeItems: "center", flexShrink: 0, transition: "all .15s" }}>
          <I n="send" s={16} />
        </button>
      </div>
    </div>
  );
}

export function ChatScreen({ user, store, params = {}, navigate }) {
  const [activeContact, setActiveContact] = useState(null);
  const [tab, setTab] = useState("VII");
  const [showBcModal, setShowBcModal] = useState(false);
  const [editBc, setEditBc] = useState(null);
  const isGuru = user.role === "guru";
  const contacts = store.getContacts(user.id, user.jenjang, user.role);

  // Auto-open chat dari Follow Up button
  useEffect(() => {
    if (params.openChat && contacts.length > 0) {
      const target = contacts.find(c => c.id === params.openChat);
      if (target) setActiveContact(target);
    }
  }, [params.openChat, contacts.length]);
  const broadcasts = isGuru
    ? store.getAllBroadcasts() // guru lihat semua broadcast (semua target)
    : store.getBroadcasts(user.jenjang);

  async function handleSaveBc({ pesan, target, durasi }) {
    if (editBc) {
      await store.editBroadcast(editBc.id, pesan, target, durasi);
      setEditBc(null);
    } else {
      await store.addBroadcast(pesan, target, durasi);
    }
    setShowBcModal(false);
  }

  // Sort contacts — guru selalu paling atas untuk siswa, lainnya by last message
  const sortContacts = (list) => {
    return [...list].sort((a, b) => {
      // Guru selalu paling atas (untuk siswa)
      if (!isGuru) {
        if (a.role === "guru") return -1;
        if (b.role === "guru") return 1;
      }
      const la = store.getLastMsg(user.id, a.id);
      const lb = store.getLastMsg(user.id, b.id);
      if (la && lb) return lb.ts - la.ts;
      if (la) return -1;
      if (lb) return 1;
      return a.nama.localeCompare(b.nama);
    });
  };

  if (activeContact) {
    return <ChatThread user={user} contact={activeContact} store={store} onBack={() => setActiveContact(null)} navigate={navigate} />;
  }

  const ContactItem = ({ c }) => {
    const last = store.getLastMsg(user.id, c.id);
    const thread = store.getThread(user.id, c.id);
    const unread = thread.filter(m => m.toId === user.id && !m.read).length;
    const online = store.isOnline(c.id);
    const ls = fmtLastSeen(store.getLastSeen(c.id));

    // Shorter preview for system/image messages
    const previewText = last
      ? (last.type === "akses-request" ? "Permintaan akses tugas"
        : last.type === "akses-response" ? (last.meta?.status === "approved" ? "Akses diizinkan" : "Akses ditolak")
        : last.type === "mission-attendance" ? "Konfirmasi kehadiran"
        : last.type === "image" ? "Foto"
        : last.text)
      : null;

    return (
      <div className={`chat-item ${unread > 0 ? "unread" : ""}`} onClick={() => setActiveContact(c)}>
        <div style={{ position: "relative", flexShrink: 0 }}>
          <UserAvatar userId={c.id} name={c.nama} size="lg" store={store} showOnline={true} />
          {unread > 0 && <div style={{ position: "absolute", top: -2, right: -2, width: 18, height: 18, borderRadius: "50%", background: "var(--accent)", color: "#fff", fontSize: 10, fontWeight: 700, display: "grid", placeItems: "center", fontFamily: "var(--mono)", border: "2px solid var(--surface)" }}>{unread > 9 ? "9+" : unread}</div>}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Line 1: name + badge | timestamp */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <div style={{ fontSize: 14, fontWeight: unread > 0 ? 700 : 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.nama}</span>
              {c.role === "guru" && <span style={{ fontSize: 10, background: "var(--accent-soft)", color: "var(--accent-2)", borderRadius: 99, padding: "1px 6px", fontWeight: 600, flexShrink: 0 }}>Guru</span>}
              {c.role !== "guru" && <span style={{ flexShrink: 0 }}><LevelBadge poin={xpDari(store.getStats(c.id))} size="xs" showName={false} /></span>}
            </div>
            {last && <div style={{ fontSize: 11, color: "var(--ink-4)", flexShrink: 0 }}>{fmtTime(last.ts)}</div>}
          </div>
          {/* Line 2: message preview | online/last-seen */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6, marginTop: 2 }}>
            <div style={{ fontSize: 12, color: unread > 0 ? "var(--ink-2)" : "var(--ink-3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontWeight: unread > 0 ? 600 : 400, flex: 1, minWidth: 0 }}>
              {previewText
                ? (last.fromId === user.id
                    ? <span style={{ display: "inline-flex", alignItems: "center", gap: 2 }}><ReadCheck read={!!last.read} /> Kamu: {previewText}</span>
                    : previewText)
                : (c.role === "guru" ? "IPA & Informatika" : `Kelas ${c.jenjang}`)
              }
            </div>
            <div style={{ flexShrink: 0, fontSize: 10, lineHeight: 1 }}>
              {online
                ? <span style={{ color: "var(--good)", fontWeight: 600 }}>Online</span>
                : ls ? <span style={{ color: "var(--ink-4)" }}>{ls}</span> : null
              }
            </div>
          </div>
        </div>
        {unread === 0 && <I n="chevR" s={14} style={{ color: "var(--ink-4)", flexShrink: 0 }} />}
      </div>
    );
  };

  // Guru: filter by tab kelas
  const filtered = isGuru
    ? sortContacts(contacts.filter(c => c.jenjang === tab))
    : sortContacts(contacts);

  return (
    <div className="chat-wrap">
      {(showBcModal || editBc) && (
        <BroadcastModal
          existing={editBc}
          onSave={handleSaveBc}
          onClose={() => { setShowBcModal(false); setEditBc(null); }}
        />
      )}
      {isGuru && (
        <div className="topbar">
          <div style={{ width: 36 }} />
          <div className="topbar-title">Pesan</div>
          <button className="btn btn-primary btn-sm" onClick={() => setShowBcModal(true)} style={{ fontSize: 11, padding: "5px 10px" }}><I n="send" s={12} /> Broadcast</button>
        </div>
      )}
      <div className="page" style={{ paddingBottom: 0 }}>
        <header className="ui-head" style={{ marginBottom: 12 }}>
          <span className="ui-head-ey">{isGuru ? "Guru" : `Kelas ${user.jenjang}`}</span>
          <h1>Pesan</h1>
          <span className="ui-head-sub">{isGuru ? "Chat dengan semua siswa" : "Chat dengan guru dan teman sekelas"}</span>
        </header>
        {isGuru && <div className="dt" style={{ justifyContent: "flex-end", marginBottom: 12 }}><button className="btn btn-primary btn-sm" onClick={() => setShowBcModal(true)}><I n="send" s={13} /> Broadcast</button></div>}

        {/* Broadcast box */}
        {broadcasts.length > 0 && (
          <BroadcastBox
            broadcasts={broadcasts}
            isGuru={isGuru}
            onEdit={b => { setEditBc(b); }}
            onDelete={id => store.deleteBroadcast(id)}
          />
        )}

        {isGuru && (
          <div className="tabs" style={{ marginBottom: 0 }}>
            <button className={`tab ${tab === "VII" ? "active" : ""}`} onClick={() => setTab("VII")}>Kelas VII</button>
            <button className={`tab ${tab === "VIII" ? "active" : ""}`} onClick={() => setTab("VIII")}>Kelas VIII</button>
          </div>
        )}
      </div>
      <div className="chat-list" style={{ marginTop: 8 }}>
        <Card pad="none" style={{ overflow: "hidden", margin: "0 16px", borderRadius: 16, border: "1px solid var(--line)", boxShadow: "none" }}>
          {filtered.length === 0
            ? <div className="empty" style={{ padding: 32 }}>Belum ada siswa di kelas ini.</div>
            : filtered.map(c => <ContactItem key={c.id} c={c} />)
          }
        </Card>
      </div>
    </div>
  );
}
