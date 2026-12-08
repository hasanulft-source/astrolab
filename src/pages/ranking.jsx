// Astrolab — Ranking (siswa & guru), redesign Fase 2 (Okt 2026)
// Aturan data sama dengan LeaderboardScreen lama di App.jsx: getLeaderboard, snapshot & pergerakan, 5 sorotan.
// Yang berubah: tampilan, label sorotan dibuat sesuai cara hitungnya, dan kartu "posisimu" untuk siswa.
import { useState } from "react";
import { I } from "../components/icons";
import { UserAvatar, ConfettiRain, CelebrationAvatar, FlameAnimated } from "../components/visual";
import { LevelBadge } from "../components/gamification";
import { getFirstName } from "../utils/helpers";
import { Page, Layar, PageHeader, Card, Tabs, StatusChip, Button } from "../components/ui";
import { Medal, GameIcon, Orbit } from "../components/seru";
import { Angkasa } from "./siswa";
import "../styles/siswa.css";

const fmt = n => (n || 0).toLocaleString("id-ID");

// Pergerakan sejak snapshot terakhir: naik teal, turun amber, tetap abu
function Gerak({ move }) {
  if (move === null || move === undefined) return null;
  if (move === 0) return <span className="rk-mv same" aria-label="Posisi tetap">=</span>;
  const up = move > 0;
  return <span className={`rk-mv ${up ? "up" : "down"}`} aria-label={`${up ? "Naik" : "Turun"} ${Math.abs(move)} posisi`}>{up ? "▲" : "▼"}{Math.abs(move)}</span>;
}

// Sorotan kelas — metrik SAMA dengan versi lama, label disesuaikan dengan apa yang benar-benar dihitung
export function hitungSorotan(lb, subsAll) {
  const urut = id => subsAll.filter(x => x.siswaId === id && x.submittedAt).sort((a, b) => new Date(a.submittedAt) - new Date(b.submittedAt));
  const top = [...lb].sort((a, b) => (b.poin || 0) - (a.poin || 0))[0];
  let lonjak = null, maxJump = 0, sempurna = null, maxPerfect = 0, tepat = null, maxOntime = 0, naik = null, maxImprove = 0;
  lb.forEach(s => {
    const sSubs = urut(s.id);
    if (sSubs.length >= 2) {
      const jump = sSubs[sSubs.length - 1].nilai - sSubs[sSubs.length - 2].nilai;
      if (jump > maxJump) { maxJump = jump; lonjak = { ...s, jump }; }
    }
    const perfect = subsAll.filter(x => x.siswaId === s.id && x.nilai === 100).length;
    if (perfect > maxPerfect) { maxPerfect = perfect; sempurna = { ...s, perfect }; }
    const ontime = subsAll.filter(x => x.siswaId === s.id && x.submittedAt && x.ontime).length;
    if (ontime >= 2 && ontime > maxOntime) { maxOntime = ontime; tepat = { ...s, ontime }; }
    if (sSubs.length >= 4) {
      const half = Math.floor(sSubs.length / 2);
      const a = sSubs.slice(0, half).reduce((x, y) => x + y.nilai, 0) / half;
      const b = sSubs.slice(half).reduce((x, y) => x + y.nilai, 0) / (sSubs.length - half);
      const imp = Math.round(b - a);
      if (imp > maxImprove) { maxImprove = imp; naik = { ...s, imp }; }
    }
  });
  return [
    top && { key: "top", label: "Poin tertinggi", icon: "trophy", tone: "gold", siswa: top, sub: `${fmt(top.poin)} poin` },
    lonjak && { key: "lonjak", label: "Lonjakan nilai", icon: "flame", tone: "flame", siswa: lonjak, sub: `Tugas terakhir naik ${lonjak.jump} poin` },
    sempurna && { key: "sempurna", label: "Paling sering 100", icon: "target", tone: "violet", siswa: sempurna, sub: `${sempurna.perfect} kali nilai 100` },
    tepat && { key: "tepat", label: "Paling sering tepat waktu", icon: "zap", tone: "sky", siswa: tepat, sub: `${tepat.ontime} tugas tepat waktu` },
    naik && { key: "naik", label: "Rata-rata paling naik", icon: "trending", tone: "teal", siswa: naik, sub: `Rata-rata naik ${naik.imp} poin` },
  ].filter(Boolean);
}

// Baris ranking (mockup Ranking): nomor, avatar, nama, panah gerak, poin. Baris "kamu" krem bergaris amber.
function Panah({ move }) {
  if (move === null || move === undefined) return null;
  const d = move > 0 ? "m6 15 6-6 6 6" : move < 0 ? "m6 9 6 6 6-6" : "M6 12h12";
  const c = move > 0 ? "#0a7a52" : move < 0 ? "#b45309" : "#4f6668";
  return <svg role="img" aria-label={move > 0 ? `naik ${move}` : move < 0 ? `turun ${-move}` : "tetap"} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
}
function Baris({ s, me, move, store }) {
  return (
    <div className={`rk2-row${me ? " me" : ""}`}>
      <span className="rk2-no">{s.rank}</span>
      <UserAvatar userId={s.id} name={s.nama} size="sm" store={store} />
      <span className="rk2-nm"><b>{s.nama}{me ? " (kamu)" : ""}</b>{(s.streak || 0) >= 3 && <small>{s.streak} tugas tepat waktu beruntun</small>}</span>
      <Panah move={move} />
      <span className="rk2-pts">{fmt(s.poin)}</span>
    </div>
  );
}

export function RankingScreen({ user, store }) {
  const isGuru = user.role === "guru";
  const [tab, setTab] = useState(isGuru ? "VII" : user.jenjang);
  const [saving, setSaving] = useState(false);
  const lb = store.getLeaderboard(tab);
  const snapshot = store.getRankSnapshot(tab) || {};
  const hasSnapshot = Object.keys(snapshot).filter(k => k !== "_savedAt").length > 0;
  const move = id => (hasSnapshot ? store.getRankMovement(tab, id) : null);
  const meId = !isGuru ? user.id : null;
  const myIdx = meId ? lb.findIndex(s => s.id === meId) : -1;
  const my = myIdx >= 0 ? lb[myIdx] : null;
  const above = myIdx > 0 ? lb[myIdx - 1] : null;
  const sorotan = hitungSorotan(lb, store.getSubs());

  const simpan = async () => { setSaving(true); try { await store.saveRankSnapshot(tab); } finally { setSaving(false); } };

  const kelasLabel = isGuru ? `Kelas ${tab}` : (user.kelas || `Kelas ${user.jenjang}`);
  const podium = lb.length >= 3 ? [lb[1], lb[0], lb[2]] : [];
  const daftar = lb.slice(lb.length >= 3 ? 3 : 0, 10);
  const hero = (<>
        <header className="v3-judul"><h1>Ranking</h1><p>Poin yang terkumpul selama {store.getSeason && store.getSeason().nomor > 1 ? `Season ${store.getSeason().nomor}` : "semester ini"} · {kelasLabel}</p></header>
        {isGuru && (
          <div className="rk-bar">
            <Tabs items={[{ value: "VII", label: "Kelas VII" }, { value: "VIII", label: "Kelas VIII" }]} value={tab} onChange={setTab} />
            <Button variant="outline" size="sm" disabled={saving} onClick={simpan}><I n="refresh" s={12} /> {saving ? "Menyimpan..." : "Simpan snapshot"}</Button>
          </div>
        )}

        {lb.length > 0 && podium.length === 3 && (
            <section className="rk2-podium" aria-label="Tiga teratas">
              
              <div className="rk2-podium-head"><strong>Tiga teratas</strong><span>{store.getSeason && store.getSeason().nomor > 1 ? `SEASON ${store.getSeason().nomor}` : "SEMESTER INI"}</span></div>
              <div className="rk2-podium-grid">
                {podium.map((s2, k) => {
                  const place = [2, 1, 3][k];
                  return (
                    <div key={s2.id} className={`rk2-pod p${place}`}>
                      {place === 1 && <svg className="rk2-mahkota" width="28" height="19" viewBox="0 0 26 18" aria-hidden="true"><path d="M2 16 4 4l6 6 3-8 3 8 6-6 2 12z" fill="#fbbf24" stroke="#b45309" strokeWidth="1.2" strokeLinejoin="round" /></svg>}
                      <span className="rk2-pod-av"><UserAvatar userId={s2.id} name={s2.nama} size={place === 1 ? "lg" : "md"} store={store} /></span>
                      <strong>{getFirstName(s2.nama)}{s2.id === meId ? " (kamu)" : ""}</strong>
                      <span className="rk2-pod-pts">{fmt(s2.poin)}</span>
                      <span className="rk2-pod-blok"><span className="rk2-medali">{place}</span></span>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

  </>);
  return (
    <Layar cls="sw" hero={hero}>
        {lb.length === 0 ? (
          <Card center><div className="ui-empty"><I n="trophy" s={28} /><div className="ui-title">Belum ada ranking</div><p className="ui-text">Ranking muncul setelah siswa menyelesaikan tugas pertama.</p></div></Card>
        ) : (<>
          <section className="rk2-list" aria-label={`Ranking ${kelasLabel}`}>
            {daftar.map(s2 => <Baris key={s2.id} s={s2} me={s2.id === meId} move={move(s2.id)} store={store} />)}
            {my && my.rank > 10 && (<>
              <div className="rk-gap">Di sekitarmu</div>
              {lb.slice(Math.max(0, myIdx - 2), Math.min(lb.length, myIdx + 3)).map(s2 => <Baris key={s2.id} s={s2} me={s2.id === meId} move={move(s2.id)} store={store} />)}
            </>)}
          </section>
          {my && <p className="rk2-catatan">{above ? <>Kurang <b>{fmt(Math.max(1, (above.poin || 0) - (my.poin || 0) + 1))} poin</b> untuk menyalip {getFirstName(above.nama)} di #{above.rank}.</> : "Kamu di posisi teratas. Pertahankan!"}</p>}
          {hasSnapshot && snapshot._savedAt && <p className="rk-note">Panah = perubahan posisi sejak {new Date(snapshot._savedAt).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}</p>}

          {sorotan.length > 0 && (
            <section>
              <h2 className="rk2-h2">Sorotan kelas</h2>
              <div className="rk2-sorot">
                {sorotan.map(n => (
                  <div key={n.key}><span>{n.label}</span><strong>{getFirstName(n.siswa.nama || "")}{n.siswa.id === meId ? " (kamu)" : ""}</strong><em>{n.sub}</em></div>
                ))}
              </div>
            </section>
          )}
        </>)}
    </Layar>
  );
}
RankingScreen.v3 = true;
