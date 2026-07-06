<script setup lang="ts">
import { useToast } from 'primevue/usetoast'
import type { Fattura, FatturaInput } from '~/services/repositories/types'
import type { ColumnDef } from '~/components/ui/CrudTable.vue'

const { profile, profileId } = useProfile()
const store = useFattureStore()
const toast = useToast()

watch(profileId, (p) => store.fetch(p), { immediate: true })

const columns: ColumnDef[] = [
  { field: 'numero', header: 'Numero' },
  { field: 'cliente', header: 'Cliente' },
  { field: 'descrizione', header: 'Descrizione', sortable: false },
  { field: 'importo', header: 'Importo', type: 'currency' },
  { field: 'emessaIl', header: 'Emessa il', type: 'date' },
  { field: 'scadenzaIl', header: 'Scadenza', type: 'date' },
  { field: 'stato', header: 'Stato', type: 'status' }
]

const dialogVisible = ref(false)
const editing = ref<Fattura | null>(null)
const formError = ref('')
const saving = ref(false)

const form = reactive({
  numero: '',
  cliente: '',
  descrizione: '',
  importo: 0,
  emessaIl: null as Date | null,
  scadenzaIl: null as Date | null,
  stato: 'bozza' as Fattura['stato']
})

const statoOptions = (['bozza', 'in_attesa', 'pagata', 'scaduta'] as const).map((s) => ({
  label: profile.value.labels.status[s],
  value: s
}))

function openNew() {
  editing.value = null
  Object.assign(form, {
    numero: '', cliente: '', descrizione: '', importo: 0,
    emessaIl: new Date(), scadenzaIl: null, stato: 'bozza'
  })
  formError.value = ''
  dialogVisible.value = true
}

function openEdit(row: Fattura) {
  editing.value = row
  Object.assign(form, {
    numero: row.numero,
    cliente: row.cliente,
    descrizione: row.descrizione,
    importo: row.importo,
    emessaIl: fromIso(row.emessaIl),
    scadenzaIl: fromIso(row.scadenzaIl),
    stato: row.stato
  })
  formError.value = ''
  dialogVisible.value = true
}

function toInput(): FatturaInput {
  return {
    numero: form.numero,
    cliente: form.cliente,
    descrizione: form.descrizione,
    importo: form.importo ?? 0,
    emessaIl: toIsoDate(form.emessaIl),
    scadenzaIl: toIsoDate(form.scadenzaIl),
    stato: form.stato
  }
}

async function save() {
  if (!form.numero.trim() || !form.cliente.trim()) {
    formError.value = 'Numero e cliente sono obbligatori'
    return
  }
  saving.value = true
  try {
    if (editing.value) {
      await store.update(profileId.value, editing.value.id, toInput())
      toast.add({ severity: 'success', summary: 'Salvato', detail: `Fattura ${form.numero} aggiornata`, life: 2500 })
    } else {
      await store.create(profileId.value, toInput())
      toast.add({ severity: 'success', summary: 'Creata', detail: `Fattura ${form.numero} aggiunta`, life: 2500 })
    }
    dialogVisible.value = false
  } finally {
    saving.value = false
  }
}

async function onDelete(row: Fattura) {
  await store.remove(profileId.value, row.id)
  toast.add({ severity: 'info', summary: 'Eliminata', detail: `Fattura ${row.numero}`, life: 2500 })
}
</script>

<template>
  <div>
    <PageHeader :title="profile.labels.fatture" subtitle="Emissione, stati e incassi" />

    <CrudTable
      :items="store.items"
      :columns="columns"
      :loading="store.loading"
      add-label="Nuova fattura"
      :export-name="`fatture-${profileId}`"
      delete-message="Eliminare definitivamente questa fattura?"
      @add="openNew"
      @edit="openEdit($event as Fattura)"
      @delete="onDelete($event as Fattura)"
    />

    <Dialog
      v-model:visible="dialogVisible"
      :header="editing ? `Modifica fattura ${editing.numero}` : 'Nuova fattura'"
      modal
      :style="{ width: '520px', maxWidth: '95vw' }"
    >
      <div class="form-grid">
        <div class="field-row">
          <div class="field">
            <label for="numero">Numero *</label>
            <InputText id="numero" v-model="form.numero" placeholder="2026/001" :invalid="!!formError" fluid />
          </div>
          <div class="field">
            <label for="stato-f">Stato</label>
            <Select id="stato-f" v-model="form.stato" :options="statoOptions" option-label="label" option-value="value" fluid />
          </div>
        </div>
        <div class="field">
          <label for="cliente-f">Cliente *</label>
          <InputText id="cliente-f" v-model="form.cliente" :invalid="!!formError" fluid />
        </div>
        <div class="field">
          <label for="descrizione">Descrizione</label>
          <Textarea id="descrizione" v-model="form.descrizione" rows="2" auto-resize fluid />
        </div>
        <div class="field">
          <label for="importo">Importo</label>
          <InputNumber
            id="importo" v-model="form.importo"
            mode="currency" currency="EUR" locale="it-IT" :min="0" fluid
          />
        </div>
        <div class="field-row">
          <div class="field">
            <label for="emessa">Emessa il</label>
            <DatePicker id="emessa" v-model="form.emessaIl" date-format="dd/mm/yy" show-icon fluid />
          </div>
          <div class="field">
            <label for="scad">Scadenza</label>
            <DatePicker id="scad" v-model="form.scadenzaIl" date-format="dd/mm/yy" show-icon fluid />
          </div>
        </div>
        <Message v-if="formError" severity="error" size="small" variant="simple">{{ formError }}</Message>
      </div>
      <template #footer>
        <Button label="Annulla" severity="secondary" outlined @click="dialogVisible = false" />
        <Button label="Salva" icon="pi pi-check" :loading="saving" @click="save" />
      </template>
    </Dialog>
  </div>
</template>
