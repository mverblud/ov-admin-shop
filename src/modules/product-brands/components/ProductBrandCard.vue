<template>
  <article
    class="rounded-xl bg-white p-3 shadow-lg hover:shadow-xl hover:transform hover:scale-105 duration-300"
  >
    <a href="#">
      <div
        class="relative flex h-[250px] items-center justify-center overflow-hidden rounded-xl bg-slate-50"
      >
        <img :src="imageSrc" :alt="productBrand.name" class="h-full w-full object-contain" />
      </div>

      <div class="mt-1 p-2">
        <h2 class="text-slate-700">{{ productBrand.name }}</h2>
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
