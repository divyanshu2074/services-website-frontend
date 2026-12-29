import * as THREE from 'three';

interface HeroSceneOptions {
  container: HTMLElement;
  reducedMotion: boolean;
}

export interface HeroSceneController {
  setScrollProgress: (progress: number) => void;
  setPointer: (nx: number, ny: number) => void;
  dispose: () => void;
}

const VERT_BG = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.999, 1.0);
  }
`;

const FRAG_BG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  uniform float uAspect;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = uv - 0.5;
    p.x *= uAspect;

    // Deep obsidian base
    vec3 col = vec3(0.022, 0.023, 0.027);

    // Volumetric diagonal tungsten beam sweeping behind monolith
    float beamAngle = -0.58 + uPointer.x * 0.08 - uScroll * 0.25;
    vec2 rot = mat2(cos(beamAngle), -sin(beamAngle), sin(beamAngle), cos(beamAngle)) * p;
    float mist = noise(vec2(rot.x * 2.2 + uTime * 0.04, rot.y * 1.4 - uTime * 0.03));
    float mist2 = noise(vec2(rot.x * 4.8 - uTime * 0.06, rot.y * 3.1));
    float shaft = exp(-abs(rot.x + 0.08 - uPointer.x * 0.12) * 3.6);
    shaft *= smoothstep(-0.85, 0.45, -rot.y + 0.15);
    shaft *= (0.55 + 0.45 * mist * mist2);

    vec3 tungsten = vec3(0.91, 0.64, 0.24);
    vec3 steelCyan = vec3(0.45, 0.68, 0.78);

    col += tungsten * shaft * 0.34;

    // Subtle anamorphic horizontal lens flare near upper center
    float flareY = exp(-abs(uv.y - 0.52 + uPointer.y * 0.06 + uScroll * 0.18) * 32.0);
    float flareX = exp(-abs(uv.x - 0.56 - uPointer.x * 0.15) * 1.9);
    col += mix(tungsten, steelCyan, 0.62) * flareY * flareX * 0.18;

    // Soft ambient cyan rim depth far right
    float rimGlow = exp(-length(p - vec2(0.55, -0.05)) * 1.9);
    col += steelCyan * rimGlow * 0.065;

    // Slight darkening as user scrolls away from hero
    col *= (1.0 - uScroll * 0.45);

    gl_FragColor = vec4(col, 0.68);
  }
`;

export function createHeroShaderScene({
  container,
  reducedMotion,
}: HeroSceneOptions): HeroSceneController | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const canvas = renderer.domElement;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;
  renderer.setSize(width, height, false);

  const camera = new THREE.PerspectiveCamera(40, width / Math.max(1, height), 0.1, 60);
  camera.position.set(0, 0.15, 7.6);

  // Volumetric shader backdrop plane (screen-space quad)
  const bgUniforms = {
    uTime: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uScroll: { value: 0 },
    uAspect: { value: width / Math.max(1, height) },
  };
  const bgScene = new THREE.Scene();
  const bgCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const bgMat = new THREE.ShaderMaterial({
    vertexShader: VERT_BG,
    fragmentShader: FRAG_BG,
    uniforms: bgUniforms,
    transparent: true,
    depthWrite: false,
  });
  const bgMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMat);
  bgScene.add(bgMesh);

  // Sculptural obsidian monolith prism + beveled metallic rim frame
  const monolithGroup = new THREE.Group();
  monolithGroup.position.set(1.65, -0.05, 0);

  const monolithGeo = new THREE.BoxGeometry(1.68, 3.65, 0.42);
  const monolithMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b0c0f,
    metalness: 0.92,
    roughness: 0.22,
    clearcoat: 0.75,
    clearcoatRoughness: 0.18,
    reflectivity: 0.95,
  });
  const monolithMesh = new THREE.Mesh(monolithGeo, monolithMat);
  monolithGroup.add(monolithMesh);

  // Razor-thin tungsten edge wireframe halo
  const edgeGeo = new THREE.EdgesGeometry(monolithGeo);
  const edgeMat = new THREE.LineBasicMaterial({
    color: 0xe8a33d,
    transparent: true,
    opacity: 0.34,
  });
  const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
  edgeLines.scale.setScalar(1.003);
  monolithGroup.add(edgeLines);

  // Concentric floating cinema aperture rings behind monolith
  const ringGeoA = new THREE.TorusGeometry(2.55, 0.008, 12, 128);
  const ringMatA = new THREE.MeshBasicMaterial({
    color: 0xe8a33d,
    transparent: true,
    opacity: 0.22,
  });
  const ringA = new THREE.Mesh(ringGeoA, ringMatA);
  ringA.position.z = -0.8;
  monolithGroup.add(ringA);

  const ringGeoB = new THREE.TorusGeometry(3.2, 0.006, 12, 128);
  const ringMatB = new THREE.MeshBasicMaterial({
    color: 0x73adc7,
    transparent: true,
    opacity: 0.14,
  });
  const ringB = new THREE.Mesh(ringGeoB, ringMatB);
  ringB.position.z = -1.2;
  monolithGroup.add(ringB);

  scene.add(monolithGroup);

  // Optical dust bokeh particles
  const dustCount = reducedMotion ? 90 : 220;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 14;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 6;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    color: 0xf4cfa0,
    size: 0.032,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  // Cinematic 3-point lighting (strong tungsten key, cool steel rim, faint ambient)
  const amb = new THREE.AmbientLight(0x161820, 0.65);
  scene.add(amb);

  const keyLight = new THREE.DirectionalLight(0xf3b354, 4.2);
  keyLight.position.set(-4.5, 5.2, 4.8);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x73adc7, 2.4);
  rimLight.position.set(5.2, -1.6, 3.0);
  scene.add(rimLight);

  const pointWarm = new THREE.PointLight(0xe8a33d, 3.8, 12);
  pointWarm.position.set(0.5, 1.4, 2.8);
  scene.add(pointWarm);

  // Responsive state
  let targetScroll = 0;
  let currentScroll = 0;
  const targetPointer = new THREE.Vector2(0, 0);
  const currentPointer = new THREE.Vector2(0, 0);
  let visible = true;
  let rafId = 0;
  let disposed = false;

  const resize = () => {
    if (disposed) return;
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    bgUniforms.uAspect.value = w / Math.max(1, h);

    // Center monolith on narrow mobile screens
    if (w < 920) {
      monolithGroup.position.set(0, -0.35, -1.1);
      monolithGroup.scale.setScalar(0.82);
    } else {
      monolithGroup.position.set(2.05, -0.05, 0);
      monolithGroup.scale.setScalar(1);
    }
  };
  resize();
  window.addEventListener('resize', resize);

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
    },
    { threshold: 0.01 }
  );
  io.observe(container);

  const onContextLost = (e: Event) => {
    e.preventDefault();
    cancelAnimationFrame(rafId);
  };
  canvas.addEventListener('webglcontextlost', onContextLost);

  const startTime = performance.now();

  const renderFrame = () => {
    if (disposed) return;
    rafId = requestAnimationFrame(renderFrame);
    if (!visible) return;

    const t = (performance.now() - startTime) * 0.001;
    const speed = reducedMotion ? 0.12 : 1;

    currentScroll += (targetScroll - currentScroll) * 0.08;
    currentPointer.lerp(targetPointer, 0.06);

    bgUniforms.uTime.value = t * speed;
    bgUniforms.uPointer.value.copy(currentPointer);
    bgUniforms.uScroll.value = currentScroll;

    // Dolly camera inward & slightly right on scroll
    camera.position.z = 7.6 - currentScroll * 3.1;
    camera.position.y = 0.15 + currentScroll * 0.85 + currentPointer.y * 0.25;
    camera.position.x = currentPointer.x * 0.35;
    camera.lookAt(monolithGroup.position.x * (0.28 + currentScroll * 0.45), 0, 0);

    monolithGroup.rotation.y = -0.38 + Math.sin(t * 0.35 * speed) * 0.14 + currentPointer.x * 0.34 + currentScroll * 1.1;
    monolithGroup.rotation.x = 0.08 + currentPointer.y * 0.18 - currentScroll * 0.22;

    ringA.rotation.z = t * 0.12 * speed + currentScroll * 1.4;
    ringB.rotation.z = -t * 0.08 * speed - currentScroll * 1.1;
    ringB.rotation.x = Math.PI * 0.12 + Math.sin(t * 0.2 * speed) * 0.1;

    dust.rotation.y = t * 0.025 * speed + currentScroll * 0.25;
    dust.position.y = Math.sin(t * 0.15 * speed) * 0.2;

    pointWarm.position.x = 0.4 + Math.sin(t * 0.5 * speed) * 1.6 + currentPointer.x * 1.4;
    pointWarm.position.y = 1.1 + currentPointer.y * 1.2;

    renderer.autoClear = false;
    renderer.clear();
    renderer.render(bgScene, bgCam);
    renderer.clearDepth();
    renderer.render(scene, camera);
  };

  renderFrame();

  return {
    setScrollProgress(progress: number) {
      targetScroll = Math.max(0, Math.min(1, progress));
    },
    setPointer(nx: number, ny: number) {
      targetPointer.set(nx, ny);
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      monolithGeo.dispose();
      monolithMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      ringGeoA.dispose();
      ringMatA.dispose();
      ringGeoB.dispose();
      ringMatB.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      bgMat.dispose();
      bgMesh.geometry.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    },
  };
}
