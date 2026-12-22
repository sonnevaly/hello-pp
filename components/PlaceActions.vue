<script setup lang="ts">
import type { Landmark } from '~/composables/useContent'

const props = defineProps<{ landmark: Landmark }>()
const { t, pick } = useLanguage()
const copied = ref(false)

const mapsUrl = computed(() =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(props.landmark.mapsDestination)}`)

async function share() {
  const url = `${window.location.origin}/landmark/${props.landmark.slug}`
  if (navigator.share) {
    // Rejects when the visitor closes the share menu, which needs no message.
    await navigator.share({ title: pick(props.landmark.name), url }).catch(() => {})
    return
  }
  try {
    await navigator.clipboard.writeText(url)
    copied.value = true
    setTimeout(() => { copied.value = false }, 3000)
  } catch {
    // No share menu or clipboard: show the link so it can be copied by hand.
    window.prompt(t('sharePlace'), url)
  }
}
</script>

<template>
  <div class="flex gap-3">
    <a :href="mapsUrl" target="_blank" rel="noopener" class="btn-outline grow !gap-2 !px-2 min-[360px]:!gap-3 min-[360px]:!px-4 md:grow-0 md:!px-6"><AppIcon name="pin" />{{ t('map') }}</a>
    <button type="button" class="btn-outline grow !gap-2 !px-2 min-[360px]:!gap-3 min-[360px]:!px-4 md:grow-0 md:!px-6" @click="share">
      <AppIcon :name="copied ? 'check' : 'share'" />
      <span aria-live="polite">{{ copied ? t('linkCopied') : t('share') }}</span>
    </button>
  </div>
</template>
