<script setup lang="ts">
import { useToast } from 'primevue/usetoast'
import type { Cliente, ClienteInput } from '~/services/repositories/types'
import type { ColumnDef } from '~/components/ui/CrudTable.vue'

const { profile, profileId } = useProfile()
const store = useClientiStore()
const toast = useToast()

watch(profileId, (p) => store.fetch(p), { immediate: true })

const columns: ColumnDef[] = [
  { field: 'nome', header: 'Nome' },
  { field: 'tipo', header: 'Tipo', type: 'status' },
  { field: 'email', header: 'Email' },
  { field: 'telefono', header: 'Telefono', sortable: false },
  { field: 'citta', header: 'Città' },
  { field: 'pratiche', header: 'Pratiche' },
  { field: 'stato', header: 'Stato', type: 'status' }
]

const emptyForm: ClienteInput = {
  nome: '', tipo: 'privato', email: '', telefono: '', citta: '', pratiche: 0, stato: 'attivo'
}

const dialogVisible = ref(false)
const editing = ref<Cliente | null>(null)
const form = reactive<ClienteInput>({ ...emptyForm })
const formError = ref('')
const saving = ref(false)

const tipoOptions = [
  { label: profile.value.labels.status.privato, value: 'privato' },
  { label: profile.value.labels.status.azienda, value: 'azienda' }
]
const statoOptions = [
  { label: 'Attivo', value: 'attivo' },
  { label: 'Inattivo', value: 'inattivo' }
]

function openNew() {
  editing.value = null
  Object.assign(form, emptyForm)
  formError.value = ''
  dialogVisible.value = true
}

function openEdit(row: Cliente) {
  editing.value = row
  Object.assign(form, {
    nome: row.nome, tipo: row.tipo, email: row.email,
    telefono: row.telefono, citta: row.citta, pratiche: row.pratiche, stato: row.stato
  })
  formError.value = ''
  dialogVisible.value = true
}

async function save() {
  if (!form.nome.trim()) {
    formError.value = 'Il nome è obbligatorio'
    return
  }
  saving.value = true
  try {
    if (editing.value) {
      await store.update(profileId.value, editing.value.id, { ...form })
      toast.add({ severity: 'success', summary: 'Salvato', detail: `${profile.value.labels.cliente} aggiornato`, life: 2500 })
    } else {
      await store.create(profileId.value, { ...form })
      toast.add({ severity: 'success', summary: 'Creato', detail: `${profile.value.labels.cliente} aggiunto`, life: 2500 })
    }
    dialogVisible.value = false
  } finally {
    saving.value = false
  }
}

async function onDelete(row: Cliente) {
  await store.remove(profileId.value, row.id)
  toast.add({ severity: 'info', summary: 'Eliminato', detail: row.nome, life: 2500 })
}
</script>

<template>
  <div>
    <PageHeader :title="profile.labels.clienti" :subtitle="`Anagrafica ${profile.labels.clienti.toLowerCase()} dello studio`" />

    <CrudTable
      :items="store.items"
      :columns="columns"
      :loading="store.loading"
      :add-label="`Nuovo ${profile.labels.cliente.toLowerCase()}`"
      :export-name="`${profile.labels.clienti.toLowerCase()}-${profileId}`"
      :delete-message="`Eliminare definitivamente questo ${profile.labels.cliente.toLowerCase()}?`"
      @add="openNew"
      @edit="openEdit($event as Cliente)"
      @delete="onDelete($event as Cliente)"
    />

    <Dialog
      v-model:visible="dialogVisible"
      :header="editing ? `Modifica ${profile.labels.cliente.toLowerCase()}` : `Nuovo ${profile.labels.cliente.toLowerCase()}`"
      modal
      :style="{ width: '480px', maxWidth: '95vw' }"
    >
      <div class="form-grid">
        <div class="field">
          <label for="nome">Nome *</label>
          <InputText id="nome" v-model="form.nome" :invalid="!!formError" fluid />
          <Message v-if="formError" severity="error" size="small" variant="simple">{{ formError }}</Message>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="tipo">Tipo</label>
            <Select id="tipo" v-model="form.tipo" :options="tipoOptions" option-label="label" option-value="value" fluid />
          </div>
          <div class="field">
            <label for="stato">Stato</label>
            <Select id="stato" v-model="form.stato" :options="statoOptions" option-label="label" option-value="value" fluid />
          </div>
        </div>
        <div class="field">
          <label for="email">Email</label>
          <InputText id="email" v-model="form.email" type="email" fluid />
        </div>
        <div class="field-row">
          <div class="field">
            <label for="telefono">Telefono</label>
            <InputText id="telefono" v-model="form.telefono" fluid />
          </div>
          <div class="field">
            <label for="citta">Città</label>
            <InputText id="citta" v-model="form.citta" fluid />
          </div>
        </div>
        <div class="field">
          <label for="pratiche">Pratiche aperte</label>
          <InputNumber id="pratiche" v-model="form.pratiche" :min="0" show-buttons fluid />
        </div>
      </div>
      <template #footer>
        <Button label="Annulla" severity="secondary" outlined @click="dialogVisible = false" />
        <Button label="Salva" icon="pi pi-check" :loading="saving" @click="save" />
      </template>
    </Dialog>
  </div>
</template>
