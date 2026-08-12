<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { globalState } from '../../state.js';
import { useLenis } from '../../composables/useLenis.js';
import SectionShell from '../ui/SectionShell.vue';
import AppButton from '../ui/AppButton.vue';

const currentLang = computed(() => globalState.lang);
const { scrollTo } = useLenis();

const isFlipped = ref(false);
const cardWrapper = ref(null);
const cardRotator = ref(null);
const glareStyle = ref({});

const toggleCard = () => {
  isFlipped.value = !isFlipped.value;
  if (cardRotator.value) {
    cardRotator.value.style.transform = isFlipped.value ? 'rotateY(180deg)' : 'rotateY(0deg)';
  }
};

const handleMouseMove = (e) => {
  if (!cardWrapper.value || !cardRotator.value) return;
  const rect = cardWrapper.value.getBoundingClientRect();
  const px = (e.clientX - rect.left) / rect.width - 0.5;
  const py = (e.clientY - rect.top) / rect.height - 0.5;

  const MAX_TILT = 10;
  const rx = (-py * MAX_TILT).toFixed(2);
  const ry = (px * MAX_TILT).toFixed(2);
  const baseY = isFlipped.value ? 180 : 0;

  cardRotator.value.style.transform = `rotateY(${baseY + parseFloat(ry)}deg) rotateX(${rx}deg)`;
  glareStyle.value = {
    background: `radial-gradient(circle at ${50 + px * 50}% ${50 + py * 50}%, rgba(255,255,255,0.25), transparent 60%)`,
  };
};

const resetTilt = () => {
  if (!cardRotator.value) return;
  cardRotator.value.style.transform = isFlipped.value ? 'rotateY(180deg)' : 'rotateY(0deg)';
  glareStyle.value = { background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.25), transparent 60%)' };
};

let resizeObserver = null;
onMounted(() => {
  if (cardWrapper.value) {
    resizeObserver = new ResizeObserver(() => {
      const faces = cardWrapper.value.querySelectorAll('.profile-face');
      let max = 0;
      faces.forEach((f) => {
        if (f.scrollHeight > max) max = f.scrollHeight;
      });
      if (max > 0) cardWrapper.value.style.height = `${max}px`;
    });
    resizeObserver.observe(document.body);
    cardWrapper.value.querySelectorAll('.profile-face').forEach((f) => resizeObserver.observe(f));
  }
});
onUnmounted(() => resizeObserver?.disconnect());

const t = computed(() => {
  const isEn = currentLang.value === 'en';
  return {
    eyebrow: isEn ? 'Engineering student' : 'Étudiant ingénieur',
    headline: isEn ? 'Building clean, thoughtful software.' : 'Concevoir des logiciels clairs et réfléchis.',
    sub: isEn
      ? 'I design and build data-driven applications, blending solid engineering fundamentals with a genuine curiosity for machine learning.'
      : "Je conçois et développe des applications orientées données, en combinant des bases solides en ingénierie avec une réelle curiosité pour le machine learning.",
    ctaProjects: isEn ? 'View projects' : 'Voir les projets',
    ctaContact: isEn ? 'Get in touch' : 'Me contacter',
    cardName: 'Fayala Hakim',
    cardRole: isEn ? 'Engineering Student' : 'Étudiant Ingénieur',
    location: isEn ? 'Saint-Étienne, France' : 'Saint-Étienne, France',
    aboutTitle: isEn ? 'About' : 'À propos',
    aboutText: isEn
      ? 'Curious student and self-driven developer focused on clean, accessible and efficient web experiences.'
      : "Étudiant curieux et développeur autodidacte, concentré sur des expériences web propres, accessibles et efficaces.",
    skillsTitle: isEn ? 'Key skills' : 'Compétences clés',
    flip: isEn ? 'Contact' : 'Contact',
    back: isEn ? 'Back' : 'Retour',
    contactTitle: isEn ? 'Contact info' : 'Coordonnées',
    contactStatus: isEn ? 'Currently training as an engineer' : 'En cours de formation',
    cvLink: isEn ? '/pdfs/cv-en.pdf' : '/pdfs/cv-fr.pdf',
  };
});
</script>

<template>
  <SectionShell id="hero">
    <div class="hero-grid">
      <div class="hero-copy" v-reveal>
        <p class="eyebrow">{{ t.eyebrow }}</p>
        <h1 class="hero-title">{{ t.headline }}</h1>
        <p class="hero-sub">{{ t.sub }}</p>
        <div class="hero-actions">
          <AppButton href="#projects" @click.prevent="scrollTo('#projects')">{{ t.ctaProjects }}</AppButton>
          <AppButton href="#contact" variant="secondary" @click.prevent="scrollTo('#contact')">{{ t.ctaContact }}</AppButton>
        </div>
      </div>

      <div
        class="profile-wrapper"
        v-reveal="{ delay: 150 }"
        ref="cardWrapper"
        @mousemove="handleMouseMove"
        @mouseleave="resetTilt"
      >
        <div class="profile-rotator" ref="cardRotator" :class="{ flipped: isFlipped }">
          <div class="profile-face front">
            <button class="face-btn" type="button" @click="toggleCard">
              <i class="fas fa-rotate"></i> {{ t.flip }}
            </button>

            <div class="face-scroll">
              <header class="face-header">
                <img src="/images/profile-picture.png" alt="Fayala Hakim" class="face-avatar" />
                <div>
                  <h2 class="face-name">{{ t.cardName }}</h2>
                  <p class="face-role">{{ t.cardRole }}</p>
                  <p class="face-location"><i class="fas fa-location-dot"></i> {{ t.location }}</p>
                </div>
              </header>

              <section class="face-section">
                <h3>{{ t.aboutTitle }}</h3>
                <p class="about-text">{{ t.aboutText }}</p>
              </section>

              <section class="face-section">
                <h3>{{ t.skillsTitle }}</h3>
                <div class="skill-chip-grid">
                  <div class="skill-chip"><i class="fab fa-html5"></i> HTML</div>
                  <div class="skill-chip"><i class="fab fa-css3-alt"></i> CSS</div>
                  <div class="skill-chip"><i class="fab fa-js"></i> JS</div>
                  <div class="skill-chip"><i class="fab fa-python"></i> Python</div>
                  <div class="skill-chip"><i class="fab fa-git-alt"></i> Git</div>
                  <div class="skill-chip">
                    <img src="/images/cpp-logo.png" alt="C++" class="cpp-logo" /> C++
                  </div>
                  <div class="skill-chip"><i class="fas fa-database"></i> SQL</div>
                </div>
              </section>
            </div>
            <span class="glare" :style="glareStyle"></span>
          </div>

          <div class="profile-face back">
            <button class="face-btn" type="button" @click="toggleCard">
              <i class="fas fa-arrow-left"></i> {{ t.back }}
            </button>

            <div class="face-scroll">
              <h3 class="back-title">{{ t.contactTitle }}</h3>
              <div class="contact-list">
                <div class="contact-row"><i class="fas fa-envelope"></i> hfayala53@gmail.com</div>
                <div class="contact-row"><i class="fas fa-phone"></i> +33 7 58 27 13 23</div>
                <div class="contact-row"><i class="fas fa-graduation-cap"></i> {{ t.cardRole }}</div>
                <div class="contact-row"><i class="fas fa-globe"></i> {{ t.contactStatus }}</div>
              </div>

              <div class="social-grid">
                <a href="https://www.linkedin.com/in/hakim-fayala/" class="social-btn" target="_blank" rel="noopener noreferrer"><i class="fab fa-linkedin-in"></i></a>
                <a href="https://github.com/1p0tato1?tab=repositories" class="social-btn" target="_blank" rel="noopener noreferrer"><i class="fab fa-github"></i></a>
                <a :href="t.cvLink" class="social-btn" target="_blank" rel="noopener noreferrer"><i class="fas fa-file-arrow-down"></i></a>
                <a href="#contact" class="social-btn" @click.prevent="scrollTo('#contact')"><i class="fas fa-envelope"></i></a>
              </div>
            </div>
            <span class="glare" :style="glareStyle"></span>
          </div>
        </div>
      </div>
    </div>
  </SectionShell>
</template>

<style scoped>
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

.profile-rotator {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.85s var(--ease-premium);
}

.profile-face {
  position: absolute;
  inset: 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  backface-visibility: hidden;
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-lg);
}

.profile-face.back {
  transform: rotateY(180deg);
  border-color: var(--color-accent);
}

.glare {
  position: absolute;
  inset: 0;
  pointer-events: none;
  mix-blend-mode: overlay;
  opacity: 0.4;
}

.face-btn {
  position: absolute;
  top: 0.95rem;
  right: 0.95rem;
  padding: 0.6rem 1rem;
  border-radius: var(--radius-pill);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--color-accent);
  background: var(--color-accent-soft);
  border: 1px solid var(--color-accent);
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  z-index: 2;
  transition: transform var(--transition-fast) var(--ease-premium);
}

.face-btn:hover {
  transform: translateY(-2px);
}

.face-scroll {
  flex: 1;
  padding: 1.4rem 1.3rem 1.6rem;
  padding-top: 3.4rem;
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

.back-title {
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.contact-list {
  display: grid;
  gap: 0.6rem;
  margin-bottom: 1.5rem;
}

.contact-row {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  font-size: 0.85rem;
  color: var(--color-text-secondary);
  padding: 0.6rem 0.75rem;
  background: var(--color-bg-elevated-2);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
}

.contact-row i {
  color: var(--color-accent);
  width: 16px;
}

.social-grid {
  display: flex;
  justify-content: center;
  gap: 0.9rem;
}

.social-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--color-accent);
  color: var(--color-accent);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast) var(--ease-premium);
}

.social-btn:hover {
  background: var(--color-accent);
  color: var(--color-accent-contrast);
  transform: translateY(-3px);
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
