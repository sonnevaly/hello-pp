<script setup lang="ts">
import QRCode from 'qrcode'
import type { Localized } from '~/composables/useContent'

const { t, pick } = useLanguage()
const { landmarks } = useLandmarks()
useSeoMeta({ title: () => t('qrTitle'), robots: 'noindex' })

// One code for the home page, then one per landmark.
const pages: { id: string; path: string; name: Localized }[] = [
  { id: 'home', path: '/', name: { en: 'Hello PP', km: 'ភ្នំពេញ' } },
  ...landmarks.map(({ slug, name }) => ({ id: slug, path: `/landmark/${slug}`, name })),
]

const address = ref(useRuntimeConfig().public.siteUrl)
const codes = ref<{ id: string; name: Localized; url: string; svg: string; png: string }[]>([])

const base = computed(() => {
  try {
    const url = new URL(address.value.trim())
    return /^https?:$/.test(url.protocol) ? url.origin : ''
  } catch {
    return ''
  }
})
const isLocal = computed(() => /\/\/(localhost|127\.|0\.0\.0\.0|\[::1?\])/.test(base.value))

onMounted(() => {
  if (!address.value) address.value = window.location.origin
  watch(base, async (origin) => {
    // Level Q still scans when part of a printed code is scratched or dirty.
    const options = { errorCorrectionLevel: 'Q', margin: 4 } as const
    const result = await Promise.all(
      (origin ? pages : []).map(async ({ id, path, name }) => {
        const url = origin + path
        // The tag lets plugins/analytics.client.ts count scans apart from other visits.
        const target = `${url}?from=sign`
        const [svg, png] = await Promise.all([
          QRCode.toString(target, { ...options, type: 'svg' }),
          QRCode.toDataURL(target, { ...options, width: 1200 }),
        ])
        return { id, name, url, svg, png }
      }),
    )
    if (origin === base.value) codes.value = result
  }, { immediate: true })
})

const print = () => window.print()
</script>

<template>
  <div class="wrap py-10 print:p-0">
    <div class="no-print max-w-2xl">
      <h1 class="font-display text-5xl font-bold leading-tight">{{ t('qrTitle') }}</h1>
      <p class="mt-3">{{ t('qrText') }}</p>

      <label for="address" class="mt-6 block font-bold">{{ t('qrAddress') }}</label>
      <input
        id="address"
        v-model="address"
        type="url"
        inputmode="url"
        autocomplete="off"
        aria-describedby="address-message"
        class="mt-1 min-h-14 w-full rounded-full border-2 border-sign bg-white px-6"
      >
      <p id="address-message" aria-live="polite" class="mt-2 font-semibold">
        <template v-if="address && !base">{{ t('qrInvalid') }}</template>
        <template v-else-if="isLocal">{{ t('qrLocalWarning') }}</template>
      </p>
      <button type="button" class="btn mt-4 w-full md:w-auto" :disabled="!codes.length" @click="print">{{ t('qrPrint') }}</button>
    </div>

    <ul class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 print:m-0 print:block">
      <li v-for="code in codes" :key="code.id" class="qr-sheet mx-auto w-full max-w-sm rounded-3xl bg-white p-5 text-center print:p-0">
        <StreetSign :name="code.name" tag="h2" />
        <!-- SVG made by the qrcode library from our own URL -->
        <div role="img" :aria-label="`QR: ${pick(code.name)}`" v-html="code.svg" />
        <p class="text-xl font-bold">{{ t('qrScan') }}</p>
        <p class="break-all text-base">{{ code.url }}</p>
        <a :href="code.png" :download="`hello-pp-${code.id}.png`" class="no-print link inline-block py-3">{{ t('qrDownload') }}</a>
      </li>
    </ul>
  </div>
</template>

<style scoped>
@media print {
  .qr-sheet { break-inside: avoid; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
  .qr-sheet:not(:last-child) { break-after: page; }
}
</style>
