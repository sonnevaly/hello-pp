<script setup lang="ts">
import site from '~/content/site.json'

const { t, pick } = useLanguage()
const { route: stops } = useLandmarks()
const route = useRoute()
// Landmark pages have a tab bar fixed to the bottom on phones, so leave room for it.
const hasTabBar = computed(() => route.path.startsWith('/landmark/'))
</script>

<template>
  <footer class="no-print border-t border-white/20 bg-ink pt-10 text-white" :class="hasTabBar ? 'pb-28 md:pb-10' : 'pb-10'">
    <div class="wrap grid gap-8 md:grid-cols-[2fr_1fr_1fr]">
      <div>
        <NuxtLink to="/" class="inline-flex min-h-12 items-center gap-3 font-display text-2xl font-bold">
          <img src="/logo.svg" alt="" width="40" height="40">Hello PP
        </NuxtLink>
        <p class="mt-2 max-w-sm">{{ t('about') }}</p>
        <!-- Set these in content/site.json; empty ones stay hidden. -->
        <p v-if="site.team" class="mt-2">{{ site.team }}</p>
        <p v-if="site.lastChecked" class="mt-2">{{ t('lastChecked') }} {{ site.lastChecked }}</p>
      </div>
      <nav :aria-label="t('landmarks')">
        <p class="font-bold text-gold">{{ t('landmarks') }}</p>
        <ul class="mt-1">
          <li v-for="landmark in stops" :key="landmark.slug">
            <NuxtLink :to="`/landmark/${landmark.slug}`" class="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{{ pick(landmark.name) }}</NuxtLink>
          </li>
          <li><NuxtLink to="/landmarks" class="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{{ t('viewAll') }}</NuxtLink></li>
        </ul>
      </nav>
      <div>
        <p class="font-bold text-gold">{{ t('aboutSite') }}</p>
        <ul class="mt-1">
          <li><NuxtLink to="/credits" class="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{{ t('photoCredits') }}</NuxtLink></li>
          <li v-if="site.contactEmail"><a :href="`mailto:${site.contactEmail}`" class="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{{ t('contact') }}</a></li>
        </ul>
      </div>
    </div>
  </footer>
</template>
