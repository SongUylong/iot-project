/* The Arcade solder board as plain data: which pin, which hole, which wire. Checked by checkarcade.mjs, drawn by board.js. Columns 1-24 from the left, rows 1-18 from the back (printed R to A). */
export const J1 = '3V3 3V3 RST 4 5 6 7 15 16 17 18 8 3 46 9 10 11 12 13 14 5V GND'.split(' '), J3 = 'GND TX RX 1 2 42 41 40 39 38 37 36 35 0 45 48 47 21 20 19 GND GND'.split(' ');
export const hx = c => (c - 12.5) * 2.54, hz = r => (r - 9.5) * 2.54, colOf = i => 23 - i;
/* one empty row stays between the ESP32 sockets and the wire pins, so a plug never pushes against the ESP32 */
export const R = { pinBack: 1, sockBack: 3, sockFront: 13, pinFront: 15, extra: 16, power: 18 };
export const RAIL = { '5V': [1, 6], '3V3': [8, 11], GND: [13, 24] };
/* every part has its pins side by side. Left out on purpose: 0, 3, 45, 46 (start-up), 19, 20 (USB), TX, RX, 35 to 37 (memory), 48 (small light on the ESP32) */
export const GROUPS = [
  { k: 'mic', n: 'Microphone', c: 0xffc857, p: { WS: '4', SCK: '5', SD: '6' } },
  { k: 'amp', n: 'Amplifier', c: 0xf0893a, p: { DIN: '7', BCLK: '15', LRC: '16' } },
  { k: 'blue', n: 'Blue button', c: 0x35a7e8, p: { A: '17' } },
  { k: 'led', n: 'Light bar', c: 0xe9e9ee, p: { DIN: '18' } },
  { k: 'knob', n: 'Knob press', c: 0x3fbf62, p: { SW: '8' } },
  { k: 'touch', n: 'Touch', c: 0x9a7bea, p: { T_IRQ: '12', T_DO: '13', T_CS: '14' } },
  { k: 'turn', n: 'Knob', c: 0x3fbf62, p: { CLK: '1', DT: '2' } },
  { k: 'screen', n: 'Screen', c: 0xe860b4, p: { LED: '42', CS: '41', DC: '40', RESET: '39' } },
  { k: 'red', n: 'Red button', c: 0xe23b4e, p: { A: '38' } },
  { k: 'bus', n: 'Screen and touch', c: 0xe860b4, p: { SCK: '21', SDI: '47', T_CLK: '21b', T_DIN: '47b' } }];
export const USED = [...new Set(GROUPS.flatMap(g => Object.values(g.p)).map(v => v.replace('b', '')))], TWICE = ['21', '47'];
export const where = v => { const b = J1.indexOf(v); return b >= 0 ? { c: colOf(b), r: R.pinBack, s: R.sockBack } : { c: colOf(J3.indexOf(v)), r: R.pinFront, s: R.sockFront }; };
export const LINKS = USED.map(v => ({ v, ...where(v), e: TWICE.includes(v) ? R.extra : where(v).r })).sort((a, b) => a.r - b.r || b.c - a.c);
/* pin pieces: how many, first column, row */
export const PIECES = [[9, 12, R.pinBack], [3, 4, R.pinBack], [7, 14, R.pinFront], [2, 6, R.pinFront], [2, 6, R.extra], ...Object.values(RAIL).map(([a, b]) => [b - a + 1, a, R.power])];
/* socket legs that get solder: the used pins, power, and the 2 ends that hold the socket */
export const LEGS = [R.sockBack, R.sockFront].flatMap(r => [...new Set([2, 23, ...(r == R.sockBack ? [3] : []), ...LINKS.filter(l => l.s == r).map(l => l.c)])].sort((a, b) => a - b).map(c => [c, r]));
/* power wires from the ESP32 sockets: id, row name, from, to, length to cut in mm */
export const FEEDS = [['w_5v', '5V', [3, R.sockBack], [1, R.power], 55], ['w_3v3', '3V3', [23, R.sockBack], [11, R.power], 65], ['w_gnd', 'GND', [23, R.sockFront], [23, R.power], 20]];
/* hole names as printed on the board: row letter and column number, F23. A hole has the same name on both sides. AT gives the place of a name */
export const H = (c, r) => String.fromCharCode(83 - r) + c, AT = h => [+h.slice(1), 83 - h.charCodeAt(0)];
const sock = (c, r) => (r == R.sockBack ? J1 : J3)[23 - c], leg = (c, r) => [H(c, r), 'ESP32 socket, ' + (/^\d/.test(sock(c, r)) ? 'pin ' : '') + sock(c, r)];
const rail = (k, c) => [H(c, R.power), k + ' row'], same = (a, b) => a == b, near = r => { const on = c => LEGS.some(q => q[0] == c && q[1] == r), L = []; for (let c = 22; c >= 2; c--) if ((on(c) || on(c + 1)) && !same(sock(c, r), sock(c + 1, r))) L.push([...leg(c + 1, r), ...leg(c, r), []]); return L; };
const join = r => LINKS.flatMap((l, i) => l.s != r ? [] : [[...leg(l.c, r), H(l.c, l.r), 'wire pin ' + l.v, ['links:' + i]], ...(l.e != l.r ? [[...leg(l.c, r), H(l.c, l.e), 'second wire pin ' + l.v, ['links:' + i]]] : [])]);
export const CHECKS = [
  { k: 'jback', n: 'Back row: pin wires', ok: 1, step: 8, p: join(R.sockBack) }, { k: 'jfront', n: 'Front row: pin wires', ok: 1, step: 8, p: join(R.sockFront) },
  { k: 'nback', n: 'Back row: neighbours', step: 8, p: near(R.sockBack) }, { k: 'nfront', n: 'Front row: neighbours', step: 8, p: near(R.sockFront) },
  { k: 'rails', n: 'The 3 power rows, end to end', ok: 1, step: 11, p: Object.entries(RAIL).map(([k, [a, b]], i) => [H(a, R.power), k + ' row, first pin', H(b, R.power), k + ' row, last pin', ['rails:' + i]]) },
  { k: 'feeds', n: 'ESP32 sockets to the power rows', ok: 1, step: 11, p: FEEDS.map(([id, k, [c, r]]) => [...leg(c, r), ...rail(k, k == 'GND' ? 13 : k == '3V3' ? 8 : 6), [id]]) },
  { k: 'apart', n: 'Power rows apart', step: 11, p: [[...rail('5V', 5), ...rail('GND', 16), []], [...rail('3V3', 10), ...rail('GND', 14), []], [...rail('5V', 6), ...rail('3V3', 8), []], [H(6, R.extra), 'second wire pin 21', ...rail('5V', 6), []]] }];
