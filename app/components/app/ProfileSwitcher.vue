<script setup lang="ts">
import type { ProfileId } from '~/config/profiles'

const { profileId, profileList, switchProfile } = useProfile()

const options = profileList.map((p) => ({ label: p.nome, value: p.id }))
</script>

<template>
  <Select
    :model-value="profileId"
    :options="options"
    option-label="label"
    option-value="value"
    size="small"
    aria-label="Profilo studio"
    @update:model-value="switchProfile($event as ProfileId)"
  />
</template>
