// Astrolab — Orang tua: data bersama antara guru dan orang tua. Bagian guru dipanggil dari useStore di App.jsx, bagian orang
// tua dari a6/ortu. Firebase dikirim lewat parameter `fb` (hindari import melingkar).
//
// Node Firebase (rules lihat database.rules.json). Orang tua hanya bisa membaca milik anaknya sendiri:
//   ortu/{siswaId}/akun       { id, uid, dibuat }                                  guru
//   ortu/{siswaId}/diri       { nama, hubungan, wa, t }                            guru dan orang tua
//   ortu/{siswaId}/profil     { nama, panggilan, jenjang, rombel, uid }            cermin
//   ortu/{siswaId}/hadir      { 'yyyy-mm-dd': { IPA: 'h'|'s'|'i'|'a' } }           cermin
//   ortu/{siswaId}/tugas      { tugasId: ringkasan } tugas khusus untuk anak ini   cermin
//   ortu/{siswaId}/pesan      { teks, t } pesan guru untuk di rumah                guru
//   ortu/{siswaId}/izin/{k}   { dari, sampai, jenis, ket, oleh, nama, t, dibaca }  orang tua membuat, guru menandai dibaca
//   ortu/{siswaId}/setelan    { kabar: false }                                     orang tua
//   ortu/{siswaId}/minta      { hapus: { t, ket } }                                orang tua
//   ortu/{siswaId}/kabarWa    kapan guru terakhir mengirim ringkasan lewat WhatsApp
//   ortu/_kelas/{jenjang}     { rombel, wali, guru, tugas, jadwal, bel }           cermin, dibaca semua orang tua
//   privasiOrtu/{siswaId}     { foto: false, posisi: false, aktif: false }         dibaca semua akun, ditulis orang tua
//
// "Cermin" = salinan ringkas dari data yang hanya boleh dibaca guru (absensi, jadwal) atau terlalu besar untuk HP orang tua
// (tugas beserta soal dan kuncinya). Aplikasi guru menyamakannya sendiri setiap datanya berubah.
import { mapelDihapus, pasangKelas } from "./kelas";
import { useEffect, useRef, useState } from "react";
import { getFirstName } from "./helpers";
import { dariIso, isoTgl } from "./jadwal";
import { rataTugas, semesterTerbit, tugasSemester } from "./tugas";

export const HUBUNGAN = ["Ibu", "Ayah", "Wali"];
export const JENIS_IZIN = { sakit: "Sakit", keluarga: "Acara keluarga", lain: "Keperluan lain" };
export const PRIVASI_ORTU = ["foto", "posisi", "aktif"];
const HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"], BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

// ─── Nama dan nomor ───
export const idOrtu = siswaId => "ortu" + siswaId;
export const panggilanAnak = p => p?.panggilan || p?.namaDisplay || getFirstName(p?.nama || "") || "anak Anda";
const depan = nama => getFirstName(String(nama || "").replace(/^(ibu|bu|buk|bunda|bapak|pak|ayah)\s+/i, "").trim());
// "Bu Ratna", "Pak Rahmat", atau "Ayah dan Ibu Raka" selama namanya belum diisi
export const sapaOrtu = (diri, anak) => { const n = depan(diri?.nama); return !n ? `Ayah dan Ibu ${panggilanAnak(anak)}` : diri.hubungan === "Ibu" ? `Bu ${n}` : diri.hubungan === "Ayah" ? `Pak ${n}` : n; };
export const peranOrtu = (diri, anak) => `${diri?.nama && diri.hubungan ? diri.hubungan : "Orang tua"} ${panggilanAnak(anak)}`;
export function waBaku(v) { let d = String(v || "").replace(/\D/g, ""); if (d.startsWith("0")) d = "62" + d.slice(1); else if (d.startsWith("8")) d = "62" + d; return /^62\d{8,12}$/.test(d) ? d : ""; }
export const waTampil = v => { const d = waBaku(v); return d ? "0" + d.slice(2).replace(/^(\d{3})(\d{4})(\d+)$/, "$1-$2-$3") : ""; };
export const tautWa = (wa, teks) => `https://wa.me/${waBaku(wa)}?text=${encodeURIComponent(teks)}`;

// ─── Tanggal ───
const tgl1 = (iso, hari = true) => { const d = dariIso(iso); return `${hari ? HARI[d.getDay()] + ", " : ""}${d.getDate()} ${BULAN[d.getMonth()]}`; };
export const tulisRentang = (a, z) => (a === z ? tgl1(a) : a.slice(0, 7) === z.slice(0, 7) ? `${dariIso(a).getDate()} ${dariIso(z).getDate() - dariIso(a).getDate() === 1 ? "dan" : "sampai"} ${tgl1(z, false)}` : `${tgl1(a, false)} sampai ${tgl1(z, false)}`);
export const semuaHari = (a, z) => { const L = [], d = dariIso(a), n = +dariIso(z); for (let i = 0; i < 120 && +d <= n; i++) { L.push(isoTgl(d)); d.setDate(d.getDate() + 1); } return L; };
export const hariSekolah = (a, z, sabtu = false) => semuaHari(a, z).filter(t => { const w = dariIso(t).getDay(); return w && (w < 6 || sabtu); }).length;
export const izinPada = (izin, iso) => Object.entries(izin || {}).map(([k, x]) => ({ ...x, k })).filter(x => x.dari <= iso && iso <= x.sampai).sort((a, b) => (b.t || 0) - (a.t || 0))[0] || null;

// Isi surat, dipakai kertas di HP orang tua dan di layar guru
export function isiSurat({ izin, anak, guru, wali, rombel: r0, diri }) {
  const rombel = String(r0 || "").replace(/-/g, "\u2011"); // "VII-3" tidak terpatah di ujung baris
  const n = anak.nama || panggilanAnak(anak), r = tulisRentang(izin.dari, izin.sampai), p = panggilanAnak(anak), pengirim = depan(izin.nama || diri?.nama) ? izin.nama || diri.nama : `Orang tua ${p}`;
  return {
    kepada: `Yth. ${/^(bu|buk|ibu)\b/i.test(guru?.panggilan || "") ? "Ibu" : "Bapak"} ${guru?.nama || "Guru"}${wali ? `, wali kelas ${rombel}` : `, guru ${guru?.mapel || "IPA"} kelas ${rombel}`}.`,
    isi: izin.jenis === "sakit" ? `${n} sakit, jadi tidak bisa masuk sekolah ${r}.` : `${n} izin tidak masuk sekolah ${r} karena ${izin.jenis === "keluarga" ? "acara keluarga" : "ada keperluan"}.`,
    ket: izin.ket || "", tutup: izin.jenis === "sakit" ? "Mohon izinnya. Terima kasih." : "Terima kasih.",
    pengirim: pengirim.startsWith("Orang tua") ? pengirim : `${pengirim}, ${(izin.hubungan || diri?.hubungan || "orang tua").toLowerCase()} ${p}`,
  };
}

// ─── Cermin ───
const bersih = x => { // bentuk baku: tanpa yang kosong, kunci terurut, supaya bisa dibandingkan dengan isi Firebase
  if (x === null || x === undefined || x === "") return undefined;
  if (typeof x !== "object") return x;
  const o = {}; Object.keys(x).sort().forEach(k => { const v = bersih(x[k]); if (v !== undefined) o[k] = v; });
  return Object.keys(o).length ? o : undefined;
};
export const samaIsi = (a, b) => JSON.stringify(bersih(a)) === JSON.stringify(bersih(b));
const LAMA = 200 * 86400000, waktu = v => (typeof v === "number" ? v : Date.parse(v) || 0);
const ringkas = t => ({ judul: t.judul || "Tugas", mapel: t.mapel || "IPA", bab: t.materi, deadline: t.deadline, dibuat: waktu(t.scheduledAt || t.createdAt) || undefined, n: (Array.isArray(t.soal) ? t.soal : Object.values(t.soal || {})).length || undefined, latihan: t.graded === false ? true : undefined, periode: t.periode, ...(t.arsip ? { arsip: true, arsipAt: t.arsipAt } : {}) });
const layak = (t, kini) => t.status !== "scheduled" && kini - waktu(t.createdAt) < 2 * LAMA; // termasuk yang diarsipkan: masih menghitung nilai semester lalu
export function cerminKelas(jenjang, { tugas, jadwal, bel, guru, wali, rombel, kini = Date.now() }) {
  return bersih({
    rombel, wali: wali === jenjang ? true : undefined, guru: guru && { id: guru.id, nama: guru.nama, panggilan: guru.namaDisplay, mapel: guru.mapel },
    tugas: Object.fromEntries(tugas.filter(t => t.jenjang === jenjang && !Array.isArray(t.assignedTo) && layak(t, kini) && !mapelDihapus(jenjang, t.mapel)).map(t => [t.id, ringkas(t)])),
    jadwal: Object.fromEntries(jadwal.filter(s => s.jenjang === jenjang).map(s => [s.id, { hari: s.hari, mulai: s.mulai, selesai: s.selesai, mapel: s.mapel }])),
    bel: bel && { mulai: bel.mulai, jp: bel.jp, jeda: bel.jeda, hari: bel.hari },
  });
}
export function cerminAnak(s, { tugas, absensi, rombel, kini = Date.now() }) {
  const hadir = {}, batas = isoTgl(kini - LAMA);
  Object.entries(absensi || {}).forEach(([key, tgl]) => { const [j, ...m] = key.split("_"); if (j !== s.jenjang) return; Object.entries(tgl || {}).forEach(([t, r]) => { if (t >= batas) (hadir[t] ||= {})[m.join("_")] = r?.st?.[s.id] || "h"; }); });
  return {
    profil: bersih({ nama: s.nama, panggilan: s.namaDisplay, jenjang: s.jenjang, rombel, uid: s.uid }), hadir: bersih(hadir),
    tugas: bersih(Object.fromEntries(tugas.filter(t => t.jenjang === s.jenjang && Array.isArray(t.assignedTo) && t.assignedTo.includes(s.id) && layak(t, kini)).map(t => [t.id, ringkas(t)]))),
  };
}

// Pendengar yang dipasang ulang sendiri: Firebase membatalkannya selamanya begitu ditolak (rules belum dipasang)
const dengar = (onValue, target, onData, onGagal, jeda = 20000) => {
  let lepas = () => {}, mati = false, t = null;
  const pasang = () => { lepas = onValue(target, s => onData(s.val()), () => { onGagal?.(); if (!mati) t = setTimeout(pasang, jeda); }); };
  pasang();
  return () => { mati = true; clearTimeout(t); lepas(); };
};

// ─── Bagian guru ───
export function useOrtuGuru(fb, currentUser, ext) {
  const { db, ref, onValue, update } = fb, isGuru = currentUser?.role === "guru";
  const [ortu, setOrtu] = useState({}), [ortuSiap, setOrtuSiap] = useState(null); // null: belum tahu, false: rules baru belum dipasang
  const [privasi, setPrivasi] = useState({}), nTulis = useRef(0);
  useEffect(() => {
    if (!isGuru) { setOrtu({}); setOrtuSiap(null); return; }
    return dengar(onValue, ref(db, "ortu"), v => { setOrtu(v || {}); setOrtuSiap(true); }, () => setOrtuSiap(false));
  }, [isGuru]);
  // Pilihan orang tua soal apa yang terlihat teman. Dibaca siswa dan guru.
  useEffect(() => { if (!currentUser?.id || currentUser.role === "ortu") { setPrivasi({}); return; } return dengar(onValue, ref(db, "privasiOrtu"), v => setPrivasi(v || {}), () => setPrivasi({}), 60000); }, [currentUser?.id, currentUser?.role]);

  const getOrtu = sid => (sid && sid[0] !== "_" && ortu[sid]?.akun ? ortu[sid] : null);
  const daftarOrtu = () => Object.entries(ortu).filter(([k, o]) => k[0] !== "_" && o?.akun).map(([siswaId, o]) => ({ ...o, siswaId }));
  const waliKelas = () => { const w = ortu._kelas?._wali; return w === undefined ? "VII" : w === "-" ? null : w; };
  const setWaliKelas = j => update(ref(db), { "ortu/_kelas/_wali": j || "-" });
  const kontakOrtu = () => { const S = ext.getAllSiswa(); return daftarOrtu().map(o => { const s = S.find(x => x.id === o.siswaId) || o.profil || {}; return { id: o.akun.id, uid: o.akun.uid, role: "ortu", jenjang: "ORTU", anak: o.siswaId, nama: sapaOrtu(o.diri, s), ket: `${peranOrtu(o.diri, s)}, kelas ${s.jenjang || ""}`.replace(/, kelas $/, "") }; }); };

  // Akun orang tua dibuat server (sama seperti akun siswa), lalu perannya diganti di sini sebelum dipakai siapa pun
  const buatOrtu = async (s, { password, diri } = {}) => {
    const id = idOrtu(s.id), sisa = ext.akunSisa(id), nama = diri?.nama?.trim() || "";
    if (getOrtu(s.id)) throw new Error("Orang tua siswa ini sudah punya akun");
    const uid = sisa?.uid ? (await ext.callServer("reset-password", { uid: sisa.uid, id, newPassword: password }), sisa.uid)
      : (await ext.callServer("create", { id, password, nama: nama || `Orang tua ${s.nama}`, namaDisplay: nama || `Orang tua ${panggilanAnak(s)}`, jenjang: "ORTU", kelas: "Orang tua" })).uid;
    try {
      await update(ref(db), {
        [`users/${uid}/role`]: "ortu", [`users/${uid}/anak`]: s.id, [`users/${uid}/anakUid`]: s.uid || null, [`accounts/${id}`]: null,
        [`ortu/${s.id}/akun`]: { id, uid, dibuat: Date.now() }, [`ortu/${s.id}/diri`]: nama ? { nama, hubungan: diri.hubungan || "Ibu", wa: waBaku(diri.wa) || null, t: Date.now() } : null,
      });
    } catch (e) { await ext.callServer("delete", { uid, id }).catch(() => {}); throw e; }
    return { id, uid, password };
  };
  const simpanDiriOrtu = (sid, d) => update(ref(db), { [`ortu/${sid}/diri`]: d?.nama?.trim() ? { nama: d.nama.trim().slice(0, 60), hubungan: HUBUNGAN.includes(d.hubungan) ? d.hubungan : "Ibu", wa: waBaku(d.wa) || null, t: Date.now() } : null });
  const sandiOrtu = async (sid, pw) => { const o = getOrtu(sid); if (!o) throw new Error("Belum ada akun orang tua"); await ext.callServer("reset-password", { uid: o.akun.uid, id: o.akun.id, newPassword: pw }); return { id: o.akun.id, password: pw }; };
  const hapusOrtu = async sid => { const o = getOrtu(sid); if (!o) return; await ext.callServer("delete", { uid: o.akun.uid, id: o.akun.id }); await update(ref(db), { [`ortu/${sid}`]: null, [`privasiOrtu/${sid}`]: null }); };
  const pesanRumah = (sid, teks) => update(ref(db), { [`ortu/${sid}/pesan`]: teks?.trim() ? { teks: teks.trim().slice(0, 400), t: Date.now() } : null });
  const tandaiKabarWa = sid => update(ref(db), { [`ortu/${sid}/kabarWa`]: Date.now() });
  const tolakMinta = sid => update(ref(db), { [`ortu/${sid}/minta`]: null });

  // Surat izin
  const suratOrtu = () => daftarOrtu().flatMap(o => Object.entries(o.izin || {}).map(([k, x]) => ({ ...x, k, siswaId: o.siswaId, diri: o.diri }))).sort((a, b) => (b.t || 0) - (a.t || 0));
  const getIzin = (sid, iso) => izinPada(ortu[sid]?.izin, iso);
  const bacaSurat = async x => {
    if (x.dibaca || !ortu[x.siswaId]?.izin?.[x.k]) return; await update(ref(db), { [`ortu/${x.siswaId}/izin/${x.k}/dibaca`]: Date.now() });
    const o = ortu[x.siswaId]; ext.callPush("send", { targetAccountId: o.akun?.id, title: "Suratnya sudah dibaca", body: `Izin ${panggilanAnak(o.profil)}, ${tulisRentang(x.dari, x.sampai)}`, tag: `izin-${x.k}` })?.catch?.(() => {});
  };

  // ─── Menyamakan cermin ───
  const { tugas, siswa, absensi, jadwal, bel, guru, siap, kelas } = ext.bahan;
  useEffect(() => {
    if (!isGuru || !ortuSiap || !siap || !siswa.length || nTulis.current > 80) return;
    const t = setTimeout(() => {
      const D = daftarOrtu(), patch = {}, taruh = (jalur, baru, lama) => { if (!samaIsi(baru, lama)) patch[jalur] = baru ?? null; }, rombel = j => jadwal.find(s => s.jenjang === j)?.rombel || Object.entries(absensi).filter(([k]) => k.startsWith(j + "_")).flatMap(([, v]) => Object.values(v)).find(r => r?.rombel)?.rombel || j;
      if (!D.length) return;
      [...new Set(D.map(o => siswa.find(s => s.id === o.siswaId)?.jenjang).filter(Boolean))].forEach(j => taruh(`ortu/_kelas/${j}`, cerminKelas(j, { tugas, jadwal, bel, guru, wali: waliKelas(), rombel: rombel(j) }), ortu._kelas?.[j]));
      const kosong = !Object.keys(absensi).length;
      D.forEach(o => { const s = siswa.find(x => x.id === o.siswaId); if (!s) return; const c = cerminAnak(s, { tugas, absensi, rombel: rombel(s.jenjang) }); taruh(`ortu/${s.id}/profil`, c.profil, o.profil); if (!kosong) taruh(`ortu/${s.id}/hadir`, c.hadir, o.hadir); taruh(`ortu/${s.id}/tugas`, c.tugas, o.tugas); });
      if (Object.keys(patch).length) { nTulis.current++; update(ref(db), patch).catch(() => {}); }
    }, 700);
    return () => clearTimeout(t);
  }, [isGuru, ortuSiap, siap, ortu, tugas, siswa, absensi, JSON.stringify(jadwal), JSON.stringify(bel || 0), JSON.stringify(kelas || 0), guru?.namaDisplay]);

  return { ortuSiap, getOrtu, daftarOrtu, kontakOrtu, waliKelas, setWaliKelas, buatOrtu, simpanDiriOrtu, sandiOrtu, hapusOrtu, pesanRumah, tandaiKabarWa, tolakMinta, suratOrtu, getIzin, bacaSurat, privasiOrtu: privasi };
}

// ─── Bagian orang tua ───
// Mengembalikan data dan juga fungsi dengan nama yang sama seperti useStore, supaya layar Rapor dan Obrolan bisa dipakai ulang.
export function useOrtu(fb, user, ext) {
  const { db, ref, get, set, update, push, remove, onValue, query, orderByChild, equalTo, GURU_UID } = fb, anak = user.anak;
  const [D, setD] = useState({}), [foto, setFoto] = useState({}), jenjang = D.milik?.profil?.jenjang, [lama, setLama] = useState(false); pasangKelas(D.semester?.kelas);
  useEffect(() => {
    if (!anak) return; const taruh = k => v => setD(d => ({ ...d, [k]: v || {} })), milikAnak = p => query(ref(db, p), orderByChild("siswaId"), equalTo(anak));
    const L = [["milik", ref(db, `ortu/${anak}`)], ["stats", ref(db, `stats/${anak}`)], ["subs", milikAnak("submissions")], ["susulan", milikAnak("susulan")], ["umum", ref(db, "broadcasts")], ["terbit", ref(db, "nilaiPublish")], ["semester", ref(db, "settings/semester")], ["guru", ref(db, `users/${GURU_UID}`)], ["hadirGuru", ref(db, `presence/${GURU_UID}`)], ["privasi", ref(db, `privasiOrtu/${anak}`)]].map(([k, r]) => dengar(onValue, r, taruh(k), () => setD(d => (k in d ? d : { ...d, [k]: {} })), k === "milik" ? 8000 : 30000));
    const t = setTimeout(() => setLama(true), 20000);
    return () => { clearTimeout(t); L.forEach(f => f()); };
  }, [anak]);
  const guruId = D.guru?.id || "fata", utas = [user.id, guruId].sort().join("__");
  useEffect(() => { if (!D.guru) return; return dengar(onValue, ref(db, `messages/${utas}`), v => setD(d => ({ ...d, utas: v || {} })), () => {}); }, [utas, !D.guru]);
  useEffect(() => { if (!jenjang) return; return dengar(onValue, ref(db, `ortu/_kelas/${jenjang}`), v => setD(d => ({ ...d, kelas: v || {} })), () => setD(d => (d.kelas ? d : { ...d, kelas: {} }))); }, [jenjang]);
  useEffect(() => { [[anak, user.anakUid], [guruId, GURU_UID]].forEach(([k, uid]) => { if (uid) get(ref(db, `photos/${uid}`)).then(s => s.val() && setFoto(f => ({ ...f, [k]: s.val() }))).catch(() => {}); }); }, [anak, user.anakUid, guruId]);

  const M = D.milik || {}, K = D.kelas || {}, profil = M.profil || { nama: "", jenjang: "" }, guru = { id: guruId, uid: GURU_UID, role: "guru", nama: D.guru?.nama || K.guru?.nama || "M. Hasanul Fatta", namaDisplay: D.guru?.namaDisplay || K.guru?.panggilan || "Pak Fatta", mapel: D.guru?.mapel || K.guru?.mapel };
  const daftar = o => Object.entries(o || {}).map(([id, v]) => ({ ...v, id }));
  const tugas = [...daftar(K.tugas), ...daftar(M.tugas).map(t => ({ ...t, khusus: true }))].map(t => ({ ...t, materi: t.bab, createdAt: t.dibuat, jenjang, status: "aktif", graded: !t.latihan, ...(t.khusus ? { assignedTo: [anak] } : {}) }));
  const subs = daftar(D.subs), susulan = D.susulan || {}, namaSaya = sapaOrtu(M.diri, profil);
  const kirimPush = (title, body, tag) => ext.callPush("send", { targetAccountId: guruId, title, body, tag })?.catch?.(() => {});
  const getSusulan = tid => susulan[`${tid}_${anak}`] || null, isSusulanAktif = tid => { const s = getSusulan(tid); return !!s && new Date(s.deadlineBaru).getTime() > Date.now(); };
  const berjalan = D.semester?.override || ext.periodeAktif(), terbit = (m, j, p) => (D.terbit || {})[`${m}_${j}_${p}`.replace(/[.#$/[\]]/g, "-")], hitungan = (m, j, p = berjalan) => tugasSemester(tugas, m, j, p, berjalan, terbit(m, j, p));
  const pesan = Object.entries(D.utas || {}).map(([key, v]) => ({ ...v, key })).sort((a, b) => a.ts - b.ts);

  return {
    siap: !!D.milik && !!D.stats && !!D.subs && (!!D.kelas || (!!D.milik && !jenjang)) || lama, milik: M, kelas: K, profil, stats: D.stats || {}, izin: Object.entries(M.izin || {}).map(([k, x]) => ({ ...x, k })).sort((a, b) => (b.t || 0) - (a.t || 0)), privasi: D.privasi || {}, namaSaya,
    anakId: anak,
    // Nama yang sama dengan useStore
    fbGuru: guru, getTugas: () => tugas.filter(t => !t.arsip && !(Date.now() - t.dibuat > LAMA)), getTugasSemua: () => tugas, getSubs: () => subs, getSubBy: (sid, tid) => subs.find(s => s.tugasId === tid), hasSub: (sid, tid) => subs.some(s => s.tugasId === tid), getSusulan, isSusulanAktif,
    getActivePeriode: () => berjalan, getTanggalSAS: p => D.semester?.tanggalSAS?.[ext.kunciSAS(p || berjalan)] || null,
    isNilaiPublished: (m, j, p) => !!terbit(m, j, p)?.published, getSemesterTerbit: () => semesterTerbit(D.terbit), tugasSemester: hitungan, getTugasAstrolabAvg: (sid, m, j, p) => rataTugas(hitungan(m, j, p), subs, isSusulanAktif, anak, m, j),
    getBroadcasts: () => daftar(D.umum).filter(b => b.expiresAt > Date.now() && (b.target === "semua" || b.target === jenjang)).sort((a, b) => b.createdAt - a.createdAt),
    getPhoto: id => foto[id === GURU_UID ? guruId : id === user.anakUid ? anak : id] || null, isOnline: id => (id === guruId || id === GURU_UID) && !!D.hadirGuru?.online, getLastSeen: id => (id === guruId || id === GURU_UID ? D.hadirGuru?.lastSeen || null : null),
    getContacts: () => [guru], getThread: () => pesan, getLastMsg: () => pesan[pesan.length - 1] || null, getUnreadCount: () => pesan.filter(m => m.toId === user.id && !m.read).length, getAksesRequest: () => null, getAllSiswa: () => [],
    markRead: async () => { const p = {}; pesan.forEach(m => { if (m.toId === user.id && !m.read) p[`messages/${utas}/${m.key}/read`] = true; }); if (Object.keys(p).length) await update(ref(db), p); },
    reaksiPesan: (a, b, key, reaksi) => set(ref(db, `messages/${utas}/${key}/reaksi`), reaksi || null),
    sendMessage: async (a, b, text, o = {}) => { const teks = text.trim(); if (!teks && !o.imageData) return; const m = { fromId: user.id, toId: guruId, text: teks, ts: Date.now() }; if (o.type) m.type = o.type; if (o.imageData) m.imageData = o.imageData; await set(push(ref(db, `messages/${utas}`)), m); kirimPush(`Pesan dari ${namaSaya}`, teks ? teks.slice(0, 80) : "Foto", `msg-${utas}`); },
    // Milik orang tua
    kirimIzin: async x => {
      const r = push(ref(db, `ortu/${anak}/izin`)), d = { dari: x.dari, sampai: x.sampai, jenis: x.jenis, oleh: user.uid, t: Date.now() }; if (x.ket?.trim()) d.ket = x.ket.trim().slice(0, 300); if (M.diri?.nama) { d.nama = M.diri.nama; if (M.diri.hubungan) d.hubungan = M.diri.hubungan; }
      await set(r, d); kirimPush(`${panggilanAnak(profil)} ${x.jenis === "sakit" ? "sakit" : "izin"}`, `${tulisRentang(x.dari, x.sampai)}${x.jenis === "sakit" ? "" : `, ${JENIS_IZIN[x.jenis].toLowerCase()}`}`, `izin-${r.key}`); return r.key;
    },
    batalIzin: k => remove(ref(db, `ortu/${anak}/izin/${k}`)),
    simpanDiri: d => set(ref(db, `ortu/${anak}/diri`), { nama: d.nama.trim().slice(0, 60), hubungan: HUBUNGAN.includes(d.hubungan) ? d.hubungan : "Ibu", ...(waBaku(d.wa) ? { wa: waBaku(d.wa) } : {}), t: Date.now() }),
    setPrivasi: (k, nyala) => set(ref(db, `privasiOrtu/${anak}/${k}`), nyala ? null : false),
    setKabar: nyala => set(ref(db, `ortu/${anak}/setelan/kabar`), nyala ? null : false),
    mintaHapus: ket => set(ref(db, `ortu/${anak}/minta/hapus`), { t: Date.now(), ...(ket?.trim() ? { ket: ket.trim().slice(0, 300) } : {}) }).then(() => kirimPush(`${namaSaya} meminta data ${panggilanAnak(profil)} dihapus`, "Buka Orang tua untuk menjawabnya", "ortu-minta")),
    batalMinta: () => remove(ref(db, `ortu/${anak}/minta/hapus`)),
  };
}
