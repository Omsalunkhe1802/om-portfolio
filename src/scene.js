// A cloud of points that tells the story of the work: raw noise settles into
// clusters, flattens into a model surface, then closes into a ring at the end.
// It is decorative and does not plot real data.
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from 'three';

const COUNT = 9000;
const PALETTE = ['#ffb238', '#5fd0c5', '#ff7a59', '#dfe9d8', '#6fa0ff'];
const CENTRES = [
  [-1.3, 0.7, 0.3],
  [1.2, 1.0, -0.5],
  [0.3, -1.2, 0.7],
  [-0.9, -0.9, -1.1],
  [1.6, -0.5, 0.6],
];

const gauss = () =>
  Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => x * x * (3 - 2 * x);

const vertexShader = /* glsl */ `
  attribute vec3 aCluster, aSurface, aRing, aColor;
  attribute float aSeed;
  uniform float uStage, uTime, uSize;
  varying vec3 vColor;

  void main() {
    // Each point starts its move slightly later than the last.
    vec3 s = clamp((vec3(uStage) - vec3(0., 1., 2.)) * 1.4 - aSeed * 0.4, 0., 1.);
    s = s * s * (3. - 2. * s);

    vec3 surface = aSurface;
    surface.y += 0.45 * sin(surface.x * 1.1 + uTime * 0.5) * cos(surface.z * 0.9 + uTime * 0.35);

    vec3 p = mix(position, aCluster, s.x);
    p = mix(p, surface, s.y);
    p = mix(p, aRing, s.z);
    p += 0.035 * sin(uTime * 0.8 + aSeed * vec3(40., 70., 100.));

    vec4 view = modelViewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * view;
    gl_PointSize = uSize * (0.6 + aSeed * 0.9) / -view.z;
    vColor = aColor;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.32, d) * uOpacity;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a);
    #include <colorspace_fragment>
  }
`;

function buildGeometry() {
  const names = ['position', 'aCluster', 'aSurface', 'aRing', 'aColor'];
  const data = Object.fromEntries(names.map((n) => [n, new Float32Array(COUNT * 3)]));
  const seed = new Float32Array(COUNT);
  const colours = PALETTE.map((h) => new Color(h));

  for (let i = 0; i < COUNT; i++) {
    const k = i % CENTRES.length;
    const spread = 0.34 + k * 0.035;
    const angle = Math.random() * Math.PI * 2;
    const tube = 0.13 * gauss();
    const radius = 2 + 0.13 * gauss();

    data.position.set([gauss() * 2.4, gauss() * 2.4, gauss() * 2.4], i * 3);
    data.aCluster.set(CENTRES[k].map((v) => v + gauss() * spread), i * 3);
    data.aSurface.set([(Math.random() - 0.5) * 13, -1.5, (Math.random() - 0.5) * 8], i * 3);
    data.aRing.set([Math.cos(angle) * radius, Math.sin(angle) * radius, tube], i * 3);
    data.aColor.set(colours[k].toArray(), i * 3);
    seed[i] = Math.random();
  }

  const geometry = new BufferGeometry();
  for (const n of names) geometry.setAttribute(n, new BufferAttribute(data[n], 3));
  geometry.setAttribute('aSeed', new BufferAttribute(seed, 1));
  return geometry;
}

export function startScene(canvas) {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false });
  const scene = new Scene();
  const camera = new PerspectiveCamera(45, 1, 0.1, 50);
  camera.position.z = 7.5;

  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uStage: { value: 0 },
      uTime: { value: 0 },
      uSize: { value: 30 },
      uOpacity: { value: 1 },
    },
  });
  const u = material.uniforms;
  const points = new Points(buildGeometry(), material);
  points.frustumCulled = false; // the shader moves points outside the original bounds
  const group = new Group();
  group.add(points);
  scene.add(group);

  const contact = document.querySelector('#contact');
  const pointer = { x: 0, y: 0 };
  let narrow = false;
  let intro = 0;
  let spin = 0;
  let last = performance.now();

  function resize() {
    const { innerWidth: w, innerHeight: h } = window;
    const ratio = Math.min(devicePixelRatio, 2);
    narrow = w < 800;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    u.uSize.value = h * ratio * 0.036;
  }

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.25);
    last = now;
    const moving = !still.matches;
    const vh = innerHeight;

    intro = moving ? clamp01(intro + dt / 2.2) : 1;
    const toSurface = ease(clamp01(scrollY / vh));
    const toRing = ease(clamp01(1 - contact.getBoundingClientRect().top / vh));

    if (moving) {
      u.uTime.value += dt;
      spin += dt * 0.12;
    }
    u.uStage.value = intro + toSurface + toRing;
    // Quiet behind the reading sections, full strength at both ends.
    u.uOpacity.value = 0.95 - 0.78 * toSurface + 0.7 * toRing;

    // The surface and ring face the viewer; only the clusters turn freely.
    const free = 1 - toSurface;
    points.rotation.y = Math.atan2(Math.sin(spin), Math.cos(spin)) * free;
    const px = moving ? pointer.x : 0;
    const py = moving ? pointer.y : 0;
    group.rotation.y += (px * 0.35 - group.rotation.y) * 0.05;
    group.rotation.x += (py * 0.22 - group.rotation.x) * 0.05;

    const ends = Math.max(free, toRing);
    group.position.x = narrow ? 0 : 1.9 * ends;
    group.position.y = narrow ? 1.25 * ends : 0;
    group.scale.setScalar(narrow ? 1 - 0.5 * ends : 1);

    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }

  addEventListener('resize', resize);
  addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / innerWidth) * 2 - 1;
    pointer.y = (e.clientY / innerHeight) * 2 - 1;
  });
  resize();
  requestAnimationFrame(frame);
}
