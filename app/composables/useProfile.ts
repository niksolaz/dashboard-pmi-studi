import { palette, updatePrimaryPalette } from '@primeuix/themes'
import { profiles, profileList, DEFAULT_PROFILE } from '~/config/profiles'
import type { ProfileId } from '~/config/profiles'

/**
 * Profilo vertical attivo (avvocato / commercialista / notaio).
 * Il cambio profilo aggiorna menu, etichette, KPI e palette primaria.
 */
export function useProfile() {
  const profileId = useState<ProfileId>('profile-id', () => {
    if (import.meta.client) {
      const saved = localStorage.getItem('demo-profilo') as ProfileId | null
      if (saved && saved in profiles) return saved
    }
    return DEFAULT_PROFILE
  })

  const profile = computed(() => profiles[profileId.value])

  function applyPalette() {
    if (!import.meta.client) return
    const scale = palette(`{${profile.value.palette}}`)
    if (typeof scale !== 'string') updatePrimaryPalette(scale)
  }

  function switchProfile(id: ProfileId) {
    profileId.value = id
    if (import.meta.client) localStorage.setItem('demo-profilo', id)
    applyPalette()
  }

  return { profileId, profile, profileList, switchProfile, applyPalette }
}
