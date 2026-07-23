<script setup>
import { ref, watch, computed } from 'vue';
import { globalState } from './state.js';
import SidebarMenu from './components/SidebarMenu.vue';
import LanguageSwitcher from './components/LanguageSwitcher.vue';
import Footer from './components/Footer.vue';

// Importation des pages (Composants)
import Home from './components/Home.vue';
import Experience from './components/Experience.vue';
import Certifications from './components/Certifications.vue';
import Contact from './components/Contact.vue';
import Skills from './components/Skills.vue';
import Projects from './components/Projects.vue';

// État de la navigation
const currentPage = ref('Home');
const isSidebarOpen = ref(false);

const toggleNav = () => isSidebarOpen.value = !isSidebarOpen.value;
const closeNav = () => isSidebarOpen.value = false;

// Fonction pour changer de page
const setPage = (pageName) => {
  currentPage.value = pageName;
  window.scrollTo(0, 0); // Remonter en haut de page
};

// Titres de pages en français et anglais
const pageTitles = {
  en: {
    Home: 'Home',
    Experience: 'Experience',
    Certifications: 'Education',
    Contact: 'Contact',
    Skills: 'Skills',
    Projects: 'Projects'
  },
  fr: {
    Home: 'Accueil',
    Experience: 'Expérience',
    Certifications: 'Formation',
    Contact: 'Contact',
    Skills: 'Compétences',
    Projects: 'Projets'
  }
};

// Mise à jour dynamique du titre de la page
const updatePageTitle = () => {
  const lang = globalState.lang;
  const pageTitle = pageTitles[lang][currentPage.value] || currentPage.value;
  document.title = `${pageTitle} - Fayala Hakim`;
};

// Surveiller les changements de page et de langue
watch([currentPage, () => globalState.lang], updatePageTitle, { immediate: true });
</script>

<template>
  <div class="app-container">
    <div class="sidebar-overlay" :class="{ active: isSidebarOpen }" @click="closeNav"></div>

    <button class="nav-toggle" @click="toggleNav" aria-label="Menu">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="3" y1="12" x2="21" y2="12"/>
        <line x1="3" y1="6" x2="21" y2="6"/>
        <line x1="3" y1="18" x2="21" y2="18"/>
      </svg>
    </button>

    <LanguageSwitcher />

    <SidebarMenu 
      :isOpen="isSidebarOpen" 
      @close="closeNav" 
      @change-page="setPage" 
    />

    <div class="main-content">
      <Home v-if="currentPage === 'Home'" @change-page="setPage" />
      <Experience v-if="currentPage === 'Experience'" />
      <Certifications v-if="currentPage === 'Certifications'" />
      <Contact v-if="currentPage === 'Contact'" />
      <Skills v-if="currentPage === 'Skills'" />
      <Projects v-if="currentPage === 'Projects'" />
    </div>
    
    <Footer />
  </div>
</template>

<style>
/* Importation du CSS Global */
@import './assets/main.css';

/* App container for footer positioning */
.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* Ajustement pour que le bouton burger reste visible au-dessus de tout */
.nav-toggle {
  z-index: 1100;
}
</style>
