<script setup lang="ts">
// A winding road with one stop per bend. It grows with the number of stops.
const { t, pick, formatNumber } = useLanguage()
const { route } = useLandmarks()

const ROW = 156
const LEFT = 14 + ROW / 2 // where the bends start
const RIGHT = 346 - ROW / 2
const height = route.length * ROW + 24
const isOdd = (index: number) => index % 2 === 1

// Each row runs across the map, then turns in a half circle into the next row.
const road = route.map((_, i) => {
  const isLast = i === route.length - 1
  if (isOdd(i)) return isLast ? 'H38' : `H${LEFT}a${ROW / 2} ${ROW / 2} 0 0 0 0 ${ROW}`
  return isLast ? 'H322' : `H${RIGHT}a${ROW / 2} ${ROW / 2} 0 0 1 0 ${ROW}`
}).join('')

// A tuk-tuk waits where the road ends.
const tukTuk = `translate(${isOdd(route.length - 1) ? 44 : 278} ${route.length * ROW - 49})`
</script>

<template>
  <div class="relative w-full" :style="{ aspectRatio: `360 / ${height}` }">
    <svg :viewBox="`0 0 360 ${height}`" class="absolute inset-0 h-full w-full" fill="none" stroke-linecap="round" aria-hidden="true">
      <path :d="`M50 ${ROW}${road}`" class="stroke-ink" stroke-width="26" />
      <path :d="`M50 ${ROW}${road}`" class="stroke-white" stroke-width="2.500" stroke-dasharray="9 10" />
      <g :transform="tukTuk" stroke="none">
        <path fill="#123A8C" d="M2 24h26v-4h12l8 12v8H2z" />
        <path fill="#F5B82E" d="M6 18h16v8H6z" />
        <path fill="#0C1F4D" d="M0 4q22-7 42 0v4H0z" />
        <path stroke="#0C1F4D" stroke-width="2" d="M4 8v16M26 8v14M38 8l4 14" />
        <circle cx="11" cy="41" r="6" fill="#0C1F4D" stroke="#fff" stroke-width="2" /><circle cx="41" cy="41" r="6" fill="#0C1F4D" stroke="#fff" stroke-width="2" />
      </g>
    </svg>
    <ol class="absolute inset-x-0 top-0" :style="{ height: `${(route.length * ROW * 100) / height}%` }">
      <li v-for="(landmark, i) in route" :key="landmark.slug" class="relative" :style="{ height: `${100 / route.length}%` }">
        <NuxtLink
          :to="`/landmark/${landmark.slug}`"
          class="flex h-full items-end gap-[2%] rounded-2xl pb-[6%] active:opacity-70"
          :class="isOdd(i) ? 'flex-row-reverse pl-[1%] pr-[13%]' : 'pl-[13%] pr-[1%]'"
        >
          <img v-if="landmark.drawing" :src="landmark.drawing" alt="" width="200" height="200" class="w-[32%] shrink-0">
          <span class="flex grow flex-col translate-y-2 items-start gap-0.5 self-center leading-tight min-[360px]:translate-y-0" :class="{ '!items-end text-right': isOdd(i) }">
            <span class="sr-only">{{ t('stopNumber', { n: i + 1 }) }}</span>
            <span class="text-lg font-bold leading-tight underline decoration-gold decoration-2 underline-offset-4">{{ pick(landmark.name) }}</span>
            <span class="mt-1 text-base">{{ pick(landmark.facts.feeShort ?? landmark.facts.fee) }}</span>
            <span v-if="landmark.facts.closed" class="whitespace-nowrap rounded bg-gold px-1.5 py-0.5 text-sm font-bold min-[360px]:text-base leading-tight">{{ pick(landmark.facts.closed) }}</span>
          </span>
        </NuxtLink>
        <!-- Stop number and walking time sit on the road under this row. -->
        <span aria-hidden="true" class="pointer-events-none absolute bottom-0 grid h-8 w-8 min-[360px]:h-9 min-[360px]:w-9 -translate-x-1/2 translate-y-1/2 place-items-center rounded-full bg-gold text-lg font-bold leading-none ring-4 ring-ink" :style="{ left: isOdd(i) ? '71%' : '29%' }">{{ formatNumber(i + 1) }}</span>
        <span v-if="landmark.nextWalkMinutes && i < route.length - 1" class="pointer-events-none absolute bottom-0 -translate-x-1/2 translate-y-1/2 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-base font-bold leading-none ring-2 ring-ink" :style="{ left: isOdd(i) ? '42%' : '58%' }">{{ t('walkShort', { n: landmark.nextWalkMinutes }) }}</span>
      </li>
    </ol>
  </div>
</template>
