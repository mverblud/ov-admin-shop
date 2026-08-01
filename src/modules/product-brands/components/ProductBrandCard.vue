<template>
  <article
    class="overflow-hidden rounded-xl bg-ink-800 shadow-lg ring-1 ring-ink-700 duration-300 hover:-translate-y-1 hover:shadow-xl"
  >
    <a href="#" class="block">
      <div class="flex h-[210px] items-center justify-center bg-white">
        <img :src="imageSrc" :alt="productBrand.name" class="h-full w-full object-contain p-4" />
      </div>

      <div class="p-4">
        <h2 class="text-white">{{ productBrand.name }}</h2>
      </div>
    </a>
  </article>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import type { ProductBrand } from '../interfaces/product-brand.interface'

interface Props {
  productBrand: ProductBrand
}

const props = defineProps<Props>()

const imageSrc = computed(() => props.productBrand.image || '')
</script>
