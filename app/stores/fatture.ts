import { useFattureRepo } from '~/services'
import type { Fattura, FatturaInput } from '~/services/repositories/types'
import type { ProfileId } from '~/config/profiles/types'

export const useFattureStore = defineStore('fatture', {
  state: () => ({
    items: [] as Fattura[],
    loading: false,
    loadedFor: null as ProfileId | null
  }),
  actions: {
    async fetch(profile: ProfileId, force = false) {
      if (!force && this.loadedFor === profile) return
      this.loading = true
      try {
        this.items = await useFattureRepo().list(profile)
        this.loadedFor = profile
      } finally {
        this.loading = false
      }
    },
    async create(profile: ProfileId, input: FatturaInput) {
      const record = await useFattureRepo().create(profile, input)
      this.items.unshift(record)
      return record
    },
    async update(profile: ProfileId, id: string, input: Partial<FatturaInput>) {
      const record = await useFattureRepo().update(profile, id, input)
      const idx = this.items.findIndex((r) => r.id === id)
      if (idx !== -1) this.items[idx] = record
      return record
    },
    async remove(profile: ProfileId, id: string) {
      await useFattureRepo().remove(profile, id)
      this.items = this.items.filter((r) => r.id !== id)
    }
  }
})
