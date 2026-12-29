/* The yellow TT motor, drawn from Eric's photos. Lying with the logo side up: gearbox to +x, black motor end to -x. Sizes in mm. */
import { T, PI, M, BLK, TIN, GLD, WHT, box, cyl, put, tex, say } from './kit.js';
const YEL = new T.MeshLambertMaterial({ color: 0xf5b000 }), YDK = new T.MeshLambertMaterial({ color: 0xc98f00 }), HOLE = M(0x3a2c00, .9), CAPB = M(0x141417, .38), CAN = M(0xb9bcc2, .38, .75), CU = M(0xd9a05a, .3, .85), CLEAR = M(0xe9f1f2, .3, 0, { transparent: true, opacity: .62, side: T.DoubleSide });
const solid = (s, d, m) => new T.Mesh(new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 20 }), m);
/* flat = outline seen from above (x, z), h thick, from y up */
const flat = (g, s, h, y, m) => { const q = solid(s, h, m); q.rotation.x = PI / 2; q.position.y = y + h; q.castShadow = q.receiveShadow = true; g.add(q); return q; };
/* along = outline seen from the end (z, y), going from x0 to x0 + d */
const along = (g, s, x0, d, m) => { const q = solid(s, d, m); q.rotation.y = PI / 2; q.position.set(x0, 9.4, 0); q.castShadow = q.receiveShadow = true; g.add(q); return q; };
const round = (x0, x1, z, r0, r1) => { const s = new T.Shape(); s.moveTo(x0 + r0, -z); s.lineTo(x1 - r1, -z); s.quadraticCurveTo(x1, -z, x1, -z + r1); s.lineTo(x1, z - r1); s.quadraticCurveTo(x1, z, x1 - r1, z); s.lineTo(x0 + r0, z); s.quadraticCurveTo(x0, z, x0, z - r0); s.lineTo(x0, -z + r0); s.quadraticCurveTo(x0, -z, x0 + r0, -z); return s; };
const hole = (s, f) => { const p = new T.Path(); f(p); s.holes.push(p); return s; };
/* round can with two flat sides */
const drum = (r, h) => { const s = new T.Shape(), a = Math.asin(h / r); s.absarc(0, 0, r, -a, a, false); s.absarc(0, 0, r, PI - a, PI + a, false); return s; };
export const TABS = [[-21.2, 18.1, -8.9], [-21.2, 18.1, 8.9]];
export function tt() {
  const g = new T.Group();
  flat(g, round(0, 37.4, 11.25, .6, 4), 18.8, 0, YEL); along(g, drum(11.4, 9.2), -10.5, 10.6, YEL); put(g, box(10, 15, 19.6, .8), YEL, -5.2, 9.4, 0);
  { const s = round(37, 42.2, 2.8, .2, 1.2); hole(s, p => p.absarc(39.8, 0, 1.5, 0, PI * 2, true)); flat(g, s, 2.2, 8.3, YEL); }
  put(g, box(37.2, .12, 22.7), YDK, 18.7, 9.4, 0);
  for (const y of [18.85, -.05]) for (const z of [-8.8, 8.8]) { put(g, cyl(1.6, .1, 20), HOLE, 5.4, y, z).castShadow = false; }
  for (const z of [-9.2, 9.2]) { put(g, cyl(.9, .1, 16), HOLE, 1.6, 18.85, z).castShadow = false; put(g, cyl(.7, .1, 16), HOLE, 34.6, 18.85, z).castShadow = false; put(g, cyl(1.7, .5, 16), TIN, 2.6, -.2, z * .66); }
  put(g, cyl(1.9, 1.6, 20), YEL, 14.4, -.7, 0); { const l = put(g, new T.PlaneGeometry(6, 12), M(0xffffff, .6, 0, { transparent: true, map: tex(6, 12, x => { x.strokeStyle = '#d99f00'; x.lineWidth = .5; x.beginPath(); x.roundRect(.6, .6, 4.8, 10.8, 1.6); x.stroke(); x.beginPath(); for (const [a, b, c, d] of [[1.7, 3, 4.3, 3], [1.7, 5, 4.3, 5], [3, 3, 3, 5], [1.7, 7, 4.3, 7], [1.7, 9, 4.3, 9], [3, 7, 3, 9]]) { x.moveTo(a, b); x.lineTo(c, d); } x.stroke(); }) }), 4.4, 18.87, 0); l.rotation.x = -PI / 2; l.castShadow = false; }
  put(g, cyl(2.7, 37, 24), WHT, 25.3, 9.4, 0); put(g, cyl(1, .1, 16), HOLE, 25.3, 27.95, 0);
  along(g, drum(10, 7.7), -18.6, 8.4, CAN); along(g, drum(10.05, 7.75), -23.6, 5.2, CAPB); { const c = put(g, cyl(6, 1.6, 32), CAPB, -24.2, 9.4, 0); c.rotation.z = PI / 2; const p = put(g, cyl(1, 1.6, 16), TIN, -25.6, 9.4, 0); p.rotation.z = PI / 2; }
  for (const z of [-9.9, 9.9]) put(g, box(3, 3.6, .5), CAPB, -19.4, 9.4, z);
  /* clear strap over both flat sides and around the end */
  for (const y of [18.5, -.5]) { const s = new T.Shape(); for (const [i, [x, z]] of [[-25.4, -4.4], [-13.4, -4.4], [-12.2, -6], [-3.4, -6], [-3.4, 6], [-12.2, 6], [-13.4, 4.4], [-25.4, 4.4]].entries()) s[i ? 'lineTo' : 'moveTo'](x, z); hole(s, p => { p.moveTo(-10.8, -3.2); p.lineTo(-10.8, 3.2); p.lineTo(-5.2, 3.2); p.lineTo(-5.2, -3.2); }); flat(g, s, .8, y, CLEAR).castShadow = false; put(g, box(2.6, 1.8, 4.6, .3), YEL, -7, y > 0 ? 19.2 : -.4, 0); }
  { const s = new T.Shape(); s.absellipse(0, 0, 8, 9.9, 0, PI * 2, false); hole(s, p => p.absellipse(0, 0, 4.9, 6.3, 0, PI * 2, true)); along(g, s, -26, .8, CLEAR).castShadow = false; }
  /* the 2 copper tabs, on the logo side, left and right of the strap */
  for (const z of [-1, 1]) { const s = new T.Shape(); s.moveTo(-22.5, z * 4.2); s.lineTo(-19.9, z * 4.2); s.lineTo(-19.9, z * 10.2); s.lineTo(-20.6, z * 10.9); s.lineTo(-21.8, z * 10.9); s.lineTo(-22.5, z * 10.2); hole(s, p => p.absellipse(-21.2, z * 8.9, .75, 1.1, 0, PI * 2, true)); const m = flat(g, s, .4, 17.5, CU); m.material = CU; }
  return g;
}
/* the 104 capacitor, lying on the strap with one leg in each tab */
export function cap104() { const g = new T.Group(), d = put(g, new T.SphereGeometry(3.4, 28, 18), M(0xc9742a, .5), -21.2, 21, 0); d.scale.y = .42; const t = put(g, new T.PlaneGeometry(5, 2.6), M(0xffffff, .6, 0, { transparent: true, map: tex(5, 2.6, x => say(x, '104', 2.5, 1.3, 2, '#2a1408'), 24) }), -21.2, 22.5, 0); t.rotation.set(-PI / 2, 0, -PI / 2); t.castShadow = false;
  for (const [x, y, z] of TABS) put(g, new T.TubeGeometry(new T.CatmullRomCurve3([[x, 20.6, Math.sign(z) * 2.6], [x, 20.7, Math.sign(z) * 5.4], [x, 19.6, z * .92], [x, y - .8, z]].map(v => new T.Vector3(...v)), false, 'centripetal'), 24, .3, 8), TIN); return g; }
/* lying on a table: the lower half of the shaft lifts the gearbox a little. turn = direction of the black end */
const TILT = .213, LIFT = 3.5;
export const lay = (o, x, y, z, turn) => { const q = new T.Group(); q.position.set(x, y, z); q.rotation.y = turn; o.position.y = LIFT; o.rotation.z = TILT; q.add(o); return q; };
export const spot = (v, x, y, z, turn) => { const p = new T.Vector3(...v).applyAxisAngle(new T.Vector3(0, 0, 1), TILT); p.y += LIFT; p.applyAxisAngle(new T.Vector3(0, 1, 0), turn); return [p.x + x, p.y + y, p.z + z]; };
