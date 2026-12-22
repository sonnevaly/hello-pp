<script setup lang="ts">
const paths = {
  cash: 'M3 7h18v11H3zM12 15a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM6 10v5M18 10v5',
  phone: 'M7 2.500h10v19H7zM11 18.500h2',
  alert: 'M12 3.500L2.500 20h19L12 3.500zM12 10v4.500M12 17v.5',
  bag: 'M5 8h14l1 13H4L5 8zM8.500 11V7a3.500 3.500 0 0 1 7 0v4',
  back: 'M19 12H5M11 6l-6 6 6 6',
  plane: 'M21 3L3 10.500l7 3.500 3.500 7L21 3zM10 14L21 3',
  wheel: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 14.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM12 3v6.500M12 14.500V21M3 12h6.500M14.500 12H21',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300L19 19M5 19l1.700-1.700M17.300 6.700L19 5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  book: 'M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14',
  check: 'M5 12.500l4.500 4.500L19 7.500',
  bowl: 'M3 11h18a9 9 0 0 1-5 8H8a9 9 0 0 1-5-8zM9 7c0-1.500 1.500-1.500 1.500-3M14 7c0-1.500 1.500-1.500 1.500-3',
  pin: 'M12 21s7-6.500 7-11.500a7 7 0 0 0-14 0C5 14.500 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',
  share: 'M12 15V3M8 7l4-4 4 4M5 12v8h14v-8',
  heart: 'M12 20s-8-4.800-8-10.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.200 12 20 12 20z',
}
defineProps<{ name: keyof typeof paths }>()
</script>

<template>
  <svg class="shrink-0" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path :d="paths[name]" />
  </svg>
</template>
