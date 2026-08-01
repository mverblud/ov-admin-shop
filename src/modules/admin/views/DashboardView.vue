<template>
  <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
    <RouterLink
      v-for="item in menuItems"
      :key="item.title"
      :to="item.to"
      class="group flex flex-col rounded-lg border border-ink-700 bg-ink-900 p-6 transition-colors hover:bg-ink-800"
      :class="item.accent ? 'hover:border-accent-500' : 'hover:border-primary-500'"
    >
      <div
        class="flex h-12 w-12 items-center justify-center rounded-lg bg-ink-800 transition-colors"
        :class="
          item.accent
            ? 'text-accent-400 group-hover:bg-accent-500 group-hover:text-black'
            : 'text-primary-400 group-hover:bg-primary-500 group-hover:text-black'
        "
      >
        <svg
          class="h-6 w-6"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.icon" />
        </svg>
      </div>
      <h2 class="mt-4 text-lg font-medium text-ink-100">{{ item.title }}</h2>
      <p class="mt-1 text-sm text-ink-400">{{ item.description }}</p>
    </RouterLink>
  </div>
</template>

<script lang="ts" setup>
const menuItems = [
  {
    title: 'Productos',
    description: 'Gestioná el catálogo de productos',
    to: { name: 'admin-products' },
    icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  },
  {
    title: 'Categorías',
    description: 'Administrá las categorías de productos',
    to: { name: 'admin-categories' },
    icon: 'M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4',
  },
  {
    title: 'Marcas',
    description: 'Administrá las marcas de productos',
    to: { name: 'admin-product-brands' },
    icon: 'M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
  },
  {
    title: 'Volver a la tienda',
    description: 'Ir al sitio público de la tienda',
    to: { name: 'home' },
    icon: 'M10 19l-7-7m0 0l7-7m-7 7h18',
    accent: true,
  },
]
</script>
