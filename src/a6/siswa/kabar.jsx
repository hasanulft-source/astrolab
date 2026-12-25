// Lembar Kabar: hal yang berubah untuk siswa ini, disusun dari data yang sudah ada. Usap ke samping untuk menyingkirkan.
import { useEffect, useRef } from 'react';
import { B, Nilai, getar, lempar, seret } from '../pegas';
import { Lembar, useRangka } from '../rangka';
import { Senyap, Ubin, dekat, kapital } from '../dasar';
import { guruSaya, kapanTenggat, soalEsai } from './bersama';
import { ts, untukSaya } from '../../utils/tugas';
import { cariLab, sesiTerbuka } from '../../utils/lab-store';
import { bolehDibuka, bukaIsi, paketBab } from '../../utils/isi-bab';
import { cariBab } from '../isi/bab/katalog';
import { mapelJenjang } from '../../utils/kelas';

const H = 86400000;
export function susunKabar(store, user, kini) {
  const K = [], tambah = (id, t, i, w, judul, ket, ke) => t && kini - t < 21 * H && K.push({ id, t, i, w, judul, ket, ke }), guru = guruSaya(store);
  store.getBroadcasts(user.jenjang).forEach(b => tambah('bc-' + b.id + (b.editedAt || ''), b.editedAt || b.createdAt, 'pengumuman', 'amber', 'Pengumuman ' + guru, b.pesan, ['chat']));
  const T = store.getTugas().filter(t => t.jenjang === user.jenjang && untukSaya(t, user.id));
  T.forEach(t => {
    const sub = store.getSubBy(user.id, t.id), sus = store.getSusulan(t.id, user.id), req = store.getAksesRequest(t.id, user.id);
    if (!sub && t.status === 'aktif' && kini - Math.max(ts(t.createdAt), ts(t.scheduledAt)) < 3 * H) tambah('tg-' + t.id, Math.max(ts(t.createdAt), ts(t.scheduledAt)), 'tugas', 'petrol', `Tugas baru: ${t.judul}`, `Tenggat ${kapanTenggat(t.deadline ? ts(t.deadline.includes?.('T') ? t.deadline : t.deadline + 'T23:59') : Infinity)}`, ['tugas-detail', { tugasId: t.id }]);
    if (!sub && sus && store.isSusulanAktif(t.id, user.id)) tambah('ss-' + t.id + sus.deadlineBaru, ts(sus.approvedAt || sus.createdAt) || kini - H, 'lonceng', 'petrol', 'Susulanmu dibuka', `${t.judul}, sampai ${kapanTenggat(ts(sus.deadlineBaru))}`, ['tugas-detail', { tugasId: t.id }]);
    if (!sub && req?.status === 'rejected') tambah('rj-' + t.id + (req.respondedAt || req.requestedAt), ts(req.respondedAt || req.requestedAt), 'seru', 'karang', 'Permintaan susulan belum disetujui', `${t.judul}. Kamu bisa minta lagi atau tanya ${guru}`, ['tugas-detail', { tugasId: t.id }]);
    if (sub && soalEsai(t)) { const d = Math.max(0, ...(sub.soalResults || []).map(r => ts(r.dinilaiAt))); if (d) tambah('dn-' + t.id + d, d, 'cekdua', 'petrol', 'Esaimu sudah dinilai', `${t.judul}, nilaimu sekarang ${sub.nilai}`, ['review-tugas', { tugasId: t.id }]); }
  });
  store.getMateriList().filter(m => m.jenjang === user.jenjang).forEach(m => {
    if (m.tipe === 'lab' && cariLab(m.labId) && sesiTerbuka(m, kini)) tambah('lb-' + m.id + m.sesi, m.sesi, 'lab', 'petrol', `${m.judul} sudah dibuka`, 'Masuk dari lab komputer, berdua satu komputer', ['lab', { materiId: m.id }]);
    else if (kini - (m.createdAt || 0) < 4 * H) tambah('mt-' + m.id, m.createdAt, 'buku', 'langit', `Materi baru: ${m.judul}`, m.bab || m.mapel, ['latihan-mandiri']);
  });
  mapelJenjang(user.jenjang).flatMap(m => paketBab(m, user.jenjang)).map(b => cariBab(b.id)).filter(b => bolehDibuka(store, user.jenjang, b)).forEach(b => {
    const J = bukaIsi(store, b, user.jenjang), ke = ['bab', { mapel: b.mapel, id: b.id }]; tambah('ib-' + b.id, J.t, 'buku', 'petrol', `Bab ${b.no} sudah dibuka`, `${b.judul}, ${b.p.length} pertemuan`, ke);
    // Pertemuan yang dibuka menyusul: cukup yang terakhir, supaya kabarnya tidak menumpuk
    const i = J.P.reduce((a, x, k) => (x.boleh && x.kapan > J.t && (a < 0 || x.kapan >= J.P[a].kapan) ? k : a), -1); if (i >= 0) tambah(`ib-${b.id}-p${i + 1}`, J.P[i].kapan, 'buka', 'petrol', `Pertemuan ${i + 1} sudah dibuka`, `${b.p[i]}, Bab ${b.no}`, ke);
  });
  const rk = Object.entries(store.getRekapSaya?.() || {}).filter(([, r]) => r?.terbitAt).sort((a, b) => b[1].terbitAt - a[1].terbitAt)[0];
  if (rk) tambah('rk-' + rk[0], rk[1].terbitAt, 'bintang', 'amber', 'Rekap semestermu sudah jadi', 'Buka dari halaman Profil', ['profil']);
  const uj = store.getUjianSaya?.(); if (uj?.hasilTerbit) tambah('uj-' + uj.id, uj.dinilaiAt || uj.selesaiAt || kini - H, 'pena', 'petrol', `Nilai ${uj.judul} sudah terbit`, 'Ketuk untuk melihat', ['ujian']);
  return K.sort((a, b) => b.t - a.t).slice(0, 20);
}

function Butir({ k, buka, buang }) {
  const u = useRef(null), b = useRef(null), f = useRef(buang); f.current = buang;
  useEffect(() => seret(b.current, { sumbu: 'x', akar: u.current, gerak: g => B(b.current).set({ x: g.dx, o: 1 - Math.abs(g.dx) / 420 }), lepas: g => {
    if (Math.abs(g.dx + lempar(g.vx)) > 150) { getar(8); B(b.current).ke({ x: Math.sign(g.dx) * 460, o: 0 }, 'lembut', { x: g.vx }); const n = new Nilai(u.current.offsetHeight, h => { if (u.current) u.current.style.height = Math.max(0, h) + 'px'; }); n.set(u.current.offsetHeight); n.ke(0, 'lembut').then(() => f.current()); }
    else B(b.current).ke({ x: 0, o: 1 }, 'lenting', { x: g.vx });
  } }), []);
  return <div className="a-usap" ref={u} style={{ overflow: 'hidden' }}><button type="button" className="a-baris" ref={b} style={{ '--sela': '58px', touchAction: 'pan-y' }} onClick={buka}><Ubin n={k.i} w={k.w} /><span><b>{k.judul}</b><small>{k.ket}</small></span><small className="a-kapan">{kapital(dekat(k.t))}</small></button></div>;
}
export function LembarKabar({ isi, buang, onTutup }) {
  const { navigate } = useRangka();
  return <Lembar judul="Kabar" ket={isi.length ? 'Usap ke samping untuk menyingkirkan.' : undefined} onTutup={onTutup}>{({ tutup }) => (isi.length ? isi.map(k => <Butir key={k.id} k={k} buang={() => buang(k.id)} buka={() => { tutup(); if (k.ke) navigate(...k.ke); }} />) : <Senyap judul="Belum ada kabar baru">Tugas, nilai, dan pengumuman baru muncul di sini.</Senyap>)}</Lembar>;
}
