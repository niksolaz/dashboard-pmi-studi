import Aura from '@primeuix/themes/aura'

export default defineNuxtConfig({
  compatibilityDate: '2026-07-06',
  ssr: false,
  devtools: { enabled: true },

  modules: ['@primevue/nuxt-module', '@pinia/nuxt'],

  css: ['primeicons/primeicons.css', '~/assets/css/main.css'],

  components: [{ path: '~/components', pathPrefix: false }],

  imports: {
    dirs: ['stores']
  },

  app: {
    head: {
      title: 'Gestionale Studio — Dashboard',
      htmlAttrs: { lang: 'it' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Dashboard gestionale per studi professionali' }
      ]
    }
  },

  primevue: {
    options: {
      ripple: true,
      theme: {
        preset: Aura,
        options: { darkModeSelector: '.p-dark' }
      }
      // la localizzazione italiana è applicata a runtime in app/plugins/primevue-locale-it.ts
      // (il tipo PrimeVueLocaleOptions qui richiederebbe l'oggetto completo)
    }
  }
})
