// Astrolab Classroom
// © 2026 M. Hasanul Fatta
// Berkas ini memegang data (useStore, Firebase Realtime Database + Authentication), notifikasi, dan pintu masuk.
// Semua layarnya ada di src/a6, hitungan murninya di src/utils.

import { useState, useEffect, useRef, useCallback, useMemo, Component } from "react";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, get, push, onValue, remove, update, onDisconnect, serverTimestamp, query, orderByChild, equalTo } from "firebase/database";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";
import { fmtDl, getPeriodeAktif, getPeriodeSeasonBerakhir, withTimeout, genSiswaId, getFirstName, genPassword } from './utils/helpers';
import { ALL_BADGES, getLevel, TIERS } from './utils/level';
import { hitungRekapKelas } from './utils/rekap-hitung';
import { useUjianStore } from './utils/ujian-store';
import { useAbsensiStore } from './utils/absensi-store';
import { useLabStore } from './utils/lab-store';
import { useOrtuGuru } from './utils/ortu-store';
import { rataTugas, semesterTerbit, tugasSemester as saringSemester } from './utils/tugas';
import { kunciLatihan, rencanaGantiBab } from './utils/bab';
import { disembunyikan, mapelDihapus, mapelJenjang, pasangKelas } from './utils/kelas';
import './a6/gaya.css';
import './a6/isi.css';
import { useJejak } from './a6/rangka';
import { adalahTab } from './a6/peta';
import { Gerhana, Gangguan, Masuk, Pembuka } from './a6/masuk';
import { muatSetelan } from './a6/setelan';
muatSetelan();

// ─── FIREBASE CONFIG ───
const firebaseConfig = {
  apiKey: "AIzaSyDUUUr43q_GYT1IssuWYa_nPliKKOQPGlE",
  authDomain: "astrolab-classroom.firebaseapp.com",
  databaseURL: "https://astrolab-classroom-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "astrolab-classroom",
  storageBucket: "astrolab-classroom.firebasestorage.app",
  messagingSenderId: "21058860325",
  appId: "1:21058860325:web:ac720574480b80d8a996cc",
};
const firebaseApp = initializeApp(firebaseConfig);
const db = getDatabase(firebaseApp);
const auth = getAuth(firebaseApp);


// ─── GURU UID (hardcoded, immutable) ───
const GURU_UID = "bSfqRHsI3iadcjX56cShfDiuupq1";

// ─── PUSH NOTIFICATIONS CONFIG ───
const VAPID_PUBLIC_KEY = "BEKTYIbd96h0tCNRDopDKXWh-ttfi65lb7bQKiVTzqww9GV4Tp2mN1udMjZHMViAGhGBcoCYgcv8HG1lo7cVlyw";

function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = atob(base64);
  return Uint8Array.from(rawData, (c) => c.charCodeAt(0));
}

async function callPush(action, payload) {
  try {
    const serverUrl = import.meta.env?.VITE_SERVER_URL || "https://astrolab-push-server.vercel.app";
    // Identitas pengirim = Firebase ID token pengguna yang login (bukan secret di dalam bundle)
    const token = auth.currentUser ? await auth.currentUser.getIdToken() : "";
    const res = await fetch(`${serverUrl}/api/push`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify({ action, payload }),
    });
    return await res.json();
  } catch (e) {
    console.warn("[Push]", action, "failed:", e.message);
    return { error: e.message };
  }
}

// ─── ONLINE PRESENCE ───
async function setOnline(userId) {
  const presRef = ref(db, `presence/${userId}`);
  await set(presRef, { online: true, lastSeen: serverTimestamp() });
  onDisconnect(presRef).set({ online: false, lastSeen: serverTimestamp() });
}
async function setOffline(userId) {
  try { await set(ref(db, `presence/${userId}`), { online: false, lastSeen: serverTimestamp() }); } catch {}
}

// ─── MATERI CACHE (IndexedDB) ───
// Cache materi pages di browser supaya gak download ulang dari Firebase
const _MCDB = "astrolab_mcache";
const _MCST = "pages";
function _openMC() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(_MCDB, 1);
    r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(_MCST)) r.result.createObjectStore(_MCST); };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
async function getMCache(id) {
  try {
    const d = await _openMC();
    return new Promise(res => {
      const tx = d.transaction(_MCST, "readonly");
      const req = tx.objectStore(_MCST).get(id);
      req.onsuccess = () => res(req.result || null);
      req.onerror = () => res(null);
    });
  } catch { return null; }
}
async function setMCache(id, pages) {
  try {
    const d = await _openMC();
    const tx = d.transaction(_MCST, "readwrite");
    tx.objectStore(_MCST).put({ pages, t: Date.now() }, id);
  } catch {}
}
async function delMCache(id) {
  try {
    const d = await _openMC();
    const tx = d.transaction(_MCST, "readwrite");
    tx.objectStore(_MCST).delete(id);
  } catch {}
}

// ─── STORE (Firebase) ───


function useStore() {
  const [tugas, setTugas] = useState([]);
  const [subs, setSubs] = useState([]);
  const subsLive = useRef([]); // salinan submissions terbaru di luar render (lihat statsLive)
  const [stats, setStats] = useState({});
  // Salinan stats terbaru di luar siklus render. Fungsi store yang dipanggil berturut-turut dalam satu
  // alur (mis. kumpulkan tugas → badge) memegang `stats` dari render lama; tanpa ini tulisan kedua
  // menimpa poin dari tulisan pertama. Listener Firebase memanggil callback secara sinkron untuk
  // tulisan lokal, jadi statsLive langsung terbarui begitu update() dipanggil.
  const statsLive = useRef({});
  // Firebase membatalkan pendengar SELAMANYA begitu ditolak, dan sebelum masuk semuanya ditolak. Jadi pendengar baru dipasang
  // sesudah ada akun yang masuk, dan dipasang ulang kalau akunnya berganti. Orang tua memakai data sendiri (utils/ortu-store.js).
  const [currentUser, setCurrentUser] = useState(null);
  const akun = currentUser && currentUser.role !== "ortu" ? currentUser : null, masuk = akun ? akun.uid || akun.id : null;
  const [fbAccounts, setFbAccounts] = useState([]), [fbGuru, setFbGuru] = useState(null);
  const [sisaOrtu, setSisaOrtu] = useState({}); // akun orang tua yang pembuatannya terputus di tengah jalan
  // Layar pertama menunggu data pokok datang supaya tidak sempat menulis "tidak ada tugas" yang keliru
  const datang = useRef({}), [siap, setSiap] = useState(false), loading = !!masuk && !siap;
  const tiba = k => { if (datang.current[k]) return; datang.current[k] = true; if (["tugas", "subs", "stats", "akun", "badges", "semester"].every(x => datang.current[x])) setSiap(true); };
  useEffect(() => {
    datang.current = {}; setSiap(false); if (!masuk) return;
    const t = setTimeout(() => setSiap(true), 20000);
    return () => clearTimeout(t);
  }, [masuk]);

  // Realtime listeners
  useEffect(() => {
    if (!masuk) return;
    const tugasRef = ref(db, "tugas");
    const subsRef = ref(db, "submissions");
    const statsRef = ref(db, "stats");
    const u1 = onValue(tugasRef, snap => {
      const data = snap.val();
      setTugas(data ? Object.entries(data).map(([id, v]) => ({ ...v, id })) : []);
      tiba("tugas");
    }, () => tiba("tugas"));
    const u2 = onValue(subsRef, snap => {
      const data = snap.val();
      const list = data ? Object.entries(data).map(([id, v]) => ({ ...v, id })) : [];
      subsLive.current = list;
      setSubs(list); tiba("subs");
    }, () => tiba("subs"));
    const u3 = onValue(statsRef, snap => {
      const v = snap.val() || {};
      statsLive.current = v; // dibaca getStats — lihat catatan di sana
      setStats(v); tiba("stats");
    }, () => tiba("stats"));
    return () => { u1(); u2(); u3(); };
  }, [masuk]);

  // TUGAS
  // Tugas yang diarsipkan (tugas tahun/semester lalu yang disimpan sebagai templat) disembunyikan dari
  // semua tampilan aktif: daftar siswa, nilai tugas Astrolab, streak, dashboard, laporan.
  // Tugas dan materi milik kelas atau mapel yang dihapus guru tidak ditampilkan, tapi tetap tersimpan (getTugasSemua, getMateriSemua)
  const tampil = x => !(currentUser?.role === "guru" ? disembunyikan : mapelDihapus)(x.jenjang, x.mapel);
  const getTugas = () => tugas.filter(t => !t.arsip && tampil(t));
  const getTugasArsip = () => tugas.filter(t => t.arsip);
  const getTugasSemua = () => tugas;
  // Arsipkan / kembalikan beberapa tugas sekaligus (atomik)
  const arsipkanTugas = async (ids, arsip = true) => {
    const patch = {};
    ids.forEach(id => { patch[`tugas/${id}/arsip`] = arsip ? true : null; patch[`tugas/${id}/arsipAt`] = arsip ? Date.now() : null; });
    if (Object.keys(patch).length) await update(ref(db), patch);
  };
  // Terbitkan ulang tugas dari arsip sebagai tugas BARU untuk kelas & periode sekarang.
  // Tugas personal dijadikan untuk seluruh kelas; submission lama tidak ikut.
  const terbitkanUlang = async (t, { judul, jenjang, deadline, scheduledAt = null }) => {
    const { id, createdAt, arsip, arsipAt, periode, status, scheduledAt: _s, assignedTo, ...rest } = t;
    const terjadwal = !!scheduledAt && new Date(scheduledAt).getTime() > Date.now();
    const newRef = push(ref(db, "tugas"));
    const data = JSON.parse(JSON.stringify({ ...rest, judul: judul || t.judul, jenjang: jenjang || t.jenjang, deadline,
      createdAt: new Date().toISOString(), periode: getActivePeriode(), status: terjadwal ? "scheduled" : "aktif",
      scheduledAt: terjadwal ? scheduledAt : null, dariArsip: id }));
    await set(newRef, data);
    return newRef.key;
  };
  const addTugas = async (t) => {
    const newRef = push(ref(db, "tugas"));
    const terjadwal = !!t.scheduledAt && new Date(t.scheduledAt).getTime() > Date.now();
    await set(newRef, { ...t, createdAt: new Date().toISOString(), status: terjadwal ? "scheduled" : "aktif", scheduledAt: terjadwal ? t.scheduledAt : null });
    // Push notification ke siswa (skip jika scheduled — belum aktif)
    if (!terjadwal) {
      try {
        let siswaIds;
        if (t.assignedTo && t.assignedTo.length > 0) {
          siswaIds = t.assignedTo;
        } else {
          siswaIds = getAllSiswa(t.jenjang || undefined).map(s => s.id);
        }
        if (siswaIds.length > 0) {
          const deadlineText = t.deadline ? ` (Deadline: ${t.deadline})` : "";
          callPush("sendBulk", {
            targetAccountIds: siswaIds,
            title: "Tugas Baru: " + (t.judul || "Tanpa Judul"),
            body: (t.jenjang || "") + deadlineText,
            tag: "tugas-" + newRef.key,
          });
        }
      } catch (e) { console.warn("[Push] tugas notify failed:", e.message); }
    }
  };
  const deleteTugas = async (id) => { await remove(ref(db, `tugas/${id}`)); };
  const updateTugas = async (id, patch) => { await update(ref(db, `tugas/${id}`), patch); };
  // Rubrik satu soal esai. Ditulis sempit ke soalnya saja, jadi tidak mengganggu siswa yang sedang mengerjakan.
  const simpanRubrik = async (tugasId, idx, soalId, rubrik) => {
    const t = [...tugas].find(x => x.id === tugasId), q = (Array.isArray(t?.soal) ? t.soal : Object.values(t?.soal || {}))[idx];
    if (!q || (soalId && q.id !== soalId)) throw new Error("Soalnya sudah berubah. Buka lagi layar ini.");
    await update(ref(db, `tugas/${tugasId}/soal/${idx}`), { rubrik: rubrik?.length ? rubrik.map(r => ({ teks: String(r.teks).trim(), poin: Number(r.poin) || 0 })) : null });
  };
  const duplicateTugas = async (t) => {
    const newRef = push(ref(db, "tugas"));
    // Salinan dibuat sebagai DRAF (status scheduled tanpa jadwal): tidak terlihat siswa sampai guru
    // mengedit & menyimpannya (atau klik "Terbitkan"). Dulu langsung aktif → siswa melihat "(Salinan)".
    const { id, createdAt, arsip, arsipAt, dariArsip, ...rest } = t;
    await set(newRef, JSON.parse(JSON.stringify({ ...rest, judul: `${t.judul} (Salinan)`, createdAt: new Date().toISOString(), status: "scheduled", scheduledAt: null, draf: true, periode: getActivePeriode() })));
  };

  // BANK SOAL
  // Bank Soal dihapus (Nov 2026): diganti Arsip Tugas per materi. Data lama di node "banksoal" tidak disentuh.

  // SUBMISSIONS
  const getSubs = () => subs;
  const addSub = async (s) => {
    // Deterministic key: {siswaId}_{tugasId} mencegah duplicate submission dari multi-device.
    // Kalau 2 device submit untuk tugas yang sama (offline lalu replay), Firebase last-write-wins
    // → cuma 1 entry yang persist. Combined dengan hasSub guard di doSubmit, ini cover edge case
    // konkuren tanpa butuh migration data lama (yang masih pakai push-key).
    if (s.siswaId && s.tugasId) {
      await set(ref(db, `submissions/${s.siswaId}_${s.tugasId}`), { ...s, submittedAt: new Date().toISOString() });
    } else {
      // Fallback ke push-key kalau siswaId/tugasId hilang (shouldn't happen, but safe)
      const newRef = push(ref(db, "submissions"));
      await set(newRef, { ...s, submittedAt: new Date().toISOString() });
    }
    // Push notification to guru (fire-and-forget)
    const siswa = getAllAccounts().find(a => a.id === s.siswaId);
    const siswaName = siswa?.namaDisplay || siswa?.nama || s.siswaId;
    const t = tugas.find(x => x.id === s.tugasId);
    const tugasJudul = t?.judul || "Tugas";
    const guruId = fbGuru?.id || "fata";
    callPush("send", { targetAccountId: guruId, title: `${siswaName} mengumpulkan tugas`, body: tugasJudul, tag: `sub-${s.tugasId}` }).catch(() => {});
  };
  // Kumpulkan tugas secara ATOMIK: submission + stats siswa dalam satu multi-path update.
  // Cek server dulu supaya klik ulang setelah timeout tidak menambah poin dua kali.
  const kumpulkanTugas = async (s, { perfect = false, badges = [] } = {}) => {
    const key = `${s.siswaId}_${s.tugasId}`;
    const ada = await get(ref(db, `submissions/${key}`));
    if (ada.exists()) throw new Error("SUDAH_TERKUMPUL");
    const st = getStats(s.siswaId);
    const now = Date.now();
    const newPoin = (st.poin || 0) + (s.poinDapat || 0);
    const newNilai = [...(st.nilaiList || []), s.nilai];
    const p = `stats/${s.siswaId}`;
    // Badge otomatis ditulis bersama submission. Dulu awardBadge dipanggil terpisah sesudahnya dengan
    // stats lama → poin tugas tertimpa (siswa kehilangan poin tugas setiap kali dapat badge).
    const punya = badgesData[s.siswaId] || {};
    const badgeBaru = [...new Set(badges)].filter(b => !punya[b]);
    const riwayat = [...(st.poinHistory || []), { minggu: (st.poinHistory || []).length + 1, poin: newPoin, ts: now, reason: "tugas", tugasId: s.tugasId }];
    let poinAkhir = newPoin;
    // Season 2+: tugas pertama di season ini mengaktifkan poin semua badge bawaan ke poin ranking.
    // Jumlah yang sama dikurangi dari xpBawaan, jadi EXP/level tidak dobel.
    let xpAkhir = Number(st.xpBawaan) || 0, aktifkanBadge = false;
    if (season.nomor > 1 && st.badgeAktifSeason !== season.nomor) {
      const bonus = (st.badgeBawaan || []).reduce((n, b) => n + (ALL_BADGES.find(x => x.id === b)?.poin || 0), 0);
      aktifkanBadge = true;
      if (bonus > 0) {
        poinAkhir += bonus; xpAkhir = Math.max(0, xpAkhir - bonus);
        riwayat.push({ minggu: riwayat.length + 1, poin: poinAkhir, ts: now, reason: "badge-aktif", delta: bonus });
      }
    }
    badgeBaru.forEach(b => {
      const bp = ALL_BADGES.find(x => x.id === b)?.poin || 0;
      if (bp > 0) { poinAkhir += bp; riwayat.push({ minggu: riwayat.length + 1, poin: poinAkhir, ts: now, reason: "badge", badgeId: b, delta: bp }); }
    });
    // JSON round-trip: buang `undefined` (Firebase menolak seluruh tulisan kalau ada satu saja)
    const bersih = JSON.parse(JSON.stringify({ ...s, submittedAt: new Date(now).toISOString() }));
    const patch = {
      [`submissions/${key}`]: bersih,
      [`${p}/poin`]: poinAkhir,
      [`${p}/poinHistory`]: riwayat,
      [`${p}/tugasSelesai`]: (st.tugasSelesai || 0) + 1,
      [`${p}/nilaiList`]: newNilai,
      [`${p}/nilaiRata`]: Math.round(newNilai.reduce((a, b) => a + b, 0) / newNilai.length),
      [`${p}/streak`]: s.ontime ? (st.streak || 0) + 1 : 0,
    };
    if (perfect) patch[`${p}/perfectCount`] = (st.perfectCount || 0) + 1;
    if (aktifkanBadge) { patch[`${p}/badgeAktifSeason`] = season.nomor; patch[`${p}/xpBawaan`] = xpAkhir; }
    badgeBaru.forEach(b => { patch[`badges/${s.siswaId}/${b}`] = true; });
    await update(ref(db), patch);
    const siswa = getAllAccounts().find(a => a.id === s.siswaId);
    const t = tugas.find(x => x.id === s.tugasId);
    callPush("send", { targetAccountId: fbGuru?.id || "fata", title: `${siswa?.namaDisplay || siswa?.nama || s.siswaId} mengumpulkan tugas`, body: t?.judul || "Tugas", tag: `sub-${s.tugasId}` }).catch(() => {});
  };

  // ─── NILAI ESAI / REFLEKSI (manual guru) ───
  // items: [{ subId, soalId, origIdx }] — satu atau banyak jawaban (mis. jawaban identik dinilai sekaligus).
  // Rumus sama dengan NilaiEssayModal lama: esai dinilai → poin proporsional, nilai ≥ 60 dihitung benar;
  // penyebut = total butir saat siswa submit; batas nilai susulan & poin 20% latihan khusus tetap berlaku.
  // Semua submission + stats yang terdampak ditulis dalam SATU multi-path update.
  // ekstra.rubrikOk: nomor butir rubrik yang terpenuhi (opsional), supaya siswa melihat dari mana nilainya datang
  const nilaiJawabanManual = async (items, nilai, komentar = "", ekstra = {}) => {
    const v = Number(nilai);
    if (!Number.isFinite(v) || v < 0 || v > 100) throw new Error("Nilai harus 0–100");
    const bySub = {};
    items.forEach(it => { (bySub[it.subId] = bySub[it.subId] || []).push(it); });
    const live = subsLive.current.length ? subsLive.current : subs;
    const patch = {};
    const now = Date.now();
    Object.entries(bySub).forEach(([subId, its]) => {
      const sub = live.find(x => x.id === subId);
      if (!sub) throw new Error("Submission tidak ditemukan");
      const t = tugas.find(x => x.id === sub.tugasId) || {};
      const kena = r => its.some(it => (it.soalId ? r.soalId === it.soalId : (!r.soalId && r.origIdx === it.origIdx)));
      const results = (sub.soalResults || []).map(r => (kena(r) && r.statusNilai ? { ...r, statusNilai: "dinilai", nilaiEssay: v, komentarGuru: komentar || "", rubrikOk: Array.isArray(ekstra.rubrikOk) ? ekstra.rubrikOk : null } : r));
      let poin = 0, benar = 0;
      results.forEach(r => {
        if (r.correct === true) { poin += Number(r.poinSoal) || 0; benar++; }
        else if (r.statusNilai === "dinilai") { poin += Math.round((r.nilaiEssay / 100) * (Number(r.poinSoal) || 0)); if (r.nilaiEssay >= 60) benar++; }
      });
      const totalSoal = sub.total || (t.soal || []).length || 1;
      let nilaiBaru = Math.round((benar / totalSoal) * 100);
      const sus = getSusulan(sub.tugasId, sub.siswaId);
      if (sus && typeof sus.nilaiMaks === "number" && nilaiBaru > sus.nilaiMaks) {
        const rasio = nilaiBaru > 0 ? sus.nilaiMaks / nilaiBaru : 0;
        poin = Math.round(poin * rasio); nilaiBaru = sus.nilaiMaks;
      }
      if (t.graded === false) poin = Math.round(poin * 0.2);
      const sp = `submissions/${subId}`;
      Object.assign(patch, { [`${sp}/soalResults`]: JSON.parse(JSON.stringify(results)), [`${sp}/nilai`]: nilaiBaru, [`${sp}/poinDapat`]: poin, [`${sp}/correctCount`]: benar });
      const st = getStats(sub.siswaId);
      const selisih = poin - (Number(sub.poinDapat) || 0);
      const { nilaiList, nilaiRata } = recomputeNilaiStats(sub.siswaId, { subId, nilai: nilaiBaru });
      const tp = `stats/${sub.siswaId}`;
      Object.assign(patch, { [`${tp}/nilaiList`]: nilaiList, [`${tp}/nilaiRata`]: nilaiRata });
      if (selisih !== 0 && subLama(sub)) {
        patch[`${tp}/xpBawaan`] = Math.max(0, (st.xpBawaan || 0) + selisih);
      } else if (selisih !== 0) {
        const poinBaru = Math.max(0, (st.poin || 0) + selisih);
        patch[`${tp}/poin`] = poinBaru;
        patch[`${tp}/poinHistory`] = [...(st.poinHistory || []), { minggu: (st.poinHistory || []).length + 1, poin: poinBaru, ts: now, reason: "nilai-esai", tugasId: sub.tugasId, delta: selisih }];
      }
    });
    if (Object.keys(patch).length) await update(ref(db), patch);
  };

  // ─── AUDIT POIN GANDA (bug soal-hantu, Nov 2026) ───
  // Gejala: stats bertambah (poin, streak, tugasSelesai, nilaiList) tanpa submission.
  // Kandidat = entri poinHistory tanpa label, sejak tanggal `sejakMs`, yang tidak punya submission
  // siswa itu dalam ±2 menit. Jumlah yang dicentang otomatis = kelebihan tugasSelesai vs submission.
  // Guru tetap meninjau: badge manual juga entri tanpa label, jadi jangan diperbaiki membabi buta.
  const auditPoinGanda = (sejakMs = 0) => {
    const hasil = [];
    Object.entries(stats || {}).forEach(([sid, st]) => {
      const akun = getAllAccounts().find(a => a.id === sid);
      if (!akun || akun.role === "guru") return;
      const mine = subs.filter(x => x.siswaId === sid);
      const waktuSub = mine.map(x => new Date(x.submittedAt).getTime()).filter(Number.isFinite);
      const hist = st.poinHistory || [];
      const kandidat = [];
      hist.forEach((e, i) => {
        if (!e || e.reason || !e.ts || e.ts < sejakMs) return;
        const delta = (e.poin || 0) - (i > 0 ? (hist[i - 1]?.poin || 0) : 0);
        if (waktuSub.some(w => Math.abs(w - e.ts) <= 120000)) return;
        kandidat.push({ i, ts: e.ts, delta });
      });
      const lebih = Math.max(0, (st.tugasSelesai || 0) - mine.length);
      // Nilai > 100: submission dinilai dengan soal lama (layar siswa masih memegang soal yang sudah dihapus)
      const nilaiAneh = mine.filter(x => typeof x.nilai === "number" && x.nilai > 100);
      if ((lebih > 0 && kandidat.length) || nilaiAneh.length) {
        const otomatis = new Set(kandidat.slice().sort((a, b) => b.ts - a.ts).slice(0, lebih).map(k => k.i));
        hasil.push({ siswaId: sid, nama: akun.nama || sid, jenjang: akun.jenjang, poin: st.poin || 0, streak: st.streak || 0,
          tugasSelesai: st.tugasSelesai || 0, jumlahSub: mine.length, lebih,
          kandidat: kandidat.map(k => ({ ...k, pilih: otomatis.has(k.i) })), nilaiAneh });
      }
    });
    return hasil.sort((a, b) => b.lebih - a.lebih);
  };
  // Hapus entri hantu terpilih: poin dikurangi total delta, entri dibuang dari poinHistory (entri
  // sesudahnya digeser), tugasSelesai & streak dikurangi sejumlah entri, nilaiList dibangun ulang dari submission.
  const perbaikiPoinGanda = async (siswaId, indeks) => {
    const st = getStats(siswaId);
    const hist = st.poinHistory || [];
    const buang = new Set(indeks);
    if (!buang.size) return;
    let geser = 0, n = 0;
    const baru = [];
    hist.forEach((e, i) => {
      const delta = (e.poin || 0) - (i > 0 ? (hist[i - 1]?.poin || 0) : 0);
      if (buang.has(i)) { geser += delta; n++; return; }
      baru.push({ ...e, poin: (e.poin || 0) - geser, minggu: baru.length + 1 });
    });
    const { nilaiList, nilaiRata } = recomputeNilaiStats(siswaId);
    await update(ref(db, `stats/${siswaId}`), {
      poin: Math.max(0, (st.poin || 0) - geser),
      poinHistory: baru,
      tugasSelesai: Math.max(0, (st.tugasSelesai || 0) - n),
      streak: Math.max(0, (st.streak || 0) - n),
      nilaiList, nilaiRata,
    });
    return { poin: geser, entri: n };
  };

  const hasSub = (sid, tid) => subs.some(s => s.siswaId === sid && s.tugasId === tid);
  const getSubBy = (sid, tid) => subs.find(s => s.siswaId === sid && s.tugasId === tid);

  // STATS
  const getStats = (sid) => statsLive.current[sid] || stats[sid] || { poin: 0, poinHistory: [], tugasSelesai: 0, nilaiList: [], nilaiRata: 0, streak: 0, streakResetFor: {} };
  // Pilihan siswa soal apa yang terlihat teman sekelas. Hanya yang dimatikan yang ditulis.
  const simpanPrivasi = (sid, kunci, nyala) => set(ref(db, `stats/${sid}/privasi/${kunci}`), nyala ? null : false);
  const updateStats = async (sid, nilai, poinDapat, ontime = true) => {
    const s = getStats(sid);
    const newPoin = s.poin + poinDapat;
    const now = Date.now();
    const newHistory = [...(s.poinHistory || []), { minggu: (s.poinHistory || []).length + 1, poin: newPoin, ts: now }];
    const newNilai = [...(s.nilaiList || []), nilai];
    const nilaiRata = Math.round(newNilai.reduce((a, b) => a + b, 0) / newNilai.length);
    // STREAK: naik kalau ontime, reset kalau telat
    const newStreak = ontime ? (s.streak || 0) + 1 : 0;
    await update(ref(db, `stats/${sid}`), {
      poin: newPoin,
      poinHistory: newHistory,
      tugasSelesai: (s.tugasSelesai || 0) + 1,
      nilaiList: newNilai,
      nilaiRata,
      streak: newStreak,
    });
  };
  // Reset streak siswa kalau kelewat deadline (dipanggil saat siswa buka dashboard).
  //
  // PENTING: tugas yang terlewat TIDAK PERNAH hilang dari daftar "lewat deadline & belum dikerjakan".
  // Versi lama cuma cek `streak > 0` lalu reset, jadi begitu siswa melewatkan SATU tugas, kondisinya
  // permanen true — setiap kali dia buka Beranda streak-nya dibalikin ke 0 lagi, selamanya. Praktis
  // siswa itu gak akan pernah bisa bangun streak lagi seumur semester.
  //
  // Fix: catat tugas yang sudah "menghukum" siswa di stats.streakResetFor = { [tugasId]: true }.
  // Satu tugas cuma boleh reset streak SEKALI. Tugas yang sudah tercatat di-skip di kunjungan berikutnya.
  //
  // Penandaan tetap dilakukan walau streak sudah 0, supaya tugas itu gak "menabung hukuman" dan
  // baru meledak nanti pas siswa sudah membangun streak baru.
  const resetStreakIfMissed = async (sid, missedTugasIds = []) => {
    if (!missedTugasIds.length) return;
    const s = getStats(sid);
    const sudahDihitung = s.streakResetFor || {};
    const baru = missedTugasIds.filter(tid => tid && !sudahDihitung[tid]);
    if (baru.length === 0) return; // semua tugas terlewat sudah pernah diproses — jangan reset lagi

    // Multi-path update: tandai semua tugas baru sekaligus + reset streak dalam satu write.
    const patch = {};
    baru.forEach(tid => { patch[`streakResetFor/${tid}`] = true; });
    if ((s.streak || 0) > 0) patch.streak = 0;
    await update(ref(db, `stats/${sid}`), patch);
  };

  // Rebuild nilaiList & nilaiRata siswa dari SELURUH submission-nya.
  // Source of truth = submissions, bukan akumulasi incremental yang gampang melenceng.
  // `override` dipakai kalau pemanggil baru saja menulis nilai baru untuk 1 submission dan
  // state lokal `subs` belum ter-sync dari listener Firebase.
  const recomputeNilaiStats = (siswaId, override = null) => {
    const list = subs
      .filter(s => s.siswaId === siswaId)
      .map(s => (override && s.id === override.subId ? { ...s, nilai: override.nilai } : s))
      .filter(s => typeof s.nilai === "number")
      .map(s => s.nilai);
    const rata = list.length ? Math.round(list.reduce((a, b) => a + b, 0) / list.length) : 0;
    return { nilaiList: list, nilaiRata: rata };
  };

  // ─── INTERVENSI NILAI (guru only) ───
  // Guru ubah nilai submission siswa. Auto-recompute poin di submission + stats siswa.
  // Kalau nilai baru = 0 (misal kecurangan), streak siswa auto-reset.
  // Kalau nilai naik dari failing (< 60) ke passing, streak TIDAK dipulihkan (waktu udah lewat).
  // Simpan history intervensi di submission.riwayatIntervensi[] untuk audit trail.
  const updateSubmissionNilai = async (subId, nilaiBaru, alasan) => {
    const sub = subs.find(s => s.id === subId);
    if (!sub) throw new Error("Submission tidak ditemukan");
    if (nilaiBaru < 0 || nilaiBaru > 100) throw new Error("Nilai harus 0-100");
    if (!alasan || alasan.trim().length < 10) throw new Error("Alasan minimal 10 karakter");

    const t = tugas.find(t => t.id === sub.tugasId);
    if (!t) throw new Error("Tugas tidak ditemukan");

    // Hitung poin baru proporsional: nilai baru × total poin tugas / 100
    const totalPoinTugas = (t.soal || []).reduce((sum, s) => sum + (Number(s.poin) || 10), 0);
    const nilaiLama = sub.nilai;
    const poinLama = sub.poinDapat || 0;
    let poinBaru = Math.round((nilaiBaru / 100) * totalPoinTugas);
    // Latihan Khusus (graded: false): poin 20% — konsisten dengan doSubmit & saveResultUpdate
    if (t.graded === false) {
      poinBaru = Math.round(poinBaru * 0.2);
    }
    const deltaPoin = poinBaru - poinLama;

    // Update submission — set nilai baru, poin baru, append ke riwayatIntervensi
    const now = Date.now();
    const riwayatBaru = [
      ...(sub.riwayatIntervensi || []),
      {
        nilaiSebelum: nilaiLama,
        nilaiSetelah: nilaiBaru,
        poinSebelum: poinLama,
        poinSetelah: poinBaru,
        alasan: alasan.trim(),
        updatedAt: now,
      },
    ];
    // Update stats siswa — adjust total poin & recompute nilaiList/nilaiRata
    const st = getStats(sub.siswaId);
    const lama = subLama(sub);
    const newPoin = lama ? (st.poin || 0) : Math.max(0, (st.poin || 0) + deltaPoin);
    const { nilaiList: newNilaiList, nilaiRata: newNilaiRata } =
      recomputeNilaiStats(sub.siswaId, { subId, nilai: nilaiBaru });

    // Atomik: submission + stats dalam satu tulisan (dulu dua — nilai bisa berubah tanpa poinnya)
    const sp = `stats/${sub.siswaId}`;
    const patch = {
      [`submissions/${subId}/nilai`]: nilaiBaru,
      [`submissions/${subId}/poinDapat`]: poinBaru,
      [`submissions/${subId}/riwayatIntervensi`]: riwayatBaru,
      [`${sp}/poin`]: newPoin,
      [`${sp}/nilaiList`]: newNilaiList,
      [`${sp}/nilaiRata`]: newNilaiRata,
    };
    if (lama && deltaPoin !== 0) patch[`${sp}/xpBawaan`] = Math.max(0, (st.xpBawaan || 0) + deltaPoin);
    if (deltaPoin !== 0 && !lama) patch[`${sp}/poinHistory`] = [...(st.poinHistory || []), { minggu: (st.poinHistory || []).length + 1, poin: newPoin, ts: now, reason: "koreksi-nilai", tugasId: sub.tugasId, delta: deltaPoin }];
    // Kalau nilai baru = 0, reset streak (asumsi kecurangan)
    if (nilaiBaru === 0) patch[`${sp}/streak`] = 0;
    await update(ref(db), patch);

    return { deltaPoin, poinBaru, nilaiLama, nilaiBaru };
  };

  const [messages, setMessages] = useState({});

  // Guru membaca semua percakapan. Siswa hanya mendengar percakapannya sendiri (dengan guru dan tiap teman sekelas),
  // jadi pesan dan foto milik orang lain tidak pernah ikut terunduh ke HP-nya.
  const lawanBicara = currentUser?.role === "siswa" ? [fbGuru?.id || "fata", ...fbAccounts.filter(a => a.role === "siswa" && a.jenjang === currentUser.jenjang && a.id !== currentUser.id).map(a => a.id)].sort().join() : "";
  const utas = useRef({ lepas: {}, tunggu: {}, t: null });
  useEffect(() => { // akun berganti: mulai dari kosong
    const U = utas.current;
    return () => { Object.values(U.lepas).forEach(f => f()); U.lepas = {}; U.tunggu = {}; clearTimeout(U.t); setMessages({}); };
  }, [masuk]);
  useEffect(() => {
    if (!masuk) return;
    if (currentUser.role === "guru") return onValue(ref(db, "messages"), snap => setMessages(snap.val() || {}), () => setMessages({}));
    const U = utas.current, mau = new Set(lawanBicara.split(",").filter(Boolean).map(id => getThreadId(currentUser.id, id)));
    Object.keys(U.lepas).forEach(tid => { if (!mau.has(tid)) { U.lepas[tid](); delete U.lepas[tid]; } });
    mau.forEach(tid => {
      if (U.lepas[tid]) return;
      // Puluhan percakapan datang hampir bersamaan: dikumpulkan dulu supaya layar cukup digambar sekali
      U.lepas[tid] = onValue(ref(db, `messages/${tid}`), snap => { U.tunggu[tid] = snap.val(); clearTimeout(U.t); U.t = setTimeout(() => { const B = U.tunggu; U.tunggu = {}; setMessages(m => { const n = { ...m }; Object.entries(B).forEach(([k, v]) => { if (v) n[k] = v; else delete n[k]; }); return n; }); }, 40); }, () => {});
    });
  }, [masuk, lawanBicara]);

  // CHAT — threadId = sorted pair of IDs e.g. "akhdan__fata"
  const getThreadId = (id1, id2) => [id1, id2].sort().join("__");
  const getThread = (id1, id2) => {
    const tid = getThreadId(id1, id2);
    const raw = messages[tid] || {};
    return Object.entries(raw).map(([k, v]) => ({ ...v, key: k })).sort((a, b) => a.ts - b.ts);
  };
  const sendMessage = async (fromId, toId, text, opts = {}) => {
    if (!text.trim() && !opts.imageData) return;
    const tid = getThreadId(fromId, toId);
    const newRef = push(ref(db, `messages/${tid}`));
    const msg = { fromId, toId, text: text.trim(), ts: Date.now() };
    if (opts.type) msg.type = opts.type;
    if (opts.meta) msg.meta = opts.meta;
    if (opts.imageData) msg.imageData = opts.imageData;
    await set(newRef, msg);
    // Push notification to recipient (fire-and-forget)
    const sender = getAllAccounts().find(a => a.id === fromId) || (fbGuru?.id === fromId ? fbGuru : null);
    const senderName = sender?.namaDisplay || sender?.nama || fromId;
    const preview = opts.type === "image" ? "📷 Foto" : (text.trim().length > 80 ? text.trim().slice(0, 80) + "..." : text.trim());
    callPush("send", { targetAccountId: toId, title: `Pesan dari ${senderName}`, body: preview, tag: `msg-${tid}` }).catch(() => {});
  };
  const getUnreadCount = (myId) => {
    let count = 0;
    Object.values(messages).forEach(thread => {
      Object.values(thread).forEach(msg => {
        if (msg.toId === myId && !msg.read) count++;
      });
    });
    return count;
  };
  const markRead = async (id1, id2) => {
    const tid = getThreadId(id1, id2);
    const thread = messages[tid] || {};
    const updates = {};
    Object.entries(thread).forEach(([k, msg]) => {
      if (msg.toId === id1 && !msg.read) updates[`messages/${tid}/${k}/read`] = true;
    });
    if (Object.keys(updates).length > 0) await update(ref(db), updates);
  };
  // Reaksi dari penerima pesan. Rules mengizinkan penerima mengubah pesannya selama isi dan pengirimnya tetap.
  const reaksiPesan = (id1, id2, key, reaksi) => set(ref(db, `messages/${getThreadId(id1, id2)}/${key}/reaksi`), reaksi || null);
  const getContacts = (myId, myJenjang, myRole) => {
    const allSiswa = getAllAccounts().filter(a => a.role === "siswa");
    const guru = fbGuru || { id: "fata", uid: GURU_UID, role: "guru", nama: "M. Hasanul Fatta", namaDisplay: "Pak Fatta", mapel: "IPA & Informatika" };
    if (myRole === "guru") return [...allSiswa, ...ortuStore.kontakOrtu()];
    // Siswa bisa chat ke guru + sesama siswa sekelas
    const sekelas = allSiswa.filter(a => a.id !== myId && a.jenjang === myJenjang);
    return [guru, ...sekelas];
  };
  const getLastMsg = (id1, id2) => {
    const thread = getThread(id1, id2);
    return thread[thread.length - 1] || null;
  };

  // BROADCAST
  const [broadcasts, setBroadcasts] = useState([]);
  useEffect(() => {
    if (!masuk) return;
    const bcRef = ref(db, "broadcasts");
    const u5 = onValue(bcRef, snap => {
      const data = snap.val();
      const now = Date.now();
      // Filter yang belum expired
      const list = data ? Object.entries(data)
        .map(([id, v]) => ({ ...v, id }))
        .filter(b => b.expiresAt > now)
        : [];
      setBroadcasts(list.sort((a, b) => b.createdAt - a.createdAt));
    }, () => {});
    return () => u5();
  }, [masuk]);

  // Akun orang tua di satu jenjang, untuk pemberitahuan
  const idOrtuKelas = j => ortuStore.daftarOrtu().filter(o => j === "semua" || o.profil?.jenjang === j).map(o => o.akun.id);
  const addBroadcast = async (pesan, target, durasiHari) => {
    const now = Date.now();
    const newRef = push(ref(db, "broadcasts"));
    await set(newRef, { pesan, target, createdAt: now, expiresAt: now + durasiHari * 86400000, durasiHari });
    // Push notification ke siswa target
    try {
      const siswaIds = [...getAllSiswa(target === "semua" ? undefined : target).map(s => s.id), ...idOrtuKelas(target)];
      if (siswaIds.length > 0) {
        callPush("sendBulk", {
          targetAccountIds: siswaIds,
          title: "Pengumuman Baru",
          body: pesan.length > 100 ? pesan.slice(0, 97) + "..." : pesan,
          tag: "broadcast-" + newRef.key,
        });
      }
    } catch (e) { console.warn("[Push] broadcast notify failed:", e.message); }
  };
  const editBroadcast = async (id, pesan, target, durasiHari) => {
    const now = Date.now();
    await update(ref(db, `broadcasts/${id}`), { pesan, target, expiresAt: now + durasiHari * 86400000, durasiHari, editedAt: now });
  };
  const deleteBroadcast = async (id) => { await remove(ref(db, `broadcasts/${id}`)); };
  const getBroadcasts = (jenjang) => broadcasts.filter(b => b.target === "semua" || b.target === jenjang);
  const getAllBroadcasts = () => broadcasts;

  // ─── LAPORAN SISWA (semi-anonim, guru-only read) ───
  // Data model: { kategori, kategoriLain?, deskripsi, pelaporId, pelaporNama, jenjang, kelas, createdAt, status, catatanGuru? }
  // Rules Firebase: siswa cuma bisa CREATE (jenjang wajib "VII"), guru bisa read/write semua.
  // ASUMSI: semua siswa jenjang "VII" di sistem adalah VII-3 (kelas wali Fata).
  // TODO: refactor kalau sistem mulai support kelas granular (VII-1, VII-2, dst).
  const [reports, setReports] = useState([]);
  useEffect(() => {
    // Hanya guru yang boleh membaca /reports (rules)
    if (currentUser?.role !== "guru") { setReports([]); return; }
    const rRef = ref(db, "reports");
    const u7 = onValue(rRef, snap => {
      const data = snap.val();
      const list = data ? Object.entries(data).map(([id, v]) => ({ ...v, id })) : [];
      setReports(list.sort((a, b) => b.createdAt - a.createdAt));
    }, () => setReports([]));
    return () => u7();
  }, [currentUser?.role]);

  const addReport = async ({ kategori, kategoriLain, deskripsi, pelaporId, pelaporNama, jenjang }) => {
    const now = Date.now();
    const newRef = push(ref(db, "reports"));
    await set(newRef, {
      kategori,
      kategoriLain: kategoriLain || "",
      deskripsi,
      pelaporId,
      pelaporNama,
      jenjang,
      createdAt: now,
      status: "baru",
    });
  };
  const updateReportStatus = async (id, status, catatanGuru) => {
    await update(ref(db, `reports/${id}`), {
      status,
      catatanGuru: catatanGuru || "",
      updatedAt: Date.now(),
    });
  };
  const deleteReport = async (id) => { await remove(ref(db, `reports/${id}`)); };
  const getReports = () => reports;
  const getUnreadReportCount = () => reports.filter(r => r.status === "baru").length;

  // ─── NILAI AKHIR (komposit multi-komponen, per siswa per mapel per periode) ───
  // Data model per record: key = `${siswaId}_${mapel}_${jenjang}_${periode}` (periode = "Semester Ganjil 2026/2027")
  // Shape: {
  //   siswaId, mapel, jenjang, periode,
  //   sumatif: { "BAB 1: Metode Ilmiah": 80, "BAB 2: ...": 75 },   // dinamis, key = nama kolom
  //   kuis: { "1 Agt": 90, "5 Agt": 85 },                            // dinamis, key = tanggal/label
  //   uts: 85, uas: 88, portofolio: 90,                              // manual, 1 angka
  //   updatedAt
  // }
  // "Tugas Astrolab" (20%) TIDAK disimpan di record ini — selalu di-derive real-time dari
  // submissions siswa yang tugas.mapel match, supaya selalu sinkron tanpa perlu manual update.
  // PENTING: filter mapel STRICT — nilai IPA dan Informatika tidak boleh tercampur.
  // nilaiAkhir — guru only listener (siswa fetch langsung di RaporSiswa via get())
  const [nilaiAkhirData, setNilaiAkhirData] = useState({});
  useEffect(() => {
    if (currentUser?.role !== "guru") { setNilaiAkhirData({}); return; }
    const naRef = ref(db, "nilaiAkhir");
    const u8 = onValue(naRef, snap => {
      setNilaiAkhirData(snap.val() || {});
    }, () => {});
    return () => u8();
  }, [currentUser?.role]);

  function nilaiAkhirKey(siswaId, mapel, jenjang, periode) {
    return `${siswaId}_${mapel}_${jenjang}_${periode}`.replace(/[.#$/[\]]/g, "-");
  }

  // Ambil record mentah (atau default kosong) untuk 1 siswa.
  // Fallback: kalau periode "Semester X" gak ada data, cek juga "Tengah Semester X" (migrasi dari versi lama).
  const getNilaiAkhirRecord = (siswaId, mapel, jenjang, periode) => {
    const key = nilaiAkhirKey(siswaId, mapel, jenjang, periode);
    const rec = nilaiAkhirData[key];
    if (rec) return rec;
    // Fallback: cek "Tengah Semester" variant (data lama mungkin disimpan di sana)
    if (periode.startsWith("Semester ")) {
      const tsKey = nilaiAkhirKey(siswaId, mapel, jenjang, periode.replace("Semester ", "Tengah Semester "));
      const tsRec = nilaiAkhirData[tsKey];
      if (tsRec) return tsRec;
    }
    return { siswaId, mapel, jenjang, periode, sumatif: {}, kuis: {}, uts: null, uas: null, portofolio: null };
  };

  // ─── TINDAK LANJUT "Siswa perlu perhatian" (guru only) ───
  // tindakLanjut/{siswaId} = { ts, tipe: ["tren_turun", ...] } — siswa disembunyikan dari dashboard
  // sampai muncul pemicu yang belum pernah ditindaklanjuti. Rules: hanya guru yang bisa baca & tulis.
  const [tindakLanjut, setTindakLanjutData] = useState({});
  useEffect(() => {
    if (currentUser?.role !== "guru") { setTindakLanjutData({}); return; }
    const u = onValue(ref(db, "tindakLanjut"), snap => setTindakLanjutData(snap.val() || {}), () => setTindakLanjutData({}));
    return () => u();
  }, [currentUser?.role]);
  const getTindakLanjut = () => tindakLanjut;
  const setTindakLanjut = async (siswaId, tipe) => { await set(ref(db, `tindakLanjut/${siswaId}`), { ts: Date.now(), tipe: [...new Set(tipe)] }); };
  const hapusTindakLanjut = async (siswaId) => { await remove(ref(db, `tindakLanjut/${siswaId}`)); };
  // Catatan guru tentang satu siswa: tindakLanjut/_catatan/{siswaId}/{kunci} = { teks, t }. Hanya guru yang bisa membaca node ini.
  const getCatatan = siswaId => Object.entries(tindakLanjut._catatan?.[siswaId] || {}).map(([id, c]) => ({ ...c, id })).sort((a, b) => (b.t || 0) - (a.t || 0));
  const tambahCatatan = async (siswaId, teks) => { const r = push(ref(db, `tindakLanjut/_catatan/${siswaId}`)); await set(r, { teks: String(teks).trim().slice(0, 1000), t: Date.now() }); return r.key; };
  const hapusCatatan = async (siswaId, id) => { await remove(ref(db, `tindakLanjut/_catatan/${siswaId}/${id}`)); };

  // ─── AKSES REQUEST (siswa minta akses tugas yang sudah lewat deadline) ───
  // Key: `${tugasId}_${siswaId}`. Status: "pending" | "approved" | "rejected"
  const [aksesRequests, setAksesRequests] = useState({});
  useEffect(() => { // guru: semua permintaan; siswa: miliknya saja
    if (!masuk) { setAksesRequests({}); return; }
    const semua = ref(db, "aksesRequests");
    return onValue(currentUser.role === "guru" ? semua : query(semua, orderByChild("siswaId"), equalTo(currentUser.id)), snap => setAksesRequests(snap.val() || {}), () => {});
  }, [masuk]);

  const getAksesRequest = (tugasId, siswaId) => aksesRequests[`${tugasId}_${siswaId}`] || null;
  const getAksesPending = () => Object.values(aksesRequests || {}).filter(r => r && r.status === "pending");

  const requestAkses = async (tugasId, siswaId, siswaName, tugasJudul) => {
    const key = `${tugasId}_${siswaId}`;
    const guruId = fbGuru?.id || "fata";
    await set(ref(db, `aksesRequests/${key}`), {
      tugasId, siswaId, siswaName, tugasJudul,
      status: "pending", requestedAt: Date.now()
    });
    // Kirim system message ke guru
    const tid = getThreadId(siswaId, guruId);
    const msgRef = push(ref(db, `messages/${tid}`));
    await set(msgRef, {
      fromId: siswaId, toId: guruId,
      text: `Meminta akses susulan untuk tugas "${tugasJudul}"`,
      ts: Date.now(),
      type: "akses-request",
      meta: { tugasId, tugasJudul, siswaId, siswaName }
    });
    // Push notification ke guru
    callPush("send", {
      targetAccountId: guruId,
      title: `${siswaName} minta akses tugas`,
      body: tugasJudul,
      tag: `akses-${key}`
    }).catch(() => {});
  };

  const approveAkses = async (tugasId, siswaId, deadlineBaru, nilaiMaks = null) => {
    const key = `${tugasId}_${siswaId}`;
    const req = aksesRequests[key];
    if (!req) return;
    if (!deadlineBaru) throw new Error("Tanggal batas susulan wajib diisi");
    if (nilaiMaks !== null && (nilaiMaks < 1 || nilaiMaks > 100)) throw new Error("Nilai maksimal harus 1-100");
    // Atomik: status request + susulan dalam satu tulisan (dulu terpisah — request bisa "disetujui"
    // tapi susulannya gagal dibuat, siswa tetap terkunci)
    const now = Date.now();
    await update(ref(db), {
      [`aksesRequests/${key}/status`]: "approved",
      [`aksesRequests/${key}/respondedAt`]: now,
      [`susulan/${key}/tugasId`]: tugasId,
      [`susulan/${key}/siswaId`]: siswaId,
      [`susulan/${key}/deadlineBaru`]: deadlineBaru,
      [`susulan/${key}/alasan`]: "Permintaan akses disetujui",
      [`susulan/${key}/nilaiMaks`]: nilaiMaks === null ? null : Number(nilaiMaks),
      [`susulan/${key}/createdAt`]: now,
    });
    // Kirim confirmation message
    const guruId = fbGuru?.id || "fata";
    const tid = getThreadId(siswaId, guruId);
    const msgRef = push(ref(db, `messages/${tid}`));
    const capText = nilaiMaks ? ` (nilai maks: ${nilaiMaks})` : "";
    const dlText = new Date(deadlineBaru).toLocaleDateString("id-ID", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
    await set(msgRef, {
      fromId: guruId, toId: siswaId,
      text: `Akses diizinkan untuk tugas "${req.tugasJudul}". Deadline baru: ${dlText}${capText}.`,
      ts: Date.now(),
      type: "akses-response",
      meta: { tugasId, status: "approved" }
    });
    // Push notification ke siswa
    callPush("send", {
      targetAccountId: siswaId,
      title: "Akses Tugas Diizinkan!",
      body: `"${req.tugasJudul}" — deadline baru: ${dlText}`,
      tag: `akses-${key}`
    }).catch(() => {});
  };

  const rejectAkses = async (tugasId, siswaId) => {
    const key = `${tugasId}_${siswaId}`;
    const req = aksesRequests[key];
    if (!req) return;
    await update(ref(db, `aksesRequests/${key}`), { status: "rejected", respondedAt: Date.now() });
    // Kirim rejection message
    const guruId = fbGuru?.id || "fata";
    const tid = getThreadId(siswaId, guruId);
    const msgRef = push(ref(db, `messages/${tid}`));
    await set(msgRef, {
      fromId: guruId, toId: siswaId,
      text: `Permintaan akses untuk tugas "${req.tugasJudul}" ditolak.`,
      ts: Date.now(),
      type: "akses-response",
      meta: { tugasId, status: "rejected" }
    });
    callPush("send", {
      targetAccountId: siswaId,
      title: "Permintaan Akses Ditolak",
      body: `"${req.tugasJudul}"`,
      tag: `akses-${key}`
    }).catch(() => {});
  };

  // ─── SUSULAN (akses submit personal setelah deadline utama lewat) ───
  // Beda dari "Perpanjang" (class-wide, force majeure kayak mati lampu/bencana):
  // susulan cuma buka akses untuk 1 siswa tertentu (misal sakit/izin lomba), siswa lain tetap tertutup.
  // Key: `${tugasId}_${siswaId}`. Guru WAJIB set deadlineBaru + alasan.
  const [susulanData, setSusulanData] = useState({});
  useEffect(() => {
    if (!masuk) return;
    const suRef = ref(db, "susulan");
    const u9 = onValue(suRef, snap => setSusulanData(snap.val() || {}), () => {});
    return () => u9();
  }, [masuk]);

  const getSusulan = (tugasId, siswaId) => susulanData[`${tugasId}_${siswaId}`] || null;

  // Susulan dianggap AKTIF kalau ada record-nya DAN deadlineBaru masih di masa depan.
  // Kalau deadlineBaru juga udah lewat, susulan dianggap "sudah dipakai kesempatannya" (bukan aktif lagi).
  const isSusulanAktif = (tugasId, siswaId) => {
    const s = getSusulan(tugasId, siswaId);
    if (!s) return false;
    return new Date(s.deadlineBaru).getTime() > Date.now();
  };

  const addSusulan = async (tugasId, siswaId, deadlineBaru, alasan, nilaiMaks = null) => {
    if (!alasan || alasan.trim().length < 5) throw new Error("Alasan wajib diisi (minimal 5 karakter)");
    if (!deadlineBaru) throw new Error("Tanggal batas susulan wajib diisi");
    if (nilaiMaks !== null && (nilaiMaks < 1 || nilaiMaks > 100)) throw new Error("Nilai maksimal harus 1-100");
    const key = `${tugasId}_${siswaId}`;
    await update(ref(db, `susulan/${key}`), { tugasId, siswaId, deadlineBaru, alasan: alasan.trim(), nilaiMaks: nilaiMaks === null ? null : Number(nilaiMaks), createdAt: Date.now() });
  };
  const removeSusulan = async (tugasId, siswaId) => {
    await remove(ref(db, `susulan/${tugasId}_${siswaId}`));
  };

  // ═══ RESET SUBMISSION ═══
  // Hapus submission siswa untuk 1 tugas dan revert dampaknya di stats — supaya siswa bisa retake tugas yang sama dari nol.
  // Use case tipikal: siswa kena miskonsepsi fatal di attempt 1, guru kasih Latihan Khusus untuk address miskonsepsi,
  //   lalu buka kesempatan retake tugas asli. Nilai attempt 1 dianggap invalid (bukan cerminan pemahaman siswa).
  //
  // Yang dilakukan:
  //   1. Delete submission dari `submissions/{siswaId}_{tugasId}`
  //   2. Revert poin: kurangi stats.poin sebesar sub.poinDapat (floor 0), append entry poinHistory
  //   3. Revert nilai stats: hapus 1 occurrence sub.nilai dari nilaiList, recompute rata & tugasSelesai
  //   4. Kalau deadline utama sudah lewat: auto tambah susulan 72 jam untuk siswa ini supaya bisa retake
  //   5. Badge & streak: TIDAK di-revert (badge = milestone, streak berhubungan dgn ontime completion — bukan urusan reset)
  //
  // Atomik: semua langkah ditulis lewat satu multi-path update — masuk semua atau tidak sama sekali.
  const resetSubmission = async (tugasId, siswaId) => {
    // HATI-HATI: dua namespace ini pakai urutan key yang BERBEDA.
    //   submissions/{siswaId}_{tugasId}   (lihat addSub)
    //   susulan/{tugasId}_{siswaId}       (lihat getSusulan/addSusulan/removeSusulan)
    // Jangan pakai satu variabel untuk keduanya.
    const subKey = `${siswaId}_${tugasId}`;
    const susulanKey = `${tugasId}_${siswaId}`;
    const sub = subs.find(s => s.tugasId === tugasId && s.siswaId === siswaId);
    if (!sub) throw new Error("Submission tidak ditemukan.");

    const t = tugas.find(x => x.id === tugasId);
    const s = getStats(siswaId);

    // 1+2+3 ditulis dalam SATU multi-path update (dulu terpisah: submission bisa terhapus tanpa poinnya dikurangi)
    // 2. Revert stats
    const poinDapat = Number(sub.poinDapat) || 0;
    const nilaiLama = Number(sub.nilai) || 0;
    const lama = subLama(sub);
    const newPoin = lama ? (s.poin || 0) : Math.max(0, (s.poin || 0) - poinDapat);
    const now = Date.now();
    const newHistory = [
      ...(s.poinHistory || []),
      { minggu: (s.poinHistory || []).length + 1, poin: newPoin, ts: now, reason: "reset", tugasId },
    ];
    // Hapus 1 occurrence nilai lama dari nilaiList (first match)
    const nlIdx = (s.nilaiList || []).indexOf(nilaiLama);
    const newNilaiList = nlIdx >= 0
      ? [...(s.nilaiList || []).slice(0, nlIdx), ...(s.nilaiList || []).slice(nlIdx + 1)]
      : (s.nilaiList || []);
    const newRata = newNilaiList.length ? Math.round(newNilaiList.reduce((a, b) => a + b, 0) / newNilaiList.length) : 0;
    // STREAK: decrement 1 (min 0) — revert kontribusi attempt 1. Nanti retake akan naikin lagi via updateStats
    // kalau on-time, atau reset ke 0 kalau telat. Net effect: streak reflect "tugas ontime yang benar² terhitung".
    const newStreak = Math.max(0, (s.streak || 0) - 1);
    const sp = `stats/${siswaId}`;
    const patch = {
      [`submissions/${subKey}`]: null,
      ...(lama ? { [`${sp}/xpBawaan`]: Math.max(0, (s.xpBawaan || 0) - poinDapat) } : {}),
      [`${sp}/poin`]: newPoin,
      [`${sp}/poinHistory`]: newHistory,
      [`${sp}/tugasSelesai`]: Math.max(0, (s.tugasSelesai || 0) - 1),
      [`${sp}/nilaiList`]: newNilaiList,
      [`${sp}/nilaiRata`]: newRata,
      [`${sp}/streak`]: newStreak,
    };

    // 3. Kalau deadline utama lewat, auto-buka akses via susulan 72 jam
    let extendedSusulan = false;
    if (t && fmtDl(t.deadline).tone === "bad") {
      const su = `susulan/${susulanKey}`;
      Object.assign(patch, {
        [`${su}/tugasId`]: tugasId, [`${su}/siswaId`]: siswaId,
        [`${su}/deadlineBaru`]: new Date(Date.now() + 72 * 60 * 60 * 1000).toISOString(),
        [`${su}/alasan`]: "Reset tugas: buka akses retake",
        [`${su}/nilaiMaks`]: null, // tidak ada cap — retake full potential
        [`${su}/createdAt`]: Date.now(),
        [`${su}/fromReset`]: true,
      });
      extendedSusulan = true;
    }
    await update(ref(db), patch);

    return { poinReverted: poinDapat, extendedSusulan };
  };

  // ═══ NILAI BOOST (Bonus Nilai Manual) ═══
  // Guru bisa nambah bonus nilai per komponen (Sumatif/Tugas Astrolab/STS/SAS/Kuis/Portofolio)
  // Contoh use case: siswa nyelesain "Latihan Khusus" (tugas personal remedial) → guru kasih +5 di komponen tertentu.
  // Firebase struct: nilaiBoost/{siswaId_mapel_jenjang_periode}/{boostId} = { komponen, nilai, alasan, tugasRefId?, createdAt, updatedAt }
  // Cap total (base + Σboost) diterapkan saat compute nilai akhir, bukan saat store — biar historis boost tetap kesimpen walau ternyata over-cap.
  // nilaiBoost — guru only listener (siswa fetch langsung di RaporSiswa via get())
  const [nilaiBoostData, setNilaiBoostData] = useState({});
  useEffect(() => {
    if (currentUser?.role !== "guru") { setNilaiBoostData({}); return; }
    const nbRef = ref(db, "nilaiBoost");
    const u10 = onValue(nbRef, snap => setNilaiBoostData(snap.val() || {}), () => {});
    return () => u10();
  }, [currentUser?.role]);

  // ═══ PUBLISH GATE NILAI ═══
  // Guru harus "terbitkan" nilai per mapel+jenjang+periode sebelum siswa bisa lihat.
  // Mencegah siswa melihat nilai yang belum selesai diinput (partial data → bandingan sosial).
  const [nilaiPublishData, setNilaiPublishData] = useState({});
  useEffect(() => {
    if (!masuk) return;
    const npRef = ref(db, "nilaiPublish");
    const u11 = onValue(npRef, snap => setNilaiPublishData(snap.val() || {}), () => {});
    return () => u11();
  }, [masuk]);

  const nilaiPublishKey = (mapel, jenjang, periode) => `${mapel}_${jenjang}_${periode}`.replace(/[.#$/[\]]/g, "-");

  const isNilaiPublished = (mapel, jenjang, periode) => {
    const key = nilaiPublishKey(mapel, jenjang, periode);
    return !!(nilaiPublishData[key]?.published);
  };

  const publishNilai = async (mapel, jenjang, periode) => {
    const key = nilaiPublishKey(mapel, jenjang, periode);
    await set(ref(db, `nilaiPublish/${key}`), { published: true, publishedAt: Date.now(), mapel, jenjang, periode });
    const ke = [...getAllSiswa(jenjang).map(s => s.id), ...idOrtuKelas(jenjang)];
    if (ke.length) callPush("sendBulk", { targetAccountIds: ke, title: `Nilai ${mapel} sudah terbit`, body: `${periode}. Buka Rapor untuk melihatnya.`, tag: `nilai-${key}` }).catch(() => {});
  };

  const unpublishNilai = async (mapel, jenjang, periode) => {
    const key = nilaiPublishKey(mapel, jenjang, periode);
    await set(ref(db, `nilaiPublish/${key}`), { published: false, unpublishedAt: Date.now(), mapel, jenjang, periode });
  };

  // PENTING: `periode` selalu mengandung "/" (mis. "Semester Ganjil 2026/2027") dan di Firebase RTDB
  // "/" adalah PEMISAH PATH, bukan karakter biasa. Tanpa sanitize, key ikut bercabang jadi sub-path
  // (nilaiBoost/{...2026}/{2027}/{id}) sementara pembacaan pakai string utuh sebagai satu key —
  // hasilnya bonus tersimpan tapi tidak pernah terbaca. Sanitize sama persis dengan nilaiAkhirKey.
  const boostGroupKey = (siswaId, mapel, jenjang, periode) =>
    `${siswaId}_${mapel}_${jenjang}_${periode}`.replace(/[.#$/[\]]/g, "-");

  // Path LAMA (sebelum sanitize) — masih dibaca supaya bonus yang terlanjur diinput guru sebelum
  // fix ini tetap muncul, bisa diedit, dan bisa dihapus. Tulisan baru selalu ke path yang sudah bersih.
  const legacyBoostGroup = (siswaId, mapel, jenjang, periode) => {
    const raw = `${siswaId}_${mapel}_${jenjang}_${periode}`;
    return raw.includes("/") ? raw : null;
  };
  // Telusuri nilaiBoostData mengikuti segmen path (menangani key datar maupun yang terlanjur bercabang)
  const readBoostGroup = (path) => {
    if (!path) return {};
    let node = nilaiBoostData;
    for (const seg of path.split("/")) {
      node = node?.[seg];
      if (!node || typeof node !== "object") return {};
    }
    return node;
  };
  // Resolusi path absolut 1 boost — cek lokasi baru dulu, baru lokasi lama
  const boostPath = (siswaId, mapel, jenjang, periode, boostId) => {
    const grp = boostGroupKey(siswaId, mapel, jenjang, periode);
    if (readBoostGroup(grp)[boostId]) return `nilaiBoost/${grp}/${boostId}`;
    const legacy = legacyBoostGroup(siswaId, mapel, jenjang, periode);
    if (legacy && readBoostGroup(legacy)[boostId]) return `nilaiBoost/${legacy}/${boostId}`;
    return `nilaiBoost/${grp}/${boostId}`;
  };

  // Return array of boost untuk 1 siswa+mapel+jenjang+periode (semua komponen, atau filtered by komponen kalau dikasih)
  const getBoosts = (siswaId, mapel, jenjang, periode, komponen = null) => {
    const grp = readBoostGroup(boostGroupKey(siswaId, mapel, jenjang, periode));
    const legacy = readBoostGroup(legacyBoostGroup(siswaId, mapel, jenjang, periode));
    const arr = [
      ...Object.entries(grp).map(([id, v]) => ({ ...v, id })),
      ...Object.entries(legacy).map(([id, v]) => ({ ...v, id })),
    ];
    return komponen ? arr.filter(b => b.komponen === komponen) : arr;
  };

  // Total boost untuk 1 komponen — dipake di computeNilaiAkhir
  const getBoostTotal = (siswaId, mapel, jenjang, periode, komponen) => {
    return getBoosts(siswaId, mapel, jenjang, periode, komponen).reduce((sum, b) => sum + (Number(b.nilai) || 0), 0);
  };

  const addBoost = async (siswaId, mapel, jenjang, periode, komponen, nilai, alasan, tugasRefId = null) => {
    if (!komponen) throw new Error("Komponen wajib dipilih");
    if (typeof nilai !== "number" || nilai <= 0 || nilai > 100) throw new Error("Nilai bonus harus 1-100");
    if (!alasan || alasan.trim().length < 5) throw new Error("Alasan wajib diisi (minimal 5 karakter)");
    const grp = boostGroupKey(siswaId, mapel, jenjang, periode);
    const newRef = push(ref(db, `nilaiBoost/${grp}`));
    await set(newRef, {
      komponen, nilai: Number(nilai), alasan: alasan.trim(),
      tugasRefId: tugasRefId || null,
      siswaId, mapel, jenjang, periode,
      createdAt: Date.now(), updatedAt: Date.now(),
    });
  };

  const updateBoost = async (siswaId, mapel, jenjang, periode, boostId, patch) => {
    if (patch.nilai !== undefined && (typeof patch.nilai !== "number" || patch.nilai <= 0 || patch.nilai > 100)) throw new Error("Nilai bonus harus 1-100");
    if (patch.alasan !== undefined && (!patch.alasan || patch.alasan.trim().length < 5)) throw new Error("Alasan wajib diisi (minimal 5 karakter)");
    await update(ref(db, boostPath(siswaId, mapel, jenjang, periode, boostId)), { ...patch, updatedAt: Date.now() });
  };

  const removeBoost = async (siswaId, mapel, jenjang, periode, boostId) => {
    await remove(ref(db, boostPath(siswaId, mapel, jenjang, periode, boostId)));
  };

  // Hitung rata-rata "Tugas Astrolab" untuk siswa, STRICT filter by mapel+jenjang (tidak boleh campur IPA/Informatika).
  // Tugas yang SUDAH LEWAT DEADLINE dan belum dikerjakan dihitung sebagai 0 dalam average —
  // supaya siswa yang skip tugas gak diuntungkan (averagenya dulu cuma dari tugas yg dikerjain doang).
  // Kecuali: kalau siswa punya susulan personal AKTIF untuk tugas itu, belum dihitung dulu
  // (masih dikasih kesempatan, jangan divonis 0 sebelum window susulannya berakhir).
  // TUGAS PERSONAL (Latihan Khusus): tugas dengan `graded: false` di-exclude total dari avg.
  //   Kalau `graded: true` tapi `assignedTo` array, hanya siswa yg di-assign yang dihitung —
  //   siswa lain gak di-vonis 0 karena tugas emang bukan buat mereka.
  // Tugas yang menghitung nilai satu semester (utils/tugas.js)
  const tugasSemester = (mapel, jenjang, periode = getActivePeriode()) => saringSemester(tugas, mapel, jenjang, periode, getActivePeriode(), nilaiPublishData[nilaiPublishKey(mapel, jenjang, periode)]);
  const getSemesterTerbit = () => semesterTerbit(nilaiPublishData);
  const getTugasAstrolabAvg = (siswaId, mapel, jenjang, periode) => rataTugas(tugasSemester(mapel, jenjang, periode), subs, isSusulanAktif, siswaId, mapel, jenjang);

  // Hitung Nilai Akhir lengkap (breakdown + total weighted) untuk 1 siswa
  const computeNilaiAkhir = (siswaId, mapel, jenjang, periode) => {
    const rec = getNilaiAkhirRecord(siswaId, mapel, jenjang, periode);
    const sumatifVals = Object.values(rec.sumatif || {}).filter(v => typeof v === "number");
    const sumatifAvg = sumatifVals.length ? sumatifVals.reduce((a, b) => a + b, 0) / sumatifVals.length : null;
    const kuisVals = Object.values(rec.kuis || {}).filter(v => typeof v === "number");
    const kuisAvg = kuisVals.length ? kuisVals.reduce((a, b) => a + b, 0) / kuisVals.length : null;
    const tugasAvg = getTugasAstrolabAvg(siswaId, mapel, jenjang, periode);

    // Helper: apply boost ke komponen. Cap final di 100 supaya gak weird.
    // Kalau base null (belum diisi) tapi ada boost → tetep gak dihitung supaya guru harus isi base dulu.
    // Logic ini biar boost gak "ngerjain" kosongnya komponen (misal siswa sama sekali gak dapat sumatif tapi tiba² dapat bonus 50 di sumatif — nanti keliatan aneh).
    const applyBoost = (baseVal, komponenKey) => {
      const boostTotal = getBoostTotal(siswaId, mapel, jenjang, periode, komponenKey);
      if (typeof baseVal !== "number") return { finalVal: baseVal, base: baseVal, boost: boostTotal };
      const finalVal = Math.min(100, baseVal + boostTotal);
      return { finalVal, base: baseVal, boost: boostTotal };
    };

    const sBoost = applyBoost(sumatifAvg, "sumatif");
    const tBoost = applyBoost(tugasAvg, "tugasAstrolab");
    const utsBoost = applyBoost(rec.uts, "uts");
    const uasBoost = applyBoost(rec.uas, "uas");
    const kBoost = applyBoost(kuisAvg, "kuis");
    const pBoost = applyBoost(rec.portofolio, "portofolio");

    const komponen = [
      { label: "Sumatif per bab", key: "sumatif", val: sBoost.finalVal, base: sBoost.base, boost: sBoost.boost, bobot: 0.10 },
      { label: "Tugas Astrolab", key: "tugasAstrolab", val: tBoost.finalVal, base: tBoost.base, boost: tBoost.boost, bobot: 0.20 },
      { label: "STS", key: "uts", val: utsBoost.finalVal, base: utsBoost.base, boost: utsBoost.boost, bobot: 0.20 },
      { label: "SAS", key: "uas", val: uasBoost.finalVal, base: uasBoost.base, boost: uasBoost.boost, bobot: 0.20 },
      { label: "Kuis harian", key: "kuis", val: kBoost.finalVal, base: kBoost.base, boost: kBoost.boost, bobot: 0.10 },
      { label: "Portofolio", key: "portofolio", val: pBoost.finalVal, base: pBoost.base, boost: pBoost.boost, bobot: 0.20 },
    ];

    // Nilai akhir = jumlah (val × bobot) untuk komponen yang punya nilai.
    // Komponen kosong (belum diisi) di-exclude dari perhitungan (bukan dianggap 0),
    // supaya nilai akhir gak anjlok cuma karena guru belum sempat input semua komponen.
    const filled = komponen.filter(k => typeof k.val === "number");
    const totalBobotTerisi = filled.reduce((sum, k) => sum + k.bobot, 0);
    const nilaiAkhir = totalBobotTerisi > 0
      ? Math.round(filled.reduce((sum, k) => sum + k.val * k.bobot, 0) / totalBobotTerisi * 100) / 100
      : null;

    return { komponen, nilaiAkhir, lengkap: filled.length === komponen.length, sumatifAvg, kuisAvg, tugasAvg, rec };
  };

  // Update 1 kolom dinamis (sumatif atau kuis) — dipanggil dari grid inline edit
  // ═══ REWARD POIN DARI NILAI MANUAL ═══
  // Setiap input nilai Kuis/Sumatif/STS/SAS/Portofolio kasih poin ke siswa senilai 10% dari nilai
  // (reward konsistensi — asumsi semua siswa mengikuti asesmen; yg absen wajib susulan).
  // Contoh: Kuis BAB 1 = 80 → +8 poin ke stats.poin siswa.
  //   Edit jadi 90 → poin lama (8) di-revoke, poin baru (9) di-kasih → net +1.
  //   Hapus nilai → poin (8) di-revoke → net -8. Floor di 0 (gak pernah minus).
  // Poin ini SEPARATE dari poin tugas Astrolab — cuma additive di stats.poin total.
  // Rate poin per komponen nilai manual:
  //   Sumatif/STS/SAS = 1.0 (100%) — reward effort ujian penuh (belajar semalaman, persiapan serius)
  //   Kuis/Portofolio = 0.1 (10%) — tetap kasih apresiasi tapi gak dominasi leaderboard
  const NILAI_POIN_RATE = { sumatif: 1.0, uts: 1.0, uas: 1.0, kuis: 0.1, portofolio: 0.1 };

  // Bangun patch poin (path → nilai) tanpa menulis, supaya bisa digabung dengan tulisan nilai dalam satu update.
  // `antre` = { [siswaId]: { poin, poinHistory } } untuk beberapa delta ke siswa yang sama dalam satu patch.
  const patchNilaiPoin = (patch, siswaId, nilaiLama, nilaiBaru, reasonLabel = "nilai-manual", rate = 0.1, antre = null) => {
    const num = (v) => typeof v === "number" && !isNaN(v) ? v : 0;
    const delta = Math.round(num(nilaiBaru) * rate) - Math.round(num(nilaiLama) * rate);
    if (delta === 0) return patch;
    const s = (antre && antre[siswaId]) || getStats(siswaId);
    const newPoin = Math.max(0, (s.poin || 0) + delta);
    const newHistory = [...(s.poinHistory || []), { minggu: (s.poinHistory || []).length + 1, poin: newPoin, ts: Date.now(), reason: reasonLabel, delta }];
    if (antre) antre[siswaId] = { poin: newPoin, poinHistory: newHistory };
    patch[`stats/${siswaId}/poin`] = newPoin;
    patch[`stats/${siswaId}/poinHistory`] = newHistory;
    return patch;
  };

  const updateNilaiKolom = async (siswaId, mapel, jenjang, periode, tipe, kolomKey, nilai) => {
    const key = nilaiAkhirKey(siswaId, mapel, jenjang, periode);
    const rec = getNilaiAkhirRecord(siswaId, mapel, jenjang, periode);
    const nilaiLama = (rec[tipe] || {})[kolomKey]; // bisa "", number, undefined
    // PENTING: Firebase RTDB menganggap value `null` sebagai perintah HAPUS path itu,
    // bukan "buat kosong". Makanya pakai "" (empty string) sebagai placeholder kolom-kosong,
    // supaya kolom tetap persist/kebaca walau nilainya belum diisi guru.
    const nilaiBaru = nilai === "" || nilai === null ? "" : Number(nilai);
    const updated = { ...rec[tipe], [kolomKey]: nilaiBaru };
    const na = `nilaiAkhir/${key}`;
    // Atomik: nilai + poin satu tulisan. Poin: sumatif = 100% (reward effort ujian), kuis = 10%
    const patch = { [`${na}/siswaId`]: siswaId, [`${na}/mapel`]: mapel, [`${na}/jenjang`]: jenjang, [`${na}/periode`]: periode, [`${na}/${tipe}`]: updated, [`${na}/updatedAt`]: Date.now() };
    patchNilaiPoin(patch, siswaId, typeof nilaiLama === "number" ? nilaiLama : 0, typeof nilaiBaru === "number" ? nilaiBaru : 0, "nilai-manual", NILAI_POIN_RATE[tipe] || 0.1);
    await update(ref(db), patch);
  };

  // Update field manual (uts/uas/portofolio) — 1 angka langsung
  const updateNilaiManual = async (siswaId, mapel, jenjang, periode, field, nilai) => {
    const key = nilaiAkhirKey(siswaId, mapel, jenjang, periode);
    const rec = getNilaiAkhirRecord(siswaId, mapel, jenjang, periode);
    const nilaiLama = rec[field]; // bisa null, number, undefined
    const nilaiBaru = nilai === "" || nilai === null ? null : Number(nilai);
    const na = `nilaiAkhir/${key}`;
    const patch = { [`${na}/siswaId`]: siswaId, [`${na}/mapel`]: mapel, [`${na}/jenjang`]: jenjang, [`${na}/periode`]: periode, [`${na}/${field}`]: nilaiBaru, [`${na}/updatedAt`]: Date.now() };
    patchNilaiPoin(patch, siswaId, typeof nilaiLama === "number" ? nilaiLama : 0, typeof nilaiBaru === "number" ? nilaiBaru : 0, "nilai-manual", NILAI_POIN_RATE[field] || 0.1);
    await update(ref(db), patch);
  };

  // Asesmen Lanjutan (setelah STS): hanya untuk melihat perkembangan STS → Lanjutan di Rapor Perkembangan.
  // Sengaja TIDAK memberi poin/XP dan TIDAK dibaca computeNilaiAkhir, jadi tidak mengubah nilai rapor.
  const updateAsesmenLanjutan = async (siswaId, mapel, jenjang, periode, nilai) => {
    const key = nilaiAkhirKey(siswaId, mapel, jenjang, periode);
    const v = nilai === "" || nilai === null || nilai === undefined ? null : Number(nilai);
    if (v !== null && (Number.isNaN(v) || v < 0 || v > 100)) throw new Error("Nilai harus 0–100");
    await update(ref(db, `nilaiAkhir/${key}`), { siswaId, mapel, jenjang, periode, asesmenLanjutan: v, updatedAt: Date.now() });
  };

  // Tambah kolom dinamis baru (BAB atau Kuis) — apply ke SEMUA siswa di kelas+mapel+periode itu sekaligus
  // (supaya kolom muncul konsisten di grid untuk semua siswa, walau nilai masih kosong)
  const addKolomDinamis = async (siswaIds, mapel, jenjang, periode, tipe, kolomLabel) => {
    const updates = {};
    siswaIds.forEach(siswaId => {
      const key = nilaiAkhirKey(siswaId, mapel, jenjang, periode);
      const rec = getNilaiAkhirRecord(siswaId, mapel, jenjang, periode);
      if (!(kolomLabel in (rec[tipe] || {}))) {
        updates[`nilaiAkhir/${key}/siswaId`] = siswaId;
        updates[`nilaiAkhir/${key}/mapel`] = mapel;
        updates[`nilaiAkhir/${key}/jenjang`] = jenjang;
        updates[`nilaiAkhir/${key}/periode`] = periode;
        // PENTING: pakai "" bukan null — null di Firebase RTDB berarti "hapus/jangan buat apa-apa",
        // sehingga kolom TIDAK PERNAH benar-benar tercipta kalau pakai null (bug yang kejadian sebelumnya).
        updates[`nilaiAkhir/${key}/${tipe}/${kolomLabel.replace(/[.#$/[\]]/g, "-")}`] = "";
        updates[`nilaiAkhir/${key}/updatedAt`] = Date.now();
      }
    });
    if (Object.keys(updates).length > 0) await update(ref(db), updates);
  };

  // Hapus kolom dinamis dari SEMUA siswa sekaligus. Poin yang dulu diberi dari nilai di kolom ini
  // OTOMATIS di-revoke (biar siswa gak "menang gratis" poin dari kolom yang gak ada nilainya lagi).
  const hapusKolomDinamis = async (siswaIds, mapel, jenjang, periode, tipe, kolomLabel) => {
    const updates = {};
    const safeKey = kolomLabel.replace(/[.#$/[\]]/g, "-");
    const revertList = []; // { siswaId, nilaiLama } — buat revoke poin nanti
    siswaIds.forEach(siswaId => {
      const key = nilaiAkhirKey(siswaId, mapel, jenjang, periode);
      const rec = getNilaiAkhirRecord(siswaId, mapel, jenjang, periode);
      const nilaiLama = (rec[tipe] || {})[safeKey];
      if (typeof nilaiLama === "number") revertList.push({ siswaId, nilaiLama });
      updates[`nilaiAkhir/${key}/${tipe}/${safeKey}`] = null;
    });
    // Revoke poin per siswa — digabung ke tulisan yang sama (atomik)
    const antre = {};
    revertList.forEach(({ siswaId, nilaiLama }) => patchNilaiPoin(updates, siswaId, nilaiLama, 0, "hapus-kolom-nilai", NILAI_POIN_RATE[tipe] || 0.1, antre));
    await update(ref(db), updates);
  };

  // Ambil daftar semua kolom dinamis (union dari semua siswa) — dipakai buat render header grid
  const getKolomDinamisList = (siswaIds, mapel, jenjang, periode, tipe) => {
    const labels = new Set();
    siswaIds.forEach(siswaId => {
      const rec = getNilaiAkhirRecord(siswaId, mapel, jenjang, periode);
      Object.keys(rec[tipe] || {}).forEach(k => labels.add(k));
    });
    return [...labels];
  };

  // Bulk import dari hasil parse Excel — merge dengan data existing (additive, gak menimpa
  // kolom lain yang gak ada di file import). Satu multi-path update untuk semua siswa sekaligus.
  // Poin per siswa DIAKUMULASI dulu di JS sebelum apply — mencegah race condition kalau
  // banyak nilai berubah untuk siswa yg sama (misal 6 kuis + 3 sumatif = 9 update stats sequential).
  const bulkImportNilaiAkhir = async (rows, mapel, jenjang, periode) => {
    const updates = {};
    const poinDeltas = {}; // siswaId -> accumulated delta poin dari semua kolom yg berubah
    // Rate beda per komponen: sumatif/uts/uas = 100%, kuis/portofolio = 10%
    const computeDelta = (lama, baru, rate = 0.1) => {
      const l = typeof lama === "number" ? lama : 0;
      const b = typeof baru === "number" ? baru : 0;
      return Math.round(b * rate) - Math.round(l * rate);
    };
    rows.forEach(r => {
      const key = nilaiAkhirKey(r.siswaId, mapel, jenjang, periode);
      const rec = getNilaiAkhirRecord(r.siswaId, mapel, jenjang, periode);
      updates[`nilaiAkhir/${key}/siswaId`] = r.siswaId;
      updates[`nilaiAkhir/${key}/mapel`] = mapel;
      updates[`nilaiAkhir/${key}/jenjang`] = jenjang;
      updates[`nilaiAkhir/${key}/periode`] = periode;
      updates[`nilaiAkhir/${key}/updatedAt`] = Date.now();
      let totalDelta = 0;
      const mergedSumatif = { ...rec.sumatif, ...r.sumatif };
      Object.entries(mergedSumatif).forEach(([k, v]) => {
        const safe = k.replace(/[.#$/[\]]/g, "-");
        updates[`nilaiAkhir/${key}/sumatif/${safe}`] = (v === null || v === undefined) ? "" : v;
        // Sumatif = 100% rate
        if (r.sumatif && k in r.sumatif) totalDelta += computeDelta((rec.sumatif || {})[safe], typeof v === "number" ? v : 0, NILAI_POIN_RATE.sumatif);
      });
      const mergedKuis = { ...rec.kuis, ...r.kuis };
      Object.entries(mergedKuis).forEach(([k, v]) => {
        const safe = k.replace(/[.#$/[\]]/g, "-");
        updates[`nilaiAkhir/${key}/kuis/${safe}`] = (v === null || v === undefined) ? "" : v;
        // Kuis = 10% rate
        if (r.kuis && k in r.kuis) totalDelta += computeDelta((rec.kuis || {})[safe], typeof v === "number" ? v : 0, NILAI_POIN_RATE.kuis);
      });
      if (r.uts !== null) {
        updates[`nilaiAkhir/${key}/uts`] = r.uts;
        totalDelta += computeDelta(rec.uts, r.uts, NILAI_POIN_RATE.uts); // STS = 100%
      }
      if (r.uas !== null) {
        updates[`nilaiAkhir/${key}/uas`] = r.uas;
        totalDelta += computeDelta(rec.uas, r.uas, NILAI_POIN_RATE.uas); // SAS = 100%
      }
      // Asesmen Lanjutan: hanya untuk Rapor Perkembangan — tanpa poin, tidak masuk nilai akhir
      if (typeof r.asesmenLanjutan === "number") updates[`nilaiAkhir/${key}/asesmenLanjutan`] = r.asesmenLanjutan;
      if (r.portofolio !== null) {
        updates[`nilaiAkhir/${key}/portofolio`] = r.portofolio;
        totalDelta += computeDelta(rec.portofolio, r.portofolio, NILAI_POIN_RATE.portofolio); // Portofolio = 10%
      }
      if (totalDelta !== 0) poinDeltas[r.siswaId] = (poinDeltas[r.siswaId] || 0) + totalDelta;
    });
    // Akumulasi delta per siswa digabung ke tulisan yang sama — nilai & poin masuk bersamaan (atomik)
    for (const [siswaId, delta] of Object.entries(poinDeltas)) {
      if (delta === 0) continue;
      const s = getStats(siswaId);
      const newPoin = Math.max(0, (s.poin || 0) + delta);
      updates[`stats/${siswaId}/poin`] = newPoin;
      updates[`stats/${siswaId}/poinHistory`] = [
        ...(s.poinHistory || []),
        { minggu: (s.poinHistory || []).length + 1, poin: newPoin, ts: Date.now(), reason: "bulk-import-nilai", delta },
      ];
    }
    if (Object.keys(updates).length > 0) await update(ref(db), updates);
    return rows.length;
  };

  // ─── HITUNG ULANG POIN DARI SUMBER ───
  // Poin siswa hanya berasal dari 3 sumber: (1) poinDapat tiap submission, (2) poin badge yang dimiliki,
  // (3) nilai manual periode aktif × rate (NILAI_POIN_RATE). Fungsi ini menjumlahkan ketiganya dan
  // membandingkan dengan stats.poin. Dipakai untuk memulihkan poin yang hilang akibat bug badge menimpa
  // poin tugas (sebelum Nov 2026) dan sisa bug soal-hantu. Hanya laporan — guru yang memutuskan.
  const hitungUlangPoin = () => {
    const periode = getActivePeriode();
    const periodeCocok = p => p === periode || p === periode.replace("Semester ", "Tengah Semester ");
    const r = (v, rate) => (typeof v === "number" && !isNaN(v) ? Math.round(v * rate) : 0);
    return getAllAccounts().filter(a => a.role !== "guru").map(a => {
      const st = getStats(a.id);
      // Season 2+: hanya hitung yang terjadi di season berjalan (poin season lalu sudah pindah ke xpBawaan)
      const tugasP = subs.filter(x => x.siswaId === a.id && !subLama(x)).reduce((n, x) => n + (Number(x.poinDapat) || 0), 0);
      const bawaan = season.nomor > 1 && st.badgeAktifSeason !== season.nomor ? (st.badgeBawaan || []) : [];
      const badgeP = Object.keys(badgesData[a.id] || {}).filter(b => !bawaan.includes(b)).reduce((n, b) => n + (ALL_BADGES.find(x => x.id === b)?.poin || 0), 0);
      let nilaiP = 0;
      Object.values(nilaiAkhirData || {}).forEach(rec => {
        if (!rec || rec.siswaId !== a.id || !periodeCocok(rec.periode || "")) return;
        if (season.nomor > 1 && season.periodeSebelum && (rec.periode || "").replace("Tengah ", "") === season.periodeSebelum.replace("Tengah ", "")) return;
        Object.values(rec.sumatif || {}).forEach(v => { nilaiP += r(v, NILAI_POIN_RATE.sumatif); });
        Object.values(rec.kuis || {}).forEach(v => { nilaiP += r(v, NILAI_POIN_RATE.kuis); });
        nilaiP += r(rec.uts, NILAI_POIN_RATE.uts) + r(rec.uas, NILAI_POIN_RATE.uas) + r(rec.portofolio, NILAI_POIN_RATE.portofolio);
      });
      const seharusnya = tugasP + badgeP + nilaiP;
      const tersimpan = st.poin || 0;
      return { siswaId: a.id, nama: a.nama || a.id, jenjang: a.jenjang, tersimpan, tugas: tugasP, badge: badgeP, nilai: nilaiP, seharusnya, selisih: tersimpan - seharusnya };
    }).sort((x, y) => Math.abs(y.selisih) - Math.abs(x.selisih));
  };
  const samakanPoin = async (siswaId, seharusnya) => {
    const st = getStats(siswaId);
    const delta = seharusnya - (st.poin || 0);
    if (!delta) return 0;
    await update(ref(db, `stats/${siswaId}`), {
      poin: seharusnya,
      poinHistory: [...(st.poinHistory || []), { minggu: (st.poinHistory || []).length + 1, poin: seharusnya, ts: Date.now(), reason: "koreksi-audit", delta }],
    });
    return delta;
  };

  // PHOTOS — one-time fetch, re-fetch after save (hemat bandwidth, jarang berubah)
  const [photos, setPhotos] = useState({});
  const fetchPhotos = useCallback(() => {
    get(ref(db, "photos")).then(snap => setPhotos(snap.val() || {})).catch(() => {});
  }, []);
  useEffect(() => { if (masuk) fetchPhotos(); }, [masuk, fetchPhotos]);

  // FOTO PROFIL — simpan base64 terkompresi ke Firebase
  const getPhoto = (userId) => {
    if (!userId) return null;
    if (photos[userId]) return photos[userId];
    // Pemanggil boleh memakai id atau uid, dan foto lama bisa tersimpan dengan salah satunya
    const acc = fbAccounts.find(a => a.id === userId || a.uid === userId), f = acc && (photos[acc.uid] || photos[acc.id]);
    if (f) return f;
    if (fbGuru?.id === userId && photos[GURU_UID]) return photos[GURU_UID];
    return null;
  };
  const savePhoto = async (userId, base64OrNull) => {
    if (!base64OrNull) {
      await remove(ref(db, `photos/${userId}`));
      fetchPhotos(); // refresh local cache after delete
      return;
    }
    // Kompres ke max 120x120px sebelum simpan
    const compressed = await new Promise((resolve) => {
      const img = new window.Image();
      img.onload = () => {
        const MAX = 120;
        const canvas = document.createElement("canvas");
        const ratio = Math.min(MAX / img.width, MAX / img.height);
        canvas.width = Math.round(img.width * ratio);
        canvas.height = Math.round(img.height * ratio);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.75));
      };
      img.onerror = () => resolve(base64OrNull);
      img.src = base64OrNull;
    });
    await set(ref(db, `photos/${userId}`), compressed);
    fetchPhotos(); // refresh local cache after save
  };

  // ACCOUNTS (Firebase) — siswa baru di /accounts/{id}
  useEffect(() => {
    if (!masuk) return;
    const accRef = ref(db, "accounts");
    const u8 = onValue(accRef, snap => {
      const data = snap.val();
      // Jaga-jaga: buang field password kalau masih ada di data lama (server tidak lagi menyimpannya)
      const list = data ? Object.entries(data).map(([id, v]) => {
        const { password, ...safe } = v;
        return { ...safe, id };
      }) : [];
      setFbAccounts(list.filter(a => a.role !== "guru" && a.role !== "ortu" && a.jenjang !== "ORTU")); tiba("akun");
      setSisaOrtu(Object.fromEntries(list.filter(a => a.jenjang === "ORTU").map(a => [a.id, a])));
    }, () => { setFbAccounts([]); tiba("akun"); });
    // Load guru profile dari /users/{GURU_UID}
    const guruRef = ref(db, `users/${GURU_UID}`);
    const u9 = onValue(guruRef, snap => {
      if (snap.exists()) setFbGuru(snap.val());
      else setFbGuru({ id: "fata", uid: GURU_UID, role: "guru", nama: "M. Hasanul Fatta", namaDisplay: "Pak Fatta", mapel: "IPA & Informatika" });
    }, () => {});
    return () => { u8(); u9(); };
  }, [masuk]);

  const getAllAccounts = () => fbAccounts;
  const getAllSiswa = (jenjang) => {
    return getAllAccounts()
      .filter(a => a.role === "siswa" && (!jenjang || a.jenjang === jenjang))
      .sort((a, b) => (a.nama || "").localeCompare(b.nama || "", "id"));
  };

  // Generate ID otomatis: akronim 3 huruf + counter global 9XX
  const SERVER_URL = import.meta.env?.VITE_SERVER_URL || "https://astrolab-push-server.vercel.app";

  // Server memverifikasi Firebase ID token guru; tidak ada secret yang ikut ter-bundle ke browser.
  async function callServer(action, payload) {
    if (!auth.currentUser) throw new Error("Sesi login habis. Masuk ulang dulu.");
    const token = await auth.currentUser.getIdToken();
    const res = await fetch(`${SERVER_URL}/api/create-user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({ action, payload }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Server error");
    return data;
  }

  // CRUD akun siswa
  const addSiswa = async (data) => {
    const id = data.id || genSiswaId(data.nama);
    const password = data.password || genPassword(id);
    // namaDisplay: capitalize huruf pertama
    const namaDisplay = data.namaDisplay || (id.charAt(0).toUpperCase() + id.slice(1));
    const result = await callServer("create", {
      id, password,
      nama: data.nama,
      namaDisplay,
      jenjang: data.jenjang,
      kelas: data.kelas || `Kelas ${data.jenjang}`,
    });
    return { id: result.id, password: result.password, uid: result.uid };
  };

  const deleteSiswa = async (id) => {
    const acc = fbAccounts.find(a => a.id === id);
    await callServer("delete", { uid: acc?.uid, id });
    try { await ortuStore.hapusOrtu(id); } catch (e) { console.warn("[hapus orang tua]", e.message); } // akun orang tuanya ikut dihapus
    // Cleanup messages thread yang involve siswa ini (format threadId: "id1__id2" sorted).
    // Non-fatal: kalau gagal, akun udah dihapus, thread orphan acceptable.
    try {
      const msgsSnap = await get(ref(db, "messages"));
      if (msgsSnap.exists()) {
        const threadKeys = Object.keys(msgsSnap.val());
        const involved = threadKeys.filter(tid => tid.split("__").includes(id));
        await Promise.allSettled(
          involved.map(tid => remove(ref(db, `messages/${tid}`)))
        );
      }
    } catch (e) {
      console.warn("Cleanup thread chat gagal (non-fatal):", e?.message);
    }
  };

  // Permintaan orang tua: menghapus SEMUA data seorang siswa, bukan hanya akunnya. Satu tulisan atomik, tidak bisa dibatalkan.
  const hapusDataSiswa = async (id) => {
    const acc = fbAccounts.find(a => a.id === id), patch = {}, isi = async p => (await get(ref(db, p))).val() || {};
    const [sub, na, nb, su, ak, lab, uj, ul, uh, ab, rp, ma, rk, sa] = await Promise.all(["submissions", "nilaiAkhir", "nilaiBoost", "susulan", "aksesRequests", "labHasil", "ujianJawaban", "ujianLog", "ujianHasil", "absensi", "reports", "missionAttendance", "rankSnapshots", "seasonArsip"].map(isi));
    const pilih = (nama, data, cocok) => Object.entries(data).forEach(([k, v]) => { if (cocok(k, v || {})) patch[`${nama}/${k}`] = null; }), awal = k => k.startsWith(`${id}_`), akhir = k => k.endsWith(`_${id}`);
    pilih("submissions", sub, (k, v) => v.siswaId === id || awal(k)); pilih("nilaiAkhir", na, (k, v) => v.siswaId === id); pilih("nilaiBoost", nb, awal); pilih("susulan", su, (k, v) => v.siswaId === id || akhir(k)); pilih("aksesRequests", ak, (k, v) => v.siswaId === id || akhir(k)); pilih("reports", rp, (k, v) => v.pelaporId === id);
    [["labHasil", lab], ["ujianJawaban", uj], ["ujianLog", ul], ["ujianHasil", uh], ["rankSnapshots", rk], ["seasonArsip", sa]].forEach(([n, d]) => Object.entries(d).forEach(([k, v]) => { if (v?.[id] !== undefined) patch[`${n}/${k}/${id}`] = null; }));
    Object.entries(ab).forEach(([k, T]) => Object.entries(T || {}).forEach(([t, r]) => { if (r?.st?.[id]) patch[`absensi/${k}/${t}/st/${id}`] = null; }));
    Object.entries(ma).forEach(([j, S]) => Object.entries(S || {}).forEach(([s, r]) => { if (r?.[id]) patch[`missionAttendance/${j}/${s}/${id}`] = null; }));
    ["stats", "badges", "latihanProgress", "missionMateriDone", "rekap", "tindakLanjut", "tindakLanjut/_catatan"].forEach(n => { patch[`${n}/${id}`] = null; }); [id, acc?.uid].filter(Boolean).forEach(k => { patch[`photos/${k}`] = null; });
    await update(ref(db), patch);
    if (acc?.uid) await Promise.allSettled([remove(ref(db, `presence/${acc.uid}`)), remove(ref(db, `fcmTokens/${acc.uid}`))]); // baru boleh sesudah rules terbaru dipasang
    await deleteSiswa(id);
    return Object.keys(patch).length;
  };

  // Pindah kelas: hanya letaknya yang berubah. Jawaban, poin, dan nilai lamanya tersimpan menurut id dan kelas asalnya.
  // Jadwal, absensi, dan nilai akhir yang pernah tercatat untuk satu kelas atau satu mapelnya
  const jejakKelas = (jenjang, mapel) => absensiStore.jejakAbsensi(jenjang, mapel) + Object.values(nilaiAkhirData).filter(r => r?.jenjang === jenjang && (!mapel || r.mapel === mapel)).length;
  const pindahKelas = async (ids, jenjang) => {
    const patch = {}; ids.forEach(id => { const a = fbAccounts.find(x => x.id === id); if (!a) return; [`accounts/${id}`, a.uid && `users/${a.uid}`].filter(Boolean).forEach(k => { patch[`${k}/jenjang`] = jenjang; patch[`${k}/kelas`] = `Kelas ${jenjang}`; }); });
    if (Object.keys(patch).length) await update(ref(db), patch);
  };

  const resetPassword = async (id, newPassword) => {
    const acc = fbAccounts.find(a => a.id === id);
    await callServer("reset-password", { uid: acc?.uid, id, newPassword });
  };
  const isFbAccount = (id) => fbAccounts.some(a => a.id === id);

  // LEADERBOARD — merge hardcoded + Firebase siswa
  const getLeaderboard = (jenjang) => {
    return getAllSiswa(jenjang)
      .map(s => { const st = getStats(s.id); return { ...s, ...st }; })
      .sort((a, b) => {
        if (b.poin !== a.poin) return b.poin - a.poin;
        const aFirst = a.poinHistory?.[0]?.ts || Infinity;
        const bFirst = b.poinHistory?.[0]?.ts || Infinity;
        return aFirst - bFirst;
      })
      .map((s, i) => ({ ...s, rank: i + 1 }));
  };

  // AUTO-PUBLISH SCHEDULER — cek setiap menit (pakai Date object, bukan string comparison)
  useEffect(() => {
    const checkScheduled = async () => {
      const now = Date.now();
      tugas.filter(t => !t.arsip && t.status === "scheduled" && t.scheduledAt && new Date(t.scheduledAt).getTime() <= now)
        .forEach(t => {
          update(ref(db, `tugas/${t.id}`), { status: "aktif" });
        });
    };
    checkScheduled();
    const interval = setInterval(checkScheduled, 60000);
    return () => clearInterval(interval);
  }, [tugas]);
  const [presenceData, setPresenceData] = useState({});
  useEffect(() => {
    if (!masuk) return;
    const presRef = ref(db, "presence");
    const unsub = onValue(presRef, snap => setPresenceData(snap.val() || {}), () => {});
    return () => unsub();
  }, [masuk]);
  const isOnline = (userId) => {
    // userId bisa berupa id ("akhdan") atau uid — coba keduanya
    if (presenceData[userId]?.online) return true;
    const acc = fbAccounts.find(a => a.id === userId);
    if (acc?.uid && presenceData[acc.uid]?.online) return true;
    if (fbGuru?.id === userId && presenceData[GURU_UID]?.online) return true;
    return false;
  };
  const getLastSeen = (userId) => {
    // Coba id langsung, lalu uid mapping (sama seperti isOnline)
    if (presenceData[userId]?.lastSeen) return presenceData[userId].lastSeen;
    const acc = fbAccounts.find(a => a.id === userId);
    if (acc?.uid && presenceData[acc.uid]?.lastSeen) return presenceData[acc.uid].lastSeen;
    if (fbGuru?.id === userId && presenceData[GURU_UID]?.lastSeen) return presenceData[GURU_UID].lastSeen;
    return null;
  };
  const getOnlineUsers = () => Object.entries(presenceData).filter(([, v]) => v?.online).map(([id]) => id);
  const [badgesData, setBadgesData] = useState({});
  useEffect(() => {
    if (!masuk) return;
    const badgesRef = ref(db, "badges");
    const u7 = onValue(badgesRef, snap => { setBadgesData(snap.val() || {}); tiba("badges"); }, () => tiba("badges"));
    return () => u7();
  }, [masuk]);
  const getBadges = (sid) => Object.keys(badgesData[sid] || {});

  // ─── RANK SNAPSHOTS — untuk movement indicator ▲▼ ───
  const [rankSnapshots, setRankSnapshots] = useState({});
  useEffect(() => {
    if (!masuk) return;
    const rsRef = ref(db, "rankSnapshots");
    const u8 = onValue(rsRef, snap => { setRankSnapshots(snap.val() || {}); }, () => {});
    return () => u8();
  }, [masuk]);
  const getRankSnapshot = (jenjang) => rankSnapshots[jenjang] || {};
  const saveRankSnapshot = async (jenjang) => {
    const lb = getLeaderboard(jenjang);
    const snap = {};
    lb.forEach(s => { snap[s.id] = s.rank; });
    snap._savedAt = Date.now();
    await update(ref(db, `rankSnapshots/${jenjang}`), snap);
  };
  const getRankMovement = (jenjang, siswaId) => {
    const snap = getRankSnapshot(jenjang);
    if (!snap[siswaId]) return null; // no previous data
    const lb = getLeaderboard(jenjang);
    const current = lb.find(s => s.id === siswaId);
    if (!current) return null;
    return snap[siswaId] - current.rank; // positive = naik, negative = turun
  };

  // ─── SEMESTER SETTINGS ───
  // SEASON — poin & ranking direset tiap season, EXP (xpBawaan + poin) & badge tetap. settings/season {nomor, mulaiAt, periodeSebelum}
  const [season, setSeason] = useState({ nomor: 1, mulaiAt: 0 });
  useEffect(() => { if (!masuk) return; return onValue(ref(db, "settings/season"), snap => { const v = snap.val() || {}; setSeason({ nomor: Number(v.nomor) || 1, mulaiAt: Number(v.mulaiAt) || 0, periodeSebelum: v.periodeSebelum || null }); }, () => {}); }, [masuk]);
  const getSeason = () => season;
  // Submission dari season sebelumnya: koreksi nilainya masuk ke EXP bawaan, bukan poin season berjalan
  const subLama = sub => season.nomor > 1 && new Date(sub?.submittedAt || 0).getTime() < season.mulaiAt;
  // Semester yang dicatat untuk season berjalan kalau ditutup sekarang (bukan sekadar periode aktif)
  const getPeriodeSeason = (now = Date.now()) => getPeriodeSeasonBerakhir(getActivePeriode(), season.mulaiAt, now);
  const mulaiSeason = async () => {
    const now = Date.now(), nomorLama = season.nomor || 1, nomorBaru = nomorLama + 1;
    const periodeLama = getPeriodeSeason(now);
    const siswa = getAllAccounts().filter(a => a.role !== "guru");
    const rank = {};
    [...new Set(siswa.map(a => a.jenjang))].forEach(j => getLeaderboard(j).forEach(r => { rank[r.id] = r.rank; }));
    const arsip = `seasonArsip/S${nomorLama}`;
    const patch = { [`${arsip}/_meta`]: { nomor: nomorLama, mulaiAt: season.mulaiAt || null, selesaiAt: now, periode: periodeLama } };
    siswa.forEach(a => {
      const st = getStats(a.id), poin = Number(st.poin) || 0, xpB = Number(st.xpBawaan) || 0;
      const badge = Object.keys(badgesData[a.id] || {});
      patch[`${arsip}/${a.id}`] = { nama: a.nama || a.id, jenjang: a.jenjang || null, poin, rank: rank[a.id] || null, xpAkhir: xpB + poin, streak: st.streak || 0, badge };
      const sp = `stats/${a.id}`;
      Object.assign(patch, { [`${sp}/xpBawaan`]: xpB + poin, [`${sp}/poin`]: 0, [`${sp}/poinHistory`]: null, [`${sp}/streak`]: 0, [`${sp}/streakResetFor`]: null, [`${sp}/badgeBawaan`]: badge });
    });
    patch["rankSnapshots"] = null;
    patch["settings/season"] = { nomor: nomorBaru, mulaiAt: now, periodeSebelum: periodeLama };
    await update(ref(db), patch);
    return { nomor: nomorBaru, jumlah: siswa.length };
  };
  // Kosongkan semua jawaban siswa. Season baru dibuka lebih dulu supaya poin pindah ke EXP dan lencana tetap ada.
  const hapusSemuaJawaban = async () => {
    const kosongkan = async node => {
      const s = await get(ref(db, node)), K = s.exists() ? Object.keys(s.val()) : [];
      const gagal = (await Promise.allSettled(K.map(k => remove(ref(db, `${node}/${k}`))))).filter(h => h.status === "rejected").length;
      if (gagal) throw new Error(`${gagal} dari ${K.length} data belum terhapus. Coba lagi.`);
      return K.length;
    };
    await mulaiSeason();
    const n = await kosongkan("submissions"), patch = {};
    getAllAccounts().filter(a => a.role !== "guru").forEach(a => Object.assign(patch, { [`stats/${a.id}/tugasSelesai`]: 0, [`stats/${a.id}/nilaiList`]: null, [`stats/${a.id}/nilaiRata`]: 0 }));
    if (Object.keys(patch).length) await update(ref(db), patch);
    await remove(ref(db, "broadcasts"));
    await kosongkan("susulan");
    return n;
  };
  const [semesterSettings, setSemesterSettings] = useState({});
  pasangKelas(semesterSettings.kelas); // daftar kelas dan mapel dipasang sebelum layar mana pun membacanya
  const simpanKelas = async peta => { await update(ref(db, "settings/semester"), { kelas: peta }); };
  useEffect(() => {
    if (!masuk) return;
    const ssRef = ref(db, "settings/semester");
    const u9 = onValue(ssRef, snap => { setSemesterSettings(snap.val() || {}); tiba("semester"); }, () => tiba("semester")); // semester dan daftar kelas harus sudah benar sebelum layar pertama muncul
    return () => u9();
  }, [masuk]);
  // Return semester aktif: pakai override guru kalau ada, kalau gak auto-detect
  const getActivePeriode = () => {
    if (semesterSettings.override) return semesterSettings.override;
    return getPeriodeAktif();
  };
  const setSemesterOverride = async (periode) => {
    // periode = null untuk balik ke auto-detect
    await update(ref(db, "settings/semester"), {
      override: periode || null,
      updatedAt: Date.now()
    });
  };
  const closeSemester = async (periode) => {
    const closed = semesterSettings.closedPeriodes || [];
    if (!closed.includes(periode)) {
      await update(ref(db, "settings/semester"), {
        closedPeriodes: [...closed, periode],
        closedAt: Date.now()
      });
    }
  };
  // Kebalikan closeSemester — dulu periode yang terlanjur ditutup tidak bisa dibuka dari aplikasi
  const bukaSemester = async (periode) => {
    const closed = semesterSettings.closedPeriodes || [];
    if (closed.includes(periode)) {
      await update(ref(db, "settings/semester"), { closedPeriodes: closed.filter(p => p !== periode) });
    }
  };
  // Tanggal SAS per periode (YYYY-MM-DD) — dipakai untuk default jenis laporan & info di rapor siswa
  const getTanggalSAS = (periode = getActivePeriode()) => (semesterSettings.tanggalSAS || {})[kunciSAS(periode)] || null;
  const setTanggalSAS = async (periode, tanggal) => {
    await update(ref(db, "settings/semester/tanggalSAS"), { [kunciSAS(periode)]: tanggal || null });
  };
  // PERSIAPAN SAS per mapel — persiapan/{periode}/{mapel}: { tanggal, simulasi: { VII: [soal], VIII: [soal] }, simulasiAt }
  // Kartu Persiapan muncul di Mandiri siswa sejak guru mengisi tanggal SAS mapel itu sampai sehari setelah ujian.
  const [persiapanData, setPersiapanData] = useState({});
  useEffect(() => { if (!masuk) return; return onValue(ref(db, "persiapan"), snap => setPersiapanData(snap.val() || {}), () => {}); }, [masuk]);
  const getPersiapan = (periode = getActivePeriode()) => persiapanData[kunciSAS(periode)] || {};
  const setTanggalPersiapan = async (mapel, tanggal, periode = getActivePeriode()) => {
    await set(ref(db, `persiapan/${kunciSAS(periode)}/${mapel}/tanggal`), tanggal || null);
  };
  const simpanSimulasi = async (mapel, jenjang, soal, periode = getActivePeriode()) => {
    const pk = `persiapan/${kunciSAS(periode)}/${mapel}`;
    await update(ref(db), { [`${pk}/simulasi/${jenjang}`]: soal && soal.length ? soal : null, [`${pk}/simulasiAt/${jenjang}`]: soal && soal.length ? Date.now() : null });
  };
  const isSemesterClosed = (periode) => {
    return (semesterSettings.closedPeriodes || []).includes(periode);
  };
  // Kasih badge + otomatis nambah poin ke stats siswa (poin diambil dari ALL_BADGES.poin).
  // Auto badges = 50 poin (murni skill), manual badges = 15 poin (subjektif guru, porsi lebih kecil
  // biar leaderboard akademik gak terlalu goyah cuma dari badge behavioral).
  const awardBadge = async (sid, badgeId) => {
    const current = badgesData[sid] || {};
    if (current[badgeId]) return; // udah punya, jangan dobel poin
    const badgeDef = ALL_BADGES.find(b => b.id === badgeId);
    const poinBadge = badgeDef?.poin || 0;
    // Atomik: badge + poin dalam satu tulisan (dulu dua tulisan — badge bisa masuk tanpa poinnya)
    const patch = { [`badges/${sid}/${badgeId}`]: true };
    if (poinBadge > 0) {
      const s = getStats(sid);
      const newPoin = (s.poin || 0) + poinBadge;
      patch[`stats/${sid}/poin`] = newPoin;
      patch[`stats/${sid}/poinHistory`] = [...(s.poinHistory || []), { minggu: (s.poinHistory || []).length + 1, poin: newPoin, ts: Date.now(), reason: "badge", badgeId, delta: poinBadge }];
    }
    await update(ref(db), patch);
  };
  const removeBadge = async (sid, badgeId) => {
    const current = badgesData[sid] || {};
    if (!current[badgeId]) return; // gak punya badge ini, gak ada apa-apa buat direvert
    const badgeDef = ALL_BADGES.find(b => b.id === badgeId);
    const poinBadge = badgeDef?.poin || 0;
    const patch = { [`badges/${sid}/${badgeId}`]: null };
    if (poinBadge > 0) {
      const s = getStats(sid);
      if (season.nomor > 1 && s.badgeAktifSeason !== season.nomor && (s.badgeBawaan || []).includes(badgeId)) {
        // badge dari season lalu: poinnya sudah jadi EXP bawaan
        patch[`stats/${sid}/xpBawaan`] = Math.max(0, (s.xpBawaan || 0) - poinBadge);
        patch[`stats/${sid}/badgeBawaan`] = (s.badgeBawaan || []).filter(b => b !== badgeId);
        await update(ref(db), patch); return;
      }
      const newPoin = Math.max(0, (s.poin || 0) - poinBadge); // gak boleh minus
      patch[`stats/${sid}/poin`] = newPoin;
      patch[`stats/${sid}/poinHistory`] = [...(s.poinHistory || []), { minggu: (s.poinHistory || []).length + 1, poin: newPoin, ts: Date.now(), reason: "badge-dicabut", badgeId, delta: -poinBadge }];
    }
    await update(ref(db), patch);
  };

  // IMPORT MASSAL
  const importSiswaBulk = async (rows, onProgress) => {
    const results = [];
    const usedIds = new Set(fbAccounts.map(a => a.id));
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      try {
        const id = genSiswaId(row.nama, usedIds);
        const password = genPassword(id);
        usedIds.add(id);
        const result = await addSiswa({ ...row, id, password });
        results.push({ ...row, ...result, status: "ok" });
      } catch (e) {
        results.push({ ...row, status: "error", error: e.message });
      }
      onProgress?.(i + 1, rows.length);
    }
    return results;
  };

  // ─── MATERI LATIHAN MANDIRI ───
  const [materiList, setMateriList] = useState([]);
  useEffect(() => {
    if (!masuk) return;
    const mRef = ref(db, "materiLatihan");
    const unsub = onValue(mRef, snap => {
      const data = snap.val() || {};
      setMateriList(Object.entries(data).map(([id, v]) => ({ ...v, id })));
    }, () => setMateriList([]));
    return () => unsub();
  }, [masuk]);
  const getMateriList = () => materiList.filter(tampil), getMateriSemua = () => materiList;
  const addMateri = async (meta, hdPages, loPages) => {
    const newRef = push(ref(db, "materiLatihan"));
    const id = newRef.key;
    await set(newRef, { ...meta, pageCount: hdPages.length, createdAt: Date.now() });
    // HD pages (7 hari pertama) — terpisah dari metadata supaya listener ringan
    await set(ref(db, `materiPages/${id}`), hdPages);
    // Compressed/arsip pages (setelah 7 hari)
    await set(ref(db, `materiPagesLo/${id}`), loPages);
    return id;
  };
  // Materi tipe VIDEO YouTube — tanpa pages, cukup simpan youtubeId di node materiLatihan.
  const addMateriYoutube = async (meta, youtubeId) => {
    const newRef = push(ref(db, "materiLatihan"));
    await set(newRef, { ...meta, tipe: "youtube", youtubeId, pageCount: 0, createdAt: Date.now() });
    return newRef.key;
  };
  // Materi tipe WEB — embed URL eksternal apa pun (mis. animasi HTML di Cloudflare Pages).
  const addMateriWeb = async (meta, embedUrl) => {
    const newRef = push(ref(db, "materiLatihan"));
    await set(newRef, { ...meta, tipe: "web", embedUrl, pageCount: 0, createdAt: Date.now() });
    return newRef.key;
  };
  // Materi tipe LAB — lab 3D bawaan Astrolab (public/lab/{labId}.html). Hasil siswa di labHasil/{labId}, lihat utils/lab-store.js.
  const addMateriLab = async (meta, labId) => {
    const newRef = push(ref(db, "materiLatihan"));
    await set(newRef, { ...meta, tipe: "lab", labId, pageCount: 0, createdAt: Date.now() });
    return newRef.key;
  };
  const deleteMateri = async (id) => {
    await remove(ref(db, `materiLatihan/${id}`));
    await remove(ref(db, `materiPages/${id}`));
    await remove(ref(db, `materiPagesLo/${id}`));
    delMCache(id).catch(() => {}); // hapus browser cache juga
  };
  const updateMateri = async (id, patch) => {
    await update(ref(db, `materiLatihan/${id}`), patch);
  };
  // On-demand: load pages — HD jika < 7 hari, arsip jika ≥ 7 hari
  // Browser cache (IndexedDB) → kalau udah pernah download, gak perlu ke Firebase lagi
  const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;
  const loadMateriPages = async (id, createdAt) => {
    // 1. Cek browser cache dulu
    const cached = await getMCache(id);
    if (cached && cached.pages && cached.pages.length > 0) return cached.pages;
    // 2. Gak ada di cache → fetch dari Firebase
    const isHd = createdAt && (Date.now() - createdAt < SEVEN_DAYS);
    const path = isHd ? `materiPages/${id}` : `materiPagesLo/${id}`;
    const snap = await get(ref(db, path));
    let pages = snap.val();
    // Fallback: kalau arsip belum ada (materi lama sebelum fitur dual), coba HD
    if (!pages && !isHd) {
      const fallback = await get(ref(db, `materiPages/${id}`));
      pages = fallback.val() || [];
    }
    pages = pages || [];
    // 3. Simpan ke cache buat next time
    if (pages.length > 0) setMCache(id, pages).catch(() => {});
    return pages;
  };
  // Lazy archival: hapus HD pages untuk materi > 7 hari (dipanggil dari MateriManager)
  const archiveOldMateri = async () => {
    const now = Date.now();
    const toArchive = materiList.filter(m => m.createdAt && (now - m.createdAt >= SEVEN_DAYS));
    for (const m of toArchive) {
      // Cek apakah HD masih ada
      const hdSnap = await get(ref(db, `materiPages/${m.id}`));
      if (hdSnap.exists()) {
        await remove(ref(db, `materiPages/${m.id}`));
      }
    }
    return toArchive.length;
  };

  // ─── SOAL LATIHAN MANDIRI (bank soal khusus latihan, TERPISAH dari tugas & Bank Soal) ───
  // Node: /latihanSoal/{id} = { mapel, jenjang, bab, type:"pg", pertanyaan, opsi[], jawaban, pembahasan, createdAt }
  // Latihan = PG ONLY (konsisten dengan engine LatihanQuiz + grading instan).
  // LATIHAN SOAL — one-time fetch, re-fetch after CUD ops (hemat bandwidth, guru jarang edit)
  const [latihanSoalList, setLatihanSoalList] = useState([]);
  const fetchLatihanSoal = useCallback(() => {
    get(ref(db, "latihanSoal")).then(snap => {
      const data = snap.val() || {};
      setLatihanSoalList(Object.entries(data).map(([id, v]) => ({ ...v, id })));
    }).catch(() => setLatihanSoalList([]));
  }, []);
  useEffect(() => { if (masuk) fetchLatihanSoal(); }, [masuk, fetchLatihanSoal]);
  const getLatihanSoal = () => latihanSoalList;
  const addLatihanSoal = async (s) => {
    const newRef = push(ref(db, "latihanSoal"));
    await set(newRef, { ...s, type: "pg", createdAt: Date.now() });
    fetchLatihanSoal();
  };
  const addLatihanSoalBulk = async (list) => {
    const updates = {};
    list.forEach(s => { const r = push(ref(db, "latihanSoal")); updates[r.key] = { ...s, type: "pg", createdAt: Date.now() }; });
    if (Object.keys(updates).length) await update(ref(db, "latihanSoal"), updates);
    fetchLatihanSoal();
    return Object.keys(updates).length;
  };
  const deleteLatihanSoal = async (id) => { await remove(ref(db, `latihanSoal/${id}`)); fetchLatihanSoal(); };
  // Parse Excel pakai parser Bank Soal, ambil PG aja, assign mapel/jenjang/bab yang dipilih guru.
  const importLatihanFromExcel = async (file, mapel, jenjang, bab) => {
    const { importSoalFromExcel } = await import("./utils/excel"), parsed = await importSoalFromExcel(file);
    const pg = parsed.filter(s => s.type === "pg" && s.pertanyaan?.toString().trim() && Array.isArray(s.opsi) && s.opsi.length >= 2);
    const list = pg.map(s => ({
      mapel, jenjang, bab,
      pertanyaan: s.pertanyaan.toString(),
      opsi: s.opsi.map(String),
      jawaban: typeof s.jawaban === "number" ? s.jawaban : 0,
      pembahasan: s.pembahasan || "",
    }));
    const n = await addLatihanSoalBulk(list);
    return { imported: n, skipped: parsed.length - pg.length };
  };

  // ─── PROGRESS LATIHAN (per siswa, anti-ulang) ───
  // Node: /latihanProgress/{siswaId}/{babKey}/{soalId} = true  (babKey = "mapel||bab" tersanitasi)
  const latihanBabKey = kunciLatihan;
  const [latihanProgress, setLatihanProgress] = useState({});
  useEffect(() => {
    if (!akun?.id) { setLatihanProgress({}); return; }
    const lpRef = ref(db, `latihanProgress/${currentUser.id}`);
    const unsub = onValue(lpRef, snap => setLatihanProgress(snap.val() || {}), () => setLatihanProgress({}));
    return () => unsub();
  }, [akun?.id]);
  // Set berisi soalId yang SUDAH pernah dikerjakan siswa aktif untuk bab ini
  const getLatihanSeen = (mapel, bab) => {
    const node = latihanProgress[latihanBabKey(mapel, bab)] || {};
    return new Set(Object.keys(node).filter(k => !k.startsWith("_") && node[k]));
  };
  // soalIds = larik id, atau { id: 1 | 2 } untuk isi bawaan BAB (1 = terakhir betul, 2 = terakhir salah) supaya guru bisa melihat yang belum dikuasai
  const markLatihanSeen = async (mapel, bab, soalIds = []) => {
    const hasil = Array.isArray(soalIds) ? null : soalIds; if (hasil) soalIds = Object.keys(hasil);
    if (!currentUser?.id || !soalIds.length) return;
    const key = latihanBabKey(mapel, bab);
    const updates = {};
    soalIds.forEach(id => { if (id) updates[`latihanProgress/${currentUser.id}/${key}/${id}`] = hasil ? hasil[id] : true; });
    updates[`latihanProgress/${currentUser.id}/${key}/_updatedAt`] = Date.now();
    await update(ref(db), updates);
  };
  // Skor ronde latihan (Persiapan SAS): disimpan terpisah dari penanda soal supaya tidak ikut terhapus saat "Ulang dari awal".
  // Node: /latihanProgress/{siswaId}/{babKey}__skor = { benar, total, terbaik, t, n: berapa ronde }
  const getSkorLatihan = (mapel, bab) => latihanProgress[`${latihanBabKey(mapel, bab)}__skor`] || null;
  const simpanSkorLatihan = async (mapel, bab, benar, total) => {
    if (!currentUser?.id) return;
    const lama = getSkorLatihan(mapel, bab);
    const terbaik = Math.max(benar, lama && lama.total === total ? lama.terbaik || 0 : 0);
    await set(ref(db, `latihanProgress/${currentUser.id}/${latihanBabKey(mapel, bab)}__skor`), { benar, total, terbaik, t: Date.now(), n: (lama?.n || (lama ? 1 : 0)) + 1 });
  };
  // Isi bawaan BAB (utils/isi-bab.js): pertemuan yang sudah dibaca, hasil cek awal dan cek akhir.
  // Node: /latihanProgress/{siswaId}/isi||{id}__maju. Tidak ikut terhapus saat season atau semester diganti.
  const getIsiMaju = (id) => latihanProgress[`${latihanBabKey("isi", id)}__maju`] || null;
  const catatIsi = async (id, patch) => {
    if (!currentUser?.id || currentUser.role !== "siswa") return;
    await update(ref(db, `latihanProgress/${currentUser.id}/${latihanBabKey("isi", id)}__maju`), patch);
  };
  // Guru: menerbitkan, menjadwalkan, atau menarik isi satu BAB, dan memindahkan semesternya
  const aturIsi = async (id, patch) => { await update(ref(db, `settings/semester/isi/${id}`), patch); };
  // Guru: progres latihan semua siswa sekaligus (rules hanya mengizinkan baca per siswa, jadi dibaca satu per satu).
  const getProgresLatihanSemua = async (ids) => Object.fromEntries(await Promise.all(ids.map(async id => {
    try { return [id, (await get(ref(db, `latihanProgress/${id}`))).val() || {}]; } catch { return [id, {}]; }
  })));
  const resetLatihanProgress = async (mapel, bab) => {
    if (!currentUser?.id) return;
    await remove(ref(db, `latihanProgress/${currentUser.id}/${latihanBabKey(mapel, bab)}`));
  };

  // Guru: ganti nama bab sekaligus di materi, tugas (termasuk arsip), dan soal latihan; progres latihan siswa ikut pindah.
  // ubah = [{ mapel, dari, ke }]. Satu update() di akar: semua berubah atau tidak sama sekali. Lihat utils/bab.js.
  const gantiNamaBab = async (jenjang, ubah) => {
    const baca = async p => (await withTimeout(get(ref(db, p)), 12000)).val() || {}; // internet putus → gagal di sini, sebelum ada yang ditulis
    const soal = Object.entries(await baca("latihanSoal")).map(([id, v]) => ({ ...v, id }));
    const progres = Object.fromEntries(await Promise.all(getAllSiswa(jenjang).map(async s => [s.id, await baca(`latihanProgress/${s.id}`)])));
    const patch = rencanaGantiBab({ materi: materiList, tugas, soal, progres }, jenjang, ubah);
    if (Object.keys(patch).length) await update(ref(db), patch);
    fetchLatihanSoal();
  };

  // ─── MISSION MODE ───
  // Config per jenjang: /missionMode/{jenjang} = { active, judul, instruksi, misi:[{key,tipe,refId,wajib,urutan}], sessionId, updatedAt }
  // sessionId dibuat sekali saat PERTAMA diaktifkan, tetap sama selama aktif (jadi kunci dedup kehadiran).
  const [missionData, setMissionData] = useState({});
  useEffect(() => {
    if (!masuk) return;
    const mRef = ref(db, "missionMode");
    const unsub = onValue(mRef, snap => setMissionData(snap.val() || {}), () => setMissionData({}));
    return () => unsub();
  }, [masuk]);
  const getMission = (jenjang) => missionData[jenjang] || null;
  const isMissionActive = (jenjang) => !!(missionData[jenjang] && missionData[jenjang].active);
  const saveMissionConfig = async (jenjang, patch) => {
    const existing = missionData[jenjang] || {};
    let sessionId = existing.sessionId || null;
    const willActive = patch.active !== undefined ? patch.active : existing.active;
    if (willActive && (!existing.active || !sessionId)) sessionId = Date.now().toString();
    await update(ref(db, `missionMode/${jenjang}`), { ...patch, sessionId, updatedAt: Date.now() });
  };

  // ─── LAB 3D (utils/lab-store.js) ───
  const labStore = useLabStore({ db, ref, get, onValue, update, serverTimestamp }, akun);
  // Materi lab dianggap selesai dari hasil labnya, jadi teman sekomputer ikut tercatat walau tidak login
  const labTuntasUntuk = (siswaId, materiId) => { const m = materiList.find(x => x.id === materiId); return m?.tipe === "lab" && labStore.isLabTuntas(siswaId, m.labId); };

  // Penanda materi selesai ditonton (misi nonton) — milik currentUser (siswa).
  const [missionMateriDone, setMissionMateriDone] = useState({});
  useEffect(() => {
    if (!akun?.id) { setMissionMateriDone({}); return; }
    const dRef = ref(db, `missionMateriDone/${currentUser.id}`);
    const unsub = onValue(dRef, snap => setMissionMateriDone(snap.val() || {}), () => setMissionMateriDone({}));
    return () => unsub();
  }, [akun?.id]);
  const isMateriDone = (materiId) => !!missionMateriDone[materiId] || labTuntasUntuk(currentUser?.id, materiId);
  const markMateriDone = async (materiId) => {
    if (!currentUser?.id || !materiId) return;
    await set(ref(db, `missionMateriDone/${currentUser.id}/${materiId}`), true);
  };
  // Versi guru: baca SEMUA penanda materi-done (cuma di-listen kalau guru, hemat kuota).
  const [missionMateriDoneAll, setMissionMateriDoneAll] = useState({});
  useEffect(() => {
    if (currentUser?.role !== "guru") { setMissionMateriDoneAll({}); return; }
    const dRef = ref(db, "missionMateriDone");
    const unsub = onValue(dRef, snap => setMissionMateriDoneAll(snap.val() || {}), () => setMissionMateriDoneAll({}));
    return () => unsub();
  }, [currentUser?.role]);
  const isMateriDoneFor = (siswaId, materiId) => !!(missionMateriDoneAll[siswaId] && missionMateriDoneAll[siswaId][materiId]) || labTuntasUntuk(siswaId, materiId);

  // ─── REKAP SEMESTER ───
  // rekap/{siswaId}/{kunciPeriode} = snapshot beku (dibuat guru saat Terbitkan, lihat utils/rekap-hitung.js).
  // Guru me-listen seluruh node, siswa hanya miliknya sendiri (rules). Siswa hanya boleh menulis dilihatAt.
  const [rekapData, setRekapData] = useState({});
  useEffect(() => {
    if (!akun?.id) { setRekapData({}); return; }
    const path = currentUser.role === "guru" ? "rekap" : `rekap/${currentUser.id}`;
    const u = onValue(ref(db, path), snap => setRekapData(snap.val() || {}), () => setRekapData({}));
    return () => u();
  }, [akun?.id, akun?.role]);
  const getRekapSaya = () => (currentUser?.role === "guru" ? {} : rekapData);
  const getRekapSemua = () => (currentUser?.role === "guru" ? rekapData : {});
  const tandaiRekapDilihat = async (pk) => {
    if (!currentUser?.id || currentUser.role === "guru") return;
    await set(ref(db, `rekap/${currentUser.id}/${pk}/dilihatAt`), Date.now());
  };
  const levelRekap = (poin) => {
    const lv = getLevel(poin || 0);
    return { nama: lv.tierName, sub: String(lv.name || "").split(" ").slice(1).join(" "), tier: Math.max(0, TIERS.findIndex(t => t.id === lv.tierId)) };
  };
  const hitungRekap = (jenjang, periode = getActivePeriode()) => hitungRekapKelas({
    periode,
    siswa: getAllSiswa(jenjang).map(s => ({ id: s.id, nama: s.nama, jenjang: s.jenjang, kelas: s.kelas || "" })),
    tugas: tugas,
    subs: subsLive.current.length ? subsLive.current : subs,
    stats: { ...stats, ...statsLive.current },
    badges: badgesData,
    namaBadge: id => ALL_BADGES.find(b => b.id === id)?.name || null,
    nilaiAkhir: sid => mapelJenjang(jenjang).map(m => { const r = getNilaiAkhirRecord(sid, m, jenjang, periode); return { mapel: m, sts: r.uts, sas: r.uas }; }),
    materiSelesai: sid => Object.values(missionMateriDoneAll[sid] || {}).filter(Boolean).length,
    // Nilai rapor hanya ikut kalau nilai mapel itu sudah diterbitkan ke siswa (tombol Terbitkan di Nilai Akhir)
    rapor: sid => mapelJenjang(jenjang).filter(m => isNilaiPublished(m, jenjang, periode)).map(m => ({ mapel: m, nilai: computeNilaiAkhir(sid, m, jenjang, periode).nilaiAkhir })),
    level: levelRekap,
  });
  // Status per kelas untuk panel guru di Nilai Akhir
  const statusRekap = (jenjang) => {
    const periode = getActivePeriode(), pk = kunciSAS(periode), list = getAllSiswa(jenjang);
    const mapel = mapelJenjang(jenjang);
    const kurang = list.filter(s => mapel.some(m => typeof getNilaiAkhirRecord(s.id, m, jenjang, periode).uas !== "number"));
    const snap = list.map(s => rekapData[s.id]?.[pk]).filter(Boolean);
    return {
      jenjang, jumlah: list.length, sasLengkap: list.length - kurang.length, sasKurang: kurang.map(s => s.nama),
      terbitAt: snap.length ? Math.min(...snap.map(r => r.terbitAt || Date.now())) : null,
      dilihat: snap.filter(r => r.dilihatAt).length, jumlahRekap: snap.length,
    };
  };
  const terbitkanRekap = async (jenjang, ulang = false) => {
    const periode = getActivePeriode(), pk = kunciSAS(periode);
    const { hasil } = hitungRekap(jenjang, periode);
    const now = Date.now(), patch = {};
    for (const [sid, r] of Object.entries(hasil)) {
      const lama = rekapData[sid]?.[pk];
      // JSON round-trip membuang undefined (Firebase menolak undefined)
      patch[`rekap/${sid}/${pk}`] = JSON.parse(JSON.stringify({ ...r, terbitAt: (ulang && lama?.terbitAt) || now, dihitungAt: now, dilihatAt: lama?.dilihatAt || null }));
    }
    if (ulang) getAllSiswa(jenjang).forEach(s => { if (!hasil[s.id] && rekapData[s.id]?.[pk]) patch[`rekap/${s.id}/${pk}`] = null; });
    if (Object.keys(patch).length) await update(ref(db), patch);
    return Object.keys(hasil).length;
  };
  const tarikRekap = async (jenjang) => {
    const pk = kunciSAS(getActivePeriode()), patch = {};
    getAllSiswa(jenjang).forEach(s => { if (rekapData[s.id]?.[pk]) patch[`rekap/${s.id}/${pk}`] = null; });
    if (Object.keys(patch).length) await update(ref(db), patch);
  };

  // Kehadiran: /missionAttendance/{jenjang}/{sessionId}/{siswaId} = { nama, selesaiWajib, totalWajib, lengkap, waktu }
  const [missionAttendance, setMissionAttendance] = useState({});
  useEffect(() => {
    if (!masuk) return;
    const aRef = ref(db, "missionAttendance");
    const unsub = onValue(aRef, snap => setMissionAttendance(snap.val() || {}), () => setMissionAttendance({}));
    return () => unsub();
  }, [masuk]);
  const getAttendance = (jenjang, sessionId) => (missionAttendance[jenjang] && missionAttendance[jenjang][sessionId]) || {};
  const hasAttended = (jenjang, sessionId, siswaId) => !!getAttendance(jenjang, sessionId)[siswaId];
  // Semua sesi satu jenjang { sessionId: { siswaId: record } } — untuk riwayat kehadiran PJJ di layar guru
  const getRiwayatMisi = (jenjang) => missionAttendance[jenjang] || {};
  // Idempoten: key = siswaId. Klik berulang / refresh tidak membuat catatan baru.
  const markAttendance = async (jenjang, sessionId, record) => {
    if (!currentUser?.id || !sessionId) return { already: false, error: "sesi tidak valid" };
    if (hasAttended(jenjang, sessionId, currentUser.id)) return { already: true };
    await set(ref(db, `missionAttendance/${jenjang}/${sessionId}/${currentUser.id}`), {
      ...record, siswaId: currentUser.id, waktu: Date.now()
    });
    return { already: false };
  };
  // Status 1 misi (reuse data penyelesaian yang sudah ada — tidak menyimpan status turunan).
  const isMisiSelesai = (misi, siswaId) => {
    if (!misi) return false;
    if (misi.tipe === "tugas") return hasSub(siswaId, misi.refId);
    if (misi.tipe === "materi") return siswaId === currentUser?.id ? isMateriDone(misi.refId) : isMateriDoneFor(siswaId, misi.refId);
    return false;
  };

  // ─── MODE UJIAN (utils/ujian-store.js) ───
  const ujianStore = useUjianStore({ db, ref, onValue, update, push, serverTimestamp }, akun, { callPush, guruId: () => fbGuru?.id || "fata" });
  // ─── ABSENSI & JADWAL MENGAJAR (utils/absensi-store.js, pindahan AstroLog) ───
  const absensiStore = useAbsensiStore({ db, ref, onValue, update }, akun, { getActivePeriode });
  // ─── ORANG TUA (utils/ortu-store.js) ───
  const ortuStore = useOrtuGuru({ db, ref, onValue, update }, akun, {
    callServer, callPush, getAllSiswa, akunSisa: id => sisaOrtu[id],
    bahan: { tugas, siswa: fbAccounts, absensi: absensiStore._absensi, jadwal: absensiStore.getJadwal(), bel: absensiStore.getBel(), guru: fbGuru, siap: siap && absensiStore.siapAbsensi, kelas: semesterSettings.kelas },
  });

  // Penanda untuk useMemo di layar: berganti juga saat daftar kelas berubah, karena tugas yang tampil ikut berubah
  const daftarTugas = useMemo(() => tugas.slice(), [tugas, semesterSettings.kelas]);
  return { simpanKelas, pindahKelas, jejakKelas, getMateriSemua, hapusSemuaJawaban, ...ujianStore, ...absensiStore, ...labStore, ...ortuStore, addMateriLab, gantiNamaBab, getTugas, getTugasArsip, getTugasSemua, arsipkanTugas, terbitkanUlang, addTugas, deleteTugas, updateTugas, simpanRubrik, duplicateTugas, getTindakLanjut, setTindakLanjut, hapusTindakLanjut, getCatatan, tambahCatatan, hapusCatatan, getSubs, addSub, kumpulkanTugas, nilaiJawabanManual, auditPoinGanda, perbaikiPoinGanda, hitungUlangPoin, samakanPoin, getSeason, mulaiSeason, getPeriodeSeason, getPersiapan, setTanggalPersiapan, simpanSimulasi, hasSub, getSubBy, updateSubmissionNilai, getStats, simpanPrivasi, updateStats, recomputeNilaiStats, resetStreakIfMissed, getLeaderboard, getAllSiswa, addSiswa, deleteSiswa, hapusDataSiswa, resetPassword, isFbAccount, importSiswaBulk, genSiswaId: (n) => genSiswaId(n, new Set(fbAccounts.map(a => a.id))), genPassword, getThread, sendMessage, reaksiPesan, getUnreadCount, markRead, getContacts, getLastMsg, getBroadcasts, getAllBroadcasts, addBroadcast, editBroadcast, deleteBroadcast, addReport, updateReportStatus, deleteReport, getReports, getUnreadReportCount, getNilaiAkhirRecord, computeNilaiAkhir, updateNilaiKolom, updateNilaiManual, updateAsesmenLanjutan, addKolomDinamis, hapusKolomDinamis, getKolomDinamisList, bulkImportNilaiAkhir, getTugasAstrolabAvg, tugasSemester, getSemesterTerbit, getSusulan, isSusulanAktif, addSusulan, removeSusulan, resetSubmission, getAksesRequest, getAksesPending, requestAkses, approveAkses, rejectAkses, getBoosts, getBoostTotal, addBoost, updateBoost, removeBoost, getPhoto, savePhoto, getBadges, awardBadge, removeBadge, isNilaiPublished, publishNilai, unpublishNilai, isOnline, getLastSeen, getOnlineUsers, fbGuru, setCurrentUser, loading, getMateriList, addMateri, addMateriYoutube, addMateriWeb, deleteMateri, updateMateri, loadMateriPages, archiveOldMateri, getRankSnapshot, saveRankSnapshot, getRankMovement, getActivePeriode, setSemesterOverride, closeSemester, bukaSemester, getTanggalSAS, setTanggalSAS, isSemesterClosed, semesterSettings, getLatihanSoal, addLatihanSoal, addLatihanSoalBulk, deleteLatihanSoal, importLatihanFromExcel, getLatihanSeen, markLatihanSeen, resetLatihanProgress, getSkorLatihan, simpanSkorLatihan, getIsiMaju, catatIsi, aturIsi, getProgresLatihanSemua, getMission, isMissionActive, saveMissionConfig, isMateriDone, markMateriDone, isMateriDoneFor, getAttendance, getRiwayatMisi, getRekapSaya, getRekapSemua, tandaiRekapDilihat, hitungRekap, statusRekap, terbitkanRekap, tarikRekap, hasAttended, markAttendance, isMisiSelesai, _tugas: daftarTugas, _subs: subs, _messages: messages, _badgesData: badgesData };
}

// ─── LOGIN ─── (tampilannya di a6/masuk.jsx)
async function masukAkun(id, pw, tutupLangit) {
  let cred;
  // "ortu raka" dan "ortu-raka" sama saja dengan "orturaka"
  try { cred = await signInWithEmailAndPassword(auth, `${id.trim().toLowerCase().replace(/^ortu[\s._-]+/, "ortu")}@astrolab.id`, pw.trim()); }
  catch (e) {
    const salah = ["auth/invalid-credential", "auth/wrong-password", "auth/user-not-found", "auth/invalid-email"].includes(e.code);
    throw new Error(salah ? "ID atau kata sandi salah." : e.code === "auth/network-request-failed" ? "Internet terputus. Cek koneksimu lalu coba lagi." : e.code === "auth/too-many-requests" ? "Terlalu banyak percobaan. Tunggu beberapa menit." : "Belum bisa masuk. Coba lagi sebentar.");
  }
  tutupLangit();
  const snap = await get(ref(db, `users/${cred.user.uid}`));
  if (!snap.exists()) throw new Error("Profil akun ini tidak ditemukan. Kabari gurumu.");
}


// ─── PUSH NOTIFICATIONS HOOK ───
function usePushNotifications(user) {
  const subscriptionRef = useRef(null);
  const [pushPermission, setPushPermission] = useState(
    typeof Notification !== "undefined" ? Notification.permission : "denied"
  );
  const [showPushPrompt, setShowPushPrompt] = useState(false);

  // Check if browser supports push
  const pushSupported = typeof window !== "undefined" && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

  // Register SW and subscribe if already granted
  useEffect(() => {
    if (!user?.id || !pushSupported) return;
    let cancelled = false;

    async function setupPush() {
      // Register service worker
      let reg;
      try {
        reg = await navigator.serviceWorker.register("/sw.js");
        await navigator.serviceWorker.ready;
      } catch (e) {
        console.warn("[Push] SW registration failed:", e.message);
        return;
      }
      if (cancelled) return;

      const perm = Notification.permission;
      setPushPermission(perm);

      // If already granted, subscribe silently
      if (perm === "granted") {
        try {
          let sub = await reg.pushManager.getSubscription();
          if (!sub) {
            sub = await reg.pushManager.subscribe({
              userVisibleOnly: true,
              applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
            });
          }
          if (cancelled) return;
          subscriptionRef.current = sub;
          await callPush("subscribe", { accountId: user.id, subscription: sub.toJSON() });
        } catch (e) {
          console.warn("[Push] Subscribe failed:", e.message);
        }
        // Clear badge when app is opened
        if (navigator.clearAppBadge) navigator.clearAppBadge().catch(() => {});
        return;
      }

      // If "default" (not yet decided), show our custom prompt
      if (perm === "default") {
        setShowPushPrompt(true);
      }
    }

    // Clear badge whenever app becomes visible
    const onVisible = () => { if (!document.hidden && navigator.clearAppBadge) navigator.clearAppBadge().catch(() => {}); };
    document.addEventListener("visibilitychange", onVisible);

    setupPush();
    return () => { cancelled = true; document.removeEventListener("visibilitychange", onVisible); };
  }, [user?.id]);

  // Called when user clicks "Izinkan" in our custom popup
  const requestPushPermission = async () => {
    if (!pushSupported) return;
    const perm = await Notification.requestPermission();
    setPushPermission(perm);
    setShowPushPrompt(false);
    if (perm === "granted") {
      try {
        const reg = await navigator.serviceWorker.ready;
        let sub = await reg.pushManager.getSubscription();
        if (!sub) {
          sub = await reg.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
          });
        }
        subscriptionRef.current = sub;
        await callPush("subscribe", { accountId: user?.id, subscription: sub.toJSON() });
      } catch (e) {
        console.warn("[Push] Subscribe after grant failed:", e.message);
      }
    }
  };

  const dismissPushPrompt = () => setShowPushPrompt(false);

  // Unsubscribe: call on logout to remove this device's subscription
  const unsubscribePush = async () => {
    const sub = subscriptionRef.current;
    if (!sub) return;
    try {
      await sub.unsubscribe();
      subscriptionRef.current = null;
    } catch (e) {
      console.warn("[Push] Unsubscribe failed:", e.message);
    }
  };

  return { unsubscribePush, pushPermission, showPushPrompt, requestPushPermission, dismissPushPrompt };
}

// ─── NOTIFICATIONS HOOK ───
// v2: Pakai data dari useStore (sudah di-listen), TANPA buka onValue listener tambahan.
// Ini menghapus 4 duplicate listener (tugas, submissions, messages, badges) yang boros bandwidth.
function useNotifications(user, store, route) {
  const [notifs, setNotifs] = useState([]);
  const [bootTime] = useState(() => Date.now());
  const [seenIds] = useState(() => new Set());
  const routeRef = useRef(route);
  useEffect(() => { routeRef.current = route; });

  function pushNotif(notif) {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setNotifs(n => [...n, { ...notif, id }]);
    setTimeout(() => setNotifs(n => n.filter(x => x.id !== id)), 5000);
  }
  function dismissNotif(id) {
    setNotifs(n => n.filter(x => x.id !== id));
  }

  // Tugas baru (siswa) — react to store._tugas changes
  const tugasList = store._tugas, memuat = store.loading; // selama datanya belum lengkap belum ada yang bisa disebut baru
  useEffect(() => {
    if (!user || user.role !== "siswa" || memuat) return;
    tugasList.forEach(t => {
      if (!t.createdAt) return;
      const createdMs = new Date(t.createdAt).getTime();
      if (createdMs < bootTime) return;
      if (t.jenjang !== user.jenjang) return;
      if (t.status !== "aktif") return;
      const eventKey = `tugas_${t.id}`;
      if (seenIds.has(eventKey)) return;
      const r = routeRef.current;
      if (r === "tugas" || r === "tugas-detail" || r === "kerjakan") return;
      seenIds.add(eventKey);
      pushNotif({ type: "tugas", title: "Tugas baru!", message: `${t.judul}, ${t.mapel}` });
    });
  }, [tugasList, user?.uid, user?.role, memuat]);

  // Submission baru (guru) — react to store._subs changes
  const subsList = store._subs;
  useEffect(() => {
    if (!user || user.role !== "guru" || memuat) return;
    subsList.forEach(s => {
      if (!s.submittedAt) return;
      const subMs = new Date(s.submittedAt).getTime();
      if (subMs < bootTime) return;
      const eventKey = `sub_${s.id}`;
      if (seenIds.has(eventKey)) return;
      if (routeRef.current === "analisis-tugas") return;
      seenIds.add(eventKey);
      const siswa = store.getAllSiswa().find(x => x.id === s.siswaId);
      const tugas = store.getTugas().find(x => x.id === s.tugasId);
      const siswaName = siswa?.nama || s.siswaId;
      const tugasName = tugas?.judul || "Tugas";
      pushNotif({ type: "submission", title: `${siswaName} mengumpulkan tugas`, message: `${tugasName}${s.nilai != null ? `, nilai ${s.nilai}` : ""}` });
    });
  }, [subsList, user?.uid, user?.role, memuat]);

  // Pesan baru — react to store._messages changes
  const rawMessages = store._messages;
  useEffect(() => {
    if (!user || !user.id || memuat) return;
    Object.entries(rawMessages).forEach(([tid, thread]) => {
      if (!tid.includes(user.id)) return;
      Object.entries(thread).forEach(([msgId, msg]) => {
        if (msg.ts < bootTime) return;
        if (msg.fromId === user.id) return;
        if (msg.toId !== user.id) return;
        const eventKey = `msg_${tid}_${msgId}`;
        if (seenIds.has(eventKey)) return;
        if (routeRef.current === "chat") return;
        seenIds.add(eventKey);
        const siswaList = store.getAllSiswa();
        const guru = store.fbGuru;
        const sender = siswaList.find(x => x.id === msg.fromId) || (guru?.id === msg.fromId ? guru : store.kontakOrtu().find(x => x.id === msg.fromId));
        const senderName = sender?.namaDisplay || sender?.nama || msg.fromId;
        const text = msg.text || "";
        pushNotif({ type: "pesan", title: `Pesan dari ${senderName}`, message: text.length > 60 ? text.slice(0, 60) + "..." : text });
      });
    });
  }, [rawMessages, user?.uid, user?.id, memuat]);

  // Badge baru (siswa) — react to store._badgesData changes
  const badgesData = store._badgesData;
  const prevBadgesRef = useRef(null);
  useEffect(() => {
    if (!user || user.role !== "siswa" || !user.id || memuat) return;
    const myBadges = Object.keys(badgesData[user.id] || {});
    if (prevBadgesRef.current === null) { prevBadgesRef.current = new Set(myBadges); return; }
    const prevSet = prevBadgesRef.current;
    myBadges.forEach(bid => {
      if (prevSet.has(bid)) return;
      const eventKey = `badge_${bid}`;
      if (seenIds.has(eventKey)) return;
      seenIds.add(eventKey);
      const b = ALL_BADGES?.find(x => x.id === bid) || { name: bid };
      // Saat baru mengumpulkan tugas, badge sudah tampil di popup hasil — jangan dobel dengan toast yang menutupi tombolnya
      if (routeRef.current === "kerjakan") return;
      pushNotif({ type: "badge", title: "Badge baru!", message: `${b.name}` });
    });
    prevBadgesRef.current = new Set(myBadges);
  }, [badgesData, user?.uid, user?.role, user?.id, memuat]);

  return { notifs, dismissNotif };
}

// ─── ERROR BOUNDARY ───
class ErrorBoundary extends Component {
  state = { galat: null };
  static getDerivedStateFromError(galat) { return { galat }; }
  componentDidCatch(galat, info) { console.error("[ErrorBoundary]", galat, info); }
  render() { return this.state.galat ? <Gangguan /> : this.props.children; }
}

// Link khusus ujian (dipakai Safe Exam Browser di lab): ...vercel.app/?ujian → siswa langsung ke ruang ujian
const ruteAwalSiswa = () => { try { return new URLSearchParams(window.location.search).has("ujian") ? "ujian" : "home"; } catch { return "home"; } };
// Kunci semester untuk tanggal SAS dan persiapan SAS. Sengaja berbeda dari kunciPeriode di rekap-hitung (yang memakai tanda
// hubung untuk garis miring); datanya sudah terlanjur tersimpan dengan bentuk ini.
const kunciSAS = p => String(p || "").replace(/[.#$/[\]\s]/g, "_");
// Bekal aplikasi orang tua: datanya dibaca sendiri, tidak lewat useStore
const FB_ORTU = { db, ref, get, set, update, push, remove, onValue, query, orderByChild, equalTo, GURU_UID }, EXT_ORTU = { callPush, periodeAktif: getPeriodeAktif, kunciSAS };

const tunggu = ms => new Promise(r => setTimeout(r, ms));
// Profil akun yang masuk. Internet putus bukan alasan melempar orang ke layar masuk: dicoba lagi sampai tersambung.
async function ambilProfil(uid) {
  for (let i = 0; ; i++) {
    try { return (await get(ref(db, `users/${uid}`))).val(); }
    catch (e) { if (i > 90 || /permission|denied/i.test(`${e?.code} ${e?.message}`)) throw e; await tunggu(2000); }
  }
}
const RUMAH = { guru: "home-guru", ortu: "pekan" };

// Layar tiap peran diunduh terpisah, jadi HP siswa tidak ikut mengunduh layar guru. Peran terakhir di perangkat ini diunduh lebih dulu.
const LAYAR = { siswa: () => import("./a6/siswa/aplikasi"), guru: () => import("./a6/guru/aplikasi"), ortu: () => import("./a6/ortu/aplikasi") };
try { LAYAR[localStorage.getItem("a6.peran")]?.().catch(() => {}); } catch { /* penyimpanan ditutup */ }
async function muatLayar(peran) {
  const P = LAYAR[peran] ? peran : "siswa"; try { localStorage.setItem("a6.peran", P); } catch { /* abaikan */ }
  for (let i = 0; ; i++) {
    try { return (await LAYAR[P]()).default; }
    catch (e) {
      // Berkasnya tidak ada lagi karena versi baru baru saja terpasang: halamannya dimuat ulang, paling sering sekali semenit
      let kapan = 0; try { kapan = Number(sessionStorage.getItem("a6.ulang")) || 0; } catch { /* abaikan */ }
      if (i > 1 && navigator.onLine && Date.now() - kapan > 60000) { try { sessionStorage.setItem("a6.ulang", String(Date.now())); } catch { /* abaikan */ } window.location.reload(); await tunggu(10000); }
      if (i > 90) throw e; await tunggu(1500);
    }
  }
}

function AppInner() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true), [Layar, setLayar] = useState(null);
  const store = useStore();
  const { jejak, navigate, kembali, route } = useJejak("home", adalahTab(user?.role));
  const { notifs, dismissNotif } = useNotifications(user, store, route);
  const push = usePushNotifications(user);

  // Firebase Auth — session persist otomatis
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (!firebaseUser) { setUser(null); store.setCurrentUser(null); return; }
        const profile = await ambilProfil(firebaseUser.uid);
        if (!profile) { await signOut(auth); setUser(null); store.setCurrentUser(null); return; }
        const nd = profile.namaDisplay || getFirstName(profile.nama || "") || profile.id, namaDisplay = nd.charAt(0).toUpperCase() + nd.slice(1);
        if (namaDisplay !== profile.namaDisplay) update(ref(db, `users/${firebaseUser.uid}`), { namaDisplay }).catch(() => {});
        const u = { ...profile, uid: firebaseUser.uid, namaDisplay };
        const [L] = await Promise.all([muatLayar(profile.role), Gerhana.janji]); // datang dari layar masuk: tunggu juga langitnya tertutup
        setLayar(() => L);
        setUser(u);
        store.setCurrentUser(u);
        navigate(RUMAH[profile.role] || ruteAwalSiswa(), {}, { reset: true });
        setTimeout(() => setOnline(firebaseUser.uid), 500);
      } catch {
        setUser(null); store.setCurrentUser(null); Gerhana.batal(); // gagal memuat profil: kembali ke layar masuk
      } finally {
        setAuthLoading(false);
      }
    });
    return () => unsub();
  }, []);
  // Langit baru dibuka sesudah datanya ada, jadi layar pertama tidak sempat kosong
  useEffect(() => { if (user && user.role !== "ortu" && !store.loading) Gerhana.buka(); }, [user, store.loading]);

  async function handleLogout() {
    if (user) setOffline(user.uid);
    // Unsubscribe push notifications for this device
    await push.unsubscribePush();
    // Bersihkan cache localStorage, KECUALI autosave kuis (astrolab.quiz.*).
    // Autosave itu satu-satunya salinan jawaban siswa yang belum dikumpulkan — kalau ikut dihapus,
    // siswa yang logout di tengah pengerjaan (atau login ulang karena sesi bermasalah) kehilangan
    // seluruh progresnya. Data ini sudah di-scope per siswa+tugas, jadi aman ditinggal.
    try {
      const keys = Object.keys(localStorage)
        .filter(k => k.startsWith("astrolab.") && !k.startsWith("astrolab.quiz."));
      keys.forEach(k => localStorage.removeItem(k));
    } catch {}
    await signOut(auth);
    setUser(null); store.setCurrentUser(null); navigate("home", {}, { reset: true });
  }

  // Presence
  useEffect(() => {
    if (!user) return;
    setOnline(user.uid);
    const handleVisibility = () => {
      if (document.visibilityState === "visible") setOnline(user.uid);
      else setOffline(user.uid);
    };
    const handleBeforeUnload = () => setOffline(user.uid);
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      setOffline(user.uid);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [user]);

  useEffect(() => { document.documentElement.classList.add("a6"); }, []);
  if (authLoading || (user && (store.loading || !Layar))) return <Pembuka />;
  if (!user) return <Masuk masuk={masukAkun} />;
  return <Layar key={user.uid} user={user} store={store} jejak={jejak} navigate={navigate} kembali={kembali} onLogout={handleLogout} notifs={notifs} dismissNotif={dismissNotif} push={push} fb={FB_ORTU} ext={EXT_ORTU} />;
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppInner />
    </ErrorBoundary>
  );
}
