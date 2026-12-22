<script setup lang="ts">
import type { Highlight } from '~/composables/useContent'

defineProps<{ highlight: Highlight }>()
const { t, pick } = useLanguage()
</script>

<template>
  <section class="rounded-3xl bg-sign p-6 text-white md:p-10">
    <h2>{{ pick(highlight.title) }}</h2>
    <p class="mt-3 max-w-prose">{{ pick(highlight.text) }}</p>
    <a :href="pick(highlight.url)" target="_blank" rel="noopener" class="btn mt-6 w-full md:w-auto">{{ t('readMore') }}<AppIcon name="arrow" /></a>
  </section>
</template>
