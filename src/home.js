// The 3D can and everything on the homepage that moves with the scroll.
// Edit this file, then run `npm install && npm run build` inside /src to rebuild /js/home.js.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, InstancedMesh, CylinderGeometry, PlaneGeometry, BufferAttribute,
  MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial, CanvasTexture, TextureLoader, PMREMGenerator, DirectionalLight,
  Object3D, SRGBColorSpace, NeutralToneMapping, MathUtils, Vector3,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;
const { lerp, clamp, damp, smoothstep } = MathUtils;
const params = new URLSearchParams(location.search);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = matchMedia('(max-width:799px),(orientation:portrait) and (max-width:1100px)'), small = () => phone.matches;

/* ------------------------------------------------ drawing: khakhra + label */
function khakhra(size = 512) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d'), R = size / 2;
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  g.beginPath();
  for (let a = 0; a < 6.29; a += .1) { const r = R * (.965 + rnd() * .03); g.lineTo(R + Math.cos(a) * r, R + Math.sin(a) * r); }
  g.closePath(); g.clip();
  const f = g.createRadialGradient(R * .9, R * .85, R * .1, R, R, R); f.addColorStop(0, '#f0b65a'); f.addColorStop(.75, '#e39a38'); f.addColorStop(1, '#bd6a20'); g.fillStyle = f; g.fillRect(0, 0, size, size);
  for (let i = 0; i < 90; i++) { const a = rnd() * 6.28, d = Math.sqrt(rnd()) * R * .93, r = size * (.008 + rnd() * .035); g.globalAlpha = .12 + rnd() * .25; g.fillStyle = rnd() > .5 ? '#8a3f14' : '#fbd487'; g.beginPath(); g.ellipse(R + Math.cos(a) * d, R + Math.sin(a) * d, r, r * .7, a, 0, 7); g.fill(); }
  for (let i = 0; i < 130; i++) { const a = rnd() * 6.28, d = Math.sqrt(rnd()) * R * .92, r = size * (.004 + rnd() * .009); g.globalAlpha = .8; g.fillStyle = ['#7a2d10', '#2f5a24', '#c22e1c'][i % 3]; g.beginPath(); g.ellipse(R + Math.cos(a) * d, R + Math.sin(a) * d, r * 1.5, r, a, 0, 7); g.fill(); }
  return c;
}
async function founderLabel() {
  const W = 2048, H = 1222, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  await Promise.all(['800 200px Anek', '600 40px Anek', '400 40px Anek'].map(f => document.fonts.load(f, 'Tanmay₹')));
  const face = new Image(); face.src = '/assets/img/tanmay-1110.webp'; await face.decode();
  const ink = '#43091a', font = (w, s, st = 'normal') => { g.font = `${w} ${s}px Anek`; g.fontStretch = st; };
  g.fillStyle = '#ffb60a'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#c51d29'; g.fillRect(0, 0, W, 34);
  // front, centred on the middle of the wrap
  g.fillStyle = '#ffd24d'; g.beginPath(); g.arc(1024, 1010, 385, 0, 7); g.fill();
  g.save(); g.beginPath(); g.rect(0, 0, W, H - 60); g.clip(); const fw = 640; g.drawImage(face, 1024 - fw / 2 - 12, 452, fw, fw * 1560 / 1110); g.restore(); g.fillStyle = '#c51d29'; g.fillRect(0, H - 64, W, 64);
  g.fillStyle = ink; g.textAlign = 'center'; g.letterSpacing = '-7px'; font(800, 222, 'semi-condensed'); g.fillText('Tanmay', 1024, 236); g.fillText('Tambi', 1024, 412);
  g.letterSpacing = '0px';
  // sticker
  g.save(); g.translate(1322, 610); g.rotate(.2); g.fillStyle = '#c51d29'; g.beginPath(); for (let i = 0; i < 40; i++) { const r = i % 2 ? 104 : 92; g.lineTo(Math.cos(i * .157) * r, Math.sin(i * .157) * r); } g.fill(); g.fillStyle = '#fff'; font(800, 74); g.fillText('18', 0, 14); font(600, 30); g.fillText('years', 0, 48); g.restore();
  // right side: what's inside
  g.textAlign = 'left'; g.fillStyle = ink; font(800, 66); g.fillText('What’s inside', 1500, 190); font(500, 42);
  ['Selling', 'Branding', 'Marketing', 'Organising', 'Business planning'].forEach((t, i) => { g.fillRect(1500, 226 + i * 78, 420, 3); g.fillText(t, 1500, 280 + i * 78); });
  g.fillRect(1500, 226 + 5 * 78, 420, 3);
  g.fillStyle = '#c51d29'; g.beginPath(); g.arc(1700, 880, 150, 0, 7); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; font(800, 58); g.fillText('Made in', 1700, 875); g.fillText('Bengaluru', 1700, 932);
  // left side: facts + bars
  g.textAlign = 'left'; g.fillStyle = '#fff'; g.fillRect(150, 110, 440, 640); g.fillStyle = '#1c0a10'; g.lineWidth = 6; g.strokeStyle = '#1c0a10'; g.strokeRect(150, 110, 440, 640);
  font(800, 72); g.fillText('Facts', 176, 184); g.fillRect(176, 204, 388, 14);
  [['Maja Ma', '₹2 lakh'], ['Dikra', '₹80,000'], ['Binge Healthy', '₹50,000'], ['Shark Tank', '1st of 12'], ['Internships', '4']].forEach(([a, b], i) => { font(500, 38); g.textAlign = 'left'; g.fillText(a, 176, 280 + i * 92); g.textAlign = 'right'; font(800, 42); g.fillText(b, 564, 280 + i * 92); g.fillRect(176, 306 + i * 92, 388, 3); });
  g.fillStyle = '#fff'; g.fillRect(150, 800, 440, 210); g.fillStyle = '#1c0a10'; let x = 176, k = 5; while (x < 556) { const w = 3 + (k = (k * 7) % 11); g.fillRect(x, 822, w, 166); x += w + 4 + (k * 3) % 8; }
  return c;
}

/* ------------------------------------------------ the scene */
let renderer, scene, camera, can, spinner, lid, body, coins, coinSeeds = [], labels = {}, current = 'tanmay', spin = 0, wantSpin = 0, dragging = null, dragSpin = 0, intro = 1;
const dummy = new Object3D(), HV = 1; // the camera sees HV units up and down from the centre at z = 0

async function build() {
  const canvas = $('#stage');
  renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: params.has('poster') });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small() ? 1.75 : 2)); renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = NeutralToneMapping; renderer.toneMappingExposure = 1.12;
  scene = new Scene(); const pm = new PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .03).texture; scene.environmentIntensity = .62;
  camera = new PerspectiveCamera(24, 1, .1, 60); camera.position.z = HV / Math.tan(MathUtils.degToRad(12));
  const key = new DirectionalLight('#fff4e2', 2.1); key.position.set(-3, 4, 5); scene.add(key); const rim = new DirectionalLight('#ffe0c0', 1.2); rim.position.set(4, 1, -2); scene.add(rim);

  // The can is modelled 1 unit tall so its size on screen is easy to reason about
  can = new Group(); spinner = new Group(); can.add(spinner); scene.add(can);
  const r = .238;
  body = new Mesh(new CylinderGeometry(r, r, .86, 96, 1, true), new MeshPhysicalMaterial({ roughness: .5, clearcoat: .45, clearcoatRoughness: .35 }));
  body.position.y = -.07; body.rotation.y = Math.PI; spinner.add(body);
  const dark = new MeshStandardMaterial({ color: '#1d1918', roughness: .55 });
  const base = new Mesh(new CylinderGeometry(r * 1.01, r * .985, .022, 96), dark); base.position.y = -.505; spinner.add(base);
  const inside = new Mesh(new CylinderGeometry(r * .97, r * .97, .01, 64), new MeshStandardMaterial({ color: '#5a2a10', roughness: 1 })); inside.position.y = .3; spinner.add(inside);
  const wall = new Mesh(new CylinderGeometry(r * .985, r * .985, .1, 64, 1, true), new MeshStandardMaterial({ color: '#f3e6d0', side: 1 })); wall.position.y = .31; spinner.add(wall);
  lid = new Group();
  const ridged = new CylinderGeometry(r * 1.055, r * 1.055, .13, 288, 1, true), p = ridged.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = (i % 289) % 4 < 2 ? 1 : .972; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } ridged.computeVertexNormals();
  lid.add(new Mesh(ridged, dark)); const cap = new Mesh(new CylinderGeometry(r * 1.02, r * 1.055, .016, 96), dark); cap.position.y = .072; lid.add(cap);
  const dish = new Mesh(new CylinderGeometry(r * .9, r * .9, .004, 96), new MeshStandardMaterial({ color: '#2b2523', roughness: .7 })); dish.position.y = .082; lid.add(dish);
  spinner.add(lid);

  const top = new CanvasTexture(khakhra()); top.colorSpace = SRGBColorSpace; top.anisotropy = 8;
  const geo = new CylinderGeometry(.17, .17, .012, 48, 1), q = geo.attributes.position;
  for (let i = 0; i < q.count; i++) { const x = q.getX(i), z = q.getZ(i); q.setY(i, q.getY(i) + Math.sin(x * 16) * Math.cos(z * 13) * .007); } geo.computeVertexNormals();
  const face = new MeshStandardMaterial({ map: top, roughness: .85 });
  coins = new InstancedMesh(geo, [new MeshStandardMaterial({ color: '#c07a2c', roughness: .9 }), face, face], coinSeeds.length); coins.frustumCulled = false; scene.add(coins);

  const tex = t => { t.colorSpace = SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t; };
  labels.tanmay = tex(new CanvasTexture(await founderLabel())); body.material.map = labels.tanmay; body.material.needsUpdate = true;
  ['thai', 'cheese', 'periperi', 'methi'].forEach(n => new TextureLoader().load(`/assets/3d/label-${n}.webp?v=4`, t => { labels[n] = tex(t); renderer.initTexture(t); }));
  resize();
}
/* ------------------------------------------------ the same can without WebGL
   Uses photographs of the 3D can taken from every angle (assets/3d/turn-*.webp), drawn on a flat canvas. */
let flat = false, pen, shots = {}, crisp;
const SHOT = { tanmay: [60, 10], other: [24, 6], w: 320, h: 592, unit: 560 };
const picture = src => { const i = new Image(); i.src = src; return i.decode().then(() => i); };
async function buildFlat() {
  flat = true; const old = $('#stage'), c = old.cloneNode(); old.replaceWith(c); pen = c.getContext('2d'); crisp = khakhra(260);
  [shots.tanmay, shots.lid] = await Promise.all([picture('/assets/3d/turn-tanmay.webp'), picture('/assets/3d/lid.webp')]); labels.tanmay = 1;
  ['thai', 'cheese', 'periperi', 'methi'].forEach(n => picture(`/assets/3d/turn-${n}.webp?v=4`).then(i => { shots[n] = i; labels[n] = 1; }));
  resize();
}
let worn = 'tanmay';
function paintFlat() {
  const c = pen.canvas, w = c.width, h = c.height, k = S.s * h, X = w / 2 * (1 + S.x), Y = h / 2 * (1 - S.y - Math.sin(tick * 1.3) * .012), tilt = -S.rz;
  pen.clearRect(0, 0, w, h);
  const mx = X + Math.sin(tilt) * -.34 * -k, my = Y - Math.cos(tilt) * .34 * k, drawn = [];
  if (S.burst > .02) coinSeeds.forEach((q, i) => {
    const t = clamp((S.burst - q.delay) / (1 - q.delay), 0, 1); if (t < .02) return; const o = 1 - Math.pow(1 - t, 2), hw = w / h;
    const f = 1 / (1 - q.z * o / 4.7), x = mx + ((Math.cos(q.a) < 0 && !small() ? .28 : 1) * Math.cos(q.a) * q.d * o * Math.min(1.25, hw) - S.rz * .6 * o) * h / 2 * f, y = my - (Math.sin(q.a) * q.d * .75 * o + q.up * Math.sin(t * 3.14) * .5) * h / 2 * f;
    drawn.push([q.z, () => { pen.save(); pen.translate(x, y); pen.rotate(q.r + t * q.w + tick * .15); pen.scale(1, .3 + .7 * Math.abs(Math.cos(q.r + t * q.w * 2 + tick * .25))); const d = .34 * q.s * Math.min(1, t * 5) * S.s * 1.9 * h / 2 * f * 1.0; pen.fillStyle = '#a9601f'; pen.beginPath(); pen.ellipse(0, d * .045, d / 2, d / 2, 0, 0, 7); pen.fill(); pen.drawImage(crisp, -d / 2, -d / 2, d, d); pen.restore(); }]);
  });
  drawn.filter(d => d[0] < 0).forEach(d => d[1]());
  const img = shots[worn], [n, cols] = worn === 'tanmay' ? SHOT.tanmay : SHOT.other, a = S.ry + spin + dragSpin, f = ((Math.round(a / 6.2832 * n) % n) + n) % n, z = k / SHOT.unit;
  pen.save(); pen.translate(X, Y); pen.rotate(tilt); pen.scale(z, z);
  pen.drawImage(img, f % cols * SHOT.w, Math.floor(f / cols) * SHOT.h, SHOT.w, SHOT.h, -SHOT.w / 2, -SHOT.h / 2, SHOT.w, SHOT.h);
  pen.save(); pen.translate(S.lid * .22 * SHOT.unit, -(.43 + S.lid * .42 + Math.sin(S.lid * 3.14) * .1) * SHOT.unit); pen.rotate(S.lid * 1.1); pen.drawImage(shots.lid, -SHOT.w / 2, -60); pen.restore(); pen.restore();
  drawn.filter(d => d[0] >= 0).forEach(d => d[1]());
}
function seedCoins() { let s = 5; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, n = small() ? 12 : 20; for (let i = 0; i < n; i++) { const a = i * 2.4 + rnd(); coinSeeds.push({ a, d: .35 + rnd() * 1.25, z: (rnd() - .35) * 1.8, up: .2 + rnd() * .75, r: rnd() * 6, w: 1.5 + rnd() * 3, s: .55 + rnd() * .55, delay: rnd() * .3 }); } }

function resize() {
  if (flat) { const c = pen.canvas, d = Math.min(devicePixelRatio, 1.25); c.width = root.clientWidth * d; c.height = c.clientHeight * d; pen.imageSmoothingQuality = 'medium'; return keys(); }
  const w = root.clientWidth, h = $('#stage').clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); keys(); }

if (params.has('poster')) window.shoot = (name, angle, part) => {
  body.material.map = labels[name]; body.material.needsUpdate = true; coins.visible = false; can.position.set(0, 0, 0); can.scale.setScalar(1.6); can.rotation.set(.1, 0, 0); spinner.rotation.y = angle; lid.position.set(0, part === 'lid' ? 0 : .4, 0); lid.rotation.set(0, 0, 0);
  spinner.children.forEach(c => c.visible = (c === lid) === (part === 'lid')); renderer.render(scene, camera); const u = renderer.domElement.toDataURL('image/png'); spinner.children.forEach(c => c.visible = true); return u;
};

/* ------------------------------------------------ choreography
   Each key says where the can should be when a section's anchor reaches the top of the screen.
   x, y: -1 to 1 across the screen. s: height as a share of the screen. Angles in radians. */
let track = [];
function keys() {
  const vh = innerHeight, at = (sel, off = 0) => { const e = $(sel); return e.getBoundingClientRect().top + scrollY + off * vh; }, end = (sel, off = 0) => at(sel) + $(sel).offsetHeight + off * vh;
  const m = small(), K = (y, o) => ({ y0: y, x: 0, y: 0, s: .8, rx: 0, ry: 0, rz: 0, lid: 0, burst: 0, ...o });
  const B = i => at('.brand') + ($('.brand').offsetHeight - vh) * i / 4;
  const gone = end('.brand', .05), foot = end('.contact', -1);
  track = m ? [
    K(0, { y: -.16, s: .46, rx: .12, rz: -.1 }), K(vh * .3, { y: .3, s: .48, rx: .5, ry: 1.2, rz: -.25, lid: .6, burst: .35 }), K(vh * .85, { x: .2, y: 2.3, s: .5, rx: .8, ry: 3, rz: -.4, lid: 1, burst: 1 }),
    K(vh * .85 + 1, { y: -2.4, s: .42 }), K(at('.brand', -.85), { y: -2.4, s: .42 }), K(B(0), { y: .47, s: .42, rx: .1, rz: .08 }), K(B(4), { y: .47, s: .42, rx: .1, rz: -.08 }), K(gone, { y: 2.9, s: .42 }),
    K(gone + 1, { x: .42, y: -2.6, s: .4 }), K(foot - vh * .95, { x: .42, y: -2.4, s: .4, rz: -.3 }), K(foot, { x: .42, y: -.5, s: .42, rz: -.16, rx: .15 }),
  ] : [
    K(0, { x: .56, y: -.01, s: .82, rx: .1, rz: -.13 }), K(vh * .4, { x: .56, y: .0, s: .82, rx: .42, ry: 1.3, rz: -.24, lid: .55, burst: .2 }), K(at('.opening', -.12), { x: .62, y: -.18, s: .74, rx: .5, ry: 3.4, rz: -.28, lid: 1, burst: .75 }),
    K(end('.opening', -.8), { x: .64, y: -.05, s: .74, rx: .25, ry: 5.2, rz: -.12, lid: .8, burst: 1 }), K(at('.facts', -.05), { x: -.56, y: -.04, s: .84, rx: .08, ry: 6.28 + 2.0, rz: .1 }), K(end('.facts', -1), { x: -.56, y: -.02, s: .84, rx: .06, ry: 6.28 + .3, rz: .06 }),
    K(B(0), { x: .02, y: .0, s: .84, rx: .08, ry: 12.56, rz: .06 }), K(B(4), { x: .02, y: 0, s: .84, rx: .08, ry: 12.56, rz: -.06 }), K(gone, { x: .02, y: 2.1, s: .84, ry: 12.56 }),
    K(gone + 1, { x: .62, y: -2.2, s: .8, ry: 12.56 }), K(at('.contact', -.95), { x: .62, y: -2.2, s: .8, ry: 12.56 }), K(at('.contact', -.45), { x: .62, y: -.9, s: .8, rx: .1, ry: 14, rz: -.2 }), K(end('.contact', -1), { x: .64, y: -.08, s: .78, rx: .12, ry: 18.84, rz: -.12 }),
  ];
}
const S = {}, props = ['x', 'y', 's', 'rx', 'ry', 'rz', 'lid', 'burst'];
function target(y) {
  let i = 0; while (i < track.length - 2 && y > track[i + 1].y0) i++;
  const a = track[i], b = track[i + 1], t = smoothstep(clamp((y - a.y0) / Math.max(1, b.y0 - a.y0), 0, 1), 0, 1), o = {};
  for (const k of props) o[k] = lerp(a[k], b[k], t); return o;
}
function wear(name) { if (name === current || !labels[name]) return; current = name; wantSpin += Math.PI * 2; setTimeout(() => { worn = current; if (flat) return; body.material.map = labels[current]; body.material.needsUpdate = true; }, 210); }

// If 3D is too slow here: first draw fewer pixels, then switch to the flat can.
// Very long gaps mean the browser has paused a covered window, so they don't count.
let times = [], tries = 0;
function pace(ms) {
  if (flat || tries > 2 || ms > 700 || params.has('keep') || params.has('poster')) return;
  times.push(ms); if (times.length < 24) return;
  const mid = times.sort((a, b) => a - b)[12]; times = []; tries++;
  if (mid < 45) return;
  if (tries === 1) { renderer.setPixelRatio(1); resize(); } else { tries = 9; const r = renderer; buildFlat().then(() => r.dispose()); }
}
let last = performance.now(), tick = 0, asleep = false;
function frame(now) {
  requestAnimationFrame(frame); if (tick > .8) pace(now - last);
  const dt = Math.min(.3, (now - last) / 1000); last = now; tick += dt;
  update(dt);
  const T = target(scrollY); if (S.y !== undefined && Math.abs(T.y - S.y) > 1.7) for (const k of props) S[k] = T[k]; for (const k of props) S[k] = S[k] === undefined ? T[k] : damp(S[k], T[k], 7, dt);
  intro = Math.min(1, intro + dt / 1.5); const e = 1 - Math.pow(1 - intro, 4);
  if (Math.abs(S.y) > 1.75) { if (!asleep) { asleep = true; flat ? pen.clearRect(0, 0, 9999, 9999) : renderer.clear(); } return; } asleep = false;
  spin = damp(spin, wantSpin, 6, dt); if (!dragging) dragSpin = damp(dragSpin, Math.round(dragSpin / 6.283) * 6.283, 1.6, dt);
  if (flat) { if (shots.tanmay && shots.lid) paintFlat(); return; }
  const hw = HV * camera.aspect;
  can.position.set(S.x * hw, S.y * HV + Math.sin(tick * 1.3) * .012 + (1 - e) * 1.9, 0); can.scale.setScalar(S.s * 2 * HV); can.rotation.set(S.rx + pointer.y * .07, 0, S.rz + (1 - e) * .5);
  spinner.rotation.y = S.ry + spin + dragSpin + pointer.x * .22 - (1 - e) * 7;
  lid.position.set(S.lid * .22, .4 + S.lid * .42 + Math.sin(S.lid * 3.14) * .1, 0); lid.rotation.set(S.lid * .5, 0, -S.lid * 1.1);
  const mouth = new Vector3(0, .34, 0).applyEuler(can.rotation).multiplyScalar(can.scale.y).add(can.position);
  coinSeeds.forEach((c, i) => {
    const t = clamp((S.burst - c.delay) / (1 - c.delay), 0, 1), o = 1 - Math.pow(1 - t, 2);
    dummy.position.set(mouth.x + (Math.cos(c.a) < 0 && !small() ? .28 : 1) * Math.cos(c.a) * c.d * o * Math.min(1.25, hw) + can.rotation.z * -.6 * o, mouth.y + Math.sin(c.a) * c.d * .75 * o + c.up * Math.sin(t * 3.14) * .5, c.z * o);
    dummy.rotation.set(c.r + t * c.w * 2 + tick * .25, c.r, t * c.w + tick * .15); const s = t <= .02 ? 0 : c.s * Math.min(1, t * 5) * S.s * 1.9; dummy.scale.setScalar(s); dummy.updateMatrix(); coins.setMatrixAt(i, dummy.matrix);
  });
  coins.visible = S.burst > .02; coins.instanceMatrix.needsUpdate = true;
  renderer.render(scene, camera);
}

/* ------------------------------------------------ page motion */
const pointer = { x: 0, y: 0, cx: -999, cy: -999 };
addEventListener('pointermove', e => { pointer.x = e.clientX / innerWidth * 2 - 1; pointer.y = e.clientY / innerHeight * 2 - 1; pointer.cx = e.clientX; pointer.cy = e.clientY; }, { passive: true });
const say = $('.opening p'), words = [], letters = [], beats = $$('.beat'), stage = $('.brand'), long = $('.path'), rail = $('.rail'), roller = $('.roller'), jobs = $$('.job'), facts = $$('.label [data-n]');
function split() {
  const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w.trim()) return f.append(w); const s = document.createElement('span'); s.className = 'w'; s.textContent = w; words.push(s); f.append(s); }); c.replaceWith(f); } else if (c.classList?.contains('snap')) words.push(c); else walk(c); }); };
  walk(say);
  $$('.hero h1 span').forEach(s => { const t = s.textContent; s.textContent = ''; [...t].forEach(ch => { const i = document.createElement('i'); i.textContent = ch; s.append(i); letters.push({ el: i, v: 0 }); }); });
  $$('[data-rise]').forEach(h => { const t = h.textContent.trim().split(/\s+/); h.setAttribute('aria-label', h.textContent.trim()); h.innerHTML = t.map((w, i) => `<span class="mask" aria-hidden="true"><b style="--i:${i}">${w}</b></span>`).join(' '); });
}
let beat = -1, railX = 0;
const flavours = ['thai', 'cheese', 'periperi', 'methi'];
function update(dt) {
  const vh = innerHeight;
  // opening paragraph lights up word by word
  const r = say.getBoundingClientRect(), p = clamp((vh * .82 - r.top) / (r.height + vh * .3), 0, 1) * (words.length + 1); words.forEach((w, i) => w.classList.toggle('on', i < p));
  // name squeezes and stretches around the cursor
  if (scrollY < vh && !small()) letters.forEach(l => { const b = l.box ||= (() => { const q = l.el.getBoundingClientRect(); return [q.left + q.width / 2, q.top + scrollY + q.height / 2]; })(); const d = Math.hypot(pointer.cx - b[0], pointer.cy + scrollY - b[1]); l.v = damp(l.v, clamp(1 - d / 330, 0, 1), 8, dt); const st = 88 + l.v * 34; if (Math.abs(st - (l.st || 0)) > .3) { l.el.style.fontStretch = st + '%'; l.st = st; } });
  // Dikra in four beats
  const bp = clamp(-stage.getBoundingClientRect().top / (stage.offsetHeight - vh), 0, 1), near = stage.getBoundingClientRect().top < vh * .55, idx = Math.min(3, Math.floor(bp * 4));
  if (idx !== beat) { beat = idx; beats.forEach((b, i) => { b.classList.toggle('on', i === idx); b.classList.toggle('past', i < idx); b.inert = i !== idx; }); stage.dataset.flavour = flavours[idx]; }
  const inContact = $('.contact').getBoundingClientRect().top < vh * 1.4;
  wear(near && !inContact ? flavours[idx] : 'tanmay');
  // khakhra rolls along the timeline
  const lr = long.getBoundingClientRect(), lp = clamp(-lr.top / (long.offsetHeight - vh), 0, 1), max = rail.scrollWidth - root.clientWidth; railX = damp(railX, lp * max, 10, dt);
  if (lr.top < vh && lr.bottom > 0) { rail.style.transform = `translate3d(${-railX}px,0,0)`; const w = roller.offsetWidth, x = lerp(-w * .1, root.clientWidth - w * 1.15, max ? railX / max : 0); roller.style.transform = `translate3d(${x}px,0,0) rotate(${(railX + x) / (w / 2)}rad)`; }
  // work cards settle back as the next one lands on top
  if (!small()) jobs.forEach((j, i) => { const n = jobs[i + 1]; if (!n) return; const c = clamp(1 - (n.getBoundingClientRect().top - 90) / vh, 0, 1); j.firstElementChild.style.transform = `scale(${1 - c * .06}) rotate(${c * (i % 2 ? .8 : -.8)}deg)`; });
}
function countUp() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); const el = e.target, n = +el.dataset.n, pre = el.dataset.pre || '', post = el.dataset.post || '', t0 = performance.now(), dec = n % 1 ? 1 : 0; const f = now => { const k = Math.min(1, (now - t0) / 1300), v = n * (1 - Math.pow(1 - k, 4)); el.textContent = pre + (dec ? v.toFixed(1) : Math.round(v).toLocaleString('en-IN')) + post; if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }), { threshold: 1 });
  facts.forEach(f => io.observe(f));
}
function drags() {
  // spin the can by dragging it in the hero
  const zone = $('.hero .grab'); zone.addEventListener('pointerdown', e => { dragging = { x: e.clientX, s: dragSpin }; zone.setPointerCapture(e.pointerId); }); zone.addEventListener('pointermove', e => { if (dragging) dragSpin = dragging.s + (e.clientX - dragging.x) / 110; }); ['pointerup', 'pointercancel'].forEach(t => zone.addEventListener(t, () => dragging = null));
  zone.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); dragSpin += e.key === 'ArrowLeft' ? -1.05 : 1.05; dragging = {}; clearTimeout(zone.t); zone.t = setTimeout(() => dragging = null, 1500); } });
  // photos on the table can be moved about
  let z = 5; $$('.print').forEach(p => { let s; p.addEventListener('pointerdown', e => { if (small()) return; s = { x: e.clientX - (p.dx || 0), y: e.clientY - (p.dy || 0) }; p.setPointerCapture(e.pointerId); p.style.zIndex = ++z; p.classList.add('held'); e.preventDefault(); }); p.addEventListener('pointermove', e => { if (!s) return; p.dx = e.clientX - s.x; p.dy = e.clientY - s.y; p.style.translate = `${p.dx}px ${p.dy}px`; }); ['pointerup', 'pointercancel'].forEach(t => p.addEventListener(t, () => { s = null; p.classList.remove('held'); })); });
}

async function start() {
  if (roller) { const k = khakhra(400); k.setAttribute('aria-hidden', 'true'); roller.append(k); }
  if (calm) return;                                   // people who prefer less motion get the still version
  let gl = false; try { gl = !params.has('flat') && !!document.createElement('canvas').getContext('webgl2'); } catch {}
  root.classList.add('motion'); split(); countUp(); drags();
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('seen'), io.unobserve(e.target))), { rootMargin: '0px 0px -14%' }); $$('[data-rise],[data-seen]').forEach(e => io.observe(e));
  const size = () => { long.style.height = rail.scrollWidth - root.clientWidth + innerHeight + 'px'; letters.forEach(l => l.box = null); };
  size();
  seedCoins();
  try { gl ? await build().catch(e => { console.warn(e); return buildFlat(); }) : await buildFlat(); } catch (err) { console.warn('3D can unavailable', err); root.classList.add('no-can'); track = []; const loop = n => { requestAnimationFrame(loop); update(Math.min(.05, (n - last) / 1000)); last = n; }; requestAnimationFrame(loop); return; }
  root.classList.add('can-ready');
  let w = innerWidth; addEventListener('resize', () => { if (small() && innerWidth === w) return; w = innerWidth; size(); resize(); }); new ResizeObserver(() => track.length && keys()).observe(document.body); addEventListener('load', () => { size(); keys(); });
  last = performance.now(); requestAnimationFrame(frame);
}
document.fonts.ready.then(start);
