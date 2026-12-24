// Tingkat (EXP), lencana, dan aturan lencana otomatis. Tampilannya ada di src/a6.

// Setiap tier punya icon SVG sendiri, sub-level dibedakan dengan jumlah pip / accent
export const TIERS = [
  { id: "nebula",    name: "Nebula",    color: "#7c3aed", bg: "#f3e8ff", accent: "#a78bfa", desc: "Awal perjalanan" },
  { id: "bintang",   name: "Bintang",   color: "#d97706", bg: "#fffbeb", accent: "#fbbf24", desc: "Mulai bersinar" },
  { id: "planet",    name: "Planet",    color: "#0d6b7a", bg: "#eaf4f3", accent: "#5eead4", desc: "Semakin kokoh" },
  { id: "astronot",  name: "Astronot",  color: "#1d4ed8", bg: "#eff6ff", accent: "#60a5fa", desc: "Terbang tinggi" },
  { id: "commander", name: "Commander", color: "#b45309", bg: "#fef3c7", accent: "#f59e0b", desc: "Puncak galaksi" },
];

// XP cumulative per level (progressive scaling)
// Disesuaikan: 1 semester siswa terbaik bisa Astronot III-IV, 1 tahun penuh Commander III-IV
export const LEVEL_XP = [
  0,     50,    120,    200,    // Nebula I-IV
  300,   450,   650,    850,    // Bintang I-IV
  1100,  1400,  1750,   2100,   // Planet I-IV
  2500,  2900,  3300,   3750,   // Astronot I-IV
  4300,  5000,  5800,   6800,   // Commander I-IV
];

export const SUB_ROMAN = ["I", "II", "III", "IV"];

// Generate LEVELS array dari TIERS × 4 sub-level
export const LEVELS = TIERS.flatMap((tier, tIdx) =>
  [0, 1, 2, 3].map((sub, sIdx) => {
    const id = tIdx * 4 + sIdx + 1;
    const min = LEVEL_XP[id - 1];
    const max = id < 20 ? LEVEL_XP[id] - 1 : Infinity;
    return {
      id,
      tierId: tier.id,
      tierName: tier.name,
      subLevel: sub + 1,
      name: `${tier.name} ${SUB_ROMAN[sub]}`,
      shortName: tier.name,
      min, max,
      color: tier.color,
      bg: tier.bg,
      accent: tier.accent,
      desc: tier.desc,
    };
  })
);

// EXP seumur hidup = EXP bawaan dari season sebelumnya + poin season berjalan. Level SELALU dari EXP, ranking dari poin.
export const xpDari = st => (Number(st?.xpBawaan) || 0) + (Number(st?.poin) || 0);
export function getLevel(poin) {
  return LEVELS.find(l => poin >= l.min && poin <= l.max) || LEVELS[0];
}
export function getTier(poin) {
  const lv = getLevel(poin);
  return TIERS.find(t => t.id === lv.tierId);
}

export function getLevelProgress(poin) {
  const lv = getLevel(poin);
  if (lv.id === LEVELS.length) return { pct: 100, current: poin, needed: 0, next: null };
  const range = lv.max - lv.min + 1;
  const prog = poin - lv.min;
  const pct = Math.min(100, Math.round((prog / range) * 100));
  const next = LEVELS[lv.id]; // next level (0-indexed so lv.id = next index)
  return { pct, current: poin, needed: lv.max + 1 - poin, next };
}

export const AUTO_BADGES = [
  // === Prestasi (nilai/akurasi) ===
  { id: "perfect",     icon: "bullseye",     rim: "amber",  name: "Perfect Score",  desc: "Nilai 100 di satu tugas",          color: "#b45309", bg: "#fef3c7", category: "Prestasi", poin: 50 },
  { id: "perfect5",    icon: "rosette",      rim: "amber",  name: "Perfectionist",  desc: "5x nilai 100",                     color: "#92400e", bg: "#fef3c7", category: "Prestasi", poin: 50 },
  { id: "perfect10",   icon: "crown",        rim: "amber",  name: "Master Mind",    desc: "10x nilai 100",                    color: "#78350f", bg: "#fde68a", category: "Prestasi", poin: 50 },

  // === Streak ===
  { id: "onfire",      icon: "flame1",       rim: "red",    name: "On Fire",        desc: "Streak 5 hari berturut-turut",     color: "#dc2626", bg: "#fef2f2", category: "Streak", poin: 50 },
  { id: "blazing",     icon: "flame2",       rim: "red",    name: "Blazing Hot",    desc: "Streak 10 hari berturut-turut",    color: "#b91c1c", bg: "#fee2e2", category: "Streak", poin: 50 },
  { id: "inferno",     icon: "sun",          rim: "red",    name: "Inferno",        desc: "Streak 20 hari berturut-turut",    color: "#7f1d1d", bg: "#fecaca", category: "Streak", poin: 50 },

  // === Tugas ===
  { id: "firstblood",  icon: "footprint",    rim: "green",  name: "First Step",     desc: "Selesaikan tugas pertama",         color: "#16a34a", bg: "#f0fdf4", category: "Tugas", poin: 50 },
  { id: "rajin",       icon: "book",         rim: "teal",   name: "Rajin Belajar",  desc: "Selesaikan 10 tugas",              color: "#0d6b7a", bg: "#eaf4f3", category: "Tugas", poin: 50 },
  { id: "scholar",     icon: "gradcap",      rim: "teal",   name: "Scholar",        desc: "Selesaikan 25 tugas",              color: "#0e7490", bg: "#cffafe", category: "Tugas", poin: 50 },
  { id: "veteran",     icon: "shield",       rim: "teal",   name: "Veteran",        desc: "Selesaikan 50 tugas",              color: "#155e75", bg: "#a5f3fc", category: "Tugas", poin: 50 },

  // === Speed ===
  { id: "fast",        icon: "stopwatch",    rim: "violet", name: "Fast Finisher",  desc: "Submit < 3 jam setelah publish",   color: "#7c3aed", bg: "#f5f3ff", category: "Speed", poin: 50 },
  { id: "lightning",   icon: "bolt",         rim: "violet", name: "Lightning",      desc: "5x submit di hari yang sama",      color: "#6d28d9", bg: "#ede9fe", category: "Speed", poin: 50 },

  // === Ranking ===
  { id: "topclass",    icon: "trophy",       rim: "amber",  name: "Top of Class",   desc: "Rank #1 di leaderboard",           color: "#d97706", bg: "#fffbeb", category: "Ranking", poin: 50 },
  { id: "podium",      icon: "podium",       rim: "amber",  name: "Podium",         desc: "Masuk Top 3 leaderboard",          color: "#ea580c", bg: "#fff7ed", category: "Ranking", poin: 50 },

  // === Level ===
  { id: "lv5",         icon: "star1",        rim: "amber",  name: "Rising Star",    desc: "Capai Level 5 (Bintang I)",        color: "#d97706", bg: "#fffbeb", category: "Level", poin: 50 },
  { id: "lv10",        icon: "star2",        rim: "teal",   name: "Stellar",        desc: "Capai Level 10 (Planet II)",       color: "#0d6b7a", bg: "#eaf4f3", category: "Level", poin: 50 },
  { id: "lv15",        icon: "constellation",rim: "blue",   name: "Celestial",      desc: "Capai Level 15 (Astronot III)",    color: "#1d4ed8", bg: "#eff6ff", category: "Level", poin: 50 },
  { id: "lv20",        icon: "starcrown",    rim: "amber",  name: "Galactic",       desc: "Capai Level 20 (Commander IV)",    color: "#b45309", bg: "#fef3c7", category: "Level", poin: 50 },

  // === XP ===
  { id: "xp1k",        icon: "gem1",         rim: "teal",   name: "1K Club",        desc: "Total 1.000 XP",                   color: "#0d6b7a", bg: "#eaf4f3", category: "XP", poin: 50 },
  { id: "xp5k",        icon: "gem2",         rim: "violet", name: "3K Club",        desc: "Total 3.000 XP",                   color: "#7c3aed", bg: "#f5f3ff", category: "XP", poin: 50 },
  { id: "xp10k",       icon: "diamond",      rim: "amber",  name: "5K Elite",       desc: "Total 5.000 XP",                   color: "#b45309", bg: "#fef3c7", category: "XP", poin: 50 },
];

export const MANUAL_BADGES = [
  { id: "guruspick",   icon: "ribbon",       rim: "teal",   name: "Guru's Pick",    desc: "Pilihan khusus dari guru",         color: "#0d6b7a", bg: "#eaf4f3", category: "Special", poin: 15 },
  { id: "creative",    icon: "bulb",         rim: "violet", name: "Most Creative",  desc: "Kreativitas luar biasa",           color: "#7c3aed", bg: "#f5f3ff", category: "Special", poin: 15 },
  { id: "teamplayer",  icon: "handshake",    rim: "blue",   name: "Team Player",    desc: "Kontribusi luar biasa di kelas",   color: "#1d4ed8", bg: "#eff6ff", category: "Special", poin: 15 },
  { id: "improver",    icon: "arrowup",      rim: "green",  name: "Most Improved",  desc: "Peningkatan nilai terbaik",        color: "#16a34a", bg: "#f0fdf4", category: "Special", poin: 15 },
  { id: "leader",      icon: "flag",         rim: "amber",  name: "Class Leader",   desc: "Memimpin diskusi & inspirasi",     color: "#d97706", bg: "#fffbeb", category: "Special", poin: 15 },
  { id: "helper",      icon: "heart",        rim: "rose",   name: "Helper",         desc: "Selalu membantu teman sekelas",    color: "#dc2626", bg: "#fef2f2", category: "Special", poin: 15 },

  // === Perilaku & Keaktifan (guru-awarded, observasi manual) ===
  { id: "curious",     icon: "question",     rim: "blue",   name: "Si Penasaran",   desc: "Rajin bertanya untuk memperdalam pemahaman",         color: "#1d4ed8", bg: "#eff6ff", category: "Perilaku", poin: 15 },
  { id: "monitor",     icon: "eye",          rim: "teal",   name: "Pemantau Setia", desc: "Rutin memantau progress & nilai lewat aplikasi",     color: "#0d6b7a", bg: "#eaf4f3", category: "Perilaku", poin: 15 },
  { id: "nightowl",    icon: "moonstar",     rim: "violet", name: "Night Explorer", desc: "Aktif belajar mandiri di luar jam sekolah",          color: "#7c3aed", bg: "#f5f3ff", category: "Perilaku", poin: 15 },
  { id: "researcher",  icon: "magnify",      rim: "green",  name: "Peneliti Kecil", desc: "Sering menggali materi lebih dalam dari yang diajarkan", color: "#16a34a", bg: "#f0fdf4", category: "Perilaku", poin: 15 },
  { id: "spiritrocket",icon: "rocket",       rim: "amber",  name: "Roket Semangat", desc: "Semangat & antusias tinggi meski hasil belum sempurna", color: "#d97706", bg: "#fffbeb", category: "Perilaku", poin: 15 },
  { id: "navigator",   icon: "compass",      rim: "rose",   name: "Navigator Kelas",desc: "Aktif memberi masukan membangun untuk kelas",        color: "#be123c", bg: "#fff1f3", category: "Perilaku", poin: 15 },
  { id: "steadystar",  icon: "starorbit",    rim: "blue",   name: "Konsisten Bintang", desc: "Hadir & aktif di aplikasi secara rutin tiap minggu", color: "#1d4ed8", bg: "#eff6ff", category: "Perilaku", poin: 15 },
];
export const ALL_BADGES = [...AUTO_BADGES, ...MANUAL_BADGES];

export function checkAutoBadges(stats, submission, isTopClass = false, isTopThree = false, ownedBadges = []) {
  const earned = [];
  const nilai = submission.nilai || 0;
  const tugasSelesai = (stats.tugasSelesai || 0) + 1; // setelah submission ini
  // Harus persis mengikuti aturan streak di updateStats: naik kalau ontime, reset ke 0 kalau telat.
  // Tanpa cek ontime, siswa dengan streak 4 yang submit TELAT tetap dapat badge "On Fire" (streak 5)
  // padahal streak aslinya barusan direset jadi 0.
  const newStreak = submission.ontime ? (stats.streak || 0) + 1 : 0;
  const totalPerfectBefore = stats.perfectCount || 0;
  const totalPerfect = totalPerfectBefore + (nilai === 100 ? 1 : 0);
  const newPoin = xpDari(stats) + (submission.poinDapat || 0);
  const newLevel = getLevel(newPoin).id;

  // First tugas
  if (tugasSelesai === 1) earned.push("firstblood");

  // Prestasi (nilai)
  if (nilai === 100) earned.push("perfect");
  if (totalPerfect >= 5 && totalPerfectBefore < 5) earned.push("perfect5");
  if (totalPerfect >= 10 && totalPerfectBefore < 10) earned.push("perfect10");

  // Speed
  if (submission.ontime) {
    const msPub = submission.publishedAt ? Date.now() - submission.publishedAt : Infinity;
    if (msPub < 3 * 3600000) earned.push("fast");
  }

  // Streak milestones
  if (newStreak === 5) earned.push("onfire");
  if (newStreak === 10) earned.push("blazing");
  if (newStreak === 20) earned.push("inferno");

  // Tugas milestones
  if (tugasSelesai === 10) earned.push("rajin");
  if (tugasSelesai === 25) earned.push("scholar");
  if (tugasSelesai === 50) earned.push("veteran");

  // Ranking
  if (isTopClass) earned.push("topclass");
  if (isTopThree && !isTopClass) earned.push("podium");

  // Level milestones — award kalau qualified DAN belum punya badge-nya
  // (pakai ownedBadges biar aman kalau threshold diubah — siswa yang retroaktif melewati level tetap dapat)
  if (newLevel >= 5 && !ownedBadges.includes("lv5")) earned.push("lv5");
  if (newLevel >= 10 && !ownedBadges.includes("lv10")) earned.push("lv10");
  if (newLevel >= 15 && !ownedBadges.includes("lv15")) earned.push("lv15");
  if (newLevel >= 20 && !ownedBadges.includes("lv20")) earned.push("lv20");

  // XP milestones — same pattern
  if (newPoin >= 1000 && !ownedBadges.includes("xp1k")) earned.push("xp1k");
  if (newPoin >= 3000 && !ownedBadges.includes("xp5k")) earned.push("xp5k");
  if (newPoin >= 5000 && !ownedBadges.includes("xp10k")) earned.push("xp10k");

  return earned;
}
