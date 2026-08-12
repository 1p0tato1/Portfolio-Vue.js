import { ref, onMounted, onUnmounted } from 'vue';

export function useActiveSection(sectionIds) {
  const activeId = ref(sectionIds[0]);
  let observer;

  onMounted(() => {
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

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
  });

  onUnmounted(() => observer?.disconnect());

  return { activeId };
}
