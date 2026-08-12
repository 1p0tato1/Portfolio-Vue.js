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
      title: isEn ? 'Engineering Student' : 'Étudiant en Ingénierie',
      school: 'Télécom Saint-Étienne',
      location: '',
      date: '2024 - 2027',
      desc: isEn
        ? 'As an engineering student, I am developing strong skills in computer science, data science, and AI. My studies combine theoretical knowledge with practical projects.'
        : "En tant qu'étudiant en ingénierie, je développe de solides compétences en informatique, science des données et intelligence artificielle. Mes études combinent connaissances théoriques et projets pratiques.",
      bullets: isEn
        ? ['C++, Python, HTML, CSS, JS, JAVA, SQL, Git', 'Cybersecurity fundamentals', 'Collaborative engineering projects', 'Data analysis & Mathematics']
        : ['C++, Python, HTML, CSS, JS, JAVA, SQL, Git', 'Fondamentaux de la cybersécurité', "Projets d'ingénierie collaboratifs", 'Analyse de données & Mathématiques'],
      tags: ['C++', 'HTML', 'CSS', 'JS', 'JAVA', 'SQL', 'Git'],
    },
    {
      id: 2,
      title: isEn ? 'Preparatory Class (CPGE TSI)' : 'Classe préparatoire (CPGE TSI)',
      school: 'Lycée Touchard Washington',
      location: 'Le Mans, France',
      date: '2022 - 2024',
      desc: isEn
        ? 'Two years of intensive studies building a solid foundation in mathematics, physics, and engineering sciences.'
        : "Pendant deux années d'études intensives, j'ai construit une base solide en mathématiques, physique et sciences de l'ingénieur.",
      bullets: isEn
        ? ['Advanced Mathematics & Physics', 'Analytical thinking & Problem solving']
        : ['Mathématiques & Physique avancées', 'Esprit analytique & Résolution de problèmes'],
      tags: ['Python', 'Maths', 'Physique', 'Mécanique'],
    },
    {
      id: 3,
      title: isEn ? 'Baccalaureat Degree' : 'Baccalauréat',
      school: 'Lycée Les Élites',
      location: 'Sousse, Tunisie',
      date: '2018 - 2020',
      desc: isEn
        ? 'Obtained the Tunisian Baccalaureat in Technical Sciences with Highest Honors.'
        : 'J\'ai obtenu le Baccalauréat tunisien en Sciences Techniques avec Mention Très Bien.',
      bullets: [],
      tags: ['Maths', 'Physique', 'Tech'],
    },
  ];
});

const experienceData = ref([
  {
    id: 1,
    roleFr: 'Responsable Communication',
    roleEn: 'Communication Manager',
    company: 'Inspire JE',
    locationFr: 'Saint-Étienne, France - Actuellement...',
    locationEn: 'Saint-Étienne, France - Currently...',
    logo: '/images/inspire.png',
    link: 'https://inspire-telecom.com',
    sections: [
      {
        titleFr: "Qu'est-ce qu'une Junior Entreprise ?",
        titleEn: 'What is a Junior Enterprise?',
        contentFr: 'Une Junior Entreprise est une organisation à but non lucratif dirigée par des étudiants, fournissant des services professionnels aux entreprises.',
        contentEn: 'A Junior Enterprise is a non-profit organization run by students, providing professional services to companies.',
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
    eyebrow: isEn ? 'Background' : 'Parcours',
    title: isEn ? 'Education & Experience' : 'Éducation et Expérience',
    subtitle: isEn ? 'My professional background and achievements' : 'Mon parcours professionnel et mes réalisations',
    sectionEdu: isEn ? 'Education' : 'Éducation',
    sectionExp: isEn ? 'Professional Experience' : 'Expérience Professionnelle',
  };
});
</script>

<template>
  <SectionShell id="experience">
    <div class="section-header" v-reveal>
      <p class="eyebrow">{{ t.eyebrow }}</p>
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
            <div class="tech-tags">
              <span v-for="(tag, k) in edu.tags" :key="k" class="tech-tag">{{ tag }}</span>
            </div>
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
}

.tech-tag {
  background: var(--color-bg-elevated-2);
  border: 1px solid var(--color-border);
  padding: 0.25rem 0.65rem;
  border-radius: var(--radius-pill);
  font-size: 0.72rem;
  color: var(--color-text-secondary);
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
</style>
