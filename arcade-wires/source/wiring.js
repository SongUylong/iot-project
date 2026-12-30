/* Every wire between the parts and the Arcade solder board, as plain data. Checked by checkarcade.mjs, used by the wiring page (main.js) and by the guides of parts 2 to 6 (arcade2.js).
   One line: [guide part, device, pin of the device, goes to, colour, how]. Goes to = ESP32 pin (b = its second wire pin), a hole name, or another device:pin.
   how: '' = whole jumper wire, 'half' = jumper wire cut in half, one end soldered, 'thick' = red or black 22AWG wire, soldered */
import { RAIL, R, H, AT, where } from './plan.js';
/* 5V is always red, 3V3 always orange, GND black or brown. No colour is used more than 4 times: a pack of 40 has 4 of each */
export const C = { r: 0xe23b4e, o: 0xf0893a, k: 0x46424f, n: 0x8a5a34, y: 0xf2c230, g: 0x3fbf62, b: 0x35a7e8, v: 0x9a62d8, e: 0x9a9ca6, w: 0xf1f1ee }, CN = { r: 'red', o: 'orange', k: 'black', n: 'brown', y: 'yellow', g: 'green', b: 'blue', v: 'purple', e: 'grey', w: 'white' };
export const WIRES = [
[2, 'usb', 'red', 'sw:in', 'r', 'thick'], [2, 'sw', 'out', 'B4', 'r', 'thick'], [2, 'caps', '+', 'B3', 'r', 'thick'], [2, 'caps', '-', 'B13', 'k', 'thick'], [2, 'usb', 'black', 'B14', 'k', 'thick'],
[3, 'screen', 'VCC', 'A10', 'o', ''], [3, 'screen', 'GND', 'A20', 'k', ''],
[3, 'screen', 'CS', '41', 'b', ''], [3, 'screen', 'RESET', '39', 'e', ''], [3, 'screen', 'DC', '40', 'v', ''], [3, 'screen', 'SDI', '47', 'g', ''], [3, 'screen', 'SCK', '21', 'y', ''], [3, 'screen', 'LED', '42', 'w', ''],
[3, 'screen', 'T_CLK', '21b', 'y', ''], [3, 'screen', 'T_CS', '14', 'b', ''], [3, 'screen', 'T_DIN', '47b', 'g', ''], [3, 'screen', 'T_DO', '13', 'v', ''], [3, 'screen', 'T_IRQ', '12', 'e', ''],
[4, 'mic', 'VDD', 'A9', 'o', ''], [4, 'mic', 'GND', 'A15', 'k', ''], [4, 'mic', 'L/R', 'A16', 'n', ''], [4, 'mic', 'WS', '4', 'y', ''], [4, 'mic', 'SCK', '5', 'g', ''], [4, 'mic', 'SD', '6', 'b', ''],
[4, 'amp', 'VIN', 'A5', 'r', ''], [4, 'amp', 'GND', 'A17', 'k', ''], [4, 'amp', 'DIN', '7', 'v', ''], [4, 'amp', 'BCLK', '15', 'e', ''], [4, 'amp', 'LRC', '16', 'w', ''], [4, 'speaker', '+', 'amp:SPK+', 'r', 'own'], [4, 'speaker', '-', 'amp:SPK-', 'k', 'own'],
[5, 'red', 'A', '38', 'w', 'half'], [5, 'red', 'B', 'A21', 'n', 'half'], [5, 'blue', 'A', '17', 'w', 'half'], [5, 'blue', 'B', 'A22', 'n', 'half'],
[5, 'knob', '+', 'A8', 'o', ''], [5, 'knob', 'GND', 'A18', 'k', ''], [5, 'knob', 'CLK', '1', 'y', ''], [5, 'knob', 'DT', '2', 'g', ''], [5, 'knob', 'SW', '8', 'b', ''],
[5, 'led', '4-7VDC', 'A2', 'r', 'half'], [5, 'led', 'GND', 'A19', 'n', 'half'], [5, 'led', 'DIN', '18', 'v', 'half']];
/* free pins of the 3 power rows, kept for the multimeter */
export const TEST = { '5V': 'A1', '3V3': 'A11', GND: 'A24' };
export const isHole = to => /^[A-R]\d+$/.test(to), far = to => to.includes(':');
/* the hole where a wire arrives, and what is there */
export const holeOf = to => { if (isHole(to)) return to; const b = /b$/.test(to), w = where(to.replace('b', '')); return H(w.c, b ? R.extra : w.r); };
export const railOf = h => { const [c, r] = AT(h); if (r != R.power && r != R.power - 1) return ''; return Object.keys(RAIL).find(k => c >= RAIL[k][0] && c <= RAIL[k][1]) || ''; };
export const what = to => isHole(to) ? railOf(to) + ' row' : 'pin ' + to.replace('b', ', second wire pin');
export const idOf = (d, p) => `w_${d}_${p}`;
