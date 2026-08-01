<template>
  <!-- component -->
  <div class="bg-ink-800 px-5 py-2 rounded text-ink-100">
    <h1 class="text-3xl text-white">Productos</h1>
    <div class="py-8 w-full">
      <div class="shadow overflow-hidden rounded border-b border-ink-700">
        <table class="min-w-full bg-ink-800">
          <thead class="bg-ink-700 text-white">
            <tr>
              <th class="w-10 text-left py-3 px-4 uppercase font-semibold text-sm">ID</th>
              <th class="w-10 text-left py-3 px-4 uppercase font-semibold text-sm">Imagen</th>
              <th class="w-10 text-left py-3 px-4 uppercase font-semibold text-sm">Código</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Categoria</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Marca</th>
              <th class="flex-1 text-left py-3 px-4 uppercase font-semibold text-sm">Aplicación</th>

              <th class="w-28 text-left py-3 px-4 uppercase font-semibold text-sm">Stock</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Ubicación</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Habilitado</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Habilitado Web</th>
            </tr>
          </thead>
          <tbody class="text-ink-200">
            <tr
              v-for="(product, index) in products"
              :key="product.id"
              :class="index % 2 === 0 ? 'bg-ink-900' : ''"
            >
              <td class="text-left py-3 px-4">{{ product.id }}</td>
              <td class="text-left py-3 px-4">
                <img
                  :src="product.images?.[0]?.url"
                  :alt="product.code"
                  class="h-10 object-cover"
                />
              </td>
              <td class="text-left py-3 px-4">
                <RouterLink
                  :to="`/admin/product/${product.id}`"
                  class="text-primary-400 hover:underline"
                >
                  {{ product.code }}
                </RouterLink>
              </td>

              <td class="text-left py-3 px-4">{{ product.category.name }}</td>
              <td class="text-left py-3 px-4">{{ product.productBrand.name }}</td>
              <td class="text-left py-3 px-4">{{ product.application }}</td>

              <td class="text-left py-3 px-4">
                <span class="bg-primary-500/20 text-primary-400 py-1 px-3 rounded-full text-xs">{{
                  product.stock
                }}</span>
              </td>
              <td class="text-left py-3 px-4">{{ product.ubication }}</td>
              <td class="text-left py-3 px-4">{{ product.active ? 'Sí' : 'No' }}</td>
              <td class="text-left py-3 px-4">{{ product.webEnabled ? 'Sí' : 'No' }}</td>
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
import { getProductsAdminAction } from '@/modules/products/actions'
import { useQuery, useQueryClient } from '@tanstack/vue-query'
import { watchEffect } from 'vue'
import { usePagination } from '@/modules/common/composables/usePagination'

const queryClient = useQueryClient()
const { page } = usePagination()

const { data: products } = useQuery({
  queryKey: ['admin-products', { page: page }],
  queryFn: () => getProductsAdminAction(page.value),
})

watchEffect(() => {
  queryClient.prefetchQuery({
    queryKey: ['admin-products', { page: page.value + 1 }],
    queryFn: () => getProductsAdminAction(page.value + 1),
  })
})
</script>
