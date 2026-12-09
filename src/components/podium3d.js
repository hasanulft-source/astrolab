// Astrolab — Podium 3D di halaman Ranking (Des 2026).
// Tiga Box (siswa) di podium: juara 1 oranye bara (warna asli Box), juara 2 teal, juara 3 merah mawar.
// Bot (guru) melayang di belakang. Dimuat lewat import() dinamis dari ranking.jsx, jadi three.js tidak
// membebani bundel utama. Animasi diputar 2 kali lalu diam, berhenti saat kartu tidak terlihat,
// dan menjadi satu pose diam bila pengguna meminta gerak dikurangi.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { createBotBox } from './botbox.js';

const BLK = 0x1a0e05;
const MED = { 1: 0xf59e0b, 2: 0x94a3b8, 3: 0xb45309 };
const PIALA = { 1: 0xfbbf24, 2: 0xd7dde5, 3: 0xd97706 };
const WARNA = { 1: [0xea580c, 0xc2410c], 2: [0x0e8a9a, 0x0a6b78], 3: [0xe11d48, 0xbe123c] };
const SLOT = { 2: { x: -1.8, h: .75 }, 1: { x: 0, h: 1.15 }, 3: { x: 1.8, h: .5 } };
const LOOP = 7.2;

export function createPodium(canvas, { lowPower = false, peserta = {}, onLayout = null, bekukanDetik = null } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowPower, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.25 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = !lowPower; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 100);
  cam.position.set(0, 3.45, 10.4); cam.lookAt(0, 2.3, 0); // podium diturunkan ke dasar kanvas; nama ada di baris HTML tepat di bawah kanvas
  scene.add(new THREE.HemisphereLight(0xffffff, 0xf3e7d3, 1.2));
  const sun = new THREE.DirectionalLight(0xffffff, 1.7); sun.position.set(3, 7, 6); sun.castShadow = !lowPower;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 7, bottom: -2 }); scene.add(sun);

  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: o.r ?? .7, metalness: o.m ?? 0, emissive: o.e ?? 0, emissiveIntensity: o.ei ?? 1, flatShading: o.flat ?? false });
  const rb = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 3, r);
  const put = (g, m, p) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; p.add(o); return o; };

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: .12 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  // podium putih, bibir atas warna medali, angka di depan
  function numTex(n) {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    g.fillStyle = '#' + MED[n].toString(16).padStart(6, '0'); g.beginPath(); g.arc(128, 128, 72, 0, Math.PI * 2); g.fill();
    g.fillStyle = n === 1 ? '#3b2300' : '#ffffff'; g.font = '800 96px "Plus Jakarta Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 128, 136);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  for (const n of [1, 2, 3]) {
    const s = SLOT[n], g = new THREE.Group(); g.position.x = s.x; scene.add(g);
    put(rb(1.66, s.h, 1.4, .1), M(0xffffff, { r: .9, e: 0xffffff, ei: .16 }), g).position.y = s.h / 2;
    put(rb(1.66, .08, 1.4, .04), M(MED[n], { r: .5, m: .2 }), g).position.y = s.h + .01;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(.6, .6), new THREE.MeshBasicMaterial({ map: numTex(n), transparent: true }));
    face.position.set(0, Math.max(.28, s.h / 2), .71); g.add(face);
  }

  // stiker logo Astrolab (sama dengan Box di film pembuka)
  const logoTex = (() => {
    const lc = document.createElement('canvas'); lc.width = lc.height = 256; const lg = lc.getContext('2d');
    lg.fillStyle = '#ffffff'; lg.beginPath(); lg.roundRect(14, 14, 228, 228, 46); lg.fill(); lg.save(); lg.translate(128, 138); lg.scale(8, 8);
    const poly = (q, col) => { lg.beginPath(); lg.moveTo(q[0], q[1]); for (let k = 2; k < q.length; k += 2) lg.lineTo(q[k], q[k + 1]); lg.closePath(); lg.fillStyle = col; lg.fill(); };
    poly([0, -9.92, 4.62, -3.62, 0, .16, -4.62, -3.62], '#0a525c'); poly([-5.7, -2.5, -2.76, 3.38, -7.8, 8, -10.74, 2.12], '#088395'); poly([5.7, -2.5, 10.74, 2.12, 7.8, 8, 2.76, 3.38], '#088395');
    lg.fillStyle = '#f59e0b'; lg.beginPath(); lg.roundRect(-3, 2.2, 6, 2.4, 1.2); lg.fill(); lg.restore();
    return new THREE.CanvasTexture(lc);
  })();

  // Box siswa: bentuk Box asli, membawa piala, wajah bisa bicara & tersenyum
  function makeBox(rank) {
    const [warna, gelap] = WARNA[rank];
    const holder = new THREE.Group(), root = new THREE.Group(), piv = new THREE.Group(); holder.add(root); root.add(piv); piv.position.y = .42;
    const mB = M(warna, { flat: true }), mD = M(gelap, { r: .8, flat: true }), sepatu = M(0x1f2937, { r: .6 });
    put(new THREE.BoxGeometry(1.5, 1.15, 1), mB, piv).position.y = .575;
    const legs = [-.36, .36].map(x => {
      const lg = new THREE.BoxGeometry(.24, .34, .24); lg.translate(0, -.17, 0);
      const l = put(lg, mD, root); l.position.set(x, .42, 0);
      put(rb(.34, .14, .46, .05), sepatu, l).position.set(0, -.36, .06);
      put(new THREE.BoxGeometry(.36, .04, .48), M(0xf5efe6, { r: .6 }), l).position.set(0, -.43, .06);
      return l;
    });
    const armL = put(new THREE.BoxGeometry(.22, .3, .26), mB, piv), armR = put(new THREE.BoxGeometry(.22, .3, .26), mB, piv);
    const cup = new THREE.Group(); cup.position.set(0, .2, .06); armR.add(cup);
    const cm = M(PIALA[rank], { r: .25, m: .6 });
    put(new THREE.CylinderGeometry(.2, .1, .28, 18), cm, cup).position.y = .22;
    put(new THREE.CylinderGeometry(.04, .04, .12, 8), cm, cup).position.y = .04;
    put(new THREE.CylinderGeometry(.12, .13, .05, 16), cm, cup).position.y = -.03;
    [-1, 1].forEach(s => { const h = put(new THREE.TorusGeometry(.075, .02, 6, 14, Math.PI), cm, cup); h.position.set(s * .2, .23, 0); h.rotation.z = s * -Math.PI / 2; });
    // emblem bundar berisi foto profil, dipegang tangan kiri: bingkai warna medali + dua pita
    const emb = new THREE.Group(); emb.position.set(-.04, -.12, .3); armL.add(emb);
    const R = .4, rim = M(MED[rank], { r: .3, m: .55 });
    const cak = put(new THREE.CylinderGeometry(R + .06, R + .06, .07, 40), rim, emb); cak.rotation.x = Math.PI / 2;
    const ec = document.createElement('canvas'); ec.width = ec.height = 256;
    const etex = new THREE.CanvasTexture(ec); etex.colorSpace = THREE.SRGBColorSpace;
    const efoto = new THREE.Mesh(new THREE.CircleGeometry(R, 40), new THREE.MeshBasicMaterial({ map: etex, toneMapped: false }));
    efoto.position.z = .04; emb.add(efoto);
    [-1, 1].forEach(sg => { const pt = put(new THREE.BoxGeometry(.13, .3, .02), mD, emb); pt.position.set(sg * .13, -R - .12, -.01); pt.rotation.z = sg * .28; });
    const blk = new THREE.MeshStandardMaterial({ color: BLK, roughness: .5 });
    const face = new THREE.Group(); face.position.z = .505; piv.add(face);
    const eyes = [], arcs = [], brows = [];
    [-.3, .3].forEach(x => {
      const e = new THREE.Mesh(new THREE.BoxGeometry(.12, .23, .03), blk); e.position.set(x, .74, 0); face.add(e); eyes.push(e);
      const a = new THREE.Mesh(new THREE.TorusGeometry(.085, .03, 6, 14, Math.PI), blk); a.position.set(x, .7, .005); face.add(a); arcs.push(a);
      const br = new THREE.Mesh(new THREE.BoxGeometry(.25, .05, .03), blk); br.position.set(x, .97, 0); face.add(br); brows.push(br);
      const bl = new THREE.Mesh(new THREE.CircleGeometry(.1, 12), new THREE.MeshBasicMaterial({ color: 0xff7f7f, transparent: true, opacity: .45 })); bl.position.set(x * 1.5, .5, .002); face.add(bl);
    });
    const smile = new THREE.Mesh(new THREE.TorusGeometry(.11, .028, 6, 14, Math.PI), blk); smile.rotation.z = Math.PI; smile.position.set(0, .47, .005); face.add(smile);
    const talk = new THREE.Mesh(new THREE.CircleGeometry(.1, 16), new THREE.MeshBasicMaterial({ color: 0x3a1206 })); talk.position.set(0, .42, .006); face.add(talk);
    const lidah = new THREE.Mesh(new THREE.CircleGeometry(.055, 12), new THREE.MeshBasicMaterial({ color: 0xff8a7a })); lidah.position.set(0, -.045, .001); talk.add(lidah);
    const stk = new THREE.Mesh(new THREE.PlaneGeometry(.3, .3), new THREE.MeshStandardMaterial({ map: logoTex, transparent: true, roughness: .6 }));
    stk.position.set(-.755, .34, .18); stk.rotation.set(0, -Math.PI / 2, .22); piv.add(stk);
    const api = new THREE.Group(); api.position.set(-.05, 1.15, 0); piv.add(api);
    [[0, 0, 0, .24, 0xff5a1f], [-.17, -.04, .02, .17, 0xf97316], [.15, -.05, -.02, .15, 0xfbbf24]].forEach(([x, y, z, r, col], k) => {
      const o = put(new THREE.OctahedronGeometry(r, 0), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: .35, roughness: .55, flatShading: true }), api);
      o.scale.y = 1.7; o.position.set(x, y + r * 1.3, z); o.rotation.z = (k - 1) * -.35; o.userData.b = o.position.y;
    });
    holder.scale.setScalar(.74); holder.position.set(SLOT[rank].x, SLOT[rank].h + .02, 0); scene.add(holder);
    return { holder, root, piv, legs, armL, armR, api, eyes, arcs, brows, smile, talk, rank, emb, ec, etex, warna };
  }
  function isiEmblem(p, foto, ini) {
    const g = p.ec.getContext('2d'), S = 256;
    const inisial = () => {
      const c1 = new THREE.Color(p.warna);
      const gr = g.createLinearGradient(0, 0, 0, S); gr.addColorStop(0, '#' + c1.clone().multiplyScalar(1.05).getHexString()); gr.addColorStop(1, '#' + c1.clone().multiplyScalar(.6).getHexString());
      g.fillStyle = gr; g.fillRect(0, 0, S, S);
      g.fillStyle = '#ffffff'; g.font = '800 96px "Plus Jakarta Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ini || '', S / 2, S / 2 + 6);
      p.etex.needsUpdate = true;
    };
    inisial();
    if (!foto) return;
    const im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = () => { if (dead) return; try { const k = Math.max(S / im.width, S / im.height); g.drawImage(im, (S - im.width * k) / 2, (S - im.height * k) / 2, im.width * k, im.height * k); p.etex.needsUpdate = true; } catch { inisial(); } };
    im.onerror = () => {};
    im.src = foto;
  }
  const PPL = [1, 2, 3].map(makeBox);
  PPL.forEach(p => { const d = peserta[p.rank] || {}; isiEmblem(p, d.foto, d.ini); });
  const byRank = r => PPL[r - 1];

  // Bot asli (guru) melayang di belakang kiri
  const BB = createBotBox(scene, { scale: .62 });
  BB.box.holder.visible = false;
  BB.bot.holder.position.set(-.95, 2.55, -1.6); BB.bot.holder.rotation.y = .35;

  // konfeti dari Bot
  const confGeo = new THREE.PlaneGeometry(.08, .12), confs = [], confCols = [0xfbbf24, 0xea580c, 0x0e8a9a, 0xe11d48, 0xffffff];
  for (let i = 0; i < (lowPower ? 50 : 90); i++) { const m = new THREE.Mesh(confGeo, new THREE.MeshBasicMaterial({ color: confCols[i % 5], side: THREE.DoubleSide })); m.visible = false; scene.add(m); confs.push({ m, v: new THREE.Vector3(), r: new THREE.Vector3() }); }
  function burst() {
    const o = BB.bot.holder.position.clone().add(new THREE.Vector3(.4, .6, .4));
    confs.forEach(c => { c.m.visible = true; c.m.position.copy(o).add(new THREE.Vector3((Math.random() - .5) * .4, (Math.random() - .5) * .3, 0)); c.v.set((Math.random() - .3) * 4.5, 2 + Math.random() * 3, (Math.random() - .2) * 2.2); c.r.set(Math.random() * 8, Math.random() * 8, Math.random() * 8); });
  }

  const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
  const win = (t, a, b, f = .35) => ease((t - a) / f) * (1 - ease((t - b) / f));
  function wajah(p, ex, time, i) {
    const senang = ex === 'senang', bicara = ex === 'bicara';
    const kedip = !senang && ((time + i * 1.3) % 3.6) > 3.45 ? .12 : 1;
    p.eyes.forEach(e => { e.visible = !senang; e.scale.y = kedip; });
    p.arcs.forEach(a => { a.visible = senang; });
    p.brows.forEach((b, k) => { b.position.y = senang ? 1.0 : .97; b.rotation.z = (k ? 1 : -1) * (bicara ? -.12 : -.05); });
    const buka = bicara ? .25 + Math.abs(Math.sin(time * 13 + i)) * .75 : senang ? 1 : 0;
    p.talk.visible = buka > 0; p.talk.scale.set(senang ? 1.25 : 1, Math.max(.2, buka) * (senang ? .9 : 1), 1);
    p.smile.visible = !bicara && !senang;
  }
  function pose(t, time) {
    const s1 = byRank(1), s2 = byRank(2), s3 = byRank(3), cheer = win(t, 4.7, 6.7, .3);
    PPL.forEach((p, i) => {
      p.piv.position.y = .42 + Math.sin(time * 2.2 + i) * .015; p.piv.scale.set(1, 1, 1); p.piv.rotation.set(0, 0, -.04 + Math.sin(time * 1.4 + i) * .03);
      p.root.rotation.y = 0;
      p.armL.position.set(-.9, .55, .22); p.armR.position.set(.86, .62, 0); p.armL.rotation.set(0, 0, 0); p.armR.rotation.set(0, 0, 0);
      p.api.children.forEach(o => { o.scale.set(1, 1.7, 1); o.position.y = o.userData.b; });
    });
    // juara 1: lompat & angkat piala
    const lift = win(t, .6, 3.6), hopT = Math.min(1, Math.max(0, (t - .6) / .5)), hop = Math.sin(Math.PI * hopT) * .42;
    s1.piv.position.y += hop; const sq = 1 + Math.sin(Math.PI * hopT) * .06; s1.piv.scale.set(2 - sq, sq, 1);
    s1.armR.position.set(.86 + .1 * lift, .62 + .95 * lift, .05 * lift); s1.armR.rotation.z = -.25 * lift;
    s1.armL.position.set(-.9 - .08 * lift, .55 + .3 * lift + Math.sin(time * 9) * .05 * lift, .22 + .05 * lift);
    // juara 2: menoleh, menyapa, lalu bersulang piala ke arah juara 1
    const turn2 = win(t, 1.0, 4.0), toast = win(t, 1.4, 3.7), clap = toast;
    s2.root.rotation.y = .5 * turn2;
    s2.armR.position.set(.86 + .05 * toast, .62 + (.55 + Math.sin(time * 6) * .06) * toast, .35 * toast); s2.armR.rotation.z = .2 * toast;
    // juara 3: menoleh lalu melambaikan piala
    const turn3 = win(t, 1.8, 4.2), wave = win(t, 2.1, 4.0);
    s3.root.rotation.y = -.5 * turn3;
    s3.armR.position.set(.86 + .12 * wave, .62 + (.75 + Math.sin(time * 8) * .12) * wave, 0); s3.armR.rotation.z = Math.sin(time * 8) * .35 * wave;
    // bersorak bareng
    const jump = Math.max(0, Math.sin((t - 4.7) * Math.PI / .5)) * cheer * .25;
    PPL.forEach(p => {
      p.piv.position.y += jump;
      p.armL.position.set(p.armL.position.x + (-1.02 - p.armL.position.x) * cheer, p.armL.position.y + (.98 - p.armL.position.y + Math.sin(time * 9) * .05) * cheer, p.armL.position.z + (.3 - p.armL.position.z) * cheer);
      p.armR.position.set(p.armR.position.x + (.95 - p.armR.position.x) * cheer, p.armR.position.y + (1.4 - p.armR.position.y) * cheer, p.armR.position.z * (1 - cheer));
      const big = 1 + .35 * cheer; p.api.children.forEach(o => { o.scale.set(big, 1.7 * big, big); o.position.y = o.userData.b * big; });
    });
    wajah(s1, cheer > .5 || (lift > .5 && t < 2.2) ? 'senang' : (t > 2.2 && t < 3.2) ? 'bicara' : 'biasa', time, 0);
    wajah(s2, cheer > .5 ? 'senang' : (t > 1.2 && t < 2.2) ? 'bicara' : clap > .5 ? 'senang' : 'biasa', time, 1);
    wajah(s3, cheer > .5 ? 'senang' : (t > 3.1 && t < 4.1) ? 'bicara' : 'biasa', time, 2);
    BB.poseBot(BB.bot, time, 0, (lift > .3 || cheer > .3) ? 'senang' : 'biasa', false);
  }

  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let start = performance.now(), loops = 0, burstDone = false, running = true, last = start, raf = 0, visible = true, dead = false;
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight, pr = renderer.getPixelRatio();
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * pr) || canvas.height !== Math.round(h * pr)) {
      renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
      if (onLayout) {
        const pos = {};
        [1, 2, 3].forEach(r => { const v = new THREE.Vector3(SLOT[r].x, 0, .7).project(cam); pos[r] = { x: (v.x + 1) / 2 * 100, y: (1 - v.y) / 2 * 100 }; });
        onLayout(pos);
      }
    }
  }
  function frame(now) {
    raf = 0; if (dead) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now; resize();
    let t = (now - start) / 1000;
    if (!reduce && t > LOOP) { loops++; start = now; t = 0; burstDone = false; if (loops >= 2) running = false; }
    if (!running) t = .1;
    if (reduce) t = 5.6;
    if (typeof bekukanDetik === 'number') t = bekukanDetik; // hanya untuk pengecekan pose
    pose(t, reduce ? 0 : now / 1000);
    if (!reduce && running && !burstDone && t > .75) { burst(); burstDone = true; }
    let jatuh = false;
    confs.forEach(c => { if (!c.m.visible) return; jatuh = true; c.v.y -= 6.5 * dt; c.v.multiplyScalar(.985); c.m.position.addScaledVector(c.v, dt); c.m.rotation.x += c.r.x * dt; c.m.rotation.y += c.r.y * dt; if (c.m.position.y < -.2) c.m.visible = false; });
    renderer.render(scene, cam);
    // setelah 2 putaran: tetap bernapas pelan, tapi cukup 15 fps supaya hemat baterai
    if (!reduce && visible && !document.hidden) {
      if (running || jatuh) raf = requestAnimationFrame(frame);
      else setTimeout(() => { if (!dead && !raf) raf = requestAnimationFrame(frame); }, 66);
    }
  }
  const io = new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } });
  io.observe(canvas);
  const onVis = () => { if (!document.hidden && visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  document.addEventListener('visibilitychange', onVis);
  raf = requestAnimationFrame(frame);

  return {
    setFoto(rank, foto, ini) { const p = PPL[rank - 1]; if (p) isiEmblem(p, foto, ini); },
    replay() { loops = 0; running = true; start = performance.now(); burstDone = false; if (!raf) { last = start; raf = requestAnimationFrame(frame); } },
    dispose() {
      dead = true; if (raf) cancelAnimationFrame(raf); io.disconnect(); document.removeEventListener('visibilitychange', onVis);
      scene.traverse(o => {
        if (o.geometry) o.geometry.dispose();
        const mats = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
        mats.forEach(m => { if (m.map) m.map.dispose(); m.dispose(); });
      });
      renderer.dispose(); renderer.forceContextLoss?.();
    },
  };
}
