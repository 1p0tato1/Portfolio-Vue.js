<script setup>
import { computed } from 'vue';
import { globalState } from '../../state.js';
import SectionShell from '../ui/SectionShell.vue';

const t = computed(() => {
  const isEn = globalState.lang === 'en';
  return {
    title: isEn ? 'Skills' : 'Compétences',
    subtitle: isEn ? 'Discover the skills I have acquired throughout my journey' : "Découvrez les compétences que j'ai acquises tout au long de mon parcours",

    expTitle: isEn ? 'Skills & Expertise' : 'Compétences & Expertise',
    techTitle: isEn ? 'Technical Skills' : 'Compétences Techniques',
    softTitle: isEn ? 'Soft Skills' : 'Compétences Humaines',
    cats: {
      lang: isEn ? 'Programming Languages' : 'Langages de Programmation',
      tools: isEn ? 'Tools & Technologies' : 'Outils & Technologies',
      db: isEn ? 'Databases & Analytics' : 'Bases de Données & Analytique',
      design: isEn ? 'Design Software' : 'Logiciels de Design',
    },
    softList: isEn
      ? ['Teamwork & Collaboration', 'Adaptability & Versatility', 'Agile Method', 'Creativity & Innovation', 'Continuous Learning', 'Problem Solving', 'Communication Skills']
      : ["Travail d'Équipe & Collaboration", 'Adaptabilité & Polyvalence', 'Méthode Agile', 'Créativité & Innovation', 'Apprentissage Continu', 'Résolution de Problèmes', 'Compétences en Communication'],
  };
});

const techSkills = {
  langs: ['Python', 'C++', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'JAVA'],
  tools: ['Git & GitHub', 'VSCode', 'Linux'],
  db: ['MySQL', 'Python for ML', 'Data Analysis'],
  design: ['Canva', 'Adobe Illustrator', 'Adobe Photoshop'],
};
</script>

<template>
  <SectionShell id="skills">
    <div class="section-header" v-reveal>
      <h2 class="section-heading">{{ t.title }}</h2>
      <p class="section-subheading">{{ t.subtitle }}</p>
    </div>

    <div class="block" v-reveal="{ delay: 100 }">
      <h3 class="block-title">{{ t.expTitle }}</h3>
      <div class="expertise-grid">
        <div class="surface-card expertise-card">
          <h4><i class="fas fa-code"></i> {{ t.techTitle }}</h4>
          <div v-for="(items, key) in techSkills" :key="key" class="skill-group">
            <h5>{{ t.cats[key] }}</h5>
            <div class="skill-list">
              <span v-for="item in items" :key="item" class="skill-pill">{{ item }}</span>
            </div>
          </div>
        </div>

        <div class="surface-card expertise-card">
          <h4><i class="fas fa-users"></i> {{ t.softTitle }}</h4>
          <ul class="soft-skill-list">
            <li v-for="skill in t.softList" :key="skill"><span class="bullet"></span>{{ skill }}</li>
          </ul>
        </div>
      </div>
    </div>
  </SectionShell>
</template>

<style scoped>
.section-header {
  text-align: center;
  margin-inline: auto;
  margin-bottom: 4rem;
  max-width: 640px;
}

.block-title {
  font-size: 1.4rem;
  margin-bottom: 2rem;
  text-align: center;
}

.expertise-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.75rem;
}

.expertise-card {
  padding: 2rem;
}

.expertise-card > h4 {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 1.15rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--color-border);
}

.expertise-card > h4 i {
  color: var(--color-accent);
}

.skill-group {
  margin-bottom: 1.25rem;
}

.skill-group:last-child {
  margin-bottom: 0;
}

.skill-group h5 {
  font-size: 0.85rem;
  color: var(--color-text-secondary);
  margin-bottom: 0.6rem;
}

.skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.skill-pill {
  padding: 0.35rem 0.8rem;
  border-radius: var(--radius-pill);
  font-size: 0.8rem;
  background: var(--color-bg-elevated-2);
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  transition: all var(--transition-fast) var(--ease-premium);
}

.skill-pill:hover {
  border-color: var(--color-accent);
  color: var(--color-text);
}

.soft-skill-list li {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  color: var(--color-text-secondary);
  font-size: 0.92rem;
  margin-bottom: 0.85rem;
}

.bullet {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-accent);
  flex-shrink: 0;
}
</style>
