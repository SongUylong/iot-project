/* Checks every wire against the pins of the real parts, the pin plan and the rows. Run: bun checkwires.mjs */
import { WIRES, U, CHECKS, BARE, MOTOR, MGAP, LGAP, YGAP } from './carwires.js';
const TOP = 'VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN'.split(' '), BOT = '3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23'.split(' ');
const DL = 'GND PWMB BIN2 BIN1 STBY AIN1 AIN2 PWMA'.split(' '), DR = 'GND BO1 BO2 AO2 AO1 GND VCC VM'.split(' '), pin = {}, L = i => String.fromCharCode(65 + i);
TOP.forEach((v, i) => pin[L(i) + 16] = 'ESP ' + v); BOT.forEach((v, i) => pin[L(i) + 6] = 'ESP ' + v);
[[1, 18], [2, 9]].forEach(([d, r]) => { DL.forEach((v, i) => pin['R' + (r - i)] = `D${d} ${v}`); DR.forEach((v, i) => pin['X' + (r - i)] = `D${d} ${v}`); });
for (const [n, a, b, r] of [['5V', 0, 6, 4], ['BAT', 8, 15, 4], ['GND', 0, 15, 2], ['3V3', 1, 8, 10]]) for (let i = a; i <= b; i++) pin[L(i) + r] = 'row ' + n;
const net = {}, find = x => net[x] === undefined || net[x] === x ? x : (net[x] = find(net[x])), join = (a, b) => { net[find(a)] = find(b); };
join('ESP VIN', 'row 5V'); join('ESP GND', 'row GND'); join('ESP 3V3', 'row 3V3'); let bad = 0;
/* underside letters: A is under X. These pairs are read from the photo of the real board */
for (const [t, b] of [['A16', 'X16'], ['B6', 'W6'], ['G4', 'R4'], ['H4', 'Q4'], ['I10', 'P10'], ['P2', 'I2'], ['R14', 'G14'], ['X11', 'A11'], ['X2', 'A2']]) if (U(t) !== b) { bad++; console.log('UNDERSIDE', t, U(t), 'must be', b); }
const same = { 'D1 PWMA': 0 }; for (const k of ['drvPower', 'drv3v3', 'standby', 'front', 'rear', 'sense']) for (const w of WIRES[k]) { const a = pin[w.a] || 'node ' + w.a, b = pin[w.b] || 'node ' + w.b; const ok = (p, n) => p.startsWith('node') || p.startsWith('row') ? n.includes(p.slice(4, 7)) || p.startsWith('node') : p.startsWith('ESP') ? n.includes('pin ' + p.slice(4)) || n.includes('(' + p.slice(4) + ')') : n === `Driver ${p[1]}, ${p.slice(3)}`; if (!ok(a, w.an) || !ok(b, w.bn)) { bad++; console.log('WRONG NAME', w, a, b); } join(a, b); }
const want = [['ESP 32', 'D1 AIN1'], ['ESP 33', 'D1 AIN2'], ['ESP 25', 'D1 BIN1'], ['ESP 26', 'D1 BIN2'], ['ESP RX2', 'D2 AIN1'], ['ESP TX2', 'D2 AIN2'], ['ESP 21', 'D2 BIN1'], ['ESP 22', 'D2 BIN2'], ['ESP 4', 'D1 STBY'], ['ESP 4', 'D2 STBY'], ['row BAT', 'D1 VM'], ['row BAT', 'D2 VM'], ['row GND', 'D1 GND'], ['row GND', 'D2 GND'], ...[1, 2].flatMap(d => ['VCC', 'PWMA', 'PWMB'].map(v => ['row 3V3', `D${d} ${v}`])), ['ESP 34', 'node L3']];
for (const [a, b] of want) if (find(a) !== find(b)) { bad++; console.log('MISSING', a, b); }
const groups = {}; for (const [a] of want) groups[find(a)] = (groups[find(a)] || new Set()).add(a); for (const g in groups) if (groups[g].size > 1) { bad++; console.log('SHORT', [...groups[g]]); }
const mo = { AO1: 1, AO2: 1, BO1: 1, BO2: 1 }; WIRES.motors.forEach(([n, a, an, b, bn], i) => { const d = i < 2 ? 1 : 2; if (pin[a] !== `D${d} ${an}` || pin[b] !== `D${d} ${bn}`) { bad++; console.log('MOTOR', n, pin[a], pin[b]); } });
/* the one-by-one checks: every pair must really be joined, or really be apart, and every name must be the pin in that hole */
const PINS = { ...pin, P16: 'empty', P6: 'empty', }; let nc = 0;
const test = (c, joined, names = true) => { for (const [a, an, b, bn] of c.p) { nc++; const x = PINS[a], y = PINS[b]; if (!x || !y) { bad++; console.log('NO PIN', c.k, a, x, b, y); continue; } if (joined(x, y) !== !!c.ok) { bad++; console.log(c.ok ? 'CHECK NOT JOINED' : 'CHECK IS JOINED', c.k, a, x, b, y); }
  if (names) for (const [p, n] of [[x, an], [y, bn]]) if (!(p.startsWith('row') ? n.startsWith(p.slice(4) + ' ') : p.startsWith('ESP') ? n.endsWith('pin ' + p.slice(4)) || n.includes('(' + p.slice(4) + ')') : p == 'empty' ? n == 'empty leg' : n === `Driver ${p[1]}, ${p.slice(3)}`)) { bad++; console.log('CHECK NAME', c.k, p, n); } } };
const same2 = (x, y) => find(x) === find(y); for (const c of CHECKS) test(c, same2);
/* part 1: only the bare wires and the 3 short links are on the board */
const bare = x => ({ 'ESP VIN': 'row 5V', 'ESP 3V3': 'row 3V3' })[x] || x; for (const c of BARE) test(c, (x, y) => bare(x) === bare(y) || [x, y].join() == 'ESP GND,row GND');
/* motors: AO1 and AO2 belong to one motor, BO1 and BO2 too */
const mot = x => /[AB]O[12]$/.test(x) ? x.slice(0, -1) : x; for (const c of [MOTOR, MGAP]) { test(c, (x, y) => mot(x) === mot(y), false); for (const [a, an, b, bn] of c.p) for (const [h, n] of [[a, an], [b, bn]]) if (!n.endsWith(', ' + PINS[h].slice(3))) { bad++; console.log('MOTOR NAME', h, n, PINS[h]); } }
test(LGAP, same2); test(YGAP, same2);
/* no light pin is used by a driver, the battery check or another light */
{ const used = ['drvPower', 'drv3v3', 'standby', 'front', 'rear', 'sense'].flatMap(k => WIRES[k].flatMap(q => [q.a, q.b])), mine = WIRES.lights.map(q => q.a).filter(h => pin[h].startsWith('ESP')); if (new Set(mine).size !== mine.length || mine.some(h => used.includes(h))) { bad++; console.log('LIGHT PIN USED TWICE', mine); } }
/* every light wire ends at the pin or row of its name: white between 5V and pin 18, red between pin 19 and GND */
{ const L = Object.fromEntries(WIRES.lights.map(q => [q.id, q])); for (const [id, want, back] of [['wl', 'row 5V', 'T4'], ['ws', 'ESP 18', 'P6'], ['rs', 'ESP 19', 'O6'], ['rg', 'row GND', 'N2'], ['ol', 'ESP 13', 'V16'], ['or', 'ESP 23', 'J6'], ['og', 'row GND', 'L2']]) if (pin[L[id].a] !== want || U(L[id].a) !== back) { bad++; console.log('LIGHT', id, pin[L[id].a], U(L[id].a)); } }
const tested = new Set(CHECKS.flatMap(c => c.p.flatMap(p => p[4]))); for (const k of ['drvPower', 'drv3v3', 'standby', 'front', 'rear']) for (const q of WIRES[k]) if (!tested.has('w_' + q.id)) { bad++; console.log('NOT TESTED', q.id); }
console.log(nc + ' one-by-one board checks');
for (const [t, b] of [['A16', 'X16'], ['A6', 'X6'], ['B6', 'W6'], ['H2', 'Q2'], ['O6', 'J6']]) if (U(t) !== b) { bad++; console.log('BACK SIDE', t, U(t), b); }
/* the back GND leg has no wire on the board: with an empty socket it is not GND */
if ((await Bun.file(new URL('car2.js', import.meta.url)).text()).includes('hole(1, SB)')) { bad++; console.log('EMPTY SOCKET: the back GND hole is not connected, use OUT- or hole(1, SF)'); }
/* the holes of the GND row have no solder on top: never a place for a tip on the top side */
if (/top\('[A-P]2'\)/.test(await Bun.file(new URL('car2.js', import.meta.url)).text())) { bad++; console.log('GND ROW FROM THE TOP: no solder there, use OUT-'); }
for (const [h, p] of [['I6', 'ESP 18'], ['B6', 'ESP GND'], ['A16', 'ESP VIN'], ['J6', 'ESP 19'], ['C16', 'ESP 13'], ['O6', 'ESP 23']]) if (pin[h] !== p) { bad++; console.log('JUMPER HOLE', h, pin[h]); }
if (bad) process.exitCode = 1; console.log(bad ? bad + ' problems' : 'all wires match: ' + want.length + ' connections, ' + Object.keys(groups).length + ' separate nets, 8 motor legs');
