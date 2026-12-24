// Ajakan menyalakan kabar di HP. Muncul paling sering dua hari sekali, dan tidak pernah saat sedang mengerjakan soal.
import { useEffect, useMemo, useState } from 'react';
import { Lembar } from '../rangka';
import { Maskot, Tmb } from '../dasar';

// [sedang tampil, tutup, masih akan tampil]. Yang ketiga dipakai layar lain untuk menunggu gilirannya.
export function useAjak(push) {
  const [ajak, setAjak] = useState(false), perlu = useMemo(() => { if (!push.showPushPrompt) return false; try { return Date.now() - (+localStorage.getItem('a6.ajak') || 0) >= 2 * 86400000; } catch { return true; } }, [push.showPushPrompt]);
  useEffect(() => { if (!perlu) return; const t = setTimeout(() => setAjak(true), 2600); return () => clearTimeout(t); }, [perlu]);
  return [ajak, () => { setAjak(false); push.dismissPushPrompt(); try { localStorage.setItem('a6.ajak', String(Date.now())); } catch { /* abaikan */ } }, perlu];
}
export function AjakNotifikasi({ ket, izinkan, nanti }) {
  return <Lembar onTutup={nanti}>{({ tutup }) => <div className="a-pin a-ajak"><Maskot jenis="bot" raut="senang" l={150} className="a-melayang" /><h2>Nyalakan kabar</h2><p>{ket}</p><Tmb gaya="utama lebar" onClick={() => { izinkan(); tutup(); }}>Nyalakan</Tmb><Tmb gaya="polos lebar" onClick={() => tutup()}>Nanti saja</Tmb></div>}</Lembar>;
}
