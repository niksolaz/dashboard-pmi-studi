import { useClientiRepo } from '~/services'
import type { Cliente, ClienteInput } from '~/services/repositories/types'
import type { ProfileId } from '~/config/profiles/types'

export const useClientiStore = defineStore('clienti', {
  state: () => ({
    items: [] as Cliente[],
    loading: false,
    loadedFor: null as ProfileId | null
  }),
  actions: {
    async fetch(profile: ProfileId, force = false) {
      if (!force && this.loadedFor === profile) return
      this.loading = true
      try {
        this.items = await useClientiRepo().list(profile)
        this.loadedFor = profile
      } finally {
        this.loading = false
      }
    },
    async create(profile: ProfileId, input: ClienteInput) {
      const record = await useClientiRepo().create(profile, input)
      this.items.unshift(record)
      return record
    },
    async update(profile: ProfileId, id: string, input: Partial<ClienteInput>) {
      const record = await useClientiRepo().update(profile, id, input)
      const idx = this.items.findIndex((r) => r.id === id)
      if (idx !== -1) this.items[idx] = record
      return record
    },
    async remove(profile: ProfileId, id: string) {
      await useClientiRepo().remove(profile, id)
      this.items = this.items.filter((r) => r.id !== id)
    }
  }
})
