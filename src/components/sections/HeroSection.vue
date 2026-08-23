<script setup>
import { ref, computed } from 'vue';
import { globalState } from '../../state.js';
import { useLenis } from '../../composables/useLenis.js';
import SectionShell from '../ui/SectionShell.vue';
import AppButton from '../ui/AppButton.vue';
import HeroBeams from './HeroBeams.vue';
import cvUrl from '../../../public/pdfs/CV_Fayala_Hakim.pdf';

const currentLang = computed(() => globalState.lang);
const { scrollTo } = useLenis();

const cardWrapper = ref(null);
const cardInner = ref(null);
const glareStyle = ref({});

const handleMouseMove = (e) => {
  if (!cardWrapper.value || !cardInner.value) return;
  const rect = cardWrapper.value.getBoundingClientRect();
  const px = (e.clientX - rect.left) / rect.width - 0.5;
  const py = (e.clientY - rect.top) / rect.height - 0.5;

  const MAX_TILT = 8;
  const rx = (-py * MAX_TILT).toFixed(2);
  const ry = (px * MAX_TILT).toFixed(2);

  cardInner.value.style.transform = `rotateY(${ry}deg) rotateX(${rx}deg)`;
  glareStyle.value = {
    background: `radial-gradient(circle at ${50 + px * 50}% ${50 + py * 50}%, rgba(255,255,255,0.25), transparent 60%)`,
  };
};

const resetTilt = () => {
  if (!cardInner.value) return;
  cardInner.value.style.transform = 'rotateY(0deg) rotateX(0deg)';
  glareStyle.value = { background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.25), transparent 60%)' };
};

const t = computed(() => {
  const isEn = currentLang.value === 'en';
  return {
    headline: isEn ? 'Seeking for a 6-month internship.' : 'Recherche d\'un Stage de Fin d\'Etudes de 6 mois.',
    sub: isEn
      ? 'I am currently in my 3rd year of engineering school, looking for a 6-month internship in the field of artificial intelligence or machine learning.'
      : "Je suis en 3ème année du cycle ingénieur, à la recherche d'un stage de fin d'études de 6 mois, dans le domaine de l'intelligence artificielle ou du machine learning.",
    ctaProjects: isEn ? 'View projects' : 'Voir les projets',
    ctaContact: isEn ? 'Get in touch' : 'Me contacter',
    ctaCv: isEn ? 'View CV' : 'Voir mon CV',
    cardName: 'Fayala Hakim',
    cardRole: isEn ? 'Engineering Student' : 'Étudiant Ingénieur',
    location: isEn ? 'Saint-Étienne, France' : 'Saint-Étienne, France',
    aboutTitle: isEn ? 'About' : 'À propos',
    aboutText: isEn
      ? 'I design and build data-driven applications, blending solid engineering fundamentals with a genuine curiosity for machine learning and AI.'
      : "Je suis un étudiant curieux et passionné par le développement logiciel et l'intelligence artificielle, curieux de résoudre des problèmes complexes et de contribuer à l'innovation technologique.",
    skillsTitle: isEn ? 'Coding skills' : 'Compétences de codage',
  };
});
</script>

<template>
  <div class="hero-wrapper">
    <HeroBeams />
    <SectionShell id="hero" center>
      <div class="hero-grid">
      <div class="hero-copy" v-reveal>
        <h1 class="hero-title">{{ t.headline }}</h1>
        <p class="hero-sub">{{ t.sub }}</p>
        <div class="hero-actions">
          <AppButton href="#projects" @click.prevent="scrollTo('#projects')">{{ t.ctaProjects }}</AppButton>
          <AppButton href="#contact" variant="secondary" @click.prevent="scrollTo('#contact')">{{ t.ctaContact }}</AppButton>
          <AppButton :href="cvUrl" target="_blank" variant="secondary">
            <i class="fa-solid fa-file-pdf"></i> {{ t.ctaCv }}
          </AppButton>
        </div>
      </div>

      <div
        class="profile-wrapper"
        v-reveal="{ delay: 150 }"
        ref="cardWrapper"
        @mousemove="handleMouseMove"
        @mouseleave="resetTilt"
      >
        <div class="profile-card" ref="cardInner">
          <div class="face-scroll">
            <header class="face-header">
              <img src="/images/profile-transparent-picture.png" alt="Fayala Hakim" class="face-avatar" />
              <div>
                <h2 class="face-name">{{ t.cardName }}</h2>
                <p class="face-role">{{ t.cardRole }}</p>
                <p class="face-location"><i class="fa-solid fa-location-dot"></i> {{ t.location }}</p>
              </div>
            </header>

            <section class="face-section">
              <h3>{{ t.aboutTitle }}</h3>
              <p class="about-text">{{ t.aboutText }}</p>
            </section>

            <section class="face-section">
              <h3>{{ t.skillsTitle }}</h3>
              <div class="skill-chip-grid">
                <div class="skill-chip"><i class="fa-brands fa-python"></i> Python</div>
                <div class="skill-chip"><i class="fa-brands fa-git-alt"></i> Git</div>
                <div class="skill-chip"><i class="fa-brands fa-html5"></i> HTML</div>
                <div class="skill-chip"><i class="fa-brands fa-css3-alt"></i> CSS</div>
                <div class="skill-chip"><i class="fa-brands fa-js"></i> JS</div>
                <div class="skill-chip">
                  <img src="/images/cpp-logo.png" alt="C++" class="cpp-logo" /> C++
                </div>
                <div class="skill-chip"><i class="fa-solid fa-database"></i> SQL</div>
              </div>
            </section>
          </div>
          <span class="glare" :style="glareStyle"></span>
        </div>
      </div>
    </div>
    </SectionShell>
  </div>
</template>

<style scoped>
.hero-wrapper {
  position: relative;
}

.hero-wrapper :deep(.section-shell) {
  position: relative;
  z-index: 1;
}

/* Fades the hero's own background out over its last quarter, so the page-wide
   Dither background (fixed behind everything) shows through gradually instead
   of cutting straight from one effect to the other. */
.hero-wrapper :deep(.hero-beams) {
  mask-image: linear-gradient(to bottom, black 0%, black 70%, transparent 100%);
  -webkit-mask-image: linear-gradient(to bottom, black 0%, black 70%, transparent 100%);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3.5rem;
  align-items: center;
}

.hero-title {
  font-size: clamp(2.5rem, 6vw, 4.25rem);
  margin-bottom: 1.25rem;
}

.hero-sub {
  font-size: clamp(1.05rem, 2vw, 1.3rem);
  color: var(--color-text-secondary);
  max-width: 46ch;
  margin-bottom: 2.25rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.profile-wrapper {
  width: min(26rem, 90vw);
  min-height: 30rem;
  perspective: 2100px;
  position: relative;
  margin-inline: auto;
}

.profile-card {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-lg);
  transition: transform 0.4s var(--ease-premium);
}

.glare {
  position: absolute;
  inset: 0;
  pointer-events: none;
  mix-blend-mode: overlay;
  opacity: 0.4;
}

.face-scroll {
  flex: 1;
  padding: 1.6rem 1.4rem;
}

.face-header {
  display: flex;
  gap: 1rem;
  align-items: center;
  margin-bottom: 1.25rem;
}

.face-avatar {
  width: 92px;
  height: 92px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--color-accent);
  background-color: var(--color-bg-primary);
}

.face-name {
  font-size: 1.4rem;
  margin-bottom: 0.25rem;
}

.face-role {
  font-size: 0.95rem;
  color: var(--color-accent);
  margin-bottom: 0.35rem;
}

.face-location {
  font-size: 0.8rem;
  color: var(--color-text-tertiary);
}

.face-section {
  margin-bottom: 1.25rem;
}

.face-section h3 {
  font-size: 0.95rem;
  color: var(--color-text-secondary);
  margin-bottom: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.about-text {
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--color-text-secondary);
}

.skill-chip-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(78px, 1fr));
  gap: 0.5rem;
}

.skill-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  padding: 0.6rem 0.4rem;
  font-size: 0.68rem;
  font-weight: 600;
  border-radius: var(--radius-sm);
  background: var(--color-bg-elevated-2);
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  transition: transform var(--transition-fast) var(--ease-premium), border-color var(--transition-fast) ease;
}

.skill-chip:hover {
  transform: translateY(-2px);
  border-color: var(--color-accent);
  color: var(--color-text);
}

.skill-chip i,
.skill-chip .cpp-logo {
  font-size: 1.2rem;
}

.cpp-logo {
  width: 1.2rem;
  height: 1.2rem;
  object-fit: contain;
}

@media (min-width: 960px) {
  .hero-grid {
    grid-template-columns: 1.1fr 0.9fr;
    gap: 2rem;
  }

  .profile-wrapper {
    margin-inline: 0;
    margin-left: auto;
  }
}
</style>
