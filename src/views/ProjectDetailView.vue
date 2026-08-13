<script setup>
import { computed, watchEffect } from 'vue';
import { useRoute } from 'vue-router';
import { globalState } from '../state.js';
import { useProjects } from '../composables/useProjects.js';
import { useLenis } from '../composables/useLenis.js';
import AppButton from '../components/ui/AppButton.vue';

const route = useRoute();
const currentLang = computed(() => globalState.lang);
const { getProjectById } = useProjects();
const { scrollTo } = useLenis();

const project = computed(() => getProjectById(route.params.id));

watchEffect(() => {
  if (project.value) document.title = `${project.value.title} — Fayala Hakim`;
});

const t = computed(() => {
  const isEn = currentLang.value === 'en';
  return {
    back: isEn ? 'Back to projects' : 'Retour aux projets',
    roleLabel: isEn ? 'Role' : 'Rôle',
    timeLabel: isEn ? 'Year' : 'Année',
    notFound: isEn ? 'Project not found.' : 'Projet introuvable.',
  };
});

const backToProjects = () => scrollTo('#projects');
</script>

<template>
  <div class="project-detail container">
    <RouterLink :to="{ name: 'home', hash: '#projects' }" class="back-link" @click="backToProjects">
      <i class="fas fa-arrow-left"></i> {{ t.back }}
    </RouterLink>

    <template v-if="project">
      <div class="detail-header" v-reveal>
        <div class="detail-cover">
          <i :class="project.coverIcon"></i>
        </div>
        <div class="detail-heading">
          <div class="badge-row">
            <span class="project-status" :class="project.statusClass">{{ project.status }}</span>
            <span class="category-badge">{{ project.category }}</span>
          </div>
          <h1 class="detail-title">{{ project.title }}</h1>
          <div class="detail-tags">
            <span v-for="tag in project.tags" :key="tag" class="tech-badge">{{ tag }}</span>
          </div>
        </div>
      </div>

      <div class="detail-grid">
        <div class="detail-main" v-reveal="{ delay: 80 }">
          <p class="detail-desc">{{ project.desc }}</p>

          <ul v-if="project.achievements.length" class="achievements">
            <li v-for="(ach, i) in project.achievements" :key="i">
              <i :class="ach.icon"></i>
              <span>{{ ach.text }}</span>
            </li>
          </ul>

          <div class="detail-links">
            <AppButton
              v-for="link in project.links"
              :key="link.label"
              :href="link.url"
              target="_blank"
              :variant="link.icon.includes('github') ? 'primary' : 'secondary'"
            >
              <i :class="link.icon"></i> {{ link.label }}
            </AppButton>
          </div>
        </div>

        <aside class="detail-meta surface-card" v-reveal="{ delay: 140 }">
          <div class="meta-item">
            <span class="meta-label">{{ t.roleLabel }}</span>
            <span class="meta-value">{{ project.role }}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">{{ t.timeLabel }}</span>
            <span class="meta-value">{{ project.time }}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">{{ project.partnerLabel }}</span>
            <span class="meta-value">
              <a v-if="project.partnerLink" :href="project.partnerLink" target="_blank" rel="noopener noreferrer" class="meta-link">{{ project.partnerName }}</a>
              <span v-else>{{ project.partnerName }}</span>
            </span>
          </div>
        </aside>
      </div>
    </template>

    <p v-else class="not-found">{{ t.notFound }}</p>
  </div>
</template>

<style scoped>
.project-detail {
  padding-top: calc(var(--nav-height) + 3rem);
  padding-bottom: 6rem;
  min-height: 100vh;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  color: var(--color-text-secondary);
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: 2.5rem;
  transition: color var(--transition-fast) var(--ease-premium);
}

.back-link:hover {
  color: var(--color-accent);
}

.detail-header {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-bottom: 3rem;
}

.detail-cover {
  aspect-ratio: 21 / 9;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(145deg, var(--color-accent-soft), var(--color-bg-elevated-2));
  color: var(--color-accent);
  font-size: clamp(3rem, 8vw, 5rem);
}

.badge-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem;
}

.detail-title {
  font-size: clamp(2rem, 4vw, 3rem);
  margin: 0.75rem 0 1rem;
}

.detail-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tech-badge {
  background: var(--color-accent-soft);
  color: var(--color-accent);
  padding: 0.3rem 0.8rem;
  border-radius: var(--radius-pill);
  font-size: 0.78rem;
  font-weight: 500;
}

.project-status {
  display: inline-block;
  padding: 0.3rem 0.8rem;
  border-radius: var(--radius-pill);
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
}

.project-status.completed {
  background: rgba(48, 180, 85, 0.15);
  color: var(--color-success);
}

.project-status.ongoing {
  background: var(--color-accent-soft);
  color: var(--color-accent);
}

.project-status.suspended {
  background: rgba(255, 69, 58, 0.15);
  color: var(--color-error);
}

.category-badge {
  background: var(--color-bg-elevated);
  color: var(--color-accent);
  border: 1px solid var(--color-border);
  padding: 0.2rem 0.6rem;
  border-radius: var(--radius-pill);
  font-size: 0.7rem;
  font-weight: 600;
}

.detail-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
}

.detail-desc {
  font-size: 1.1rem;
  line-height: 1.7;
  color: var(--color-text-secondary);
  margin-bottom: 2rem;
}

.achievements {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  margin-bottom: 2.5rem;
}

.achievements li {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  font-size: 0.95rem;
  color: var(--color-text);
}

.achievements i {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--color-accent-soft);
  color: var(--color-accent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.95rem;
}

.detail-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.detail-meta {
  padding: 1.75rem;
  height: fit-content;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.meta-item {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding-bottom: 1.1rem;
  border-bottom: 1px solid var(--color-border);
}

.meta-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.meta-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-tertiary);
}

.meta-value {
  font-size: 0.95rem;
  font-weight: 500;
}

.meta-link {
  color: var(--color-accent);
}

.not-found {
  color: var(--color-text-secondary);
  padding-block: 4rem;
  text-align: center;
}

@media (min-width: 900px) {
  .detail-header {
    flex-direction: row;
    align-items: center;
  }

  .detail-cover {
    flex: 1;
    aspect-ratio: 4 / 3;
  }

  .detail-heading {
    flex: 1;
  }

  .detail-grid {
    grid-template-columns: 2fr 1fr;
  }
}
</style>
