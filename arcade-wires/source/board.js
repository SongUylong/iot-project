/* Draws the Arcade solder board from plan.js. Sizes in mm. */
import { T, PI, M, BLK, TIN, GLD, CHIP, SOL, WHT, box, cyl, put, tex, say, pcb, pad, smd } from './kit.js';
import { J1, J3, hx, hz, colOf, R, RAIL, GROUPS, LINKS, PIECES, LEGS, FEEDS, where } from './plan.js';
import { ARCADE } from './face.js';
export * from './plan.js';
export const joint = (g, c, r) => put(g, cyl(.35, 1.5, 14, .95), SOL, hx(c), -2.3, hz(r)).rotation.x = PI;
export const strip = (g, c0, n, r, tall) => { for (let i = 0; i < n; i++) { const x = hx(c0 + i), z = hz(r); if (tall) { put(g, box(2.44, 8.5, 2.5), BLK, x, 4.25, z); put(g, box(1.1, .2, 1.1), M(0x050506, .9), x, 8.5, z); put(g, box(.6, 3.4, .3), GLD, x, -1.5, z); } else { put(g, box(2.44, 2.5, 2.5), BLK, x, 1.25, z); put(g, box(.64, 8.5, .64), GLD, x, 4.25, z); put(g, box(.64, 3.2, .64), GLD, x, -1.5, z); } } };
const BARE = M(0xd08a4e, .35, .85), RAILC = { '5V': '#ff5d73', '3V3': '#ff9f5a', GND: '#b9aef0' }, css = c => '#' + c.toString(16).padStart(6, '0');
export const FEEDC = { w_5v: 0xe23b4e, w_3v3: 0xf2c94c, w_gnd: 0x2c2a36 };
/* where a power wire runs under the board: around the legs, never over a used one */
const WAY = { w_5v: [[1, 5], [1, 15]], w_3v3: [[11, 8.4], [11, 15]], w_gnd: [[23.35, 14.5], [23.35, 16.5]] };
const ball = (g, c, r, y = -2.5, s = 1.05) => { const b = put(g, new T.SphereGeometry(s, 16, 12), SOL, hx(c), y, hz(r)); b.scale.y = .8; return b; };
/* the ESP32-S3 with 44 pins, 2 USB-C ports on the left */
export const s3 = () => { const e = new T.Group(), px = i => hx(colOf(i)), nm = (x, L, y, s) => L.forEach((v, i) => { pad(x, 31.5 + px(i), y); say(x, v, 31.5 + px(i), y + s * 2.9, v.length > 2 ? 1.12 : 1.45, '#fff', 'center', -PI / 2); });
  pcb(e, 63, 28, 0x15151a, (x) => { nm(x, J1, 1.3, 1); nm(x, J3, 26.7, -1); say(x, 'USB', 4.6, 14, 1.2, '#fff', 'center', -PI / 2); say(x, 'BOOT', 30.9, 21.6, 1.15); say(x, 'RST', 36.9, 21.6, 1.15); }, 1.4);
  put(e, box(18, 3.1, 17.4, .5), TIN, 17.4, 1.55, 0); put(e, box(6.4, .8, 18), M(0x1d1d22, .6), 29.6, .4, 0);
  const lb = put(e, new T.PlaneGeometry(16, 15), M(0xffffff, .4, .5, { map: tex(16, 15, (x) => { x.fillStyle = '#c9ccd1'; x.fillRect(0, 0, 16, 15); say(x, 'ESP32-S3-WROOM-1', 8, 5, 1.35, '#333'); say(x, 'MCN16R8', 8, 8, 1.6, '#333'); say(x, 'FCC ID', 8, 11, 1, '#555'); }) }), 17.4, 3.13, 0); lb.rotation.x = -PI / 2;
  for (const z of [-6.2, 6.2]) { put(e, box(7.6, 3.2, 9, 1.3), TIN, -29.4, 1.7, z); put(e, box(.3, 1.7, 6.6, .1), CHIP, -33.25, 1.7, z); }
  for (const x of [-.6, 5.4]) { put(e, box(3.6, 1.6, 3.6, .3), TIN, x, .8, 4.4); put(e, cyl(.95, .7), CHIP, x, 1.9, 4.4); } put(e, box(5, 1.6, 5, .3), WHT, -15, .8, -5); put(e, box(5, 1, 5), CHIP, -20.5, .5, -1.5); put(e, box(4, .9, 4), CHIP, -14, .45, 4); for (const [a, b] of [[-22, 6], [-19, 6], [-9, 7], [-2, 1], [-4.6, 6], [1, -6], [-22, -7], [2, -2]]) smd(e, a, b);
  for (const z of [-12.7, 12.7]) for (let i = 0; i < 22; i++) { put(e, cyl(.75, .9, 10), SOL, px(i), .4, z); put(e, box(.6, 6, .6), GLD, px(i), -3.6, z); put(e, box(2.44, 2.5, 2.5), M(0xe8c22a, .5), px(i), -2.65, z); } return e; };
/* adds every piece of the Arcade board. add(name, build) makes one group that a step can show */
export function arcade(add) {
  /* coloured frames: which part plugs in where */
  add('marks', q => { const t = put(q, new T.PlaneGeometry(70, 50), M(0xffffff, .5, 0, { transparent: true, map: tex(70, 50, x => { const f = (c0, c1, r0, r1, col) => { x.strokeStyle = col; x.lineWidth = .55; x.strokeRect(35 + hx(c0) - 1.55, 25 + hz(r0) - 1.6, hx(c1) - hx(c0) + 3.1, hz(r1) - hz(r0) + 3.2); };
    for (const g of GROUPS) { const w = Object.values(g.p).map(v => where(v.replace('b', ''))), c = w.map(v => v.c); f(Math.min(...c) + .12, Math.max(...c) - .12, w[0].r, g.k == 'bus' ? R.extra : w[0].r, css(g.c)); } for (const k in RAIL) f(...RAIL[k], R.power, R.power, RAILC[k]); }) }), 0, .06, 0); t.rotation.x = -PI / 2; t.castShadow = false; });
  add('sockets', q => { for (const r of [R.sockBack, R.sockFront]) { const s = new T.Group(); strip(s, 2, 22, r, 1); q.add(s); } });
  add('sockJoints', q => { for (const [c, r] of LEGS) joint(q, c, r); });
  add('pins', q => { for (const [n, c, r] of PIECES) { const s = new T.Group(); strip(s, c, n, r); q.add(s); } });
  add('pinJoints', q => { for (const [n, c, r] of PIECES) for (let i = 0; i < n; i++) joint(q, c + i, r); });
  add('links', q => { for (const l of LINKS) { const g = new T.Group(), z0 = Math.min(hz(l.s), hz(l.e)), z1 = Math.max(hz(l.s), hz(l.e)); put(g, cyl(.38, z1 - z0 + 1.4, 12), BARE, hx(l.c), -2.75, (z0 + z1) / 2).rotation.x = PI / 2; ball(g, l.c, l.s); ball(g, l.c, l.r); if (l.e != l.r) ball(g, l.c, l.e); q.add(g); } });
  add('rails', q => { for (const k in RAIL) { const [a, b] = RAIL[k], g = new T.Group(); put(g, cyl(.45, hx(b) - hx(a) + 1.6, 12), BARE, (hx(a) + hx(b)) / 2, -2.75, hz(R.power)).rotation.z = PI / 2; q.add(g); } });
  add('railDots', q => { for (const k in RAIL) for (let c = RAIL[k][0]; c <= RAIL[k][1]; c++) ball(q, c, R.power); });
  for (const [id, , a, b] of FEEDS) add(id, q => { const p = ([c, r], y) => new T.Vector3(hx(c), y, hz(r)), v = new T.CatmullRomCurve3([p(a, -2.6), ...WAY[id].map(w => p(w, -4.5)), p(b, -2.9)], false, 'centripetal'); put(q, new T.TubeGeometry(v, 72, .85, 12), M(FEEDC[id], .45)); ball(q, ...a, -2.7, 1.15); ball(q, ...b, -3, 1.15); });
}
/* the finished board, for the wiring page */
export function makeBoard() {
  const g = new T.Group(), P = {}, add = (k, f) => { const q = new T.Group(); f(q); g.add(q); P[k] = q; };
  add('board', q => pcb(q, 70, 50, ARCADE.color, x => ARCADE.face(x), 1.6, x => ARCADE.face(x, true))); arcade(add); add('esp', q => { const e = s3(); e.position.set(0, 12.6, hz(8)); q.add(e); }); return { g, P };
}
/* where a wire plugs in: [x, y, z] on top of the board */
export const pinAt = v => { const [a, k] = String(v).split('#'); if (RAIL[a]) return [hx(RAIL[a][0] + +k), 5.5, hz(R.power)]; const w = where(v.replace(/b$/, '')); return [hx(w.c), 5.5, hz(/b$/.test(v) ? R.extra : w.r)]; };
