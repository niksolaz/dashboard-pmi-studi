<script setup lang="ts">
import { FilterMatchMode } from '@primevue/core/api'
import { useConfirm } from 'primevue/useconfirm'

export interface ColumnDef {
  field: string
  header: string
  sortable?: boolean
  type?: 'text' | 'currency' | 'date' | 'datetime' | 'status'
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = any

const props = withDefaults(defineProps<{
  items: Row[]
  columns: ColumnDef[]
  loading?: boolean
  addLabel?: string
  exportName?: string
  deleteMessage?: string
}>(), {
  loading: false,
  addLabel: 'Nuovo',
  exportName: 'export',
  deleteMessage: 'Eliminare definitivamente questo elemento?'
})

const emit = defineEmits<{
  add: []
  edit: [row: Row]
  delete: [row: Row]
}>()

const search = ref('')
const filters = computed(() => ({
  global: { value: search.value, matchMode: FilterMatchMode.CONTAINS }
}))

const confirm = useConfirm()
function askDelete(row: Row) {
  confirm.require({
    message: props.deleteMessage,
    header: 'Conferma eliminazione',
    icon: 'pi pi-exclamation-triangle',
    acceptProps: { label: 'Elimina', severity: 'danger' },
    rejectProps: { label: 'Annulla', severity: 'secondary', outlined: true },
    accept: () => emit('delete', row)
  })
}

const { exportCsv } = useCsvExport()
function onExport() {
  exportCsv(
    props.exportName,
    props.items,
    props.columns.map((c) => ({ field: c.field, header: c.header }))
  )
}
</script>

<template>
  <div>
    <Toolbar class="mb-3">
      <template #start>
        <Button :label="addLabel" icon="pi pi-plus" @click="emit('add')" />
      </template>
      <template #end>
        <div class="crud-toolbar-end">
          <IconField>
            <InputIcon class="pi pi-search" />
            <InputText v-model="search" placeholder="Cerca…" />
          </IconField>
          <Button
            label="CSV"
            icon="pi pi-download"
            severity="secondary"
            outlined
            aria-label="Esporta CSV"
            @click="onExport"
          />
        </div>
      </template>
    </Toolbar>

    <DataTable
      :value="items"
      :loading="loading"
      :filters="filters"
      :global-filter-fields="columns.map((c) => c.field)"
      paginator
      :rows="10"
      :rows-per-page-options="[10, 25, 50]"
      data-key="id"
      striped-rows
    >
      <template #empty>
        <EmptyState
          title="Nessun elemento"
          message="Aggiungi il primo elemento o modifica la ricerca."
        />
      </template>

      <Column
        v-for="col in columns"
        :key="col.field"
        :field="col.field"
        :header="col.header"
        :sortable="col.sortable !== false"
      >
        <template #body="{ data }">
          <template v-if="col.type === 'currency'">{{ formatCurrency(data[col.field]) }}</template>
          <StatusTag v-else-if="col.type === 'status'" :value="data[col.field]" />
          <template v-else-if="col.type === 'date'">{{ formatDate(data[col.field]) }}</template>
          <template v-else-if="col.type === 'datetime'">{{ formatDateTime(data[col.field]) }}</template>
          <template v-else>{{ data[col.field] }}</template>
        </template>
      </Column>

      <Column header="" :exportable="false" style="width: 6.5rem">
        <template #body="{ data }">
          <Button
            icon="pi pi-pencil"
            text
            rounded
            severity="secondary"
            aria-label="Modifica"
            @click="emit('edit', data)"
          />
          <Button
            icon="pi pi-trash"
            text
            rounded
            severity="danger"
            aria-label="Elimina"
            @click="askDelete(data)"
          />
        </template>
      </Column>
    </DataTable>
  </div>
</template>
