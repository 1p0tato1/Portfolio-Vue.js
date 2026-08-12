<script setup>
import { watch, computed } from 'vue';
import { globalState } from './state.js';
import { useLenis } from './composables/useLenis.js';

import AppNavbar from './components/layout/AppNavbar.vue';
import AppFooter from './components/layout/AppFooter.vue';

useLenis();

const pageTitle = computed(() => 'Fayala Hakim — Portfolio');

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
      <RouterView />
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
