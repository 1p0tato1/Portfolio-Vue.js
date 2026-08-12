<script setup>
import { computed } from 'vue';
import { globalState } from '../../state.js';
import SectionShell from '../ui/SectionShell.vue';
import AppButton from '../ui/AppButton.vue';

const currentLang = computed(() => globalState.lang);

const t = computed(() => {
  const isEn = currentLang.value === 'en';
  return {
    eyebrow: 'Contact',
    title: isEn ? 'Connect With Me' : 'Connectez-vous avec Moi',
    subtitle: isEn
      ? 'The fastest ways to reach me.'
      : 'Les moyens les plus rapides de me contacter.',
  };
});
</script>

<template>
  <SectionShell id="contact">
    <div class="contact-content" v-reveal>
      <p class="eyebrow">{{ t.eyebrow }}</p>
      <h2 class="section-heading">{{ t.title }}</h2>
      <p class="section-subheading">{{ t.subtitle }}</p>

      <div class="contact-actions">
        <AppButton href="https://www.linkedin.com/in/hakim-fayala/" target="_blank">
          <i class="fa-brands fa-linkedin-in"></i> LinkedIn
        </AppButton>
        <AppButton href="https://github.com/1p0tato1" target="_blank" variant="secondary">
          <i class="fa-brands fa-github"></i> GitHub
        </AppButton>
        <AppButton href="mailto:hfayala53@gmail.com" variant="secondary">
          <i class="fa-solid fa-envelope"></i> Mail
        </AppButton>
      </div>
    </div>
  </SectionShell>
</template>

<style scoped>
.contact-content {
  text-align: center;
  margin-inline: auto;
  max-width: 640px;
}

.contact-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  margin-top: 2.25rem;
}
</style>
