<script setup>
import { useLenis } from './composables/useLenis.js';

import AppNavbar from './components/layout/AppNavbar.vue';
import AppFooter from './components/layout/AppFooter.vue';

useLenis();

document.title = 'Fayala Hakim';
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
