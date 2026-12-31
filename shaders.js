// Shaders do site, em WebGL2 puro e sem dependências.
// createScene: página inicial (retrato, nome e projetos). createBackdrop: fundo das restantes páginas.

const VERT = `#version 300 es
in vec2 pos;
void main() { gl_Position = vec4(pos, 0., 1.); }`;

const COMMON = `#version 300 es
precision highp float;
precision highp int;
out vec4 frag;
uniform vec2 uRes;      // tamanho em px de CSS
uniform float uScale;   // px do canvas por px de CSS
uniform float uTime;
uniform vec2 uMouse;    // px de CSS

// Aleatório com inteiros: dá o mesmo valor em qualquer placa gráfica. Com fract() em vírgula
// flutuante, alguns telemóveis arredondam de outra forma e o ruído parte-se nas junções das células.
float hash(vec2 p) {
  uvec2 q = uvec2(ivec2(p) + 32768) * uvec2(1597334673u, 3812015801u);
  uint n = (q.x ^ q.y) * 1597334673u;
  return float((n ^ (n >> 15)) >> 8) / 16777216.;
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0., a = .5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; }
  return v;
}
vec2 cssPx() { return vec2(gl_FragCoord.x, uRes.y * uScale - gl_FragCoord.y) / uScale; }

// Seda iluminada: ruído deformado por ruído, com luz calculada pelo declive
vec3 silk(vec2 px, float lift) {
  vec2 p = px / uRes.y;
  float t = uTime * .045;
  vec2 q = vec2(fbm(p * 1.3 + vec2(t, -t * .6)), fbm(p * 1.3 + vec2(4.2 - t * .7, 1.7 + t)));
  float n = fbm(p * vec2(1.1, 1.5) + q * 2.1 + t);
  float n2 = fbm((p + vec2(.012, -.016)) * vec2(1.1, 1.5) + q * 2.1 + t);
  float slope = clamp((n - n2) * 16., -1., 1.);
  float y = clamp(p.y + (n - .5) * .55, 0., 1.);
  vec3 c = mix(vec3(.055, .022, .125), vec3(.165, .062, .37), smoothstep(0., .48, y));
  c = mix(c, vec3(.36, .17, .74), smoothstep(.42, .82, y) * lift);
  c = mix(c, vec3(.80, .66, 1.), smoothstep(.78, 1.1, y) * lift);
  c += vec3(.36, .20, .78) * max(slope, 0.) * (.20 + .42 * lift);
  c *= 1. + min(slope, 0.) * .55;
  float m = length((px - uMouse) / uRes.y);
  c += vec3(.30, .14, .62) * exp(-m * m * 9.) * .30;
  return c;
}
float grain() { return (hash(floor(gl_FragCoord.xy) + floor(fract(uTime) * 61.) * 17.) - .5) * .032; }
`;

const BACKDROP = `${COMMON}
void main() { frag = vec4(silk(cssPx(), .16) + grain(), 1.); }`;

const SCENE = `${COMMON}
uniform float uDive, uMix, uDir, uIntro, uAside, uSide;
uniform vec4 uPerson, uRect;        // x, y, largura, altura
uniform vec4 uTrail[8];             // posição e velocidade do rato
uniform sampler2D uWord, uPhoto, uLight, uA, uB;
uniform float uAspectA, uAspectB;

vec4 over(vec4 top, vec3 under) { return vec4(top.rgb + under * (1. - top.a), 1.); }

vec3 heroLayer(vec2 px) {
  vec2 mid = vec2(uRes.x * .5, uRes.y * .62);
  px = mid + (px - mid) / (1. + uDive * .42);

  // o rasto do rato empurra o fundo e as letras como um líquido
  vec2 push = vec2(0.); float wet = 0.;
  for (int i = 0; i < 8; i++) {
    vec2 d = (px - uTrail[i].xy) / (uRes.y * .13);
    float g = exp(-dot(d, d));
    push += uTrail[i].zw * g; wet += g * length(uTrail[i].zw);
  }
  vec2 wave = (vec2(noise(px / 90. + uTime * .35), noise(px / 90. + 40. - uTime * .3)) - .5) * (2.5 + min(wet, 60.) * .5);
  vec2 bent = px - push * .9 - wave;
  vec3 c = silk(bent, 1.);

  // na apresentação, a pessoa chega-se ao lado e o nome sai
  vec2 at0 = uPerson.xy + vec2(uSide * uAside, 0.);

  // luz de estúdio por trás da pessoa
  vec2 pc = at0 + uPerson.zw * vec2(.43, .30);
  float halo = length((px - pc) / vec2(uPerson.w * .62, uPerson.w * .52));
  c += vec3(.44, .22, .92) * exp(-halo * halo * 1.4) * .46 * uIntro;

  // nome, com dispersão da cor onde o líquido passa
  float split = 1.2 + min(wet, 60.) * .16;
  vec2 wuv = bent / uRes;
  float show = smoothstep(0., .25, uIntro * 1.5 - fbm(px / 130.) * .9 - px.x / uRes.x * .3 + .12);
  vec2 off = vec2(split / uRes.x, 0.);
  float r = texture(uWord, wuv - off).a, g = texture(uWord, wuv).a, b = texture(uWord, wuv + off).a;
  float sheen = .96 + .14 * noise(px / vec2(220., 60.) + uTime * .25);
  c = mix(c, vec3(1., .985, 1.) * sheen, vec3(r, g, b) * show * (1. - uAside));

  // pessoa
  vec2 lean = (uMouse / uRes - .5) * vec2(-10., -5.) * (1. - uDive);
  vec2 uv = (px - at0 - lean) / uPerson.zw;
  if (uv.x > -.3 && uv.x < 1.3 && uv.y > -.2 && uv.y < 1.1) {
    vec2 cl = clamp(uv, 0., 1.);
    vec3 map = texture(uLight, cl).rgb;
    float inside = step(0., uv.x) * step(uv.x, 1.) * step(0., uv.y) * step(uv.y, 1.);
    vec2 rim2 = smoothstep(vec2(0.), vec2(.16, .10), uv) * smoothstep(vec2(0.), vec2(.16, .02), 1. - uv);
    c *= 1. - map.b * .55 * rim2.x * rim2.y;
    vec4 photo = texture(uPhoto, cl) * inside;
    if (photo.a > .002) {
      vec3 n; n.xy = map.rg * 2. - 1.; n.z = sqrt(max(.02, 1. - dot(n.xy, n.xy)));
      vec3 at = vec3(px, 0.);
      vec3 key = normalize(vec3(uMouse, uRes.y * .42) - at);
      float lit = max(dot(n, key), 0.) * exp(-length((uMouse - px) / uRes.y) * 1.5);
      float base = .74 + .26 * max(dot(n, normalize(vec3(-.35, -.55, .75))), 0.);
      vec3 col = photo.rgb * vec3(1.03, .965, 1.03);
      col = mix(col, col * col * (3. - 2. * col), .45);
      col *= mix(vec3(.40, .29, .72), vec3(1.), smoothstep(.76, 1., base) * (1. - .75 * smoothstep(.36, .92, uv.y)));
      col += photo.rgb * vec3(.62, .50, .82) * lit * .55;
      float edge = pow(1. - n.z, 1.5);
      float left = max(dot(n.xy, normalize(vec2(-1., -.25))), 0.), right = max(dot(n.xy, normalize(vec2(1., -.35))), 0.);
      col += (vec3(.86, .34, 1.) * left + vec3(.42, .40, 1.) * right) * edge * photo.a * .85;
      col *= mix(.25, 1., uIntro);
      c = over(vec4(col, photo.a), c).rgb;
    }
  }
  // névoa à frente, que tapa o corte da fotografia
  float mist = fbm(vec2(px.x / uRes.y * 1.8 - uTime * .05, px.y / uRes.y * 2.6 + uTime * .03));
  float low = smoothstep(uRes.y * .74, uRes.y * 1.02, px.y + (mist - .5) * uRes.y * .30);
  c = mix(c, mix(vec3(.36, .18, .74), vec3(.80, .67, 1.), mist * 1.1), low * .92);
  return c;
}

float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }

vec3 fitted(sampler2D tex, vec2 uv, float aspect, float screen) {
  vec2 s = aspect > screen ? vec2(1., aspect / screen) : vec2(screen / aspect, 1.);
  vec2 q = (uv - .5) * s + .5;
  vec3 fill = textureLod(tex, (uv - .5) * .7 + .5, 6.).rgb * .34;
  vec2 e = smoothstep(vec2(0.), vec2(.002), q) * smoothstep(vec2(0.), vec2(.002), 1. - q);
  vec4 t = texture(tex, q);
  return mix(fill, t.rgb + fill * (1. - t.a), e.x * e.y);
}

// passagem entre projetos: frente líquida com separação de cor
vec3 slides(vec2 uv, float screen) {
  if (uMix <= 0.) return fitted(uA, uv, uAspectA, screen);
  float n = fbm(uv * vec2(3.2, 2.4) + uDir * 3.);
  float x = uDir > 0. ? 1. - uv.x : uv.x;
  float m = smoothstep(0., .38, uMix * 1.75 - x - n * .7 + .12 * uMix);
  float k = m * (1. - m) * 4.;
  vec2 d = vec2(uDir, (n - .5) * 1.6);
  vec2 ua = uv + d * m * .16, ub = uv - d * (1. - m) * .16;
  vec2 s = d * k * .018;
  vec3 a = vec3(fitted(uA, ua + s, uAspectA, screen).r, fitted(uA, ua, uAspectA, screen).g, fitted(uA, ua - s, uAspectA, screen).b);
  vec3 b = vec3(fitted(uB, ub + s, uAspectB, screen).r, fitted(uB, ub, uAspectB, screen).g, fitted(uB, ub - s, uAspectB, screen).b);
  return mix(a, b, m) + vec3(.50, .28, .95) * k * .28;
}
// imagens claras não podem rebentar a luz à volta
vec3 tame(vec3 c) { return c * vec3(.92, .84, 1.) / (1. + 1.7 * dot(c, vec3(.3, .5, .2))); }
vec3 glowOf(vec2 uv) { vec2 q = clamp(uv, .08, .92); return tame(mix(textureLod(uA, q, 7.).rgb, textureLod(uB, q, 7.).rgb, uMix)); }

// reflexo na mesa, com a mesma proporção da imagem no ecrã
vec3 mirror(sampler2D tex, vec2 uv, float aspect, float screen, float lod) {
  vec2 s = aspect > screen ? vec2(1., aspect / screen) : vec2(screen / aspect, 1.);
  vec2 q = (uv - .5) * s + .5;
  float soft = .03 + lod * .012;
  float in_ = smoothstep(-soft, soft, q.x) * smoothstep(-soft, soft, 1. - q.x);
  return tame(textureLod(tex, clamp(q, 0., 1.), lod).rgb) * mix(.34, 1., in_);
}

vec3 caseLayer(vec2 px) {
  vec2 half_ = uRect.zw * .5, mid = uRect.xy + half_;
  px = mid + (px - mid) / mix(1.22, 1., smoothstep(.2, 1., uDive));
  vec3 c = silk(px, .10) * .82;
  vec2 q = px - mid;
  float bezel = max(5., uRect.z * .011);
  float d = box(q, half_ + bezel, bezel * 1.7);
  vec2 uv = q / uRect.zw + .5;

  // a imagem ilumina a parede e a mesa
  float floorY = uRect.y + uRect.w + bezel + uRect.z * .022;
  c += glowOf(uv) * exp(-max(d, 0.) / (uRect.z * .15)) * .9;
  if (px.y > floorY) {
    float depth = (px.y - floorY) / uRect.w;
    vec2 ruv = vec2(uv.x + (noise(vec2(px.x / 30., px.y / 5.)) - .5) * .012, 1. - depth * 1.35);
    float side = smoothstep(.56, .40, abs(uv.x - .5));
    float lod = 1.5 + depth * 8.;
    vec3 ref = mix(mirror(uA, ruv, uAspectA, uRect.z / uRect.w, lod), mirror(uB, ruv, uAspectB, uRect.z / uRect.w, lod), uMix);
    c = c * (.78 + .22 * smoothstep(0., .5, depth)) + ref * side * exp(-depth * 3.4) * .75;
  }

  float aa = 1. / uScale;
  // base do portátil, vista de frente
  float bw = half_.x * 1.13, bh = uRect.z * .011;
  vec2 bq = q - vec2(0., half_.y + bezel + bh);
  float taper = bq.y > 0. ? bq.y * 1.6 : 0.;
  float bd = box(bq, vec2(bw - taper, bh), bh * .8);
  float shade = clamp(bq.y / bh * .5 + .5, 0., 1.);
  float brushed = .94 + .08 * noise(vec2(px.x * .02, px.y * 3.));
  vec3 metal = mix(vec3(.86, .82, .95), vec3(.25, .20, .36), smoothstep(.05, .95, shade)) * brushed;
  metal *= .60 + .55 * exp(-pow(abs(bq.x) / bw, 2.) * 2.2);
  float notch = box(bq + vec2(0., bh), vec2(half_.x * .13, bh * .75), bh * .6);
  metal *= mix(.55, 1., smoothstep(-aa, aa, notch));
  c = mix(c, metal, smoothstep(aa, -aa, bd));

  // tampa, moldura e vidro
  c = mix(c, vec3(.52, .47, .64) + .25 * (1. - uv.y), smoothstep(aa, -aa, d - 1.6));
  c = mix(c, vec3(.016, .012, .026), smoothstep(aa, -aa, d));
  float sd = box(q, half_, 3.);
  if (sd < 1.) {
    vec3 s = slides(uv, uRect.z / uRect.w);
    float power = smoothstep(.45, .9, uDive);
    s *= power;
    vec2 m = uMouse / uRes - .5;
    float band = uv.x * .8 + uv.y * .55 - .42 - m.x * .5;
    s += vec3(.75, .68, 1.) * (smoothstep(.26, 0., abs(band)) * .045 + smoothstep(.05, 0., abs(band - .33)) * .025);
    c = mix(c, s, smoothstep(aa, -aa, sd));
  }
  return c;
}

void main() {
  vec2 px = cssPx();
  vec3 c;
  if (uDive <= 0.) c = heroLayer(px);
  else if (uDive >= 1.) c = caseLayer(px);
  else {
    // o retrato dissolve-se a partir do centro e abre para o ecrã
    vec2 mid = mix(uPerson.xy + uPerson.zw * vec2(.46, .5), uRect.xy + uRect.zw * .5, uDive);
    float dist = length(px - mid) / length(uRes) * 1.7;
    float n = fbm(px / uRes.y * 4.5 + uTime * .1);
    float f = uDive * 2.05 - dist - n * .75;
    float m = smoothstep(0., .16, f);
    float rim = smoothstep(-.10, .03, f) * (1. - smoothstep(.03, .30, f));
    vec3 a = m < 1. ? heroLayer(px) : vec3(0.);
    vec3 b = m > 0. ? caseLayer(px + normalize(px - mid + .001) * rim * 26.) : vec3(0.);
    c = mix(a, b, m) + vec3(.62, .36, 1.) * rim * .75;
  }
  vec2 v = px / uRes - .5;
  c *= 1. - dot(v, v) * .38;
  frag = vec4(c + grain(), 1.);
}`;

function start(canvas, source) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) throw new Error('WebGL2 indisponível');
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, source]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, 'pos');
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getAttachedShaders(program).map((shader) => gl.getShaderInfoLog(shader)).join('\n') || gl.getProgramInfoLog(program));
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const cache = {};
  const at = (name) => (cache[name] ??= gl.getUniformLocation(program, name));
  return { gl, at };
}

// Desenha em ciclo e baixa a resolução quando o equipamento não acompanha
function loop({ canvas, gl, at, reduced, max, before }) {
  let W = 1, H = 1, quality = 1, slow = 0, last = 0, clock = 12, frames = 0, queued = false;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const size = () => {
    const scale = Math.min(devicePixelRatio || 1, max) * quality;
    canvas.width = Math.round(W * scale);
    canvas.height = Math.round(H * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(at('uRes'), W, H);
    gl.uniform1f(at('uScale'), canvas.height / H);
  };
  const draw = () => {
    if (gl.isContextLost()) return;
    gl.uniform1f(at('uTime'), clock);
    gl.uniform2f(at('uMouse'), mouse.x, mouse.y);
    before?.(mouse);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const tick = (now) => {
    queued = false;
    const dt = Math.min(now - (last || now), 100);
    last = now;
    if (!reduced()) {
      clock += dt / 1000;
      const ease = 1 - Math.exp(-dt / 130);
      mouse.x += (mouse.tx - mouse.x) * ease;
      mouse.y += (mouse.ty - mouse.y) * ease;
      if (++frames > 20) {
        slow = slow * 0.94 + dt * 0.06;
        if (slow > 26 && quality > 0.7) { quality *= 0.8; slow = 0; frames = 0; size(); }
      }
    }
    draw();
    if (!reduced()) request();
  };
  const request = () => { if (!queued) { queued = true; requestAnimationFrame(tick); } };
  document.addEventListener('visibilitychange', () => { last = 0; frames = 0; });
  return {
    mouse, draw, request,
    resize(w, h) { W = w; H = h; size(); draw(); request(); },
    aim(x, y, jump) { mouse.tx = x; mouse.ty = y; if (jump) { mouse.x = x; mouse.y = y; } }
  };
}

export function createBackdrop(canvas, reduced) {
  const { gl, at } = start(canvas, BACKDROP);
  const view = loop({ canvas, gl, at, reduced, max: 0.75 });
  const fit = () => view.resize(innerWidth, innerHeight);
  view.aim(innerWidth * 0.7, innerHeight * 0.3, true);
  addEventListener('resize', fit);
  addEventListener('pointermove', (event) => view.aim(event.clientX, event.clientY));
  fit();
}

export async function createScene(canvas, { photo, light, shots, word, reduced }) {
  const { gl, at } = start(canvas, SCENE);
  const maxAniso = gl.getExtension('EXT_texture_filter_anisotropic');
  const texture = (source, unit, reuse) => {
    const id = reuse || gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, id);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (maxAniso) gl.texParameterf(gl.TEXTURE_2D, maxAniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    return id;
  };
  ['uWord', 'uPhoto', 'uLight', 'uA', 'uB'].forEach((name, unit) => gl.uniform1i(at(name), unit));
  const image = async (src) => { const item = new Image(); item.src = src; await item.decode(); return item; };

  /* projetos: carregados quando são precisos e desenhados numa tela, para o SVG ficar nítido */
  const cache = new Map();
  const load = (i) => {
    const key = (i + shots.length) % shots.length;
    if (!cache.has(key)) {
      cache.set(key, image(shots[key]).then((item) => {
        const board = document.createElement('canvas');
        const s = 1600 / Math.max(item.naturalWidth, item.naturalHeight);
        board.width = Math.round(item.naturalWidth * s);
        board.height = Math.round(item.naturalHeight * s);
        board.getContext('2d').drawImage(item, 0, 0, board.width, board.height);
        return { id: texture(board, 5), aspect: board.width / board.height };
      }, () => { cache.delete(key); return null; }));
    }
    return cache.get(key);
  };
  const bind = (slot, item) => {
    gl.activeTexture(gl.TEXTURE0 + (slot === 'A' ? 3 : 4));
    gl.bindTexture(gl.TEXTURE_2D, item.id);
    gl.uniform1f(at(`uAspect${slot}`), item.aspect);
  };

  const [person, map, first] = await Promise.all([image(photo), image(light), load(0)]);
  texture(person, 1);
  texture(map, 2);
  if (!first) throw new Error('Imagem do projeto indisponível');
  let shown = first, token = 0, wordTexture = null;
  bind('A', shown);
  bind('B', shown);

  const state = { dive: 0, mix: 0, dir: 1, intro: reduced() ? 1 : 0, aside: 0 };
  const trail = Array.from({ length: 8 }, () => ({ x: -999, y: -999, vx: 0, vy: 0 }));
  const flat = new Float32Array(32);
  let old = null, beat = 0;
  const view = loop({
    canvas, gl, at, reduced, max: 1.5,
    before(mouse) {
      // rasto: a cada dois quadros guarda a posição e a velocidade do rato, que depois se desvanecem
      if (old && ++beat % 2 === 0) {
        const vx = Math.max(-34, Math.min(34, mouse.x - old.x)), vy = Math.max(-34, Math.min(34, mouse.y - old.y));
        trail.unshift(Object.assign(trail.pop(), { x: mouse.x, y: mouse.y, vx, vy }));
        old = { x: mouse.x, y: mouse.y };
      }
      old ??= { x: mouse.x, y: mouse.y };
      trail.forEach((point, i) => { point.vx *= 0.93; point.vy *= 0.93; flat.set([point.x, point.y, point.vx, point.vy], i * 4); });
      gl.uniform4fv(at('uTrail[0]'), flat);
      gl.uniform1f(at('uDive'), state.dive);
      gl.uniform1f(at('uMix'), state.mix);
      gl.uniform1f(at('uDir'), state.dir);
      gl.uniform1f(at('uIntro'), state.intro);
      gl.uniform1f(at('uAside'), state.aside);
    }
  });

  const animate = (duration, step) => new Promise((done) => {
    if (reduced()) { step(1); view.draw(); done(); return; }
    let from;
    const tick = (now) => {
      from ??= now;
      const t = Math.min(1, (now - from) / duration);
      step(t);
      if (t < 1) requestAnimationFrame(tick); else done();
    };
    requestAnimationFrame(tick);
  });
  const smooth = (t) => t * t * (3 - 2 * t);
  let introduced = false;

  return {
    layout(W, H, rect, figure, side) {
      wordTexture = texture(word(W, H), 0, wordTexture);
      gl.uniform4f(at('uPerson'), figure.x, figure.y, figure.w, figure.h);
      gl.uniform1f(at('uSide'), side);
      gl.uniform4f(at('uRect'), rect.x, rect.y, rect.w, rect.h);
      if (!introduced) {
        introduced = true;
        view.aim(W * 0.3, H * 0.25, true);
        animate(1700, (t) => { state.intro = 1 - (1 - t) ** 3; });
      }
      view.resize(W, H);
    },
    pointer(x, y) { if (!reduced()) view.aim(x, y); },
    dive() { load(1); return animate(1700, (t) => { state.dive = smooth(t); }); },
    aside(target, now) {
      const from = state.aside;
      if (now) { state.aside = target; return null; }
      return animate(900, (t) => { state.aside = from + (target - from) * smooth(t); });
    },
    back() { return animate(1300, (t) => { state.dive = 1 - smooth(t); }); },
    async show(i, direction = 1) {
      const mine = ++token, next = await load(i);
      if (mine !== token || !next) return;
      load(i + 1);
      bind('B', next);
      state.dir = direction;
      await animate(900, (t) => { state.mix = smooth(t); });
      shown = next;
      bind('A', shown);
      state.mix = 0;
      view.draw();
    }
  };
}
