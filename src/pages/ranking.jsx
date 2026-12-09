// Astrolab — Ranking (siswa & guru), redesign Fase 2 (Okt 2026)
// Aturan data sama dengan LeaderboardScreen lama di App.jsx: getLeaderboard, snapshot & pergerakan, 5 sorotan.
// Yang berubah: tampilan, label sorotan dibuat sesuai cara hitungnya, dan kartu "posisimu" untuk siswa.
import { useState, useEffect, useRef } from "react";
import { I } from "../components/icons";
import { UserAvatar, ConfettiRain, CelebrationAvatar, FlameAnimated } from "../components/visual";
import { LevelBadge } from "../components/gamification";
import { getFirstName } from "../utils/helpers";
import { Page, PageHeader, Card, Tabs, StatusChip, Button } from "../components/ui";
import { Medal, GameIcon, Orbit } from "../components/seru";
import { Angkasa } from "./siswa";
import "../styles/siswa.css";

const fmt = n => (n || 0).toLocaleString("id-ID");

// ── Podium 3D: tiga Box (siswa) + Bot (guru). Modul three.js dimuat hanya saat halaman ini dibuka.
//    Tanpa WebGL atau bila gagal dimuat → kembali ke tiga kartu kecil.
function bisaWebGL() {
  try { const c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))); }
  catch { return false; }
}
function hpLemah() {
  const mem = navigator.deviceMemory, cpu = navigator.hardwareConcurrency, apple = /iPhone|iPad|Macintosh/.test(navigator.userAgent);
  return (mem && mem <= 3) || (!apple && cpu && cpu <= 4);
}
function inisial(nama) { return (nama || "").split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase(); }
function PodiumBox({ podium, meId, store }) {
  const ref = useRef(null), ctl = useRef(null);
  const [gagal, setGagal] = useState(() => typeof window === "undefined" || !bisaWebGL());
  const [pos, setPos] = useState({ 2: { x: 22 }, 1: { x: 50 }, 3: { x: 78 } }); // posisi tengah tiap podium (persen lebar), dari proyeksi kamera
  const urut = podium.map((s2, k) => ({ s2, place: [2, 1, 3][k] }));
  const peserta = Object.fromEntries(urut.map(({ s2, place }) => [place, { foto: store.getPhoto(s2.id) || null, ini: inisial(s2.nama) }]));
  const kunciFoto = urut.map(({ s2, place }) => `${place}:${s2.id}:${(peserta[place].foto || "").length}`).join("|");
  useEffect(() => {
    if (gagal) return;
    let mati = false;
    import("../components/podium3d.js")
      .then(m => { if (mati || !ref.current) return; ctl.current = m.createPodium(ref.current, { lowPower: hpLemah(), peserta, onLayout: p => { if (!mati) setPos(p); } }); })
      .catch(e => { console.error("[Ranking] podium 3D gagal dimuat:", e); if (!mati) setGagal(true); });
    return () => { mati = true; if (ctl.current) ctl.current.dispose(); ctl.current = null; };
  }, [gagal]); // eslint-disable-line react-hooks/exhaustive-deps
  // foto profil datang belakangan / siswa di podium berganti → perbarui emblem tanpa membuat ulang adegan
  useEffect(() => { if (ctl.current) [1, 2, 3].forEach(r => ctl.current.setFoto(r, peserta[r].foto, peserta[r].ini)); }, [kunciFoto]); // eslint-disable-line react-hooks/exhaustive-deps
  const label = `Tiga teratas: ${[...urut].sort((a, b) => a.place - b.place).map(({ s2, place }) => `juara ${place} ${getFirstName(s2.nama)}, ${fmt(s2.poin)} poin`).join("; ")}`;
  if (gagal) return (<>
    <h2 className="rk4-h">Tiga teratas</h2>
    <div className="rk4-top3" aria-label={label}>
      {urut.map(({ s2, place }) => (
        <div key={s2.id} className={`rk4-t p${place}${s2.id === meId ? " me" : ""}`}>
          <span className="rk4-medali">{place}</span>
          <UserAvatar userId={s2.id} name={s2.nama} size={place === 1 ? "lg" : "md"} store={store} />
          <b>{getFirstName(s2.nama)}{s2.id === meId ? " (kamu)" : ""}</b>
          <span>{fmt(s2.poin)}</span>
        </div>
      ))}
    </div>
  </>);
  return (
    <section className="rk4-podium" aria-label={label}>
      <div className="rk4-podium-h" aria-hidden="true">Tiga teratas<span>SEMESTER INI</span></div>
      <div className="rk4-panggung">
        <canvas ref={ref} onClick={() => ctl.current?.replay()} aria-hidden="true" />
        {/* Nama sengaja TIDAK ditumpuk di atas kanvas: Safari iPhone bisa menyembunyikan HTML yang menimpa kanvas WebGL. */}
        <div className="rk4-nama" aria-hidden="true">
          {urut.map(({ s2, place }) => (
            <div key={s2.id} className={`rk4-label p${place}${s2.id === meId ? " me" : ""}`} style={{ left: `${pos[place].x}%` }}>
              <b>{getFirstName(s2.nama)}{s2.id === meId ? " (kamu)" : ""}</b>
              <span>{fmt(s2.poin)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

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
  return (
    <div className="sw">
      <Page size="mid">
        <header className="ps2-judul"><h1>Ranking</h1><p>Poin yang terkumpul selama {store.getSeason && store.getSeason().nomor > 1 ? `Season ${store.getSeason().nomor}` : "semester ini"} · {kelasLabel}</p></header>
        {isGuru && (
          <div className="rk-bar">
            <Tabs items={[{ value: "VII", label: "Kelas VII" }, { value: "VIII", label: "Kelas VIII" }]} value={tab} onChange={setTab} />
            <Button variant="outline" size="sm" disabled={saving} onClick={simpan}><I n="refresh" s={12} /> {saving ? "Menyimpan..." : "Simpan snapshot"}</Button>
          </div>
        )}

        {lb.length === 0 ? (
          <Card center><div className="ui-empty"><I n="trophy" s={28} /><div className="ui-title">Belum ada ranking</div><p className="ui-text">Ranking muncul setelah siswa menyelesaikan tugas pertama.</p></div></Card>
        ) : (<>
          {my && (
            <section className="rk4-pos" aria-label="Posisimu">
              <span className="rk4-ey">POSISIMU</span>
              <div className="rk4-pos-row">
                <b className="rk4-rank">#{my.rank}</b><span className="rk4-dari">dari {lb.length}</span>
                <span className="rk4-poin"><b>{fmt(my.poin)}</b><small>poin</small></span>
              </div>
              <p>{above ? <>Kurang <b>{fmt(Math.max(1, (above.poin || 0) - (my.poin || 0) + 1))} poin</b> untuk menyalip {getFirstName(above.nama)} di #{above.rank}.</> : "Kamu di posisi teratas. Pertahankan!"}</p>
              <div className="rk4-bar"><i style={{ width: `${above && above.poin ? Math.max(4, Math.min(100, Math.round((my.poin || 0) / above.poin * 100))) : 100}%` }} /></div>
            </section>
          )}

          {podium.length === 3 && <PodiumBox podium={podium} meId={meId} store={store} />}

          <section className="rk2-list" aria-label={`Ranking ${kelasLabel}`}>
            {daftar.map(s2 => <Baris key={s2.id} s={s2} me={s2.id === meId} move={move(s2.id)} store={store} />)}
            {my && my.rank > 10 && (<>
              <div className="rk-gap">Di sekitarmu</div>
              {lb.slice(Math.max(0, myIdx - 2), Math.min(lb.length, myIdx + 3)).map(s2 => <Baris key={s2.id} s={s2} me={s2.id === meId} move={move(s2.id)} store={store} />)}
            </>)}
          </section>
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
      </Page>
    </div>
  );
}
