import type { ProfileId } from '~/config/profiles/types'
import type { CrudRepository } from '../types'

/** Latenza simulata per rendere realistici loading state e skeleton */
export const MOCK_DELAY = 350

export const delay = (ms: number = MOCK_DELAY) =>
  new Promise((resolve) => setTimeout(resolve, ms))

let seq = 1000
export const nextId = (prefix: string) => `${prefix}${++seq}`

/**
 * Factory generica di repository CRUD mock.
 * Clona le fixture in memoria: le modifiche persistono per la sessione
 * ma non toccano i file sorgente.
 */
export function createMockCrudRepo<T extends { id: string }, TInput>(
  fixtures: Record<ProfileId, T[]>,
  idPrefix: string,
  build: (input: TInput) => Omit<T, 'id'>
): CrudRepository<T, TInput> {
  const db: Record<ProfileId, T[]> = {
    avvocato: structuredClone(fixtures.avvocato),
    commercialista: structuredClone(fixtures.commercialista),
    notaio: structuredClone(fixtures.notaio)
  }

  return {
    async list(profile) {
      await delay()
      return structuredClone(db[profile])
    },
    async create(profile, input) {
      await delay()
      const record = { id: nextId(idPrefix), ...build(input) } as T
      db[profile].unshift(record)
      return structuredClone(record)
    },
    async update(profile, id, input) {
      await delay()
      const idx = db[profile].findIndex((r) => r.id === id)
      const current = db[profile][idx]
      if (idx === -1 || !current) throw new Error(`Record ${id} non trovato`)
      const updated = Object.assign({}, current, input) as T
      db[profile][idx] = updated
      return structuredClone(updated)
    },
    async remove(profile, id) {
      await delay()
      db[profile] = db[profile].filter((r) => r.id !== id)
    }
  }
}
