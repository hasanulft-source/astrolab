// Hitungan untuk layar guru: murni, tanpa tampilan dan tanpa menulis ke Firebase.
import { normal, verifikasiSandbox } from "./rumus";
import { deadlineEnd } from "./tugas";
import { NAMA_TIPE } from "./kuis-nilai";
import { getLevel } from "../components/gamification";

export const KKTP = 70;
const HARI = 864e5;
const avg = a => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
const bulat = v => (v == null ? null : Math.round(v));
const tglPanjang = ms => new Date(ms).toLocaleDateString("id-ID", { day: "numeric", month: "long" });

// Penerima tugas: tugas personal hanya siswa yang di-assign
export const penerimaTugas = (t, siswa) => (Array.isArray(t.assignedTo) ? siswa.filter(s => t.assignedTo.includes(s.id)) : siswa);

export const perluDinilai = sub => (sub.soalResults || []).filter(r => r.statusNilai === "perlu_dinilai").length;

// Sisa waktu tugas dalam kata
export function labelTenggat(t, now) {
  if (!t.deadline) return { label: "Tanpa tenggat", segera: false, lewat: false };
  const end = deadlineEnd(t.deadline);
  if (end < now) return { label: "Lewat tenggat", segera: false, lewat: true };
  const a = new Date(now); a.setHours(0, 0, 0, 0);
  const b = new Date(end); b.setHours(0, 0, 0, 0);
  const hari = Math.round((b - a) / HARI);
  if (hari === 0) return { label: "Berakhir hari ini", segera: true, lewat: false };
  if (hari === 1) return { label: "Berakhir besok", segera: true, lewat: false };
  return { label: `${hari} hari lagi`, segera: false, lewat: false };
}

export const cariHasil = (sub, s, i) => (sub.soalResults || []).find(x => (x.soalId && x.soalId === s.id) || (!x.soalId && x.origIdx === i));

export const tingkat = p => (p == null ? "Belum ada data" : p >= 80 ? "Mudah" : p >= 50 ? "Sedang" : "Sulit");

export const LABEL_TIPE = { pg: "Pilihan ganda", tf: "Benar/salah", komplex: "PG kompleks", pasang: "Menjodohkan", excel: "Tabel", pseudocode: "Pseudocode", debug: "Debug kode", essay: "Esai", refleksi: "Refleksi", sandbox: "Sandbox Terverifikasi" };

// Sebaran pilihan jawaban (pg/tf/excel: pickedAnswer; komplex: pickedMulti)
export function sebaranOpsi(s, hasil) {
  const opsi = s.type === "tf" ? ["Benar", "Salah"] : (s.opsi || []);
  if (!opsi.length || !["pg", "tf", "excel", "komplex"].includes(s.type)) return null;
  const kunci = s.type === "komplex" ? new Set(s.jawaban || []) : new Set([s.jawaban]);
  const n = opsi.map((_, k) => hasil.filter(r => (s.type === "komplex" ? (r.pickedMulti || []).includes(k) : r.pickedAnswer === k)).length);
  const kosong = s.type === "komplex" ? 0 : hasil.filter(r => r.pickedAnswer === null || r.pickedAnswer === undefined).length;
  return { opsi: opsi.map((teks, k) => ({ k: String.fromCharCode(65 + k), teks, n: n[k], kunci: kunci.has(k) })), kosong, total: hasil.length };
}

export function analisisSandbox(s, i, subs) {
  const hasil = subs.map(sub => ({ sub, r: cariHasil(sub, s, i) })).filter(x => x.r);
  const lolos = hasil.filter(x => x.r.correct === true);
  const dilewati = hasil.filter(x => x.r.status === "dilewati");
  const percobaan = avg(lolos.map(x => (Number(x.r.percobaan) || 0) + 1));
  const sel = (s.jawaban || []).map(j => {
    let ok = 0, dicek = 0;
    const salah = {};
    hasil.forEach(({ r }) => {
      if (!r.rumus) return;
      dicek++;
      const v = verifikasiSandbox(s, r.rumus).sel[j.sel];
      if (v?.ok) { ok++; return; }
      const f = normal(r.rumus[j.sel]) || "(kosong)";
      salah[f] = salah[f] || { rumus: f, alasan: v?.alasan || "", n: 0 };
      salah[f].n++;
    });
    return { sel: j.sel, fungsi: (j.fungsi || []).join(", "), kunci: j.rumusKunci || "", ok, dicek,
      pct: dicek ? Math.round(ok / dicek * 100) : null, salah: Object.values(salah).sort((a, b) => b.n - a.n).slice(0, 2), sempurna: dicek > 0 && ok === dicek };
  }).sort((a, b) => (a.pct ?? 101) - (b.pct ?? 101));
  const lanjutan = (s.lanjutan || []).map((q, k) => {
    const rs = subs.map(sub => (sub.soalResults || []).find(x => x.soalId === `${s.id}#${k}`)).filter(Boolean);
    const benar = rs.filter(r => r.correct === true).length;
    const pct = rs.length ? Math.round(benar / rs.length * 100) : null;
    const dist = sebaranOpsi({ type: "pg", opsi: q.opsi, jawaban: q.jawaban }, rs);
    const salahTerbanyak = dist ? dist.opsi.filter(o => !o.kunci).sort((a, b) => b.n - a.n)[0] : null;
    const catatan = salahTerbanyak && rs.length && salahTerbanyak.n / rs.length >= 0.25
      ? `Pilihan "${salahTerbanyak.teks}" dipilih ${salahTerbanyak.n} siswa.` : null;
    const dariDilewati = dilewati.length ? dilewati.filter(({ sub }) => (sub.soalResults || []).some(x => x.soalId === `${s.id}#${k}` && x.correct === true)).length : null;
    return { k, tanya: q.pertanyaan, pct, catatan, dariDilewati };
  });
  const tersulit = lanjutan.filter(l => l.pct != null).sort((a, b) => a.pct - b.pct)[0];
  return {
    i, soal: s, total: hasil.length, lolos: lolos.length, dilewati: dilewati.length,
    belum: hasil.length - lolos.length - dilewati.length,
    pctLolos: hasil.length ? Math.round(lolos.length / hasil.length * 100) : null,
    percobaan: percobaan == null ? null : Math.round(percobaan * 10) / 10,
    sel, lanjutan,
    wawasan: tersulit && dilewati.length
      ? `Dari ${dilewati.length} siswa yang melewati sandbox, ${tersulit.dariDilewati} menjawab lanjutan ${tersulit.k + 1} dengan benar.` : null,
  };
}

export function hitungAnalisis(t, subsAll, siswaKelas, { hanyaBawah = false } = {}) {
  const penerima = penerimaTugas(t, siswaKelas);
  const idPenerima = new Set(penerima.map(s => s.id));
  const subsTugas = subsAll.filter(s => s.tugasId === t.id);
  const nilai = subsTugas.filter(s => typeof s.nilai === "number").map(s => s.nilai);
  const rata = bulat(avg(nilai));
  const tercapai = nilai.filter(v => v >= KKTP).length;
  const subs = hanyaBawah ? subsTugas.filter(s => (s.nilai || 0) < KKTP) : subsTugas;

  const BIN = [["< 50", 0, 49], ["50–59", 50, 59], ["60–69", 60, 69], ["70–79", 70, 79], ["80–89", 80, 89], ["90–100", 90, 100]];
  const bins = BIN.map(([label, lo, hi]) => ({ label, n: nilai.filter(v => v >= lo && v <= hi + 0.999).length, bawah: hi < KKTP }));

  const sandbox = [], soalLain = [], daftarSoal = Array.isArray(t.soal) ? t.soal : Object.values(t.soal || {});
  daftarSoal.forEach((s, i) => {
    if (s.type === "sandbox") { sandbox.push(analisisSandbox(s, i, subs)); return; }
    const semua = subs.map(sub => ({ sub, r: cariHasil(sub, s, i) })).filter(x => x.r), hasil = semua.map(x => x.r);
    let benar, dihitung, manual = false;
    if (s.type === "essay") {
      manual = true;
      const dn = hasil.filter(r => r.statusNilai === "dinilai");
      dihitung = dn.length; benar = dn.filter(r => (r.nilaiEssay || 0) >= 60).length;
    } else if (s.type === "refleksi") {
      manual = true; dihitung = 0; benar = 0;
    } else { dihitung = hasil.length; benar = hasil.filter(r => r.correct === true).length; }
    const pct = dihitung ? Math.round(benar / dihitung * 100) : null;
    soalLain.push({ i, soal: s, no: i + 1, tipe: NAMA_TIPE[s.type] || s.type, pct, label: s.type === "refleksi" ? "Tidak dinilai benar/salah" : tingkat(pct),
      manual, belumDinilai: hasil.filter(r => r.statusNilai === "perlu_dinilai").length, sebaran: sebaranOpsi(s, hasil), rincian: rincianSoal(s, hasil), keliru: semua.filter(x => (s.type === "essay" ? x.r.statusNilai === "dinilai" && (x.r.nilaiEssay || 0) < 60 : s.type !== "refleksi" && x.r.correct !== true)).map(x => x.sub.siswaId) });
  });
  soalLain.sort((a, b) => (a.pct == null) - (b.pct == null) || (a.pct ?? 0) - (b.pct ?? 0));

  const adaSandbox = sandbox.length > 0;
  const sandboxSoal = daftarSoal.map((s, i) => ({ s, i })).filter(x => x.s.type === "sandbox");
  const daftar = subsTugas.slice().sort((a, b) => (b.nilai ?? -1) - (a.nilai ?? -1)).map(sub => {
    const sb = sandboxSoal.map(({ s, i }) => cariHasil(sub, s, i)).filter(Boolean);
    const esai = perluDinilai(sub);
    return {
      id: sub.id, siswaId: sub.siswaId, nilai: sub.nilai,
      sandbox: !sb.length ? null : sb.every(r => r.correct === true)
        ? `Lolos · ${Math.max(...sb.map(r => (Number(r.percobaan) || 0) + 1))} kali` : sb.some(r => r.status === "dilewati") ? "Dilewati" : "Belum lolos",
      status: esai ? "Esai belum dinilai" : sub.ontime === false ? "Terlambat" : "Tepat waktu",
      statusTone: esai || sub.ontime === false ? "amber" : "teal",
    };
  });
  const sudah = new Set(subsTugas.map(s => s.siswaId));
  const belum = penerima.filter(s => !sudah.has(s.id));

  return {
    penerima: penerima.length, kumpul: subsTugas.filter(s => idPenerima.has(s.siswaId)).length, totalSub: subsTugas.length,
    rata, tercapai, bawah: nilai.length - tercapai, terlambat: subsTugas.filter(s => s.ontime === false).length,
    esaiBelum: subsTugas.reduce((a, s) => a + perluDinilai(s), 0),
    bins, maxBin: Math.max(1, ...bins.map(b => b.n)), sandbox, soalLain, adaSandbox, daftar, belum, dianalisis: subs.length,
  };
}

const URUT_GRUP = { berjalan: 0, terjadwal: 1, selesai: 2 };
export function hitungDaftarTugas(store, jenjang, { tab = "berjalan", personalSaja = false, cari = "" } = {}, now = Date.now()) {
  const siswa = store.getAllSiswa(jenjang);
  const subs = store.getSubs();
  const semua = store.getTugas().filter(t => t.jenjang === jenjang);
  const kelompok = t => (t.status === "scheduled" ? "terjadwal" : labelTenggat(t, now).lewat ? "selesai" : "berjalan");
  const hitung = { berjalan: 0, terjadwal: 0, selesai: 0, semua: semua.length };
  semua.forEach(t => { hitung[kelompok(t)]++; });
  const personal = semua.filter(t => Array.isArray(t.assignedTo)).length;
  const q = cari.trim().toLowerCase();
  const tampil = semua
    .filter(t => tab === "semua" || kelompok(t) === tab)
    .filter(t => !personalSaja || Array.isArray(t.assignedTo))
    .filter(t => !q || `${t.judul} ${t.materi || ""}`.toLowerCase().includes(q))
    .map(t => {
      const penerima = penerimaTugas(t, siswa);
      const ids = new Set(penerima.map(s => s.id));
      const ss = subs.filter(s => s.tugasId === t.id && ids.has(s.siswaId));
      const nilai = ss.filter(s => typeof s.nilai === "number").map(s => s.nilai);
      const tg = labelTenggat(t, now);
      const grup = kelompok(t);
      const belum = penerima.length - ss.length;
      return {
        t, grup, penerima: penerima.length, kumpul: ss.length, belum,
        kumpulPct: penerima.length ? Math.round(ss.length / penerima.length * 100) : 0,
        rata: bulat(avg(nilai)), esai: ss.reduce((a, s) => a + perluDinilai(s), 0),
        draf: grup === "terjadwal" && !t.scheduledAt,
        tenggat: grup === "terjadwal" && !t.scheduledAt ? "Draf" : grup === "terjadwal" ? `Terbit ${t.scheduledAt ? new Date(t.scheduledAt).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "terjadwal"}` : grup === "selesai" ? `Ditutup ${t.deadline ? tglPanjang(deadlineEnd(t.deadline)) : ""}` : tg.label,
        tenggatTone: grup === "terjadwal" ? "soft" : grup === "selesai" ? "muted" : tg.segera ? "amber" : "teal",
        untuk: Array.isArray(t.assignedTo) ? penerima.map(s => (s.namaDisplay || s.nama || "").split(" ")[0]) : null,
        sandbox: (t.soal || []).filter(s => s.type === "sandbox").length,
        urut: grup === "terjadwal" ? new Date(t.scheduledAt || 0).getTime() : t.deadline ? deadlineEnd(t.deadline) : Infinity,
      };
    })
    .sort((a, b) => (tab === "semua" ? URUT_GRUP[a.grup] - URUT_GRUP[b.grup] : 0) || (tab === "selesai" || (tab === "semua" && a.grup === "selesai" && b.grup === "selesai") ? b.urut - a.urut : a.urut - b.urut));
  return { hitung, personal, tampil };
}

export function hitungKelas(store, jenjang, now = Date.now()) {
  const siswa = store.getAllSiswa(jenjang);
  const subs = store.getSubs();
  const tugas = store.getTugas().filter(t => t.jenjang === jenjang && t.status !== "scheduled");
  const baris = siswa.map(s => {
    const milik = tugas.filter(t => !Array.isArray(t.assignedTo) || t.assignedTo.includes(s.id));
    const ss = subs.filter(x => x.siswaId === s.id && milik.some(t => t.id === x.tugasId));
    const dinilai = ss.filter(x => typeof x.nilai === "number" && milik.find(t => t.id === x.tugasId)?.graded !== false).map(x => x.nilai);
    // Pembanding pengumpulan: tugas yang tenggatnya sudah lewat + tugas berjalan yang sudah dikumpulkan
    // (tugas berjalan yang belum dikumpulkan tidak dihitung kurang — masih ada waktu)
    const wajib = milik.filter(t => labelTenggat(t, now).lewat || ss.some(x => x.tugasId === t.id)).length;
    const st = store.getStats(s.id);
    const lv = getLevel(((st.xpBawaan || 0) + (st.poin || 0)));
    const online = store.isOnline ? store.isOnline(s.uid || s.id) || store.isOnline(s.id) : false;
    const last = store.getLastSeen ? store.getLastSeen(s.uid || s.id) || store.getLastSeen(s.id) : null;
    return {
      s, lv, poin: st.poin || 0, streak: st.streak || 0, badge: (store.getBadges ? store.getBadges(s.id) : []).length,
      kumpul: ss.length, wajib, pctKumpul: wajib ? Math.round(ss.length / wajib * 100) : null,
      rata: bulat(avg(dinilai)), online, last: last || null,
    };
  });
  // Aktivitas 7 hari: siswa unik yang mengumpulkan tiap hari
  const ids = new Set(siswa.map(s => s.id));
  const hariIni = new Date(now); hariIni.setHours(0, 0, 0, 0);
  const HARI_NM = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
  const aktivitas = Array.from({ length: 7 }, (_, i) => {
    const a = new Date(hariIni.getTime() - (6 - i) * HARI), b = a.getTime() + HARI;
    const di = subs.filter(x => ids.has(x.siswaId) && x.submittedAt && new Date(x.submittedAt).getTime() >= a.getTime() && new Date(x.submittedAt).getTime() < b);
    return { label: i === 6 ? "Hari ini" : HARI_NM[a.getDay()], siswa: new Set(di.map(x => x.siswaId)).size, kumpul: di.length };
  });
  return { baris, aktivitas, total: siswa.length };
}

export const KATEGORI_LAPOR = { konflik: "Konflik dengan teman", bullying: "Bullying / perundungan", sarpras: "Sarana/prasarana rusak", akademik: "Kesulitan akademik", kesehatan: "Kesehatan/kondisi diri", lainnya: "Lainnya" };

export const STATUS_LAPOR = { baru: "Baru", diproses: "Diproses", selesai: "Selesai" };

// Password akun tidak bisa dibaca dari app (sengaja, demi keamanan), jadi kartu yang berisi password
// hanya bisa dicetak tepat setelah password dibuat ulang. Password baru: 6 karakter acak tanpa huruf/angka
// yang mudah tertukar (bukan "ID + 3 angka" yang mudah ditebak teman sekelas).
export const HURUF_PW = "abcdefghjkmnpqrstuvwxyz23456789";

export function buatPasswordAcak(n = 6) {
  const a = new Uint32Array(n);
  (globalThis.crypto || window.crypto).getRandomValues(a);
  return Array.from(a, x => HURUF_PW[x % HURUF_PW.length]).join("");
}

export function keSoalLatihan(list) {
  const ok = [];
  let lewat = 0;
  (list || []).forEach(q => {
    const tanya = String(q?.pertanyaan || "").trim();
    if (!tanya) { lewat++; return; }
    if (q.type === "pg" && Array.isArray(q.opsi) && q.opsi.filter(o => String(o ?? "").trim()).length >= 2) {
      ok.push({ pertanyaan: tanya, opsi: q.opsi.map(o => String(o ?? "")), jawaban: Number(q.jawaban) || 0, pembahasan: q.pembahasan || "", ...(q.gambar ? { gambar: q.gambar } : {}), ...(q.tabel ? { tabel: q.tabel } : {}) });
    } else if (q.type === "tf") {
      ok.push({ pertanyaan: tanya, opsi: ["Benar", "Salah"], jawaban: Number(q.jawaban) === 1 ? 1 : 0, pembahasan: q.pembahasan || "", ...(q.tabel ? { tabel: q.tabel } : {}) });
    } else lewat++;
  });
  return { ok, lewat };
}

// Selisih hari kalender (zona lokal) dari hari ini ke "YYYY-MM-DD"
export function hariMenuju(tgl, kini = new Date()) {
  if (!tgl || !/^\d{4}-\d{2}-\d{2}$/.test(tgl)) return null;
  const [y, m, d] = tgl.split("-").map(Number);
  const a = new Date(kini.getFullYear(), kini.getMonth(), kini.getDate());
  return Math.round((new Date(y, m - 1, d) - a) / HARI);
}

export function infoMisi(m, store) {
  if (m.tipe === "tugas") {
    const t = (store.getTugasSemua ? store.getTugasSemua() : store.getTugas()).find(x => x.id === m.refId);
    if (!t) return { judul: "(tugas sudah dihapus)", meta: "Tugas", hilang: true };
    return { judul: t.judul, meta: `Tugas · ${(t.soal || []).length} soal${t.arsip ? " · diarsipkan" : ""}`, hilang: !!t.arsip };
  }
  const x = store.getMateriList().find(y => y.id === m.refId);
  if (!x) return { judul: "(materi sudah dihapus)", meta: "Materi", hilang: true };
  return { judul: x.judul, meta: `Materi · ${x.tipe === "youtube" ? "Video" : x.tipe === "web" ? "Web" : x.tipe === "lab" ? "Lab 3D" : "PDF"}${x.bab ? " · " + x.bab : ""}` };
}

export function hitungPantauMisi(store, jenjang) {
  const misi = store.getMission(jenjang) || {};
  const daftar = misi.misi || [];
  const wajib = daftar.filter(m => m.wajib);
  const siswa = store.getAllSiswa(jenjang);
  const att = misi.sessionId ? store.getAttendance(jenjang, misi.sessionId) : {};
  const baris = siswa.map(s => {
    const status = wajib.map(m => store.isMisiSelesai(m, s.id));
    const selesai = status.filter(Boolean).length;
    const hadir = att[s.id] || null;
    const lengkap = !!hadir && selesai === wajib.length;
    return { siswa: s, status, selesai, hadir, lengkap, grup: !hadir ? "absen" : lengkap ? "lengkap" : "proses" };
  });
  const urut = { absen: 0, proses: 1, lengkap: 2 };
  baris.sort((a, b) => urut[a.grup] - urut[b.grup] || a.selesai - b.selesai || String(a.siswa.nama).localeCompare(String(b.siswa.nama), "id"));
  const perMisi = daftar.map(m => ({ m, n: siswa.filter(s => store.isMisiSelesai(m, s.id)).length }));
  return {
    misi, wajib, n: siswa.length, baris, perMisi,
    hadir: baris.filter(b => b.hadir).length, lengkap: baris.filter(b => b.lengkap).length, absen: baris.filter(b => !b.hadir).length,
  };
}

// Guru copy 2+ kolom (nama … nilai) dari file apa pun lalu tempel. Tidak bergantung format ekspor CBT.
// Penyimpanan lewat store.bulkImportNilaiAkhir yang sudah ada (atomik, poin ikut aturan nilai manual).
export const SINGKATAN = { m: "muhammad", muh: "muhammad", moh: "muhammad", muhd: "muhammad", mhd: "muhammad", mohd: "muhammad", moch: "muhammad", mochammad: "muhammad", mohammad: "muhammad", muhamad: "muhammad", muhammmad: "muhammad", nur: "nur", siti: "siti", st: "siti" };

export function normNama(s) {
  return String(s || "").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z\s.]/g, " ").replace(/\./g, " ").split(/\s+/).filter(Boolean)
    .map(t => SINGKATAN[t] || t).join(" ");
}

export const bigram = s => { const a = new Map(), t = ` ${s} `; for (let i = 0; i < t.length - 1; i++) { const g = t.slice(i, i + 2); a.set(g, (a.get(g) || 0) + 1); } return a; };

export function dice(a, b) {
  if (!a || !b) return 0; if (a === b) return 1;
  const A = bigram(a), B = bigram(b); let sama = 0, n = 0;
  A.forEach((v, g) => { sama += Math.min(v, B.get(g) || 0); n += v; }); B.forEach(v => { n += v; });
  return (2 * sama) / n;
}

// Skor kemiripan 0–1. Token persis + bigram, plus pengecekan "semua token pendek ada di yang panjang"
// (CBT sering memotong nama: "Naila Fatin" vs "Naila Fatin Zahira").
export function skorNama(a, b) {
  const x = normNama(a), y = normNama(b);
  if (!x || !y) return 0; if (x === y) return 1;
  const tx = x.split(" "), ty = y.split(" ");
  const [pendek, panjang] = tx.length <= ty.length ? [tx, ty] : [ty, tx];
  const subset = pendek.every(t => panjang.some(u => u === t || (t.length === 1 && u[0] === t)));
  return Math.max(dice(x, y), subset && pendek.length >= 2 ? 0.9 : subset ? 0.7 : 0);
}

export const angkaSel = c => { const v = String(c || "").trim().replace(",", "."); return /^\d{1,3}(\.\d+)?$/.test(v) ? Number(v) : null; };

export const hurufSel = c => String(c || "").replace(/[^a-z]/gi, "").length;

export const bukanNama = c => /^(vii|viii|ix|kelas|l|p)\b/i.test(String(c).trim()) || /^[\d\s./-]+$/.test(String(c).trim());

// Dua mode: (1) tabel dari Excel (ada tab) → kolom nilai & nama ditentukan per KOLOM, bukan per baris,
// supaya sel nilai yang kosong tidak diam-diam mengambil angka dari kolom lain (mis. "Benar");
// (2) teks bebas "Nama 85" / "Nama; 85" per baris.
export function parseTempelNilai(teks) {
  const lines = String(teks || "").split(/\r?\n/).map((l, i) => ({ l, i })).filter(x => x.l.trim());
  if (!lines.length) return [];
  if (lines.some(x => x.l.includes("\t"))) {
    const rows = lines.map(x => ({ no: x.i + 1, c: x.l.split("\t").map(v => v.trim()) }));
    const lebar = Math.max(...rows.map(r => r.c.length));
    const head = rows.findIndex(r => r.c.some(c => /^(nama|nilai|skor|score|total|nilai akhir)/i.test(c)) && !r.c.some(c => angkaSel(c) != null));
    const data = head >= 0 ? rows.slice(head + 1) : rows.filter(r => r.c.some(c => angkaSel(c) != null) || r.c.length > 1);
    let kN = -1, kA = -1;
    if (head >= 0) {
      const h = rows[head].c;
      h.forEach((c, k) => { if (/(nilai|skor|score|total)/i.test(c)) kN = k; });
      kA = h.findIndex(c => /nama/i.test(c));
    }
    if (kN < 0) { // kolom paling kanan yang angkanya muncul di ≥60% baris
      for (let k = lebar - 1; k >= 0; k--) { const n = data.filter(r => angkaSel(r.c[k]) != null).length; if (n >= Math.max(1, data.length * 0.6)) { kN = k; break; } }
    }
    if (kA < 0) { let best = -1; for (let k = 0; k < lebar; k++) { if (k === kN) continue; const h = data.reduce((a, r) => a + (bukanNama(r.c[k] || "1") ? 0 : hurufSel(r.c[k])), 0); if (h > best) { best = h; kA = k; } } }
    return data.map(r => {
      const nama = (r.c[kA] || "").trim(); if (!nama || !/[a-z]{2,}/i.test(nama)) return null;
      const mentah = r.c[kN] ?? "", nilai = angkaSel(mentah);
      if (nilai == null) return { baris: r.no, nama, nilai: null, galat: mentah ? "Nilai tidak terbaca" : "Nilai kosong" };
      return { baris: r.no, nama, nilai, galat: nilai > 100 ? "Nilai di luar 0–100" : null };
    }).filter(Boolean);
  }
  const hasil = [];
  lines.forEach(({ l, i }) => {
    const t = l.trim();
    const m = t.match(/^(?:\d+[.)]?\s+)?(.*?[a-zA-Z].*?)\s*(?:[;,]|\s)\s*(\d{1,3}(?:[.,]\d+)?)$/);
    if (!m) { if (hasil.length && /[a-z]{2,}/i.test(t)) hasil.push({ baris: i + 1, nama: t.replace(/^\d+[.)]?\s+/, ""), nilai: null, galat: "Nilai kosong" }); return; }
    const nilai = Number(m[2].replace(",", "."));
    hasil.push({ baris: i + 1, nama: m[1].replace(/[;,]$/, "").trim(), nilai, galat: nilai > 100 ? "Nilai di luar 0–100" : null });
  });
  return hasil;
}

export function cocokkanTempel(baris, siswaList) {
  return baris.map(b => {
    const kandidat = siswaList.map(s => ({ s, skor: skorNama(b.nama, s.nama) })).sort((p, q) => q.skor - p.skor);
    const [k1, k2] = kandidat;
    const yakin = k1 && k1.skor >= 0.86 && (!k2 || k1.skor - k2.skor >= 0.08);
    const mungkin = k1 && k1.skor >= 0.6;
    return { ...b, siswaId: yakin || mungkin ? k1.s.id : "", status: yakin ? (k1.skor === 1 ? "pas" : "mirip") : mungkin ? "cek" : "tidak" };
  });
}

// Rincian jawaban satu soal: pilihan (opsi), jawaban yang paling sering ditulis (jawaban), atau tiap bagiannya (bagian)
export function rincianSoal(q, hasil) {
  const S = sebaranOpsi(q, hasil), koma = v => String(v ?? "").replace(".", ","), total = hasil.length;
  if (S) return { jenis: "opsi", ...S };
  const kelompok = (teks, benar) => { const m = new Map(); hasil.forEach(r => { const t = teks(r); if (!t) return; const x = m.get(t) || { teks: t, n: 0, benar: benar(r) }; x.n++; m.set(t, x); }); return { jenis: "jawaban", total, baris: [...m.values()].sort((a, b) => b.benar - a.benar || b.n - a.n).slice(0, 6) }; };
  if (q.type === "angka" || q.type === "geser") return kelompok(r => (r.pickedAngka === null || r.pickedAngka === undefined || r.pickedAngka === "" ? "Tidak menjawab" : `${koma(r.pickedAngka)} ${q.type === "geser" || !(q.pilihanSatuan || []).length ? q.satuan || "" : r.pickedSatuan || ""}`.trim()), r => r.correct === true);
  if (q.type === "pseudocode") return kelompok(r => String(r.pickedText || "").trim() || "Tidak menjawab", r => r.correct === true);
  if (q.type === "debug") return kelompok(r => (r.pickedDebug?.baris ? `Baris ${r.pickedDebug.baris}: ${r.pickedDebug.perbaikan || "kosong"}` : "Tidak menjawab"), r => r.correct === true);
  if (q.type === "pasang") return { jenis: "bagian", total, baris: (q.kiri || []).map((k, i) => ({ teks: `${k}: ${(q.kanan || [])[(q.jawaban || [])[i]] ?? "–"}`, n: hasil.filter(r => (r.pickedPasang || {})[i] === q.jawaban[i]).length })) };
  if (q.type === "urut") return { jenis: "bagian", total, baris: (q.urutan || []).map((k, i) => ({ teks: `${i + 1}. ${k}`, n: hasil.filter(r => (r.pickedUrut || [])[i] === i).length })) };
  if (q.type === "grafik") return { jenis: "bagian", total, baris: (q.titik || []).map((p, i) => ({ teks: `${q.sumbuX || "x"} ${koma(p.x)}: ${koma(p.y)}`, n: hasil.filter(r => typeof (r.pickedTitik || {})[i] === "number" && Math.abs(r.pickedTitik[i] - p.y) <= (Number(q.toleransi) || 0) + 1e-9).length })) };
  return null;
}
