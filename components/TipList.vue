<script setup lang="ts">
import type { Localized } from '~/composables/useContent'

defineProps<{ tips: { icon: string; title: Localized; text: Localized }[] }>()
const { pick } = useLanguage()
</script>

<template>
  <ul class="grid gap-6 md:grid-cols-2 md:gap-x-10">
    <li v-for="tip in tips" :key="tip.icon" class="flex gap-4">
      <!-- Icon names come from content/site.json and must exist in AppIcon. -->
      <span class="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sign text-white"><AppIcon :name="tip.icon as 'plane'" /></span>
      <div>
        <h3 class="text-xl font-bold leading-snug">{{ pick(tip.title) }}</h3>
        <p class="mt-1">{{ pick(tip.text) }}</p>
      </div>
    </li>
  </ul>
</template>
