/* Checks the Arcade board plan against the ESP32-S3 pins, the parts and the other pages. Run: bun checkarcade.mjs */
import { WIRES, C, CN, TEST, holeOf, isHole, railOf, far } from './wiring.js';
import { J1, J3, R, RAIL, GROUPS, USED, LINKS, PIECES, LEGS, FEEDS, CHECKS, H, AT, colOf, where } from './plan.js';
let bad = 0; const no = (...a) => { bad++; console.log(...a); }, at = {}, net = {}, find = x => net[x] === undefined || net[x] === x ? x : (net[x] = find(net[x])), join = (a, b) => { net[find(a)] = find(b); };
const RISK = ['0', '3', '45', '46', '19', '20', '35', '36', '37', 'TX', 'RX', '48', 'RST'];
for (const v of USED) if (RISK.includes(v)) no('PIN NOT SAFE', v);
const all = GROUPS.flatMap(g => Object.values(g.p)); if (new Set(all).size != all.length) no('PIN USED TWICE');
/* what is in each hole */
const put = (h, n) => { if (at[h]) no('HOLE USED TWICE', h, at[h], n); at[h] = n; }; J1.forEach((v, i) => put(H(colOf(i), R.sockBack), 'S:' + v + ':b' + i)); J3.forEach((v, i) => put(H(colOf(i), R.sockFront), 'S:' + v + ':f' + i));
for (const [n, c, r] of PIECES) for (let i = 0; i < n; i++) { if (c + i < 1 || c + i > 24 || r < 1 || r > 18) no('OFF THE BOARD', n, c, r); put(H(c + i, r), 'P:' + H(c + i, r)); }
/* the wires as they are soldered */
for (const l of LINKS) { const s = at[H(l.c, l.s)]; if (s.split(':')[1] != l.v) no('WRONG LEG', l.v, s); for (const r of new Set([l.r, l.e])) join(s, at[H(l.c, r)] || no('NO PIN', l.v)); }
for (const k in RAIL) for (let c = RAIL[k][0]; c < RAIL[k][1]; c++) join(at[H(c, R.power)], at[H(c + 1, R.power)]);
for (const [, k, a, b] of FEEDS) { const s = at[H(...a)], [c0, c1] = RAIL[k]; if (s.split(':')[1] != k) no('POWER FROM THE WRONG LEG', k, s); if (b[0] < c0 || b[0] > c1 || b[1] != R.power) no('POWER TO THE WRONG ROW', k); join(s, at[H(...b)]); }
/* all wire pins of a line are joined, and two lines never are */
const lines = [...USED.map(v => [v, H(where(v).c, where(v).r)]), ...Object.entries(RAIL).map(([k, [a]]) => [k, H(a, R.power)])]; if (new Set(lines.map(l => find(at[l[1]]))).size != lines.length) no('TWO LINES ARE JOINED');
const pins = PIECES.reduce((a, p) => a + p[0], 0); for (const [n, c, r] of PIECES) for (let i = 0; i < n; i++) if (!lines.some(l => find(at[l[1]]) == find(at[H(c + i, r)]))) no('PIN WITHOUT A LINE', H(c + i, r));
for (const l of LINKS) if (!LEGS.some(([c, r]) => c == l.c && r == l.s)) no('LEG NOT SOLDERED', l.v); for (const [, , a] of FEEDS) if (!LEGS.some(([c, r]) => c == a[0] && r == a[1])) no('POWER LEG NOT SOLDERED', a);
/* the tests: names, joined or apart, every wire and every neighbour is tested */
let nc = 0; const seen = new Set(), glow = new Set(); for (const c of CHECKS) for (const [a, an, b, bn, g] of c.p) { nc++; if (!at[a] || !at[b]) { no('NOTHING IN THIS HOLE', a, b); continue; } if ((find(at[a]) == find(at[b])) != !!c.ok) no(c.ok ? 'NOT JOINED' : 'JOINED', c.k, a, b); for (const [h, n] of [[a, an], [b, bn]]) if (at[h][0] == 'S' && !(' ' + n).endsWith(' ' + at[h].split(':')[1])) no('NAME', h, n, at[h]); seen.add([a, b].sort().join()); g.forEach(x => glow.add(x)); }
for (const [c, r] of LEGS) for (const d of [c - 1, c + 1]) { const a = at[H(c, r)], b = at[H(d, r)]; if (b && a.split(':')[1] != b.split(':')[1] && !seen.has([H(c, r), H(d, r)].sort().join())) no('NEIGHBOUR NOT TESTED', H(c, r), H(d, r)); }
LINKS.forEach((l, i) => glow.has('links:' + i) || no('WIRE NOT TESTED', l.v)); FEEDS.forEach(f => glow.has(f[0]) || no('POWER WIRE NOT TESTED', f[0]));
/* names read from the photo of the real board: 1 to 24 from the left, A (front) to R (back) */
for (const [n, c, r] of [['A1', 1, 18], ['R1', 1, 1], ['A24', 24, 18], ['P23', 23, R.sockBack], ['F2', 2, R.sockFront], ['D20', 20, R.pinFront]]) if (H(c, r) != n || AT(n).join() != [c, r].join()) no('HOLE NAME', n, H(c, r), AT(n));
/* the same pins on the wiring page, the case page and the shopping page */
const read = f => Bun.file(new URL(f, import.meta.url)).text(), ui = await read('../../arcade/source/ui.js'), shop = await read('../../arcade-board/source/board.js');
const DEV = { touch: 'screen', turn: 'knob', bus: 'screen' }; for (const g of GROUPS) for (const n in g.p) { const v = g.p[n], d = DEV[g.k] || g.k; if (!WIRES.some(x => x[1] == d && x[2] == n && x[3] == v)) no('WIRE LIST', d, n, v); const w = v.replace('b', ''), nm = d == 'red' || d == 'blue' ? null : n; if (nm) for (const [t, s] of [['CASE PAGE', ui], ['SHOP PAGE', shop]]) if (!s.includes(`['${nm}','${w}'`)) no(t, d, n, w); }
if (!ui.includes("['Pink','38'") || !ui.includes("['Blue','17'")) no('CASE PAGE buttons'); if (!shop.includes("['Leg 1','38'") || !shop.includes("['Leg 1','17'")) no('SHOP PAGE buttons');
/* the wires to the parts: every hole is used once, exists, and has the right power; colours fit in one pack of 40 */
const busy = {}, need = {}, col = {}, POWER = { 'screen VCC': '3V3', 'mic VDD': '3V3', 'knob +': '3V3', 'amp VIN': '5V', 'led 4-7VDC': '5V', 'sw out': '5V', 'caps +': '5V', 'caps -': 'GND', 'usb black': 'GND', 'mic L/R': 'GND' };
for (const [, d, p, to, k, how] of WIRES) { const n = d + ' ' + p; if (!CN[k]) no('COLOUR', n, k); if (!how) col[k] = (col[k] || 0) + 1; if (how == 'half') col[k] = (col[k] || 0) + .5; if (far(to)) continue; const h = holeOf(to), inA = h[0] == 'A', rail = railOf(h), w = POWER[n] || (p == 'GND' || p == 'B' ? 'GND' : '');
  if (busy[h]) no('HOLE USED TWICE', h, busy[h], n); busy[h] = n; if (how == 'thick' ? at[h] || h[0] != 'B' : !at[h]?.startsWith('P:')) no('NO WIRE PIN HERE', n, h); if ((isHole(to) ? rail : '') != w) no('WRONG POWER', n, h, rail, w); if (rail == '3V3' && k != 'o' || rail == '5V' && k != 'r' || rail == 'GND' && !'kn'.includes(k) || !rail && 'rokn'.includes(k)) no('COLOUR DOES NOT FIT', n, k); if (inA || how == 'thick') need[rail] = (need[rail] || 0) + 1; }
for (const v of all) if (!busy[holeOf(v)]) no('PIN WITHOUT A WIRE', v); for (const k in TEST) if (busy[TEST[k]] || railOf(TEST[k]) != k) no('TEST PIN IS NOT FREE', k); for (const k in col) if (Math.ceil(col[k]) > 4) no('TOO MANY WIRES OF ONE COLOUR', CN[k], col[k]);
/* the thick wires stand in row B: the pin in front of them in row A must stay without a plug */
for (const h in busy) if (h[0] == 'B') { if (busy['A' + h.slice(1)]) no('PLUG IN FRONT OF A THICK WIRE', h); if (at['C' + h.slice(1)] || at['B' + h.slice(1)]) no('SOMETHING BEHIND A THICK WIRE', h); }
const jumpers = WIRES.filter(w => w[0] != 2 && !w[5]).length, halves = WIRES.filter(w => w[5] == 'half').length;
/* every hole that the guides of parts 2 to 5 name in their own text fits the wire list */
const guide = await read('arcade2.js'), scene = await read('scene.js'), says = (t, ...x) => x.forEach(q => guide.includes(q) || no('GUIDE TEXT', t, q)), hole = (d, p) => holeOf(WIRES.find(w => w[1] == d && w[2] == p)[3]);
for (const [d, p, n] of [['sw', 'out', 'red, from the switch'], ['caps', '+', 'red, from the capacitors'], ['caps', '-', 'black, from the capacitors'], ['usb', 'black', 'black, from the USB-C socket']]) says(n, `'${hole(d, p)}', '${n}'`, `['${n[0].toUpperCase() + n.slice(1)}', '${hole(d, p)}']`);
says('knob', `CLK on ${hole('knob', 'CLK')}, DT on ${hole('knob', 'DT')}, + on ${hole('knob', '+')} and GND on ${hole('knob', 'GND')}`, `SW on <b>${hole('knob', 'SW')}</b>`); says('light', `purple on ${hole('led', 'DIN')} and red on ${hole('led', '4-7VDC')}`); for (const k of ['red', 'blue']) says(k, `white wire of the ${k} button goes to <b>${hole(k, 'A')}</b>, the brown one to <b>${hole(k, 'B')}</b>`);
{ const b = scene.match(/BENDS = \[([\d, ]+)\]/)[1].split(', '), t = WIRES.filter(w => w[3][0] == 'B').map(w => w[3].slice(1)); if (b.join() != t.join() && [...b].sort().join() != [...t].sort().join()) no('BENDS', b, t); }
console.log(`legs to solder ${LEGS.length + pins} (${LEGS.length} socket, ${pins} pins), ${LINKS.length} short wires, ${FEEDS.length} power wires, ${nc} tests, power ${JSON.stringify(need)}, ${jumpers} jumper wires and ${halves} halves`);
if (bad) process.exitCode = 1; console.log(bad ? bad + ' problems' : 'Arcade board: all good');
