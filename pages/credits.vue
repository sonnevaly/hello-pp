<script setup lang="ts">
import site from '~/content/site.json'
import type { Photo } from '~/composables/useContent'

const { t, pick } = useLanguage()
const { landmarks } = useLandmarks()
useSeoMeta({ title: () => t('photoCredits') })

// Every photo on the site that has a credit, once each.
const all: (Photo | undefined)[] = [
  site.homeImage,
  ...landmarks.flatMap((l) => [l.image, ...l.nearby.map((place) => place.image)]),
]
const photos = [...new Map(all.filter((p) => p?.credit).map((p) => [p!.src, p!])).values()]
</script>

<template>
  <div class="wrap py-6">
    <BackLink />
    <h1 class="mt-6 font-display text-4xl font-bold leading-tight md:text-5xl">{{ t('photoCredits') }}</h1>
    <p class="mt-3 max-w-prose">{{ t('photoCreditsText') }}</p>
    <ul class="mt-8 grid gap-6 md:grid-cols-2">
      <li v-for="photo in photos" :key="photo.src" class="flex gap-4">
        <img :src="photo.widths && photo.widths.length > 1 ? photo.src.replace('.webp', `-${photo.widths[0]}.webp`) : photo.src" :alt="pick(photo.alt)" loading="lazy" width="112" height="84" class="h-[5.25rem] w-28 shrink-0 self-start rounded-lg object-cover">
        <p class="min-w-0 break-words text-base">
          <a :href="photo.credit!.url" target="_blank" rel="noopener" class="link">{{ photo.credit!.title }}</a><br>
          {{ photo.credit!.by }}<br>
          <a v-if="photo.credit!.licenseUrl" :href="photo.credit!.licenseUrl" target="_blank" rel="noopener license" class="link">{{ photo.credit!.license }}</a>
          <span v-else>{{ t('usedWithPermission') }}</span>
        </p>
      </li>
    </ul>
    <NuxtLink to="/landmarks" class="btn-outline mt-10">{{ t('backHome') }}</NuxtLink>
  </div>
</template>
