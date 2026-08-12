<script setup>
import { computed } from 'vue';
import { globalState } from '../../state.js';

const currentLang = computed(() => globalState.lang);
const currentYear = new Date().getFullYear();

const t = computed(() => {
  const isEn = currentLang.value === 'en';
  return {
    copyright: isEn ? 'All rights reserved' : 'Tous droits réservés',
    lastUpdate: isEn ? 'Last updated' : 'Dernière mise à jour',
    lastUpdatedDate: isEn ? 'February 2026' : 'Février 2026',
  };
});
</script>

<template>
  <footer class="site-footer">
    <div class="footer-content container">
      <p class="copyright">© {{ currentYear }} Hakim Fayala. {{ t.copyright }}.</p>
      <p class="last-updated">{{ t.lastUpdate }}: {{ t.lastUpdatedDate }}</p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  width: 100%;
  border-top: 1px solid var(--color-border);
  padding-block: 2.5rem;
}

.footer-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  text-align: center;
}

.copyright,
.last-updated {
  font-size: 0.85rem;
  color: var(--color-text-tertiary);
  letter-spacing: 0.01em;
}

.copyright {
  font-weight: 500;
  color: var(--color-text-secondary);
}

@media (min-width: 768px) {
  .footer-content {
    flex-direction: row;
    justify-content: space-between;
  }
}
</style>
