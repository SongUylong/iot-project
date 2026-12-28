/* Build from zero, part 1: the solder board */
import { T, PI, M, BLK, GLD, SOL, box, cyl, put, tex, say, redraw, makeMat, makeStage } from './kit.js';
import { makeBoard, hx, hz, R, RAIL, LINKS } from './board.js';
const stage = document.getElementById('stage'), { ren, sc, cam, ctl } = makeStage(stage, 130), mat = makeMat(300, 220); mat.position.z = 6; sc.add(mat);
const B = makeBoard(), G = B.g, P = B.P; sc.add(G);
/* loose pieces on the table; a cut piece gets a gold label with its length */
const loose = {}, HOLE = M(0x050506, .9);
const strip = (g, n, x, z, tall, tag) => { const q = new T.Group(); q.position.set(x, 0, z); for (let i = 0; i < n; i++) { const a = (i + .5) * 2.54; if (tall) { put(q, box(2.44, 2.5, 8.5), BLK, a, 1.25, 0); put(q, box(1.1, 1.1, .2), HOLE, a, 1.25, 4.2); put(q, box(.5, .3, 3.2), GLD, a, 1.25, -5.8); } else { put(q, box(2.44, 2.5, 2.5), BLK, a, 1.25, 0); put(q, box(.6, .6, 11.5), GLD, a, 1.25, 1); } } g.add(q); if (tag) tags.push([tag, q, new T.Vector3(n * 1.27, 4, tall ? 9 : 10), g]); return q; };
const tags = [], add = (k, f) => { const g = new T.Group(); f(g); sc.add(g); loose[k] = g; };
add('whole', g => { strip(g, 40, -118, 62, 1, '2 socket strips, 40 holes'); strip(g, 40, -118, 80, 1); strip(g, 40, 6, 62, 0, '2 pin strips, 40 pins'); strip(g, 40, 6, 82, 0); });
add('cutF', g => { strip(g, 22, -62, 56, 1, '22 holes'); strip(g, 16, 4, 56, 1, 'left over'); strip(g, 22, -62, 80, 1, '22 holes'); strip(g, 16, 4, 80, 1, 'left over'); });
add('cutM', g => { strip(g, 22, -66, 54, 0, '22 pins'); strip(g, 12, -5, 54, 0, '12 pins'); strip(g, 6, 31, 54, 0, '6 pins'); strip(g, 22, -66, 80, 0, '22 pins'); strip(g, 4, -5, 80, 0, '4 pins'); strip(g, 2, 14, 80, 0, '2 pins'); strip(g, 12, 28, 80, 0, 'left over'); });
/* the ESP32 beside the board for the first steps */
const all = ['board', 'marks', 'ruler', 'sockets', 'sockJoints', 'pinsBack', 'pinsFront', 'pinJoints', 'power', 'powerJoints', 'bridges', 'rails', 'feedWires', 'esp'];
const b0 = ['board', 'ruler'], b1 = [...b0, 'sockets'], b2 = [...b1, 'sockJoints'], b3 = [...b2, 'pinsBack', 'pinsFront', 'pinJoints'], b4 = [...b3, 'marks', 'power', 'powerJoints'], b5 = [...b4, 'bridges'], b6 = [...b5, 'rails'], b7 = [...b6, 'feedWires'];
export const STEPS = [
  { on: ['board', 'esp'], side: 1, loose: ['whole'], lab: [['Solder board, 5 x 7 cm', 0, 4, -30], ['ESP32-S3', 96, 16, -22]] },
  { on: b0, loose: ['cutF'] }, { on: b0, loose: ['cutM'] },
  { on: [...b1, 'esp'], lab: [['Sockets in row 3', -16, 14, hz(3) - 3], ['Sockets in row 13', -16, 14, hz(13) + 6], ['Antenna to the right', 30, 16, hz(8)]] },
  { on: b2, flip: 1, hot: ['sockJoints'], lab: [['Row 13', -39, -5, hz(13)], ['Row 3', -39, -5, hz(3)]] },
  { on: b3, hot: ['pinsBack', 'pinsFront'], lab: [['22 pins, row 2', 6, 13, hz(2) - 4], ['22 pins, row 14', 12, 13, hz(14) + 3], ['2 pins, row 15', hx(6.5), 13, hz(15) + 8]] },
  { on: b4, hot: ['power'], lab: [['6 pins', hx(3.5), 12, hz(17) + 4], ['4 pins', hx(9.5), 12, hz(17) + 4], ['12 pins', hx(18.5), 12, hz(17) + 4]] },
  { on: b5, flip: 1, hot: ['bridges'], links: 1 },
  { on: b6, flip: 1, hot: ['rails'], lab: [['5V', hx(3.5), -5, hz(17) + 4], ['3V3', hx(9.5), -5, hz(17) + 4], ['GND', hx(18.5), -5, hz(17) + 4]] },
  { on: b7, flip: 1, hot: ['feedWires'], lab: [['5V: column 3', hx(3) - 9, -7, 0], ['3V3: column 23 to 10', hx(16), -7, -4], ['GND: column 23', hx(23) + 7, -7, hz(15)]] },
  { on: b7, lab: [['5V', hx(3.5), 12, hz(17) + 3], ['3V3', hx(9.5), 12, hz(17) + 3], ['GND', hx(18.5), 12, hz(17) + 3]] },
  { on: [...b7, 'esp'], lab: [['USB cable here', -40, 16, hz(8)], ['Measure here', hx(11), 13, hz(17) + 5]] }];
let cur = 0, link = '', f = 0, side = 1, anim = 0, raf = 0;
const HOT = M(0xffc857, .35, .3, { emissive: 0xffa21f, emissiveIntensity: .35 }), orig = new Map(); G.traverse(o => o.isMesh && orig.set(o, o.material));
function paint() {
  const s = STEPS[cur]; for (const k of all) P[k].visible = s.on.includes(k); for (const k in loose) loose[k].visible = (s.loose || []).includes(k);
  G.traverse(o => { if (o.isMesh) o.material = orig.get(o); });
  for (const k of s.hot || []) if (k != 'feedWires' && !(k == 'bridges' && link)) P[k].traverse(o => { if (o.isMesh && (orig.get(o) == BLK || orig.get(o) == SOL)) o.material = HOT; });
  if (s.links && link) P.links[link].traverse(o => { if (o.isMesh) o.material = HOT; });
}
const pose = () => { G.rotation.x = f * PI; G.position.set(-side * 26, 9 + f * 13 + Math.sin(f * PI) * 22, -side * 22); const e = P.esp; e.position.set(side * 96, side ? 8.4 - 9 + 1.5 : 10.1, side ? 0 : hz(8)); };
const draw = () => { raf ||= requestAnimationFrame(() => { raf = 0; ren.render(sc, cam); label(); }); }; ctl.addEventListener('change', draw);
const lay = document.getElementById('lay'), V = new T.Vector3();
function label() {
  const s = STEPS[cur], L = []; for (const [t, x, y, z] of s.lab || []) L.push([t, G.localToWorld(new T.Vector3(x, y, z))]); for (const [t, q, v, g] of tags) if (g.visible) L.push([t, q.localToWorld(v.clone())]);
  if (s.links && link) { const l = LINKS.find(l => l.v == link); L.push(['Column ' + l.c + ', pin ' + l.v, G.localToWorld(new T.Vector3(hx(l.c), -5, hz(l.r)))]); }
  lay.innerHTML = L.map(([t, p]) => { V.copy(p).project(cam); return `<span style="left:${((V.x + 1) / 2 * stage.clientWidth).toFixed(1)}px;top:${((1 - V.y) / 2 * stage.clientHeight).toFixed(1)}px">${t}</span>`; }).join('');
}
const view = () => { const s = STEPS[cur], a = stage.clientWidth / stage.clientHeight; let w = 92, h = 74, c = new T.Vector3(0, 6, 2); if (s.loose?.[0] == 'whole') { w = 246; h = 160; c.set(0, 0, 22); } else if (s.loose) { w = 150; h = 156; c.set(-4, 0, 30); } else if (link) { const l = LINKS.find(l => l.v == link); w = 46; h = 34; c.copy(G.localToWorld(new T.Vector3(hx(l.c) * .75, -3, hz(l.r) * .8))); } const d = Math.max(h, w / a) / 2 / Math.tan(cam.fov * PI / 360) * 1.06, dir = new T.Vector3(0, 1, s.flip ? .28 : .62).normalize(); return [c.clone().addScaledVector(dir, d), c]; };
function fly(ms = 850) { cancelAnimationFrame(anim); const s = STEPS[cur], f0 = f, f1 = s.flip ? 1 : 0, s0 = side, s1 = s.side ? 1 : 0; if (matchMedia('(prefers-reduced-motion:reduce)').matches) ms = 0; const set = q => { f = f0 + (f1 - f0) * q; side = s0 + (s1 - s0) * q; pose(); G.updateMatrixWorld(true); }; set(1); const [p, t] = view(), p0 = cam.position.clone(), t0 = ctl.target.clone(); if (!ms) { cam.position.copy(p); ctl.target.copy(t); ctl.update(); return draw(); } set(0); const st = performance.now(), go = n => { const u = Math.max(0, Math.min(1, (n - st) / ms)), q = u < .5 ? 4 * u ** 3 : 1 - (2 - 2 * u) ** 3 / 2; set(q); cam.position.lerpVectors(p0, p, q); ctl.target.lerpVectors(t0, t, q); ctl.update(); draw(); if (u < 1) anim = requestAnimationFrame(go); }; anim = requestAnimationFrame(go); }
export function step(i) { const jump = !!STEPS[cur].loose != !!STEPS[i].loose; cur = i; link = ''; own = false; paint(); fly(jump ? 0 : 850); }
export function pickLink(v) { link = link == v ? '' : v; paint(); fly(500); return link; }
let own = false; ctl.addEventListener('start', () => own = true);
new ResizeObserver(() => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (!own) fly(0); draw(); }).observe(stage);
document.fonts.load('700 20px Cove').then(() => { redraw(sc); draw(); }); paint(); pose();
window.B1 = { step, pickLink, LINKS, STEPS, RAIL, R, P, get f() { return f; } };
