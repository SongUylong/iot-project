/* A 5 mm light lying on the table, with a 330 ohm resistor on its long leg. Legs point to the board (-z), the round top to +z. Used under the board (y = 19) and beside it (y = -6). Sizes in mm. */
import { T, PI, M, SOL, TIN, box, cyl, put } from './kit.js';
import { add } from './carboard.js';
const V = a => new T.Vector3(...a), tube = (g, pts, r, m) => put(g, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(V), false, 'centripetal'), 40, r, 10), m), along = (g, r, h, m, x, y, z, n = 28) => { const o = put(g, cyl(r, h, n), m, x, y, z); o.rotation.x = PI / 2; return o; };
const SHR = M(0x101014, .7), RING = [0xf07a1c, 0xf07a1c, 0x6b3a16, 0xc9a23a];
/* the places on a light at x: joint of the long leg and the resistor, free end of the resistor, end of the short leg */
export const JOINT = (x, y) => [x - 3, y, 51], RES = (x, y) => [x - 3, y, 38], SHORT = (x, y) => [x + 3, y, 55];
export function lamp(id, x, y, col) {
  const white = col == 0xffffff;
  add(id + 'A', g => { const m = M(white ? 0xe9f0ff : col, .18, 0, { transparent: true, opacity: white ? .55 : .72, emissive: col, emissiveIntensity: white ? .06 : .18 });
    along(g, 2.9, 1, m, x, y, 71); along(g, 2.5, 5.6, m, x, y, 74.2); put(g, new T.SphereGeometry(2.5, 28, 18), m, x, y, 77); put(g, box(1.5, .5, 3.4), TIN, x - 1, y, 73.4); put(g, box(.9, .5, 4.2), TIN, x + 1, y, 73.8);
    tube(g, [[x - 1.27, y, 71], [x - 1.27, y, 68.4], [x - 3, y, 65], [x - 3, y, 58], [x - 3, y, 50.6]], .32, TIN); tube(g, [[x + 1.27, y, 71], [x + 1.27, y, 68.4], [x + 3, y, 65], [x + 3, y, 60], [x + 3, y, 54.8]], .32, TIN); });
  add(id + 'R', g => { const c = M(0xd8c294, .55); along(g, .3, 13.6, TIN, x - 3, y, 44.6, 10); along(g, 1.05, 4.4, c, x - 3, y, 44.6); for (const s of [-1, 1]) along(g, 1.3, 1.5, c, x - 3, y, 44.6 + s * 2.4); RING.forEach((q, i) => along(g, i == 3 ? 1.33 : 1.09, .55, M(q, .5), x - 3, y, [46.5, 45.4, 44.2, 42.2][i])); });
  add(id + 'B', g => { const b = put(g, new T.SphereGeometry(.85, 18, 12), SOL, ...JOINT(x, y)); b.scale.z = 1.8; });
  add(id + 'H', g => [[JOINT(x, y), 5], [RES(x, y), 6], [SHORT(x, y), 6]].forEach(([p, h]) => along(g, 1.05, h, SHR, p[0], p[1], p[2] - .4, 20)));
  add(id + 'G', g => { for (const [r, o] of [[4, .5], [7, .2]]) { const b = put(g, new T.SphereGeometry(r, 24, 16), new T.MeshBasicMaterial({ color: white ? 0xffffff : 0xff3a3a, transparent: true, opacity: o, depthWrite: false }), x, y, 76); b.castShadow = b.receiveShadow = false; } });
}
