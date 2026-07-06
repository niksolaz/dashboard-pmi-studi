<script setup lang="ts">
const props = defineProps<{ value: string }>()

const { profile } = useProfile()

const severityMap: Record<string, string> = {
  pagata: 'success',
  attivo: 'success',
  completata: 'success',
  in_attesa: 'warn',
  urgente: 'danger',
  scaduta: 'danger',
  programmata: 'info',
  privato: 'info',
  bozza: 'secondary',
  inattivo: 'secondary',
  azienda: 'secondary'
}

const label = computed(() => profile.value.labels.status[props.value] ?? props.value)
const severity = computed(() => severityMap[props.value] ?? 'info')
</script>

<template>
  <Tag :value="label" :severity="severity" />
</template>
