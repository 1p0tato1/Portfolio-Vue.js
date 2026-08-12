<script setup>
import { ref, computed, onMounted } from 'vue';
import { globalState } from '../../state.js';
import SectionShell from '../ui/SectionShell.vue';

const showProgress = ref(false);
onMounted(() => {
  setTimeout(() => (showProgress.value = true), 300);
});

const t = computed(() => {
  const isEn = globalState.lang === 'en';
  return {
    eyebrow: isEn ? 'Expertise' : 'Expertise',
    title: isEn ? 'Skills' : 'Compétences',
    subtitle: isEn ? 'Discover the skills I have acquired throughout my journey' : "Découvrez les compétences que j'ai acquises tout au long de mon parcours",

    valTitle: isEn ? 'My Values' : 'Mes Valeurs',
    values: [
      { icon: 'fa-solid fa-bullseye', title: isEn ? 'Excellence' : 'Excellence', desc: isEn ? 'I aim for excellence in everything I do, continuously learning and improving to deliver the best possible results.' : "Je vise l'excellence dans tout ce que je fais, apprenant continuellement et m'améliorant pour fournir les meilleurs résultats possibles." },
      { icon: 'fa-solid fa-lightbulb', title: isEn ? 'Innovation' : 'Innovation', desc: isEn ? 'I adopt new technologies and creative approaches to solve complex problems and stay ahead of industry trends.' : "J'adopte de nouvelles technologies et des approches créatives pour résoudre des problèmes complexes et rester à la pointe des tendances." },
      { icon: 'fa-solid fa-handshake', title: isEn ? 'Integrity' : 'Intégrité', desc: isEn ? 'I believe in honest communication, ethical practices, and building trust through transparency and reliability.' : 'Je crois en une communication honnête, des pratiques éthiques, et la construction de la confiance par la transparence.' },
      { icon: 'fa-solid fa-seedling', title: isEn ? 'Growth' : 'Croissance', desc: isEn ? 'I am committed to continuous learning and personal development, always seeking new challenges.' : "Je m'engage dans l'apprentissage continu et le développement personnel, cherchant toujours de nouveaux défis." },
    ],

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

    evalTitle: isEn ? 'Personal Assessment' : 'Évaluation Personnelle',
    progCats: {
      web: isEn ? 'Web Development' : 'Développement Web',
      ml: 'Machine Learning',
      prog: isEn ? 'Programming' : 'Programmation',
      lang: isEn ? 'Languages' : 'Langues',
    },
    levels: {
      native: isEn ? 'Native' : 'Langue Maternelle',
      bilingual: isEn ? 'Bilingual' : 'Bilingue',
      pro: isEn ? 'Professional Proficiency' : 'Maîtrise Professionnelle',
      elem: isEn ? 'Elementary' : 'Élémentaire',
    },
  };
});

const techSkills = {
  langs: ['Python', 'C++', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'JAVA'],
  tools: ['Git & GitHub', 'VSCode', 'Linux'],
  db: ['MySQL', 'Python for ML', 'Data Analysis'],
  design: ['Canva', 'Adobe Illustrator', 'Adobe Photoshop'],
};

const progressBars = computed(() => [
  {
    title: t.value.progCats.web,
    bars: [
      { name: 'HTML', value: 90 },
      { name: 'CSS', value: 65 },
      { name: 'JavaScript', value: 40 },
      { name: 'TypeScript', value: 5 },
    ],
  },
  {
    title: t.value.progCats.ml,
    bars: [
      { name: 'Python (Pandas, Scikit-learn...)', value: 60 },
      { name: 'SQL', value: 40 },
    ],
  },
  {
    title: t.value.progCats.prog,
    bars: [
      { name: 'Python', value: 80 },
      { name: 'C++', value: 50 },
      { name: 'Java', value: 20 },
    ],
  },
  {
    title: t.value.progCats.lang,
    bars: [
      { name: 'Arabe', value: 100, level: t.value.levels.native },
      { name: 'Français', value: 95, level: t.value.levels.bilingual },
      { name: 'Anglais', value: 95, level: t.value.levels.pro },
      { name: 'Allemand', value: 30, level: t.value.levels.elem },
    ],
  },
]);
</script>

<template>
  <SectionShell id="skills">
    <div class="section-header" v-reveal>
      <p class="eyebrow">{{ t.eyebrow }}</p>
      <h2 class="section-heading">{{ t.title }}</h2>
      <p class="section-subheading">{{ t.subtitle }}</p>
    </div>

    <div class="block" v-reveal="{ delay: 100 }">
      <h3 class="block-title">{{ t.valTitle }}</h3>
      <div class="values-grid">
        <div v-for="(val, index) in t.values" :key="index" class="value-card surface-card">
          <span class="value-icon"><i :class="val.icon"></i></span>
          <h4>{{ val.title }}</h4>
          <p>{{ val.desc }}</p>
        </div>
      </div>
    </div>

    <div class="block" v-reveal="{ delay: 150 }">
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

    <div class="block" v-reveal="{ delay: 200 }">
      <h3 class="block-title">{{ t.evalTitle }}</h3>
      <div class="eval-grid">
        <div v-for="cat in progressBars" :key="cat.title" class="surface-card eval-card">
          <h4>{{ cat.title }}</h4>
          <div v-for="bar in cat.bars" :key="bar.name" class="skill-bar">
            <span class="skill-bar-name">
              {{ bar.name }}
              <span v-if="bar.level" class="skill-bar-level">{{ bar.level }}</span>
            </span>
            <div class="skill-track">
              <div class="skill-progress" :style="{ width: showProgress ? bar.value + '%' : '0%' }"></div>
            </div>
          </div>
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

.block {
  margin-bottom: 4rem;
}

.block:last-child {
  margin-bottom: 0;
}

.block-title {
  font-size: 1.4rem;
  margin-bottom: 2rem;
  text-align: center;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}

.value-card {
  padding: 1.75rem;
}

.value-icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--color-accent-soft);
  color: var(--color-accent);
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.value-card h4 {
  margin-bottom: 0.5rem;
  font-size: 1.05rem;
}

.value-card p {
  color: var(--color-text-secondary);
  font-size: 0.88rem;
  line-height: 1.6;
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

.eval-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.eval-card {
  padding: 1.75rem;
}

.eval-card h4 {
  text-align: center;
  margin-bottom: 1.25rem;
  font-size: 1rem;
  color: var(--color-accent);
}

.skill-bar {
  margin-bottom: 1.1rem;
}

.skill-bar:last-child {
  margin-bottom: 0;
}

.skill-bar-name {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  font-weight: 500;
  margin-bottom: 0.4rem;
}

.skill-bar-level {
  font-size: 0.72rem;
  color: var(--color-text-tertiary);
  font-style: italic;
}

.skill-track {
  width: 100%;
  height: 6px;
  background: var(--color-bg-elevated-2);
  border-radius: var(--radius-pill);
  overflow: hidden;
}

.skill-progress {
  height: 100%;
  background: var(--color-accent);
  border-radius: var(--radius-pill);
  width: 0;
  transition: width 1.2s var(--ease-premium);
}
</style>
