<script setup lang="ts">
const { lang, t, restoreLanguage } = useLanguage()
useHead({
  htmlAttrs: { lang },
  titleTemplate: (title) => (title ? `${title} | Hello PP` : 'Hello PP'),
})
// Pages are pre-built in English, so the saved language is applied once the page is running.
onMounted(restoreLanguage)
</script>

<template>
  <a href="#main" class="btn sr-only focus:not-sr-only focus:!absolute focus:!left-4 focus:!top-2 focus:z-50 focus:!px-7 focus:!py-3">{{ t('skip') }}</a>
  <SiteHeader />
  <main id="main" tabindex="-1" class="outline-none [box-shadow:none]">
    <NuxtPage />
  </main>
  <SiteFooter />
</template>
