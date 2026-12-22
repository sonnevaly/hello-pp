<script setup lang="ts">
// Leads to a fixed page: visitors who scanned a QR code have no previous page to go back to.
withDefaults(defineProps<{ to?: string; label?: 'allLandmarks' | 'home' }>(), { to: '/landmarks', label: 'allLandmarks' })
const { t } = useLanguage()
</script>

<template>
  <NuxtLink :to="to" class="inline-flex min-h-11 items-center gap-2 rounded-full bg-white py-1 pl-3 pr-5 text-base font-bold text-ink shadow-[0_2px_10px_rgba(12,31,77,0.25)] [text-shadow:none] hover:bg-mist active:bg-mist">
    <AppIcon name="back" />{{ t(label) }}
  </NuxtLink>
</template>
