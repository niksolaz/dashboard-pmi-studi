<script setup lang="ts">
import { useToast } from 'primevue/usetoast'
import type { Scadenza, ScadenzaInput } from '~/services/repositories/types'
import type { ColumnDef } from '~/components/ui/CrudTable.vue'

const { profile, profileId } = useProfile()
const store = useScadenzeStore()
const toast = useToast()

watch(profileId, (p) => store.fetch(p), { immediate: true })

const columns: ColumnDef[] = [
  { field: 'titolo', header: 'Titolo' },
  { field: 'cliente', header: 'Cliente' },
  { field: 'tipo', header: 'Tipo' },
  { field: 'dataOra', header: 'Data e ora', type: 'datetime' },
  { field: 'luogo', header: 'Luogo', sortable: false },
  { field: 'stato', header: 'Stato', type: 'status' }
]

const dialogVisible = ref(false)
const editing = ref<Scadenza | null>(null)
const formError = ref('')
const saving = ref(false)

const form = reactive({
  titolo: '',
  cliente: '',
  tipo: '',
  dataOra: null as Date | null,
  luogo: '',
  stato: 'programmata' as Scadenza['stato'],
  note: ''
})

const statoOptions = (['programmata', 'urgente', 'completata'] as const).map((s) => ({
  label: profile.value.labels.status[s],
  value: s
}))

function openNew() {
  editing.value = null
  Object.assign(form, {
    titolo: '', cliente: '', tipo: '', dataOra: null, luogo: '', stato: 'programmata', note: ''
  })
  formError.value = ''
  dialogVisible.value = true
}

function openEdit(row: Scadenza) {
  editing.value = row
  Object.assign(form, {
    titolo: row.titolo,
    cliente: row.cliente,
    tipo: row.tipo,
    dataOra: fromIso(row.dataOra),
    luogo: row.luogo,
    stato: row.stato,
    note: row.note
  })
  formError.value = ''
  dialogVisible.value = true
}

function toInput(): ScadenzaInput {
  return {
    titolo: form.titolo,
    cliente: form.cliente,
    tipo: form.tipo,
    dataOra: toIsoDateTime(form.dataOra),
    luogo: form.luogo,
    stato: form.stato,
    note: form.note
  }
}

async function save() {
  if (!form.titolo.trim() || !form.dataOra) {
    formError.value = 'Titolo e data sono obbligatori'
    return
  }
  saving.value = true
  try {
    if (editing.value) {
      await store.update(profileId.value, editing.value.id, toInput())
      toast.add({ severity: 'success', summary: 'Salvata', detail: form.titolo, life: 2500 })
    } else {
      await store.create(profileId.value, toInput())
      toast.add({ severity: 'success', summary: 'Creata', detail: form.titolo, life: 2500 })
    }
    dialogVisible.value = false
  } finally {
    saving.value = false
  }
}

async function onDelete(row: Scadenza) {
  await store.remove(profileId.value, row.id)
  toast.add({ severity: 'info', summary: 'Eliminata', detail: row.titolo, life: 2500 })
}
</script>

<template>
  <div>
    <PageHeader :title="profile.labels.scadenze" subtitle="Agenda e termini dello studio" />

    <CrudTable
      :items="store.items"
      :columns="columns"
      :loading="store.loading"
      :add-label="`Nuova voce`"
      :export-name="`scadenze-${profileId}`"
      delete-message="Eliminare definitivamente questa voce?"
      @add="openNew"
      @edit="openEdit($event as Scadenza)"
      @delete="onDelete($event as Scadenza)"
    />

    <Dialog
      v-model:visible="dialogVisible"
      :header="editing ? 'Modifica voce' : `Nuova voce — ${profile.labels.scadenza.toLowerCase()}`"
      modal
      :style="{ width: '520px', maxWidth: '95vw' }"
    >
      <div class="form-grid">
        <div class="field">
          <label for="titolo">Titolo *</label>
          <InputText id="titolo" v-model="form.titolo" :invalid="!!formError" fluid />
        </div>
        <div class="field-row">
          <div class="field">
            <label for="cliente-s">Cliente</label>
            <InputText id="cliente-s" v-model="form.cliente" fluid />
          </div>
          <div class="field">
            <label for="tipo-s">Tipo</label>
            <InputText id="tipo-s" v-model="form.tipo" placeholder="Udienza, F24, Rogito…" fluid />
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="dataora">Data e ora *</label>
            <DatePicker
              id="dataora" v-model="form.dataOra"
              date-format="dd/mm/yy" show-time hour-format="24" show-icon fluid
              :invalid="!!formError"
            />
          </div>
          <div class="field">
            <label for="stato-s">Stato</label>
            <Select id="stato-s" v-model="form.stato" :options="statoOptions" option-label="label" option-value="value" fluid />
          </div>
        </div>
        <div class="field">
          <label for="luogo">Luogo</label>
          <InputText id="luogo" v-model="form.luogo" fluid />
        </div>
        <div class="field">
          <label for="note">Note</label>
          <Textarea id="note" v-model="form.note" rows="2" auto-resize fluid />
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
