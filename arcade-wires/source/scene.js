/* The table for the Arcade guides of parts 2 to 5: the finished solder board, the parts around it, every wire, the switch, the cables and the multimeter. The steps themselves are in arcade2.js. Sizes in mm, y = 0 is the top of the board, the table is at FL. */
import { T, PI, M, BLK, TIN, GLD, SOL, CHIP, WHT, box, cyl, put, tex, say } from './kit.js';
import { hx, hz, R, AT, arcade, s3 } from './board.js';
import { ARCADE } from './face.js';
import { seg } from './guide.js';
import { P, add, GOLD, aim, drawBoard } from './greenboard.js';
import { check, OHM, VOLT, LEAD, DM } from './meter.js';
import { DEV, IMG } from './devices.js';
import { WIRES, C, CN, holeOf, isHole, what, idOf } from './wiring.js';
export const FL = -9, V3 = a => new T.Vector3(...a), PART = +document.body.dataset.part.slice(1);
IMG.base = '../../arcade-3d/'; IMG.ready = () => dispatchEvent(new Event('resize'));
drawBoard(ARCADE); arcade(add);
/* ---------- parts on the table ---------- */
export const PINS = {};
export const place = (name, k, x, y, z, rot = [0, 0, 0]) => add(name, q => { const i = new T.Group(), pins = {}; DEV[k][2](i, pins); i.position.set(x, FL + y, z); i.rotation.set(...rot); i.updateMatrix(); for (const p in pins) { const [a, b, c, d] = pins[p]; PINS[name + ':' + p] = { p: V3([a, b, c]).applyMatrix4(i.matrix), d: V3(d).transformDirection(i.matrix) }; } i.traverse(o => { if (o.name == 'stand') o.visible = false; }); q.add(i); });
export const at = (k, x, z, f) => add(k, q => { const i = new T.Group(); i.position.set(x, FL, z); f(i); q.add(i); });
export const print = (g, w, d, y, f, s) => { const t = put(g, new T.PlaneGeometry(w, d), M(0xffffff, .6, 0, { transparent: true, map: tex(w, d, f, s) }), 0, y, 0); t.rotation.x = -PI / 2; t.castShadow = false; return t; };
const tubeOf = (g, c, r, m, n = 90) => put(g, new T.TubeGeometry(c, n, r, 10), m), curve = pts => new T.CatmullRomCurve3(pts.map(p => Array.isArray(p) ? V3(p) : p), false, 'centripetal');
place('usb', 'usb', -88, 0, 66); place('sw', 'sw', -40, 5.3, 46, [PI / 2, 0, 0]); place('caps', 'caps', 40, 0, 74);
if (PART == 3) place('screen', 'screen', 104, 9, -4);
if (PART == 4) { place('mic', 'mic', -66, 15, -44, [1.05, 0, 0]); place('amp', 'amp', -72, 20, 8, [1.05, PI / 2, 0]); place('speaker', 'speaker', -136, 0, 12); }
if (PART == 5) { place('red', 'red', 76, 5, 56, [PI, 0, 0]); place('blue', 'blue', 106, 5, 56, [PI, 0, 0]); place('knob', 'knob', 100, 6, -2, [0, PI, 0]); place('led', 'ledb', -104, 3.6, -8); }
if (PART == 7) { place('screen', 'screen', 104, 9, -4); place('mic', 'mic', -66, 15, -44, [1.05, 0, 0]); place('amp', 'amp', -72, 20, 8, [1.05, PI / 2, 0]); place('speaker', 'speaker', -136, 0, 12); place('red', 'red', 76, 5, 56, [PI, 0, 0]); place('blue', 'blue', 106, 5, 56, [PI, 0, 0]); place('knob', 'knob', -12, 6, -84, [0, -PI / 2, 0]); place('led', 'ledb', 62, 3.6, -84); }
/* the ESP32-S3 with its small red power light */
add('esp', q => { const e = s3(), l = put(e, new T.SphereGeometry(.9, 14, 10), new T.MeshBasicMaterial({ color: 0xff4040 }), -24.5, 1.2, 9.2), h = put(e, new T.SphereGeometry(2.6, 16, 12), new T.MeshBasicMaterial({ color: 0xff3030, transparent: true, opacity: .35, depthWrite: false }), -24.5, 1.2, 9.2); l.name = h.name = 'pled'; q.add(e); });
export const SEAT = [0, 12.6, hz(8)];
/* ---------- cables, switch, tools ---------- */
const plugC = (g, x) => { put(g, box(8.4, 2.6, 8.6, 1.2), TIN, x - .6, 0, 0); put(g, box(20, 6.6, 11.4, 2.6), M(0x2a2a31, .5), x - 14.6, 0, 0); };
export const CAB = M(0x35353d, .55);
/* the charger cable in the USB-C socket of the Arcade */
at('chg', 0, 0, g => { const i = new T.Group(); plugC(i, 0); tubeOf(i, curve([[-24, 0, 0], [-33, -1, -1], [-40, -2.6, -10], [-42, -2.8, -30], [-42, -2.8, -46]]), 1.7, CAB); i.position.set(-95.5, 5.4, 66); const c = new T.Group(); put(c, box(34, 24, 30, 4), M(0xf1f1f4, .4), 0, 12, 0); print(c, 30, 12, 24.1, x => { say(x, '5V 2A', 15, 6, 6, '#50505a'); }); c.position.set(-42, -5.4, -60); i.add(c); g.add(i); });
/* the cable from the Mac in the ESP32-S3's own USB port */
add('mac', q => { const i = new T.Group(); plugC(i, 0); tubeOf(i, curve([[-24, 0, 0], [-34, -1, 0], [-52, -10, 6], [-74, -22, 10], [-120, -22, 6]]), 1.7, M(0xe9e9ee, .5)); q.add(i); });
/* an arrow that presses the switch */
add('press', q => { const m = M(0xffc857, .35, 0, { emissive: 0xffa21f, emissiveIntensity: .5 }), a = new T.Group(); put(a, cyl(2.6, 7, 24, .1), m, 0, 3.5, 0); put(a, cyl(1.1, 11), m, 0, 12, 0); a.rotation.x = PI / 2; q.add(a); });
export const PORT = [-95.5, FL + 5.4, 66], SWP = [-40, FL + 5.3, 60];
const rocker = () => { let r; P.sw.traverse(o => { if (o.name == 'rock') r = o; }); return r; }, ROCK = rocker();
export const st = { sw: null, cable: null, mac: null };
export const rock = on => { st.sw = !!on; ROCK.rotation.z = on ? .2 : -.2; };
export const cable = u => { st.cable = u > .98; P.chg.children[0].children[0].position.x = PORT[0] - 34 * (1 - u); };
export const mac = (u, p = [-33.3, SEAT[1] + 1.7, SEAT[2] + 6.2]) => { st.mac = u > .98; P.mac.children[0].position.set(p[0] - 34 * (1 - u), p[1], p[2]); };
/* the arrow comes, presses I or O at time a, and goes away */
export const push = (t, a, on) => { const v = t > a - .9 && t < a + .5, x = SWP[0] + (on ? -3 : 3); P.press.visible = v; P.press.position.set(x, SWP[1], SWP[2] + 1.5 + 13 * (1 - seg(t, a - .7, a)) + 16 * seg(t, a + .1, a + .5)); };
export const power = (t, a) => { P.press.visible = false; cable(seg(t, a, a + 1)); push(t, a + 2, 1); rock(t > a + 2); glow(t > a + 2.1); };
export const glow = on => P.esp.traverse(o => { if (o.name == 'pled') o.visible = !!on; });
/* soldering iron and solder that work from above, tips at 0,0,0 */
add('ironT', q => { const k = new T.Group(); put(k, cyl(1.3, 7, 20, .25), M(0xc98f5a, .35, .8), 0, 3.5, 0); put(k, cyl(2, 16), TIN, 0, 15, 0); put(k, cyl(3.4, 3), M(0x2a2a30, .6), 0, 24, 0); put(k, cyl(3, 34), M(0x3f6bff, .5), 0, 42, 0); aim(k, .5, -1, -.45); k.scale.setScalar(.7); q.add(k); const w = new T.Group(); put(w, cyl(.4, 40, 10), M(0xdfe3ea, .3, .9), 0, 20, 0); aim(w, -.85, -1, -.3); w.scale.setScalar(.7); q.add(w); });
/* joints from above, one after the other: [start time, place]. Gives the number of joints that are done */
export const weld = (t, L, len = 1.3) => { let n = 0, on = null; for (const [a, p] of L) { if (t > a + len * .55) n++; if (t > a - .35 && t < a + len + .3) on = [a, p]; } P.ironT.visible = !!on; if (on) { const [a, p] = on, h = 26 * (1 - seg(t, a - .35, a)) + 26 * seg(t, a + len - .1, a + len + .3); const v = Array.isArray(p) ? p : p.toArray(); P.ironT.children[0].position.set(v[0], v[1] + .5 + h, v[2]); P.ironT.children[1].position.set(v[0] + .4, v[1] + .5 + h * 1.5 + (t > a + len * .7 ? 5 : 0), v[2]); } return n; };
add('cutter', q => { for (const s of [-1, 1]) { const a = new T.Group(); put(a, box(1.6, 1.8, 13, .5), TIN, 0, 0, 6); put(a, box(4.4, 4, 40, 1.8), M(0xe23b4e, .5), s * 1.6, 0, 32); a.rotation.y = s * .22; q.add(a); } });
export const cut = (t, a, x, y, z) => { P.cutter.visible = t > a - .7 && t < a + .7; P.cutter.position.set(x, y, z + 34 * (1 - seg(t, a - .7, a - .1)) + 34 * seg(t, a + .25, a + .7)); const o = .22 * (1 - seg(t, a - .08, a + .1)); P.cutter.children.forEach((k, i) => k.rotation.y = (i ? 1 : -1) * o); };
/* a finger for touch and heat */
add('finger', q => { const k = new T.Group(), m = M(0xd9a07c, .6); put(k, new T.CapsuleGeometry(5, 30, 10, 24), m, 0, 20, 0); const n = put(k, new T.SphereGeometry(3.4, 20, 14), M(0xf0c9b0, .35), 0, 6.5, -3.6); n.scale.set(1, 1.25, .5); aim(k, -.25, -1, -.55); q.add(k); });
/* two rings that mark the ends of one wire */
add('eyes', q => { for (let i = 0; i < 2; i++) { const h = put(q, new T.TorusGeometry(2.9, .5, 8, 32), new T.MeshBasicMaterial({ color: 0xffc857, depthTest: false })); h.renderOrder = 9; h.castShadow = false; h.rotation.x = PI / 2; } });
/* ---------- wires ---------- */
export const CUR = {}, JW = {}, LINKS_ = {};
const housing = (g, d) => { const s = put(g, box(2.45, 14, 2.45, .15), BLK); s.position.copy(d).multiplyScalar(5.5); s.quaternion.setFromUnitVectors(V3([0, 1, 0]), d); };
const ball = (g, r = 1.05) => put(g, new T.SphereGeometry(r, 14, 10), SOL);
const addWire = (id, c, r, col, A, B, da, db, ea, eb) => { CUR[id] = c; JW[id] = { A, B, da, db }; add(id, q => { tubeOf(q, c, r, M(col, .45)); for (const [p, d, e] of [[A, da, ea], [B, db, eb]]) { const g = new T.Group(); g.position.copy(p); if (e == 'plug') housing(g, d); else if (e == 'ball') ball(g, r > .8 ? 1.25 : 1); q.add(g); } }); };
const UPV = V3([0, 1, 0]), rowB = hz(17), GAPR = hx(7), GAPB = hx(12);
/* the 5 power wires. They lie flat, go through the gaps A7 and A12, and stand in row B */
const pin = n => PINS[n].p.toArray(), THICK = {
  w_usb_red: ['r', [pin('usb:red'), [-76, -5, 62], [-60, -7, 46], [-48, -6, 40], [-43.2, -4, 42.5], pin('sw:in')]],
  w_sw_out: ['r', [pin('sw:out'), [-36.6, -4, 42], [-30, -3, 36], [-20, 1, 31], [GAPR - .3, 2.6, 28], [GAPR, 1.2, 24], [GAPR, 1.1, 21.6], [GAPR - .8, 1.1, 19.4], [hx(5.6), 1.1, rowB], [hx(4) + 1.1, 1.3, rowB], [hx(4), .5, rowB]]],
  'w_caps_+': ['r', [pin('caps:+'), [35, 1, 45], [28, 3.5, 41], [8, 6.5, 34], [-8, 6.3, 30.5], [GAPR + .3, 4.4, 27.6], [GAPR, 2.9, 24], [GAPR, 2.8, 21.6], [GAPR - .8, 2.8, 19.4], [hx(4.6), 2.8, rowB], [hx(3) + 1.1, 2.3, rowB], [hx(3), .5, rowB]]],
  'w_caps_-': ['k', [pin('caps:-'), [44, -1, 44], [42, -5, 36], [26, -5.5, 31.5], [8, -1, 31], [1.5, 2.4, 29], [GAPB, 1.4, 25.4], [GAPB, 1.1, 21.6], [GAPB + .5, 1.1, 19.5], [hx(13), .5, rowB]]],
  w_usb_black: ['k', [pin('usb:black'), [-72, -7.8, 75], [-42, -7.8, 71], [-12, -7.6, 58], [-2, -3, 40], [GAPB - .2, 4, 29], [GAPB, 2.9, 24], [GAPB, 2.8, 21.6], [GAPB + .8, 2.8, 19.5], [hx(13), 2.8, rowB], [hx(14) - .5, 2, rowB], [hx(14), .5, rowB]]] };
for (const id in THICK) { const [c, p] = THICK[id]; addWire(id, curve(p), .82, C[c], V3(p[0]), V3(p.at(-1)), UPV, UPV, id.startsWith('w_usb') ? '' : 'ball', id == 'w_usb_red' ? 'ball' : ''); }
export const POWER = Object.keys(THICK), INB = POWER.slice(1);
/* under the board: the bare ends are bent onto the row wire in row A */
const BENDS = [4, 3, 13, 14]; add('bends', q => BENDS.forEach(c => { const g = new T.Group(); tubeOf(g, curve([[hx(c), .4, rowB], [hx(c), -2.2, rowB], [hx(c), -3, rowB + .7], [hx(c), -3.3, hz(18) - .4], [hx(c), -3.4, hz(18) + 1]]), .42, M(0xd08a4e, .35, .85), 24); const b = put(g, new T.SphereGeometry(1.25, 16, 12), SOL, hx(c), -3, hz(18)); b.scale.y = .8; q.add(g); }));
/* 470 ohm: yellow, violet, brown, gold */
export const RINGS = [0xf5cc1d, 0x7b3fc4, 0x6b3a16, 0xc9a23a];
/* the resistor stands between the DIN pad and its wire */
const RL = 13.5; if (PART == 5 || PART == 7) add('res', q => { const p = PINS['led:DIN'].p, g = new T.Group(); g.position.copy(p); const c = M(0xd8c294, .55), r = (rad, h, m, x) => { put(g, cyl(rad, h, 20), m, x, .5, 0).rotation.z = PI / 2; }; r(.32, RL + .6, TIN, RL / 2); r(1.05, 4.4, c, RL / 2); for (const s of [-1, 1]) r(1.3, 1.5, c, RL / 2 + s * 2.4); [1.9, .8, -.4, -2.4].map((x, i) => [RINGS[i], x]).forEach(([k, x]) => r(1.33, .55, M(k, .5), RL / 2 - x)); ball(g, .9); q.add(g); });
/* where a wire ends on the board */
export const onBoard = to => { const [c, r] = AT(holeOf(to)); return V3([hx(c), r == R.power - 1 ? .5 : 5.5, hz(r)]); };
const here = w => (PART == 7 ? w[0] > 2 : w[0] == PART) && w[5] != 'thick', mine = WIRES.filter(here);
mine.forEach(([, d, p, to, c, how], i) => { const id = idOf(d, p), a = PINS[d + ':' + p], rs = d == 'led' && p == 'DIN', A = a.p.clone(), own = how == 'own'; if (rs) A.x += RL;
  const B = own ? PINS[to].p : onBoard(to), db = own ? PINS[to].d : UPV, s = how ? 1 : 12.5, a1 = A.clone().addScaledVector(a.d, s), b1 = B.clone().addScaledVector(db, own ? .6 : 12.5), D = a1.distanceTo(b1), run = Math.min(26, 6 + D * .14), top = Math.max(a1.y, b1.y) + Math.min(30, 5 + D * .12) + (i % 6) * 1.7;
  const p1 = a1.clone().addScaledVector(a.d, run * (how == 'half' ? .5 : 1)), p2 = b1.clone().addScaledVector(db, own ? 9 : run * .8), mid = p1.clone().lerp(p2, .5); mid.y = own ? FL + 2 + i % 2 : Math.max(top, 9); mid.z += own ? 12 : ((i % 5) - 2) * 1.6; p1.y = Math.max(p1.y, FL + 2); p2.y = Math.max(p2.y, FL + 2);
  addWire(id, curve([a1, a1.clone().addScaledVector(a.d, 2.5), p1, mid, p2, b1.clone().addScaledVector(db, 2.5), b1]), own ? .8 : .72, C[c], A, B, a.d, db, own ? '' : how ? 'ball' : 'plug', own ? '' : 'plug'); });
/* wires from the parts before this one: only their plugs, so you see which pins are taken */
const stub = (name, ok) => add(name, q => { for (const [n, d, , to, c, how] of WIRES) if (n > 2 && how != 'own' && ok(n, d)) { const g = new T.Group(), p = onBoard(to), back = p.z < 0 ? -1 : 1; g.position.copy(p); housing(g, UPV); tubeOf(g, curve([[0, 12.4, 0], [0, 16, 0], [0, 19, back * 3], [0, 20, back * 8]]), .72, M(C[c], .45), 16); q.add(g); } });
stub('stubs', n => n < PART && PART < 7); if (PART == 7) for (const k of ['screen', 'mic', 'amp', 'red', 'blue', 'knob', 'led']) stub('stub_' + k, (n, d) => d == k);
/* how much of a wire is drawn, 0 to 1 */
export const grow = (id, u) => { const g = P[id].children[0].geometry, n = g.index.count; g.setDrawRange(0, Math.floor(n / 60 * u) * 60); };
const DEFV = id => { const [w, a, b] = P[id].children, j = JW[id]; w.visible = a.visible = b.visible = true; a.position.copy(j.A); b.position.copy(j.B); grow(id, 1); };
/* one jumper wire goes on: first the plug on the part, then the plug on the board. u in seconds */
export const JT = 2.5;
export const plugIn = (id, u) => { const [w, a, b] = P[id].children, { A, B, da, db } = JW[id]; P[id].visible = u > 0; a.position.copy(A).addScaledVector(da, 22 * (1 - seg(u, 0, .7))); w.visible = u > .6; grow(id, .02 + .98 * seg(u, .6, 1.4)); b.visible = u > 1.3; b.position.copy(B).addScaledVector(db, 22 * (1 - seg(u, 1.35, 2))); };
/* turns the 2 capacitors over, around their long middle line: 0 = stripe on the right, PI = stripe on the left */
export const capTurn = a => { const i = P.caps.children[0]; i.rotation.z = a; i.position.set(40 + 10.3 * Math.sin(a), FL + 10.3 - 10.3 * Math.cos(a), 74); };
/* the start of a wire is pulled off its joint, u = 0 to 1 */
export const loose1 = (id, u) => { const [w, a] = P[id].children, n = w.geometry.index.count, s = Math.floor(n / 60 * .07 * u) * 60; w.geometry.setDrawRange(s, n - s); a.visible = u < .02; };
/* everything back to its normal place; every scene starts from here */
export const calm = () => { for (const id in JW) DEFV(id); capTurn(0); P.esp.children[0].position.set(...SEAT); P.esp.children[0].rotation.set(0, 0, 0); glow(false); rock(false); st.sw = st.cable = st.mac = null; P.bends.children.forEach(o => { o.visible = true; o.children[1].visible = true; }); for (const k of ['red', 'blue', 'knob']) if (P[k]) P[k].position.y = 0; };
/* ---------- the multimeter ---------- */
export const SPOT = {}; /* named places that are not a hole */
export const spot = n => { if (SPOT[n]) return SPOT[n]; const [c, r] = AT(n); return [hx(c), 8.7, hz(r)]; };
/* q = { a, b: places, r: reading, good: range, n: caption, g: glowing wires, d: dial } */
const tipName = (c, n) => n.length > 7 || n.startsWith('ESP ') ? n : `${c} tip: ${n}`;
export const tips = (L, o = {}) => { const c = check(L.map(q => [spot(q.a), spot(q.b), q.r, true, q.w || [], q.n || `${q.a} and ${q.b}`, q.good, !!q.free, q.d]), { plain: 1, spot: [92, FL, -14], scale: .62, size: 1, halo: .6, cap: [2, 20, -46], good: [2, 20, -34], rest: [[60, FL + 3, 34], [60, FL + 3, 44]], ...o }), lead = o.lead ?? LEAD;
  return { ...c, zoom: t => { const k = Math.max(0, Math.min(L.length - 1, Math.floor((t - lead) / DM))), q = L[k]; return q.free ? [] : [{ p: spot(q.a), w: o.zw || 17, q: tipName('Red', q.a), c: 'rd' }, { p: spot(q.b), w: o.zw || 17, q: tipName('Black', q.b) }]; } }; };
export { OHM, VOLT, LEAD, DM };
/* the name of a pin as Eric reads it, and where the wire goes */
export const pinName = (d, p) => ({ 'usb:red': 'Red wire', 'usb:black': 'Black wire', 'sw:in': 'Tab 1', 'sw:out': 'Tab 2', 'red:A': 'Leg 1', 'red:B': 'Leg 2', 'blue:A': 'Leg 1', 'blue:B': 'Leg 2', 'caps:+': 'Long legs', 'caps:-': 'Stripe legs' })[d + ':' + p] || p;
const DN = { screen: 'screen', mic: 'microphone', amp: 'amplifier', speaker: 'speaker', knob: 'knob', red: 'red button', blue: 'blue button', led: 'light bar' };
/* scenes with several jumper wires, one after the other */
export const wiresOf = (...k) => WIRES.filter(w => here(w) && k.some(x => x == w[1] || x == w[1] + ':' + w[2]));
const closeup = w => { const id = idOf(w[1], w[2]), j = JW[id], own = w[5] == 'own'; return [{ p: j.A.toArray(), w: 24, q: `${pinName(w[1], w[2])}, ${DN[w[1]]}` }, { p: j.B.toArray(), w: 24, q: own ? w[3].slice(-1) + ' screw' : `${holeOf(w[3])}, board` }]; };
export const plugging = (W, on, o = {}) => { const ids = W.map(w => idOf(w[1], w[2])), cap = o.cap || [2, 26, -46], k = t => Math.min(W.length - 1, Math.floor(t / JT)); return { on: [...on, ...ids], far: 1, lab: [], view: o.view, zoom: t => t > W.length * JT ? [] : closeup(W[k(t)]), say: t => { const w = W[k(t)]; return [[t > W.length * JT ? `${W.length} wires done` : `${k(t) + 1} of ${W.length}: ${CN[w[4]]} wire, ${pinName(w[1], w[2])} to ${holeOf(w[3])}`, ...cap]]; }, play: { d: W.length * JT + .7, f: t => ids.forEach((id, i) => plugIn(id, t - i * JT)) } }; };
/* look at every wire: only this wire, with a ring at both ends */
export const looking = (W, on, o = {}) => { const ids = W.map(w => idOf(w[1], w[2])), c = check(W.map((w, i) => [JW[ids[i]].A.toArray(), JW[ids[i]].B.toArray(), '', true, [ids[i]], `${CN[w[4]]} wire: ${pinName(w[1], w[2])} to ${w[5] == 'own' ? w[3].slice(-1) + ' screw' : holeOf(w[3])}`, '']), { plain: 1, cap: o.cap || [2, 26, -46], before: t => { const k = Math.max(0, Math.min(W.length - 1, Math.floor((t - LEAD) / DM))), j = JW[ids[k]]; P.eyes.children.forEach((h, n) => { h.position.copy(n ? j.B : j.A); h.scale.setScalar(1 + .18 * Math.sin(t * 5)); }); } });
  return { on: [...on, ...ids, 'eyes'], far: 1, lab: [], view: o.view, ...c, zoom: t => closeup(W[Math.max(0, Math.min(W.length - 1, Math.floor((t - LEAD) / DM)))]), wires: W }; };
