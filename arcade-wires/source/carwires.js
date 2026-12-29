/* Every wire of the car after part 1. Holes are written with the letters on TOP of the board; U() gives the letter printed underneath. */
export const U = h => String.fromCharCode(153 - h.charCodeAt(0)) + h.slice(1);
/* side: 'under' = soldered on the underside, 'top' = goes in from the top, 'off' = away from the board */
const u = (id, a, an, b, bn, col, thick) => ({ id, side: 'under', a, an, b, bn, col, thick });
export const WIRES = {
  drvPower: [u('v1', 'K4', 'BAT row', 'X11', 'Driver 1, VM', 'red', 1), u('g1', 'P2', 'GND row', 'X13', 'Driver 1, GND', 'black', 1), u('v2', 'L4', 'BAT row', 'X2', 'Driver 2, VM', 'red', 1), u('g2', 'O2', 'GND row', 'X4', 'Driver 2, GND', 'black', 1)],
  drv3v3: [u('a1', 'I10', '3V3 row', 'R11', 'Driver 1, PWMA', 'orange'), u('a2', 'R11', 'Driver 1, PWMA', 'R17', 'Driver 1, PWMB', 'orange'), u('a3', 'R11', 'Driver 1, PWMA', 'X12', 'Driver 1, VCC', 'orange'), u('a4', 'H10', '3V3 row', 'R8', 'Driver 2, PWMB', 'orange'), u('a5', 'R8', 'Driver 2, PWMB', 'R2', 'Driver 2, PWMA', 'orange'), u('a6', 'R2', 'Driver 2, PWMA', 'X3', 'Driver 2, VCC', 'orange')],
  standby: [u('s1', 'E6', 'ESP32 pin 4', 'R5', 'Driver 2, STBY', 'white'), u('s2', 'R5', 'Driver 2, STBY', 'R14', 'Driver 1, STBY', 'white')],
  front: [u('f1', 'J16', 'ESP32 pin 32', 'R13', 'Driver 1, AIN1', 'yellow'), u('f2', 'I16', 'ESP32 pin 33', 'R12', 'Driver 1, AIN2', 'green'), u('f3', 'H16', 'ESP32 pin 25', 'R15', 'Driver 1, BIN1', 'blue'), u('f4', 'G16', 'ESP32 pin 26', 'R16', 'Driver 1, BIN2', 'purple')],
  rear: [u('r1', 'F6', 'ESP32 pin 16 (RX2)', 'R4', 'Driver 2, AIN1', 'yellow'), u('r2', 'G6', 'ESP32 pin 17 (TX2)', 'R3', 'Driver 2, AIN2', 'green'), u('r3', 'K6', 'ESP32 pin 21', 'R6', 'Driver 2, BIN1', 'blue'), u('r4', 'N6', 'ESP32 pin 22', 'R7', 'Driver 2, BIN2', 'purple')],
  motors: [['Front left', 'X14', 'AO1', 'X15', 'AO2'], ['Front right', 'X17', 'BO1', 'X16', 'BO2'], ['Rear left', 'X5', 'AO1', 'X6', 'AO2'], ['Rear right', 'X8', 'BO1', 'X7', 'BO2']],
  sense: [u('n1', 'L3', 'the 2 resistors', 'L16', 'ESP32 pin 34', 'green')],
  /* on the back: the resistor of every light is on its long leg */
  lights: [u('wl', 'E4', '5V row', 'whiteL', 'white lights, resistors', 'red'), u('ws', 'I6', 'ESP32 pin 18', 'whiteS', 'white lights, short legs', 'white'), u('rs', 'J6', 'ESP32 pin 19', 'redL', 'red lights, resistors', 'yellow'), u('rg', 'K2', 'GND row', 'redS', 'red lights, short legs', 'black'), u('ol', 'C16', 'ESP32 pin 13', 'leftL', 'left yellow light, resistor', 'orange'), u('or', 'O6', 'ESP32 pin 23', 'rightL', 'right yellow light, resistor', 'blue'), u('og', 'M2', 'GND row', 'turnS', 'yellow lights, short legs', 'black')] };

/* Every check of part 3, step 6, one place at a time. Holes are the letters on TOP; the red tip is always the first one. ok = must be connected.
   Item: [red hole, name, black hole, name, wire ids that glow] */
const of = k => WIRES[k].map(q => [q.a, q.an, q.b, q.bn, ['w_' + q.id]]);
const DLN = ['GND', 'PWMB', 'BIN2', 'BIN1', 'STBY', 'AIN1', 'AIN2', 'PWMA'], DRN = ['GND', 'BO1', 'BO2', 'AO2', 'AO1', 'GND', 'VCC', 'VM'];
const side = (d, r, col, N) => N.slice(1).map((n, i) => [col + (r - i), `Driver ${d}, ${N[i]}`, col + (r - i - 1), `Driver ${d}, ${n}`, []]);
const ROW = { BAT: ['M4', 'BAT row, row 4'], '5V': ['C4', '5V row, row 4'], GND: ['H2', 'GND row, row 2'], '3V3': ['E10', '3V3 row, row 10'] };
export const CHECKS = [
  { k: 'rows', n: 'ESP32 to the power rows', ok: 1, p: [['A16', 'ESP32 pin VIN', 'C4', '5V row, row 4', ['links:0']], ['B6', 'ESP32 pin GND', 'H2', 'GND row, row 2', ['links:1']], ['A6', 'ESP32 pin 3V3', 'E10', '3V3 row, row 10', ['links:2']]] },
  { k: 'power', n: 'Battery power to the drivers', ok: 1, p: of('drvPower') },
  { k: 'v33', n: '3.3V to the drivers', ok: 1, p: of('drv3v3') },
  { k: 'stby', n: 'The on signal', ok: 1, p: of('standby') },
  { k: 'front', n: 'Signals for the front wheels', ok: 1, p: of('front') },
  { k: 'rear', n: 'Signals for the rear wheels', ok: 1, p: of('rear') },
  { k: 'apart', n: 'Power rows', p: [['BAT', '3V3'], ['BAT', '5V'], ['BAT', 'GND'], ['5V', 'GND'], ['3V3', 'GND'], ['5V', '3V3']].map(([a, b]) => ROW[a][0] < ROW[b][0] ? [...ROW[a], ...ROW[b], []] : [...ROW[b], ...ROW[a], []]) },
  { k: 'd1l', n: 'Driver 1, ESP32 side', p: side(1, 18, 'R', DLN) }, { k: 'd1r', n: 'Driver 1, motor side', p: side(1, 18, 'X', DRN) },
  { k: 'd2l', n: 'Driver 2, ESP32 side', p: side(2, 9, 'R', DLN) }, { k: 'd2r', n: 'Driver 2, motor side', p: side(2, 9, 'X', DRN) },
  { k: 'esp', n: 'ESP32 legs', p: [['A16', 'VIN', 'B16', 'GND'], ['F16', '27', 'G16', '26'], ['H16', '25', 'I16', '33'], ['J16', '32', 'K16', '35'], ['A6', '3V3', 'B6', 'GND'], ['D6', '2', 'E6', '4'], ['G6', 'TX2', 'H6', '5'], ['J6', '19', 'K6', '21'], ['K6', '21', 'L6', 'RX0'], ['M6', 'TX0', 'N6', '22'], ['N6', '22', 'O6', '23']].map(([a, n, b, m]) => [a, 'ESP32 pin ' + n, b, 'ESP32 pin ' + m, []]) }];

/* part 1: the bare board. Bare wires end to end, and every leg beside its neighbour. wire: 0 = a bare wire of the board, not a cable */
const EB = 'VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN'.split(' '), EF = '3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23'.split(' '), LTR = i => String.fromCharCode(65 + i), legs = (N, r) => N.map((n, i) => [LTR(i) + r, 'ESP32 pin ' + n, LTR(i + 1) + r, i < 14 ? 'ESP32 pin ' + N[i + 1] : 'empty leg', []]);
const by = k => CHECKS.find(c => c.k == k);
export const BARE = [
  { k: 'rails', n: 'The 4 bare wires, end to end', ok: 1, wire: 0, p: [['A4', '5V row, first end', 'G4', '5V row, other end', []], ['I4', 'BAT row, first end', 'P4', 'BAT row, other end', []], ['A2', 'GND row, first end', 'P2', 'GND row, other end', []], ['B10', '3V3 row, first end', 'I10', '3V3 row, other end', []]] },
  by('rows'), by('apart'), { k: 'e16', n: 'ESP32 legs, row 16', p: legs(EB, 16) }, { k: 'e6', n: 'ESP32 legs, row 6', p: legs(EF, 6) }, by('d1l'), by('d1r'), by('d2l'), by('d2r')];
/* part 3 after the motors, and part 4 */
export const MOTOR = { k: 'motor', n: 'The 4 motors', ok: 1, p: WIRES.motors.map(([m, a, an, b, bn], i) => [a, `${m}, ${an}`, b, `${m}, ${bn}`, []]) };
export const MGAP = { k: 'mgap', n: 'Between the motor wires', p: [['X18', 'Driver 1, GND', 'X17', 'Front right, BO1'], ['X16', 'Front right, BO2', 'X15', 'Front left, AO2'], ['X14', 'Front left, AO1', 'X13', 'Driver 1, GND'], ['X9', 'Driver 2, GND', 'X8', 'Rear right, BO1'], ['X7', 'Rear right, BO2', 'X6', 'Rear left, AO2'], ['X5', 'Rear left, AO1', 'X4', 'Driver 2, GND']].map(p => [...p, []]) };
export const LGAP = { k: 'lgap', n: 'Light wires touch nothing else', p: [['I6', 'ESP32 pin 18', 'J6', 'ESP32 pin 19', []], ['H6', 'ESP32 pin 5', 'I6', 'ESP32 pin 18', []], ['J6', 'ESP32 pin 19', 'K6', 'ESP32 pin 21', []], ['I6', 'ESP32 pin 18', 'I4', 'BAT row, row 4', []], ['J6', 'ESP32 pin 19', 'J4', 'BAT row, row 4', []], ['E4', '5V row, row 4', 'E2', 'GND row, row 2', []]] };
export const YGAP = { k: 'ygap', n: 'Yellow wires touch nothing else', p: [['O6', 'ESP32 pin 23', 'N6', 'ESP32 pin 22', []], ['C16', 'ESP32 pin 13', 'D16', 'ESP32 pin 12', []], ['A16', 'ESP32 pin VIN', 'C16', 'ESP32 pin 13', []], ['O6', 'ESP32 pin 23', 'O4', 'BAT row, row 4', []]] };
