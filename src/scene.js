// Cena 3D da página inicial. Depois de alterar: npm install && npm run build
import {
  ACESFilmicToneMapping, CanvasTexture, CylinderGeometry, DirectionalLight, DoubleSide, Group, InstancedMesh,
  Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, PCFShadowMap, PMREMGenerator, PerspectiveCamera,
  PlaneGeometry, SRGBColorSpace, Scene, TextureLoader, TorusGeometry, Vector3, WebGLRenderer
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const FOV = 32, TAN = Math.tan((FOV * Math.PI) / 360);
const SCREEN_W = 3.0, SCREEN_H = 1.875, TILT = 0.3;
const TEX_W = 1600, TEX_H = 1000;
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (v) => Math.min(1, Math.max(0, v));
const smooth = (t) => t * t * t * (t * (t * 6 - 15) + 10);

export async function createScene(canvas, { avatar, shots, reduced }) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 60);
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  pmrem.dispose();

  const sun = new DirectionalLight(0xffffff, 1.7);
  sun.position.set(-4, 7, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 6;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 5, bottom: -5, near: 1, far: 20 });
  scene.add(sun);

  const std = (color, roughness, metalness = 0, extra) => new MeshStandardMaterial({ color, roughness, metalness, ...extra });
  const steel = std(0xc3c8c6, 0.32, 0.9), dark = std(0x0b0d0c, 0.9, 0, { envMapIntensity: 0.5 }), white = std(0xdfe6e2, 0.6), paper = std(0xf6f4ec, 0.9);
  const add = (parent, geometry, material, x = 0, y = 0, z = 0, shadow = true) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = shadow;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  /* secretária */
  add(scene, new RoundedBoxGeometry(9.4, 0.14, 3.7, 3, 0.04), white, 0, -0.07, -0.1);
  add(scene, new RoundedBoxGeometry(9.1, 0.16, 0.1, 2, 0.02), steel, 0, -0.22, 1.6);
  for (const x of [-4.45, 4.45]) for (const z of [-1.75, 1.6]) add(scene, new RoundedBoxGeometry(0.12, 4, 0.12, 2, 0.02), steel, x, -2.14, z);

  /* portátil: a tampa fica virada para o visitante, o ecrã para o avatar */
  const laptop = new Group();
  laptop.position.set(0, 0, 0.75);
  scene.add(laptop);
  add(laptop, new RoundedBoxGeometry(3.24, 0.1, 2.2, 4, 0.045), steel, 0, 0.06, -1.1);
  add(laptop, new PlaneGeometry(2.82, 0.92), std(0x7d8481, 0.5, 0.6), 0, 0.1125, -0.72, false).rotation.x = -Math.PI / 2;
  add(laptop, new PlaneGeometry(1.05, 0.66), std(0xb2b8b5, 0.3, 0.7), 0, 0.1125, -1.66, false).rotation.x = -Math.PI / 2;
  const cols = 14, rows = 5;
  const keys = new InstancedMesh(new RoundedBoxGeometry(0.168, 0.024, 0.146, 1, 0.01), dark, cols * rows);
  const m = new Matrix4();
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) keys.setMatrixAt(r * cols + c, m.makeTranslation((c - (cols - 1) / 2) * 0.196, 0.124, -0.36 - r * 0.176));
  laptop.add(keys);

  const lid = new Group();
  lid.position.set(0, 0.1, 0);
  lid.rotation.x = TILT;
  laptop.add(lid);
  add(lid, new RoundedBoxGeometry(3.24, 2.12, 0.07, 4, 0.03), steel, 0, 1.06, 0);
  add(lid, new PlaneGeometry(3.16, 2.04), std(0x050706, 0.35), 0, 1.06, -0.037, false).rotation.y = Math.PI;

  const label = document.createElement('canvas');
  label.width = label.height = 256;
  const lx = label.getContext('2d');
  lx.font = '190px Anton, Impact, sans-serif';
  lx.textAlign = 'center';
  lx.textBaseline = 'middle';
  lx.fillStyle = '#fff';
  lx.fillText('PS', 128, 136);
  const labelTexture = new CanvasTexture(label);
  add(lid, new PlaneGeometry(0.62, 0.62), std(0x39403d, 0.4, 0.3, { alphaMap: labelTexture, transparent: true }), 0, 1.06, 0.0365, false);

  /* ecrã */
  const board = document.createElement('canvas');
  board.width = TEX_W;
  board.height = TEX_H;
  const ctx = board.getContext('2d');
  const screenTexture = new CanvasTexture(board);
  screenTexture.colorSpace = SRGBColorSpace;
  screenTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const display = add(lid, new PlaneGeometry(SCREEN_W, SCREEN_H), new MeshBasicMaterial({ map: screenTexture, toneMapped: false }), 0, 1.08, -0.039, false);
  display.rotation.y = Math.PI;

  /* objetos da mesa */
  const mug = new Group();
  mug.position.set(-3.55, 0, 0.75);
  add(mug, new CylinderGeometry(0.25, 0.22, 0.52, 40, 1, true), std(0xffffff, 0.35, 0, { side: DoubleSide }), 0, 0.26, 0);
  add(mug, new CylinderGeometry(0.225, 0.225, 0.02, 32), std(0x2b1710, 0.25), 0, 0.42, 0, false);
  add(mug, new TorusGeometry(0.14, 0.035, 12, 28), std(0xffffff, 0.35), -0.27, 0.27, 0);
  scene.add(mug);
  const stack = new Group();
  stack.position.set(-2.45, 0, 0.2);
  [[0, paper], [0.09, dark], [0.18, paper], [0.27, std(0x1a5a40, 0.7)]].forEach(([y, material], i) => {
    add(stack, new RoundedBoxGeometry(1.05, 0.08, 1.35, 2, 0.015), material, 0, y + 0.045, 0).rotation.y = [0.12, -0.06, 0.2, 0.03][i];
  });
  scene.add(stack);

  /* avatar */
  const loader = new TextureLoader();
  const face = await loader.loadAsync(avatar);
  face.colorSpace = SRGBColorSpace;
  face.anisotropy = 4;
  const portrait = new Mesh(new PlaneGeometry(4.5, 4.5), new MeshBasicMaterial({ map: face, transparent: true, toneMapped: false, depthWrite: false }));
  portrait.position.set(0, 3.12, -2);
  scene.add(portrait);

  /* imagens dos projetos no ecrã, carregadas quando são precisas */
  const cache = new Map();
  const load = (i) => {
    const key = (i + shots.length) % shots.length;
    if (!cache.has(key)) {
      const image = new Image();
      image.src = shots[key];
      cache.set(key, image.decode().then(() => image, () => null));
    }
    return cache.get(key);
  };
  const paint = (image, alpha = 1, shift = 0) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#0a1511';
    ctx.fillRect(0, 0, TEX_W, TEX_H);
    if (image) {
      const s = Math.min(TEX_W / image.width, TEX_H / image.height);
      ctx.drawImage(image, (TEX_W - image.width * s) / 2 + shift, (TEX_H - image.height * s) / 2, image.width * s, image.height * s);
    }
    ctx.restore();
    screenTexture.needsUpdate = true;
  };
  let shown = await load(0), showToken = 0;
  paint(shown);

  /* câmara */
  let W = 1, H = 1, target = null, progress = 0;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const look = new Vector3(), centre = new Vector3();
  scene.updateMatrixWorld(true);
  display.getWorldPosition(centre);

  const render = () => {
    const t = progress, portraitView = W / H < 0.9;
    // chegada: ecrã de frente, encaixado no retângulo que a página reservou
    const fit = target || { x: W * 0.15, y: H * 0.15, w: W * 0.7, h: H * 0.7 };
    const px = Math.min(fit.w, fit.h * (SCREEN_W / SCREEN_H));
    const endR = (SCREEN_W * H) / (2 * TAN * px);
    // partida: avatar e secretária
    const startR = portraitView ? Math.max(10, 4.1 / (2 * TAN * (W / H))) : 10.2;
    const angle = Math.PI * t;
    const radius = mix(startR, endR, t) + Math.sin(Math.PI * t) * 0.6;
    const pitch = mix(0.07, TILT, t) + Math.sin(Math.PI * t) * 0.16;
    look.set(0, mix(2.05, centre.y, t), mix(0, centre.z, t));
    const calm = 1 - t;
    const a = angle + pointer.x * 0.07 * calm;
    const p = pitch + pointer.y * 0.03 * calm;
    camera.position.set(look.x + Math.sin(a) * Math.cos(p) * radius, look.y + Math.sin(p) * radius, look.z + Math.cos(a) * Math.cos(p) * radius);
    camera.lookAt(look);
    const startY = portraitView ? H * 0.17 : H * 0.045;
    camera.setViewOffset(W, H, mix(0, W / 2 - (fit.x + fit.w / 2), t), mix(-startY, H / 2 - (fit.y + fit.h / 2), t), W, H);
    portrait.material.opacity = clamp(1 - t / 0.3);
    portrait.visible = t < 0.3;
    portrait.quaternion.copy(camera.quaternion);
    renderer.render(scene, camera);
  };

  let queued = 0;
  const invalidate = () => { if (!queued) queued = requestAnimationFrame(() => { queued = 0; render(); }); };
  const animate = (duration, step) => new Promise((done) => {
    if (reduced()) { step(1); render(); done(); return; }
    let start;
    const tick = (now) => {
      start ??= now;
      const t = clamp((now - start) / duration);
      step(t);
      render();
      if (t < 1) requestAnimationFrame(tick); else done();
    };
    requestAnimationFrame(tick);
  });

  const drift = () => {
    pointer.x += (pointer.tx - pointer.x) * 0.08;
    pointer.y += (pointer.ty - pointer.y) * 0.08;
    invalidate();
    drifting = progress === 0 && Math.abs(pointer.tx - pointer.x) + Math.abs(pointer.ty - pointer.y) > 0.002;
    if (drifting) requestAnimationFrame(drift);
  };
  let drifting = false;

  return {
    layout(width, height, rect) {
      W = width; H = height; target = rect;
      renderer.setSize(W, H, false);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      render();
    },
    pointer(x, y) {
      if (progress !== 0 || reduced()) return;
      pointer.tx = x; pointer.ty = y;
      if (!drifting) { drifting = true; requestAnimationFrame(drift); }
    },
    dive() { load(1); return animate(2100, (t) => { progress = smooth(t); }); },
    back() { return animate(1500, (t) => { progress = 1 - smooth(t); }); },
    async show(i, direction = 1) {
      const token = ++showToken;
      const next = await load(i);
      if (token !== showToken) return;
      load(i + 1);
      const previous = shown;
      shown = next;
      await animate(480, (t) => {
        if (token !== showToken) return;
        const e = 1 - (1 - t) ** 3;
        paint(previous);
        paint(next, e, (1 - e) * 120 * direction);
      });
    }
  };
}
