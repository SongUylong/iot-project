/* Shared by the 3D wiring page and the "build from zero" page. Sizes in mm. */
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { T };
export const PI = Math.PI;
export const M = (c, r = .6, m = 0, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...o });
export const BLK = M(0x17171b, .55), PLA = M(0x24242a, .7), TIN = M(0xb4b8bf, .3, .95), GLD = M(0xe0b04a, .3, .95), CHIP = M(0x111114, .4), SOL = M(0xb0b4bb, .35, .9), WHT = M(0xf2f2ee, .5);
export const box = (w, h, d, r = 0) => r ? new RoundedBoxGeometry(w, h, d, 3, r) : new T.BoxGeometry(w, h, d), cyl = (r, h, n = 32, r2 = r) => new T.CylinderGeometry(r, r2, h, n);
export const put = (g, geo, m, x = 0, y = 0, z = 0) => { const a = new T.Mesh(geo, m); a.position.set(x, y, z); a.castShadow = a.receiveShadow = true; g.add(a); return a; };
const S = 24;
export const tex = (w, d, draw, s = S) => { const c = document.createElement('canvas'); c.width = w * s; c.height = d * s; const x = c.getContext('2d'), t = new T.CanvasTexture(c); t.userData.go = () => { x.setTransform(s, 0, 0, s, 0, 0); x.clearRect(0, 0, w, d); x.textBaseline = 'middle'; draw(x, w, d); t.needsUpdate = true; }; t.userData.go(); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
export const say = (x, s, px, py, size = 1.5, col = '#f4f4f4', al = 'center', rot = 0) => { x.save(); x.translate(px, py); x.rotate(rot); x.fillStyle = col; x.font = `700 ${size}px Cove,Menlo,monospace`; x.textAlign = al; x.fillText(s, 0, 0); x.restore(); };
export const pcb = (g, w, d, col, draw, th = 1.6, under) => { const side = M(col, .5), paint = f => M(0xffffff, .45, .05, { map: tex(w, d, (x) => { x.fillStyle = '#' + new T.Color(col).getHexString(); x.fillRect(0, 0, w, d); f(x, w, d); }) }); return put(g, box(w, th, d), [side, side, draw ? paint(draw) : side, under ? paint(under) : side, side, side], 0, -th / 2, 0); };
export const pad = (x, px, py, r = .85, c = '#d8b25a') => { x.fillStyle = c; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); x.fillStyle = '#1a1a1a'; x.beginPath(); x.arc(px, py, r * .5, 0, 7); x.fill(); };
export const smd = (g, x, z, w = 1.6, d = .8, c = CHIP) => { put(g, box(w, .6, d), c, x, .3, z); put(g, box(w * .22, .64, d), SOL, x - w * .4, .32, z); put(g, box(w * .22, .64, d), SOL, x + w * .4, .32, z); };
export const redraw = o => o.traverse(q => { for (const m of [].concat(q.material || [])) m.map?.userData.go?.(); });
export function makeMat(w = 470, d = 330) {
  return put(new T.Group(), box(w, 3, d, 1.4), [0, 0, 1, 0, 0, 0].map(i => i ? M(0xffffff, .85, 0, { map: tex(w / 10, d / 10, (x, a, b) => { x.fillStyle = '#1d1838'; x.fillRect(0, 0, a, b); for (const [n, lw, c] of [[1, .035, '#2a2350'], [5, .08, '#40357a']]) { x.lineWidth = lw; x.strokeStyle = c; for (let i = 0; i <= a; i += n) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, b); x.stroke(); } for (let i = 0; i <= b; i += n) { x.beginPath(); x.moveTo(0, i); x.lineTo(a, i); x.stroke(); } } }) }) : M(0x1d1838, .9)), 0, -1.5, 8);
}
export function makeStage(stage, area) {
  const ren = new T.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  ren.setPixelRatio(Math.min(devicePixelRatio, 2)); ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = .82; stage.prepend(ren.domElement);
  const sc = new T.Scene(); sc.background = new T.Color(0x15102b); sc.environment = new T.PMREMGenerator(ren).fromScene(new RoomEnvironment(), .04).texture; sc.environmentIntensity = .55;
  const cam = new T.PerspectiveCamera(30, 1, 5, 4000), ctl = new OrbitControls(cam, ren.domElement); ctl.minDistance = 45; ctl.maxDistance = 900; ctl.maxPolarAngle = 1.45; ctl.zoomToCursor = true;
  const sun = new T.DirectionalLight(0xfff3e2, 2.7); sun.position.set(-150, 330, 140); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -area, right: area, top: area * .8, bottom: -area * .8, near: 50, far: 800 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .12; sun.shadow.radius = 4; sc.add(sun);
  return { ren, sc, cam, ctl };
}
