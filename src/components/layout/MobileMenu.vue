<script setup>
import { watch, onUnmounted } from 'vue';

const props = defineProps({
  isOpen: { type: Boolean, default: false },
  items: { type: Array, default: () => [] },
  activeId: { type: String, default: '' },
});
const emit = defineEmits(['close', 'navigate']);

watch(
  () => props.isOpen,
  (open) => {
    document.body.style.overflow = open ? 'hidden' : '';
  },
);

onUnmounted(() => {
  document.body.style.overflow = '';
});
</script>

<template>
  <Teleport to="body">
  <Transition name="menu-fade">
    <div v-if="isOpen" class="mobile-menu" role="dialog" aria-modal="true">
      <button class="mobile-menu-close" type="button" @click="emit('close')" aria-label="Close menu">
        <i class="fas fa-xmark"></i>
      </button>

      <nav class="mobile-menu-links" aria-label="Mobile">
        <a
          v-for="item in items"
          :key="item.id"
          :href="`#${item.id}`"
          class="mobile-menu-link"
          :class="{ active: activeId === item.id }"
          @click.prevent="emit('navigate', item.id)"
        >
          {{ item.label }}
        </a>
      </nav>
    </div>
  </Transition>
  </Teleport>
</template>

<style scoped>
.mobile-menu {
  position: fixed;
  inset: 0;
  z-index: 1200;
  background: var(--color-bg);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2rem;
}

.mobile-menu-close {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: var(--color-bg-elevated-2);
  color: var(--color-text);
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform var(--transition-fast) var(--ease-premium);
}

.mobile-menu-close:hover {
  transform: scale(1.08) rotate(90deg);
}

.mobile-menu-links {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.75rem;
}

.mobile-menu-link {
  font-size: clamp(1.5rem, 7vw, 2.25rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--color-text-secondary);
  transition: color var(--transition-fast) var(--ease-premium);
}

.mobile-menu-link.active,
.mobile-menu-link:hover {
  color: var(--color-accent);
}

.menu-fade-enter-active,
.menu-fade-leave-active {
  transition: opacity var(--transition-base) var(--ease-premium);
}

.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
}
</style>
