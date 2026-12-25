// Tanda kecil di atas layar selama sambungan ke server putus. Putus sebentar, misalnya waktu HP baru dibuka lagi, tidak ditampilkan.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { getDatabase, onValue, ref } from 'firebase/database';
import { B, tenang } from '../pegas';
import { Ik } from '../ikon';

export function Sambungan({ ket = '' }) {
  const [st, setSt] = useState('ada'), el = useRef(null);
  useEffect(() => {
    let t = 0, ada = true, pernah = false;
    const tunggu = () => { clearTimeout(t); if (!ada && pernah && !document.hidden) t = setTimeout(() => setSt('putus'), 4000); };
    const lepas = onValue(ref(getDatabase(), '.info/connected'), s => { ada = !!s.val(); if (ada) { pernah = true; clearTimeout(t); setSt(x => (x === 'putus' ? 'kembali' : x)); } else tunggu(); });
    document.addEventListener('visibilitychange', tunggu);
    return () => { clearTimeout(t); lepas(); document.removeEventListener('visibilitychange', tunggu); };
  }, []);
  useEffect(() => { if (st !== 'kembali') return; const t = setTimeout(() => { if (el.current && !tenang()) B(el.current).ke({ y: -60, o: 0 }, 'cepat').then(() => setSt('ada')); else setSt('ada'); }, 1700); return () => clearTimeout(t); }, [st]);
  useLayoutEffect(() => { if (st === 'putus' && el.current && !tenang()) B(el.current).set({ y: -60, o: 0 }).ke({ y: 0, o: 1 }, 'lenting'); }, [st]);
  return st === 'ada' ? null : <div className="a-sambungan" data-s={st} role="status" ref={el}><Ik n={st === 'putus' ? 'luring' : 'cek'} u={17} />{st === 'putus' ? `Internet terputus${ket}` : 'Tersambung lagi'}</div>;
}
