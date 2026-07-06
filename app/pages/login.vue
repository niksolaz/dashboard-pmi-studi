<script setup lang="ts">
definePageMeta({ layout: 'auth' })

const auth = useAuthStore()
const { profile } = useProfile()

const email = ref('demo@studio.it')
const password = ref('demo')
const loading = ref(false)
const error = ref('')

async function submit() {
  error.value = ''
  if (!email.value || !password.value) {
    error.value = 'Inserisci email e password'
    return
  }
  loading.value = true
  try {
    await auth.login(email.value, password.value)
    await navigateTo('/')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <Card class="login-card">
    <template #title>{{ profile.studio }}</template>
    <template #subtitle>Accedi alla dashboard — demo, qualsiasi credenziale è valida</template>
    <template #content>
      <form class="login-form" @submit.prevent="submit">
        <div class="field">
          <label for="email">Email</label>
          <InputText id="email" v-model="email" type="email" autocomplete="username" fluid />
        </div>
        <div class="field">
          <label for="password">Password</label>
          <Password
            v-model="password"
            input-id="password"
            :feedback="false"
            toggle-mask
            fluid
            :input-props="{ autocomplete: 'current-password' }"
          />
        </div>
        <Message v-if="error" severity="error" size="small">{{ error }}</Message>
        <Button type="submit" label="Accedi" :loading="loading" fluid />
      </form>
    </template>
  </Card>
</template>
