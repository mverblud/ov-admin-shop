<template>
  <!-- component -->
  <div class="bg-ink-800 px-5 py-2 rounded text-ink-100">
    <h1 class="text-3xl text-white">Productos</h1>

    <form
      class="mt-6 space-y-4 rounded-xl border border-ink-700 bg-ink-900/60 p-4 sm:p-5"
      @submit.prevent="handleSearch"
    >
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <label class="form-label" for="filter-term">Término</label>
          <div class="relative">
            <SearchIcon
              class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-400"
            />
            <input
              id="filter-term"
              v-model="term"
              type="text"
              class="form-control pl-9"
              placeholder="Código..."
            />
          </div>
        </div>

        <div>
          <label class="form-label" for="filter-category">Categoría</label>
          <select id="filter-category" v-model="categoryId" class="form-control">
            <option :value="undefined">Todas</option>
            <option v-for="category in categories" :key="category.id" :value="category.id">
              {{ category.name }}
            </option>
          </select>
        </div>

        <div>
          <label class="form-label" for="filter-brand">Marca</label>
          <select id="filter-brand" v-model="productBrandId" class="form-control">
            <option :value="undefined">Todas</option>
            <option v-for="brand in brands" :key="brand.id" :value="brand.id">
              {{ brand.name }}
            </option>
          </select>
        </div>

        <div>
          <label class="form-label" for="filter-position">Posición</label>
          <select id="filter-position" v-model="position" class="form-control">
            <option :value="undefined">Todas</option>
            <option value="delantero">Delantero</option>
            <option value="trasero">Trasero</option>
          </select>
        </div>
      </div>

      <div
        class="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ink-700 pt-4"
      >
        <label class="flex items-center gap-2 text-sm text-ink-200" for="filter-active">
          <input
            id="filter-active"
            v-model="active"
            type="checkbox"
            class="h-4 w-4 rounded accent-primary-500"
          />
          Habilitado
        </label>
        <label class="flex items-center gap-2 text-sm text-ink-200" for="filter-web-enabled">
          <input
            id="filter-web-enabled"
            v-model="webEnabled"
            type="checkbox"
            class="h-4 w-4 rounded accent-primary-500"
          />
          Habilitado Web
        </label>

        <div class="flex gap-2 sm:ml-auto">
          <button
            type="submit"
            class="inline-flex items-center gap-1.5 rounded-lg bg-primary-500 px-4 py-1.5 font-bold text-black transition-colors hover:bg-primary-400"
          >
            <SearchIcon />
            Buscar
          </button>
          <button
            type="button"
            class="rounded-lg border border-ink-600 px-4 py-1.5 text-ink-200 transition-colors hover:bg-ink-800"
            @click="handleClear"
          >
            Limpiar
          </button>
        </div>
      </div>
    </form>

    <div class="py-8 w-full">
      <div class="shadow overflow-x-auto rounded border-b border-ink-700">
        <table class="w-full table-fixed min-w-[340px] bg-ink-800 sm:min-w-[480px] md:table-auto md:min-w-[860px]">
          <thead class="bg-ink-700 text-white">
            <tr>
              <th class="hidden w-10 text-left py-3 px-4 uppercase font-semibold text-sm md:table-cell">
                ID
              </th>
              <th class="w-14 py-3 px-2 text-left uppercase font-semibold text-sm md:w-10 md:px-4">
                <span class="hidden md:inline">Imagen</span>
              </th>
              <th class="w-24 whitespace-nowrap py-3 pl-1 pr-4 text-left uppercase font-semibold text-sm md:w-auto md:px-4">
                Código
              </th>
              <th class="hidden text-left py-3 px-4 uppercase font-semibold text-sm md:table-cell">
                Categoria
              </th>
              <th class="hidden text-left py-3 px-4 uppercase font-semibold text-sm md:table-cell">
                Marca
              </th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Aplicación</th>

              <th class="hidden w-16 whitespace-nowrap text-left py-3 px-4 uppercase font-semibold text-sm sm:table-cell md:w-auto">
                <span class="md:hidden">Hab.</span>
                <span class="hidden md:inline">Habilitado</span>
              </th>
              <th class="hidden w-16 whitespace-nowrap text-left py-3 px-4 uppercase font-semibold text-sm sm:table-cell md:w-auto">
                <span class="md:hidden">Web</span>
                <span class="hidden md:inline">Habilitado Web</span>
              </th>
            </tr>
          </thead>
          <tbody class="text-ink-200">
            <tr
              v-for="(product, index) in products"
              :key="product.id"
              :class="index % 2 === 0 ? 'bg-ink-900' : ''"
            >
              <td class="hidden text-left py-3 px-4 md:table-cell">{{ product.id }}</td>
              <td class="text-left py-3 px-2 md:px-4">
                <img
                  :src="product.images?.[0]?.url"
                  :alt="product.code"
                  class="h-10 w-10 rounded object-cover"
                />
              </td>
              <td class="whitespace-nowrap text-left py-3 px-4">
                <RouterLink
                  :to="`/admin/product/${product.id}`"
                  class="text-primary-400 hover:underline"
                >
                  {{ product.code }}
                </RouterLink>
              </td>

              <td class="hidden text-left py-3 px-4 md:table-cell">{{ product.category.name }}</td>
              <td class="hidden text-left py-3 px-4 md:table-cell">{{ product.productBrand.name }}</td>
              <td
                class="overflow-hidden text-ellipsis whitespace-nowrap py-3 px-4 text-left md:whitespace-normal"
                :title="product.application"
              >
                {{ product.application }}
              </td>

              <td class="hidden whitespace-nowrap text-left py-3 px-4 sm:table-cell">
                <span
                  class="rounded-full py-1 px-3 text-xs"
                  :class="product.active ? 'bg-accent-500/20 text-accent-400' : 'bg-ink-700 text-ink-400'"
                >
                  {{ product.active ? 'Sí' : 'No' }}
                </span>
              </td>
              <td class="hidden whitespace-nowrap text-left py-3 px-4 sm:table-cell">
                <span
                  class="rounded-full py-1 px-3 text-xs"
                  :class="product.webEnabled ? 'bg-accent-500/20 text-accent-400' : 'bg-ink-700 text-ink-400'"
                >
                  {{ product.webEnabled ? 'Sí' : 'No' }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <ButtonPagination :page="page" :hasMoreData="isLastPage" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import ButtonPagination from '@/modules/common/components/ButtonPagination.vue'
import SearchIcon from '@/icons/SearchIcon.vue'
import { getProductsAdminAction } from '@/modules/products/actions'
import type { ProductSearchFilters } from '@/modules/products/interfaces/product.interface'
import { getCategoriesAction } from '@/modules/categories/actions'
import { getProductBrandsAction } from '@/modules/product-brands/actions'
import { useQuery, useQueryClient } from '@tanstack/vue-query'
import { computed, ref, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePagination } from '@/modules/common/composables/usePagination'

const LIMIT = 25

const queryClient = useQueryClient()
const router = useRouter()
const route = useRoute()
const { page } = usePagination()

// Filter draft state, bound to the form inputs, initialized from the URL query so it
// survives navigating away (e.g. into a product detail) and back
const term = ref<string>((route.query.term as string) || '')
const categoryId = ref<number | undefined>(
  route.query.categoryId ? Number(route.query.categoryId) : undefined,
)
const productBrandId = ref<number | undefined>(
  route.query.productBrandId ? Number(route.query.productBrandId) : undefined,
)
const position = ref<string | undefined>((route.query.position as string) || undefined)
const active = ref<boolean>(route.query.active !== 'false')
const webEnabled = ref<boolean>(route.query.webEnabled !== 'false')

// Filters actually applied to the query, derived from the URL so the query string is the
// single source of truth (mirrors how `page` already works via usePagination)
const appliedFilters = computed<ProductSearchFilters>(() => ({
  term: (route.query.term as string) || undefined,
  categoryId: route.query.categoryId ? Number(route.query.categoryId) : undefined,
  productBrandId: route.query.productBrandId ? Number(route.query.productBrandId) : undefined,
  position: (route.query.position as string) || undefined,
  active: route.query.active === 'false' ? undefined : true,
  webEnabled: route.query.webEnabled === 'false' ? undefined : true,
}))

const { data: categories } = useQuery({
  queryKey: ['admin-categories'],
  queryFn: () => getCategoriesAction(),
})

const { data: brands } = useQuery({
  queryKey: ['admin-product-brands'],
  queryFn: () => getProductBrandsAction(),
})

const { data: response } = useQuery({
  queryKey: ['admin-products', { page, filters: appliedFilters }],
  queryFn: () => getProductsAdminAction(appliedFilters.value, page.value, LIMIT),
})

const products = computed(() => response.value?.products ?? [])

const isLastPage = computed(() => {
  const totalPages = response.value?.totalPages
  if (totalPages && totalPages > 0) return page.value >= totalPages
  // Fallback: si el backend no devuelve totalPages, inferir por cantidad recibida
  return products.value.length < LIMIT
})

watchEffect(() => {
  queryClient.prefetchQuery({
    queryKey: ['admin-products', { page: page.value + 1, filters: appliedFilters.value }],
    queryFn: () => getProductsAdminAction(appliedFilters.value, page.value + 1, LIMIT),
  })
})

const handleSearch = () => {
  router.push({
    query: {
      page: 1,
      ...(term.value ? { term: term.value } : {}),
      ...(categoryId.value ? { categoryId: categoryId.value } : {}),
      ...(productBrandId.value ? { productBrandId: productBrandId.value } : {}),
      ...(position.value ? { position: position.value } : {}),
      active: String(active.value),
      webEnabled: String(webEnabled.value),
    },
  })
}

const handleClear = () => {
  term.value = ''
  categoryId.value = undefined
  productBrandId.value = undefined
  position.value = undefined
  active.value = true
  webEnabled.value = true
  router.push({ query: { page: 1 } })
}
</script>
