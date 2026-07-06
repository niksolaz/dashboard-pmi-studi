<script setup lang="ts">
defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()

const { profile } = useProfile()
</script>

<template>
  <div v-if="open" class="sidebar-overlay" @click="emit('close')" />
  <aside class="layout-sidebar" :class="{ open }">
    <div class="sidebar-brand">
      <i class="pi pi-briefcase" aria-hidden="true" />
      <span>Gestionale Studio</span>
    </div>
    <nav class="sidebar-nav" aria-label="Navigazione principale">
      <NuxtLink
        v-for="item in profile.menu"
        :key="item.route"
        :to="item.route"
        class="menu-link"
        @click="emit('close')"
      >
        <i :class="item.icon" aria-hidden="true" />
        <span>{{ item.label }}</span>
      </NuxtLink>
    </nav>
    <div class="sidebar-footer">
      <small>Demo · dati fittizi</small>
    </div>
  </aside>
</template>
