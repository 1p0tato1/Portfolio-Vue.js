<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue';
import { useTheme } from '../../composables/useTheme.js';

// Same accent pairing as the hero's Beams background, so the crossfade
// between the two feels like one continuous background, not two different ones.
const THEME_COLORS = {
  dark: { lowColor: '#000000', waveColor: '#2997ff' },
  light: { lowColor: '#ffffff', waveColor: '#0071e3' },
};

const container = ref(null);
const { theme } = useTheme();

let THREE, renderer, material, mousePos, resizeObserver, clock;

function applyThemeColors() {
  if (!material) return;
  const colors = THEME_COLORS[theme.value] ?? THEME_COLORS.dark;
  material.uniforms.lowColor.value.set(colors.lowColor);
  material.uniforms.waveColor.value.set(colors.waveColor);
}

function resize() {
  const el = container.value;
  if (!el || !renderer || !material) return;
  const { clientWidth: w, clientHeight: h } = el;
  if (!w || !h) return;
  renderer.setSize(w, h);
  const dpr = renderer.getPixelRatio();
  material.uniforms.resolution.value.set(w * dpr, h * dpr);
}

function handlePointerMove(e) {
  if (!mousePos || !renderer) return;
  const dpr = renderer.getPixelRatio();
  mousePos.set(e.clientX * dpr, e.clientY * dpr);
}

onMounted(async () => {
  const el = container.value;
  if (!el) return;

  const [threeMod, { createDitherMaterial }] = await Promise.all([
    import('three'),
    import('../three/ditherMaterial.js'),
  ]);
  THREE = threeMod;
  if (!container.value) return; // unmounted while loading

  try {
    renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
  } catch {
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  el.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  camera.position.z = 1;

  material = createDitherMaterial({ enableMouseInteraction: true });
  mousePos = material.uniforms.mousePos.value;
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));

  applyThemeColors();
  resize();

  clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    material.uniforms.time.value = clock.getElapsedTime();
    renderer.render(scene, camera);
  });

  resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(el);
  window.addEventListener('pointermove', handlePointerMove);
});

watch(theme, applyThemeColors);

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', handlePointerMove);
  resizeObserver?.disconnect();
  renderer?.setAnimationLoop(null);
  renderer?.dispose();
  material?.dispose();
  renderer?.domElement.remove();
});
</script>

<template>
  <div ref="container" class="site-dither" aria-hidden="true"></div>
</template>

<style scoped>
.site-dither {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}

.site-dither :deep(canvas) {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
