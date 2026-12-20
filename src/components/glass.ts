import * as T from "three";

// The contact scene gathers the particles into an amber band.
function orbit(u: number, v: number) {
  const a = u * Math.PI * 2,
    b = v * Math.PI * 2;
  const width = 0.05 + 0.023 * Math.cos(3 * a + 0.5);
  const x = (0.478 + width * Math.cos(b)) * Math.cos(a);
  const y =
    (0.292 + width * Math.cos(b)) * Math.sin(a) + 0.032 * Math.sin(3 * a);
  return [
    x * 0.85 - y * 0.527,
    x * 0.527 + y * 0.85,
    -0.134 * Math.sin(a) + 0.019 * Math.sin(b),
  ];
}
function band() {
  const positions = [],
    uv = [],
    indices = [];
  for (let i = 0; i <= 256; i++) {
    for (let j = 0; j <= 24; j++) {
      positions.push(...orbit(i / 256, j / 24));
      uv.push(i / 256, j / 24);
      const k = i * 25 + j;
      if (i && j) indices.push(k - 26, k - 1, k, k - 26, k, k - 25);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}
const vertexShader = `
varying vec2 surface;
varying vec3 n;
void main(){
 surface=uv;
 n=normalMatrix*normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;
const fragmentShader = `
varying vec2 surface;
varying vec3 n;
uniform float time, fade;
void main(){
 float a=surface.x*6.283185;
 float b=surface.y*6.283185;
 float f=pow(1.-abs(normalize(n).z),2.);
 float phase=b+sin(a*3.+time*.37)*.72;
 float shine=pow(.5+.5*cos(phase*3.+a*2.),9.);
 float thread=pow(.5+.5*cos(b*18.+a*5.+time*.26),14.);
 float light=pow(.5+.5*cos(a*4.-time*.34),6.);
 float hot=pow(.5+.5*cos(a*7.+time*.4),32.);
 float k=.16+f*1.35+shine*.67+thread*.2+light*.32+hot*shine*1.2;
 vec3 color=mix(vec3(.32,.075,.018),vec3(1.,.46,.16),min(k,1.));
 color+=vec3(.85,.86,.68)*max(k-.86,0.);
 gl_FragColor=vec4(color,fade*min(.84,.13+k*.52));
}`;

export function mount(el: HTMLElement, sections: HTMLElement[]) {
  const canvas = el.querySelector("canvas")!;
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(22.62, 1, 0.1, 20);
  const uniforms = {
    time: { value: 0 },
    fade: { value: 1 },
  };
  const glass = new T.Mesh(
    band(),
    new T.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      side: T.DoubleSide,
      depthWrite: false,
    }),
  );
  scene.add(glass);
  const count = innerWidth < 760 ? 1650 : 4800;
  const base = [],
    spread = [],
    grid = [];
  for (let i = 0; i < count; i++) {
    base.push(...orbit(Math.random(), Math.random()));
    spread.push(
      (Math.random() - 0.5) * 1.38,
      (Math.random() - 0.5) * 1.42,
      (Math.random() - 0.5) * 2.5,
    );
    grid.push(
      ((i % 60) - 30) * 0.012,
      (Math.floor(i / 60) - Math.floor(count / 120)) * 0.012,
      0.09 * Math.sin(i * 0.105),
    );
  }
  const g = new T.BufferGeometry();
  for (const [name, data] of Object.entries({ position: base, spread, grid }))
    g.setAttribute(name, new T.Float32BufferAttribute(data, 3));
  const movement = {
    burst: { value: 0 },
    order: { value: 0 },
    opacity: { value: 0 },
    time: uniforms.time,
  };
  const dots = new T.Points(
    g,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: movement,
      vertexShader: `attribute vec3 spread,grid;
 uniform float burst,order,time;
 void main(){
 vec3 cloud=spread+.05*sin(time+spread.yzx*4.);
 vec3 p=mix(mix(position,cloud,burst),grid,order);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=2.+1.4*sin(spread.z*24.);
 }`,
      fragmentShader: `uniform float opacity;
 void main(){gl_FragColor=vec4(1.,.63,.35,opacity*(1.-smoothstep(.1,.5,length(gl_PointCoord-.5))));}`,
    }),
  );
  dots.frustumCulled = false;
  scene.add(dots);
  let stops: number[] = [],
    progress = 0,
    frame = 0,
    px = 0,
    py = 0,
    active = true;
  function scroll() {
    let i = 0;
    while (i < stops.length - 2 && scrollY >= stops[i + 1]) i++;
    progress =
      i +
      T.MathUtils.clamp((scrollY - stops[i]) / (stops[i + 1] - stops[i]), 0, 1);
    if (!frame && active && !document.hidden)
      frame = requestAnimationFrame(draw);
  }
  function resize() {
    const w = innerWidth,
      h = innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, w < 760 ? 1.1 : 1.5));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    stops = sections.map((s) => s.getBoundingClientRect().top + scrollY);
    scroll();
  }
  function pointer(e: PointerEvent) {
    px = e.clientX / innerWidth - 0.5;
    py = e.clientY / innerHeight - 0.5;
  }
  function draw(ms: number) {
    frame = 0;
    if (!active || document.hidden) return;
    const t = ms * 0.001,
      p = progress;
    const ease = (a: number, b: number) => T.MathUtils.smoothstep(p, a, b);
    const end = ease(5, 6),
      start = ease(0, 1);
    const visible = 0.22 * (ease(0.2, 0.8) - ease(2.1, 2.9)) + end;
    el.style.opacity = String(visible);
    if (!visible) return;
    camera.position.z = 5 - 0.8 * Math.sin(start * Math.PI) + 0.35 * ease(1, 2);
    uniforms.time.value = t;
    glass.visible = end > 0;
    uniforms.fade.value = ease(5.55, 6);
    movement.burst.value = 1 - ease(5.25, 6);
    movement.order.value = ease(1, 2) - ease(2, 3);
    movement.opacity.value = 0.88 * (1 - ease(5.55, 6));
    glass.position.set(innerWidth > 760 ? camera.aspect * 0.48 : 0, 0, 0);
    glass.rotation.set(
      py * 0.2,
      px * 0.23,
      0.034 * Math.sin(t * 0.55) + start * 1.15 - end * 0.72,
    );
    glass.scale.setScalar(Math.min(1.66, camera.aspect * 1.85));
    dots.position.copy(glass.position);
    dots.scale.copy(glass.scale);
    dots.rotation.copy(glass.rotation);
    dots.rotation.z *= 1 - movement.order.value;
    renderer.render(scene, camera);
    el.classList.add("ready");
    frame = requestAnimationFrame(draw);
  }
  function lost() {
    active = false;
    el.classList.remove("ready");
    el.style.opacity = "";
  }
  const observer = new ResizeObserver(resize);
  observer.observe(document.body);
  window.addEventListener("resize", resize);
  window.addEventListener("scroll", scroll);
  window.addEventListener("pointermove", pointer);
  document.addEventListener("visibilitychange", scroll);
  canvas.addEventListener("webglcontextlost", lost);
  resize();
  return () => {
    lost();
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("resize", resize);
    window.removeEventListener("scroll", scroll);
    window.removeEventListener("pointermove", pointer);
    document.removeEventListener("visibilitychange", scroll);
    canvas.removeEventListener("webglcontextlost", lost);
    glass.geometry.dispose();
    glass.material.dispose();
    g.dispose();
    dots.material.dispose();
    renderer.dispose();
  };
}
