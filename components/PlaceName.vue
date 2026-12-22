<script setup lang="ts">
import type { Localized } from '~/composables/useContent'

// The reader's language is large. The other name sits on a small street-sign plate:
// Khmer for visitors (useful to show a driver), English for Khmer readers.
const props = defineProps<{ name: Localized; tag?: string; size?: string }>()
const { lang } = useLanguage()
const main = computed(() => (props.name[lang.value] ? lang.value : 'en'))
const other = computed(() => (main.value === 'km' ? 'en' : 'km'))
</script>

<template>
  <component :is="tag || 'div'">
    <span
      v-if="name[other]"
      :lang="other"
      class="mb-2 inline-block rounded bg-sign px-3 py-0.5 font-sans text-lg font-bold text-white ring-2 ring-inset ring-white"
    >{{ name[other] }}</span>
    {{ ' ' }}
    <span :lang="main" class="block font-display font-bold leading-tight" :class="size || 'text-4xl'">{{ name[main] }}</span>
  </component>
</template>
