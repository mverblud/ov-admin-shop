<template>
  <div class="flex justify-center py-10 bg-gray-100 space-x-3">
    <button
      class="flex items-center space-x-1.5 rounded-lg px-4 py-1.5 text-gray-900 bg-primary-500 disabled:bg-gray-300 hover:bg-primary-600 transition-all"
      :disabled="page === 1"
      @click="$router.push({ query: { page: page - 1 } })"
    >
      <ArrowLeftIcon />
      <span>Anterior</span>
    </button>

    <button
      class="flex items-center space-x-1.5 rounded-lg px-4 py-1.5 text-gray-900 bg-primary-500 disabled:bg-gray-300 hover:bg-primary-600 transition-all"
      :disabled="hasMoreData"
      @click="$router.push({ query: { page: page + 1 } })"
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
