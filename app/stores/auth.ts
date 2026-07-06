export interface DemoUser {
  nome: string
  email: string
}

/**
 * Autenticazione MOCK: accetta qualunque credenziale e salva
 * l'utente in localStorage. Da sostituire con auth reale (JWT/session).
 */
export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as DemoUser | null,
    ready: false
  }),
  actions: {
    init() {
      if (this.ready || !import.meta.client) return
      const raw = localStorage.getItem('demo-user')
      this.user = raw ? (JSON.parse(raw) as DemoUser) : null
      this.ready = true
    },
    async login(email: string, _password: string) {
      await new Promise((r) => setTimeout(r, 500))
      const nome = email
        .split('@')[0]!
        .split(/[._-]/)
        .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
        .join(' ')
      this.user = { nome, email }
      localStorage.setItem('demo-user', JSON.stringify(this.user))
    },
    logout() {
      this.user = null
      localStorage.removeItem('demo-user')
      return navigateTo('/login')
    }
  }
})
