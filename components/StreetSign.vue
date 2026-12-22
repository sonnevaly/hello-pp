<script setup lang="ts">
import type { Localized } from '~/composables/useContent'

// Like a Phnom Penh street sign: Khmer on top, the reader's language (or English) below.
const props = defineProps<{ name: Localized; tag?: string }>()
const { lang } = useLanguage()
const second = computed(() => (lang.value !== 'km' && props.name[lang.value] ? lang.value : 'en'))
</script>

<template>
  <div class="rounded-lg bg-sign p-1.5 text-white">
    <component :is="tag || 'div'" class="rounded border-2 border-white px-4 py-2 text-center font-sans font-bold">
      <span v-if="name.km" lang="km" class="block text-2xl !leading-relaxed">{{ name.km }}</span>
      {{ ' ' }}
      <span :lang="second" class="block text-3xl leading-tight">{{ name[second] }}</span>
    </component>
  </div>
</template>
