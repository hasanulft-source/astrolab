// Nama satu butir misi: judul tugas atau materi yang ditunjuknya
export function labelMisi(misi, store) {
  if (misi.tipe === "tugas") { const t = store.getTugas().find(x => x.id === misi.refId); return t ? t.judul : "(tugas terhapus)"; }
  const m = store.getMateriList().find(x => x.id === misi.refId); return m ? m.judul : "(materi terhapus)";
}
