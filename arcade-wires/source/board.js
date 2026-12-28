/* The Arcade solder board, hole by hole. Columns 1-24 from left to right, rows 1-18 from back to front. */
import { T, PI, M, BLK, TIN, GLD, CHIP, SOL, WHT, box, cyl, put, tex, say, pcb, pad, smd } from './kit.js';
export const J1 = '3V3 3V3 RST 4 5 6 7 15 16 17 18 8 3 46 9 10 11 12 13 14 5V GND'.split(' '), J3 = 'GND TX RX 1 2 42 41 40 39 38 37 36 35 0 45 48 47 21 20 19 GND GND'.split(' ');
export const hx = c => (c - 12.5) * 2.54, hz = r => (r - 9.5) * 2.54, colOf = i => 23 - i;
export const USED = ['4', '5', '6', '7', '15', '16', '18', '8', '9', '12', '13', '14', '1', '2', '42', '41', '40', '0', '45', '47', '21'];
/* rows on the board: pins for wires, sockets for the ESP32, shared power rows */
export const R = { pinBack: 2, sockBack: 3, sockFront: 13, pinFront: 14, extra: 15, power: 17 };
export const RAIL = { '5V': [1, 6], '3V3': [8, 11], GND: [13, 24] };
export const where = v => { const b = J1.indexOf(v); return b >= 0 ? { c: colOf(b), r: R.pinBack, s: R.sockBack } : { c: colOf(J3.indexOf(v)), r: R.pinFront, s: R.sockFront }; };
export const LINKS = USED.map(v => ({ v, ...where(v) })).sort((a, b) => a.r - b.r || a.c - b.c);
export const FEEDS = [['5V', 3, R.sockBack, 3, 0xe23b4e], ['3V3', 23, R.sockBack, 10, 0xf0893a], ['GND', 23, R.sockFront, 23, 0x2c2a36]];
const CL = { '5V': '#ff5d73', '3V3': '#ff9f5a', GND: '#9a8fd0' };
export const joint = (g, c, r) => put(g, cyl(.35, 1.5, 14, .95), SOL, hx(c), -2.3, hz(r)).rotation.x = PI;
export const strip = (g, c0, n, r, tall) => { for (let i = 0; i < n; i++) { const x = hx(c0 + i), z = hz(r); if (tall) { put(g, box(2.44, 8.5, 2.5), BLK, x, 4.25, z); put(g, box(1.1, .2, 1.1), M(0x050506, .9), x, 8.5, z); put(g, box(.6, 3.4, .3), GLD, x, -1.5, z); } else { put(g, box(2.44, 2.5, 2.5), BLK, x, 1.25, z); put(g, box(.64, 8.5, .64), GLD, x, 4.25, z); put(g, box(.64, 3.2, .64), GLD, x, -1.5, z); } } };

export function makeBoard() {
  const g = new T.Group(), P = {}, add = (k, f) => { const q = new T.Group(); f(q); g.add(q); P[k] = q; return q; };
  const holes = (x, bottom) => { for (let c = 1; c <= 24; c++) for (let r = 1; r <= 18; r++) pad(x, 35 + hx(c), 25 + (bottom ? -1 : 1) * hz(r), .85, '#cfd3d8'); };
  const marks = (x) => { x.fillStyle = '#101418'; x.fillRect(1, 45.65, 68, 3.9); for (const k in RAIL) { const [a, b] = RAIL[k]; x.fillStyle = CL[k]; x.fillRect(35 + hx(a) - 1.1, 45.7, hx(b) - hx(a) + 2.2, .8); say(x, k, 35 + (hx(a) + hx(b)) / 2, 48.1, 2.7, CL[k]); } };
  add('board', q => { pcb(q, 70, 50, 0x101418, (x) => holes(x), 1.6, (x) => holes(x, true)); });
  add('marks', q => { const t = put(q, new T.PlaneGeometry(70, 50), M(0xffffff, .5, 0, { transparent: true, map: tex(70, 50, x => marks(x)) }), 0, .05, 0); t.rotation.x = -PI / 2; t.castShadow = false; });
  add('ruler', q => { for (const s of [1, -1]) { const t = put(q, new T.PlaneGeometry(84, 62), M(0xffffff, .6, 0, { transparent: true, map: tex(84, 62, (x) => { for (let c = 1; c <= 24; c++) { say(x, String(c), 42 + hx(c), 3.2, 1.75, '#ffc857'); say(x, String(c), 42 + hx(c), 58.8, 1.75, '#ffc857'); } for (let r = 1; r <= 18; r++) for (const sx of [3.6, 80.4]) say(x, String(r), sx, 31 + s * hz(r), 1.75, '#7cf29a'); }) }), 0, s > 0 ? -.2 : -1.4, 0); t.rotation.x = -s * PI / 2; t.castShadow = false; } });
  add('sockets', q => { strip(q, 2, 22, R.sockBack, 1); strip(q, 2, 22, R.sockFront, 1); });
  add('sockJoints', q => { for (let c = 2; c < 24; c++) for (const r of [R.sockBack, R.sockFront]) joint(q, c, r); });
  add('pinsBack', q => strip(q, 2, 22, R.pinBack)); add('pinsFront', q => { strip(q, 2, 22, R.pinFront); strip(q, 6, 2, R.extra); });
  add('pinJoints', q => { for (let c = 2; c < 24; c++) for (const r of [R.pinBack, R.pinFront]) joint(q, c, r); joint(q, 6, R.extra); joint(q, 7, R.extra); });
  add('power', q => { for (const k in RAIL) strip(q, RAIL[k][0], RAIL[k][1] - RAIL[k][0] + 1, R.power); });
  add('powerJoints', q => { for (const k in RAIL) for (let c = RAIL[k][0]; c <= RAIL[k][1]; c++) joint(q, c, R.power); });
  const bridge = (q, c, r0, r1) => { const m = put(q, new T.CapsuleGeometry(.75, Math.abs(hz(r1) - hz(r0)), 6, 12), SOL, hx(c), -2.2, (hz(r0) + hz(r1)) / 2); m.rotation.x = PI / 2; return m; };
  P.links = {}; add('bridges', q => { for (const l of LINKS) { const b = new T.Group(); bridge(b, l.c, l.s, l.v == '21' || l.v == '47' ? R.extra : l.r); q.add(b); P.links[l.v] = b; } });
  add('rails', q => { for (const k in RAIL) { const [a, b] = RAIL[k], m = put(q, new T.CapsuleGeometry(.65, hx(b) - hx(a), 6, 12), SOL, (hx(a) + hx(b)) / 2, -2.4, hz(R.power)); m.rotation.z = PI / 2; } });
  P.feeds = {}; add('feedWires', q => { for (const [k, c, r, c2, col] of FEEDS) { const f = new T.Group(), a = new T.Vector3(hx(c), -2.4, hz(r)), b = new T.Vector3(hx(c2), -2.4, hz(R.power)), v = new T.CatmullRomCurve3([a, new T.Vector3(a.x + (c2 == c ? 1.27 : -2), -4.2, a.z + 3), new T.Vector3((a.x + b.x) / 2 + (c2 == c ? 1.27 : 0), -4.4, (a.z + b.z) / 2), new T.Vector3(b.x + (c2 == c ? 1.27 : 1.5), -4.2, b.z - 3), b], false, 'centripetal'); put(f, new T.TubeGeometry(v, 60, .85, 12), M(col, .45)); for (const p of [a, b]) put(f, new T.SphereGeometry(1.1, 14, 10), SOL, p.x, p.y, p.z); q.add(f); P.feeds[k] = f; } });
  add('esp', e => { e.position.set(0, 10.1, hz(8)); const px = i => hx(colOf(i)), nm = (x, L, y, s) => L.forEach((v, i) => { pad(x, 31.5 + px(i), y); say(x, v, 31.5 + px(i), y + s * 2.9, v.length > 2 ? 1.12 : 1.45, '#fff', 'center', -PI / 2); });
    pcb(e, 63, 28, 0x15151a, (x) => { nm(x, J1, 1.3, 1); nm(x, J3, 26.7, -1); say(x, 'USB', 4.6, 14, 1.2, '#fff', 'center', -PI / 2); }, 1.4);
    put(e, box(18, 3.1, 17.4, .5), TIN, 17.4, 1.55, 0); put(e, box(6.4, .8, 18), M(0x1d1d22, .6), 29.6, .4, 0);
    const lb = put(e, new T.PlaneGeometry(16, 15), M(0xffffff, .4, .5, { map: tex(16, 15, (x) => { x.fillStyle = '#c9ccd1'; x.fillRect(0, 0, 16, 15); say(x, 'ESP32-S3-WROOM-1', 8, 5, 1.35, '#333'); say(x, 'MCN16R8', 8, 8, 1.6, '#333'); say(x, 'FCC ID', 8, 11, 1, '#555'); }) }), 17.4, 3.13, 0); lb.rotation.x = -PI / 2;
    for (const z of [-6.2, 6.2]) { put(e, box(7.6, 3.2, 9, 1.3), TIN, -29.4, 1.7, z); put(e, box(.3, 1.7, 6.6, .1), CHIP, -33.25, 1.7, z); }
    for (const z of [-3.7, 3.7]) { put(e, box(3.6, 1.6, 3.6, .3), TIN, -13, .8, z); put(e, cyl(.95, .7), WHT, -13, 1.9, z); } put(e, box(5, 1.6, 5, .3), WHT, -4.5, .8, -5); put(e, box(5, 1, 5), CHIP, -20.5, .5, -1.5); put(e, box(4, .9, 4), CHIP, -4, .45, 3); for (const [a, b] of [[-22, 6], [-19, 6], [-9, 7], [-7, 1], [1, 6], [1, -6], [-22, -7], [2, 2]]) smd(e, a, b);
    for (const z of [-12.7, 12.7]) for (let i = 0; i < 22; i++) { put(e, cyl(.75, .9, 10), SOL, px(i), .4, z); put(e, box(.6, 6, .6), GLD, px(i), -3.6, z); } });
  return { g, P };
}
/* where a wire plugs in: [x, y, z] on top of the board */
export const pinAt = v => { const [a, k] = String(v).split('#'); if (RAIL[a]) return [hx(RAIL[a][0] + +k), 5.5, hz(R.power)]; if (/b$/.test(v)) { const w = where(v.slice(0, -1)); return [hx(w.c), 5.5, hz(R.extra)]; } const w = where(v); return [hx(w.c), 5.5, hz(w.r)]; };
