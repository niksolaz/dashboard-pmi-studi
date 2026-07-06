import { useScadenzeRepo } from '~/services'
import type { Scadenza, ScadenzaInput } from '~/services/repositories/types'
import type { ProfileId } from '~/config/profiles/types'

export const useScadenzeStore = defineStore('scadenze', {
  state: () => ({
    items: [] as Scadenza[],
    loading: false,
    loadedFor: null as ProfileId | null
  }),
  actions: {
    async fetch(profile: ProfileId, force = false) {
      if (!force && this.loadedFor === profile) return
      this.loading = true
      try {
        this.items = await useScadenzeRepo().list(profile)
        this.loadedFor = profile
      } finally {
        this.loading = false
      }
    },
    async create(profile: ProfileId, input: ScadenzaInput) {
      const record = await useScadenzeRepo().create(profile, input)
      this.items.unshift(record)
      return record
    },
    async update(profile: ProfileId, id: string, input: Partial<ScadenzaInput>) {
      const record = await useScadenzeRepo().update(profile, id, input)
      const idx = this.items.findIndex((r) => r.id === id)
      if (idx !== -1) this.items[idx] = record
      return record
    },
    async remove(profile: ProfileId, id: string) {
      await useScadenzeRepo().remove(profile, id)
      this.items = this.items.filter((r) => r.id !== id)
    }
  }
})
