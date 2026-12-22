<script setup lang="ts">
const { t, pick } = useLanguage()
const { landmarks, route } = useLandmarks()
const groups = [
  { title: 'mustVisit' as const, places: route },
  { title: 'morePlaces' as const, places: landmarks.filter((l) => l.offRoute) },
].filter((group) => group.places.length)
useSeoMeta({ title: () => t('allLandmarks'), description: () => t('allLandmarksText') })
</script>

<template>
  <div class="wrap pb-14 pt-6">
    <BackLink to="/" label="home" />
    <h1 class="mt-6 font-display text-4xl font-bold leading-tight md:text-5xl">{{ t('allLandmarks') }}</h1>
    <p class="mt-2 max-w-prose">{{ t('allLandmarksText') }}</p>

    <section v-for="group in groups" :key="group.title" class="mt-10">
      <h2>{{ t(group.title) }}</h2>
      <ul class="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <li v-for="landmark in group.places" :key="landmark.slug">
          <NuxtLink :to="`/landmark/${landmark.slug}`" class="flex h-full flex-col overflow-hidden rounded-2xl border border-ink/15 bg-white transition-colors hover:border-sign active:bg-mist">
            <PhotoPanel :image="landmark.image" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" class="aspect-[2/1]" />
            <div class="flex grow items-end justify-between gap-3 p-5">
              <div class="self-start">
                <span v-if="!landmark.offRoute" class="font-semibold text-sign">{{ t('stopNumber', { n: route.indexOf(landmark) + 1 }) }}</span>
                <h3 class="font-display text-2xl font-bold leading-snug">{{ pick(landmark.name) }}</h3>
                <span class="mt-1 block leading-snug">{{ pick(landmark.facts.hours) }}</span>
                <span v-if="landmark.facts.closed" class="mt-1 inline-block rounded bg-gold px-2 py-0.5 text-base font-bold leading-snug">{{ pick(landmark.facts.closed) }}</span>
                <span class="mt-1 block leading-snug">{{ t('factFee') }}: {{ pick(landmark.facts.fee) }}</span>
              </div>
              <span class="round-arrow shrink-0 bg-gold text-ink"><AppIcon name="arrow" /></span>
            </div>
          </NuxtLink>
        </li>
      </ul>
    </section>
    <p class="mt-6 text-base text-ink/75">{{ t('factNote') }}</p>
  </div>
</template>
