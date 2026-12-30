/* Hide and show: all wires, only the wires of the place that is tested, or none; and the multimeter tips. Works on every step. */
import { P } from './greenboard.js';
export function makeShow(g) {
  /* one unit = one wire: its objects and the places where it ends */
  const U = []; for (const k in P) { if (k.startsWith('w_')) { const [, a, b] = P[k].children; U.push({ id: k, o: [P[k]], e: [a.position, b.position] }); } }
  for (const k of ['mbred', 'mbblk']) if (P[k]) U.push({ id: k, o: [P[k]], e: [] });
  P.links?.children.forEach((l, i) => U.push({ id: 'links:' + i, o: [l], e: [l.children[1].position, l.children[2].position] }));
  if (P.mstub) for (let i = 0; i < P.mstub.children.length; i += 2) { const [t, s] = P.mstub.children.slice(i, i + 2); U.push({ id: 'mstub', o: [t, s], e: [s.position] }); }
  const tips = ['dmm', 'probes'].flatMap(k => P[k] ? k == 'dmm' ? P[k].children.filter(o => o.name == 'tip' || o.name == 'lead') : P[k].children : []);
  const st = { mode: 'all', tips: true, pts: [], glow: [] }, off = new Set(), names = new Map(Object.entries(P).map(([k, o]) => [o, k])), hit = (e, p) => Math.hypot(e.x - p[0], e.z - p[2]) < 1.3 && Math.abs(e.y - p[1]) < 5;
  /* first put back what was hidden, then the step poses the scene, then hide again */
  g.onPose(on => { for (const o of off) { const k = names.get(o); o.visible = !k || on.includes(k); } off.clear(); }, () => { const no = o => { if (o.visible) { o.visible = false; off.add(o); } };
    if (!st.tips) tips.forEach(no); if (st.mode == 'all') return; for (const u of U) if (st.mode == 'none' || !(st.glow.includes(u.id) || u.e.some(e => st.pts.some(p => hit(e, p))))) u.o.forEach(no); });
  g.show = s => { Object.assign(st, s); g.repose(); }; g.shown = () => U.filter(u => u.o[0].visible && (!u.id.startsWith('links') || P.links.visible) && (u.id != 'mstub' || P.mstub.visible)).map(u => u.id); return g;
}
