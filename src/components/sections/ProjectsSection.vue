<script setup>
import { computed } from 'vue';
import { globalState } from '../../state.js';
import { useProjects } from '../../composables/useProjects.js';
import SectionShell from '../ui/SectionShell.vue';

const currentLang = computed(() => globalState.lang);
const { projects } = useProjects();

const t = computed(() => {
  const isEn = currentLang.value === 'en';
  return {
    title: isEn ? 'My Projects' : 'Mes Projets',
    subtitle: isEn ? 'Showcasing my work and achievements' : 'Présentation de mon travail et de mes réalisations',
  };
});
</script>

<template>
  <SectionShell id="projects">
    <div class="section-header" v-reveal>
      <h2 class="section-heading">{{ t.title }}</h2>
      <p class="section-subheading">{{ t.subtitle }}</p>
    </div>

    <div class="projects-grid" v-reveal="{ delay: 100 }">
      <RouterLink
        v-for="project in projects"
        :key="project.id"
        :to="{ name: 'project-detail', params: { id: project.id } }"
        class="project-card"
      >
        <div class="project-cover">
          <i :class="project.coverIcon"></i>
          <span class="category-badge">{{ project.category }}</span>
        </div>
        <h3 class="project-title">{{ project.title }}</h3>
      </RouterLink>
    </div>
  </SectionShell>
</template>

<style scoped>
.section-header {
  text-align: center;
  margin-inline: auto;
  margin-bottom: 3.5rem;
  max-width: 640px;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.75rem;
}

.project-card {
  display: block;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
  transition:
    transform var(--transition-base) var(--ease-premium),
    box-shadow var(--transition-base) var(--ease-premium),
    border-color var(--transition-base) var(--ease-premium);
}

.project-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-md);
  border-color: var(--color-border-strong);
}

.project-cover {
  position: relative;
  aspect-ratio: 16 / 10;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(145deg, var(--color-accent-soft), var(--color-bg-elevated-2));
  color: var(--color-accent);
  font-size: 2.5rem;
}

.category-badge {
  position: absolute;
  top: 0.6rem;
  right: 0.6rem;
  background: var(--color-bg-elevated);
  color: var(--color-accent);
  border: 1px solid var(--color-border);
  padding: 0.2rem 0.6rem;
  border-radius: var(--radius-pill);
  font-size: 0.7rem;
  font-weight: 600;
}

.project-title {
  padding: 1.25rem 1.4rem 1.5rem;
  font-size: 1.05rem;
  font-weight: 600;
}
</style>
