<script setup>
import { useTheme } from '../../composables/useTheme.js';

const { theme, toggleTheme } = useTheme();
</script>

<template>
  <button
    class="theme-toggle"
    type="button"
    @click="toggleTheme"
    :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
  >
    <i class="fas" :class="theme === 'dark' ? 'fa-sun' : 'fa-moon'"></i>
  </button>
</template>

<style scoped>
.theme-toggle {
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: var(--color-bg-elevated-2);
  color: var(--color-text);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  transition:
    transform var(--transition-fast) var(--ease-premium),
    border-color var(--transition-fast) var(--ease-premium),
    background-color var(--transition-fast) var(--ease-premium);
}

.theme-toggle:hover {
  transform: scale(1.08);
  border-color: var(--color-accent);
}

.theme-toggle:active {
  transform: scale(0.94);
}
</style>
