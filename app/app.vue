<script setup lang="ts">
const { applyPalette } = useProfile()
const { init } = useTheme()

onMounted(() => {
  init()
  applyPalette()
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <Toast position="top-right" />
  <ConfirmDialog />
</template>
