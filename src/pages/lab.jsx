// Astrolab — Lab 3D (Des 2026). Lab dibuka penuh layar dalam iframe, kemajuannya masuk ke labHasil (utils/lab-store.js).
//   LabViewer : dipakai siswa (tersimpan) dan guru (pratinjau, tidak tersimpan)
//   KartuLab  : kartu di Beranda siswa, satu untuk tiap lab yang sesinya sedang dibuka guru
//   BarisLab  : lab di kartu bab menu Mandiri siswa
//   LabPantau : layar guru, kemajuan tiap komputer secara langsung + bahan diskusi
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { I } from "../components/icons";
import { Ik } from "../a6/ikon";
import { getFirstName, withTimeout } from "../utils/helpers";
import { angkatTangan, cariLab, sesiTerbuka, kelompokLab, labelLangkah, bahanDiskusi } from "../utils/lab-store";
import "../styles/lab.css";

const panggil = s => s.namaDisplay || getFirstName(s.nama || "") || s.nama;

// Siswa memanggil guru tanpa meninggalkan komputernya. Tandanya muncul di layar Pantau guru, dan jawabannya muncul di sini.
function PanggilGuru({ lab, store }) {
  const r = store.getLabSaya(lab.id), [sibuk, setSibuk] = useState(false);
  if (!r?.oleh || r.tuntas || !store.panggilGuru) return null;
  const now = store.waktuServer(), minta = angkatTangan(r, now), dijawab = !!r.tangan && r.dijawab >= r.tangan && now - r.dijawab < 4 * 60000, sapa = /^(bu|buk|ibu)\b/i.test(store.fbGuru?.namaDisplay || "") ? "Ibu" : "Bapak";
  const alih = async () => { if (sibuk) return; setSibuk(true); try { await store.panggilGuru(lab.id, !minta); } catch { /* internet putus: tombolnya kembali seperti semula */ } setSibuk(false); };
  return <button type="button" className={`lb-panggil${minta ? " on" : dijawab ? " dijawab" : ""}`} onClick={alih} aria-pressed={minta}><Ik n={dijawab && !minta ? "cek" : "lonceng"} u={19} />{minta ? "Menunggu guru" : dijawab ? `${sapa} ke situ` : "Panggil guru"}</button>;
}

export function LabViewer({ materi, store, user, onBack }) {
  const lab = cariLab(materi.labId), siswa = user?.role === "siswa" ? user : null;
  const bingkai = useRef(null), kini = useRef({});
  const [siap, setSiap] = useState(false), [lambat, setLambat] = useState(false), [ulang, setUlang] = useState(0);
  useEffect(() => { kini.current = { materi, store, siswa, onBack }; }); // pendengar pesan di bawah selalu memakai isi terbaru
  useEffect(() => {
    const semula = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = semula; };
  }, []);
  useEffect(() => {
    if (siap) return;
    const t = setTimeout(() => setLambat(true), 12000);
    return () => clearTimeout(t);
  }, [siap, ulang]);
  useEffect(() => {
    if (!lab) return;
    const terima = async e => {
      const w = bingkai.current?.contentWindow, d = e.data;
      if (!w || e.source !== w || e.origin !== window.location.origin || d?.lab !== lab.id) return;
      const { materi, store, siswa, onBack } = kini.current;
      const balas = (jenis, isi) => w.postMessage({ lab: lab.id, jenis, ...isi }, window.location.origin);
      if (d.jenis === "keluar") onBack();
      else if (d.jenis === "siap") {
        const r = siswa ? await store.muatLab(lab.id) : null;
        const teman = siswa ? store.getAllSiswa(siswa.jenjang).filter(s => s.id !== siswa.id).map(s => ({ id: s.id, nama: s.nama || panggil(s), panggilan: panggil(s) })) : [];
        balas("mulai", { guru: !siswa, siswa: siswa ? { id: siswa.id, nama: siswa.nama || panggil(siswa), panggilan: panggil(siswa) } : null, teman, keadaan: r?.keadaan || null, pasangan: r?.pasangan || null });
        setSiap(true);
        w.focus(); // tombol panah langsung memutar kenop
      } else if (d.jenis === "simpan" && siswa) {
        try {
          await store.simpanLab(lab.id, d);
          balas("tersimpan");
          if (d.ringkas?.tuntas && !store.isMateriDone(materi.id)) store.markMateriDone(materi.id).catch(() => {});
        } catch { balas("gagal"); }
      }
    };
    window.addEventListener("message", terima);
    return () => window.removeEventListener("message", terima);
  }, [lab]);

  return createPortal(
    <div className="lb-layar" role="dialog" aria-modal="true" aria-label={materi.judul}>
      {lab && <iframe key={ulang} ref={bingkai} src={`${lab.url}${lab.url.includes("?") ? "&" : "?"}astrolab=1`} title={materi.judul} allow="fullscreen; autoplay" allowFullScreen />}
      {siap && siswa && <PanggilGuru lab={lab} store={store} />}
      {!siap && (
        <div className="lb-muat" role="status">
          <span className="lb-muat-ic"><I n="flask" s={30} /></span>
          <b>{lab ? `Membuka ${materi.judul}` : "Lab ini belum ada di versi Astrolab yang terpasang"}</b>
          <small>{!lab ? "Tutup lalu buka lagi Astrolab untuk mengambil versi terbaru." : lambat ? `Internetnya lambat. Berkas lab sekitar ${lab.mb} MB dan cukup diunduh sekali.` : "Menyiapkan alat"}</small>
          <div>
            {lab && lambat && <button type="button" className="gr-btn" onClick={() => { setLambat(false); setUlang(n => n + 1); }}>Coba lagi</button>}
            <button type="button" className="gr-btn outline" onClick={onBack}>Kembali</button>
          </div>
        </div>
      )}
    </div>, document.body);
}

export function KartuLab({ user, store }) {
  const [buka, setBuka] = useState(null); // id materi yang sedang dibuka
  const daftar = store.getMateriList().filter(x => x.tipe === "lab" && sesiTerbuka(x, store.waktuServer()) && x.jenjang === user.jenjang && cariLab(x.labId));
  const dibuka = daftar.find(m => m.id === buka);
  return <>
    {daftar.map(m => {
      const lab = cariLab(m.labId), r = store.getLabSaya(m.labId);
      return (
        <button key={m.id} type="button" className="sw-mission lb-kartu" onClick={() => setBuka(m.id)}>
          <span className="sw-mission-ic"><I n="flask" s={20} /></span>
          <span><b>{m.judul} sudah dibuka</b><small>{r?.tuntas ? "Selesai. Ketuk untuk melihat datamu" : r?.data ? `Lanjutkan, ${r.data} dari ${lab.data} data sudah terisi` : r ? "Lanjutkan percobaanmu" : "Satu komputer berdua. Ketuk untuk masuk"}</small></span>
          <I n="chevR" s={16} />
        </button>
      );
    })}
    {dibuka && <LabViewer materi={dibuka} store={store} user={user} onBack={() => setBuka(null)} />}
  </>;
}

// Lab di kartu bab menu Mandiri siswa
export function BarisLab({ labs, store, onBuka }) {
  return (
    <div className="lb-bab">
      {labs.map(m => {
        const lab = cariLab(m.labId), r = store.getLabSaya(m.labId);
        const ket = store.isMateriDone(m.id) ? "Selesai" : r?.data ? `${r.data} dari ${lab?.data || r.data} data sudah terisi` : lab?.topik || "Lab 3D";
        return (
          <button key={m.id} type="button" onClick={() => onBuka(m)}>
            <span className="lb-bab-ic" aria-hidden="true"><I n="flask" s={18} /></span>
            <span><b>{m.judul}</b><small>{ket}</small></span>
            <I n="chevR" s={16} />
          </button>
        );
      })}
    </div>
  );
}

// Pilihan lab di modal "Tambah materi"
export function PilihLab({ labs, nilai, terpakai, onPilih }) {
  const kotak = useRef(null);
  useEffect(() => { // daftarnya bisa digulir: lab yang terpilih sendiri harus langsung kelihatan
    const k = kotak.current, b = k?.querySelector("[aria-checked=true]");
    if (b) k.scrollTop = Math.max(0, b.offsetTop - k.offsetTop - 60);
  }, []);
  return (
    <div ref={kotak} className="lebar lb-pilih" role="radiogroup" aria-label="Pilih lab">
      {labs.map(l => (
        <button key={l.id} type="button" role="radio" aria-checked={nilai === l.id} onClick={() => onPilih(l)}>
          <span className="gr-mt-tipe-ic"><I n="flask" s={17} /></span>
          <span className="gr-mt-txt"><b>{l.judul}</b><span>{l.topik} · {l.lkpd}</span></span>
          {terpakai(l) && <span className="gr-chip muted">sudah ada</span>}
        </button>
      ))}
    </div>
  );
}

function BarisKomputer({ g, lab }) {
  const { r, bantu } = g, n = r.data || 0;
  const [nada, teks] = r.tuntas ? ["teal", "Selesai"] : bantu ? ["amber", "Perlu dibantu"] : ["muted", "Berjalan"];
  return (
    <div className={`lb-baris${bantu ? " bantu" : ""}`}>
      <span className="gr-mi-nama" title={g.anggota.map(a => a.nama).join(" dan ")}><b>{g.anggota.map(panggil).join(" & ")}</b><small>{bantu ? `${labelLangkah(r, lab)} · ${bantu}` : labelLangkah(r, lab)}</small></span>
      <span className={`lb-jejak${lab.data > 8 ? " rapat" : ""}`} role="img" aria-label={`${n} dari ${lab.data} data`}>{Array.from({ length: lab.data }, (_, i) => <i key={i} className={`${i < n ? "ok" : i === n && !r.tuntas ? "kini" : ""}${i === lab.sela - 1 ? " sela" : ""}`} />)}</span>
      <span className={`gr-chip ${nada}`}>{teks}</span>
    </div>
  );
}

function Diskusi({ lab, kelompok }) {
  const { dugaan, salah, terbaik } = bahanDiskusi(lab, kelompok);
  if (!dugaan.length && !salah.length && !terbaik.length) return null;
  return (
    <section>
      <div className="gr-sh"><h2>Bahan diskusi</h2></div>
      <div className="gr-card lb-diskusi">
        {dugaan.map(d => (
          <div key={d.kunci}>
            <h3>{d.tanya}</h3>
            {d.opsi.map((o, i) => (
              <div key={o} className={`lb-opsi${i === d.benar ? " benar" : ""}`}><span>{o}{i === d.benar && <em title="Terbukti dari data"><I n="check" s={13} /></em>}</span><i><i style={{ width: `${d.n[i] / d.total * 100}%` }} /></i><b>{d.n[i]}</b></div>
            ))}
          </div>
        ))}
        {salah.length > 0 && (
          <div>
            <h3>Kesalahan yang paling banyak muncul</h3>
            {salah.map(x => <p key={x.jenis} className="lb-poin"><span>{x.label}</span><b>{x.n} komputer</b></p>)}
          </div>
        )}
        {terbaik.length > 0 && (
          <div>
            <h3>{lab.tantangan.judul}</h3>
            {terbaik.map(g => <p key={g.id} className="lb-poin"><span>{g.anggota.map(panggil).join(" & ")}</span><b>{lab.tantangan.hasil(g.r.kotak)} <small>{lab.tantangan.asli(g.r.kotak)}</small></b></p>)}
          </div>
        )}
      </div>
    </section>
  );
}

export function LabPantau({ materi, store, onBack }) {
  const lab = cariLab(materi.labId), jenjang = materi.jenjang;
  const [now, setNow] = useState(() => store.waktuServer());
  const [coba, setCoba] = useState(false), [tanya, setTanya] = useState(false), [sibuk, setSibuk] = useState(false), [pesan, setPesan] = useState("");
  const toast = m => { setPesan(m); setTimeout(() => setPesan(""), 2800); };
  useEffect(() => { const t = setInterval(() => setNow(store.waktuServer()), 15000); return () => clearInterval(t); }, [store]);
  if (!lab) return null;

  const siswa = store.getAllSiswa(jenjang), hasil = store.getLabHasil(lab.id), kelompok = kelompokLab(hasil, siswa, now, lab);
  const sudah = siswa.filter(s => hasil[s.id]), belum = siswa.filter(s => !hasil[s.id]), tuntas = siswa.filter(s => hasil[s.id]?.tuntas).length;
  const bantu = kelompok.filter(g => g.bantu).length, sesi = sesiTerbuka(materi, now);

  async function jalankan(kerja, sukses) {
    setSibuk(true);
    try { await withTimeout(kerja()); toast(sukses); } catch (e) { toast("Gagal: " + (e?.message || "coba lagi")); }
    setSibuk(false);
  }

  return (
    <div className="page gr">
      <button type="button" className="gr-link back" onClick={onBack}><I n="chevL" s={14} /> Materi & latihan</button>
      <div className="gr-head">
        <div><span className="gr-mono">{lab.topik} · Kelas {jenjang} · {materi.bab}</span><h1>{materi.judul}</h1></div>
        <div className="gr-actions"><button type="button" className="gr-btn outline" onClick={() => setCoba(true)}>Coba lab</button></div>
      </div>

      <section className={`gr-mi-status lb-sesi${sesi ? " on" : ""}`}>
        <div className="gr-mi-st-txt">
          <span className="gr-mi-st-lbl">{sesi ? "Sesi dibuka" : "Sesi ditutup"}</span>
          <b>{sesi ? `Kartu lab tampil di Beranda siswa Kelas ${jenjang}` : "Buka sesi saat pelajaran dimulai"}</b>
          <span>{sesi ? "Siswa login, ketuk kartunya, lalu pilih teman sekomputer." : "Kartu lab muncul di Beranda siswa. Di luar sesi, lab tetap ada di menu Mandiri siswa."}</span>
        </div>
        <button type="button" className={`gr-btn${sesi ? " outline" : ""}`} disabled={sibuk} onClick={() => jalankan(() => store.updateMateri(materi.id, { sesi: sesi ? null : store.waktuServer() }), sesi ? "Sesi ditutup." : "Sesi dibuka. Kartu lab sudah tampil di Beranda siswa.")}>{sesi ? "Tutup sesi" : "Buka sesi"}</button>
      </section>

      {store.isLabDitolak() && <p className="gr-warn" role="alert">Data lab belum bisa dibaca. Publish isi database.rules.json yang terbaru di Firebase Console, lalu muat ulang halaman ini.</p>}

      {!kelompok.length ? !store.isLabDitolak() && (
        <div className="gr-card gr-mt-kosong"><b>Belum ada siswa yang masuk lab</b><p className="gr-muted">Begitu ada yang mulai, kemajuan tiap komputer muncul di sini tanpa perlu dimuat ulang.</p></div>
      ) : <>
        <div className="gr-tiles lb-ubin">
          <div><span>Sudah masuk</span><b>{sudah.length}<small>/{siswa.length}</small></b><small>di {kelompok.length} komputer</small></div>
          <div><span>Perlu dibantu</span><b>{bantu}</b><small className={bantu ? "amber" : ""}>{bantu ? "lihat urutan atas" : "semua lancar"}</small></div>
          <div><span>Sudah selesai</span><b>{tuntas}<small>/{siswa.length}</small></b><small>menemukan {lab.temuan}</small></div>
        </div>
        <div className="gr-cols">
          <div className="gr-main">
            <section>
              <div className="gr-sh"><h2>Tiap komputer</h2><span className="gr-muted">berubah langsung</span></div>
              <div className="gr-card list">{kelompok.map(g => <BarisKomputer key={g.id} g={g} lab={lab} />)}</div>
            </section>
          </div>
          <div className="gr-side">
            <Diskusi lab={lab} kelompok={kelompok} />
            {belum.length > 0 && (
              <section>
                <div className="gr-sh"><h2>Belum masuk</h2><span className="gr-muted">{belum.length} siswa</span></div>
                <div className="gr-card lb-belum">{belum.map(s => <span key={s.id}>{panggil(s)}</span>)}</div>
              </section>
            )}
          </div>
        </div>
        <button type="button" className="gr-link lb-kosongkan" onClick={() => setTanya(true)}>Kosongkan data lab Kelas {jenjang}</button>
      </>}

      {coba && <LabViewer materi={materi} store={store} user={null} onBack={() => setCoba(false)} />}
      {tanya && (
        <div className="modal-overlay" onClick={() => setTanya(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} role="dialog" aria-labelledby="lb-t">
            <h3 id="lb-t">Kosongkan data {materi.judul}?</h3>
            <p>Data {sudah.length} siswa Kelas {jenjang} dihapus: {lab.isi}. Tidak bisa dikembalikan. Dipakai setelah uji coba, sebelum kelas yang sebenarnya.</p>
            <div className="modal-actions">
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setTanya(false)}>Batal</button>
              <button type="button" className="btn btn-danger btn-sm" onClick={() => { setTanya(false); jalankan(() => store.kosongkanLab(lab.id, sudah.map(s => s.id)), "Data lab dikosongkan."); }}>Kosongkan</button>
            </div>
          </div>
        </div>
      )}
      {pesan && <div className="gr-toast" role="status">{pesan}</div>}
    </div>
  );
}
