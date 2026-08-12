<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { globalState } from '../../state.js';
import { useActiveSection } from '../../composables/useActiveSection.js';
import { useLenis } from '../../composables/useLenis.js';
import ThemeToggle from './ThemeToggle.vue';
import MobileMenu from './MobileMenu.vue';

const router = useRouter();
const route = useRoute();
const isHome = computed(() => route.name === 'home');

const sectionIds = ['hero', 'experience', 'skills', 'certifications', 'projects', 'contact'];
const { activeId, refresh: refreshActiveSection } = useActiveSection(sectionIds);
const { scrollTo } = useLenis();

watch(isHome, (home) => {
  if (home) nextTick(refreshActiveSection);
});

const navItems = computed(() => {
  const isEn = globalState.lang === 'en';
  return [
    { id: 'hero', label: isEn ? 'Home' : 'Accueil' },
    { id: 'experience', label: isEn ? 'Experience' : 'Expérience' },
    { id: 'skills', label: isEn ? 'Skills' : 'Compétences' },
    { id: 'certifications', label: isEn ? 'Certifications' : 'Certifications' },
    { id: 'projects', label: isEn ? 'Projects' : 'Projets' },
    { id: 'contact', label: 'Contact' },
  ];
});

const scrolled = ref(false);
const onScroll = () => {
  scrolled.value = window.scrollY > 24;
};

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});
onUnmounted(() => window.removeEventListener('scroll', onScroll));

const isMenuOpen = ref(false);
const closeMenu = () => (isMenuOpen.value = false);

const navigate = async (id) => {
  closeMenu();
  if (!isHome.value) {
    await router.push({ name: 'home' });
    await nextTick();
  }
  scrollTo(`#${id}`);
};

const setLang = (lang) => {
  globalState.lang = lang;
};
</script>

<template>
  <header class="navbar" :class="{ scrolled: scrolled || isMenuOpen }">
    <div class="navbar-inner container">
      <a href="#hero" class="brand" @click.prevent="navigate('hero')">Fayala Hakim</a>

      <nav class="nav-links" aria-label="Primary">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          class="nav-link"
          :class="{ active: isHome && activeId === item.id }"
          @click.prevent="navigate(item.id)"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="navbar-actions">
        <div class="lang-toggle">
          <span class="lang-slider" :class="{ 'is-en': globalState.lang === 'en' }"></span>
          <button
            type="button"
            class="lang-option"
            :class="{ active: globalState.lang === 'fr' }"
            @click="setLang('fr')"
          >
            FR
          </button>
          <button
            type="button"
            class="lang-option"
            :class="{ active: globalState.lang === 'en' }"
            @click="setLang('en')"
          >
            EN
          </button>
        </div>

        <ThemeToggle />

        <button
          class="hamburger"
          type="button"
          :class="{ active: isMenuOpen }"
          @click="isMenuOpen = !isMenuOpen"
          :aria-expanded="isMenuOpen"
          aria-label="Menu"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>

    <MobileMenu :is-open="isMenuOpen" :items="navItems" :active-id="isHome ? activeId : ''" @close="closeMenu" @navigate="navigate" />
  </header>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1100;
  height: var(--nav-height);
  background: transparent;
  border-bottom: 1px solid transparent;
  transition:
    background-color var(--transition-base) var(--ease-premium),
    border-color var(--transition-base) var(--ease-premium),
    box-shadow var(--transition-base) var(--ease-premium);
}

.navbar.scrolled {
  background: var(--nav-bg);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border-bottom-color: var(--nav-border);
  box-shadow: var(--shadow-sm);
}

.navbar-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

.brand {
  font-weight: 600;
  font-size: 1.05rem;
  letter-spacing: -0.01em;
  color: var(--color-text);
  white-space: nowrap;
}

.nav-links {
  display: none;
  align-items: center;
  gap: 2rem;
}

.nav-link {
  position: relative;
  padding-block: 0.4rem;
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  transition: color var(--transition-fast) var(--ease-premium);
}

.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -2px;
  width: 100%;
  height: 2px;
  background: var(--color-accent);
  border-radius: var(--radius-pill);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--transition-base) var(--ease-premium);
}

.nav-link:hover {
  color: var(--color-text);
}

.nav-link.active {
  color: var(--color-text);
}

.nav-link.active::after {
  transform: scaleX(1);
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: 0.9rem;
}

.lang-toggle {
  position: relative;
  display: flex;
  padding: 3px;
  border-radius: var(--radius-pill);
  background: var(--color-bg-elevated-2);
  border: 1px solid var(--color-border);
}

.lang-slider {
  position: absolute;
  top: 3px;
  left: 3px;
  width: calc(50% - 3px);
  height: calc(100% - 6px);
  border-radius: var(--radius-pill);
  background: var(--color-accent);
  box-shadow: 0 2px 10px var(--color-accent-soft);
  transition: transform var(--transition-base) var(--ease-premium);
}

.lang-slider.is-en {
  transform: translateX(100%);
}

.lang-option {
  position: relative;
  z-index: 1;
  flex: 1;
  padding: 0.3rem 0.65rem;
  border-radius: var(--radius-pill);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-align: center;
  color: var(--color-text-tertiary);
  transition: color var(--transition-base) var(--ease-premium);
}

.lang-option.active {
  color: var(--color-accent-contrast);
}

.hamburger {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: var(--color-bg-elevated-2);
}

.hamburger span {
  width: 16px;
  height: 2px;
  background: var(--color-text);
  border-radius: var(--radius-pill);
  transition: transform var(--transition-base) var(--ease-premium), opacity var(--transition-fast) ease;
}

.hamburger.active span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}

.hamburger.active span:nth-child(2) {
  opacity: 0;
}

.hamburger.active span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

@media (min-width: 860px) {
  .nav-links {
    display: flex;
  }

  .hamburger {
    display: none;
  }
}
</style>
