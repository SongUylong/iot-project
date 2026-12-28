/* Lumen Racer from zero, part 1: the solder board. Drawn like Eric's own green board from KHMERES: columns A to X, rows 18 (letter edge, at the back) to 1. In this file rows still count 1 to 18 from the back. */
import { T, PI, M, BLK, TIN, GLD, CHIP, SOL, WHT, box, cyl, put, tex, say, pcb, pad, smd } from './kit.js';
import { hx, hz, joint, strip } from './board.js';
import { makeGuide } from './guide.js';
/* ESP32 DevKit V1, 30 pins, names read from Eric's own board. USB to the left. */
export const TOP = 'VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN'.split(' '), BOT = '3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23'.split(' ');
export const C0 = 2, SB = 3, SF = 13, RAIL = { '5V': [1, 7, 15], BAT: [9, 17, 15], GND: [1, 17, 17] }, DRV = [[2, 8], [10, 16]], DC = 19, CAPS = [[2, '5V'], [15, 'BAT']];
const COL = { '5V': '#ff9f5a', BAT: '#ff5d73', GND: '#9a8fd0' };
const esp = () => { const e = new T.Group(), L = 50.4, x0 = -9.5 - 17.78, mid = x0 + L / 2, px = i => (i - 7) * 2.54;
  const q = new T.Group(); q.position.x = mid; e.add(q);
  pcb(q, L, 28, 0x15151a, (x) => { [[TOP, 1.3, 1], [BOT, 26.7, -1]].forEach(([N, y, s]) => N.forEach((v, i) => { const X = px(i) - x0; pad(x, X, y); say(x, v, X, y + s * 2.8, v.length > 2 ? 1.1 : 1.4, '#fff', 'center', -PI / 2); })); }, 1.4);
  put(e, box(18, 3, 16, .4), TIN, 10.4, 1.5, 0); const t = put(e, new T.PlaneGeometry(15, 14), M(0xffffff, .4, .5, { map: tex(15, 14, x => { x.fillStyle = '#c3bcb6'; x.fillRect(0, 0, 15, 14); say(x, 'ESP-32', 7.5, 4, 2.2, '#444'); say(x, 'WiFi  FCC  CE', 7.5, 8, 1.2, '#555'); say(x, 'ROHS', 7.5, 11, 1.6, '#555'); }) }), 10.4, 3.03, 0); t.rotation.x = -PI / 2;
  put(e, box(7.6, 3.2, 9, 1.3), TIN, x0 + 2.6, 1.7, 0); put(e, box(.3, 1.7, 6.6, .1), CHIP, x0 - 1.25, 1.7, 0);
  for (const z of [-9.5, 9.5]) { put(e, box(3, 1.6, 4, .3), TIN, x0 + 4.5, .8, z); put(e, cyl(.8, .6), BLK, x0 + 4.5, 1.8, z); } put(e, box(5, 1, 5), CHIP, -14, .5, 4); put(e, box(6, 1.6, 3.6), CHIP, -13.5, .8, -5); for (const [a, b] of [[-8, -7], [-8, 7], [-5, -4], [-5, 0], [-5, 4]]) smd(e, a, b);
  for (const z of [-12.7, 12.7]) for (let i = 0; i < 15; i++) { put(e, cyl(.75, .9, 10), SOL, px(i), .4, z); put(e, box(.6, 6, .6), GLD, px(i), -3.6, z); } return e; };
const drv = () => { const g = new T.Group(); pcb(g, 16.4, 18.6, 0x121216, (x) => { for (const y of [1.68, 16.92]) for (let i = 0; i < 6; i++) pad(x, 8.2 + (i - 2.5) * 2.54, y, .95); say(x, 'DRV8833', 8.2, 5, 1.3); }, 1.4); put(g, box(5, 1.1, 6.4), CHIP, 0, .6, 0); put(g, box(2, 1.8, 3.4), M(0xc98a3c, .5), 5.6, .9, 1); smd(g, -5.4, -2); smd(g, -5.4, 2); for (const z of [-7.62, 7.62]) for (let i = 0; i < 6; i++) { put(g, cyl(.7, .9, 10), SOL, (i - 2.5) * 2.54, .4, z); put(g, box(.6, 6, .6), GLD, (i - 2.5) * 2.54, -3.6, z); } return g; };
const cap = () => { const g = new T.Group(); put(g, cyl(4, 11.5), M(0xffffff, .45, 0, { map: tex(25, 11.5, x => { x.fillStyle = '#10131f'; x.fillRect(0, 0, 25, 11.5); for (const a of [3.2, 15.8]) { say(x, '330\u00b5F', a + 3, 4.4, 2.1); say(x, '25V', a + 3, 7.4, 2.1); } }) }), 0, 7, 0); put(g, cyl(3.7, .3), TIN, 0, 12.8, 0); const s = put(g, new T.CylinderGeometry(4.04, 4.04, 11.3, 16, 1, true, -.4, .8), M(0xe6e8ee, .5, 0, { side: T.DoubleSide }), 0, 7, 0); s.castShadow = false; for (const [z, l] of [[-1.8, 3.4], [1.8, 2.6]]) put(g, cyl(.35, l), TIN, 0, 1.3 - l / 2 + .6, z); return g; };
const G = new T.Group(), P = {}, LET = c => String.fromCharCode(64 + c);
const add = (k, f) => { const g = new T.Group(); f(g); G.add(g); P[k] = g; };
const face = (x, under) => { const Z = z => 25 + (under ? -z : z), ring = (px, py, a, b, c, d) => { x.fillStyle = c; x.beginPath(); x.arc(px, py, a, 0, 7); x.fill(); x.fillStyle = d; x.beginPath(); x.arc(px, py, b, 0, 7); x.fill(); };
  for (let c = 1; c <= 24; c++) { for (let r = 1; r <= 18; r++) ring(35 + hx(c), Z(hz(r)), .92, .5, '#e9ecea', '#0b2018'); say(x, LET(c), 35 + hx(c), Z(-23.6), 1.25, '#bfe6d2', 'center', under ? PI : 0); }
  x.fillStyle = '#e8d9a0'; for (const e of [2.7, 67.3]) for (let r = 2; r <= 17; r++) { x.beginPath(); x.roundRect(e - 1.5, Z(hz(r)) - .85, 3, 1.7, .85); x.fill(); } for (const a of [2.7, 67.3]) for (const b of [2.7, 47.3]) ring(a, b, 1.45, 1.1, '#cfe3d8', '#0b2018'); };
add('board', q => pcb(q, 70, 50, 0x0b6b47, x => face(x), 1.6, x => face(x, true)));
add('ruler', q => { for (const s of [1, -1]) { const t = put(q, new T.PlaneGeometry(84, 62), M(0xffffff, .6, 0, { transparent: true, map: tex(84, 62, x => { for (let c = 1; c <= 24; c++) for (const y of [2.6, 59.4]) say(x, LET(c), 42 + hx(c), y, 2.1, '#ffc857'); for (let r = 1; r <= 18; r++) for (const sx of [3.4, 80.6]) say(x, String(19 - r), sx, 31 + s * hz(r), 1.8, '#7cf29a'); }) }), 0, s > 0 ? -.2 : -1.4, 0); t.rotation.x = -s * PI / 2; t.castShadow = false; } });
add('marks', q => { const t = put(q, new T.PlaneGeometry(70, 50), M(0xffffff, .5, 0, { transparent: true, map: tex(70, 50, x => { for (const k in RAIL) { const [a, b, r] = RAIL[k], X = 35 + hx(a) - 1.2, w = hx(b) - hx(a) + 2.4; x.strokeStyle = COL[k]; x.lineWidth = .5; x.strokeRect(X, 25 + hz(r) - 1.2, w, 2.4); } }) }), 0, .06, 0); t.rotation.x = -PI / 2; t.castShadow = false; });
add('sockEsp', q => { strip(q, C0, 15, SB, 1); strip(q, C0, 15, SF, 1); }); add('sockDrv', q => { for (const d of DRV) for (const r of d) strip(q, DC, 6, r, 1); });
add('joints', q => { for (const r of [SB, SF]) for (let i = 0; i < 15; i++) joint(q, C0 + i, r); for (const d of DRV) for (const r of d) for (let i = 0; i < 6; i++) joint(q, DC + i, r); });
add('rails', q => { for (const k in RAIL) { const [a, b, r] = RAIL[k], m = put(q, new T.CapsuleGeometry(.7, hx(b) - hx(a), 6, 12), SOL, (hx(a) + hx(b)) / 2, -2.3, hz(r)); m.rotation.z = PI / 2; } });
add('caps', q => { for (const [c] of CAPS) { const k = cap(); k.position.set(hx(c), 0, hz(16)); q.add(k); } });
add('links', q => { const w = (c, r, c2, r2, m) => { const a = new T.Vector3(hx(c), -2.4, hz(r)), b = new T.Vector3(hx(c2), -2.4, hz(r2)), v = new T.CatmullRomCurve3([a, new T.Vector3(a.x + .6, -4.2, a.z + 2.2), new T.Vector3(b.x + .6, -4.2, b.z - 2.2), b], false, 'centripetal'); put(q, new T.TubeGeometry(v, 50, .85, 12), m); for (const p of [a, b]) put(q, new T.SphereGeometry(1.1, 14, 10), SOL, p.x, p.y, p.z); }; w(C0, SB, C0, 15, M(0xe23b4e, .45)); w(C0 + 1, SF, C0 + 1, 17, M(0x2c2a36, .45)); });
add('esp', q => { const e = esp(); e.position.set(hx(C0 + 7), 10.1, hz(8)); q.add(e); }); add('drv', q => { for (const [a, b] of DRV) { const d = drv(); d.position.set(hx(DC + 2.5), 10.1, (hz(a) + hz(b)) / 2); q.add(d); } });
/* loose pieces on the table */
const loose = {}, tags = [], HOLE = M(0x050506, .9), lay = (k, f) => { const g = new T.Group(); f(g, (t, q, x, y, z) => tags.push([t, q, new T.Vector3(x, y, z), k])); loose[k] = g; };
const sock = (g, n, x, z) => { const q = new T.Group(); q.position.set(x, 0, z); for (let i = 0; i < n; i++) { const a = (i + .5) * 2.54; put(q, box(2.44, 2.5, 8.5), BLK, a, 1.25, 0); put(q, box(1.1, 1.1, .2), HOLE, a, 1.25, 4.2); put(q, box(.5, .3, 3.2), GLD, a, 1.25, -5.8); } g.add(q); return q; };
lay('whole', (g, tag) => { const e = esp(); e.position.set(74, 9, -22); g.add(e); tag('ESP32, 30 pins', e, 0, 6, -18); for (const s of [0, 1]) { const d = drv(); d.position.set(-86 + s * 26, 9, -22); g.add(d); if (s) tag('2 motor drivers', d, -13, 6, -15); const c = cap(); c.rotation.x = -PI / 2; c.position.set(30 + s * 16, 5, 74); g.add(c); if (s) tag('2 capacitors, 330uF', c, -6, 0, 18); } const q = sock(g, 40, -104, 56); sock(g, 40, -104, 74); tag('2 socket strips, 40 holes', q, 50, 4, -12); });
lay('cut', (g, tag) => { [[15, -62, 52], [15, -18, 52], [6, 26, 52], [6, -62, 78], [6, -40, 78], [6, -18, 78], [18, 4, 78]].forEach(([n, x, z], i) => tag(i == 6 ? 'left over' : n + ' holes', sock(g, n, x, z), n * 1.27, 4, 9)); });
const b0 = ['board', 'ruler'], b1 = [...b0, 'sockEsp'], b2 = [...b1, 'sockDrv'], b3 = [...b2, 'joints', 'marks'], b4 = [...b3, 'rails'], b5 = [...b4, 'caps'], b6 = [...b5, 'links'], rl = y => [['5V', hx(4), y, hz(15)], ['BAT', hx(13), y, hz(15)], ['GND', hx(9), y, hz(17)]];
const STEPS = [
  { on: ['board'], loose: 'whole', z: -22, view: [230, 150, 18], lab: [['Solder board, letters at the back', 0, 4, -31]] },
  { on: b0, loose: 'cut', z: -22, view: [150, 156, 28] },
  { on: [...b1, 'esp'], lab: [['USB to the left', hx(2), 17, hz(8)], ['Row 16', hx(20), 6, hz(3)], ['Row 6', hx(20), 6, hz(13)]] },
  { on: [...b2, 'esp', 'drv'], lab: [['Front driver', hx(21.5), 15, hz(5)], ['Rear driver', hx(21.5), 15, hz(13)]] },
  { on: b3, flip: 1, hot: ['joints'], lab: [['ESP32 legs', hx(9), -5, hz(8)], ['Driver legs', hx(21.5), -5, hz(5)]] },
  { on: b4, flip: 1, hot: ['rails'], lab: rl(-6) },
  { on: b5, hot: [], lab: [['Stripe side to GND', hx(8.5), 8, hz(18) + 3], ['5V', hx(5.5), 4, hz(15) - 3], ['BAT', hx(11), 4, hz(15) - 3]] },
  { on: b6, flip: 1, hot: [], lab: [['Red: VIN to 5V', hx(6), -7, hz(8)], ['Black: GND to GND', hx(8), -7, hz(14)]] },
  { on: b6, lab: rl(4).map(([t, x, y, z]) => [t, t == 'BAT' ? hx(11) : t == '5V' ? hx(6) : x, y, t == 'GND' ? z + 5 : z - 3]) },
  { on: [...b6, 'esp'], lab: [['USB cable here', hx(-2), 17, hz(8)], ['5V', hx(6), 4, hz(15)], ['GND', hx(9), 4, hz(17) + 4]] }];
window.B1 = Object.assign(makeGuide({ G, P, loose, tags, STEPS }), { TOP, BOT, RAIL, DRV });
