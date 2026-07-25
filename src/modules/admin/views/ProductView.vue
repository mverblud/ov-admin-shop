<template>
  <!-- component -->
  <div class="bg-white px-5 py-2 rounded">
    <h1 class="text-3xl">Productos</h1>
    <div class="py-8 w-full">
      <div class="shadow overflow-hidden rounded border-b border-gray-200">
        <table class="min-w-full bg-white">
          <thead class="bg-gray-800 text-white">
            <tr>
              <th class="w-10 text-left py-3 px-4 uppercase font-semibold text-sm">Imagen</th>
              <th class="w-10 text-left py-3 px-4 uppercase font-semibold text-sm">Código</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Categoria</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Marca</th>
              <th class="flex-1 text-left py-3 px-4 uppercase font-semibold text-sm">Aplicación</th>

              <th class="w-28 text-left py-3 px-4 uppercase font-semibold text-sm">
                Stock Proveedor
              </th>
              <th class="w-28 text-left py-3 px-4 uppercase font-semibold text-sm">Stock</th>
              <th class="w-28 text-left py-3 px-4 uppercase font-semibold text-sm">Precio</th>
            </tr>
          </thead>
          <tbody class="text-gray-700">
            <tr
              v-for="(product, index) in products"
              :key="product.id"
              :class="index % 2 === 0 ? 'bg-gray-100' : ''"
            >
              <td class="text-left py-3 px-4">
                <img :src="imageSrc" :alt="product.code" class="h-10 object-cover" />
              </td>
              <td class="text-left py-3 px-4">{{ product.code }}</td>

              <td class="text-left py-3 px-4">{{ product.category.name }}</td>
              <td class="text-left py-3 px-4">{{ product.productBrand.name }}</td>
              <td class="text-left py-3 px-4">
                <RouterLink
                  :to="`/admin/products/${product.id}`"
                  class="text-blue-500 hover:underline"
                >
                  {{ product.application }}
                </RouterLink>
              </td>

              <td class="text-left py-3 px-4">
                <span class="bg-blue-200 text-blue-600 py-1 px-3 rounded-full text-xs">{{
                  product.supplier.stockSupplier
                }}</span>
              </td>
              <td class="text-left py-3 px-4">
                <span class="bg-blue-200 text-blue-600 py-1 px-3 rounded-full text-xs">{{
                  product.stock
                }}</span>
              </td>
              <td class="text-left py-3 px-4">
                <span class="bg-blue-200 text-blue-600 py-1 px-3 rounded-full text-xs">{{
                  product.supplier.suggestedPrice
                }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <ButtonPagination :page="page" :hasMoreData="!!products && products.length < 10" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import ButtonPagination from '@/modules/common/components/ButtonPagination.vue'
import { getProductsAction } from '@/modules/products/actions'
import { useQuery, useQueryClient } from '@tanstack/vue-query'
import { computed, ref, watch, watchEffect } from 'vue'
import { useRoute } from 'vue-router'

const imageSrc = computed(() => products.value?.[0]?.images?.[0]?.url || '')

const route = useRoute()
const page = ref(Number(route.query.page || 1))
const queryClient = useQueryClient()

const { data: products } = useQuery({
  queryKey: ['products', { page: page }],
  queryFn: () => getProductsAction(page.value),
})

watch(
  () => route.query.page,
  (newPage) => {
    page.value = Number(newPage || 1)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  },
)

watchEffect(() => {
  queryClient.prefetchQuery({
    queryKey: ['products', { page: page.value + 1 }],
    queryFn: () => getProductsAction(page.value + 1),
  })
})
</script>
