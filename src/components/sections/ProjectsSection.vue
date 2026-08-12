<script setup>
import { ref, computed } from 'vue';
import { globalState } from '../../state.js';
import SectionShell from '../ui/SectionShell.vue';

const currentLang = computed(() => globalState.lang);

const projects = computed(() => {
  const isEn = currentLang.value === 'en';
  return [
    {
      id: 4,
      title: isEn ? 'Student Attendance System' : "Système de Gestion d'Absences",
      desc: isEn
        ? 'Full-stack web application to collect, store, and analyze student attendance data. Built with a MariaDB architecture and containerized for data consistency.'
        : 'Application web full-stack pour collecter, stocker et analyser les données de présence. Architecture basée sur MariaDB et conteneurisée pour la cohérence des données.',
      placeholder: '📊 Data App',
      tags: ['Python', 'SQL', 'Docker', 'Flask'],
      status: isEn ? 'COMPLETED' : 'TERMINÉ',
      statusClass: 'completed',
      roleLabel: isEn ? 'Role:' : 'Rôle :',
      role: isEn ? 'Backend & Data Dev' : 'Dév. Backend & Data',
      timeLabel: isEn ? 'Year:' : 'Année :',
      time: '2025',
      partnerLabel: isEn ? 'Stack:' : 'Stack :',
      partnerName: 'Flask / MariaDB',
      achievements: isEn
        ? ['💾 SQL Data Modeling', '🐳 Docker Containerization', '⚙️ Python ETL Logic']
        : ['💾 Modélisation Données SQL', '🐳 Conteneurisation Docker', '⚙️ Logique Traitement Python'],
      links: [{ label: 'GitLab', url: 'https://github.com/1p0tato1/Gestion-des-appels' }],
    },
    {
      id: 6,
      title: isEn ? 'Titanic Survival Prediction' : 'Prédiction de Survie du Titanic',
      desc: isEn
        ? 'End-to-end Machine Learning pipeline for the Titanic disaster. Features advanced feature engineering (Title extraction), median-based statistical imputation, and a hyperparameter-tuned Random Forest model reaching a 0.77990 score.'
        : "Pipeline complet de Machine Learning pour le Titanic. Inclut du feature engineering avancé (extraction de titres), de l'imputation statistique basée sur la médiane, et un modèle Random Forest optimisé atteignant un score de 0.77990.",
      placeholder: '🚢 Titanic ML',
      tags: ['Python', 'Scikit-Learn', 'Pandas', 'Seaborn'],
      status: isEn ? 'COMPLETED' : 'TERMINÉ',
      statusClass: 'completed',
      roleLabel: isEn ? 'Role:' : 'Rôle :',
      role: isEn ? 'ML Engineer' : 'Ingénieur ML',
      timeLabel: isEn ? 'Year:' : 'Année :',
      time: '2026',
      partnerLabel: isEn ? 'Context:' : 'Contexte :',
      partnerName: 'Kaggle Competition',
      partnerLink: 'https://www.kaggle.com/c/titanic',
      achievements: isEn
        ? ['🌲 Random Forest Optimization', '🔍 Feature Engineering (Titles)', '🏆 Top 25% Leaderboard']
        : ['🌲 Optimisation Random Forest', '🔍 Feature Engineering (Titres)', '🏆 Top 25% Classement'],
      links: [
        { label: isEn ? 'View PDF' : 'Voir PDF', url: 'https://github.com/1p0tato1/titanic-survival-prediction/blob/main/titanic_analysis_pdf.pdf' },
        { label: 'GitHub', url: 'https://github.com/1p0tato1/titanic-survival-prediction' },
      ],
    },
    {
      id: 7,
      title: isEn ? 'Telco Customer Churn Prediction' : "Prédiction d'Attrition Client (Telco)",
      desc: isEn
        ? 'End-to-end Machine Learning pipeline to predict customer churn. Features comprehensive EDA, SMOTE for imbalanced classes, and a hyperparameter-tuned XGBoost model prioritizing business revenue with an 82% Recall rate.'
        : "Pipeline complet de Machine Learning pour prédire l'attrition client. Inclut une EDA approfondie, l'utilisation de SMOTE pour les données déséquilibrées, et un modèle XGBoost optimisé atteignant un taux de rappel (Recall) de 82% pour maximiser la rétention.",
      placeholder: '📉 Telco Churn ML',
      tags: ['Python', 'Scikit-Learn', 'XGBoost', 'SMOTE', 'Pandas', 'Seaborn'],
      status: isEn ? 'COMPLETED' : 'TERMINÉ',
      statusClass: 'completed',
      roleLabel: isEn ? 'Role:' : 'Rôle :',
      role: isEn ? 'Data Scientist' : 'Data Scientist',
      timeLabel: isEn ? 'Year:' : 'Année :',
      time: '2026',
      partnerLabel: isEn ? 'Context:' : 'Contexte :',
      partnerName: 'Portfolio Project',
      achievements: isEn
        ? ['🚀 82% Recall with XGBoost', '⚖️ SMOTE for Imbalanced Data', '📊 Business-Driven Feature Importance']
        : ['🚀 Taux de rappel de 82% (XGBoost)', '⚖️ Rééquilibrage des données (SMOTE)', "📊 Focus sur l'impact métier"],
      links: [
        { label: isEn ? 'View PDF' : 'Voir PDF', url: 'https://github.com/1p0tato1/Telco-Model/blob/main/Telco-Analysis.pdf' },
        { label: 'GitHub', url: 'https://github.com/1p0tato1/Telco-Model' },
      ],
    },
    {
      id: 5,
      title: isEn ? 'Netflix Data Analysis' : 'Analyse de Données Netflix',
      desc: isEn
        ? 'Exploratory Data Analysis (EDA) of the Netflix catalog. Features advanced data cleaning, statistical imputation algorithms to recover missing directors/cast, and visualization of global content strategies.'
        : "Analyse exploratoire (EDA) du catalogue Netflix. Inclut un nettoyage avancé, des algorithmes d'imputation statistique pour récupérer les données manquantes et une visualisation des stratégies de contenu mondiales.",
      placeholder: '🎬 Netflix EDA',
      tags: ['Python', 'Pandas', 'Seaborn', 'Matplotlib'],
      status: isEn ? 'COMPLETED' : 'TERMINÉ',
      statusClass: 'completed',
      roleLabel: isEn ? 'Role:' : 'Rôle :',
      role: isEn ? 'Data Analyst' : 'Data Analyst',
      timeLabel: isEn ? 'Year:' : 'Année :',
      time: '2026',
      partnerLabel: isEn ? 'Context:' : 'Contexte :',
      partnerName: 'Data Science',
      achievements: isEn
        ? ['🤖 Statistical Imputation', '📊 Advanced Visualization', '🌍 Strategic Insights']
        : ['🤖 Imputation Statistique', '📊 Visualisation Avancée', '🌍 Insights Stratégiques'],
      links: [
        { label: isEn ? 'See Demo' : 'Voir la démo', url: 'https://1p0tato1.github.io/Netflix-dataset/index.html' },
        { label: 'GitHub', url: 'https://github.com/1p0tato1/Netflix-dataset' },
      ],
    },
    {
      id: 1,
      title: isEn ? 'Website Creation & SEO' : 'Création Site Web & SEO',
      desc: isEn
        ? 'Designed a functional website and enhanced its SEO to improve search visibility with my classmate.'
        : "Conception d'un site web fonctionnel et amélioration de son SEO pour améliorer la visibilité dans les résultats de recherche.",
      placeholder: '🔗 SEO',
      tags: ['HTML', 'CSS', 'JS', 'SEO'],
      status: isEn ? 'Completed' : 'Terminé',
      statusClass: 'completed',
      roleLabel: isEn ? 'Role:' : 'Rôle :',
      role: isEn ? 'Dev & Designer' : 'Dev & Designer',
      timeLabel: isEn ? 'Timeline:' : 'Durée :',
      time: isEn ? '3 months (2025)' : '3 mois (2025)',
      partnerLabel: isEn ? 'Teammate:' : 'Coéquipier :',
      partnerName: 'Louis Farge',
      partnerLink: 'https://www.linkedin.com/in/louis-farge-8a4a84295/',
      achievements: isEn
        ? ['✨ Functional & user-friendly website', '⚡ Improved SEO visibility', '📈 Enhanced ranking', '🤝 Team collaboration']
        : ['✨ Site fonctionnel et ergonomique', '⚡ Meilleure visibilité SEO', '📈 Classement amélioré', "🤝 Travail d'équipe"],
      links: [
        { label: isEn ? 'See Website' : 'Voir le site', url: 'https://leklarkifou.com/' },
        { label: 'GitHub', url: 'https://github.com/1p0tato1/SEO-Competition' },
      ],
    },
    {
      id: 2,
      title: isEn ? 'Falling Sand Game' : 'Jeu Falling Sand',
      desc: isEn
        ? 'Collaborated with a classmate to develop a recreation of the classic Falling Sand game using C++ and SFML.'
        : 'Développement d\'une recréation du jeu classique Falling Sand en utilisant C++ et SFML avec un camarade.',
      placeholder: '📱 Falling Sand',
      tags: ['C++', 'SFML'],
      status: isEn ? 'Completed' : 'Terminé',
      statusClass: 'completed',
      roleLabel: isEn ? 'Role:' : 'Rôle :',
      role: isEn ? 'Developer' : 'Développeur',
      timeLabel: isEn ? 'Timeline:' : 'Durée :',
      time: isEn ? '1 month (2025)' : '1 mois (2025)',
      partnerLabel: isEn ? 'Teammate:' : 'Coéquipier :',
      partnerName: 'Noah Soler',
      partnerLink: 'https://www.linkedin.com/in/noah-soler-9b0471267/',
      achievements: isEn
        ? ['🌍 Particle physics simulation', '🎮 Interactive materials', '⚡ Optimized rendering', '🤝 Pair programming']
        : ['🌍 Simulation physique particules', '🎮 Matériaux interactifs', '⚡ Rendu optimisé', '🤝 Pair programming'],
      links: [{ label: 'GitHub', url: 'https://github.com/Noanono/project_fall_sand' }],
    },
    {
      id: 3,
      title: isEn ? 'Pokémon Game Recreation' : 'Recréation Jeu Pokémon',
      desc: isEn
        ? 'Recreation of core mechanics from the classic Pokemon game, including battles, evolutions, and a Pokedex system.'
        : "Recréation des mécaniques principales du jeu Pokémon classique : combats, évolutions et système de Pokédex.",
      placeholder: '🐦 Pokémon',
      tags: ['C++'],
      status: isEn ? 'SUSPENDED' : 'SUSPENDU',
      statusClass: 'suspended',
      roleLabel: isEn ? 'Role:' : 'Rôle :',
      role: isEn ? 'Developer' : 'Développeur',
      timeLabel: isEn ? 'Year:' : 'Année :',
      time: '2025',
      partnerLabel: isEn ? 'Platform:' : 'Plateforme :',
      partnerName: 'PC',
      achievements: isEn ? ['📖 Functional Pokedex', '⚡ Sorting algorithms'] : ['📖 Pokédex fonctionnel', '⚡ Algorithmes de tri'],
      links: [{ label: 'GitHub', url: 'https://github.com/1p0tato1/Pokemon-Game' }],
    },
  ];
});

const currentProjectIndex = ref(0);
const nextProject = () => (currentProjectIndex.value = (currentProjectIndex.value + 1) % projects.value.length);
const prevProject = () => (currentProjectIndex.value = (currentProjectIndex.value - 1 + projects.value.length) % projects.value.length);
const goToProject = (index) => (currentProjectIndex.value = index);

let touchStartX = 0;
let touchEndX = 0;
const handleTouchStart = (e) => (touchStartX = e.touches[0].clientX);
const handleTouchEnd = (e) => {
  touchEndX = e.changedTouches[0].clientX;
  const diff = touchStartX - touchEndX;
  if (Math.abs(diff) > 50) (diff > 0 ? nextProject : prevProject)();
};

const getProjectClass = (index) => {
  if (index === currentProjectIndex.value) return 'active';
  const total = projects.value.length;
  const prevIndex = (currentProjectIndex.value - 1 + total) % total;
  const nextIndex = (currentProjectIndex.value + 1) % total;
  if (index === prevIndex) return 'prev';
  if (index === nextIndex) return 'next';
  return '';
};

const t = computed(() => {
  const isEn = currentLang.value === 'en';
  return {
    eyebrow: isEn ? 'Portfolio' : 'Portfolio',
    title: isEn ? 'My Projects' : 'Mes Projets',
    subtitle: isEn ? 'Showcasing my work and achievements' : 'Présentation de mon travail et de mes réalisations',
  };
});
</script>

<template>
  <SectionShell id="projects">
    <div class="section-header" v-reveal>
      <p class="eyebrow">{{ t.eyebrow }}</p>
      <h2 class="section-heading">{{ t.title }}</h2>
      <p class="section-subheading">{{ t.subtitle }}</p>
    </div>

    <div class="carousel-container" v-reveal="{ delay: 120 }">
      <button class="carousel-nav prev" type="button" @click="prevProject" aria-label="Previous">
        <i class="fas fa-chevron-left"></i>
      </button>

      <div class="projects-carousel" @touchstart="handleTouchStart" @touchend="handleTouchEnd">
        <div v-for="(project, index) in projects" :key="project.id" class="project-wrapper" :class="getProjectClass(index)">
          <div class="project-card">
            <div class="project-card-inner">
              <div class="project-card-front">
                <div class="project-image">
                  <span class="project-placeholder">{{ project.placeholder }}</span>
                </div>
                <div class="project-content-front">
                  <h3>{{ project.title }}</h3>
                  <p class="project-description-short">{{ project.desc }}</p>
                  <div class="project-tech-front">
                    <span v-for="tag in project.tags" :key="tag" class="tech-badge">{{ tag }}</span>
                  </div>
                  <span class="project-status" :class="project.statusClass">{{ project.status }}</span>
                </div>
              </div>

              <div class="project-card-back">
                <div class="project-content-back">
                  <h3>{{ project.title }}</h3>
                  <div class="project-details-back">
                    <div class="detail-item">
                      <span class="detail-label">{{ project.roleLabel }}</span>
                      <span class="detail-value">{{ project.role }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">{{ project.timeLabel }}</span>
                      <span class="detail-value">{{ project.time }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">{{ project.partnerLabel }}</span>
                      <span class="detail-value">
                        <a v-if="project.partnerLink" :href="project.partnerLink" target="_blank" rel="noopener noreferrer" class="detail-value-link">{{ project.partnerName }}</a>
                        <span v-else>{{ project.partnerName }}</span>
                      </span>
                    </div>
                  </div>
                  <div class="project-achievements-back">
                    <div v-for="(ach, i) in project.achievements" :key="i" class="achievement">{{ ach }}</div>
                  </div>
                  <div class="project-buttons">
                    <a v-for="link in project.links" :key="link.label" :href="link.url" target="_blank" rel="noopener noreferrer" class="btn btn-primary project-btn">{{ link.label }}</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button class="carousel-nav next" type="button" @click="nextProject" aria-label="Next">
        <i class="fas fa-chevron-right"></i>
      </button>
    </div>

    <div class="carousel-indicators">
      <button
        v-for="(proj, index) in projects"
        :key="proj.id"
        type="button"
        class="indicator"
        :class="{ active: index === currentProjectIndex }"
        :aria-label="`Go to project ${index + 1}`"
        @click="goToProject(index)"
      ></button>
    </div>
  </SectionShell>
</template>

<style scoped>
.section-header {
  text-align: center;
  margin-inline: auto;
  margin-bottom: 3rem;
  max-width: 640px;
}

.carousel-container {
  position: relative;
  max-width: 900px;
  margin: 0 auto;
  padding-inline: 60px;
  perspective: 1200px;
}

.projects-carousel {
  position: relative;
  height: 520px;
  width: 100%;
}

.carousel-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  color: var(--color-text);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-fast) var(--ease-premium);
}

.carousel-nav:hover {
  background: var(--color-accent);
  border-color: var(--color-accent);
  color: var(--color-accent-contrast);
}

.carousel-nav.prev {
  left: 0;
}

.carousel-nav.next {
  right: 0;
}

.carousel-indicators {
  display: flex;
  justify-content: center;
  gap: 0.6rem;
  margin-top: 2rem;
}

.indicator {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-border-strong);
  transition: all var(--transition-fast) var(--ease-premium);
}

.indicator.active {
  background: var(--color-accent);
  transform: scale(1.3);
}

.project-wrapper {
  position: absolute;
  inset: 0;
  opacity: 0;
  visibility: hidden;
  transition: all 0.6s var(--ease-premium);
  transform: scale(0.85);
}

.project-wrapper.active {
  opacity: 1;
  visibility: visible;
  transform: scale(1);
  z-index: 2;
}

.project-wrapper.prev {
  transform: scale(0.85) translateX(-80px);
}

.project-wrapper.next {
  transform: scale(0.85) translateX(80px);
}

.project-card {
  width: 100%;
  height: 100%;
  perspective: 1500px;
}

.project-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.8s var(--ease-premium);
  transform-style: preserve-3d;
}

.project-card:hover .project-card-inner {
  transform: rotateY(180deg);
}

.project-card-front,
.project-card-back {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-lg);
}

.project-card-front {
  display: flex;
  flex-direction: column;
}

.project-image {
  height: 190px;
  background: var(--color-bg-elevated-2);
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid var(--color-border);
}

.project-placeholder {
  font-size: 1.3rem;
  color: var(--color-text-tertiary);
  font-weight: 600;
}

.project-content-front {
  padding: 1.75rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  text-align: center;
}

.project-content-front h3 {
  font-size: 1.3rem;
  margin-bottom: 0.75rem;
}

.project-description-short {
  color: var(--color-text-secondary);
  font-size: 0.88rem;
  margin-bottom: 1.25rem;
  flex: 1;
}

.project-tech-front {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: center;
  margin-bottom: 1rem;
}

.tech-badge {
  background: var(--color-accent-soft);
  color: var(--color-accent);
  padding: 0.2rem 0.6rem;
  border-radius: var(--radius-pill);
  font-size: 0.7rem;
}

.project-status {
  display: inline-block;
  padding: 0.3rem 0.8rem;
  border-radius: var(--radius-pill);
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  align-self: center;
}

.project-status.completed {
  background: rgba(48, 180, 85, 0.15);
  color: var(--color-success);
}

.project-status.suspended {
  background: rgba(255, 69, 58, 0.15);
  color: var(--color-error);
}

.project-card-back {
  transform: rotateY(180deg);
  padding: 2rem 1.75rem;
  display: flex;
  align-items: center;
  border-color: var(--color-accent);
}

.project-content-back {
  width: 100%;
}

.project-content-back h3 {
  color: var(--color-accent);
  font-size: 1.25rem;
  margin-bottom: 1.25rem;
  text-align: center;
}

.project-details-back {
  text-align: left;
  background: var(--color-bg-elevated-2);
  padding: 1.1rem;
  border-radius: var(--radius-sm);
  margin-bottom: 1.1rem;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  padding-bottom: 0.4rem;
  border-bottom: 1px solid var(--color-border);
  font-size: 0.85rem;
}

.detail-item:last-child {
  border-bottom: none;
  margin-bottom: 0;
}

.detail-label {
  color: var(--color-text-tertiary);
}

.detail-value {
  font-weight: 500;
  text-align: right;
}

.detail-value-link {
  color: var(--color-accent);
}

.project-achievements-back {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 1.5rem;
  font-size: 0.85rem;
  color: var(--color-text-secondary);
}

.project-buttons {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
}

.project-btn {
  padding: 0.6rem 1.25rem;
  font-size: 0.82rem;
}

@media (max-width: 900px) {
  .carousel-container {
    padding-inline: 0;
    margin-top: 3.5rem;
  }

  .carousel-nav {
    top: -48px;
  }

  .carousel-nav.prev {
    left: 12px;
  }

  .carousel-nav.next {
    right: 12px;
  }
}

@media (max-width: 600px) {
  .projects-carousel {
    height: 620px;
  }

  .project-card-inner {
    transform: none !important;
  }

  .project-card-back {
    display: none;
  }
}
</style>
