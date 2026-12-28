/* Checks every wire against the pins of the real parts, the pin plan and the rows. Run: bun checkwires.mjs */
import { WIRES, U } from './carwires.js';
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
if (bad) process.exitCode = 1; console.log(bad ? bad + ' problems' : 'all wires match: ' + want.length + ' connections, ' + Object.keys(groups).length + ' separate nets, 8 motor legs');
