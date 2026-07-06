<script setup lang="ts">
withDefaults(defineProps<{
  icon?: string
  title: string
  message?: string
}>(), { icon: 'pi pi-inbox' })
</script>

<template>
  <div class="empty-state">
    <i :class="icon" aria-hidden="true" />
    <h3>{{ title }}</h3>
    <p v-if="message">{{ message }}</p>
    <slot name="action" />
  </div>
</template>
