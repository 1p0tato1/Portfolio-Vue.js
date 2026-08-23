<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue';
import { useTheme } from '../../composables/useTheme.js';

const props = defineProps({
  beamWidth: { type: Number, default: 2.1 },
  beamHeight: { type: Number, default: 25 },
  beamNumber: { type: Number, default: 18 },
  speed: { type: Number, default: 4.1 },
  noiseIntensity: { type: Number, default: 0 },
  scale: { type: Number, default: 0.29 },
  rotation: { type: Number, default: 31 },
});

// Dark mode: black beams on a black backdrop, lit by bright highlight streaks.
// Light mode: the beam body itself is accent-blue on a white backdrop, with
// white highlight streaks sweeping through it.
const THEME_COLORS = {
  dark: { background: '#000000', diffuse: '#000000', light: '#2997ff' },
  light: { background: '#ffffff', diffuse: '#0071e3', light: '#ffffff' },
};

const container = ref(null);
const { theme } = useTheme();

let THREE, renderer, scene, camera, material, resizeObserver, clock;

function applyThemeColors() {
  if (!scene || !material) return;
  const colors = THEME_COLORS[theme.value] ?? THEME_COLORS.dark;
  scene.background = new THREE.Color(colors.background);
  material.uniforms.diffuse.value.set(colors.diffuse);
  scene.userData.dirLight.color.set(colors.light);
}

function resize() {
  const el = container.value;
  if (!el || !renderer || !camera) return;
  const { clientWidth: w, clientHeight: h } = el;
  if (!w || !h) return;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

onMounted(async () => {
  const el = container.value;
  if (!el) return;

  // three.js is only needed for this hero visual, so it's split into its own
  // chunk instead of shipping on every route.
  const [threeMod, { createBeamsMaterial, createStackedPlanesBufferGeometry }] = await Promise.all([
    import('three'),
    import('../three/beamsMaterial.js'),
  ]);
  THREE = threeMod;
  if (!container.value) return; // unmounted while loading

  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  el.appendChild(renderer.domElement);

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(30, 1, 0.1, 1000);
  camera.position.set(0, 0, 20);

  const group = new THREE.Group();
  group.rotation.z = THREE.MathUtils.degToRad(props.rotation);
  scene.add(group);

  material = createBeamsMaterial({ speed: props.speed, noiseIntensity: props.noiseIntensity, scale: props.scale });
  const geometry = createStackedPlanesBufferGeometry(props.beamNumber, props.beamWidth, props.beamHeight, 0, 100);
  group.add(new THREE.Mesh(geometry, material));

  const dirLight = new THREE.DirectionalLight(0xffffff, 1);
  dirLight.position.set(0, 3, 10);
  group.add(dirLight);
  scene.userData.dirLight = dirLight;

  scene.add(new THREE.AmbientLight(0xffffff, 1));

  applyThemeColors();
  resize();

  clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    material.uniforms.time.value += 0.1 * clock.getDelta();
    renderer.render(scene, camera);
  });

  resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(el);
});

watch(theme, applyThemeColors);

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  renderer?.setAnimationLoop(null);
  renderer?.dispose();
  scene?.traverse((obj) => {
    obj.geometry?.dispose();
    obj.material?.dispose();
  });
  renderer?.domElement.remove();
});
</script>

<template>
  <div ref="container" class="hero-beams" aria-hidden="true"></div>
</template>

<style scoped>
.hero-beams {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.hero-beams :deep(canvas) {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
