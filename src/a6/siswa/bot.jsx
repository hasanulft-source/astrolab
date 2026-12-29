// Tanya Bot: obrolan yang menuntun selangkah demi selangkah. Isinya dari isi/bot.js.
import { useEffect, useRef, useState } from 'react';
import { B, Bunyi, getar, jeda, tenang } from '../pegas';
import { useRangka } from '../rangka';
import { KepalaPulang, Maskot, Tmb, rapat } from '../dasar';
import { Ik } from '../ikon';
import { namaPendek } from './bersama';
import { alurRumus, bacaAngka, dekat, isianDiketahui, langkahTanya, topikBot } from '../isi/bot';
import { denganSatuan } from '../isi/rumus';
import { mapelJenjang } from '../../utils/kelas';
import { shuffle } from '../../utils/helpers';
import { useIsi } from '../../utils/isi-bab';
import { MuatIsi } from '../bab/muat';

const Gel = ({ aku, children }) => { const el = useRef(null); useEffect(() => { B(el.current).set({ s: .6, o: 0, y: 14 }).ke({ s: 1, o: 1, y: 0 }, 'lenting'); Bunyi.ketuk(); }, []); return <div ref={el} className={'a-gel' + (aku ? ' a-aku' : '')} style={{ transformOrigin: aku ? '100% 100%' : '0 100%' }}>{children}</div>; };
const Mengetik = () => { const el = useRef(null); useEffect(() => { B(el.current).set({ s: .5, o: 0 }).ke({ s: 1, o: 1 }, 'lenting'); }, []); return <div className="a-gel a-ketik" ref={el} aria-label="Bot sedang mengetik"><i /><i /><i /></div>; };

// Isian angka dari soal siswa: satu baris tiap besaran, dengan pilihan satuan
function IsianSoal({ isian, onKirim }) {
  const [v, setV] = useState({}), siap = isian.every(x => (x.pilih ? true : bacaAngka(v[x.f]?.v) !== null));
  const ubah = (f, o) => setV(p => ({ ...p, [f]: { ...p[f], ...o } }));
  return <form className="a-isian-bot" onSubmit={e => { e.preventDefault(); if (siap) onKirim(Object.fromEntries(isian.map(x => [x.f, x.pilih ? v[x.f]?.s || x.pilih[0] : { v: bacaAngka(v[x.f].v), s: v[x.f]?.s || x.sat?.[0] || '' }]))); }}>
    {isian.map(x => <div key={x.f}><label><span>{x.nama}{x.simbol && x.simbol !== x.nama.toLowerCase() ? ` (${x.simbol})` : ''}</span>{!x.pilih && <input className="a-isian" inputMode="decimal" value={v[x.f]?.v ?? ''} onChange={e => ubah(x.f, { v: e.target.value.replace(/[^\d,.-]/g, '') })} placeholder="Angka di soalmu" enterKeyHint="next" />}</label>{(x.pilih || x.sat || []).filter(Boolean).length > (x.pilih ? 0 : 0) && <div className="a-satuan-bot" role="group" aria-label={`Satuan ${x.nama}`}>{x.minus && <button type="button" aria-label={`Ganti tanda minus ${x.nama}`} aria-pressed={String(v[x.f]?.v ?? '').startsWith('-')} onClick={() => { const t = String(v[x.f]?.v ?? ''); ubah(x.f, { v: t.startsWith('-') ? t.slice(1) : '-' + t }); }}>±</button>}{(x.pilih || x.sat).map((s, i) => <button type="button" key={s} aria-pressed={(v[x.f]?.s || (x.pilih || x.sat)[0]) === s} disabled={!x.pilih && x.sat.length === 1} data-i={i} onClick={() => ubah(x.f, { s })}>{s}</button>)}</div>}</div>)}
    <Tmb gaya="utama lebar" type="submit" disabled={!siap}>Lanjut</Tmb>
  </form>;
}
function IsianAngka({ satuan, minus, onKirim, sibuk }) {
  const [t, setT] = useState(''), el = useRef(null); const kirim = e => { e.preventDefault(); const n = bacaAngka(t); if (n === null) { B(el.current).set({ x: 8 }).ke({ x: 0 }, 'riang'); return; } onKirim(n, () => setT('')); };
  return <form className="a-tulis" onSubmit={kirim} ref={el}>{minus && <button type="button" className="a-minus" aria-label="Ganti tanda minus" aria-pressed={t.startsWith('-')} onClick={() => setT(t.startsWith('-') ? t.slice(1) : '-' + t)}>±</button>}<label className="a-angka-bot"><input inputMode="decimal" value={t} onChange={e => setT(e.target.value.replace(/[^\d,.-]/g, ''))} placeholder="Jawabanmu" aria-label="Jawabanmu" autoFocus={matchMedia('(pointer: fine)').matches} enterKeyHint="send" />{satuan && <span>{satuan}</span>}</label><button type="submit" className="a-kirim" aria-label="Kirim" disabled={sibuk}><Ik n="kirim" u={24} /></button></form>;
}

export function TanyaBot(p) { const { isi, gagal, ulang } = useIsi(p.isi); return p.isi && !isi ? <MuatIsi gagal={gagal} ulang={ulang} judul="Tanya Bot" /> : <Obrol {...p} konsep={isi?.tanya || null} />; }
function Obrol({ user, bab, mapel, konsep }) {
  const R = useRangka(), g = useRef(null), [pesan, setPesan] = useState([]), [ketik, setKetik] = useState(false), [bilah, setBilah] = useState(null), no = useRef(0), hidup = useRef(true), daftar = topikBot(user.jenjang, mapelJenjang(user.jenjang), bab, mapel);
  useEffect(() => { hidup.current = true; mulai(true); return () => { hidup.current = false; }; }, []);
  useEffect(() => { const e = g.current; e?.scrollTo({ top: e.scrollHeight, behavior: tenang() ? 'auto' : 'smooth' }); }, [pesan, ketik, bilah]);
  const tulis = (t, aku) => setPesan(p => [...p, { id: ++no.current, t, aku }]);
  const kata = async (t, lama = 620) => { setKetik(true); await jeda(tenang() ? 60 : lama); if (!hidup.current) return; setKetik(false); tulis(t); };
  async function mulai(awal) { setBilah(null); if (konsep) { await kata(awal ? `Halo ${namaPendek(user)}. Mau bahas yang mana?` : 'Mau bahas apa lagi?', awal ? 420 : 620); if (hidup.current) setBilah({ jenis: 'pintu' }); return; } await kata(awal ? `Halo ${namaPendek(user)}. Soalmu tentang apa? Kita kerjakan pakai angka di soalmu.` : 'Mau soal yang mana lagi?', awal ? 420 : 620); if (hidup.current) setBilah({ jenis: 'topik' }); }
  const keHitung = async () => { setBilah(null); tulis('Soal hitungan', true); await kata('Soalmu tentang apa? Kita kerjakan pakai angka di soalmu.'); setBilah({ jenis: 'topik' }); }, keKonsep = async () => { setBilah(null); tulis('Yang bikin bingung', true); await kata('Ini yang paling sering ditanyakan di bab ini. Pilih satu.'); setBilah({ jenis: 'konsep' }); };
  // Pertanyaan konsep: Bot balik bertanya, siswa yang menemukan jawabannya
  const bahas = async (K, i = 0) => {
    if (i === 0) { setBilah(null); tulis(K.tanya, true); } if (i >= K.alur.length) { await kata(K.tutup); if (hidup.current) setBilah({ jenis: 'usai' }); return; }
    const s = K.alur[i], A = shuffle(s.opsi.map((o, k) => [o, k])); await kata(s.bot); if (!hidup.current) return; setBilah({ jenis: 'pilih', opsi: A.map(x => x[0]), benar: A.findIndex(x => x[1] === 0), salah: () => { kata(s.tidak, 420); }, betul: async t => { tulis(t, true); setBilah(null); if (s.ya) await kata(s.ya, 420); bahas(K, i + 1); } });
  };
  const pilihTopik = async r => {
    setBilah(null); tulis(r.judul, true);
    if (r.isian) { await kata('Tulis dulu yang diketahui di soalmu.'); return setBilah({ jenis: 'isian', isian: r.isian, kirim: d => { tulis(Object.values(d).map(x => (typeof x === 'string' ? `ke ${x}` : denganSatuan(x.v, x.s))).join(', '), true); const L = r.alur(d); if (!L) { kata('Angkanya belum bisa dihitung. Coba periksa lagi soalmu.').then(() => setBilah({ jenis: 'topik' })); return; } jalan(L, 0); } }); }
    const L = langkahTanya(r); await kata(L.tanya); setBilah({ jenis: 'pilih', opsi: L.opsi, bebas: async (i, teks) => { const f = L.kunci[i]; tulis(teks, true); setBilah(null); await kata('Oke. Yang sudah diketahui berapa saja? Tulis angka dan satuannya seperti di soal.'); setBilah({ jenis: 'isian', isian: isianDiketahui(r, f), kirim: d => { tulis(Object.entries(d).map(([k, x]) => `${r.q[k].simbol} = ${denganSatuan(x.v, x.s)}`).join(', '), true); if (Object.values(d).some(x => !(x.v > 0))) { kata('Untuk soal ini angkanya harus lebih dari 0. Coba lihat lagi soalmu.').then(() => setBilah({ jenis: 'topik' })); return; } jalan(alurRumus(r, f, d), 0); } }); } });
  };
  async function jalan(L, i) {
    setBilah(null); if (i >= L.length) { await kata('Sekarang salin langkahnya ke bukumu: rumus, angka, lalu hasil beserta satuannya.'); setBilah({ jenis: 'selesai' }); return; }
    const s = L[i]; await kata(s.tanya); if (!hidup.current) return;
    if (s.jenis === 'pilih') setBilah({ jenis: 'pilih', opsi: s.opsi, benar: s.benar, salah: k => { kata(s.sebab(k), 420); }, betul: async t => { tulis(t, true); setBilah(null); if (s.ya) await kata(s.ya, 420); jalan(L, i + 1); } });
    else { let coba = 0; setBilah({ jenis: 'angka', satuan: s.satuan, minus: s.minus, kirim: async (n, kosong) => { tulis(denganSatuan(n, s.satuan), true); kosong(); if (dekat(n, s.benar)) { getar([10, 30, 10]); Bunyi.benar(); setBilah(null); if (s.akhir) R.serpih(R.W / 2, R.H * .45, 30, 1); await kata(s.ya, 420); return jalan(L, i + 1); } getar(24); Bunyi.salah(); coba++; await kata(coba >= 4 ? `${s.salah(n)} Kalau masih bingung, coba tulis hitungannya di kertas dan tunjukkan ke gurumu.` : s.salah(n), 420); } }); }
  }
  return <><div className="a-gulir a-ada-kaki a-gulir-bot" ref={g}><KepalaPulang judul="Tanya Bot" /><div className="a-kolom"><div className="a-bot-atas"><Maskot jenis="bot" raut="biasa" l={132} className={'a-melayang' + (ketik ? ' a-bicara' : '')} /></div>
    <div className="a-obrol" aria-live="polite">{pesan.map(p => <Gel key={p.id} aku={p.aku}>{typeof p.t === 'string' ? rapat(p.t) : p.t}</Gel>)}{ketik && <Mengetik />}
      {bilah?.jenis === 'pintu' && <Pilihan opsi={['Yang bikin bingung', 'Soal hitungan']} onPilih={i => (i ? keHitung() : keKonsep())} />}
      {bilah?.jenis === 'konsep' && <Pilihan opsi={konsep.map(k => k.tanya)} onPilih={i => bahas(konsep[i])} />}
      {bilah?.jenis === 'usai' && <Pilihan opsi={['Pertanyaan lain', 'Selesai']} onPilih={i => (i ? R.kembali() : keKonsep())} />}
      {bilah?.jenis === 'topik' && <Pilihan opsi={daftar.map(r => r.judul)} onPilih={i => pilihTopik(daftar[i])} />}
      {bilah?.jenis === 'pilih' && <Pilihan key={pesan.length + 'p'} opsi={bilah.opsi} benar={bilah.benar} onSalah={bilah.salah} onPilih={(i, t) => (bilah.bebas ? bilah.bebas(i, t) : bilah.betul(t))} />}
      {bilah?.jenis === 'isian' && <IsianSoal isian={bilah.isian} onKirim={bilah.kirim} />}
      {bilah?.jenis === 'selesai' && <Pilihan opsi={['Soal lain', 'Selesai']} onPilih={i => (i ? R.kembali() : mulai(false))} />}
    </div></div></div>{bilah?.jenis === 'angka' && <IsianAngka satuan={bilah.satuan} minus={bilah.minus} sibuk={ketik} onKirim={bilah.kirim} />}</>;
}
function Pilihan({ opsi, benar, onPilih, onSalah }) {
  const el = useRef(null), [mati, setMati] = useState({}); useEffect(() => { [...el.current.children].forEach((b, i) => { B(b).set({ y: 16, s: .8, o: 0 }); setTimeout(() => b.isConnected && B(b).ke({ y: 0, s: 1, o: 1 }, 'lenting'), 60 + i * 45); }); }, []);
  return <div className="a-pilihan-obrol" ref={el}>{opsi.map((o, i) => <button type="button" key={i} disabled={mati[i]} onClick={e => { if (benar === undefined || i === benar) { getar(8); if (benar !== undefined) Bunyi.benar(); onPilih(i, o); } else { B(e.currentTarget).set({ x: 11 }).ke({ x: 0 }, 'riang'); getar(24); Bunyi.salah(); setMati(m => ({ ...m, [i]: true })); onSalah?.(i); } }}>{rapat(o)}</button>)}</div>;
}
