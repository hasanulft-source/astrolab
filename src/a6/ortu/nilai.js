// Komponen nilai semester yang sudah diterbitkan guru, untuk salinan data
import { getDatabase, ref, get } from 'firebase/database';
import { buildRapor } from '../../utils/rapor-hitung';

const kunci = s => s.replace(/[.#$/[\]]/g, '-');
export const mapelAnak = j => (j === 'VII' ? ['IPA', 'Informatika'] : ['IPA']);
export async function ambilNilai(O) {
  const db = getDatabase(), p = O.profil, periode = O.getActivePeriode(), H = [];
  for (const m of mapelAnak(p.jenjang)) {
    if (!O.isNilaiPublished(m, p.jenjang, periode)) continue; const k = kunci(`${O.anakId}_${m}_${p.jenjang}_${periode}`), ambil = async n => { try { return (await get(ref(db, `${n}/${k}`))).val() || {}; } catch { return {}; } };
    const r = buildRapor({ rec: await ambil('nilaiAkhir'), boosts: await ambil('nilaiBoost'), tugas: O.tugasSemester(m, p.jenjang, periode), subs: O.getSubs(), siswaId: O.anakId, mapel: m, jenjang: p.jenjang, isSusulanAktif: O.isSusulanAktif, tugasAvg: O.getTugasAstrolabAvg(O.anakId, m, p.jenjang, periode) });
    r.komponen.filter(x => typeof x.val === 'number').forEach(x => H.push([m, x.label, String(Math.round(x.val * 10) / 10).replace('.', ',')]));
  }
  return H;
}
