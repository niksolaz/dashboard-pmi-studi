<script setup lang="ts">
const emit = defineEmits<{ 'toggle-sidebar': [] }>()

const { profile } = useProfile()
const { dark, toggle } = useTheme()
const auth = useAuthStore()

const userMenu = ref()
const menuItems = [
  { label: 'Esci', icon: 'pi pi-sign-out', command: () => auth.logout() }
]

const initials = computed(() =>
  auth.user?.nome
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() ?? '?'
)
</script>

<template>
  <header class="topbar">
    <div class="topbar-left">
      <Button
        icon="pi pi-bars"
        text
        severity="secondary"
        class="sidebar-toggle"
        aria-label="Apri menu"
        @click="emit('toggle-sidebar')"
      />
      <span class="topbar-title">{{ profile.studio }}</span>
    </div>
    <div class="topbar-right">
      <ProfileSwitcher />
      <Button
        :icon="dark ? 'pi pi-sun' : 'pi pi-moon'"
        text
        severity="secondary"
        :aria-label="dark ? 'Tema chiaro' : 'Tema scuro'"
        @click="toggle()"
      />
      <Avatar
        :label="initials"
        shape="circle"
        style="cursor: pointer"
        aria-label="Menu utente"
        @click="userMenu?.toggle($event)"
      />
      <Menu ref="userMenu" :model="menuItems" popup />
    </div>
  </header>
</template>
