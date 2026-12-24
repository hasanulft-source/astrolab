const fmt = n => (Number(n) || 0).toLocaleString("id-ID");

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
