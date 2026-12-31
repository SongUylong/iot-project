/* The DT-830B multimeter from the shopping list, with a dial that turns, a screen that shows the reading and two leads that follow the tips. It has no beep mode, so wires are tested on 200 ohm. */
import { T, PI, M, BLK, TIN, box, cyl, put, tex, say } from './kit.js';
import { P, add, probe, DOWN } from './greenboard.js';
import { seg } from './guide.js';
/* 20 dial positions, clockwise from OFF */
const DIAL = ['OFF', '750', '200', '200u', '2000u', '20m', '200m', '10A', 'hFE', '', '200', '2000', '20k', '200k', '2000k', '200m', '2000m', '20', '200', '1000'], SECT = [[1, 2, '#e9e9ee'], [3, 6, '#4fc06a'], [7, 8, '#ff6b6b'], [10, 14, '#4fc06a'], [15, 19, '#e9e9ee']];
export const OHM = 10, VOLT = 17, OFF = 0;
const DZ = 2, ang = i => i * PI / 10, at = (i, r) => [Math.sin(ang(i)) * r, DZ - Math.cos(ang(i)) * r], V = a => new T.Vector3(...a), JACK = { red: [23, 38], black: [23, 52] };
let shown = '', body, dial, lcd, ring, ringOk;
add('dmm', q => {
  body = new T.Group(); q.add(body); put(body, box(70, 24, 126, 5), M(0x1a1a1f, .6), 0, 12, 0);
  const f = put(body, new T.PlaneGeometry(66, 122), M(0xffffff, .6, 0, { map: tex(66, 122, x => {
    x.fillStyle = '#16161a'; x.fillRect(0, 0, 66, 122); x.translate(33, 61);
    for (const [a, b, c] of SECT) { x.strokeStyle = c; x.lineWidth = .6; x.beginPath(); x.arc(0, DZ, 30, ang(a) - PI / 2 - .11, ang(b) - PI / 2 + .11); x.stroke(); }
    DIAL.forEach((n, i) => { const [a, b] = at(i, 24.6); say(x, n, a, b, i == OHM || i == VOLT ? 4.2 : n.length > 3 ? 2.3 : 2.9, i ? '#fff' : '#ff6b6b'); x.fillStyle = '#fff'; const [c, d] = at(i, 20); x.beginPath(); x.arc(c, d, .5, 0, 7); x.fill(); });
    { const [a, b] = at(9, 24.6); x.fillStyle = '#ff6b6b'; x.beginPath(); x.moveTo(a - 1.6, b - 1.6); x.lineTo(a + 1.2, b); x.lineTo(a - 1.6, b + 1.6); x.fill(); x.fillRect(a + 1.2, b - 1.6, .5, 3.2); }
    say(x, 'DCV', -27, -25, 3.4, '#fff'); say(x, 'ACV', 27, -25, 3.4, '#fff'); say(x, '\u03a9', -14, 32, 4.4, '#4fc06a'); say(x, 'DT-830B', -18, 42, 4, '#fff'); say(x, 'DIGITAL', -18, 47, 2.6, '#cfcfd6'); say(x, 'MULTIMETER', -18, 50.4, 2.6, '#cfcfd6');
    say(x, 'V\u03a9mA', 12.5, 38, 3.4, '#ff8b8b'); say(x, 'COM', 12.5, 52, 3.4, '#fff'); say(x, '10A', 26, 27.5, 2.6, '#ff6b6b');
  }, 14) }), 0, 24.06, 0); f.rotation.x = -PI / 2; f.castShadow = false;
  for (const [x, z] of [[29, 32], ...Object.values(JACK)]) { put(body, cyl(3.4, .8), BLK, x == 29 ? 29 : x, 24.3, z); }
  const glass = put(body, new T.PlaneGeometry(50, 21), M(0xffffff, .35, 0, { map: tex(50, 21, x => { x.fillStyle = '#a9bb9f'; x.fillRect(0, 0, 50, 21); if (!shown) return; x.fillStyle = '#141a14'; x.font = '700 17px Cove,Menlo,monospace'; x.textBaseline = 'middle'; const l = /^-?1$/.test(shown); x.textAlign = l ? 'left' : 'right'; x.fillText(shown, l ? 5 : 47, 11.6); }, 10) }), 0, 24.2, -46); glass.rotation.x = -PI / 2; glass.castShadow = false; lcd = glass.material.map;
  dial = new T.Group(); dial.position.set(0, 24, DZ); body.add(dial); put(dial, cyl(17, 4, 48), M(0x0f0f13, .5), 0, 2, 0); put(dial, box(8, 5, 32, 1.5), M(0x202026, .5), 0, 5.5, 0); put(dial, box(1.6, .5, 9), M(0xffc857, .4, 0, { emissive: 0xffa21f, emissiveIntensity: .7 }), 0, 8.1, -10.5);
  ring = put(body, new T.TorusGeometry(4.3, .55, 10, 32), M(0xffc857, .4, 0, { emissive: 0xffa21f, emissiveIntensity: .9 }), 0, 24.6, 0); ring.rotation.x = PI / 2;
  for (const [k, c] of [['red', 0xd8232f], ['black', 0x25252c]]) { const [x, z] = JACK[k]; put(body, cyl(3, 9), M(c, .5), x, 28, z); }
  for (const c of [0xe23b4e, 0x25252c]) { const k = probe(q, c); k.name = 'tip'; }
  for (const c of [0xd8232f, 0x25252c]) put(q, new T.BufferGeometry(), M(c, .5)).name = 'lead';
  for (const c of [0, 1]) { const h = put(q, new T.TorusGeometry(2.6, .45, 8, 32), new T.MeshBasicMaterial({ color: 0xffc857, depthTest: false })); h.name = 'halo'; h.renderOrder = 9; h.castShadow = false; h.rotation.x = PI / 2; }
});
const kids = n => P.dmm.children.filter(o => o.name == n), tips = kids('tip'), leads = kids('lead'), halos = kids('halo');
const lcdSet = s => { if (s != shown) { shown = s; lcd.userData.go(); } }, near = i => { const d = Math.floor(i); return ang(d) + (i - d) * PI / 10; };
const dialSet = i => { dial.rotation.y = -near(i); const [x, z] = at(Math.round(i), 24.6); ring.position.set(x, 24.6, z); ring.visible = Math.round(i) != 0; };
/* sets the dial and the screen by hand, after a check has drawn its own */
export const byHand = (i, s) => { dialSet(i); lcdSet(s); };
export const Q = (x, y, z) => new T.Quaternion().setFromUnitVectors(DOWN, V([x, y, z]).normalize()), LEAN = { 1: [Q(.4, -1, -.75), Q(-.4, -1, -.75)], '-1': [Q(.4, 1, .75), Q(-.4, 1, .75)] };
/* a check: list = [red tip, black tip, reading (a text, or a function of the seconds for a number that moves), good?, wires it proves, caption, good range, tips stay away, dial position for this place, how far the red tip slides along a row]; from and to = dial positions */
export const DM = 2.8, LEAD = 1.5;
export function check(list, { to = OHM, from = to, spot = [-166, -9, 50], scale = .62, size = 1.5, sg = 1, cap = [-60, 24, -76], rest, before, plain, lean, halo = 1, lead = LEAD, good = [spot[0], spot[1] + sg * 16, spot[2] - sg * (63 * scale + 7)] } = {}) {
  const d = lead + list.length * DM + .2, idle = to == VOLT ? '0.00' : '1', home = rest || [[spot[0] + 34, spot[1] + sg * 3, spot[2] + sg * 6], [spot[0] + 40, spot[1] + sg * 3, spot[2] + sg * 16]];
  const now = t => { const k = Math.floor((t - lead) / DM); return t < lead ? [-1, 0] : [Math.min(k, list.length - 1), t - lead - Math.min(k, list.length - 1) * DM]; };
  const f = t => {
    before?.(t); body.position.set(...spot); body.scale.setScalar(scale); body.rotation.x = sg > 0 ? 0 : PI; const o = seg(t, .2, 1.1); const [k, u] = now(t), dp = i => list[i]?.[8] ?? to, dn = dp(Math.max(k, 0)), idl = dn == VOLT + 1 ? '00.0' : dn >= OHM && dn <= OHM + 4 ? '1' : '0.00'; dialSet(k < 1 ? from + (dn - from) * o : dp(k - 1) + (dn - dp(k - 1)) * seg(u, .1, .75));
    const  a = k < 1 ? home : list[k - 1], b = k < 0 ? home : list[k], m = seg(u, 0, .85), touch = k >= 0 && u > .85 && !list[k][7], vv = k < 0 ? '' : list[k][2], val = typeof vv == 'function' ? vv(u) : vv;
    lcdSet(broken && touch ? val == '1' ? '00.3' : idl : from == OFF && t < .5 ? '' : !touch ? idl : u < 1.05 && val != '1' && dn == VOLT ? (+val * .93).toFixed(2) : val);
    tips.forEach((p, n) => { p.scale.setScalar(size * .75); p.quaternion.copy((lean || LEAN[sg])[n]); p.position.set(...[0, 1, 2].map(i => a[n][i] + (b[n][i] - a[n][i]) * m)); if (a[n].some((v, i) => Math.abs(v - b[n][i]) > .1)) p.position.y += sg * Math.sin(m * PI) * 14; if (touch && !n && list[k][9]) p.position.x += list[k][9] * seg(u, 1.1, 2.6); p.updateMatrix(); });
    halos.forEach((h, n) => { h.visible = touch; if (touch) { h.position.set(...b[n]); h.position.y += sg * .3; if (!n && list[k][9]) h.position.x += list[k][9] * seg(u, 1.1, 2.6); h.scale.setScalar(halo * size * (.75 + .3 * Math.abs(Math.sin((u - .85) * 4)))); h.material.color.set(broken ? 0xff3df0 : b[3] === false ? 0xffc857 : 0x7cf29a); } });
    body.updateMatrix(); leads.forEach((l, n) => { const [jx, jz] = JACK[n ? 'black' : 'red'], s = V([jx, 32, jz]).applyMatrix4(body.matrix), e = V([0, 36, 0]).applyMatrix4(tips[n].matrix), dir = V([0, 1, 0]).applyQuaternion(tips[n].quaternion), low = spot[1] + sg * 3, c = new T.CatmullRomCurve3([s, s.clone().add(V([5, sg * 5, 0])), V([s.x + (e.x - s.x) * .5, low + sg * (10 + n * 3), Math[sg > 0 ? 'max' : 'min'](s.z, e.z) + sg * (4 + n * 5)]), e.clone().addScaledVector(dir, 11), e], false, 'centripetal'); l.geometry.dispose(); l.geometry = new T.TubeGeometry(c, 48, .95 * size / 1.5, 8); });
    const on = new Set(k >= 0 && (touch || list[k][7] && u > 1.3) ? list[k][4] || [] : []); for (const id of glow) if (!on.has(id)) { tube(id).material = old[id]; glow.delete(id); } for (const id of on) { const w = tube(id); if (w.material != LIT) { old[id] = w.material; w.material = LIT; glow.add(id); } }
  };
  const caption = t => { const [k, u] = now(t); if (k < 0) return []; if (list[k][7]) return [[list[k][5], ...cap]]; if (list[k][6] === '') return [[list[k][5], ...cap]]; const r = list[k][6] || (list[k][2] == '1' ? 'only a 1, or above 50' : '00.0 to 03.0'); return [[(plain ? '' : `${k + 1} of ${list.length}: `) + list[k][5], ...cap], [`Good: ${r}`, ...good, 'good']]; };
  return { play: { d, f, lead, list }, say: caption };
}
/* 'links:1' is one wire inside a group of wires */
const tube = id => { const [k, n] = id.split(':'), g = P[k]; return n ? g.children[n].children[0] : g.children[0]; };
const LIT = M(0x7cf29a, .4, 0, { emissive: 0x3fe06a, emissiveIntensity: .8 }), glow = new Set(), old = {};
export const calm = () => { for (const id of glow) tube(id).material = old[id]; glow.clear(); };
/* the tested wires glow green, or pink when the helper found the fault there */
let broken = false;
export const isBad = () => broken;
export const fault = bad => { broken = !!bad; LIT.color.set(bad ? 0xff3df0 : 0x7cf29a); LIT.emissive.set(bad ? 0xe010d0 : 0x3fe06a); };
