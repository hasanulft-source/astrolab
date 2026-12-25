// Daftar kelas dan mata pelajarannya. Diatur guru di layar "Kelas dan mapel", dibaca semua layar dari sini.
// Disimpan di settings/semester/kelas, tempat yang di rules lama pun sudah boleh ditulis guru dan dibaca siswa:
//   { VII: { mapel: ["IPA", "Informatika"], lama: ["Prakarya"] }, VIII: { mapel: ["IPA"], tutup: 1798… } }
// lama = mapel yang dihapus, tutup = kelas yang dihapus. Tugas dan nilainya tidak pernah ikut terhapus, jadi keduanya bisa dikembalikan.
const BAWAAN = { VII: { mapel: ["IPA", "Informatika"] }, VIII: { mapel: ["IPA"] } };
const ROMAWI = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

// "VII-2" dan "7B" sama-sama tingkat VII. Topik bab, gambar, dan penyusun soal memakai tingkat, bukan nama kelasnya.
export const tingkat = j => { const m = /^\s*(XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I|1[0-2]|[1-9])(?![A-Z0-9])|^\s*(1[0-2]|[1-9])(?=[A-Z])/i.exec(String(j ?? "")); if (!m) return ""; const t = (m[1] || m[2]).toUpperCase(); return ROMAWI.includes(t) ? t : ROMAWI[Number(t) - 1] || ""; };
const urutan = j => { const i = ROMAWI.indexOf(tingkat(j)); return i < 0 ? 99 : i; };
export const urutKelas = (a, b) => urutan(a) - urutan(b) || String(a).localeCompare(String(b), "id", { numeric: true });

const daftar = x => [...new Set(Object.values(x || {}).filter(m => typeof m === "string" && m.trim()))];
function sahkan(node) {
  if (!node || typeof node !== "object") return BAWAAN; const o = {};
  Object.entries(node).forEach(([j, x]) => { const mapel = daftar(x?.mapel), lama = daftar(x?.lama).filter(m => !mapel.includes(m)); if (mapel.length || lama.length) o[j] = { mapel, lama, ...(x.tutup ? { tutup: Number(x.tutup) || 1 } : {}) }; });
  return Object.values(o).some(x => !x.tutup) ? o : BAWAAN;
}

// Larik ini selalu objek yang sama, isinya yang diganti di tempat. App memanggil pasangKelas tiap kali digambar, sebelum layar mana pun membacanya.
export const JENJANG = ["VII", "VIII"];
let PETA = BAWAAN, sidik = "";
export function pasangKelas(node) { const s = JSON.stringify(node ?? 0); if (s === sidik) return; sidik = s; PETA = sahkan(node); JENJANG.splice(0, JENJANG.length, ...Object.keys(PETA).filter(j => !PETA[j].tutup).sort(urutKelas)); }
export const petaKelas = () => JSON.parse(JSON.stringify(PETA));

// Mapel yang aktif di satu kelas. Kelas yang tidak dikenal mengikuti bawaan tingkatnya, supaya siswanya tetap punya isi.
export const mapelJenjang = j => (PETA[j]?.mapel?.length ? PETA[j].mapel : BAWAAN[tingkat(j)]?.mapel || ["IPA"]);
export const mapelSemua = j => [...new Set([...mapelJenjang(j), ...(PETA[j]?.lama || [])])]; // termasuk yang sudah dihapus: untuk membaca semester lalu
export const daftarMapel = () => [...new Set(JENJANG.flatMap(mapelJenjang))];
export const kombo = () => JENJANG.flatMap(j => mapelJenjang(j).map(m => ({ jenjang: j, mapel: m, l: `${j} ${m}` })));
export const kelasAktif = j => JENJANG.includes(j);
// Hanya yang sengaja dihapus guru yang disembunyikan, bukan yang belum terdaftar. Siswa di kelas yang dihapus tetap melihat isinya, jadi untuk mereka cukup mapelDihapus.
export const mapelDihapus = (j, m) => (PETA[j]?.lama || []).includes(m);
export const disembunyikan = (j, m) => !!PETA[j] && (!!PETA[j].tutup || (PETA[j].lama || []).includes(m));

// Nama yang aman jadi kunci database, dan seragam: "kelas ix.1" menjadi "IX-1", "ipa" menjadi "IPA"
export const rapikanKelas = s => String(s || "").replace(/^\s*kelas\s+/i, "").trim().replace(/[.#$/[\]_\s]+/g, "-").replace(/-{2,}/g, "-").replace(/^-|-$/g, "").toUpperCase().slice(0, 12);
export const SARAN_MAPEL = ["IPA", "Informatika", "Fisika", "Matematika", "Prakarya", "Koding dan KA", "P5"];
export const rapikanMapel = s => { const t = String(s || "").replace(/[.#$[\]_]/g, " ").replace(/\//g, "-").replace(/\s+/g, " ").trim().slice(0, 28), k = SARAN_MAPEL.find(x => x.toLowerCase() === t.toLowerCase()); return k || (t ? t[0].toUpperCase() + t.slice(1) : ""); };
