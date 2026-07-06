<script setup lang="ts">
import { useDashboardRepo } from '~/services'
import type { DashboardData } from '~/services/repositories/types'
import type { KpiDef } from '~/config/profiles'

const { profile, profileId } = useProfile()
const { dark } = useTheme()

const data = ref<DashboardData | null>(null)
const loading = ref(true)

async function load() {
  loading.value = true
  try {
    data.value = await useDashboardRepo().get(profileId.value)
  } finally {
    loading.value = false
  }
}
watch(profileId, load, { immediate: true })

function kpiValue(def: KpiDef): string {
  if (!data.value) return ''
  const v = data.value.kpi[def.key]
  return def.format === 'currency' ? formatCurrency(v) : formatNumber(v)
}

/* i colori dei dataset leggono le CSS variables del tema:
   si aggiornano al cambio di profilo (palette) e di tema (dark) */
const chartTick = ref(0)
watch(dark, () => chartTick.value++)

function cssVar(name: string, fallback: string): string {
  if (!import.meta.client) return fallback
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback
}

const lineData = computed(() => {
  void chartTick.value
  void profileId.value
  if (!data.value) return null
  const primary = cssVar('--p-primary-500', '#6366f1')
  const muted = cssVar('--p-surface-400', '#94a3b8')
  return {
    labels: data.value.andamento.labels,
    datasets: [
      { label: 'Incassato', data: data.value.andamento.incassato, borderColor: primary, backgroundColor: primary, tension: 0.4 },
      { label: 'Previsto', data: data.value.andamento.previsto, borderColor: muted, backgroundColor: muted, borderDash: [5, 5], tension: 0.4 }
    ]
  }
})

const doughnutData = computed(() => {
  void chartTick.value
  if (!data.value) return null
  return {
    labels: data.value.fatturePerStato.labels,
    datasets: [{
      data: data.value.fatturePerStato.values,
      backgroundColor: [
        cssVar('--p-green-400', '#4ade80'),
        cssVar('--p-orange-400', '#fb923c'),
        cssVar('--p-red-400', '#f87171'),
        cssVar('--p-surface-300', '#cbd5e1')
      ],
      borderWidth: 0
    }]
  }
})
</script>

<template>
  <div>
    <PageHeader title="Dashboard" :subtitle="profile.studio" />

    <div class="kpi-grid">
      <KpiCard
        v-for="def in profile.kpi"
        :key="def.key"
        :label="def.label"
        :value="kpiValue(def)"
        :icon="def.icon"
        :severity="def.severity"
        :loading="loading"
      />
    </div>

    <div class="chart-grid">
      <ChartCard title="Andamento incassi 2026" type="line" :data="lineData" />
      <ChartCard title="Fatture per stato" type="doughnut" :data="doughnutData" />
    </div>

    <Card>
      <template #title>{{ profile.labels.scadenze }} in arrivo</template>
      <template #content>
        <DataTable :value="data?.prossimeScadenze ?? []" :loading="loading" size="small">
          <template #empty>
            <EmptyState title="Nessuna scadenza in arrivo" />
          </template>
          <Column field="titolo" header="Titolo" />
          <Column field="cliente" :header="profile.labels.cliente" />
          <Column field="dataOra" header="Data">
            <template #body="{ data: row }">{{ formatDateTime(row.dataOra) }}</template>
          </Column>
          <Column field="stato" header="Stato">
            <template #body="{ data: row }"><StatusTag :value="row.stato" /></template>
          </Column>
        </DataTable>
        <div style="margin-top: 0.75rem; text-align: right">
          <NuxtLink to="/scadenze">
            <Button label="Vedi tutte" icon="pi pi-arrow-right" icon-pos="right" text />
          </NuxtLink>
        </div>
      </template>
    </Card>
  </div>
</template>
