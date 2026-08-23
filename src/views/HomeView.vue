<script setup>
import HeroSection from '../components/sections/HeroSection.vue';
import ExperienceSection from '../components/sections/ExperienceSection.vue';
import SkillsSection from '../components/sections/SkillsSection.vue';
import CertificationsSection from '../components/sections/CertificationsSection.vue';
import ProjectsSection from '../components/sections/ProjectsSection.vue';
import ContactSection from '../components/sections/ContactSection.vue';
import SiteDither from '../components/layout/SiteDither.vue';
</script>

<template>
  <div>
    <SiteDither />
    <HeroSection />
    <ExperienceSection />
    <SkillsSection />
    <CertificationsSection />
    <ProjectsSection />
    <ContactSection />
  </div>
</template>
