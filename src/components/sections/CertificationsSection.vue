<script setup>
import { computed } from 'vue';
import { globalState } from '../../state.js';
import SectionShell from '../ui/SectionShell.vue';

const currentLang = computed(() => globalState.lang);

const translations = {
  en: {
    pageTitle: 'Diplomas & Certifications',
    pageSubtitle: 'My educational background and professional certifications',
    section1: 'Educational Diplomas',
    bacTitle: "Baccalaureat's Degree",
    institution: 'Les Elites High School',
    bacDesc: 'I obtained the Tunisian Baccalaureat in Technological Sciences with Mention Très Bien (Highest Honors). This diploma focuses on applied sciences and engineering-related disciplines, with main subjects including:',
    bacSubjects: [
      '<strong>Mathematics –</strong> algebra, calculus, and applied mathematics for engineering.',
      '<strong>Physics –</strong> mechanics, electricity, and electromagnetism.',
      '<strong>Mechanics –</strong> study of materials, kinematics, and applied mechanical systems.',
      '<strong>Electrical Engineering –</strong> circuits, electronics, and energy systems.',
      '<strong>Computer Science –</strong> introduction to algorithms and programming.',
    ],
    bacDownload: 'View Diploma (French Only)',

    section2: 'Online Learning',
    kaggleTitle: "Kaggle's Online Courses Certifications",
    kaggleDate: 'Issued: Summer 2025',
    kaggleDesc: 'I completed several Kaggle online course certifications, which gave me hands-on experience in data science, machine learning, and AI. They’re very practical, with interactive coding exercises and real-world projects that helped me strengthen my skills.',
    kaggleDownload: 'Download Kaggle Certificates',

    claudeTitle: 'Anthropic Academy Certification',
    claudeDate: 'Issued: 2026',
    claudeDesc: 'AI is becoming a central part of every field, so knowing how to use it well is just as important as knowing how to build with it. I completed these certifications to better understand how to work effectively with AI tools like Claude.',
    claudeDownload: 'Download Certificates',
  },
  fr: {
    pageTitle: 'Diplômes & Certifications',
    pageSubtitle: 'Mon parcours éducatif et mes certifications professionnelles',
    section1: 'Diplômes Éducatifs',
    bacTitle: 'Diplôme de Baccalauréat',
    institution: 'Lycée Les Élites',
    bacDesc: "J'ai obtenu le Baccalauréat tunisien en Sciences Technologiques avec Mention Très Bien. Ce diplôme se concentre sur les sciences appliquées et les disciplines liées à l'ingénierie, avec comme matières principales :",
    bacSubjects: [
      '<strong>Mathématiques –</strong> algèbre, calcul et mathématiques appliquées.',
      '<strong>Physique –</strong> mécanique, électricité et électromagnétisme.',
      '<strong>Mécanique –</strong> étude des matériaux et systèmes mécaniques.',
      '<strong>Génie Électrique –</strong> circuits, électronique et systèmes énergétiques.',
      '<strong>Informatique –</strong> introduction aux algorithmes et à la programmation.',
    ],
    bacDownload: 'Voir le Diplôme (Français)',

    section2: 'Apprentissage en Ligne',
    kaggleTitle: 'Certifications des Cours en Ligne Kaggle',
    kaggleDate: 'Délivré : Été 2025',
    kaggleDesc: "J'ai complété plusieurs certifications Kaggle, acquérant une expérience pratique en science des données, machine learning et IA grâce à des exercices de codage interactifs et des projets concrets.",
    kaggleDownload: 'Télécharger les Certificats Kaggle',

    claudeTitle: 'Certification Anthropic Academy',
    claudeDate: 'Délivré : 2026',
    claudeDesc: "L'IA prend une place de plus en plus centrale dans tous les domaines, donc savoir bien l'utiliser est tout aussi important que de savoir la développer. J'ai suivi ces certifications pour mieux comprendre comment travailler efficacement avec des outils IA comme Claude.",
    claudeDownload: 'Télécharger les Certificats',
  },
};

const t = computed(() => translations[currentLang.value]);
</script>

<template>
  <SectionShell id="certifications">
    <div class="section-header" v-reveal>
      <h2 class="section-heading">{{ t.pageTitle }}</h2>
      <p class="section-subheading">{{ t.pageSubtitle }}</p>
    </div>

    <div class="block" v-reveal="{ delay: 100 }">
      <h3 class="block-title">{{ t.section1 }}</h3>
      <div class="edu-card surface-card">
        <span class="edu-icon"><i class="fa-solid fa-graduation-cap"></i></span>
        <div>
          <h4>{{ t.bacTitle }}</h4>
          <p class="institution">{{ t.institution }}</p>
          <p class="year">2022</p>
          <p class="desc">{{ t.bacDesc }}</p>
          <p v-for="(subject, index) in t.bacSubjects" :key="index" class="desc" v-html="subject"></p>
          <a class="download-tag" href="/pdfs/Diplome-bac-fr.pdf" target="_blank" rel="noopener noreferrer">
            <i class="fas fa-arrow-up-right-from-square"></i> {{ t.bacDownload }}
          </a>
        </div>
      </div>
    </div>

    <div class="block" v-reveal="{ delay: 150 }">
      <h3 class="block-title">{{ t.section2 }}</h3>

      <div class="cert-card surface-card">
        <div class="cert-badge">
          <img src="/images/kaggle.png" alt="Kaggle Logo" />
        </div>
        <div class="cert-body">
          <h4>{{ t.kaggleTitle }}</h4>
          <p class="issuer">Kaggle · {{ t.kaggleDate }}</p>
          <p class="desc">{{ t.kaggleDesc }}</p>
          <div class="cert-skills">
            <span class="skill-tag">Machine Learning</span>
            <span class="skill-tag">Data Science</span>
          </div>
          <a class="download-tag" href="/pdfs/Certfis-Kaggle.pdf" target="_blank" rel="noopener noreferrer">
            <i class="fas fa-arrow-up-right-from-square"></i> {{ t.kaggleDownload }}
          </a>
        </div>
      </div>

      <div class="cert-card surface-card">
        <div class="cert-badge">
          <img src="/images/claude.png" alt="Claude Logo" />
        </div>
        <div class="cert-body">
          <h4>{{ t.claudeTitle }}</h4>
          <p class="issuer">Anthropic · {{ t.claudeDate }}</p>
          <p class="desc">{{ t.claudeDesc }}</p>
          <div class="cert-skills">
            <span class="skill-tag">AI Tools</span>
            <span class="skill-tag">Prompting</span>
          </div>
          <a class="download-tag" href="/pdfs/Certifs-Claude.pdf" target="_blank" rel="noopener noreferrer">
            <i class="fas fa-arrow-up-right-from-square"></i> {{ t.claudeDownload }}
          </a>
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
  margin-bottom: 3.5rem;
  max-width: min(960px, 100%);
  margin-inline: auto;
}

.block:last-child {
  margin-bottom: 0;
}

.block-title {
  font-size: 1.4rem;
  margin-bottom: 1.5rem;
  text-align: center;
}

.edu-card,
.cert-card {
  display: flex;
  gap: 1.25rem;
  padding: 2rem;
}

.cert-card + .cert-card {
  margin-top: 1.5rem;
}

.edu-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.edu-card h4,
.cert-body h4 {
  font-size: 1.2rem;
  margin-bottom: 0.35rem;
}

.institution {
  font-weight: 600;
  margin-bottom: 0.2rem;
}

.year {
  color: var(--color-text-tertiary);
  font-size: 0.85rem;
  margin-bottom: 0.9rem;
}

.desc {
  color: var(--color-text-secondary);
  line-height: 1.6;
  font-size: 0.9rem;
  margin-bottom: 0.6rem;
}

.download-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-accent);
  border: 1px solid var(--color-accent);
  background: var(--color-accent-soft);
  padding: 0.45rem 0.9rem;
  border-radius: var(--radius-pill);
  font-size: 0.8rem;
  font-weight: 600;
  margin-top: 0.5rem;
  transition: transform var(--transition-fast) var(--ease-premium);
}

.download-tag:hover {
  transform: translateY(-2px);
}

.cert-badge {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: #fff;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.cert-badge img {
  width: 60%;
  height: 60%;
  object-fit: contain;
}

.issuer {
  color: var(--color-text-tertiary);
  font-size: 0.85rem;
  margin-bottom: 0.75rem;
}

.cert-skills {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
  flex-wrap: wrap;
}

.skill-tag {
  background: var(--color-accent);
  color: var(--color-accent-contrast);
  padding: 0.25rem 0.7rem;
  border-radius: var(--radius-pill);
  font-size: 0.72rem;
  font-weight: 600;
}

@media (max-width: 600px) {
  .edu-card,
  .cert-card {
    flex-direction: column;
  }
}
</style>