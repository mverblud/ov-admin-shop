<template>
  <section class="py-10 bg-gray-100">
    <div
      class="mx-auto grid max-w-6xl grid-cols-1 gap-6 p-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
    >
      <ProductBrandCard
        v-for="productBrand in productBrands"
        :key="productBrand.id"
        :product-brand="productBrand"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ProductBrand } from '../interfaces/product-brand.interface.ts'
import ProductBrandCard from './ProductBrandCard.vue'

interface Props {
  productBrands: ProductBrand[]
}
defineProps<Props>()
</script>
