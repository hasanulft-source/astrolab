// Kertas surat izin. Yang dilihat orang tua saat menulis sama persis dengan yang dibaca guru.
import { isiSurat } from '../../utils/ortu-store';

export function Kertas({ d, className = '', refKertas, style }) {
  const s = isiSurat(d);
  return <div className={'a-kertas ' + className} ref={refKertas} style={style}><b>Surat izin</b><p>{s.kepada}</p><p>{s.isi}{s.ket && <> <q>{s.ket}</q></>} {s.tutup}</p><p>{s.pengirim}</p></div>;
}
