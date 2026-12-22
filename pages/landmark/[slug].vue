<script setup lang="ts">
const { lang, t, pick } = useLanguage()
const { route, findLandmark } = useLandmarks()

const landmark = findLandmark(String(useRoute().params.slug))
if (!landmark) throw createError({ statusCode: 404, statusMessage: 'Landmark not found', fatal: true })

const next = findLandmark(landmark.next)
const directionsUrl = next &&
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(next.mapsDestination)}${landmark.offRoute || next.offRoute ? '' : '&travelmode=walking'}`

// No fallback here: audio in the wrong language is worse than none.
const audioSrc = computed(() => landmark.audio?.[lang.value])

useSeoMeta({
  title: () => pick(landmark.name),
  description: () => pick(landmark.history)[0],
})
</script>

<template>
  <article v-if="landmark">
    <PhotoPanel :image="landmark.image" eager class="min-h-[19rem] md:min-h-[30rem]">
      <div class="absolute inset-x-0 top-4"><div class="wrap"><BackLink /></div></div>
      <div class="wrap pb-20 pt-[4.75rem] md:pb-28">
        <PlaceName :name="landmark.name" tag="h1" size="text-4xl md:text-7xl" />
        <p v-if="!landmark.offRoute" class="mt-1 font-semibold">{{ t('stop', { n: route.indexOf(landmark) + 1, total: route.length }) }}</p>
      </div>
    </PhotoPanel>

    <div class="wrap">
      <section id="history" class="float-card scroll-mt-4">
        <PlaceFacts :landmark="landmark" class="mb-6" />
        <PlaceActions :landmark="landmark" class="mb-8" />
        <AudioButton v-if="audioSrc" :key="audioSrc" :src="audioSrc" class="mb-6" />
        <p v-if="!landmark.checked" class="mb-3 inline-block rounded-lg bg-gold/25 px-3 py-1 text-base font-semibold">{{ t('unchecked') }}</p>
        <h2>{{ t('history') }}</h2>
        <div class="max-w-prose">
          <p v-for="(paragraph, i) in pick(landmark.history)" :key="i" class="mt-4">{{ paragraph }}</p>
        </div>
      </section>

      <PlaceHighlight v-if="landmark.highlight" :highlight="landmark.highlight" class="mt-10" />

      <section id="etiquette" class="scroll-mt-4 pt-14">
        <h2>{{ t('etiquette') }}</h2>
        <ul class="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
          <li v-for="(tip, i) in pick(landmark.etiquette)" :key="i" class="flex gap-4">
            <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sign text-white"><AppIcon name="heart" /></span>
            <span>{{ tip }}</span>
          </li>
        </ul>
      </section>

      <section id="food" class="scroll-mt-4 py-14">
        <h2>{{ t('nearby') }}</h2>
        <ul class="mt-6 grid gap-4 md:grid-cols-3 md:gap-6">
          <li v-for="(place, i) in landmark.nearby" :key="i">
            <a
              :href="place.mapsUrl"
              target="_blank"
              rel="noopener"
              class="flex h-full flex-col overflow-hidden rounded-2xl border border-ink/15 bg-white transition-colors hover:border-sign active:bg-mist"
            >
              <PhotoPanel v-if="place.image" :image="place.image" sizes="(min-width: 768px) 33vw, 100vw" class="aspect-[2/1]" />
              <div class="flex grow flex-col p-5">
                <span class="self-start rounded-full bg-mist px-3 py-0.5 text-base font-semibold text-sign">{{ pick(place.type) }}</span>
                <h3 class="mt-3 text-xl font-bold leading-snug">{{ pick(place.name) }}</h3>
                <span v-if="place.walkMinutes" class="font-semibold text-sign">{{ t('walk', { n: place.walkMinutes }) }}</span>
                <span class="mt-1">{{ pick(place.note) }}</span>
                <span class="mt-auto flex items-center justify-between gap-3 pt-4">
                  <span class="link">{{ t('openMaps') }}</span>
                  <span class="round-arrow bg-sign text-white"><AppIcon name="pin" /></span>
                </span>
              </div>
            </a>
          </li>
        </ul>
      </section>
    </div>

    <section v-if="next" id="next" class="scroll-mt-4">
      <PhotoPanel :image="next.image" dark sizes="max(100vw, 100vh)" class="min-h-[75svh] md:min-h-[24rem]">
        <div class="wrap pb-12 pt-20">
          <h2 class="!text-2xl">{{ t('nextLandmark') }}</h2>
          <PlaceName :name="next.name" size="text-4xl md:text-6xl" class="mt-4" />
          <p v-if="landmark.nextWalkMinutes" class="mt-1 font-semibold">{{ t('walk', { n: landmark.nextWalkMinutes }) }}</p>
          <p v-if="landmark.nextNote" class="mt-2 max-w-prose">{{ pick(landmark.nextNote) }}</p>
          <div class="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
            <a :href="directionsUrl" target="_blank" rel="noopener" class="btn">{{ t('directions') }}<AppIcon name="arrow" /></a>
            <NuxtLink :to="`/landmark/${next.slug}`" class="py-3 text-center font-semibold underline decoration-2 underline-offset-4">
              {{ t('readAbout') }}
            </NuxtLink>
            <NuxtLink to="/landmarks" class="py-3 text-center font-semibold underline decoration-2 underline-offset-4">{{ t('backHome') }}</NuxtLink>
          </div>
        </div>
      </PhotoPanel>
    </section>

    <SectionTabs />
  </article>
</template>
