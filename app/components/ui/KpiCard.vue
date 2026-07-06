<script setup lang="ts">
const props = withDefaults(defineProps<{
  label: string
  value: string | number
  icon: string
  severity?: 'success' | 'warn' | 'danger' | 'info'
  loading?: boolean
}>(), { severity: 'info', loading: false })

const colorVar = computed(() => ({
  success: 'var(--p-green-500)',
  warn: 'var(--p-orange-500)',
  danger: 'var(--p-red-500)',
  info: 'var(--p-sky-500)'
}[props.severity]))
</script>

<template>
  <Card>
    <template #content>
      <div class="kpi-card-body">
        <div
          class="kpi-icon"
          :style="{ color: colorVar, background: `color-mix(in srgb, ${colorVar} 14%, transparent)` }"
        >
          <i :class="icon" aria-hidden="true" />
        </div>
        <div>
          <p class="kpi-label">{{ label }}</p>
          <Skeleton v-if="loading" width="6rem" height="1.6rem" style="margin-top: .3rem" />
          <p v-else class="kpi-value">{{ value }}</p>
        </div>
      </div>
    </template>
  </Card>
</template>
