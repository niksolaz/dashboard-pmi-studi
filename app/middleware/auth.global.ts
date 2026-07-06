/**
 * Guard di autenticazione MOCK: senza utente in sessione
 * si finisce sempre sulla pagina di login.
 */
export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) return

  const auth = useAuthStore()
  auth.init()

  if (!auth.user && to.path !== '/login') {
    return navigateTo('/login')
  }
  if (auth.user && to.path === '/login') {
    return navigateTo('/')
  }
})
