<script setup>
import { useTheme } from '../../composables/useTheme.js';

const { theme, toggleTheme } = useTheme();
</script>

<template>
  <button
    class="theme-toggle"
    :class="theme === 'light' ? 'is-light' : 'is-dark'"
    type="button"
    @click="toggleTheme"
    :aria-label="theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'"
  >
    <i class="fas" :class="theme === 'light' ? 'fa-sun' : 'fa-moon'"></i>
  </button>
</template>

<style scoped>
.theme-toggle {
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  transition:
    transform var(--transition-fast) var(--ease-premium),
    border-color var(--transition-base) var(--ease-premium),
    background-color var(--transition-base) var(--ease-premium),
    color var(--transition-base) var(--ease-premium);
}

.theme-toggle.is-light {
  background: #ffc94d;
  color: #7a4a00;
  border-color: transparent;
}

.theme-toggle.is-dark {
  background: #000000;
  color: #f5f5f7;
  border-color: var(--color-border);
}

.theme-toggle:hover {
  transform: scale(1.08);
}

.theme-toggle.is-light:hover {
  background: #ffbe2e;
}

.theme-toggle.is-dark:hover {
  border-color: var(--color-accent);
}

.theme-toggle:active {
  transform: scale(0.94);
}
</style>
