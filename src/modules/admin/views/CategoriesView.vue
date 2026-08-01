<template>
  <!-- component -->
  <div class="bg-ink-800 px-5 py-2 rounded text-ink-100">
    <h1 class="text-3xl text-white">Categorías</h1>
    <div class="py-8 w-full">
      <div class="shadow overflow-hidden rounded border-b border-ink-700">
        <table class="min-w-full bg-ink-800">
          <thead class="bg-ink-700 text-white">
            <tr>
              <th class="w-10 text-left py-3 px-4 uppercase font-semibold text-sm">ID</th>
              <th class="flex-1 text-left py-3 px-4 uppercase font-semibold text-sm">Nombre</th>
              <th class="text-left py-3 px-4 uppercase font-semibold text-sm">Activo</th>
            </tr>
          </thead>
          <tbody class="text-ink-200">
            <tr
              v-for="(category, index) in categories"
              :key="category.id"
              :class="index % 2 === 0 ? 'bg-ink-900' : ''"
            >
              <td class="text-left py-3 px-4">{{ category.id }}</td>
              <td class="text-left py-3 px-4">
                <RouterLink
                  :to="`/admin/category/${category.id}`"
                  class="text-primary-400 hover:underline"
                >
                  {{ category.name }}
                </RouterLink>
              </td>
              <td class="text-left py-3 px-4">{{ category.active ? 'Sí' : 'No' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { getCategoriesAction } from '@/modules/categories/actions'
import { useQuery } from '@tanstack/vue-query'

const { data: categories } = useQuery({
  queryKey: ['admin-categories'],
  queryFn: () => getCategoriesAction(),
})
</script>
