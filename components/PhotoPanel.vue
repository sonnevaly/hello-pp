<script setup lang="ts">
import type { Photo } from '~/composables/useContent'

// A photo that fills its box, darkened at the bottom so white text on it stays readable.
// Without text on top, the photo is shown as it is.
const props = defineProps<{ image: Photo; eager?: boolean; dark?: boolean; sizes?: string }>()
const { t, pick } = useLanguage()
const isPlaceholder = computed(() => props.image.src.includes('-placeholder.'))

// Lets the browser download only the size this screen needs.
const srcset = computed(() => {
  const { src, widths } = props.image
  return widths?.map((w, i) => `${i === widths.length - 1 ? src : src.replace('.webp', `-${w}.webp`)} ${w}w`).join(', ')
})
</script>

<template>
  <div class="relative isolate flex flex-col justify-end overflow-hidden bg-ink text-white [text-shadow:0_1px_10px_rgba(12,31,77,0.8)]">
    <img
      :srcset="srcset"
      :sizes="srcset && (sizes || '100vw')"
      :src="image.src"
      :alt="pick(image.alt)"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      width="1200"
      height="900"
      class="absolute inset-0 -z-20 h-full w-full object-cover"
      :style="{ objectPosition: image.position || '50% 20%' }"
    >
    <div
      v-if="$slots.default"
      class="absolute inset-x-0 bottom-0 -z-10 bg-gradient-to-t from-ink"
      :class="dark ? 'h-full via-ink/80 to-ink/20' : 'h-full via-ink/40 to-transparent'"
    />
    <span v-if="isPlaceholder" :class="eager ? 'right-4' : 'left-4'" class="absolute top-4 rounded-full bg-white px-3 py-1 text-sm font-semibold text-ink [text-shadow:none]">{{ t('placeholderPhoto') }}</span>
    <slot />
  </div>
</template>
