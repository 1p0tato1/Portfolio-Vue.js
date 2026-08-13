<script setup>
import { ref, computed } from 'vue';
import { globalState } from '../../state.js';
import SectionShell from '../ui/SectionShell.vue';

const currentLang = computed(() => globalState.lang);

const educationData = computed(() => {
  const isEn = currentLang.value === 'en';
  return [
    {
      id: 1,
      title: isEn
        ? 'Double Degree — Machine Learning and Data Mining (MLDM)'
        : 'Double Diplôme — Machine Learning and Data Mining (MLDM)',
      school: isEn ? 'Jean-Monnet University' : 'Université Jean-Monnet',
      location: 'Saint-Étienne, France',
      date: '2026 - 2027',
      desc: isEn
        ? 'This double degree is offered in partnership between my engineering school (Télécom Saint-Étienne) and Jean-Monnet University. I am following this track during the final year of my engineering studies, deepening my expertise in machine learning and data mining through research-oriented coursework and a dedicated project. Courses I am taking this year include:'
        : "Ce double diplôme est proposé dans le cadre d'un partenariat entre mon école d'ingénieur (Télécom Saint-Étienne) et l'Université Jean-Monnet. Je suis ce parcours durant la dernière année de mes études d'ingénieur, afin d'approfondir mes compétences en machine learning et en fouille de données à travers des enseignements orientés recherche et un projet dédié. Voici les cours que je suis cette année :",
      bullets: isEn
        ? [
            'Probabilistic Graphical Models',
            'Data Mining for Big Data',
            'Machine Learning and Data Mining Project',
            'Project Management',
            'Manutech Week',
          ]
        : [
            'Modèles Graphiques Probabilistes',
            'Fouille de Données pour le Big Data',
            'Projet Machine Learning et Data Mining',
            'Gestion de Projet',
            'Semaine Manutech',
          ],
      link: 'https://mldm.univ-st-etienne.fr/',
    },
    {
      id: 2,
      title: isEn ? 'Engineering Student' : 'Étudiant Ingénieur',
      school: 'Télécom Saint-Étienne',
      location: 'Saint-Étienne, France',
      date: '2024 - 2027',
      desc: isEn
        ? 'As an engineering student specializing in Software Architecture, I am developing strong skills in computer science, data science, and AI. My studies combine theoretical foundations with hands-on projects, DevOps practices, and teamwork.'
        : "En tant qu'étudiant ingénieur spécialisé en Architecture Logicielle, je développe de solides compétences en informatique, science des données et intelligence artificielle. Mes études combinent bases théoriques, projets pratiques, pratiques DevOps et travail d'équipe.",
      bullets: isEn
        ? ['Machine Learning', 'Deep Learning', 'Collaborative engineering projects', 'Data analysis & Mathematics']
        : ['Machine Learning', 'Deep Learning', "Projets d'ingénierie collaboratifs", 'Analyse de données & Mathématiques'],
      tags: ['Python', 'C++', 'HTML', 'CSS', 'JS', 'JAVA', 'SQL', 'Git'],
      link: 'https://www.telecom-st-etienne.fr/',
    },
    {
      id: 3,
      title: isEn ? 'Preparatory Class (CPGE TSI)' : 'Classe préparatoire (CPGE TSI)',
      school: 'Lycée Touchard Washington',
      location: 'Le Mans, France',
      date: '2022 - 2024',
      desc: isEn
        ? 'Two years of intensive studies in preparatory class TSI, building a solid foundation in mathematics, physics, and engineering sciences.'
        : "Deux années d'études intensives en classe préparatoire TSI, durant lesquelles j'ai construit une base solide en mathématiques, physique et sciences de l'ingénieur.",
      bullets: isEn
        ? ['Advanced Mathematics & Physics', 'Analytical thinking & Problem solving']
        : ['Mathématiques & Physique avancées', 'Esprit analytique & Résolution de problèmes'],
      tags: ['Maths', 'Physics', 'Mechanics', 'Electronics', 'Python'],
    },
    {
      id: 4,
      title: isEn ? 'Baccalaureat Degree' : 'Baccalauréat',
      school: 'Lycée Les Élites',
      location: 'Sousse, Tunisie',
      date: '2021 - 2022',
      desc: isEn
        ? 'Obtained the Tunisian Baccalaureat in Technical Sciences with Highest Honors (Mention Très Bien).'
        : "J'ai obtenu le Baccalauréat tunisien en Sciences Techniques avec Mention Très Bien.",
      bullets: [],
      tags: ['Maths', 'Physics', 'Mechanics', 'Electronics', 'Python'],
    },
  ];
});

const experienceData = ref([
  {
    id: 4,
    roleFr: 'Stagiaire Chercheur',
    roleEn: 'Research Intern',
    company: 'Laboratoire Hubert Curien',
    locationFr: 'Saint-Étienne, France - Juillet 2026',
    locationEn: 'Saint-Étienne, France - July 2026',
    logo: '/images/labhc.png',
    link: 'https://laboratoirehubertcurien.univ-st-etienne.fr/en/index.html',
    resources: [
      {
        labelFr: 'Voir le code (GitHub)',
        labelEn: 'View code (GitHub)',
        url: 'https://github.com/1p0tato1/SemanticCurves',
        icon: 'fa-brands fa-github',
      },
      {
        labelFr: 'Rapport de stage (PDF)',
        labelEn: 'Internship report (PDF)',
        url: '/pdfs/SemanticCurves.pdf',
        icon: 'fas fa-file-pdf',
      },
    ],
    sections: [
      {
        titleFr: 'Informations sur le Laboratoire',
        titleEn: 'About the Laboratory',
        contentFr:
          'Le Laboratoire Hubert Curien (UMR CNRS 6524) est un laboratoire de recherche multidisciplinaire spécialisé notamment en sciences des données et intelligence artificielle. Situé à Saint-Étienne, il regroupe des chercheurs de renommée internationale travaillant sur des thématiques innovantes en apprentissage automatique et traitement du langage naturel.',
        contentEn:
          'The Laboratoire Hubert Curien (UMR CNRS 6524) is a multidisciplinary research laboratory, notably specializing in data science and artificial intelligence. Located in Saint-Étienne, it brings together internationally renowned researchers working on innovative themes in machine learning and natural language processing.',
        isOpen: false,
      },
      {
        titleFr: 'Informations sur le stage',
        titleEn: 'About the internship',
        contentFr:
          "Ce stage de recherche porte sur les représentations de phrases en NLP. Plutôt que de résumer une phrase en un seul vecteur (pooling classique), j'ai étudié une approche alternative : représenter chaque phrase comme une trajectoire d'embeddings de tokens dans l'espace de représentation d'un modèle de langage pré-entraîné. L'objectif était de déterminer si la géométrie de ces trajectoires (leur forme, leur dynamique) permet de mieux capturer la similarité sémantique entre phrases que les méthodes de pooling classiques.",
        contentEn:
          "This research internship focuses on sentence representations in NLP. Instead of collapsing a sentence into a single vector (classical pooling), I studied an alternative approach: representing each sentence as a trajectory of token embeddings in the representation space of a pretrained language model. The goal was to determine whether the geometry of these trajectories (their shape, their dynamics) better captures semantic similarity between sentences than classical pooling methods.",
        isOpen: false,
      },
      {
        titleFr: 'Responsabilités Principales',
        titleEn: 'Main Responsibilities',
        contentListFr: [
          "Extraction de trajectoires d'embeddings de tokens sur plusieurs architectures de modèles.",
          "Implémentation et évaluation de différentes métriques de distance entre trajectoires.",
          'Conception de transformations géométriques pour améliorer la comparaison des trajectoires.',
          'Évaluation systématique sur plusieurs benchmarks et pour chaque couche des modèles.',
          "Fine-tuning de modèles avec une fonction de perte Soft-DTW pour optimiser la géométrie des trajectoires.",
        ],
        contentListEn: [
          'Extracted token embedding trajectories across multiple model architectures.',
          'Implemented and evaluated different distance metrics between trajectories.',
          'Designed geometric transformations to improve trajectory comparison.',
          'Ran systematic evaluations across multiple benchmarks and across model layers.',
          'Fine-tuned models using a Soft-DTW loss function to optimize trajectory geometry.',
        ],
        isOpen: false,
      },
    ],
  },
  {
    id: 1,
    roleFr: 'Responsable Communication',
    roleEn: 'Communication Manager',
    company: 'Inspire JE',
    locationFr: 'Saint-Étienne, France - de Avril 2025 à Avril 2026',
    locationEn: 'Saint-Étienne, France - From April 2025 to April 2026',
    logo: '/images/inspire.png',
    link: 'https://inspire-telecom.com',
    sections: [
      {
        titleFr: "Qu'est-ce qu'une Junior Entreprise ?",
        titleEn: 'What is a Junior Enterprise?',
        contentFr:
          'Une Junior Entreprise est une organisation à but non lucratif dirigée par des étudiants, fournissant des services professionnels aux entreprises tout en offrant une première expérience concrète du monde du travail.',
        contentEn:
          'A Junior Enterprise is a non-profit organization run by students, providing professional services to companies while offering a first hands-on experience of the professional world.',
        isOpen: false,
      },
      {
        titleFr: 'Responsabilités Principales',
        titleEn: 'Main Responsibilities',
        contentListFr: [
          'Gérer la présence sur les réseaux sociaux (Instagram, LinkedIn).',
          'Développer des stratégies de communication.',
          'Créer des visuels et campagnes engageants.',
          "Surveiller les métriques d'engagement.",
        ],
        contentListEn: [
          'Manage social media presence (Instagram, LinkedIn).',
          'Develop communication strategies.',
          'Create engaging visuals and campaigns.',
          'Monitor engagement metrics.',
        ],
        isOpen: false,
      },
    ],
  },
  {
    id: 2,
    roleFr: 'Employé Polyvalent',
    roleEn: 'Retail Associate',
    company: 'Intermarché Bergson',
    locationFr: 'Saint-Étienne, France - 2025',
    locationEn: 'Saint-Étienne, France - 2025',
    logo: '/images/intermarche.png',
    link: '#',
    sections: [
      {
        titleFr: 'Responsabilités Principales',
        titleEn: 'Main Responsibilities',
        contentListFr: [
          'Assister les clients et fournir des conseils.',
          "Gérer le réapprovisionnement et l'étiquetage.",
          'Soutenir les opérations logistiques.',
          'Service client et orientation.',
          "Travail d'équipe dans un environnement dynamique.",
        ],
        contentListEn: [
          'Assist customers and provide advice.',
          'Manage restocking and labeling.',
          'Support logistics operations.',
          'Customer service and guidance.',
          'Teamwork in a dynamic environment.',
        ],
        isOpen: false,
      },
    ],
  },
  {
    id: 3,
    roleFr: 'Employé Polyvalent',
    roleEn: 'Retail Associate',
    company: 'Intermarché Cagnes-sur-mer',
    locationFr: 'Cagnes-sur-mer, France - 2023',
    locationEn: 'Cagnes-sur-mer, France - 2023',
    logo: '/images/intermarche.png',
    link: '#',
    sections: [
      {
        titleFr: 'Responsabilités Principales',
        titleEn: 'Main Responsibilities',
        contentListFr: [
          'Assister les clients et fournir des conseils.',
          "Gérer le réapprovisionnement et l'étiquetage.",
          'Soutenir les opérations logistiques.',
          'Service client et orientation.',
          "Travail d'équipe dans un environnement dynamique.",
        ],
        contentListEn: [
          'Assist customers and provide advice.',
          'Manage restocking and labeling.',
          'Support logistics operations.',
          'Customer service and guidance.',
          'Teamwork in a dynamic environment.',
        ],
        isOpen: false,
      },
    ],
  },
]);

const toggleSection = (expIndex, sectionIndex) => {
  experienceData.value[expIndex].sections[sectionIndex].isOpen =
    !experienceData.value[expIndex].sections[sectionIndex].isOpen;
};

const t = computed(() => {
  const isEn = currentLang.value === 'en';
  return {
    title: isEn ? 'Education & Experience' : 'Éducation et Expérience',
    subtitle: isEn ? 'My professional background and achievements' : 'Mon parcours professionnel et mes réalisations',
    sectionEdu: isEn ? 'Education' : 'Éducation',
    sectionExp: isEn ? 'Professional Experience' : 'Expérience Professionnelle',
    moreDetails: isEn ? 'More details' : 'Plus de détails',
  };
});
</script>

<template>
  <SectionShell id="experience">
    <div class="section-header" v-reveal>
      <h2 class="section-heading">{{ t.title }}</h2>
      <p class="section-subheading">{{ t.subtitle }}</p>
    </div>

    <div class="block" v-reveal="{ delay: 100 }">
      <h3 class="block-title">{{ t.sectionEdu }}</h3>
      <div class="timeline">
        <div v-for="edu in educationData" :key="edu.id" class="timeline-item">
          <div class="timeline-marker"></div>
          <div class="timeline-content surface-card">
            <div class="job-header">
              <h4>{{ edu.title }}</h4>
              <span class="company">{{ edu.school }}</span>
              <span class="location" v-if="edu.location">{{ edu.location }}</span>
              <span class="duration">{{ edu.date }}</span>
            </div>
            <p class="job-desc">{{ edu.desc }}</p>
            <ul v-if="edu.bullets.length" class="job-bullets">
              <li v-for="(bullet, i) in edu.bullets" :key="i">{{ bullet }}</li>
            </ul>
            <div class="tech-tags" v-if="edu.tags">
              <span v-for="(tag, k) in edu.tags" :key="k" class="tech-tag">{{ tag }}</span>
            </div>
            <a
              v-if="edu.link"
              class="details-link"
              :href="edu.link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i class="fas fa-arrow-up-right-from-square"></i> {{ t.moreDetails }}
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="block" v-reveal="{ delay: 180 }">
      <h3 class="block-title">{{ t.sectionExp }}</h3>
      <div class="cards-grid">
        <div v-for="(exp, expIndex) in experienceData" :key="exp.id" class="exp-card surface-card">
          <a :href="exp.link" target="_blank" rel="noopener noreferrer" class="exp-logo-link">
            <img :src="exp.logo" :alt="'Logo ' + exp.company" class="exp-logo" />
          </a>
          <h4>{{ currentLang === 'en' ? exp.roleEn : exp.roleFr }}</h4>
          <span class="company">{{ exp.company }}</span>
          <p class="exp-location">{{ currentLang === 'en' ? exp.locationEn : exp.locationFr }}</p>

          <div v-for="(section, secIndex) in exp.sections" :key="secIndex" class="accordion">
            <button
              type="button"
              class="accordion-toggle"
              :class="{ active: section.isOpen }"
              @click="toggleSection(expIndex, secIndex)"
            >
              <span>{{ currentLang === 'en' ? section.titleEn : section.titleFr }}</span>
              <i class="fas fa-chevron-down"></i>
            </button>
            <div class="accordion-body" :style="{ display: section.isOpen ? 'block' : 'none' }">
              <p v-if="section.contentFr">{{ currentLang === 'en' ? section.contentEn : section.contentFr }}</p>
              <ul v-if="section.contentListFr">
                <li v-for="(item, i) in currentLang === 'en' ? section.contentListEn : section.contentListFr" :key="i">
                  {{ item }}
                </li>
              </ul>
            </div>
          </div>

          <div v-if="exp.resources" class="exp-resources">
            <a
              v-for="(res, ri) in exp.resources"
              :key="ri"
              class="download-tag"
              :href="res.url"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i :class="res.icon"></i> {{ currentLang === 'en' ? res.labelEn : res.labelFr }}
            </a>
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

.timeline {
  position: relative;
  padding-left: 1.5rem;
  border-left: 2px solid var(--color-border);
  max-width: min(960px, 100%);
  margin-inline: auto;
}

.timeline-item {
  position: relative;
  margin-bottom: 2rem;
}

.timeline-item:last-child {
  margin-bottom: 0;
}

.timeline-marker {
  position: absolute;
  left: -1.62rem;
  top: 1.6rem;
  width: 10px;
  height: 10px;
  background: var(--color-accent);
  border-radius: 50%;
}

.timeline-content {
  padding: 1.75rem;
}

.job-header h4 {
  font-size: 1.15rem;
  margin-bottom: 0.3rem;
}

.company {
  color: var(--color-accent);
  font-weight: 600;
  display: block;
  margin-bottom: 0.25rem;
  font-size: 0.92rem;
}

.location {
  display: block;
  color: var(--color-text-tertiary);
  font-size: 0.85rem;
  margin-bottom: 0.4rem;
}

.duration {
  display: inline-block;
  background: var(--color-accent-soft);
  color: var(--color-accent);
  padding: 2px 10px;
  border-radius: var(--radius-pill);
  font-size: 0.75rem;
  margin-bottom: 0.9rem;
}

.job-desc {
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin-bottom: 0.75rem;
  font-size: 0.92rem;
}

.job-bullets {
  padding-left: 1.1rem;
  color: var(--color-text-secondary);
  font-size: 0.88rem;
  margin-bottom: 0.75rem;
}

.job-bullets li {
  list-style: disc;
  margin-bottom: 0.3rem;
}

.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 0.75rem;
}

.tech-tag {
  background: var(--color-bg-elevated-2);
  border: 1px solid var(--color-border);
  padding: 0.25rem 0.65rem;
  border-radius: var(--radius-pill);
  font-size: 0.72rem;
  color: var(--color-text-secondary);
}

.details-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-accent);
  border: 1px solid var(--color-accent);
  background: var(--color-accent-soft);
  padding: 0.4rem 0.85rem;
  border-radius: var(--radius-pill);
  font-size: 0.78rem;
  font-weight: 600;
  transition: transform var(--transition-fast) var(--ease-premium);
}

.details-link:hover {
  transform: translateY(-2px);
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.75rem;
}

.exp-card {
  padding: 1.75rem;
  text-align: center;
}

.exp-logo-link {
  display: inline-block;
  margin-bottom: 1rem;
}

.exp-logo {
  height: 52px;
  width: auto;
  object-fit: contain;
  margin-inline: auto;
  background: #fff;
  padding: 6px;
  border-radius: var(--radius-sm);
}

.exp-card h4 {
  font-size: 1.1rem;
  margin-bottom: 0.25rem;
}

.exp-location {
  color: var(--color-text-tertiary);
  font-size: 0.85rem;
  margin-bottom: 1rem;
}

.accordion {
  margin-top: 0.9rem;
  border-top: 1px solid var(--color-border);
  padding-top: 0.9rem;
  text-align: left;
}

.accordion-toggle {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  color: var(--color-accent);
  font-weight: 600;
  font-size: 0.88rem;
  padding: 0.4rem 0.2rem;
}

.accordion-toggle i {
  font-size: 0.75rem;
  transition: transform var(--transition-fast) var(--ease-premium);
}

.accordion-toggle.active i {
  transform: rotate(180deg);
}

.accordion-body {
  padding: 0.75rem 0.2rem 0.2rem;
  font-size: 0.85rem;
  color: var(--color-text-secondary);
}

.accordion-body ul {
  padding-left: 1.1rem;
}

.accordion-body li {
  list-style: disc;
  margin-bottom: 0.3rem;
}

.exp-resources {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.6rem;
  margin-top: 1.25rem;
  border-top: 1px solid var(--color-border);
  padding-top: 1rem;
}

.exp-resources .download-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-accent);
  border: 1px solid var(--color-accent);
  background: var(--color-accent-soft);
  padding: 0.4rem 0.85rem;
  border-radius: var(--radius-pill);
  font-size: 0.78rem;
  font-weight: 600;
  transition: transform var(--transition-fast) var(--ease-premium);
}

.exp-resources .download-tag:hover {
  transform: translateY(-2px);
}
</style>