<template>
  <article
    class="flex flex-col overflow-hidden rounded-xl bg-ink-800 shadow-lg ring-1 ring-ink-700 duration-300 hover:-translate-y-1 hover:shadow-xl"
  >
    <RouterLink :to="{ name: 'product-detail', params: { id: product.id } }" class="block">
      <div class="flex h-[210px] items-center justify-center bg-white">
        <img :src="imageSrc" :alt="product.code" class="h-full w-full object-contain p-4" />
      </div>
    </RouterLink>

    <div class="flex flex-1 flex-col gap-2 p-4">
      <div class="flex flex-wrap gap-1.5">
        <span
          class="rounded-full border border-ink-700 bg-ink-900 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-yellow-400"
        >
          {{ product.category.name }}
        </span>
        <span
          v-if="product.productBrand?.name"
          class="rounded-full border border-ink-700 bg-ink-900 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-yellow-400"
        >
          {{ product.productBrand.name }}
        </span>
      </div>

      <RouterLink :to="{ name: 'product-detail', params: { id: product.id } }">
        <h2 class="line-clamp-2 text-sm font-semibold leading-snug text-white">
          {{ product.application }}
        </h2>
      </RouterLink>

      <div class="mt-auto pt-2">
        <p class="text-lg font-bold text-primary-400">${{ formattedPrice }}</p>
      </div>

      <button
        class="mt-1 flex w-full items-center justify-center gap-1.5 rounded-lg bg-primary-500 py-2 text-sm font-medium text-white duration-100 hover:bg-primary-400"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          class="h-4 w-4"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
          />
        </svg>
        Agregar
      </button>
    </div>
  </article>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import type { Product } from '../interfaces/product.interface'

interface Props {
  product: Product
}

const props = defineProps<Props>()

const imageSrc = computed(
  () => props.product.images?.[0]?.url || props.product.supplier?.imageUrl || '',
)

const formattedPrice = computed(() =>
  new Intl.NumberFormat('es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(props.product.supplier?.suggestedPrice ?? 0),
)
</script>
