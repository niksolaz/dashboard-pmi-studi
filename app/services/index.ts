/**
 * Factory dei repository — unico punto di aggancio al backend.
 *
 * Oggi ritorna le implementazioni MOCK (fixture in memoria).
 * Quando arriveranno le API reali basterà creare i repo HTTP
 * (stesse interfacce in ./repositories/types.ts) e sostituirli qui:
 * pagine, store e componenti non cambiano di una riga.
 */
import {
  mockClientiRepo,
  mockFattureRepo,
  mockScadenzeRepo,
  mockDashboardRepo
} from './repositories/mock'
import type {
  ClientiRepository,
  FattureRepository,
  ScadenzeRepository,
  DashboardRepository
} from './repositories/types'

export function useClientiRepo(): ClientiRepository {
  return mockClientiRepo
}

export function useFattureRepo(): FattureRepository {
  return mockFattureRepo
}

export function useScadenzeRepo(): ScadenzeRepository {
  return mockScadenzeRepo
}

export function useDashboardRepo(): DashboardRepository {
  return mockDashboardRepo
}
