/* The car's second solder board, for Eric's 38-pin ESP32 and his black 5 x 7 cm board (photos of 31 Dec 2026), as plain data. Checked by checkcar38.mjs, drawn by car38board.js.
   A hole is row letter and number, F23: 1 to 24 along the front, A (front) to R (back) on the left, as printed. It keeps its name when the board is turned over, front to back.
   Ideas: one colour for each job, the ESP32 pins are chosen so that no wire under the board crosses another one, and battery power never lies on the same side as the 3.3V wires it passes. */
import { hx, hz } from './plan.js';
export const COLS = 24, ROWS = 18;
export const H = (c, n) => String.fromCharCode(64 + n) + c, AT = h => [+h.slice(1), h.charCodeAt(0) - 64], X = hx, rr = n => 19 - n, Z = n => hz(rr(n));
/* the ESP32, USB on the left. The first 4 pins of each row hang over the edge: only 5V is needed there, and it gets a plug */
export const BACK = '5V CMD SD3 SD2 G13 GND G12 G14 G27 G26 G25 G33 G32 G35 G34 SN SP EN 3V3'.split(' '), FRONT = 'CLK SD0 SD1 G15 G2 G0 G4 G16 G17 G5 G18 G19 GND G21 RXD TXD G22 G23 GND'.split(' ');
export const E0 = -3, EB = 17, EF = 7, HOLES = 15;
/* the 2 red TB6612FNG drivers, names from the back to the front */
export const DL = 'GND PWMB BIN2 BIN1 STBY AIN1 AIN2 PWMA'.split(' '), DR = 'GND BO1 BO2 AO2 AO1 GND VCC VM'.split(' '), DC = [18, 24], DN = [18, 9];
export const PIN = {}; BACK.forEach((v, i) => E0 + i > 0 && (PIN[H(E0 + i, EB)] = 'ESP32 ' + v)); FRONT.forEach((v, i) => E0 + i > 0 && (PIN[H(E0 + i, EF)] = 'ESP32 ' + v));
DN.forEach((n, d) => { DL.forEach((v, i) => PIN[H(DC[0], n - i)] = `Driver ${d + 1}, ${v}`); DR.forEach((v, i) => PIN[H(DC[1], n - i)] = `Driver ${d + 1}, ${v}`); });
export const ROW = { GND: [1, 16, 2], BAT: [1, 10, 4] }; for (const k in ROW) { const [a, b, n] = ROW[k]; for (let c = a; c <= b; c++) PIN[H(c, n)] = k + ' row'; } PIN.C1 = 'the 2 resistors';
/* bare: metal wire without plastic, flat under the board, soldered at every hole in 'dots'. top: with plastic, on the top side. The others: with plastic, under the board. way = places it passes [number, row] */
const w = (id, net, col, thick, pts, o = {}) => ({ id, net, col, thick, a: pts[0], b: pts.at(-1), way: pts.slice(1, -1), ...o });
const bare = (id, net, pts, dots) => w(id, net, 'copper', 0, pts, { bare: 1, dots });
export const WIRES = {
  gnd: [bare('g1', 'GND', ['B1', 'B16'], ['B1', 'B3', 'B5', 'B10', 'B16']), bare('g2', 'GND', ['G15', 'G16', 'I16', 'I18'], ['G15', 'G16', 'I16', 'I17', 'I18']), w('g3', 'GND', 'black', 1, ['B16', 'G16'], { top: 1 }), w('g4', 'GND', 'black', 1, ['I17', 'R17'], { top: 1, bend: 'R18' })],
  bat: [bare('p1', 'BAT', ['D1', 'D10'], ['D1', 'D3', 'D5', 'D7', 'D10']), bare('p2', 'BAT', ['A22', 'A24', 'B24'], ['A22', 'A23', 'A24', 'B24']), w('p3', 'BAT', 'red', 1, ['D7', [7, 1.6], [7.8, 1], [21, 1], 'A22'], { top: 1 }), w('p4', 'BAT', 'red', 1, ['A23', [21.6, 2.4], [21.6, 8.6], 'J23'], { top: 1, bend: 'K24' })],
  v33: [bare('v1', '3V3', ['Q18', 'Q19', 'B19', 'B18'], ['Q18', 'Q19', 'N19', 'L19', 'K19', 'H19', 'E19', 'C19', 'B19', 'B18']), ...['N', 'K', 'H', 'E'].map((r, i) => bare('v' + (i + 2), '3V3', [r + 19, r + 18], [r + 18])), w('v6', '3V3', 'orange', 0, ['Q15', 'Q18']), w('v7', '3V3', 'orange', 0, ['L19', 'L24']), w('v8', '3V3', 'orange', 0, ['C19', 'C24'])],
  front: [w('f1', 'G32', 'yellow', 0, ['Q9', [9.3, 16], [17.3, 16], 'P18']), w('f2', 'G33', 'green', 0, ['Q8', [8, 15.6], [8.6, 15], [17.3, 15], 'O18']), w('f3', 'G25', 'blue', 0, ['Q7', [7, 13.6], [7.6, 13], [17.3, 13], 'M18']), w('f4', 'G26', 'purple', 0, ['Q6', [6, 12.6], [6.6, 12], [17.3, 12], 'L18'])],
  rear: [w('r1', 'G23', 'yellow', 0, ['G14', [14.5, 6.1], [17.1, 6.1], 'G18']), w('r2', 'G22', 'green', 0, ['G13', [13.4, 5.2], [17.2, 5.2], 'F18']), w('r3', 'G21', 'blue', 0, ['G10', [11.2, 6], [12.7, 4], [17.3, 4], 'D18']), w('r4', 'G19', 'purple', 0, ['G8', [8.7, 6], [10.8, 5.5], [12.1, 3], [17.3, 3], 'C18'])],
  sense: [w('n1', 'G34', 'white', 0, ['C1', [0, 3.7], [0, 16.2], [.2, 18.2], [.8, 18.65], [9.8, 18.65], [10.7, 18.1], 'Q11'])] };
export const CAP = ['D10', 'B10'], SENSE = [['D1', 'C1', '33k'], ['C1', 'B1', '5k']];
/* cables from the other parts. h = hole from the top, to = leg or row it is soldered to, old = its hole on the first board, seen from the top */
const c = (id, net, h, to, col, thick, n, old, dir) => ({ id, net, h, to, col, thick, n, old, dir });
export const CABLES = {
  power: [c('sb', 'BAT', 'D3', 'D3', 'red', 1, 'Switch, the battery +', 'J4', 'f'), c('pg', 'GND', 'B3', 'B3', 'black', 1, 'Protection board P-', 'G2', 'f'), c('ip', 'BAT', 'D5', 'D5', 'red', 1, '5V module IN+', 'K4', 'f'), c('im', 'GND', 'B5', 'B5', 'black', 1, '5V module IN-', 'J2', 'f')],
  motors: [['Front left', 14, 'AO1', 15, 'AO2', 'X14', 'X15'], ['Front right', 17, 'BO1', 16, 'BO2', 'X17', 'X16'], ['Rear left', 5, 'AO1', 6, 'AO2', 'X5', 'X6'], ['Rear right', 8, 'BO1', 7, 'BO2', 'X8', 'X7']].flatMap(([n, a, an, b, bn, o1, o2], i) => [c('m' + i + 0, `D${i < 2 ? 1 : 2} ${an}`, null, H(24, a), 'red', 1, `${n} motor, tab 1`, o1, 'r'), c('m' + i + 1, `D${i < 2 ? 1 : 2} ${bn}`, null, H(24, b), 'black', 1, `${n} motor, tab 2`, o2, 'r')]),
  lights: [c('ws', 'G13', 'R1', 'Q1', 'white', 0, 'White lights, short legs', 'I6', 'b'), c('lg', 'GND', 'R2', 'Q2', 'black', 0, 'Red and yellow lights, short legs', 'K2 and M2', 'b'), c('ol', 'G12', 'R3', 'Q3', 'orange', 0, 'Left yellow light, resistor', 'C16', 'b'), c('or', 'G14', 'R4', 'Q4', 'blue', 0, 'Right yellow light, resistor', 'O6', 'b'), c('rs', 'G27', 'R5', 'Q5', 'yellow', 0, 'Red lights, resistors', 'J6', 'b')] };
export const ALL = Object.values(WIRES).flat(), CABLE = Object.values(CABLES).flat();
export const pt = p => typeof p == 'string' ? AT(p) : p, path = q => [q.a, ...q.way, q.b].map(pt);
/* length to cut: its way, the ends, a little to spare, in steps of 5 mm */
export const len = q => { const p = path(q); let l = 0; for (let i = 1; i < p.length; i++) l += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]) * 2.54; return Math.ceil((l + (q.bare ? 5 : q.top ? 12 : 9)) / 5) * 5; };
/* ESP32 socket legs that get solder: the used ones and the 2 ends. All 32 driver legs get solder */
const used = new Set([...ALL.flatMap(q => q.dots || [q.a, q.b]), ...CABLE.map(q => q.to)]);
export const LEGS = [EB, EF].flatMap(n => Array.from({ length: HOLES }, (_, i) => i + 1).filter(x => x == 1 || x == HOLES || used.has(H(x, n))).map(x => [x, n])), DLEGS = DN.flatMap(n => DC.flatMap(x => DL.map((_, i) => [x, n - i])));
/* ---------- the tests, one place at a time: red hole, black hole, wires that glow. ok = must be joined ---------- */
const pair = (a, b, g = []) => [a, PIN[a], b, PIN[b], g.map(x => 'w_' + x)], of = k => WIRES[k].map(q => pair(q.a, q.b, [q.id]));
const beside = n => { const on = x => LEGS.some(q => q[0] == x && q[1] == n), L = []; for (let x = 1; x < HOLES; x++) if (on(x) || on(x + 1)) L.push(pair(H(x, n), H(x + 1, n))); return L; };
const col = (d, x) => DL.slice(1).map((_, i) => pair(H(x, DN[d] - i), H(x, DN[d] - i - 1)));
const APART = [['D8', 'B8'], ['D8', 'Q18'], ['Q18', 'R18'], ['K24', 'L24'], ['B24', 'C24'], ['K24', 'I24']].map(([a, b]) => pair(a, b));
export const CHECKS = [
  { k: 'eback', n: 'ESP32 socket, row Q', at: 'legs', p: beside(EB) }, { k: 'efront', n: 'ESP32 socket, row G', at: 'legs', p: beside(EF) },
  { k: 'd1l', n: 'Driver 1, number 18', at: 'legs', p: col(0, 18) }, { k: 'd1r', n: 'Driver 1, number 24', at: 'legs', p: col(0, 24) }, { k: 'd2l', n: 'Driver 2, number 18', at: 'legs', p: col(1, 18) }, { k: 'd2r', n: 'Driver 2, number 24', at: 'legs', p: col(1, 24) },
  { k: 'gnd', n: 'GND, the black line', ok: 1, at: 'lines', p: [pair('B1', 'B16', ['g1']), pair('B8', 'G15', ['g1', 'g2', 'g3']), pair('B8', 'I18', ['g1', 'g2', 'g3']), pair('B8', 'R18', ['g1', 'g2', 'g3', 'g4'])] },
  { k: 'bat', n: 'Battery power, the red line', ok: 1, at: 'lines', p: [pair('D1', 'D10', ['p1']), pair('D8', 'B24', ['p1', 'p2', 'p3']), pair('D8', 'K24', ['p1', 'p2', 'p3', 'p4'])] },
  { k: 'v33', n: '3.3V, the orange line', ok: 1, at: 'lines', p: ['Q18', 'N18', 'L24', 'K18', 'H18', 'E18', 'C24', 'B18'].map((h, i) => pair('Q15', h, ['v6', 'v1', ...[[], ['v2'], ['v7'], ['v3'], ['v4'], ['v5'], ['v8'], []][i]])) },
  { k: 'apart', n: 'The 3 lines must be apart', at: 'lines', p: APART },
  { k: 'front', n: 'Signals for the front wheels', ok: 1, at: 'wires', p: of('front') }, { k: 'rear', n: 'Signals for the rear wheels', ok: 1, at: 'wires', p: of('rear') }, { k: 'sense', n: 'Battery check wire', ok: 1, at: 'wires', p: of('sense') },
  { k: 'again', n: 'The 3 lines again', at: 'wires', p: APART }, { k: 's1', n: 'Driver 1, number 18, again', at: 'wires', p: col(0, 18) }, { k: 's2', n: 'Driver 2, number 18, again', at: 'wires', p: col(1, 18) }];
