<script setup lang="ts">
// Phone tab bar that jumps between the sections of a landmark page. Jumps add no
// history entries, so the Back button still leaves the page in one tap.
const { t } = useLanguage()
const tabs = [
  { id: 'history', icon: 'book', label: 'tabHistory' },
  { id: 'etiquette', icon: 'heart', label: 'tabEtiquette' },
  { id: 'food', icon: 'bowl', label: 'tabFood' },
  { id: 'next', icon: 'pin', label: 'tabNext' },
] as const

const active = ref<string>('history')

// Active = the last section that starts in the top 28% of the screen.
function updateActive() {
  const started = tabs.filter(({ id }) => {
    const section = document.getElementById(id)
    return section && section.getBoundingClientRect().top <= window.innerHeight * 0.28
  })
  active.value = started.pop()?.id ?? 'history'
}

onMounted(() => {
  updateActive()
  window.addEventListener('scroll', updateActive, { passive: true })
})
function jumpTo(id: string) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
}
onBeforeUnmount(() => window.removeEventListener('scroll', updateActive))
</script>

<template>
  <nav :aria-label="t('sections')" class="fixed inset-x-0 bottom-0 z-20 rounded-t-3xl bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_24px_rgba(12,31,77,0.14)] md:hidden">
    <ul class="grid grid-cols-4">
      <li v-for="tab in tabs" :key="tab.id">
        <a
          :href="`#${tab.id}`"
          @click.prevent="jumpTo(tab.id)"
          :aria-current="active === tab.id ? 'true' : undefined"
          class="flex flex-col items-center gap-0.5 rounded-2xl py-2 text-base font-semibold leading-snug"
          :class="active === tab.id ? 'text-ink' : 'text-ink/80'"
        >
          <span class="rounded-full px-4 py-1" :class="{ 'bg-gold': active === tab.id }"><AppIcon :name="tab.icon" /></span>
          {{ t(tab.label) }}
        </a>
      </li>
    </ul>
  </nav>
</template>
