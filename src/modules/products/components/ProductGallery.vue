<template>
  <div class="flex gap-3">
    <!-- Thumbnails -->
    <div v-if="images.length > 1" class="flex flex-col gap-2">
      <button
        v-for="(image, index) in images"
        :key="image.id ?? index"
        type="button"
        class="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border bg-white duration-100"
        :class="index === activeIndex ? 'border-primary-500' : 'border-ink-700 hover:border-ink-500'"
        @click="activeIndex = index"
      >
        <img :src="image.url" :alt="alt" class="h-full w-full object-contain p-1" />
      </button>
    </div>

    <!-- Main image -->
    <div class="flex h-[420px] flex-1 items-center justify-center rounded-xl bg-white">
      <img :src="activeImage" :alt="alt" class="h-full w-full object-contain p-8" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import type { Image } from '../interfaces/product.interface'

interface Props {
  images: Image[]
  fallbackUrl?: string
  alt?: string
}

const props = withDefaults(defineProps<Props>(), {
  fallbackUrl: '',
  alt: '',
})

const activeIndex = ref(0)

const activeImage = computed(
  () => props.images[activeIndex.value]?.url || props.fallbackUrl || '',
)
</script>
