<script setup>
defineProps({
  href: { type: String, default: null },
  target: { type: String, default: null },
  variant: { type: String, default: 'primary' },
  type: { type: String, default: 'button' },
});
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :target="target"
    :rel="target === '_blank' ? 'noopener noreferrer' : null"
    :type="href ? null : type"
    class="btn"
    :class="variant === 'primary' ? 'btn-primary' : 'btn-secondary'"
  >
    <slot />
  </component>
</template>
