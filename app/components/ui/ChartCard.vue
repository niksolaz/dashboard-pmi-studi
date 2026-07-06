<script setup lang="ts">
const props = defineProps<{
  title: string
  type: 'line' | 'bar' | 'doughnut'
  data: object | null
  options?: object
}>()

const { dark } = useTheme()
const chartKey = ref(0)
watch(dark, () => chartKey.value++)

const mergedOptions = computed(() => {
  void chartKey.value
  if (!import.meta.client) return {}
  const style = getComputedStyle(document.documentElement)
  const textColor = style.getPropertyValue('--p-text-color').trim()
  const mutedColor = style.getPropertyValue('--p-text-muted-color').trim()
  const borderColor = style.getPropertyValue('--p-content-border-color').trim()

  return {
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: textColor, usePointStyle: true } }
    },
    scales: props.type === 'doughnut'
      ? undefined
      : {
          x: { ticks: { color: mutedColor }, grid: { color: borderColor } },
          y: { ticks: { color: mutedColor }, grid: { color: borderColor } }
        },
    ...props.options
  }
})
</script>

<template>
  <Card>
    <template #title>{{ title }}</template>
    <template #content>
      <div style="height: 280px; position: relative">
        <Skeleton v-if="!data" width="100%" height="100%" />
        <Chart
          v-else
          :key="chartKey"
          :type="type"
          :data="data"
          :options="mergedOptions"
          style="height: 100%"
        />
      </div>
    </template>
  </Card>
</template>
