// Data diri guru. Tersimpan di perangkat ini saja, dipakai di layar Profil dan tanda tangan laporan cetak.
const kunci = id => `astrolab.profil.${id}`, bawaan = u => ({ nama: String(u.nama || '').includes(',') ? u.nama : `${u.nama || 'M. Hasanul Fatta'}, S.Pd., Gr.`, mapel: u.mapel || 'IPA & Informatika', sekolah: 'SMP Negeri 15 Banda Aceh', nip: '199911022024211003', jabatan: 'Guru Mapel', tahunMulai: '2024', motto: '' });
export function bacaDiri(user) { try { const s = localStorage.getItem(kunci(user.id)); return { ...bawaan(user), ...(s ? JSON.parse(s) : {}) }; } catch { return bawaan(user); } }
export function simpanDiri(user, data) { try { localStorage.setItem(kunci(user.id), JSON.stringify(data)); return true; } catch { return false; } }
// 19991102 202421 1 003
export const nipRapi = n => { const d = String(n || '').replace(/\D/g, ''); return d.length === 18 ? `${d.slice(0, 8)} ${d.slice(8, 14)} ${d.slice(14, 15)} ${d.slice(15)}` : String(n || ''); };
