<script setup>
defineProps({
  id: { type: String, required: true },
  center: { type: Boolean, default: false },
});
</script>

<template>
  <section :id="id" class="section-shell" :class="{ center }">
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
  justify-content: flex-start;
  padding-block: var(--section-padding-block);
  scroll-margin-top: var(--nav-height);
}

.section-shell.center {
  justify-content: center;
}
</style>
