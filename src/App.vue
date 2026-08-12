<script setup>
import { watch, computed } from 'vue';
import { globalState } from './state.js';
import { useLenis } from './composables/useLenis.js';

import AppNavbar from './components/layout/AppNavbar.vue';
import AppFooter from './components/layout/AppFooter.vue';

import HeroSection from './components/sections/HeroSection.vue';
import ExperienceSection from './components/sections/ExperienceSection.vue';
import SkillsSection from './components/sections/SkillsSection.vue';
import CertificationsSection from './components/sections/CertificationsSection.vue';
import ProjectsSection from './components/sections/ProjectsSection.vue';
import ContactSection from './components/sections/ContactSection.vue';

useLenis();

const pageTitle = computed(() => (globalState.lang === 'en' ? 'Fayala Hakim — Portfolio' : 'Fayala Hakim — Portfolio'));

watch(
  () => globalState.lang,
  () => {
    document.title = pageTitle.value;
  },
  { immediate: true },
);
</script>

<template>
  <div class="app-shell">
    <AppNavbar />

    <main>
      <HeroSection />
      <ExperienceSection />
      <SkillsSection />
      <CertificationsSection />
      <ProjectsSection />
      <ContactSection />
    </main>

    <AppFooter />
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
</style>
