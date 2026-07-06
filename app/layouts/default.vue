<script setup lang="ts">
const sidebarOpen = ref(false)
</script>

<template>
  <div class="layout">
    <AppSidebar :open="sidebarOpen" @close="sidebarOpen = false" />
    <div class="layout-content">
      <AppTopbar @toggle-sidebar="sidebarOpen = !sidebarOpen" />
      <main class="layout-main">
        <slot />
      </main>
    </div>
  </div>
</template>
