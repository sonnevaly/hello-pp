<script setup lang="ts">
const { lang, languages, t, setLanguage } = useLanguage()
</script>

<template>
  <header class="no-print bg-white">
    <div class="wrap flex items-center justify-between gap-3 py-2">
      <NuxtLink to="/" class="flex min-h-12 items-center gap-2 whitespace-nowrap font-display text-xl sm:text-2xl font-bold">
        <img src="/logo.svg" alt="" width="40" height="40">
        Hello PP
      </NuxtLink>
      <!-- One tap while there are few languages; a menu once they no longer fit. -->
      <div v-if="languages.length <= 2" role="group" :aria-label="t('language')" class="flex shrink-0 rounded-full bg-mist p-1">
        <button
          v-for="l in languages"
          :key="l.code"
          type="button"
          :lang="l.code"
          :aria-pressed="lang === l.code"
          class="min-h-11 rounded-full px-3 text-base font-semibold"
          :class="lang === l.code ? 'bg-sign text-white' : 'text-ink'"
          @click="setLanguage(l.code)"
        >{{ l.label }}</button>
      </div>
      <div v-else class="relative">
        <select
          :value="lang"
          :aria-label="t('language')"
          class="min-h-12 cursor-pointer appearance-none rounded-full bg-mist py-1 pl-5 pr-11 text-lg font-semibold text-ink"
          @change="setLanguage(($event.target as HTMLSelectElement).value)"
        >
          <option v-for="l in languages" :key="l.code" :value="l.code" :lang="l.code">{{ l.label }}</option>
        </select>
        <svg class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.500" aria-hidden="true"><path d="M3 6l5 5 5-5" /></svg>
      </div>
    </div>
  </header>
</template>
