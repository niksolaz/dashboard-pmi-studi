/**
 * Dark mode persistente. Applica la classe `.p-dark` su <html>
 * (selector configurato in nuxt.config → tema PrimeVue).
 */
export function useTheme() {
  const dark = useState('dark-mode', () => false)

  function apply() {
    if (import.meta.client) {
      document.documentElement.classList.toggle('p-dark', dark.value)
    }
  }

  function init() {
    if (!import.meta.client) return
    const saved = localStorage.getItem('demo-tema')
    dark.value = saved
      ? saved === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches
    apply()
  }

  function toggle() {
    dark.value = !dark.value
    localStorage.setItem('demo-tema', dark.value ? 'dark' : 'light')
    apply()
  }

  return { dark, init, toggle }
}
