/**
 * Live machining of the LC-40 lens cell in three.js. Original code for this site.
 *
 * The stock is a heightfield (one height per grid cell, in mm). Playing the program walks the
 * toolpath and stamps the cutter's footprint into the heights, so the part really is cut by the
 * moves in ../../lib/toolpath.ts: what you see is the program. Only the rows that changed are
 * re-uploaded to the GPU each frame. Chips are an instanced mesh with a little physics.
 *
 * Loaded with import() from machining-hero.tsx, so three.js only downloads on this page.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { HDRLoader } from "three/examples/jsm/loaders/HDRLoader.js";
import { flatten, PROGRAM, SAFE_Z, STOCK, type Segment } from "../../lib/toolpath";

export type Readout = {
  x: number;
  y: number;
  z: number;
  op: number;
  progress: number;
  /** Real machine time elapsed, seconds. */
  machineSeconds: number;
  done: boolean;
  spinning: boolean;
};

export type SceneOptions = {
  reduced: boolean;
  /** Seconds of screen time for the whole program. */
  playSeconds?: number;
  onReadout?: (r: Readout) => void;
  onFirstFrame?: () => void;
  onDone?: () => void;
  /** Equirectangular .hdr for reflections; the built-in room light is used until it loads. */
  hdr?: string;
};

const BOTTOM = -STOCK.depth;
const HALF = STOCK.size / 2;

/* ------------------------------------------------------------------------------------------ */
/* Heightfield                                                                                 */
/* ------------------------------------------------------------------------------------------ */

class Heightfield {
  readonly n: number;
  readonly cell: number;
  readonly h: Float32Array;
  readonly shade: Float32Array;
  dirtyMin = Infinity;
  dirtyMax = -Infinity;

  constructor(n: number) {
    this.n = n;
    this.cell = STOCK.size / (n - 1);
    this.h = new Float32Array(n * n);
    this.shade = new Float32Array(n * n);
    this.reset();
  }

  reset() {
    this.h.fill(0);
    // Mill-finish stock: dull, with a faint rolling-direction streak.
    for (let j = 0; j < this.n; j++) {
      for (let i = 0; i < this.n; i++) {
        this.shade[j * this.n + i] = 0.46 + 0.035 * Math.sin(j * 0.9 + Math.sin(i * 0.05) * 3);
      }
    }
    this.dirtyMin = 0;
    this.dirtyMax = this.n - 1;
  }

  /** Flat-bottomed cutter of radius r at part coords (cx, cy), bottom at z. Returns mm³ removed. */
  stamp(cx: number, cy: number, z: number, r: number) {
    const { n, cell, h, shade } = this;
    const aa = cell * 2.4;
    const reach = r + aa;
    const i0 = Math.max(0, Math.floor((cx - reach + HALF) / cell));
    const i1 = Math.min(n - 1, Math.ceil((cx + reach + HALF) / cell));
    const j0 = Math.max(0, Math.floor((cy - reach + HALF) / cell));
    const j1 = Math.min(n - 1, Math.ceil((cy + reach + HALF) / cell));
    if (i0 > i1 || j0 > j1) return 0;
    let removed = 0;
    for (let j = j0; j <= j1; j++) {
      const py = -HALF + j * cell - cy;
      for (let i = i0; i <= i1; i++) {
        const px = -HALF + i * cell - cx;
        const d = Math.sqrt(px * px + py * py);
        if (d > reach) continue;
        const k = j * n + i;
        const cur = h[k]!;
        if (cur <= z + 1e-4) continue;
        const target = d <= r ? z : z + (cur - z) * ((d - r) / aa);
        if (target < cur) {
          removed += (cur - target) * cell * cell;
          h[k] = target;
          if (d <= r) {
            // Fresh cut: bright, with the faint rings an end mill leaves.
            shade[k] = 0.8 + 0.06 * Math.cos(d * 2.4) - Math.min(0.12, -target * 0.004);
          }
        }
      }
    }
    if (removed > 0) {
      this.dirtyMin = Math.min(this.dirtyMin, j0);
      this.dirtyMax = Math.max(this.dirtyMax, j1);
    }
    return removed;
  }

  heightAt(x: number, y: number) {
    const i = Math.round((x + HALF) / this.cell);
    const j = Math.round((y + HALF) / this.cell);
    if (i < 0 || j < 0 || i >= this.n || j >= this.n) return null;
    return this.h[j * this.n + i]!;
  }
}

/** Grid mesh for the top surface plus four wall strips, kept in step with a Heightfield. */
class StockMesh {
  readonly group = new THREE.Group();
  private top: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  private walls: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  private hf: Heightfield;

  constructor(hf: Heightfield, material: THREE.MeshStandardMaterial) {
    this.hf = hf;
    const { n, cell } = hf;
    const pos = new Float32Array(n * n * 3);
    const nor = new Float32Array(n * n * 3);
    const col = new Float32Array(n * n * 3);
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const k = (j * n + i) * 3;
        pos[k] = -HALF + i * cell;
        pos[k + 1] = 0;
        pos[k + 2] = HALF - j * cell; // part +Y points away from the camera (three −Z)
        nor[k + 1] = 1;
      }
    }
    const idx = new Uint32Array((n - 1) * (n - 1) * 6);
    let p = 0;
    for (let j = 0; j < n - 1; j++) {
      for (let i = 0; i < n - 1; i++) {
        const a = j * n + i;
        const b = a + 1;
        const c = a + n;
        const d = c + 1;
        idx[p++] = a;
        idx[p++] = b;
        idx[p++] = c;
        idx[p++] = b;
        idx[p++] = d;
        idx[p++] = c;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("normal", new THREE.BufferAttribute(nor, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3).setUsage(THREE.DynamicDrawUsage));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, -10, 0), 60);
    this.top = new THREE.Mesh(g, material);
    this.top.castShadow = true;
    this.top.receiveShadow = true;

    // Walls: 4 sides × n columns × 2 rows.
    const wpos = new Float32Array(4 * n * 2 * 3);
    const wnor = new Float32Array(4 * n * 2 * 3);
    const widx: number[] = [];
    const sides = [
      { nx: 0, nz: 1 }, // front (part y = −HALF)
      { nx: 1, nz: 0 }, // right
      { nx: 0, nz: -1 }, // back
      { nx: -1, nz: 0 }, // left
    ];
    sides.forEach((s, si) => {
      for (let t = 0; t < n; t++) {
        for (let row = 0; row < 2; row++) {
          const v = (si * n * 2 + t * 2 + row) * 3;
          wnor[v] = s.nx;
          wnor[v + 2] = s.nz;
        }
        if (t < n - 1) {
          const a = si * n * 2 + t * 2;
          // Wind so the outside faces the viewer.
          if (si === 0 || si === 1) widx.push(a, a + 2, a + 1, a + 2, a + 3, a + 1);
          else widx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3);
        }
      }
    });
    const wg = new THREE.BufferGeometry();
    wg.setAttribute(
      "position",
      new THREE.BufferAttribute(wpos, 3).setUsage(THREE.DynamicDrawUsage),
    );
    wg.setAttribute("normal", new THREE.BufferAttribute(wnor, 3));
    wg.setIndex(widx);
    wg.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, -10, 0), 60);
    const wallMat = material.clone();
    wallMat.vertexColors = false;
    wallMat.color.setScalar(0.42);
    wallMat.side = THREE.DoubleSide;
    this.walls = new THREE.Mesh(wg, wallMat);
    this.walls.castShadow = true;
    this.walls.receiveShadow = true;

    this.group.add(this.top, this.walls);
    this.sync(true);
  }

  /** Push changed rows to the GPU. */
  sync(all = false) {
    const hf = this.hf;
    const { n, h, shade, cell } = hf;
    if (!all && hf.dirtyMin > hf.dirtyMax) return;
    const r0 = all ? 0 : Math.max(0, hf.dirtyMin - 1);
    const r1 = all ? n - 1 : Math.min(n - 1, hf.dirtyMax + 1);
    const g = this.top.geometry;
    const pos = g.attributes.position as THREE.BufferAttribute;
    const nor = g.attributes.normal as THREE.BufferAttribute;
    const col = g.attributes.color as THREE.BufferAttribute;
    const P = pos.array as Float32Array;
    const N = nor.array as Float32Array;
    const C = col.array as Float32Array;
    const H = (i: number, j: number) =>
      h[Math.min(n - 1, Math.max(0, j)) * n + Math.min(n - 1, Math.max(0, i))]!;
    for (let j = r0; j <= r1; j++) {
      for (let i = 0; i < n; i++) {
        const k = j * n + i;
        const v = k * 3;
        P[v + 1] = h[k]!;
        // Sobel gradient: smooths the stair-steps a heightfield leaves on steep round walls.
        // On walls, sample two and three cells out as well, so neighbouring columns agree.
        const sobel = (o: number) => [
          H(i - o, j - o) +
            2 * H(i - o, j) +
            H(i - o, j + o) -
            (H(i + o, j - o) + 2 * H(i + o, j) + H(i + o, j + o)),
          8 * cell * o,
          H(i - o, j + o) +
            2 * H(i, j + o) +
            H(i + o, j + o) -
            (H(i - o, j - o) + 2 * H(i, j - o) + H(i + o, j - o)),
        ];
        let [nx, ny, nz] = sobel(1) as [number, number, number];
        if (Math.abs(nx) + Math.abs(nz) > ny * 2) {
          const b2 = sobel(2);
          const b3 = sobel(3);
          // Keep the direction of the wider samples, the steepness of the near one.
          const dx = b2[0]! + b3[0]!;
          const dz = b2[2]! + b3[2]!;
          const mag = Math.hypot(nx, nz) / (Math.hypot(dx, dz) || 1);
          nx = dx * mag;
          nz = dz * mag;
        }
        const len = Math.hypot(nx, ny, nz);
        nx /= len;
        ny /= len;
        nz /= len;
        N[v] = nx;
        N[v + 1] = ny;
        N[v + 2] = -nz;
        const s = shade[k]!;
        // Steep faces read as fresh wall cuts: a touch brighter and cooler.
        const wall = 1 - ny;
        C[v] = s + wall * 0.05;
        C[v + 1] = s + wall * 0.06;
        C[v + 2] = s + wall * 0.08;
      }
    }
    const first = r0 * n * 3;
    const count = (r1 - r0 + 1) * n * 3;
    for (const a of [pos, nor, col]) {
      a.clearUpdateRanges();
      a.addUpdateRange(first, count);
      a.needsUpdate = true;
    }
    this.syncWalls();
    hf.dirtyMin = Infinity;
    hf.dirtyMax = -Infinity;
  }

  private syncWalls() {
    const { n, h, cell } = this.hf;
    const wpos = this.walls.geometry.attributes.position as THREE.BufferAttribute;
    const W = wpos.array as Float32Array;
    for (let t = 0; t < n; t++) {
      const edge = [
        { i: t, j: 0 },
        { i: n - 1, j: t },
        { i: n - 1 - t, j: n - 1 },
        { i: 0, j: n - 1 - t },
      ];
      edge.forEach((e, si) => {
        const x = -HALF + e.i * cell;
        const z = HALF - e.j * cell;
        const top = h[e.j * n + e.i]!;
        const v = (si * n * 2 + t * 2) * 3;
        W[v] = x;
        W[v + 1] = top;
        W[v + 2] = z;
        W[v + 3] = x;
        W[v + 4] = BOTTOM;
        W[v + 5] = z;
      });
    }
    wpos.needsUpdate = true;
  }

  dispose() {
    this.top.geometry.dispose();
    this.walls.geometry.dispose();
    this.walls.material.dispose();
  }
}

/* ------------------------------------------------------------------------------------------ */
/* Chips                                                                                       */
/* ------------------------------------------------------------------------------------------ */

const CHIPS = 420;

class Chips {
  readonly mesh: THREE.InstancedMesh;
  private p = new Float32Array(CHIPS * 3);
  private v = new Float32Array(CHIPS * 3);
  private r = new Float32Array(CHIPS * 3);
  private w = new Float32Array(CHIPS * 3);
  private age = new Float32Array(CHIPS).fill(Infinity);
  private resting = new Uint8Array(CHIPS);
  private next = 0;
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private e = new THREE.Euler();
  private s = new THREE.Vector3();
  private t = new THREE.Vector3();

  constructor(material: THREE.Material) {
    const g = new THREE.TorusGeometry(0.75, 0.16, 4, 10, Math.PI * 1.35);
    this.mesh = new THREE.InstancedMesh(g, material, CHIPS);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    this.clear();
  }

  clear() {
    this.age.fill(Infinity);
    this.m.makeScale(0, 0, 0);
    for (let i = 0; i < CHIPS; i++) this.mesh.setMatrixAt(i, this.m);
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  /** Throw a chip off the cutter edge at part coords (x, y, z), spinning clockwise. */
  spawn(x: number, y: number, z: number, r: number) {
    const i = this.next;
    this.next = (this.next + 1) % CHIPS;
    const a = Math.random() * Math.PI * 2;
    const ex = x + Math.cos(a) * r;
    const ey = y + Math.sin(a) * r;
    const speed = 70 + Math.random() * 110;
    // Tangent to a clockwise-turning cutter (seen from above), plus a kick upwards.
    const tx = Math.sin(a);
    const ty = -Math.cos(a);
    const k = i * 3;
    this.p[k] = ex;
    this.p[k + 1] = z + 0.6;
    this.p[k + 2] = -ey;
    this.v[k] = (tx * 0.85 + Math.cos(a) * 0.3) * speed;
    this.v[k + 1] = 60 + Math.random() * 140;
    this.v[k + 2] = -(ty * 0.85 + Math.sin(a) * 0.3) * speed;
    for (let c = 0; c < 3; c++) {
      this.r[k + c] = Math.random() * Math.PI * 2;
      this.w[k + c] = (Math.random() - 0.5) * 40;
    }
    this.age[i] = 0;
    this.resting[i] = 0;
  }

  step(dt: number, hf: Heightfield) {
    const G = 2600; // mm/s², exaggerated so chips read at this scale
    let any = false;
    for (let i = 0; i < CHIPS; i++) {
      const a = this.age[i]!;
      if (a === Infinity) continue;
      any = true;
      const k = i * 3;
      const age = a + dt;
      this.age[i] = age;
      if (!this.resting[i]) {
        this.v[k + 1]! -= G * dt;
        this.p[k]! += this.v[k]! * dt;
        this.p[k + 1]! += this.v[k + 1]! * dt;
        this.p[k + 2]! += this.v[k + 2]! * dt;
        for (let c = 0; c < 3; c++) this.r[k + c]! += this.w[k + c]! * dt;
        const ground = hf.heightAt(this.p[k]!, -this.p[k + 2]!) ?? BOTTOM - 30;
        if (this.p[k + 1]! < ground + 0.2) {
          this.p[k + 1] = ground + 0.2;
          if (Math.abs(this.v[k + 1]!) < 60) {
            this.resting[i] = 1;
          } else {
            this.v[k + 1] = -this.v[k + 1]! * 0.28;
            this.v[k]! *= 0.5;
            this.v[k + 2]! *= 0.5;
            for (let c = 0; c < 3; c++) this.w[k + c]! *= 0.5;
          }
        }
      }
      const life = 9;
      const scale = age > life ? Math.max(0, 1 - (age - life) * 2) : Math.min(1, age * 12);
      if (scale <= 0) {
        this.age[i] = Infinity;
        this.m.makeScale(0, 0, 0);
      } else {
        this.e.set(this.r[k]!, this.r[k + 1]!, this.r[k + 2]!);
        this.q.setFromEuler(this.e);
        this.t.set(this.p[k]!, this.p[k + 1]!, this.p[k + 2]!);
        this.s.setScalar(scale);
        this.m.compose(this.t, this.q, this.s);
      }
      this.mesh.setMatrixAt(i, this.m);
    }
    if (any) this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/* ------------------------------------------------------------------------------------------ */
/* Machine bits: cutter, holder, vise, table                                                   */
/* ------------------------------------------------------------------------------------------ */

function fluteTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 256;
  const x = c.getContext("2d")!;
  const g = x.createLinearGradient(0, 0, 128, 0);
  g.addColorStop(0, "#6f757a");
  g.addColorStop(0.5, "#a9afb4");
  g.addColorStop(1, "#6f757a");
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 256);
  // Four helical flutes at 30°: a dark gullet with a bright cutting edge beside it. Each line
  // drifts one flute pitch (32 px) over the tile height, so the texture wraps without a seam.
  for (let i = -2; i < 6; i++) {
    const x0 = i * 32;
    x.strokeStyle = "rgba(20,23,26,0.8)";
    x.lineWidth = 11;
    x.beginPath();
    x.moveTo(x0, -2);
    x.lineTo(x0 + 32, 258);
    x.stroke();
    x.strokeStyle = "rgba(235,240,244,0.6)";
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(x0 + 8, -2);
    x.lineTo(x0 + 40, 258);
    x.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1, 1);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function tableTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const x = c.getContext("2d")!;
  x.fillStyle = "#3a3f43";
  x.fillRect(0, 0, 512, 512);
  // T-slots
  for (let i = 0; i < 4; i++) {
    const y = 40 + i * 128;
    x.fillStyle = "#15181a";
    x.fillRect(0, y, 512, 30);
    x.fillStyle = "#4b5156";
    x.fillRect(0, y - 3, 512, 3);
  }
  // Ground finish
  for (let i = 0; i < 2600; i++) {
    x.fillStyle = `rgba(255,255,255,${Math.random() * 0.035})`;
    x.fillRect(Math.random() * 512, Math.random() * 512, Math.random() * 30, 1);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function buildTool() {
  const group = new THREE.Group();
  const steel = new THREE.MeshStandardMaterial({ color: 0x9aa0a5, metalness: 1, roughness: 0.28 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x2b2f33, metalness: 0.8, roughness: 0.45 });
  const flutes = fluteTexture();
  const carbide = new THREE.MeshStandardMaterial({
    map: flutes,
    metalness: 1,
    roughness: 0.32,
  });

  // T1: Ø10 end mill, 18 mm of flutes.
  const endmill = new THREE.Group();
  const fl = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 18, 32, 1), carbide);
  fl.position.y = 9;
  const shank = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 22, 32), steel);
  shank.position.y = 29;
  endmill.add(fl, shank);

  // T2: Ø1.6 drill with a 118° point.
  const drill = new THREE.Group();
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.8, 0.5, 16), carbide);
  tip.rotation.x = Math.PI;
  tip.position.y = 0.25;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 14, 16), carbide);
  body.position.y = 7.5;
  const dshank = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 0.8, 4, 16), steel);
  dshank.position.y = 16.5;
  const dshank2 = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 22, 16), steel);
  dshank2.position.y = 29.5;
  drill.add(tip, body, dshank, dshank2);
  drill.visible = false;

  const spinning = new THREE.Group();
  spinning.add(endmill, drill);

  // Holder: collet nut, holder body, spindle nose. Positioned relative to the tool tip.
  const nut = new THREE.Mesh(new THREE.CylinderGeometry(11, 11, 9, 6), steel);
  nut.position.y = 44;
  const holder = new THREE.Mesh(new THREE.CylinderGeometry(14, 11, 26, 40), dark);
  holder.position.y = 61.5;
  const flange = new THREE.Mesh(new THREE.CylinderGeometry(22, 22, 8, 40), dark);
  flange.position.y = 78;
  const nose = new THREE.Mesh(new THREE.CylinderGeometry(34, 30, 70, 48), dark);
  nose.position.y = 117;
  // A ring of work lights in the spindle nose.
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(26, 1.2, 8, 48),
    new THREE.MeshBasicMaterial({ color: 0xf6f2e6 }),
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 82;
  group.add(spinning, nut, holder, flange, nose, ring);
  group.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true;
  });
  ring.castShadow = false;

  const light = new THREE.SpotLight(0xfff3dc, 900, 260, 0.62, 0.7, 1.3);
  light.position.set(0, 80, 0);
  light.target.position.set(0, -40, 0);
  group.add(light, light.target);

  return {
    group,
    spinning,
    endmill,
    drill,
    dispose() {
      flutes.dispose();
      steel.dispose();
      dark.dispose();
      carbide.dispose();
    },
  };
}

function buildFixture() {
  const group = new THREE.Group();
  const vise = new THREE.MeshStandardMaterial({ color: 0x23272a, metalness: 0.6, roughness: 0.5 });
  const jawMat = new THREE.MeshStandardMaterial({
    color: 0x5d6368,
    metalness: 0.9,
    roughness: 0.35,
  });
  const tableMap = tableTexture();
  const table = new THREE.MeshStandardMaterial({
    map: tableMap,
    metalness: 0.75,
    roughness: 0.42,
  });
  const jawTop = -16.4;
  for (const sx of [-1, 1]) {
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(12, jawTop - BOTTOM + 14, 78), jawMat);
    jaw.position.set(sx * (HALF + 6), (jawTop + BOTTOM - 14) / 2, 0);
    const body = new THREE.Mesh(new THREE.BoxGeometry(22, 30, 92), vise);
    body.position.set(sx * (HALF + 19), BOTTOM - 1, 0);
    group.add(jaw, body);
  }
  const base = new THREE.Mesh(new THREE.BoxGeometry(150, 16, 96), vise);
  base.position.y = BOTTOM - 22;
  const bed = new THREE.Mesh(new THREE.BoxGeometry(520, 20, 300), table);
  bed.position.y = BOTTOM - 40;
  group.add(base, bed);
  group.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) {
      (o as THREE.Mesh).castShadow = true;
      (o as THREE.Mesh).receiveShadow = true;
    }
  });
  return {
    group,
    dispose() {
      vise.dispose();
      jawMat.dispose();
      table.dispose();
      tableMap.dispose();
    },
  };
}

/* ------------------------------------------------------------------------------------------ */
/* The scene                                                                                   */
/* ------------------------------------------------------------------------------------------ */

export function createMachiningScene(canvas: HTMLCanvasElement, opts: SceneOptions) {
  const small = Math.min(window.innerWidth, window.innerHeight) < 700;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.5;
  let disposed = false;
  if (opts.hdr) {
    new HDRLoader().load(opts.hdr, (hdr) => {
      if (disposed) return hdr.dispose();
      const next = pmrem.fromEquirectangular(hdr).texture;
      hdr.dispose();
      envTex.dispose();
      envTex = next;
      scene.environment = next;
      scene.environmentIntensity = 0.95;
      scene.environmentRotation.set(0, 1.2, 0);
      if (!running) frame(performance.now());
    });
  }
  scene.fog = new THREE.Fog(0x15191c, 260, 560);

  const camera = new THREE.PerspectiveCamera(28, 1, 1, 2000);

  // Lights: a cool key from upper left (the enclosure window), a blue rim, the spindle lights.
  const key = new THREE.DirectionalLight(0xe9f0ff, 1.5);
  key.position.set(-70, 150, 60);
  key.castShadow = true;
  key.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  const sc = key.shadow.camera;
  sc.left = -75;
  sc.right = 75;
  sc.top = 75;
  sc.bottom = -75;
  sc.near = 40;
  sc.far = 400;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.25;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x4f6fe0, 0.9);
  rim.position.set(90, 40, -120);
  scene.add(rim);
  scene.add(new THREE.HemisphereLight(0xc9d3dc, 0x111315, 0.35));

  const hf = new Heightfield(small ? 224 : 320);
  const stockMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    metalness: 0.85,
    roughness: 0.42,
  });
  const stock = new StockMesh(hf, stockMat);
  scene.add(stock.group);

  const chipMat = new THREE.MeshStandardMaterial({
    color: 0xdfe3e6,
    metalness: 1,
    roughness: 0.22,
  });
  const chips = new Chips(chipMat);
  scene.add(chips.mesh);

  const fixture = buildFixture();
  scene.add(fixture.group);

  const tool = buildTool();
  scene.add(tool.group);

  /* Playback state ------------------------------------------------------------------------ */

  const { segments, total } = flatten(PROGRAM);
  const playSeconds = opts.playSeconds ?? 26;
  const speed = total / playSeconds;
  let t = 0; // machine seconds
  let seg = 0;
  let last = { x: 0, y: 0, z: SAFE_Z + 30 };
  let done = false;
  let finishedAt = 0;
  let chipBudget = 0;

  function toolAt(s: Segment, time: number) {
    const k = s.seconds > 0 ? Math.min(1, Math.max(0, (time - s.at) / s.seconds)) : 1;
    return {
      x: s.from.x + (s.to.x - s.from.x) * k,
      y: s.from.y + (s.to.y - s.from.y) * k,
      z: s.from.z + (s.to.z - s.from.z) * k,
    };
  }

  function carve(from: { x: number; y: number; z: number }, to: typeof from, r: number) {
    const d = Math.hypot(to.x - from.x, to.y - from.y);
    const steps = Math.max(1, Math.ceil(d / (hf.cell * 0.6)));
    let removed = 0;
    for (let i = 1; i <= steps; i++) {
      const k = i / steps;
      removed += hf.stamp(
        from.x + (to.x - from.x) * k,
        from.y + (to.y - from.y) * k,
        from.z + (to.z - from.z) * k,
        r,
      );
    }
    return removed;
  }

  function advance(dtMachine: number) {
    const end = Math.min(total, t + dtMachine);
    let removed = 0;
    while (seg < segments.length) {
      const s = segments[seg]!;
      const r = PROGRAM[s.op]!.tool.radius;
      if (s.at + s.seconds <= end) {
        removed += carve(last, s.to, r);
        last = { ...s.to };
        seg++;
      } else {
        if (end > s.at) {
          const p = toolAt(s, end);
          removed += carve(last, p, r);
          last = p;
        }
        break;
      }
    }
    t = end;
    if (seg >= segments.length && !done) {
      done = true;
      opts.onDone?.();
    }
    return removed;
  }

  function currentOp() {
    const s = segments[Math.min(seg, segments.length - 1)]!;
    return s.op;
  }

  function finishInstantly() {
    advance(total + 1);
    stock.sync(true);
  }

  /* Camera and pointer -------------------------------------------------------------------- */

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let width = 1;
  let height = 1;
  function resize() {
    const r = canvas.getBoundingClientRect();
    width = Math.max(1, Math.round(r.width));
    height = Math.max(1, Math.round(r.height));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // On wide screens, put the part to the right of the text column.
    if (width / height > 1.25) camera.setViewOffset(width, height, -width * 0.22, 0, width, height);
    else camera.clearViewOffset();
    camera.fov = width / height > 1.25 ? 25 : 22;
    camera.updateProjectionMatrix();
  }
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  const target = new THREE.Vector3(0, -24, 4);
  function placeCamera(time: number) {
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    const orbit = done && !opts.reduced ? (time - finishedAt) * 0.12 : 0;
    const az = THREE.MathUtils.degToRad(-32 + pointer.x * 12) + orbit;
    const el = THREE.MathUtils.degToRad(31 - pointer.y * 5);
    const dist = 360;
    camera.position.set(
      target.x + Math.sin(az) * Math.cos(el) * dist,
      target.y + Math.sin(el) * dist,
      target.z + Math.cos(az) * Math.cos(el) * dist,
    );
    camera.lookAt(target);
  }

  /* Loop ---------------------------------------------------------------------------------- */

  let raf = 0;
  let running = false;
  let prev = 0;
  let clock = 0;
  let first = true;
  let readoutTimer = 0;
  let toolPos = { x: 0, y: 0, z: SAFE_Z + 30 };
  let parked = 0;

  function emit(force = false) {
    if (!opts.onReadout) return;
    if (!force && clock - readoutTimer < 1 / 20) return;
    readoutTimer = clock;
    opts.onReadout({
      x: toolPos.x,
      y: toolPos.y,
      z: toolPos.z,
      op: currentOp(),
      progress: t / total,
      machineSeconds: t,
      done,
      spinning: !done,
    });
  }

  function frame(now: number) {
    const dt = Math.min(0.05, prev ? (now - prev) / 1000 : 0.016);
    prev = now;
    clock += dt;

    if (!done && !opts.reduced) {
      const removed = advance(dt * speed);
      const s = segments[Math.min(seg, segments.length - 1)]!;
      toolPos = seg < segments.length ? toolAt(s, t) : last;
      // Chips: a few per mm³, capped per frame.
      const r = PROGRAM[currentOp()]!.tool.radius;
      chipBudget += removed * (r > 2 ? 0.05 : 0.6);
      let n = 0;
      while (chipBudget >= 1 && n < 10) {
        chips.spawn(toolPos.x, toolPos.y, toolPos.z, r);
        chipBudget -= 1;
        n++;
      }
      chipBudget = Math.min(chipBudget, 4);
      if (done) finishedAt = clock;
    }
    if (done) {
      // Retract out of shot.
      parked = Math.min(1, parked + dt * 0.6);
      toolPos = { x: last.x, y: last.y, z: last.z + parked * parked * 160 };
    }

    stock.sync();
    chips.step(dt, hf);

    const op = PROGRAM[currentOp()]!;
    tool.endmill.visible = op.tool.kind === "endmill";
    tool.drill.visible = op.tool.kind === "drill";
    tool.group.position.set(toolPos.x, toolPos.z, -toolPos.y);
    if (!done) tool.spinning.rotation.y -= dt * (op.tool.kind === "drill" ? 26 : 19);

    placeCamera(clock);
    renderer.render(scene, camera);
    emit();
    if (first) {
      first = false;
      opts.onFirstFrame?.();
    }
    if (running) raf = requestAnimationFrame(frame);
  }

  function start() {
    if (running) return;
    running = true;
    prev = 0;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  if (opts.reduced) {
    finishInstantly();
    toolPos = { x: 0, y: 0, z: 400 };
    parked = 1;
    done = true;
    renderer.compile(scene, camera);
    frame(performance.now());
    emit(true);
  }

  return {
    start,
    stop,
    /** Pointer in −1..1 across the canvas. */
    setPointer(x: number, y: number) {
      pointer.tx = x;
      pointer.ty = y;
    },
    restart() {
      hf.reset();
      stock.sync(true);
      chips.clear();
      t = 0;
      seg = 0;
      last = { x: 0, y: 0, z: SAFE_Z + 30 };
      done = false;
      parked = 0;
      chipBudget = 0;
      emit(true);
    },
    renderOnce() {
      if (!running) frame(performance.now());
    },
    get total() {
      return total;
    },
    get speed() {
      return speed;
    },
    dispose() {
      disposed = true;
      stop();
      ro.disconnect();
      stock.dispose();
      stockMat.dispose();
      chipMat.dispose();
      chips.mesh.geometry.dispose();
      tool.dispose();
      fixture.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}

export type MachiningScene = ReturnType<typeof createMachiningScene>;
