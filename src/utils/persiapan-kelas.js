// Kemajuan kelas di satu paket Persiapan SAS (murni). lp = isi latihanProgress/{siswaId}.
const kunci = (paketId, bab) => `${paketId}||${bab}`.replace(/[.#$/[\]]/g, "-");

// sub: "t" tuntas (skor terbaik 70% ke atas), "c" sudah dicoba, "-" belum
export function statusPersiapan(lp, p) {
  const sub = p.sub.map(s => {
    const sk = lp[`${kunci(p.id, s.id)}__skor`], lihat = lp[kunci(p.id, s.id)], coba = !!sk || (lihat && Object.keys(lihat).some(k => !k.startsWith("_")));
    return sk && sk.total && (sk.terbaik || 0) / sk.total >= 0.7 ? "t" : coba ? "c" : "-";
  });
  const sk = lp[`${kunci(p.id, "simulasi")}__skor`], sim = sk && sk.total ? Math.round((sk.terbaik || 0) / sk.total * 100) : null, t = sub.filter(x => x === "t").length, c = sub.filter(x => x === "c").length;
  return { sub, sim, t, c, buka: t + c > 0 || sim !== null };
}
export function ringkasPersiapan(p, siswa, data) {
  const L = siswa.map(s => ({ s, ...statusPersiapan(data[s.id] || {}, p) })), buka = L.filter(b => b.buka).sort((a, b) => b.t - a.t || (b.sim ?? -1) - (a.sim ?? -1) || a.c - b.c || String(a.s.nama).localeCompare(String(b.s.nama), "id")), sim = buka.filter(b => b.sim !== null);
  return { buka, belum: L.filter(b => !b.buka), tuntas: p.sub.length ? buka.filter(b => b.t === p.sub.length).length : null, simN: sim.length, simRata: sim.length ? Math.round(sim.reduce((a, b) => a + b.sim, 0) / sim.length) : null };
}
