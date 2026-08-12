import Lenis from 'lenis';
import { onMounted, onUnmounted } from 'vue';

let lenis = null;
let rafId = null;

function raf(time) {
  lenis?.raf(time);
  rafId = requestAnimationFrame(raf);
}

export function useLenis() {
  onMounted(() => {
    if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    rafId = requestAnimationFrame(raf);
  });

  onUnmounted(() => {
    if (rafId) cancelAnimationFrame(rafId);
    lenis?.destroy();
    lenis = null;
  });

  const scrollTo = (target, options) => {
    if (lenis) {
      lenis.scrollTo(target, { offset: -72, ...options });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return { scrollTo };
}
