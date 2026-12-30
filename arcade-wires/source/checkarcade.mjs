/* Checks the Arcade board plan against the ESP32-S3 pins, the parts and the other pages. Run: bun checkarcade.mjs */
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
const read = f => Bun.file(new URL(f, import.meta.url)).text(), main = await read('main.js'), ui = await read('../../arcade/source/ui.js'), shop = await read('../../arcade-board/source/board.js');
const DEV = { touch: 'screen', turn: 'knob', bus: 'screen' }; for (const g of GROUPS) for (const n in g.p) { const v = g.p[n], d = DEV[g.k] || g.k; if (!main.includes(`['${d}', '${n}', '${v}',`)) no('WIRING PAGE', d, n, v); const w = v.replace('b', ''), nm = d == 'red' || d == 'blue' ? null : n; if (nm) for (const [t, s] of [['CASE PAGE', ui], ['SHOP PAGE', shop]]) if (!s.includes(`['${nm}','${w}'`)) no(t, d, n, w); }
if (!ui.includes("['Pink','38'") || !ui.includes("['Blue','17'")) no('CASE PAGE buttons'); if (!shop.includes("['Leg 1','38'") || !shop.includes("['Leg 1','17'")) no('SHOP PAGE buttons');
const need = {}; for (const m of main.matchAll(/\['(?:\w+)', '[^']+', '(5V|3V3|GND)', '\w'\]/g)) need[m[1]] = (need[m[1]] || 0) + 1; for (const k in RAIL) { const n = RAIL[k][1] - RAIL[k][0] + 1; if (need[k] > n) no('NOT ENOUGH PINS', k, need[k], n); }
console.log(`legs to solder ${LEGS.length + pins} (${LEGS.length} socket, ${pins} pins), ${LINKS.length} short wires, ${FEEDS.length} power wires, ${nc} tests, power pins used ${JSON.stringify(need)}`);
if (bad) process.exitCode = 1; console.log(bad ? bad + ' problems' : 'Arcade board: all good');
