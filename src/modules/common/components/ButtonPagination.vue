<template>
  <div class="flex justify-center py-10 bg-ink-950 space-x-3">
    <button
      class="flex items-center space-x-1.5 rounded-lg px-4 py-1.5 text-black bg-primary-500 disabled:bg-ink-700 disabled:text-ink-400 hover:bg-primary-400 transition-all"
      :disabled="page === 1"
      @click="$router.push({ query: { ...$route.query, page: page - 1 } })"
    >
      <ArrowLeftIcon />
      <span>Anterior</span>
    </button>

    <button
      class="flex items-center space-x-1.5 rounded-lg px-4 py-1.5 text-black bg-primary-500 disabled:bg-ink-700 disabled:text-ink-400 hover:bg-primary-400 transition-all"
      :disabled="hasMoreData"
      @click="$router.push({ query: { ...$route.query, page: page + 1 } })"
    >
      <span>Siguiente</span>
      <ArrowRightIcon />
    </button>
  </div>
</template>

<script setup lang="ts">
import ArrowLeftIcon from '@/icons/ArrowLeftIcon.vue'
import ArrowRightIcon from '@/icons/ArrowRightIcon.vue'

interface Props {
  page: number
  hasMoreData: boolean
}

defineProps<Props>()
</script>
