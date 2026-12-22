<script setup lang="ts">
const { lang, t, restoreLanguage } = useLanguage()
useHead({ htmlAttrs: { lang }, title: () => t('notFoundTitle') })
onMounted(restoreLanguage)
</script>

<template>
  <SiteHeader />
  <main class="wrap space-y-4 py-12">
    <h1 class="font-display text-4xl font-bold leading-tight">{{ t('notFoundTitle') }}</h1>
    <p>{{ t('notFoundText') }}</p>
    <!-- Plain link: a full page load also clears the error. -->
    <a href="/landmarks" class="btn">{{ t('backHome') }}</a>
  </main>
  <SiteFooter />
</template>
