<script setup lang="ts">
import site from '~/content/site.json'

const { t, pick } = useLanguage()
const { route } = useLandmarks()
// Every walk except the last one, which leads back to the start.
const walkMinutes = route.slice(0, -1).reduce((sum, l) => sum + (l.nextWalkMinutes ?? 0), 0)
useSeoMeta({ description: () => t('welcomeText') })
</script>

<template>
  <div>
    <PhotoPanel :image="site.homeImage" eager class="h-[clamp(13rem,36svh,18rem)] md:h-[30rem]">
      <div class="wrap pb-20 md:pb-28">
        <h1 class="max-w-xl font-display [&:lang(en)]:text-balance text-4xl font-bold leading-[1.1] md:text-7xl">{{ t('welcomeTitle') }}</h1>
      </div>
    </PhotoPanel>

    <div class="wrap pb-14">
      <div class="float-card md:max-w-3xl">
        <p class="text-pretty md:text-xl md:leading-relaxed">{{ t('welcomeText') }}</p>
        <p class="mt-3 font-bold leading-snug">{{ t('routeSummary', { n: route.length, min: walkMinutes }) }}</p>
        <NuxtLink :to="`/landmark/${route[0]!.slug}`" class="btn mt-5 w-full md:w-auto">{{ t('startRoute') }}<AppIcon name="arrow" /></NuxtLink>
      </div>

      <div class="lg:grid lg:grid-cols-[26rem_1fr] lg:gap-16">
        <section class="mt-10">
          <h2>{{ t('mustVisit') }}</h2>
          <p class="mt-4 flex gap-3 rounded-xl bg-gold px-4 py-3 font-semibold leading-snug"><AppIcon name="sun" class="shrink-0" />{{ t('routeText') }}</p>
          <RouteMap class="mx-auto mt-4 max-w-[26rem]" />
          <p class="mt-3 text-base leading-snug text-ink/80">{{ t('factNote') }}</p>
          <NuxtLink to="/landmarks" class="btn-outline mt-6 w-full">{{ t('viewAll') }}</NuxtLink>
        </section>

        <div>
          <section class="mt-14 lg:mt-10">
            <h2>{{ t('goodToKnow') }}</h2>
            <p v-if="!site.checked" class="mt-3 inline-block rounded-lg bg-gold/25 px-3 py-1 text-base font-semibold">{{ t('unchecked') }}</p>
            <TipList :tips="site.tips" class="mt-5" />
          </section>
          <section class="mt-14">
            <h2>{{ t('safety') }}</h2>
            <p v-if="!site.checked" class="mt-3 inline-block rounded-lg bg-gold/25 px-3 py-1 text-base font-semibold">{{ t('unchecked') }}</p>
            <TipList :tips="site.safety" class="mt-5" />
          </section>
        </div>
      </div>

      <section class="mt-14">
        <h2>{{ t('moreTime') }}</h2>
        <p class="mt-1">{{ t('moreTimeText') }}</p>
        <ul class="mt-4 divide-y divide-ink/15 md:grid md:grid-cols-2 md:gap-x-12 md:divide-y-0">
          <li v-for="place in site.more" :key="place.mapsUrl">
            <a :href="place.mapsUrl" target="_blank" rel="noopener" class="flex items-center justify-between gap-4 rounded-xl py-4 active:bg-mist">
              <span>
                <span class="link text-xl leading-snug">{{ pick(place.name) }}</span>
                <span class="mt-1 block">{{ pick(place.text) }}</span>
              </span>
              <span class="round-arrow bg-sign text-white"><AppIcon name="pin" /><span class="sr-only">{{ t('openMaps') }}</span></span>
            </a>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>
