<template>
  <article
    class="flex flex-col overflow-hidden rounded-xl bg-ink-800 shadow-lg ring-1 ring-ink-700 duration-300 hover:-translate-y-1 hover:shadow-xl"
  >
    <a href="#" class="block">
      <div class="flex h-[210px] items-center justify-center bg-white">
        <img :src="imageSrc" :alt="product.code" class="h-full w-full object-contain p-4" />
      </div>
    </a>

    <div class="flex flex-1 flex-col gap-2 p-4">
      <span
        class="w-fit rounded-md border border-ink-700 bg-ink-900 px-2 py-0.5 font-mono text-xs tracking-wide text-primary-400"
      >
        {{ product.code }}
      </span>

      <a href="#">
        <h2 class="line-clamp-2 text-sm font-semibold leading-snug text-white">
          {{ product.application }}
        </h2>
      </a>

      <div class="flex flex-wrap gap-1.5">
        <span
          v-if="product.productBrand?.name"
          class="rounded-full border border-ink-700 bg-ink-900 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-ink-300"
        >
          {{ product.productBrand.name }}
        </span>
        <span
          class="rounded-full border border-ink-700 bg-ink-900 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-ink-300"
        >
          {{ product.category.name }}
        </span>
      </div>

      <div class="mt-auto flex items-center justify-between pt-2">
        <p class="text-lg font-bold text-primary-400">
          ${{ product.supplier?.suggestedPrice ?? 0 }}
        </p>

        <span
          class="rounded-full px-2 py-1 text-xs font-medium"
          :class="
            inStock ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'
          "
        >
          {{ inStock ? 'En stock' : 'Sin stock' }}
        </span>
      </div>

      <button
        class="mt-1 flex w-full items-center justify-center gap-1.5 rounded-lg bg-primary-500 py-2 text-sm font-medium text-black duration-100 hover:bg-primary-400"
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

const inStock = computed(() => props.product.stock > 0)
</script>
