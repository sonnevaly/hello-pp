<script setup lang="ts">
import type { Landmark } from '~/composables/useContent'

const props = defineProps<{ landmark: Landmark }>()
const { t, pick } = useLanguage()
const rows = computed(() => {
  const { hours, fee, time, dress } = props.landmark.facts
  return [
    { label: t('factHours'), value: hours },
    { label: t('factFee'), value: fee },
    { label: t('factTime'), value: time },
    ...(dress ? [{ label: t('factDress'), value: dress }] : []),
  ]
})
</script>

<template>
  <div>
    <p v-if="landmark.notice" class="mb-4 rounded-xl bg-gold px-4 py-3 font-semibold leading-snug">{{ pick(landmark.notice) }}</p>
    <p v-else-if="landmark.facts.closed" class="mb-4 rounded-xl bg-gold px-4 py-3 font-semibold leading-snug">{{ pick(landmark.facts.closed) }}</p>
    <dl class="divide-y divide-ink/15 border-y border-ink/15 leading-snug md:grid md:grid-cols-2 md:gap-x-10 md:divide-y-0">
      <div v-for="row in rows" :key="row.label" class="flex gap-4 py-2">
        <dt class="w-28 shrink-0 text-ink/75">{{ row.label }}</dt>
        <dd class="font-bold">{{ pick(row.value) }}</dd>
      </div>
    </dl>
    <p class="mt-2 text-base leading-snug text-ink/75">{{ t('factNote') }}</p>
  </div>
</template>
