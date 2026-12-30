/* The one-by-one checks of all parts: scenes for the solder board, and the answers with their fixes. The page side is checker.js. */
import { T, PI, M, put } from './kit.js';
import { hx, hz } from './plan.js';
import { P, add } from './greenboard.js';
import { U as back, WIRES } from './carwires.js';
import { check, LEAD, DM, isBad, Q } from './meter.js';
const topAt = h => [hx(h.charCodeAt(0) - 64), -2.9, hz(19 - +h.slice(1))];
/* answers: [text, colour, 'ok' or 'bad', what to fix, "find the fault" path of part 2] */
export const CON = (bad, path, weak) => [['A number, 00.0 to 03.0', 'g', 'ok'], ['Only a 1', 'r', 'bad', bad, path], ['It jumps, or it is above 03.0', '', 'bad', weak || 'The contact is weak. Press harder on bare metal and test again. The same? Heat both ends of this wire again, until the solder flows onto both parts.', path]];
export const NOT = bad => [['Only a 1, or above 50', 'g', 'ok'], ['A number below 50', 'r', 'bad', bad]];
export const OUT = 'Batteries, ESP32 and drivers <b>out</b>, no USB cable. Dial on <b>200 \u03a9</b>.';
export const T1 = 'Must be connected', T2 = 'Must not touch', T3 = 'Measure volts', T4 = 'Measure parts';
add('blob', q => { const b = put(q, new T.SphereGeometry(1, 18, 12), M(0xff3df0, .35, .2, { emissive: 0xe010d0, emissiveIntensity: .7 })); b.scale.set(.9, .7, 1.7); });
const rowOf = n => / row/.test(n);
const APART = [Q(.95, 1, .12), Q(-.95, 1, .12)], near = ([a, b]) => Math.hypot(a[0] - b[0], a[2] - b[2]) < 4;
/* c = { ok, p: [[red hole, name, black hole, name, glowing wires]] } with letters from the top. Gives a hidden scene under the board. opt.read: the reading of a good check, opt.at and opt.name: another way to find and name a hole */
export function under(c, on, opt = {}) {
  const ug = opt.at || topAt, U = opt.name || back;
  const pts = c.p.map(([a, , b]) => [ug(a), ug(b)]), K = t => Math.max(0, Math.min(c.p.length - 1, Math.floor((t - LEAD) / DM)));
  const list = c.p.map(([a, , b, , g], i) => [...pts[i], opt.read || (c.ok ? '00.4' : '1'), !!c.ok, g, c.ok ? `${U(a)} to ${U(b)}` : `${U(a)} and ${U(b)}, not connected`, opt.good]);
  return { hide: 1, h: '', t: '', on: [...on, 'dmm', 'blob'], flip: 1, far: 1, view: opt.view || [134, 92, 5, -20], lab: [],
    zoom: t => { const i = K(t), [a, b] = pts[i], ha = U(c.p[i][0]), hb = U(c.p[i][2]); return near(pts[i]) ? [{ p: a.map((v, j) => (v + b[j]) / 2), w: 24, q: `Red ${ha}, black ${hb}`, marks: [[ha, -1, ...a], [hb, 1, ...b]] }] : [{ p: a, w: 15, q: `Red tip: ${ha}`, c: 'rd' }, { p: b, w: 15, q: `Black tip: ${hb}` }]; },
    ...check(list, { plain: 1, sg: -1, spot: [-64, 22, -12], scale: .54, size: .9, halo: near(pts[0]) ? .5 : .75, lean: APART, cap: [14, -4, -37], good: [14, -4, -45], rest: [[-42, 19, -10], [-42, 19, -18]], before: t => { const [a, b] = pts[K(t)], o = P.blob.children[0]; P.blob.visible = isBad() && !c.ok && near([a, b]); o.position.set((a[0] + b[0]) / 2, -2.9, (a[2] + b[2]) / 2); o.rotation.y = Math.abs(a[0] - b[0]) > 1 ? PI / 2 : 0; } }) };
}
const short = n => n.split(',')[0];
/* the soldered wires at one hole: part 1 has only the 3 links, part 3 also has the 20 driver wires */
const LINK = [['A16', 'A4'], ['B6', 'B2'], ['A6', 'B10']], ALLW = [...LINK, ...['drvPower', 'drv3v3', 'standby', 'front', 'rear'].flatMap(k => WIRES[k].map(q => [q.a, q.b]))];
const wiresAt = (h, n, L) => { if (rowOf(n)) return ''; const e = L.flatMap(([a, b]) => a == h ? [back(b)] : b == h ? [back(a)] : []); return e.length ? `${e.length} wire${e.length > 1 ? 's' : ''} here: to ${e.join(' and ')}` : L == ALLW ? 'No wire here' : ''; };
export const boardItems = (c, L) => c.p.map(([a, an, b, bn], i) => { const x = back(a), y = back(b); return { a: [x, an, L && wiresAt(a, an, L)], b: [y, bn, L && wiresAt(b, bn, L)], q: c.ok
  ? CON(c.wire === 0 ? `The bare wire is not joined at <b>${x}</b> or <b>${y}</b>. Heat both places again and add solder.` : `First press the tips harder on bare solder. Still a 1? One end must be at <b>${x}</b>, the other at <b>${y}</b>. Count the holes again.${rowOf(an) || rowOf(bn) ? ' On the row side, any hole of that row is fine.' : ''} Then solder the loose end again.`)
  : NOT(near([topAt(a), topAt(b)]) ? `<b>${x}</b> and <b>${y}</b> are joined, but they must be apart. Look for solder or a thin loose strand between them. Clean the iron, then pull its tip through the gap. Do not put in the batteries, the ESP32 or the drivers before this is fixed.` : `The ${short(an)} and the ${short(bn)} are joined. Do <b>not</b> put in the batteries. Wait 5 seconds and read again, because the number can jump first. Still below 50? Send me a photo of this side of the board.`) }; });
/* one list for the page. s = scene number, step = step number (from 0) that shows its button */
export const board = (c, step, s, part, set = OUT + ' Turn the board over, X at the USB end.') => ({ k: c.k, n: c.n, g: c.ok ? T1 : T2, step, s, set: c.k == 'apart' ? set + ' Wait until the number stops.' : set, items: boardItems(c, part == 1 ? LINK : part == 3 ? ALLW : 0) });
