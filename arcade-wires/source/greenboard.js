/* Eric's green 5 x 7 cm solder boards and the tools, used by the car and the Arcade. In these files columns count 1 to 24 from the left and rows 1 to 18 from the back; the printed names are in face.js. */
import { T, PI, M, TIN, box, cyl, put, tex, say, pcb } from './kit.js';
import { hx, hz } from './plan.js';
import { seg } from './guide.js';
export const G = new T.Group(), P = {}, LET = c => String.fromCharCode(64 + c);
export const add = (k, f) => { const g = new T.Group(); f(g); G.add(g); P[k] = g; };
/* the board itself and the gold and green names beside it. b = CAR or ARCADE from face.js */
export const drawBoard = b => { add('board', q => pcb(q, 70, 50, b.color, x => b.face(x), 1.6, x => b.face(x, true)));
  add('ruler', q => { for (const s of [1, -1]) { const t = put(q, new T.PlaneGeometry(84, 62), M(0xffffff, .6, 0, { transparent: true, map: tex(84, 62, x => { for (let c = 1; c <= 24; c++) for (const y of [2.6, 59.4]) { const n = b.col(c, s < 0); say(x, n, 42 + hx(c), y, n.length > 1 ? 1.75 : 2.1, '#ffc857'); } for (let r = 1; r <= 18; r++) for (const sx of [3.4, 80.6]) say(x, b.row(r), sx, 31 + s * hz(r), 1.8, '#7cf29a'); }) }), 0, s > 0 ? -.2 : -1.4, 0); t.rotation.x = -s * PI / 2; t.castShadow = false; } }); };
export const COPPER = M(0xd08a4e, .35, .85);
/* helpers that only appear while a step plays */
export const GOLD = M(0xffc857, .4, .2, { emissive: 0xffa21f, emissiveIntensity: .8 }), ring = (q, c, r) => { put(q, new T.TorusGeometry(1.15, .28, 8, 24), GOLD, hx(c), .3, hz(r)).rotation.x = PI / 2; };
export const DOWN = new T.Vector3(0, -1, 0), aim = (g, x, y, z) => g.quaternion.setFromUnitVectors(DOWN, new T.Vector3(x, y, z).normalize());
/* soldering iron and solder wire: the tips are at 0,0,0. They work from below the board, so they point up in board space. */
add('iron', q => { const k = new T.Group(); put(k, cyl(1.3, 7, 20, .25), M(0xc98f5a, .35, .8), 0, 3.5, 0); put(k, cyl(2, 16), TIN, 0, 15, 0); put(k, cyl(3.4, 3), M(0x2a2a30, .6), 0, 24, 0); put(k, cyl(3, 34), M(0x3f6bff, .5), 0, 42, 0); aim(k, .55, 1, .5); q.add(k); const w = new T.Group(); put(w, cyl(.4, 40, 10), M(0xdfe3ea, .3, .9), 0, 20, 0); aim(w, -.9, 1, .35); q.add(w); });
export const probe = (q, c) => { const k = new T.Group(); put(k, cyl(.7, 9, 14, .12), TIN, 0, 4.5, 0); put(k, cyl(2.1, 26, 20, 1.6), M(c, .5), 0, 22, 0); put(k, cyl(2.8, 1.6), M(c, .5), 0, 10, 0); k.scale.setScalar(.75); q.add(k); return k; };
add('probes', q => { aim(probe(q, 0xe23b4e), .45, -1, -.25); aim(probe(q, 0x25252c), -.45, -1, -.25); });
/* part groups made of several pieces: move or show one of them */
export const Y = (o, y) => o.position.y = y, ch = k => P[k].children, tool = P.iron.children, touch = (x, z, h, y = -1.9) => { tool[0].position.set(x, y - h, z); tool[1].position.set(x - .3, y - .2 - h * 1.6, z); };
for (const k of tool) k.scale.setScalar(.6); tool[0].quaternion.setFromUnitVectors(DOWN, new T.Vector3(-.5, 1, .45).normalize()); tool[1].quaternion.setFromUnitVectors(DOWN, new T.Vector3(.8, 1, .3).normalize());
export const hole = (c, r, y = .4) => [hx(c), y, hz(r)];
export const PQ = [[.45, -1, -.25], [-.45, -1, -.25]].map(v => new T.Quaternion().setFromUnitVectors(DOWN, new T.Vector3(...v).normalize())), PU = [[.45, 1, .3], [-.45, 1, .3]].map(v => new T.Quaternion().setFromUnitVectors(DOWN, new T.Vector3(...v).normalize()));
export const meter = (L, t, t0, sg = 1) => { P.probes.children.forEach((k, n) => k.quaternion.copy((sg > 0 ? PQ : PU)[n])); const i = Math.max(0, Math.min(L.length - 1, Math.floor((t - t0) / 1.8))), u = (t - t0) - i * 1.8, a = L[Math.max(0, i - 1)], b = L[i], q = seg(u, 0, .7), up = (i || t > t0 ? Math.sin(q * PI) * 9 : 0) + (1 - seg(t, t0 - .6, t0 + .3)) * 30; P.probes.children.forEach((k, n) => k.position.set(a[n][0] + (b[n][0] - a[n][0]) * q, a[n][1] + (b[n][1] - a[n][1]) * q + up * sg, a[n][2] + (b[n][2] - a[n][2]) * q)); }, read = (L, t, t0) => { const i = Math.min(L.length - 1, Math.floor((t - t0) / 1.8)), u = t - t0 - i * 1.8; return i < 0 || u < .7 ? [] : [['Meter: ' + L[i][2], 0, 26, hz(5)]]; };
