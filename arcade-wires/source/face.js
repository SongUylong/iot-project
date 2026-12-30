/* What is printed on Eric's two solder boards, both 24 x 18 holes. A face draws one side (under = the solder side), col and row are the names beside the board in the guide. Rows count 1 to 18 from the back. */
import { say } from './kit.js';
import { hx, hz } from './plan.js';
const LET = c => String.fromCharCode(64 + c), PI = Math.PI;
const ring = (x, px, py, a, b, c, d) => { x.fillStyle = c; x.beginPath(); x.arc(px, py, a, 0, 7); x.fill(); x.fillStyle = d; x.beginPath(); x.arc(px, py, b, 0, 7); x.fill(); };
const metal = (x, Z, pads, edge, inner) => { for (let c = 1; c <= 24; c++) for (let r = 1; r <= 18; r++) ring(x, 35 + hx(c), Z(hz(r)), .92, inner, '#e9ecea', '#0b2018'); x.fillStyle = pads; for (const e of [edge, 70 - edge]) for (let r = 2; r <= 17; r++) { x.beginPath(); x.roundRect(e - 1.5, Z(hz(r)) - .85, 3, 1.7, .85); x.fill(); } for (const a of [2.7, 67.3]) for (const b of [2.7, 47.3]) ring(x, a, b, 1.45, 1.1, '#cfe3d8', '#0b2018'); };
/* the car: letters A to X along both long edges, mirrored letters and 5X7CM underneath */
export const CAR = { color: 0x0b6b47, col: (c, under) => LET(under ? 25 - c : c), row: r => String(19 - r), face(x, under) { metal(x, z => 25 + (under ? -z : z), '#e8d9a0', 2.7, .5);
  for (let c = 1; c <= 24; c++) for (const y of [1.4, 48.6]) if (!(under && y < 9 && c > 10 && c < 15)) say(x, LET(under ? 25 - c : c), 35 + hx(c), y, 1.25, '#bfe6d2'); if (under) say(x, '5X7CM', 35, 1.4, 1.5, '#bfe6d2'); } };
/* the Arcade, from Eric's photo of 30 Dec 2026: 1 to 24 along the front, A (front) to R (back) on the left, both turned, and 50X70MM at the back. The print of the other side is not known yet */
export const ARCADE = { color: 0x0a4d35, col: c => String(c), row: r => LET(19 - r), face(x, under) { metal(x, z => 25 + (under ? -z : z), '#c9cfcb', 2.2, .58); if (under) return;
  for (let c = 1; c <= 24; c++) say(x, String(c), 35 + hx(c), 48.5, 1.25, '#a9d3bd', 'center', -PI / 2); for (let r = 1; r <= 18; r++) say(x, LET(19 - r), 4.45, 25 + hz(r), 1.15, '#a9d3bd', 'center', -PI / 2); say(x, '50X70MM', 42.3, 1.45, 1.6, '#e2f2ea'); } };
