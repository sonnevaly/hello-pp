<script setup lang="ts">
defineProps<{ src: string }>()
const { t } = useLanguage()
const audio = ref<HTMLAudioElement>()
const playing = ref(false)
const failed = ref(false)

async function toggle() {
  if (!audio.value) return
  if (playing.value) return audio.value.pause()
  if (failed.value) audio.value.load()
  failed.value = false
  try {
    await audio.value.play()
  } catch (error) {
    // Pausing while the file is still loading is not a failure.
    if ((error as Error).name !== 'AbortError') failed.value = true
  }
}
</script>

<template>
  <div>
    <button type="button" class="btn w-full md:w-auto" @click="toggle">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path v-if="playing" d="M6 4h4v16H6zM14 4h4v16h-4z" />
        <path v-else d="M6 3l15 9-15 9z" />
      </svg>
      {{ playing ? t('pause') : t('listen') }}
    </button>
    <p v-if="failed" role="alert" class="mt-2">{{ t('audioError') }}</p>
    <!-- preload="none": nothing is downloaded until the visitor presses play. -->
    <audio ref="audio" :src="src" preload="none" @play="playing = true" @pause="playing = false" @ended="playing = false" />
  </div>
</template>
