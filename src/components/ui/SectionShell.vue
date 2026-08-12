<script setup>
defineProps({
  id: { type: String, required: true },
});
</script>

<template>
  <section :id="id" class="section-shell">
    <div class="container">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.section-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-block: var(--section-padding-block);
  scroll-margin-top: var(--nav-height);
}
</style>
