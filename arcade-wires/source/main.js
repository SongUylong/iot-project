import { T, PI, M, BLK, SOL, WHT, box, cyl, put, redraw, makeMat, makeStage } from './kit.js';
import { makeBoard, pinAt, J1, J3, USED, R, AT, hx, hz } from './board.js';
import { DEV, IMG } from './devices.js';
import { WIRES, C, isHole, railOf } from './wiring.js';
/* Real sizes in mm. x = right, y = up, z = towards you. */
const stage = document.getElementById('stage'), { ren, sc, cam, ctl } = makeStage(stage, 230);

export const parts = [], P = {};
const part = (k, n, img, x, z, y, build, rot = [0, 0, 0]) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.set(...rot); g.updateMatrix(); const pins = {}; build(g, pins); sc.add(g); const w = {}; for (const p in pins) { const [a, b, c, dir] = pins[p]; w[p] = { p: new T.Vector3(a, b, c).applyMatrix4(g.matrix), d: new T.Vector3(...dir).transformDirection(g.matrix) }; } const o = { k, n, img, g, pins: w }; g.userData.k = k; parts.push(o); P[k] = o; return o; };
const UP = [0, 1, 0];

const mat = makeMat(); sc.add(mat);

/* ESP32-S3 on the solder board, exactly as made in "Build from zero, part 1" */
part('esp', 'ESP32-S3 on the solder board', 98, 0, 0, 9, (g, pins) => {
  const b = makeBoard(); g.add(b.g);
  for (const sx of [-32, 32]) for (const sz of [-22, 22]) put(g, cyl(2, 7.4), WHT, sx, -5.3, sz);
  for (const v of [...USED, '21b', '47b']) pins[v] = [...pinAt(v), UP];
  for (const w of WIRES) if (isHole(w[3])) { const [c, r] = AT(w[3]); pins[w[3]] = [hx(c), r == R.power ? 5.5 : .6, hz(r), UP]; }
});

/* devices: place on the table, height, turned */
IMG.ready = () => draw();
for (const [k, x, z, y, rot] of [['mic', -92, -58, 14, [1.05, 0, 0]], ['amp', -92, -14, 15, [1.05, PI / 2, 0]], ['speaker', -152, -14, 0], ['knob', -92, 34, 6], ['screen', 122, -26, 9], ['red', 62, 70, 24], ['blue', 96, 70, 24], ['led', -6, -88, 3], ['usb', -120, 92, 0], ['sw', -52, 84, 5.3, [PI / 2, 0, 0]], ['caps', 24, 84, 0]]) part(k, DEV[k][0], DEV[k][1], x, z, y, DEV[k][2], rot);

/* wires: [device, pin, to, colour]; to = ESP pin or shared row */
const NET = WIRES.map(([, d, p, to, c, how]) => [d, p, to, c, how]), need = {}, place = {}; NET.forEach((n, i) => { if (isHole(n[2])) { place[i] = n[2]; const r = railOf(n[2]); need[r] = (need[r] || 0) + 1; } });
export const wires = [];
NET.forEach(([dk, dp, to, c, how], i) => {
  const soldered = () => !!how, thick = how == 'thick' || how == 'own';
  const g = new T.Group(), a = P[dk].pins[dp], far = to.includes(':'), bk = far ? to.split(':')[0] : 'esp', bn = far ? to.split(':')[1] : place[i] || to, b0 = P[bk].pins[bn]; if (!a || !b0) throw Error(dk + ' ' + dp + ' ' + to);
  const b = { p: b0.p.clone(), d: b0.d };
  const m = M(C[c], .45), plug = (e, solder) => { if (solder) { put(g, new T.SphereGeometry(.95, 12, 10), SOL, 0, 0, 0).position.copy(e.p); return e.p.clone().addScaledVector(e.d, 1); } const s = put(g, box(2.45, 14, 2.45, .15), BLK); s.position.copy(e.p).addScaledVector(e.d, 5.5); s.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), e.d); return e.p.clone().addScaledVector(e.d, 12.5); };
  const A = plug(a, soldered(dk)), B = plug(b, far || how == 'thick'), D = A.distanceTo(B), run = Math.min(26, 6 + D * .14), top = Math.max(A.y, B.y) + Math.min(34, 5 + D * .13) + (i % 6) * 1.7;
  const p1 = A.clone().addScaledVector(a.d, run), p2 = B.clone().addScaledVector(b.d, run * .8), mid = p1.clone().lerp(p2, .5); mid.y = Math.max(top, 9); mid.z += ((i % 5) - 2) * 1.6; if (p1.y < 5) p1.y = 5;
  if (dk == 'usb' || dk == 'sw' || dk == 'speaker') { mid.y = Math.max(5, Math.min(mid.y, 16 + (i % 3) * 3)); }
  const cv = new T.CatmullRomCurve3([A, A.clone().addScaledVector(a.d, 3), p1, mid, p2, B.clone().addScaledVector(b.d, 3), B], false, 'centripetal'); put(g, new T.TubeGeometry(cv, 90, thick ? .9 : .72, 10), m);
  if (dk == 'led' && dp == 'DIN') { const u = .22, q = cv.getPointAt(u), t = cv.getTangentAt(u), r = new T.Group(); r.position.copy(q); r.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), t); put(r, cyl(1.25, 6.4, 24), M(0x7fc4e6, .45)); for (const [y, col] of [[-2, 0xe07b28], [-1, 0xe07b28], [0, 0x1a1a1a], [1, 0x1a1a1a], [2.2, 0x7a4a24]]) put(r, cyl(1.3, .5, 24), M(col, .5), 0, y, 0); g.add(r); }
  g.userData.w = i; sc.add(g); const row = isHole(to) ? railOf(to) : '', share = false; wires.push({ i, g, dk, dp, to, place: place[i], row, far, c: '#' + C[c].toString(16).padStart(6, '0'), a: a.p, b: B, share, cv });
});
/* selection */
export const st = { part: '', wire: -1 };
const orig = new Map(), ghosts = new Map(); sc.traverse(o => { if (o.isMesh && o !== mat) orig.set(o, o.material); });
const ghost = m => { if (Array.isArray(m)) return m.map(ghost); if (!ghosts.has(m)) { const c = m.clone(); c.transparent = true; c.opacity = .1 * (m.opacity ?? 1); c.depthWrite = false; ghosts.set(m, c); } return ghosts.get(m); };
const dim = (g, d) => g.traverse(o => { if (!o.isMesh) return; o.material = d ? ghost(orig.get(o)) : orig.get(o); o.castShadow = !d; });
const touches = w => st.wire >= 0 ? w.i == st.wire : !st.part || w.dk == st.part || w.far && w.to.startsWith(st.part + ':');
function paint() { for (const w of wires) dim(w.g, !touches(w)); const on = new Set(); if (st.wire >= 0) { const w = wires[st.wire]; on.add(w.dk); on.add(w.far ? w.to.split(':')[0] : 'esp'); } for (const p of parts) dim(p.g, st.wire >= 0 ? !on.has(p.k) : !!st.part && p.k != st.part && p.k != 'esp' && !wires.some(w => w.far && (w.dk == st.part && w.to.startsWith(p.k + ':') || w.to.startsWith(st.part + ':') && w.dk == p.k))); }
let raf = 0, anim = 0; const draw = () => { raf ||= requestAnimationFrame(() => { raf = 0; ren.render(sc, cam); label(); }); }; ctl.addEventListener('change', draw); window.addEventListener('redraw', draw);
const lay = document.getElementById('lay'), V = new T.Vector3();
const at = p => { V.copy(p).project(cam); return [(V.x + 1) / 2 * stage.clientWidth, (1 - V.y) / 2 * stage.clientHeight]; };
function label() { const L = []; if (st.wire >= 0) { const w = wires[st.wire]; L.push([w.dp.replace(/^([+-])\d$/, '$1 leg').replace(/^A$/, 'one leg').replace(/^B$/, 'other leg'), w.a, 'a'], [w.far ? P[w.to.split(':')[0]].n : (w.row ? w.row + ' row' : 'pin ' + w.to.replace('b', ', second')), w.b, 'b']); } else for (const p of parts) if (!st.part || p.k == st.part || p.k == 'esp') { const b = new T.Box3().setFromObject(p.g), c = b.getCenter(new T.Vector3()); c.y = b.max.y + 4; c.z = b.min.z; L.push([p.n.replace(', back side up', '').replace(' on the solder board', ''), c, 'p', p.k]); }
  const seen = [], cw = stage.clientWidth < 620 ? 6.8 : 8; lay.innerHTML = L.map(([t, p, c, k]) => { const [x, y] = at(p), hw = t.length * cw / 2 + 7; if (c == 'p') { if (x - hw < 0 || x + hw > stage.clientWidth || seen.some(q => Math.abs(q[0] - x) < q[2] + hw && Math.abs(q[1] - y) < 24)) return ''; seen.push([x, y, hw]); } return `<button class="${c}" ${k ? `data-part="${k}"` : 'tabindex="-1"'} style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px">${t}</button>`; }).join(''); }
function fly(p, t, ms = 700) { cancelAnimationFrame(anim); const p0 = cam.position.clone(), t0 = ctl.target.clone(), s = performance.now(); if (matchMedia('(prefers-reduced-motion:reduce)').matches) ms = 1; if (ms <= 1) { cam.position.copy(p); ctl.target.copy(t); ctl.update(); return draw(); } const f = n => { const u = Math.max(0, Math.min(1, (n - s) / ms)), q = u < .5 ? 4 * u ** 3 : 1 - (2 - 2 * u) ** 3 / 2; cam.position.lerpVectors(p0, p, q); ctl.target.lerpVectors(t0, t, q); ctl.update(); draw(); if (u < 1) anim = requestAnimationFrame(f); }; anim = requestAnimationFrame(f); }
const frame = (b, dir, pad = 1.12) => { const c = b.getCenter(new T.Vector3()), s = b.getSize(new T.Vector3()), a = stage.clientWidth / stage.clientHeight, h = Math.max(s.z * Math.abs(dir.y) + s.y, s.x / a, 26) / 2 * pad, d = h / Math.tan(cam.fov * PI / 360) + s.y * .4; return [c.clone().addScaledVector(dir.clone().normalize(), d), c]; };
export function home(ms) { const b = new T.Box3(new T.Vector3(-172, 0, -104), new T.Vector3(170, 14, 108)); fly(...frame(b, new T.Vector3(0, 1, .62), 1.02), ms); }
export function pick(k) { st.wire = -1; st.part = st.part == k ? '' : k; paint(); if (!st.part) return home(); const b = new T.Box3().setFromObject(P[k].g); if (k != 'esp') for (const w of wires) if (touches(w)) b.expandByPoint(w.b); fly(...frame(b, new T.Vector3(0, 1, .55), 1.25)); }
export function wire(i) { st.part = ''; st.wire = i; paint(); if (i < 0) return home(); const w = wires[i], b = new T.Box3().setFromPoints([w.a, w.b]); b.expandByScalar(9); fly(...frame(b, new T.Vector3(0, 1, .6), 1.3)); }
let dn; const el = ren.domElement; el.addEventListener('pointerdown', e => dn = [e.clientX, e.clientY]); el.addEventListener('pointerup', e => { if (!dn || Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) > 6) return; const r = el.getBoundingClientRect(), c = new T.Raycaster(); c.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam); for (const h of c.intersectObjects([...parts.map(p => p.g), ...wires.map(w => w.g)], true)) { if ([].concat(h.object.material)[0].opacity < .5) continue; let o = h.object; while (o && o.userData.k == null && o.userData.w == null) o = o.parent; if (o) return dispatchEvent(new CustomEvent('picked', { detail: o.userData })); } dispatchEvent(new CustomEvent('picked', { detail: {} })); });
let own = false; ctl.addEventListener('start', () => own = true); new ResizeObserver(() => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (!own && !st.part && st.wire < 0) home(1); draw(); }).observe(stage);
/* the names are drawn with the page font, so draw them again when it is ready */
document.fonts.load('700 20px Cove').then(() => { redraw(sc); draw(); });
window.W = { parts, wires, st, pick, wire, home, need, place, J1, J3, draw };
