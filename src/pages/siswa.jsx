// Astrolab — layar harian siswa, redesign Fase 1 (Okt 2026)
// Beranda, Daftar Tugas, Detail Tugas, Review Jawaban, dan layar hasil setelah mengumpulkan.
// Semua aturan data SAMA dengan versi lama di App.jsx (filter tugas, susulan, reset streak, popup sekali per sesi);
// yang berubah hanya tampilan. Data dibaca lewat `store` yang sama, tidak ada perubahan Firebase atau Rules.
// Komponen App.jsx yang belum dipindah (MissionSiswaModal, LeaderboardScreen) dikirim lewat props.
import { useEffect, useRef, useState } from "react";
import { fmtDl, getFirstName } from "../utils/helpers";
import { I } from "../components/icons";
import { MapelIcon, UserAvatar, ConfettiRain } from "../components/visual";
import { LevelBadge, LevelCard, BadgeChip, BadgeIcon, TierIcon, getLevel, getLevelProgress, LEVELS, ALL_BADGES } from "../components/gamification";
import { KKTP, Page, Layar, TopBar, PageHeader, Card, Tabs, StatusChip, ActionCallout, ScoreBar, Button, Items, Item, Facts, Meter, TabelSoal } from "../components/ui";
import { Medal, LevelStrip, StreakValue, Orbit } from "../components/seru";
import { SandboxReview } from "../components/sandbox";
import { KartuPasang } from "../components/pasang";
import "../styles/siswa.css";

// ─── Aturan bersama (murni) ───
export const poinTugas = t => (t.graded === false ? Math.round((t.poinMax || 0) * 0.2) : (t.poinMax || 0));
const ts = v => (v ? new Date(v).getTime() : 0);
const byNewest = (a, b) => ts(b.createdAt) - ts(a.createdAt);
const isLewat = t => fmtDl(t.deadline).tone === "bad"; // aturan lama: lewat = sudah lewat hari tenggat
const untukSaya = (t, uid) => !Array.isArray(t.assignedTo) || t.assignedTo.includes(uid);
const nSoal = t => t.soal?.length || 0;
const tglPendek = v => new Date(v).toLocaleDateString("id-ID", { day: "numeric", month: "short" });
const fmtTgl = (v, jam = false) => new Date(v).toLocaleDateString("id-ID", { day: "numeric", month: "short", ...(jam ? { hour: "2-digit", minute: "2-digit" } : { year: "numeric" }) });

// Tenggat tanpa jam = akhir hari itu (23.59 lokal), sama seperti deadlineEnd di App.jsx
export function deadlineEnd(dl) {
  if (!dl) return 0;
  if (typeof dl === "string" && !dl.includes("T")) {
    const [y, m, d] = dl.split("-").map(Number);
    return new Date(y, m - 1, d, 23, 59, 59, 999).getTime();
  }
  return new Date(dl).getTime();
}

const durasi = ms => {
  const hari = Math.floor(ms / 86400000), jam = Math.floor((ms % 86400000) / 3600000), mnt = Math.floor((ms % 3600000) / 60000);
  if (hari >= 1) return `${hari} hari`;
  if (jam >= 1) return `${jam} jam`; // label singkat supaya muat di samping judul; jam pasti ada di detail
  return mnt >= 1 ? `${mnt} mnt` : "kurang dari 1 mnt";
};

// Status tenggat dalam kata. Amber = perlu perhatian (≤ 3 hari atau sudah lewat).
export function tenggat(deadline, now) {
  if (!deadline) return { label: "Tanpa tenggat", tone: "muted" };
  const sisa = deadlineEnd(deadline) - now;
  if (sisa <= 0) return { label: "Lewat tenggat", tone: "amber" };
  const hari = Math.floor(sisa / 86400000);
  if (hari >= 1) return { label: `${hari} hari lagi`, tone: hari <= 3 ? "amber" : "muted" };
  return { label: `${durasi(sisa)} lagi`, tone: "amber" };
}

function useNow(ms) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const iv = setInterval(() => setNow(Date.now()), ms); return () => clearInterval(iv); }, [ms]);
  return now;
}

const Num = ({ v }) => <span className={`ui-num${typeof v === "number" && v < KKTP ? " below" : ""}`}>{typeof v === "number" ? v : "–"}</span>;

// Satu baris tugas — dipakai Beranda, Daftar Tugas, popup, dan layar hasil
// action=true → tombol "Kerjakan" di kanan (langsung ke soal kalau bisa; susulan/khusus lewat detail dulu).
// direct=false dipakai di layar hasil: rute "kerjakan" → "kerjakan" tidak me-mount ulang KerjakanTugas, jadi lewat detail.
function TugasItem({ t, user, store, now, navigate, showMapel = false, action = true, direct = true }) {
  const done = store.hasSub(user.id, t.id);
  const sub = done ? store.getSubBy(user.id, t.id) : null;
  const lewat = isLewat(t);
  const susulan = !done && lewat && store.isSusulanAktif(t.id, user.id);
  const meta = [showMapel && t.mapel, `${nSoal(t)} soal`, done ? `+${sub?.poinDapat || 0} poin` : `+${poinTugas(t)} poin`].filter(Boolean).join(" · ");
  const detail = () => navigate("tugas-detail", { tugasId: t.id });
  let badge = null;
  if (susulan) badge = <StatusChip>Susulan</StatusChip>;
  else if (!done) { const tg = tenggat(t.deadline, now); badge = <StatusChip tone={tg.tone}>{tg.label}</StatusChip>; }
  const periodeTutup = t.periode && store.isSemesterClosed?.(t.periode);
  const bisa = !done && t.status === "aktif" && nSoal(t) > 0 && (!lewat || susulan) && !periodeTutup;
  // Susulan (bisa ada batas nilai) dan latihan khusus perlu dibaca dulu di detail
  const langsung = direct && bisa && !susulan && !Array.isArray(t.assignedTo);
  return (
    <Item icon={done ? <I n="check" s={18} /> : Array.isArray(t.assignedTo) ? <I n="star" s={18} /> : <MapelIcon mapel={t.mapel} size={18} />}
      tone={done ? "muted" : susulan ? "amber" : "teal"} dim={done}
      title={t.judul} badge={badge} meta={meta} onClick={detail}
      end={done ? <Num v={sub?.nilai} /> : null}
      action={action && bisa ? <Button size="sm" onClick={langsung ? () => navigate("kerjakan", { tugasId: t.id }) : detail}>Kerjakan</Button> : null} />
  );
}

function JadwalItem({ t, now }) {
  const sisa = new Date(t.scheduledAt).getTime() - now;
  return (
    <Item icon={<I n="clock" s={18} />} tone="muted" title={t.judul}
      meta={`${t.mapel} · ${nSoal(t)} soal · dibuka ${fmtTgl(t.scheduledAt, true)}`}
      badge={<StatusChip tone="muted">{sisa > 0 ? `${durasi(sisa)} lagi` : "Segera dibuka"}</StatusChip>} />
  );
}

// Status permintaan akses susulan untuk tugas yang lewat tenggat:
// "minta" (belum pernah / ditolak / susulan lama sudah habis) | "menunggu"
export function statusAkses(store, t, uid) {
  const req = store.getAksesRequest(t.id, uid);
  if (req?.status === "pending") return { kode: "menunggu", req };
  return { kode: "minta", req, catatan: req?.status === "rejected" ? "Permintaan sebelumnya ditolak." : req?.status === "approved" ? "Kesempatan susulan sebelumnya sudah lewat." : null };
}

function useMintaAkses(store, user) {
  const [loading, setLoading] = useState({});
  const [error, setError] = useState({});
  const kirim = async t => {
    setLoading(p => ({ ...p, [t.id]: true }));
    setError(p => ({ ...p, [t.id]: null }));
    try { await store.requestAkses(t.id, user.id, user.namaDisplay || user.nama, t.judul); }
    catch (e) { console.error("[MintaAkses] error:", e); setError(p => ({ ...p, [t.id]: "Gagal mengirim. Coba lagi." })); }
    finally { setLoading(p => ({ ...p, [t.id]: false })); }
  };
  return { loading, error, kirim };
}

function LewatItem({ t, user, store, navigate, akses }) {
  const st = statusAkses(store, t, user.id);
  const meta = akses.error[t.id] || `${nSoal(t)} soal · ${t.graded === false ? "tidak dinilai" : "dihitung 0"}`;
  return (
    <Item icon={<MapelIcon mapel={t.mapel} size={18} />} tone="amber" title={t.judul} meta={meta}
      onClick={() => navigate("tugas-detail", { tugasId: t.id })}
      action={st.kode === "menunggu"
        ? <StatusChip tone="muted">Menunggu</StatusChip>
        : <Button variant="amber" size="sm" disabled={akses.loading[t.id]} onClick={() => akses.kirim(t)}>{akses.loading[t.id] ? "Mengirim..." : "Minta akses"}</Button>} />
  );
}

// ═══════════════════════════ BERANDA ═══════════════════════════
let _bukaArsip = null; // Beranda → Daftar Tugas: mapel yang dibuka + bagian "Lewat tenggat" langsung terbuka

export function BerandaSiswa({ user, store, navigate, MissionModal }) {
  const now = useNow(30000);
  const [showMission, setShowMission] = useState(false);
  const stats = store.getStats(user.id);
  const allTugas = store.getTugas().filter(t => t.jenjang === user.jenjang && t.status === "aktif" && untukSaya(t, user.id));
  const akanDatang = store.getTugas()
    .filter(t => t.jenjang === user.jenjang && t.status === "scheduled" && t.scheduledAt && untukSaya(t, user.id))
    .sort((a, b) => ts(a.scheduledAt) - ts(b.scheduledAt));
  // "Hangus": lewat tenggat, belum dikerjakan, tanpa susulan aktif
  const tugasLewat = allTugas.filter(t => isLewat(t) && !store.hasSub(user.id, t.id) && !store.isSusulanAktif(t.id, user.id));
  const lb = store.getLeaderboard(user.jenjang);
  const myRank = lb.find(s => s.id === user.id);

  // Reset streak kalau ada tugas terlewat — sekali per mount, dedupe per tugas ada di store
  const checkedStreak = useRef(false);
  const missedIds = tugasLewat.map(t => t.id).join(",");
  useEffect(() => {
    if (checkedStreak.current || store.loading || !missedIds) return;
    checkedStreak.current = true;
    store.resetStreakIfMissed(user.id, missedIds.split(","));
  }, [missedIds, store.loading]);

  // Pengganti popup login: semua yang masih bisa dikerjakan, batas waktu terdekat di atas (susulan pakai tenggat barunya)
  const batasKerja = t => {
    if (isLewat(t)) { const sus = store.getSusulan(t.id, user.id); return sus?.deadlineBaru ? ts(sus.deadlineBaru) : Infinity; }
    return deadlineEnd(t.deadline) || Infinity;
  };
  const perlu = allTugas
    .filter(t => !store.hasSub(user.id, t.id) && (!isLewat(t) || store.isSusulanAktif(t.id, user.id)))
    .sort((a, b) => batasKerja(a) - batasKerja(b));
  const LIMIT = 4;

  const hour = new Date(now).getHours();
  const greeting = hour < 11 ? "Pagi" : hour < 15 ? "Siang" : hour < 18 ? "Sore" : "Malam";
  const poin = stats.poin || 0;
  const xp = (stats.xpBawaan || 0) + poin;
  const season = store.getSeason ? store.getSeason().nomor : 1;
  const lv = getLevel(xp), prog = getLevelProgress(xp);
  const nama = getFirstName(user.namaDisplay || user.nama);
  const tanggal = new Date(now).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" }).replace(",", " ·").toUpperCase();
  const terdekat = perlu[0];
  const nBadge = (store.getBadges ? store.getBadges(user.id) : []).length;

  const gerak = store.getRankMovement ? store.getRankMovement(user.jenjang, user.id) : null;
  const hariIni = new Date(now).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "short" });
  const [kartuKe, setKartuKe] = useState(0);
  const geser = useRef(null);
  const onGeser = () => { const el = geser.current; if (!el || !el.firstChild) return; setKartuKe(Math.round(el.scrollLeft / (el.firstChild.offsetWidth + 10))); };
  const kerjakan = () => (terdekat ? navigate("tugas-detail", { tugasId: terdekat.id }) : navigate("tugas"));

  const hero = (<>
    <span className="v3-moon" aria-hidden="true" />
    <div className="v3-greet"><small>{hariIni}</small><h1>{greeting === "Pagi" ? "Selamat pagi" : `Selamat ${greeting.toLowerCase()}`}, {nama}<i>.</i></h1></div>
    <p className="v3-line">
      {perlu.length > 0
        ? <>{perlu.length} tugas menunggu.{terdekat && terdekat.deadline ? <> Tenggat terdekat {tenggat(store.getSusulan(terdekat.id, user.id)?.deadlineBaru || terdekat.deadline, now).label}.</> : null}</>
        : "Tidak ada tugas yang menunggu."}
    </p>
    <span className="v3-lbl">{season > 1 ? `Poin Season ${season}` : "Poin season ini"} · {user.kelas || `Kelas ${user.jenjang}`}</span>
    <div className="v3-row">
      <span className="v3-big">{poin.toLocaleString("id-ID")}</span>
      {myRank && <button type="button" className="v3-chip g" onClick={() => navigate("leaderboard")}>#{myRank.rank} dari {lb.length}</button>}
    </div>
    {gerak > 0 && <span className="v3-naik"><I n="trending" s={13} /><b>naik {gerak} peringkat</b> sejak pekan lalu</span>}
    <div className="v3-cta">
      <button type="button" className="v3-b pa" onClick={kerjakan}><I n="play" s={14} />{terdekat ? "Kerjakan tugas" : "Lihat tugas"}</button>
      <button type="button" className="v3-b g" onClick={() => navigate("latihan-mandiri")}><I n="layers" s={16} />Latihan</button>
      <button type="button" className="v3-b rd g" aria-label="Ranking kelas" onClick={() => navigate("leaderboard")}><I n="trophy" s={18} /></button>
    </div>
    <div className="v3-swipe" ref={geser} onScroll={onGeser}>
      <div className="v3-kg g sh">
        <span className="v3-k"><span>LV {lv.id} · {lv.name.toUpperCase()}</span><span className="mono">{prog.next ? `${prog.needed.toLocaleString("id-ID")} EXP lagi` : "Level tertinggi"}</span></span>
        <span className="v3-v">{xp.toLocaleString("id-ID")} EXP</span>
        <div className="v3-prog" role="progressbar" aria-label="Progres EXP" aria-valuenow={prog.next ? prog.pct : 100} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${prog.next ? prog.pct : 100}%` }} /></div>
        <span className="v3-n">{prog.next ? `Level berikutnya: ${prog.next.name}` : "Kamu di level tertinggi"}</span>
      </div>
      <button type="button" className="v3-kg g sh" onClick={() => navigate("profil")}>
        <span className="v3-k"><span>API KRISTAL</span><I n="chevR" s={14} /></span>
        <span className="v3-v v3-api"><ApiKristal s={22} />{stats.streak || 0}</span>
        <span className="v3-n">tugas tepat waktu beruntun. Kumpulkan sebelum tenggat agar tetap menyala.</span>
      </button>
      <button type="button" className="v3-kg g sh" onClick={() => navigate("profil")}>
        <span className="v3-k"><span>KOLEKSI BADGE</span><I n="chevR" s={14} /></span>
        <span className="v3-v">{nBadge}/{ALL_BADGES.length}</span>
        <div className="v3-prog"><i style={{ width: `${Math.round(nBadge / Math.max(1, ALL_BADGES.length) * 100)}%` }} /></div>
        <span className="v3-n">{nBadge > 0 ? `${nBadge} badge terkumpul` : "Belum ada badge"}</span>
      </button>
    </div>
    <div className="v3-dots" aria-hidden="true">{[0, 1, 2].map(i => <i key={i} className={kartuKe === i ? "on" : ""} />)}</div>
  </>);

  return (
    <Layar cls="sw sw-beranda" size="wide" hero={hero}>
      <KartuPasang />
      <div className="v3-home">
        <section className="v3-sec" aria-labelledby="sw-tugas-j">
          <div className="v3-sec-h"><h2 id="sw-tugas-j">Tugas aktif</h2><button type="button" className="ui-link" onClick={() => navigate("tugas")}>Lihat semua <I n="chevR" s={12} /></button></div>
          {perlu.length > 0 ? (
            <Items>{perlu.slice(0, LIMIT).map(t => <TugasItem key={t.id} t={t} user={user} store={store} now={now} navigate={navigate} showMapel />)}</Items>
          ) : (
            <p className="ui-text">{allTugas.length === 0 ? "Belum ada tugas aktif dari guru." : tugasLewat.length ? "Tidak ada tugas yang masih terbuka." : "Semua tugas sudah kamu kerjakan. Cek posisimu di ranking kelas."}</p>
          )}
          {perlu.length > LIMIT && <button type="button" className="ui-link" onClick={() => navigate("tugas")}>{perlu.length - LIMIT} tugas lainnya <I n="chevR" s={12} /></button>}
        </section>

        <div className="v3-side">
          {store.isMissionActive(user.jenjang) && (
            <button type="button" className="sw-mission" onClick={() => setShowMission(true)}>
              <span className="sw-mission-ic"><I n="rocket" s={20} /></span>
              <span><b>Mission Mode aktif</b><small>Ketuk untuk membuka misi hari ini</small></span>
              <I n="chevR" s={16} />
            </button>
          )}

          {tugasLewat.length > 0 && (
            <button type="button" className="v3-susul" onClick={() => { _bukaArsip = tugasLewat.some(t => t.mapel === "IPA") ? "IPA" : tugasLewat[0].mapel; navigate("tugas"); }}>
              <span className="v3-susul-ic"><I n="clock" s={17} /></span>
              <span><strong>{tugasLewat.length} tugas lewat tenggat</strong><small>Dihitung 0 · ketuk untuk minta akses susulan</small></span>
              <I n="chevR" s={16} />
            </button>
          )}

          {akanDatang.length > 0 && (
            <Card label="Akan dibuka" aside={`${akanDatang.length} tugas`}>
              <Items>{akanDatang.slice(0, 2).map(t => <JadwalItem key={t.id} t={t} now={now} />)}</Items>
            </Card>
          )}

          <Card label={`Top 3 kelas ${user.jenjang}`} aside={<button type="button" className="ui-link" onClick={() => navigate("leaderboard")}>Ranking <I n="chevR" s={12} /></button>}>
            {lb.length === 0 ? <p className="ui-text">Belum ada ranking. Kerjakan tugas untuk mulai mengumpulkan poin.</p> : (
              <div className="sw-top">
                {lb.slice(0, 3).map(s => (
                  <div key={s.id} className={`sw-top-row${s.id === user.id ? " me" : ""}`}>
                    <Medal rank={s.rank} />
                    <UserAvatar userId={s.id} name={s.nama} size="sm" store={store} />
                    <span className="sw-top-name"><b>{s.nama}{s.id === user.id && <em> · kamu</em>}</b><LevelBadge poin={(s.xpBawaan || 0) + (s.poin || 0)} size="xs" showName={false} /></span>
                    <span className="sw-top-pts">{(s.poin || 0).toLocaleString("id-ID")}</span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>

      {showMission && MissionModal && <MissionModal user={user} store={store} navigate={navigate} onClose={() => setShowMission(false)} />}
    </Layar>
  );
}
BerandaSiswa.v3 = true;

// Dekor pita: bintang berkedip, planet amber bercincin melayang, satelit mengorbit. Hanya hiasan.
export function Angkasa() {
  const bintang = [[78, 10, 3, 2.8, 0], [61, 30, 2, 3.6, .8], [92, 62, 2, 2.2, 1.4], [50, 8, 2, 4, .3], [38, 22, 2, 3.1, 2, 1], [85, 90, 3, 2.6, 1, 1], [69, 70, 2, 3.4, 2.4], [22, 60, 2, 3, 1.7], [8, 18, 2, 3.3, .5, 1]];
  return (
    <div className="sw-angkasa" aria-hidden="true">
      {bintang.map(([x, y, r, d, dl, amber], k) => <span key={k} className={`sw-bintang${amber ? " amber" : ""}`} style={{ left: `${x}%`, top: `${y}%`, width: r, height: r, animationDuration: `${d}s`, animationDelay: `${dl}s` }} />)}
      <div className="sw-planet">
        <span className="bola" /><span className="cincin" />
        <div className="sw-orbit"><span /></div>
      </div>
    </div>
  );
}

// Api Kristal — ikon streak (amber)
export function ApiKristal({ s = 30 }) {
  return (
    <svg aria-hidden="true" width={s} height={Math.round(s * 34 / 30)} viewBox="0 0 30 34">
      <defs><linearGradient id="sw-api" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#f97316" /><stop offset="1" stopColor="#fde047" /></linearGradient></defs>
      <path d="M15 1 24 12l4 10-6 10H8L2 22l5-10 3 5z" fill="url(#sw-api)" /><path d="M15 12l4 8-4 9-4-9z" fill="#fff" opacity="0.55" />
    </svg>
  );
}

// ═══════════════════════════ DAFTAR TUGAS ═══════════════════════════
export function DaftarTugasSiswa({ user, store, navigate }) {
  const now = useNow(30000);
  const isVII = user.jenjang === "VII";
  const [buka] = useState(() => { const v = _bukaArsip; _bukaArsip = null; return v; });
  const [mapel, setMapel] = useState("semua");
  const [tab, setTab] = useState("aktif");
  const [showArsip, setShowArsip] = useState(!!buka);
  const akses = useMintaAkses(store, user);
  const [showAllDone, setShowAllDone] = useState(false);

  const semuaRaw = store.getTugas().filter(t => t.jenjang === user.jenjang && (mapel === "semua" || t.mapel === mapel) && untukSaya(t, user.id));
  const semua = semuaRaw.filter(t => t.status !== "scheduled");
  const akanDatang = semuaRaw.filter(t => t.status === "scheduled" && t.scheduledAt).sort((a, b) => ts(a.scheduledAt) - ts(b.scheduledAt));
  const done = t => store.hasSub(user.id, t.id);
  const personalT = t => Array.isArray(t.assignedTo);

  const belum = semua.filter(t => !done(t) && !isLewat(t) && !personalT(t)).sort(byNewest);
  const susulan = semua.filter(t => !done(t) && isLewat(t) && store.isSusulanAktif(t.id, user.id) && !personalT(t)).sort(byNewest);
  const selesai = semua.filter(t => done(t) && !personalT(t)).sort(byNewest);
  const personal = semua.filter(personalT).sort(byNewest);
  // Lewat tenggat & belum dikerjakan. Yang punya susulan aktif sudah tampil di "Belum dikerjakan", jadi tidak diulang di sini.
  const arsip = semua.filter(t => !done(t) && isLewat(t) && !store.isSusulanAktif(t.id, user.id)).sort(byNewest);

  const totalTugas = semua.filter(t => !personalT(t)).length;
  const nilaiList = selesai.map(t => store.getSubBy(user.id, t.id)?.nilai || 0);
  const rata = nilaiList.length ? Math.round(nilaiList.reduce((a, b) => a + b, 0) / nilaiList.length) : null;
  const DONE_LIMIT = 3;
  const item = t => <TugasItem key={t.id} t={t} user={user} store={store} now={now} navigate={navigate} />;

  // Redesign (mockup Tugas): tab Aktif/Selesai, kartu tugas dengan mapel, status, tenggat, jumlah soal, +poin
  const nAktif = belum.length + susulan.length + personal.filter(t => !done(t)).length + arsip.length;
  const doneList = [...selesai, ...personal.filter(done)].sort(byNewest);
  const kartu = (t, jenis) => {
    const sub = jenis === "selesai" ? store.getSubBy(user.id, t.id) : null;
    const tg = tenggat(t.deadline, now);
    const sus = jenis === "susulan" ? store.getSusulan(t.id, user.id) : null;
    // Urgensi (mockup v2): sisa < 2 hari = mendesak (bingkai + chip amber), ≤ 3 hari = dekat, sisanya netral
    const sisaMs = t.deadline ? deadlineEnd(t.deadline) - now : Infinity;
    const urg = jenis !== "belum" ? 0 : sisaMs < 2 * 86400000 ? 2 : sisaMs <= 4 * 86400000 ? 1 : 0; // "1 hari lagi" = mendesak, "≤ 3 hari lagi" = dekat
    const chip = jenis === "selesai" ? <span className={`tg2-chip ${sub?.nilai < KKTP ? "belum" : "ok"}`}>{typeof sub?.nilai === "number" ? `nilai ${sub.nilai}` : "dinilai guru"}</span>
      : jenis === "lewat" ? <span className="tg2-chip lewat">lewat tenggat</span>
      : jenis === "jadwal" ? <span className="tg2-chip abu">segera dibuka</span>
      : jenis === "susulan" ? <span className="tg2-chip belum">susulan</span>
      : jenis === "khusus" ? <span className="tg2-chip ok">latihan khusus</span>
      : !t.deadline ? <span className="tg2-chip abu">belum</span>
      : urg === 2 ? <span className="tg2-chip urgen"><I n="clock" s={12} /> {tg.label}</span>
      : <span className={`tg2-chip ${urg === 1 ? "belum" : "abu"}`}>{tg.label}</span>;
    const waktu = jenis === "selesai" ? `Dikumpulkan ${fmtTgl(sub?.submittedAt || Date.now(), false)}`
      : jenis === "jadwal" ? `Dibuka ${fmtTgl(t.scheduledAt, true)}`
      : jenis === "susulan" && sus?.deadlineBaru ? `Susulan s.d. ${fmtTgl(sus.deadlineBaru, true)}`
      : jenis === "lewat" ? "Dihitung 0" : tg.label;
    const st2 = jenis === "lewat" ? statusAkses(store, t, user.id) : null;
    return (
      <div key={t.id} className={`tg2-kartu${jenis === "selesai" ? " done" : ""}${urg === 2 ? " urgen" : ""}`}>
        <button type="button" className="tg2-top" disabled={jenis === "jadwal"} onClick={() => navigate("tugas-detail", { tugasId: t.id })}>
          <span className={`tg2-ic${jenis === "lewat" ? " lewat" : ""}`}>{jenis === "selesai" ? <I n="check" s={19} /> : <MapelIcon mapel={t.mapel} size={19} />}</span>
          <span className="tg2-t"><span className="tg2-ey">{[t.mapel, t.materi].filter(Boolean).join(" · ").toUpperCase()}</span><b>{t.judul}</b></span>
          {chip}
        </button>
        <div className="tg2-meta">
          <span className={jenis === "belum" && tg.tone === "amber" ? "dekat" : ""}>{waktu}</span>
          <span>{nSoal(t)} soal</span>
          <span className="poin">+{jenis === "selesai" ? sub?.poinDapat || 0 : poinTugas(t)} poin</span>
          {jenis === "lewat" && (st2.kode === "menunggu"
            ? <span>Menunggu guru</span>
            : <button type="button" className="tg2-akses" disabled={akses.loading[t.id]} onClick={() => akses.kirim(t)}>{akses.loading[t.id] ? "Mengirim…" : "Minta akses"}</button>)}
        </div>
        {jenis === "lewat" && akses.error[t.id] && <p className="tg2-err" role="alert">{akses.error[t.id]}</p>}
      </div>
    );
  };

  // Strip tenggat 7 hari ke depan (mockup v3): tinggi batang = jumlah tugas belum dikerjakan yang tenggatnya hari itu
  const hari0 = new Date(now); hari0.setHours(0, 0, 0, 0);
  const strip = Array.from({ length: 7 }, (_, k) => {
    const d = new Date(hari0.getTime() + k * 86400000);
    const n = belum.filter(t => t.deadline && (() => { const e = deadlineEnd(t.deadline); return e >= d.getTime() && e < d.getTime() + 86400000; })()).length;
    return { k, n, label: k === 0 ? "Hari ini" : d.toLocaleDateString("id-ID", { weekday: "short" }).replace(".", "") };
  });
  const maxN = Math.max(1, ...strip.map(x => x.n));
  const hero = (<>
    <header className="v3-judul"><h1>Tugas</h1><p>{totalTugas ? `${selesai.length} dari ${totalTugas} tugas selesai${rata != null ? ` · rata-rata ${rata}` : ""}` : "Kerjakan sebelum tenggat supaya Api Kristal tetap menyala."}</p></header>
    <div className="v3-gseg g" role="tablist">
      <button type="button" role="tab" aria-selected={tab === "aktif"} className={tab === "aktif" ? "on" : ""} onClick={() => setTab("aktif")}>Aktif · {nAktif}</button>
      <button type="button" role="tab" aria-selected={tab === "selesai"} className={tab === "selesai" ? "on" : ""} onClick={() => setTab("selesai")}>Selesai · {doneList.length}</button>
    </div>
    <span className="v3-lbl">Tenggat 7 hari ke depan</span>
    <div className="v3-strip" role="img" aria-label={strip.map(x => `${x.label}: ${x.n} tugas`).join(", ")}>
      {strip.map(x => <div key={x.k} className={x.n ? (x.k <= 1 ? "urg" : "ada") : ""}><i style={{ height: x.n ? 14 + Math.round(x.n / maxN * 34) : 4 }} /><span>{x.label}</span></div>)}
    </div>
  </>);

  return (
    <Layar cls="sw" hero={hero}>
        {isVII && (
          <div className="tg2-filter" role="group" aria-label="Saring mapel">
            {["semua", "IPA", "Informatika"].map(m => <button key={m} type="button" aria-pressed={mapel === m} className={mapel === m ? "on" : ""} onClick={() => setMapel(m)}>{m === "semua" ? "Semua mapel" : m}</button>)}
          </div>
        )}

        {tab === "aktif" ? (<>
          {nAktif === 0 && akanDatang.length === 0 && <Card center><div className="ui-empty"><I n="check" s={28} /><div className="ui-title">Tidak ada tugas aktif</div><p className="ui-text">Semua tugas sudah kamu kerjakan. Cek tab Selesai untuk nilaimu.</p></div></Card>}
          {susulan.map(t => kartu(t, "susulan"))}
          {belum.map(t => kartu(t, "belum"))}
          {personal.filter(t => !done(t) && !isLewat(t)).map(t => kartu(t, "khusus"))}
          {akanDatang.length > 0 && <h2 className="tg2-h2">Akan dibuka</h2>}
          {akanDatang.map(t => kartu(t, "jadwal"))}
          {arsip.length > 0 && <h2 className="tg2-h2">Lewat tenggat · {arsip.length}</h2>}
          {arsip.map(t => kartu(t, "lewat"))}
        </>) : (<>
          {doneList.length === 0 && <Card center><div className="ui-empty"><I n="book" s={28} /><div className="ui-title">Belum ada tugas selesai</div><p className="ui-text">Tugas yang sudah kamu kumpulkan muncul di sini beserta nilainya.</p></div></Card>}
          {(showAllDone ? doneList : doneList.slice(0, 12)).map(t => kartu(t, "selesai"))}
          {doneList.length > 12 && <button type="button" className="ui-link" onClick={() => setShowAllDone(v => !v)}>{showAllDone ? "Tampilkan lebih sedikit" : `Lihat semua (${doneList.length})`}</button>}
        </>)}
    </Layar>
  );
}
DaftarTugasSiswa.v3 = true;

// ═══════════════════════════ DETAIL TUGAS ═══════════════════════════
export function DetailTugasSiswa({ user, store, tugasId, navigate }) {
  const now = useNow(30000);
  const [akses, setAkses] = useState({ loading: false, error: null });
  const t = store.getTugas().find(x => x.id === tugasId);
  if (!t) return <div className="sw"><TopBar title="Detail Tugas" onBack={() => navigate("tugas")} /><Page><Card center><p className="ui-text">Tugas tidak ditemukan.</p></Card></Page></div>;

  const done = store.hasSub(user.id, t.id);
  const sub = store.getSubBy(user.id, t.id);
  const lewat = isLewat(t);
  const susulan = store.getSusulan(t.id, user.id);
  const susulanAktif = store.isSusulanAktif(t.id, user.id);
  const periodeTutup = t.periode && store.isSemesterClosed(t.periode);
  const bisa = !done && t.status === "aktif" && nSoal(t) > 0 && (!lewat || susulanAktif) && !periodeTutup;
  const personal = Array.isArray(t.assignedTo);
  const tg = tenggat(t.deadline, now);

  // Progres kelas (social proof) — hanya kalau tugas untuk lebih dari 1 siswa
  const siswa = personal ? store.getAllSiswa(t.jenjang).filter(s => t.assignedTo.includes(s.id)) : store.getAllSiswa(t.jenjang);
  const kelasTotal = siswa.length;
  const kelasDone = kelasTotal > 1 ? store.getSubs().filter(s => s.tugasId === t.id).length : 0;
  const kelasPct = kelasTotal > 1 ? Math.round(kelasDone / kelasTotal * 100) : 0;

  const mintaAkses = async () => {
    setAkses({ loading: true, error: null });
    try { await store.requestAkses(t.id, user.id, user.namaDisplay || user.nama, t.judul); setAkses({ loading: false, error: null }); }
    catch (e) { console.error("[MintaAkses] error:", e); setAkses({ loading: false, error: "Gagal mengirim permintaan. Coba lagi." }); }
  };

  const tglTenggat = done ? (t.deadline ? tglPendek(deadlineEnd(t.deadline)) : "Tanpa tenggat") : susulanAktif && lewat ? (susulan?.deadlineBaru ? tglPendek(susulan.deadlineBaru) : "Susulan") : tg.label;
  const kelasLain = siswa.filter(x => x.id !== user.id && store.getSubs().some(sb => sb.tugasId === t.id && sb.siswaId === x.id)).slice(0, 3);
  const st = statusAkses(store, t, user.id);
  return (
    <div className="sw">
      <Page>
        <button type="button" className="ps2-back" onClick={() => navigate("tugas")}>‹ Tugas</button>
        <section className={`dt2-band${done ? " done" : ""}`}>
          <Angkasa />
          <div className="dt2-top">
            <span className="dt2-ic">{done ? <I n="check" s={22} /> : <MapelIcon mapel={t.mapel} size={20} />}</span>
            <div>
              <span className="dt2-ey">{[t.mapel, t.materi, personal ? "Latihan khusus" : null, done ? "Selesai" : null].filter(Boolean).join(" · ").toUpperCase()}</span>
              <h1>{t.judul}</h1>
              {done && sub?.submittedAt && <span className="dt2-sub">Dikumpulkan {fmtTgl(sub.submittedAt)}{sub.ontime === false ? "" : " · tepat waktu"}</span>}
            </div>
          </div>
          {!done && (
            <div className="dt2-fakta">
              <div><span>Tenggat</span><b className={tg.tone === "amber" || (lewat && !susulanAktif) ? "amber" : ""}>{lewat && !susulanAktif ? "Lewat" : tglTenggat}</b></div>
              <div><span>Soal</span><b>{nSoal(t)} soal</b></div>
              <div><span>Poin</span><b>+{poinTugas(t)}</b></div>
            </div>
          )}
        </section>

        {periodeTutup && !done && <ActionCallout title="Periode sudah ditutup" note={`Tugas dari ${t.periode} tidak bisa dikerjakan lagi karena semesternya sudah ditutup guru.`} />}
        {personal && !done && (
          <ActionCallout tone="teal" title="Latihan khusus untukmu"
            note={t.graded === false ? "Dibuat guru khusus untukmu. Poinnya 20% dari tugas biasa dan tidak dihitung ke nilai rapor." : "Dibuat guru khusus untukmu. Kerjakan dengan serius, poin dan badge tetap kamu dapat."} />
        )}
        {!done && susulanAktif && susulan && (
          <ActionCallout tone="teal" title="Kamu dapat kesempatan susulan"
            note={`Tenggat baru ${fmtTgl(susulan.deadlineBaru, true)}.${typeof susulan.nilaiMaks === "number" ? ` Nilai maksimal tugas ini ${susulan.nilaiMaks}, meskipun semua jawaban benar.` : ""}`} />
        )}

        {t.deskripsi && !done && (
          <section className="dt2-kartu"><h2>Tentang tugas</h2><p>{t.deskripsi}</p></section>
        )}

        {bisa && (<>
          <button type="button" className="sw-btn-amber dt2-mulai" onClick={() => navigate("kerjakan", { tugasId: t.id })}><I n="book" s={18} /> Mulai kerjakan</button>
          <p className="dt2-hint">Tepat waktu = Api Kristal tetap menyala</p>
        </>)}
        {!bisa && !done && !lewat && !periodeTutup && <p className="dt2-hint">{nSoal(t) === 0 ? "Soal belum tersedia. Tunggu guru menambahkan soal." : "Tugas ini sedang tidak aktif."}</p>}

        {done && sub && (<>
          <section className="dt2-kartu dt2-hasil">
            <Cincin nilai={sub.nilai} />
            <div>
              <span className={`tg2-chip ${sub.nilai < KKTP ? "belum" : "ok"}`}>{sub.nilai < KKTP ? `di bawah KKTP ${KKTP}` : `di atas KKTP ${KKTP}`}</span>
              {typeof sub.correctCount === "number" && sub.total ? <b>{sub.correctCount} dari {sub.total} soal benar</b> : <b>Sudah dinilai</b>}
              <em>+{sub.poinDapat || 0} poin</em>
            </div>
          </section>
          {lewat
            ? <button type="button" className="dt2-outline" onClick={() => navigate("review-tugas", { tugasId: t.id })}><I n="lightbulb" s={17} /> Lihat jawaban &amp; pembahasan</button>
            : <p className="dt2-hint">Pembahasan dibuka setelah tenggat{t.deadline ? ` (${fmtTgl(deadlineEnd(t.deadline))})` : ""}.</p>}
        </>)}

        {!bisa && !done && lewat && !periodeTutup && (
          <section className="dt2-kartu dt2-tutup">
            <h2>Tugas sudah ditutup</h2>
            <p>Tenggatnya sudah lewat, jadi tugas ini dihitung 0 sampai kamu mengerjakannya lewat susulan.</p>
            {st.kode === "menunggu" ? (
              <p className="sw-wait"><I n="clock" s={14} /> Permintaan akses terkirim, menunggu persetujuan guru.</p>
            ) : (<>
              {st.catatan && !akses.error && <p>{st.catatan} Kamu bisa minta lagi.</p>}
              <button type="button" className="sw-btn-amber dt2-mulai" disabled={akses.loading} onClick={mintaAkses}>{akses.loading ? "Mengirim..." : <><I n="send" s={16} /> Minta akses susulan</>}</button>
              {akses.error && <p style={{ color: "var(--bad)" }}>{akses.error}</p>}
            </>)}
          </section>
        )}

        {!done && kelasTotal > 1 && kelasPct > 0 && (
          <section className="dt2-kartu">
            <div className="dt2-row"><h2>Progres kelas</h2><span className="dt2-mono">{kelasDone}/{kelasTotal}</span></div>
            <div className="dt2-bar"><i style={{ width: `${kelasPct}%` }} /></div>
            <div className="dt2-row">
              {kelasLain.length > 0 && <span className="dt2-av">{kelasLain.map(x => <UserAvatar key={x.id} userId={x.id} name={x.nama} size="sm" store={store} />)}{kelasDone > kelasLain.length && <i>+{kelasDone - kelasLain.length}</i>}</span>}
              <p>{kelasPct >= 80 ? "Hampir semua temanmu sudah mengerjakan." : kelasPct >= 50 ? "Sebagian besar kelas sudah selesai." : `${kelasDone} temanmu sudah mengerjakan.`}</p>
            </div>
          </section>
        )}
      </Page>
    </div>
  );
}

// Lingkaran nilai (dipakai Detail tugas & Pembahasan)
export function Cincin({ nilai, size = 96 }) {
  const v = Math.max(0, Math.min(100, Number(nilai) || 0));
  return (
    <div className="dt2-cincin" style={{ width: size, height: size }} aria-label={`Nilai ${nilai}`}>
      <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="42" fill="none" stroke="#e3f1f3" strokeWidth="10" />
        <circle cx="50" cy="50" r="42" fill="none" stroke={v < KKTP ? "#f59e0b" : "#088395"} strokeWidth="10" strokeLinecap="round" strokeDasharray={`${v * 2.639} 264`} transform="rotate(-90 50 50)" />
      </svg>
      <b style={{ fontSize: Math.round(size * 0.3) }}>{nilai}</b>
    </div>
  );
}

// ═══════════════════════════ REVIEW JAWABAN ═══════════════════════════
const huruf = (soal, i) => (soal.type === "tf" ? (i === 0 ? "B" : "S") : String.fromCharCode(65 + i));

function Opsi({ soal, keyIdx, picked }) {
  const opsi = soal.type === "tf" ? ["Benar", "Salah"] : soal.opsi || [];
  const isKey = i => (Array.isArray(keyIdx) ? keyIdx.includes(i) : keyIdx === i);
  const isPicked = i => (Array.isArray(picked) ? picked.includes(i) : picked === i);
  return (
    <div className="sw-opts">
      {opsi.map((o, i) => {
        const k = isKey(i), p = isPicked(i);
        return (
          <div key={i} className={`sw-opt${k ? " key" : p ? " wrong" : ""}`}>
            <span className="sw-opt-l">{huruf(soal, i)}</span>
            <span className="sw-opt-t">{o}</span>
            {(k || p) && <span className="sw-opt-tag">{k && p ? "Jawabanmu · benar" : k ? "Kunci" : "Jawabanmu"}</span>}
          </div>
        );
      })}
    </div>
  );
}

const Jawab = ({ label = "Jawabanmu", children, mono = false, tone = "" }) => (
  <div className="sw-ans">
    <span className="sw-ans-k">{label}</span>
    <div className={`sw-ans-v${mono ? " mono" : ""}${tone ? " " + tone : ""}`}>{children}</div>
  </div>
);
const Kosong = () => <em className="sw-empty">(tidak dijawab)</em>;

export function ReviewTugasSiswa({ user, store, tugasId, navigate }) {
  const [filter, setFilter] = useState("semua");
  const t = store.getTugas().find(x => x.id === tugasId);
  const back = () => navigate("tugas-detail", { tugasId });
  const shell = msg => <div className="sw"><TopBar title="Review Jawaban" onBack={back} /><Page><Card center><p className="ui-text">{msg}</p></Card></Page></div>;
  if (!t) return shell("Tugas tidak ditemukan.");
  const sub = store.getSubBy(user.id, t.id);
  if (!sub) return shell("Kamu belum mengerjakan tugas ini.");

  // soalId (stabil) diutamakan, origIdx sebagai cadangan untuk submission lama
  const byIdx = {}, byId = {};
  (sub.soalResults || []).forEach(r => { byIdx[r.origIdx] = r; if (r.soalId) byId[r.soalId] = r; });
  const soalList = t.soal || [];
  const res = soalList.map((soal, idx) => {
    const r = byId[soal.id] || byIdx[idx];
    const manual = soal.type === "essay" || soal.type === "refleksi";
    const dinilai = manual && r?.statusNilai === "dinilai";
    const benar = manual ? dinilai && (r?.nilaiEssay || 0) >= 60 : r?.correct === true;
    return { soal, idx, r, manual, dinilai, benar };
  });
  // Soal sandbox dihitung per butir (sandbox + tiap PG analisis), sama seperti saat dinilai
  const butirSandbox = soalList.filter(x => x.type === "sandbox").flatMap(x => [byId[x.id], ...(x.lanjutan || []).map((_, k) => byId[`${x.id}#${k}`])]);
  const nBenar = res.filter(x => !x.manual && x.soal.type !== "sandbox" && x.benar).length + butirSandbox.filter(x => x?.correct).length;
  const nSalah = res.filter(x => !x.manual && x.soal.type !== "sandbox" && !x.benar).length + butirSandbox.filter(x => !x?.correct).length;
  const nTunggu = res.filter(x => x.manual && !x.dinilai).length;

  const statusSoal = x => x.soal.type === "sandbox"
    ? ([x.r, ...(x.soal.lanjutan || []).map((_, k) => byId[`${x.soal.id}#${k}`])].every(y => y?.correct) ? "b" : "s")
    : x.manual ? (x.dinilai ? (x.benar ? "b" : "s") : "t") : (x.benar ? "b" : "s");
  const nSalahSoal = res.filter(x => statusSoal(x) === "s").length;
  const lompat = i => { const el = document.getElementById(`rv2-soal-${i}`); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); };
  return (
    <div className="sw">
      <Page size="mid">
        <button type="button" className="ps2-back" onClick={back}>‹ Detail tugas</button>
        <header className="ps2-judul"><h1>Pembahasan</h1><p>{t.judul} · {t.mapel}</p></header>
        <section className="dt2-kartu rv2-ringkas">
          <div className="rv2-atas">
            <Cincin nilai={sub.nilai} size={72} />
            <div className="rv2-chips">
              <span className="tg2-chip ok">{nBenar} benar</span>
              {nSalah > 0 && <span className="tg2-chip lewat">{nSalah} salah</span>}
              {nTunggu > 0 && <span className="tg2-chip abu">{nTunggu} menunggu guru</span>}
              <span className="tg2-chip poin">+{sub.poinDapat || 0} poin</span>
            </div>
          </div>
          <div className="rv2-nomor" role="navigation" aria-label="Lompat ke soal">
            {res.map(x => <button key={x.idx} type="button" className={statusSoal(x)} onClick={() => { setFilter("semua"); setTimeout(() => lompat(x.idx), 0); }} aria-label={`Soal ${x.idx + 1}`}>{x.idx + 1}</button>)}
          </div>
        </section>
        {nSalahSoal > 0 && (
          <div className="ui-tabs rv2-filter" role="tablist">
            <button type="button" role="tab" aria-selected={filter === "semua"} onClick={() => setFilter("semua")}>Semua</button>
            <button type="button" role="tab" aria-selected={filter === "salah"} onClick={() => setFilter("salah")}>Yang salah · {nSalahSoal}</button>
          </div>
        )}
        {res.filter(x => filter === "semua" || statusSoal(x) === "s").map(({ soal, idx, r, manual, dinilai, benar }) => soal.type === "sandbox" ? (
          <Card key={idx} ariaLabel={`Soal ${idx + 1}`} label={<span id={`rv2-soal-${idx}`} className="rv2-ey">SOAL {idx + 1}</span>} aside={<StatusChip tone={butirSandbox.length && [r, ...(soal.lanjutan || []).map((_, k) => byId[`${soal.id}#${k}`])].every(x => x?.correct) ? "teal" : "amber"}>Sandbox + {(soal.lanjutan || []).length} analisis</StatusChip>}>
            <div className="sw-q">{soal.pertanyaan}</div>
            <SandboxReview soal={soal} results={[r, ...(soal.lanjutan || []).map((_, k) => byId[`${soal.id}#${k}`])].filter(Boolean)} />
            {(soal.lanjutan || []).map((q, k) => {
              const rk = byId[`${soal.id}#${k}`];
              return (
                <div key={k} className="sw-sbx-pg">
                  <div className="ui-label-row"><span className="ui-label">Analisis {k + 1}</span><StatusChip tone={rk?.correct ? "teal" : "amber"}>{rk?.correct ? "Benar" : rk?.pickedAnswer == null ? "Tidak dijawab" : "Salah"}</StatusChip></div>
                  <div className="sw-q">{q.pertanyaan}</div>
                  <Opsi soal={{ type: "pg", opsi: q.opsi }} keyIdx={q.jawaban} picked={rk?.pickedAnswer} />
                  {q.pembahasan && q.pembahasan.trim() && <div className="sw-note"><b>Pembahasan</b>{q.pembahasan}</div>}
                </div>
              );
            })}
          </Card>
        ) : (
          <Card key={idx} ariaLabel={`Soal ${idx + 1}`} label={<span id={`rv2-soal-${idx}`} className="rv2-ey">SOAL {idx + 1}{soal.poin ? ` · ${soal.poin} POIN` : manual ? (soal.type === "refleksi" ? " · REFLEKSI" : " · ESAI") : ""}</span>}
            aside={manual
              ? (dinilai ? <StatusChip tone={benar ? "teal" : "amber"}>{soal.type === "refleksi" ? "Refleksi" : "Esai"} · {r.nilaiEssay}/100</StatusChip> : <StatusChip tone="muted">Belum dinilai</StatusChip>)
              : <StatusChip tone={benar ? "teal" : "amber"}>{benar ? "Benar" : "Salah"}</StatusChip>}>
            <div className="sw-q">{soal.pertanyaan}</div>
            {soal.tabel && <TabelSoal tabel={soal.tabel} />}
            {soal.gambar && <img className="sw-q-img" src={soal.gambar} alt="" />}

            {(soal.type === "pg" || soal.type === "tf" || soal.type === "excel") && <Opsi soal={soal} keyIdx={soal.jawaban} picked={r?.pickedAnswer} />}
            {soal.type === "komplex" && <Opsi soal={soal} keyIdx={soal.jawaban || []} picked={r?.pickedMulti || []} />}

            {soal.type === "pasang" && (
              <div className="sw-pairs">
                {(soal.kiri || []).map((k, ki) => {
                  const kunci = (soal.jawaban || [])[ki];
                  const pilih = (r?.pickedPasang || {})[ki];
                  const ok = pilih === kunci;
                  return (
                    <div key={ki} className="sw-pair">
                      <span className="sw-pair-l">{k}</span>
                      <span className="sw-pair-r">
                        <b>{soal.kanan?.[kunci] ?? "–"}</b>
                        {r?.pickedPasang && !ok && <small>Jawabanmu: {pilih != null ? soal.kanan?.[pilih] : "tidak dijawab"}</small>}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {soal.type === "essay" && (
              <>
                <Jawab>{r?.jawabanEssay || <Kosong />}</Jawab>
                {r?.komentarGuru && <div className="sw-note"><b>Komentar guru</b>{r.komentarGuru}</div>}
              </>
            )}

            {soal.type === "pseudocode" && (
              <>
                <pre className="sw-code">{soal.kode}</pre>
                <Jawab mono tone={benar ? "ok" : "no"}>{r?.pickedText || <Kosong />}</Jawab>
                <Jawab label="Output benar" mono>{soal.jawabanBenar}</Jawab>
              </>
            )}

            {soal.type === "debug" && (
              <>
                <div className="sw-code lines">
                  {(soal.kodeBuggy || "").split("\n").map((line, i) => (
                    <div key={i} className={i + 1 === soal.barisBug ? "bug" : ""}><span>{i + 1}</span><code>{line || " "}</code></div>
                  ))}
                </div>
                <Jawab tone={benar ? "ok" : "no"}>Baris <b>{r?.pickedDebug?.baris ?? "–"}</b> · <span className="mono">{r?.pickedDebug?.perbaikan || "(kosong)"}</span></Jawab>
                <Jawab label="Kunci">Baris <b>{soal.barisBug}</b> · <span className="mono">{soal.perbaikanBenar}</span></Jawab>
              </>
            )}

            {soal.type === "refleksi" && (
              <>
                {["k1", "k2", "k3", "k4"].map((key, i) => (
                  <Jawab key={key} label={`${i + 1}. ${soal[`labelKolom${i + 1}`] || ["Prediksi saya", "Yang saya observasi", "Yang salah/bug", "Pelajaran yang saya ambil"][i]}`}>
                    {r?.jawabanRefleksi?.[key] || <Kosong />}
                  </Jawab>
                ))}
                {r?.komentarGuru && <div className="sw-note"><b>Komentar guru</b>{r.komentarGuru}</div>}
              </>
            )}

            {soal.pembahasan && soal.pembahasan.trim() && <div className="sw-note"><b>Pembahasan</b>{soal.pembahasan}</div>}
          </Card>
        ))}
      </Page>
    </div>
  );
}

// ═══════════════════════════ HASIL SETELAH MENGUMPULKAN ═══════════════════════════
// Dipanggil dari KerjakanTugas (App.jsx) setelah submit berhasil. Hanya tampilan; nilai & poin sudah dihitung di sana.
export function HasilTugas({ t, user, store, navigate, result, total, background }) {
  const now = useNow(30000);
  const newPoin = (store.getStats(user.id).xpBawaan || 0) + (store.getStats(user.id).poin || 0); // EXP untuk kartu level
  const sisa = store.getTugas().filter(st => {
    if (st.id === t.id || st.jenjang !== user.jenjang || st.status !== "aktif") return false;
    if (!untukSaya(st, user.id) || store.hasSub(user.id, st.id)) return false;
    return !isLewat(st) || store.isSusulanAktif(st.id, user.id);
  });
  const adaEsai = (t.soal || []).some(s => s.type === "essay" || s.type === "refleksi");

  // Momen kelas: urutan menyelesaikan, atau persentase kelas
  const siswa = Array.isArray(t.assignedTo) ? store.getAllSiswa(t.jenjang).filter(s => t.assignedTo.includes(s.id)) : store.getAllSiswa(t.jenjang);
  const kTotal = siswa.length;
  const kDone = store.getSubs().filter(s => s.tugasId === t.id).length;
  const kPct = kTotal ? Math.round(kDone / kTotal * 100) : 0;
  let momen = null;
  if (kTotal >= 2) {
    if (kPct >= 100) momen = "Seluruh kelas sudah menyelesaikan tugas ini.";
    else if (kDone <= Math.ceil(kTotal * 0.5)) momen = `Kamu yang ke-${kDone} di kelasmu yang menyelesaikan tugas ini.`;
    else if (kPct >= 50) momen = `Kelas sudah ${kPct}% selesai.`;
  }
  const tutup = () => navigate("leaderboard");
  const rayakan = result.nilai >= 80 || result.newBadges?.length > 0;
  const lv = getLevel(newPoin), prog = getLevelProgress(newPoin);
  const streakKini = store.getStats(user.id).streak || 0;
  const badgeBaru = result.newBadges?.length ? ALL_BADGES.find(b => b.id === result.newBadges[0]) : null;

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      {background}
      <div className="modal-overlay hs2-overlay" style={{ zIndex: 250, position: "fixed" }}>
        <div className="hs2" role="dialog" aria-modal="true" aria-labelledby="sw-hasil-h">
          {rayakan && <ConfettiRain intensity={result.nilai >= 90 ? "high" : "medium"} />}
          <span className="hs2-grip" aria-hidden="true" />
          <button type="button" className="hs2-x" onClick={tutup} aria-label="Tutup"><I n="x" s={16} /></button>
          <div className="hs2-body">
            <div className="hs2-judul"><span>TUGAS TERKUMPUL</span><h2 id="sw-hasil-h">{t.judul}</h2></div>
            <div className="hs2-skor">
              <div className={`hs2-ring${result.nilai < KKTP ? " low" : ""}`} style={{ "--pct": `${Math.max(0, Math.min(100, result.nilai))}%` }}><span><b>{result.nilai}</b><small>nilai</small></span></div>
              <span className="hs2-benar">{result.correctCount} dari {total} soal benar</span>
              <span className="hs2-poin">+{result.poinDapat} poin</span>
            </div>
            <div className="hs2-duo">
              {result.ontime
                ? <div className="hs2-api"><ApiKristal s={24} /><div><b>{streakKini}</b><span>tugas tepat waktu beruntun</span></div></div>
                : <div className="hs2-api off"><I n="clock" s={22} /><div><b>0</b><span>lewat tenggat, api padam</span></div></div>}
              {badgeBaru
                ? <div className="hs2-tile"><BadgeIcon type={badgeBaru.icon} rim={badgeBaru.rim} size={30} /><div><small>Badge baru</small><b>{badgeBaru.name}{result.newBadges.length > 1 ? ` +${result.newBadges.length - 1}` : ""}</b></div></div>
                : <div className="hs2-tile"><span className="hs2-tile-ic"><I n="users" s={18} /></span><div><small>Kelas</small><b>{kDone}/{kTotal || "–"} selesai</b></div></div>}
            </div>
            <div className="hs2-lv">
              <div className="hs2-lv-top"><span className="hs2-lv-ic"><TierIcon tierId={lv.tierId} size={26} color={lv.color} /></span><div><div className="hs2-lv-row"><b>{lv.name}</b><span>+{result.poinDapat} EXP</span></div><div className="sw-xp hs2-xp"><i style={{ width: `${prog.next ? prog.pct : 100}%` }} /></div></div></div>
              <small>{prog.next ? `${prog.needed.toLocaleString("id-ID")} EXP lagi ke ${prog.next.name}` : "Level tertinggi"}</small>
            </div>
            {momen && <p className="hs2-momen">{momen}</p>}
            {adaEsai && <p className="hs2-note">Soal esai dinilai guru menyusul, jadi nilai ini bisa berubah.</p>}
            {sisa.length > 0 && (
              <div className="hs2-sisa">
                <span className="hs2-sisa-h">Masih ada {sisa.length} tugas</span>
                <Items>{sisa.slice(0, 3).map(st => <TugasItem key={st.id} t={st} user={user} store={store} now={now} navigate={navigate} showMapel direct={false} />)}</Items>
              </div>
            )}
          </div>
          <div className="hs2-foot">
            <button type="button" className="hs2-btn o" onClick={tutup}>Lihat ranking</button>
            <button type="button" className="hs2-btn" onClick={() => navigate("home")}>Selesai</button>
          </div>
        </div>
      </div>
    </div>
  );
}
