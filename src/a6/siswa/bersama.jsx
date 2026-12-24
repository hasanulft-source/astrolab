// Potongan yang dipakai banyak layar siswa.
import { useEffect, useRef, useState } from 'react';
import { CincinIsi, HARI, Ubin, aset, bedaHari, dekat, jamTulis, tulisTgl } from '../dasar';
import { Ik } from '../ikon';
import { nSoal, poinTugas, sisaWaktu, statusAkses, ts } from '../../utils/tugas';
import { TIERS, getLevel, getLevelProgress } from '../../components/gamification';

export const namaPendek = u => u.namaDisplay || String(u.nama || '').split(' ')[0] || u.id;
export const guruSaya = store => { const g = store.fbGuru?.namaDisplay || 'Pak Fatta'; return /^(pak|bu|buk|bapak|ibu)\b/i.test(g) ? g : 'Pak ' + g; };
// "hari ini 23.59", "Sabtu 23.59", "2 Jan 07.00"
export const kapanTenggat = t => (Number.isFinite(t) && t ? `${dekat(t)} ${jamTulis(t)}` : 'tanpa tenggat');
export const soalEsai = t => (t.soal || []).some(s => s.type === 'essay' || s.type === 'refleksi');

export function tingkat(exp) {
  const lv = getLevel(exp), p = getLevelProgress(exp), t = Math.max(0, TIERS.findIndex(x => x.id === lv.tierId));
  return { ...lv, urut: t, gambar: aset('tk_' + lv.tierId), isi: p.next ? Math.max(0, Math.min(1, p.pct / 100)) : 1, sisa: p.next ? p.needed : 0, lanjut: p.next?.name || null, batas: p.next ? exp + p.needed : Infinity };
}
export const apiGambar = beruntun => aset(beruntun >= 10 ? 'api_cyan' : 'api_amber');

// Satu baris tugas. Cincinnya menipis mendekati tenggat, lalu berganti jadi nilai setelah dinilai.
export function BarisTugas({ d, kini, onClick }) {
  const { t, sub, tunggu, khusus, susulan, batas } = d;
  if (sub) {
    const nilai = typeof sub.nilai === 'number' ? sub.nilai : null;
    return <button type="button" className="a-baris" data-tumbuh="" style={{ '--sela': '62px' }} onClick={onClick}>{tunggu && !nilai ? <Ubin n="jam" w="amber" u={48} /> : <CincinIsi u={48} isi={(nilai || 0) / 100} w={nilai !== null && nilai < 70 ? 'var(--amber)' : undefined} dalam={nilai ?? '–'} />}<span><b>{t.judul}</b><small>{tunggu ? 'Esainya menunggu dinilai' : `${t.mapel}, dikumpulkan ${tulisTgl(sub.submittedAt || Date.now(), { pendek: true })}`}</small></span><Ik n="kanan" u={20} /></button>;
  }
  const sisa = batas - kini, ada = Number.isFinite(sisa), [n, s] = sisaWaktu(Math.max(0, sisa)), dekatNih = ada && bedaHari(batas, kini) <= 0;
  const lama = ada ? Math.max(86400000, batas - (ts(t.createdAt) || batas - 7 * 86400000)) : 1;
  return <button type="button" className="a-baris" data-tumbuh="" style={{ '--sela': '62px' }} onClick={onClick}>
    {ada ? <CincinIsi u={48} isi={Math.max(.04, Math.min(1, sisa / lama))} w={dekatNih ? 'var(--karang)' : t.mapel === 'Informatika' ? 'var(--langit)' : undefined} dalam={<>{n}<br />{s === 'menit' ? 'mnt' : s}</>} /> : <Ubin n={khusus ? 'bintang' : 'tugas'} u={48} />}
    <span><b>{t.judul}</b><small>{khusus ? 'Latihan khusus untukmu' : t.mapel}, {nSoal(t)} soal. {susulan ? `Susulan sampai ${kapanTenggat(batas)}` : ada ? `Tenggat ${kapanTenggat(batas)}` : 'Tanpa tenggat'}</small></span><Ik n="kanan" u={20} />
  </button>;
}
export const BarisNanti = ({ t }) => <div className="a-baris" style={{ '--sela': '62px' }}><Ubin n="kunci" u={48} /><span><b>{t.judul}</b><small>{t.mapel}, {nSoal(t)} soal. Dibuka {kapanTenggat(ts(t.scheduledAt))}</small></span><span /></div>;

// Minta akses susulan: satu ketukan, statusnya langsung terlihat
export function useMintaAkses(store, user, kabari) {
  const [sibuk, setSibuk] = useState({});
  const kirim = async t => {
    if (sibuk[t.id]) return; setSibuk(p => ({ ...p, [t.id]: true }));
    try { await store.requestAkses(t.id, user.id, user.namaDisplay || user.nama, t.judul); kabari('Permintaan terkirim', { sub: `${guruSaya(store)} akan membalasnya`, ikon: 'kirim' }); }
    catch (e) { console.error('[MintaAkses]', e); kabari('Belum terkirim', { sub: 'Cek internetmu, lalu coba lagi', ikon: 'seru', w: 'karang' }); }
    finally { setSibuk(p => ({ ...p, [t.id]: false })); }
  };
  return { sibuk, kirim };
}
export function BarisLewat({ d: { t }, user, store, akses, onClick }) {
  const st = statusAkses(store, t, user.id);
  return <div className="a-baris a-baris-aksi" style={{ '--sela': '62px' }}><Ubin n="jam" w="karang" u={48} /><button type="button" className="a-teks-baris" data-tumbuh="" onClick={onClick}><b>{t.judul}</b><small>{t.mapel}, lewat {HARI[new Date(t.deadline).getDay()]} {tulisTgl(t.deadline, { pendek: true })}. {t.graded === false ? 'Tidak dinilai' : 'Dihitung 0'}</small></button>{st.kode === 'menunggu' ? <span className="a-cap" data-w="amber">Menunggu</span> : <button type="button" className="a-tmb a-lembut a-kecil" disabled={akses.sibuk[t.id]} onClick={() => akses.kirim(t)}>{akses.sibuk[t.id] ? 'Mengirim' : 'Minta'}</button>}</div>;
}
export const siapkan = poin => poinTugas(poin);

// Angka yang sudah pernah dilihat di perangkat ini, untuk titik "ada yang baru"
export function useTerlihat(kunci) {
  const k = 'a6.' + kunci, [t, setT] = useState(() => { try { return JSON.parse(localStorage.getItem(k) || 'null') || {}; } catch { return {}; } }), r = useRef(t);
  useEffect(() => { r.current = t; }, [t]);
  return [t, u => { const n = { ...r.current, ...u }; r.current = n; setT(n); try { localStorage.setItem(k, JSON.stringify(n)); } catch { /* abaikan */ } }];
}
