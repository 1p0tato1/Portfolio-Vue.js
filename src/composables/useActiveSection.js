import { ref, onMounted, onUnmounted } from 'vue';

export function useActiveSection(sectionIds) {
  const activeId = ref(sectionIds[0]);
  let observer = null;

  const refresh = () => {
    observer?.disconnect();
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return;

    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) activeId.value = visible[0].target.id;
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
  };

  onMounted(refresh);
  onUnmounted(() => observer?.disconnect());

  return { activeId, refresh };
}
