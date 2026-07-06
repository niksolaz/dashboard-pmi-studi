import type { Profile, ProfileId } from './types'
import { avvocato } from './avvocato'
import { commercialista } from './commercialista'
import { notaio } from './notaio'

export const profiles: Record<ProfileId, Profile> = {
  avvocato,
  commercialista,
  notaio
}

export const profileList: Profile[] = Object.values(profiles)

export const DEFAULT_PROFILE: ProfileId = 'avvocato'

export type { Profile, ProfileId, MenuItem, KpiDef } from './types'
