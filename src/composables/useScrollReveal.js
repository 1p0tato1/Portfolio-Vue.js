let observer;

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
  );
  return observer;
}

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const vReveal = {
  mounted(el, binding) {
    el.classList.add('reveal');
    const delay = binding.value?.delay;
    if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`);

    if (prefersReducedMotion()) {
      el.classList.add('is-visible');
      return;
    }
    getObserver().observe(el);
  },
  unmounted(el) {
    observer?.unobserve(el);
  },
};

export function useScrollReveal() {
  return { vReveal };
}
