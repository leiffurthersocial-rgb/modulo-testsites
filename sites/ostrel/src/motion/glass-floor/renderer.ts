/**
 * A floor of cast-glass tiles lit from below, in one fragment shader. Original code for this
 * site; the idea (frosted glass tiles lit from below by drifting light) comes from React Bits Pro
 * "Spectral Tiles", whose source is not used.
 *
 * Per pixel: cast a ray from a camera looking down at the floor, find which tile it lands on,
 * and shade it. Light from lamps under the floor passes through the tile (tinted by the glass),
 * gathers at the bevelled edges (thick glass guides light to its edges) and leaks up through
 * the joints. Frosting, the small seed bubbles of cast glass, fog and grain finish it.
 */

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uFade;
uniform vec3 uGlass;
uniform vec3 uGlow;
uniform vec3 uBg;
uniform vec2 uMouse;      // ndc
uniform float uMouseOn;   // 0..1
uniform vec3 uRipple;     // floor xz, start time
uniform float uFrost;     // 0 polished .. 1 sandblasted
uniform float uShift;     // moves the lamps sideways (keeps the copy column calmer)

const float H = 5.2;      // camera height (tile = 1)
const float TILT = 0.84;  // radians the camera looks down
const float FL = 1.55;    // focal length
const float GAP = 0.075;
const float RAD = 0.07;
const float BEVEL = 0.11;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
vec2 hash2(vec2 p) { return vec2(hash(p), hash(p + 17.31)); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), u.x), u.y);
}
float sdRoundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec3 rayDir(vec2 ndc) {
  float aspect = uRes.x / uRes.y;
  vec3 fwd = vec3(0.0, -sin(TILT), cos(TILT));
  vec3 up = vec3(0.0, cos(TILT), sin(TILT));
  vec3 right = vec3(1.0, 0.0, 0.0);
  return normalize(fwd * FL + right * ndc.x * aspect + up * ndc.y);
}
// Floor point (x, z) where a screen point lands; w = distance.
vec3 hitFloor(vec2 ndc) {
  vec3 rd = rayDir(ndc);
  float t = H / max(1e-3, -rd.y);
  vec3 p = vec3(0.0, H, 0.0) + rd * t;
  return vec3(p.x, p.z, t);
}

// Light arriving from under the floor at floor point q.
float lampLight(vec2 q) {
  float L = 0.0;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 c = vec2(
      uShift + sin(uTime * (0.11 + fi * 0.023) + fi * 1.9) * 4.2,
      7.6 + cos(uTime * (0.09 + fi * 0.031) + fi * 2.7) * 3.4
    );
    float d = length(q - c);
    L += (0.85 + 0.35 * sin(uTime * 0.4 + fi)) * exp(-d * d * 0.3);
  }
  vec3 m = hitFloor(uMouse);
  float dm = length(q - m.xy);
  L += uMouseOn * 1.35 * exp(-dm * dm * 0.55);
  float age = uTime - uRipple.z;
  if (age > 0.0 && age < 4.0) {
    float dr = length(q - uRipple.xy);
    float ring = exp(-pow((dr - age * 3.2) * 1.6, 2.0));
    L += ring * exp(-age * 0.9) * 1.6;
  }
  return (L + 0.05) * uFade;
}

void main() {
  vec2 ndc = (gl_FragCoord.xy / uRes) * 2.0 - 1.0;
  vec3 hit = hitFloor(ndc);
  vec2 q = hit.xy;
  float dist = hit.z;

  // Floor turned 45 degrees: tiles read as diamonds.
  vec2 uv = mat2(0.7071, -0.7071, 0.7071, 0.7071) * q;
  vec2 cell = floor(uv);
  vec2 f = fract(uv) - 0.5;
  vec2 jit = (hash2(cell) - 0.5) * GAP * 0.6;
  vec2 local = f - jit;
  float hs = 0.5 - GAP * 0.5;
  float d = sdRoundRect(local, vec2(hs), RAD);

  float L = lampLight(q);
  float tileVar = 0.82 + 0.36 * hash(cell + 7.7);
  float aa = fwidth(d) * 1.2;

  // Inside the tile.
  float edge = smoothstep(-BEVEL, 0.0, d);              // 0 centre, 1 at the edge
  float frost = noise(uv * 38.0) * 0.6 + noise(uv * 95.0) * 0.4;
  float body = 0.42 + 0.22 * (1.0 - uFrost) + uFrost * 0.38 * frost;
  vec3 tile = uGlass * L * body * tileVar;
  tile += uGlow * L * (pow(edge, 2.6) * 1.35 + 0.08);
  // Seeds: tiny bubbles caught in the cast glass, lit from below.
  vec2 sp = uv * 6.0;
  vec2 sc = floor(sp);
  vec2 sf = fract(sp) - hash2(sc + cell);
  float seed = smoothstep(0.035, 0.0, length(sf)) * step(0.72, hash(sc * 1.3 + 3.1));
  tile += uGlow * seed * L * 0.9;
  // A faint polished sheen from the room above.
  float sheen = (1.0 - uFrost) * 0.05 * smoothstep(0.6, -0.2, ndc.y);
  tile += vec3(sheen);

  // The joint: a cast-iron frame, with light leaking up the tile sides.
  vec3 joint = vec3(0.004, 0.005, 0.006);
  joint += uGlow * L * 0.3 * exp(-max(d, 0.0) * 70.0) * tileVar;

  vec3 col = mix(tile, joint, smoothstep(-aa, aa, d));

  // Depth: haze into the background colour far away and toward the top.
  float fog = smoothstep(9.0, 26.0, dist);
  col = mix(col, uBg, fog);
  col = mix(col, uBg, smoothstep(0.75, 1.0, ndc.y) * 0.6);

  // Tone, vignette, grain.
  col = 1.0 - exp(-col * 1.35);
  col *= 1.0 - 0.28 * dot(ndc * vec2(0.6, 0.9), ndc * vec2(0.6, 0.9));
  col += (hash(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5) * 0.028;
  gl_FragColor = vec4(pow(max(col, 0.0), vec3(0.4545)), 1.0);
}
`;

export type GlassColour = { glass: string; glow: string };

function rgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  // to linear
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.pow(v / 255, 2.2)) as [
    number,
    number,
    number,
  ];
}

export type GlassFloor = ReturnType<typeof createGlassFloor>;

export function createGlassFloor(
  canvas: HTMLCanvasElement,
  opts: { colour: GlassColour; background: string; frost: number; reduced: boolean },
) {
  const ctx = canvas.getContext("webgl", {
    antialias: false,
    alpha: false,
    premultipliedAlpha: false,
  });
  if (!ctx) throw new Error("WebGL unavailable");
  const gl: WebGLRenderingContext = ctx;
  gl.getExtension("OES_standard_derivatives");

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    const header =
      type === gl.FRAGMENT_SHADER ? "#extension GL_OES_standard_derivatives : enable\n" : "";
    gl.shaderSource(s, header + src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
      throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS))
    throw new Error(gl.getProgramInfoLog(prog) ?? "link");
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const u = (n: string) => gl.getUniformLocation(prog, n);
  const U = {
    res: u("uRes"),
    time: u("uTime"),
    fade: u("uFade"),
    glass: u("uGlass"),
    glow: u("uGlow"),
    bg: u("uBg"),
    mouse: u("uMouse"),
    mouseOn: u("uMouseOn"),
    ripple: u("uRipple"),
    frost: u("uFrost"),
    shift: u("uShift"),
  };

  const state = {
    glass: rgb(opts.colour.glass),
    glow: rgb(opts.colour.glow),
    tGlass: rgb(opts.colour.glass),
    tGlow: rgb(opts.colour.glow),
    frost: opts.frost,
    tFrost: opts.frost,
    mouse: [0.3, -0.2] as [number, number],
    tMouse: [0.3, -0.2] as [number, number],
    mouseOn: 0,
    tMouseOn: 0,
    ripple: [0, 0, -99] as [number, number, number],
    shift: 0,
  };
  gl.uniform3fv(U.bg, rgb(opts.background));

  let width = 1;
  let height = 1;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    width = Math.max(1, Math.round(r.width * dpr));
    height = Math.max(1, Math.round(r.height * dpr));
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
    // On wide screens keep the brightest light right of the copy.
    state.shift = r.width > 1000 ? 2.6 : 0;
    if (!running) draw(lastNow);
  };

  let running = false;
  let raf = 0;
  let start = 0;
  let lastNow = 0;
  let firstDrawn = false;
  // Reduced motion: a fixed, fully lit moment.
  const STILL = 23;

  function draw(now: number) {
    lastNow = now;
    const t = opts.reduced ? STILL : (now - start) / 1000 + 6;
    const k = 0.08;
    for (let i = 0; i < 3; i++) {
      state.glass[i]! += (state.tGlass[i]! - state.glass[i]!) * (opts.reduced ? 1 : k);
      state.glow[i]! += (state.tGlow[i]! - state.glow[i]!) * (opts.reduced ? 1 : k);
    }
    state.frost += (state.tFrost - state.frost) * (opts.reduced ? 1 : k);
    state.mouse[0] += (state.tMouse[0] - state.mouse[0]) * 0.12;
    state.mouse[1] += (state.tMouse[1] - state.mouse[1]) * 0.12;
    state.mouseOn += (state.tMouseOn - state.mouseOn) * 0.06;
    const fade = opts.reduced ? 1 : Math.min(1, (now - start) / 1000 / 2.2);

    gl.uniform2f(U.res, width, height);
    gl.uniform1f(U.time, t);
    gl.uniform1f(U.fade, fade * fade * (3 - 2 * fade));
    gl.uniform3fv(U.glass, state.glass);
    gl.uniform3fv(U.glow, state.glow);
    gl.uniform2fv(U.mouse, state.mouse);
    gl.uniform1f(U.mouseOn, state.mouseOn);
    gl.uniform3fv(U.ripple, state.ripple);
    gl.uniform1f(U.frost, state.frost);
    gl.uniform1f(U.shift, state.shift);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    firstDrawn = true;
  }

  const loop = (now: number) => {
    draw(now);
    if (running) raf = requestAnimationFrame(loop);
  };

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  start = performance.now();
  resize();

  // Floor position under a screen point, mirrored from the shader (for the ripple centre).
  const floorAt = (ndcX: number, ndcY: number) => {
    const TILT = 0.84;
    const FL = 1.55;
    const H = 5.2;
    const aspect = width / height;
    const fwd = [0, -Math.sin(TILT), Math.cos(TILT)];
    const up = [0, Math.cos(TILT), Math.sin(TILT)];
    const rd = [ndcX * aspect, fwd[1]! * FL + up[1]! * ndcY, fwd[2]! * FL + up[2]! * ndcY];
    const len = Math.hypot(rd[0]!, rd[1]!, rd[2]!);
    const t = H / Math.max(1e-3, -rd[1]! / len);
    return [(rd[0]! / len) * t, (rd[2]! / len) * t] as const;
  };

  return {
    get drawn() {
      return firstDrawn;
    },
    start() {
      if (running || opts.reduced) {
        if (opts.reduced) draw(performance.now());
        return;
      }
      running = true;
      raf = requestAnimationFrame(loop);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    setColour(c: GlassColour) {
      state.tGlass = rgb(c.glass);
      state.tGlow = rgb(c.glow);
      if (!running) draw(performance.now());
    },
    setFrost(v: number) {
      state.tFrost = v;
      if (!running) draw(performance.now());
    },
    /** Pointer in canvas pixels (CSS), or null when it leaves. */
    pointer(x: number | null, y = 0) {
      if (x === null || opts.reduced) {
        state.tMouseOn = 0;
        return;
      }
      const r = canvas.getBoundingClientRect();
      state.tMouse = [(x / r.width) * 2 - 1, 1 - (y / r.height) * 2];
      state.tMouseOn = 1;
    },
    ripple(x: number, y: number) {
      if (opts.reduced) return;
      const r = canvas.getBoundingClientRect();
      const [fx, fz] = floorAt((x / r.width) * 2 - 1, 1 - (y / r.height) * 2);
      state.ripple = [fx, fz, (performance.now() - start) / 1000 + 6];
    },
    dispose() {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
