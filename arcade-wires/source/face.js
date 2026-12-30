/* What is printed on Eric's green solder board: holes, letters and the long pads. under = the solder side */
import { say } from './kit.js';
import { hx, hz } from './plan.js';
const LET = c => String.fromCharCode(64 + c);
export const face = (x, under) => { const Z = z => 25 + (under ? -z : z), ring = (px, py, a, b, c, d) => { x.fillStyle = c; x.beginPath(); x.arc(px, py, a, 0, 7); x.fill(); x.fillStyle = d; x.beginPath(); x.arc(px, py, b, 0, 7); x.fill(); };
  for (let c = 1; c <= 24; c++) { for (let r = 1; r <= 18; r++) ring(35 + hx(c), Z(hz(r)), .92, .5, '#e9ecea', '#0b2018'); for (const y of [1.4, 48.6]) if (!(under && y < 9 && c > 10 && c < 15)) say(x, LET(under ? 25 - c : c), 35 + hx(c), y, 1.25, '#bfe6d2'); } if (under) say(x, '5X7CM', 35, 1.4, 1.5, '#bfe6d2');
  x.fillStyle = '#e8d9a0'; for (const e of [2.7, 67.3]) for (let r = 2; r <= 17; r++) { x.beginPath(); x.roundRect(e - 1.5, Z(hz(r)) - .85, 3, 1.7, .85); x.fill(); } for (const a of [2.7, 67.3]) for (const b of [2.7, 47.3]) ring(a, b, 1.45, 1.1, '#cfe3d8', '#0b2018'); };
