<template>
  <div class="flex h-screen w-screen overflow-hidden bg-ink-950 text-ink-100">
    <!-- Mobile topbar -->
    <div
      class="fixed inset-x-0 top-0 z-20 flex h-14 flex-shrink-0 items-center border-b border-ink-700 bg-ink-900 px-4 md:hidden"
    >
      <button
        class="flex h-9 w-9 items-center justify-center rounded-lg text-ink-300 hover:bg-ink-800 hover:text-ink-100"
        aria-label="Abrir menú"
        @click="mobileOpen = true"
      >
        <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <img src="/logo.png" alt="OV Suspensión" class="ml-3 h-7" />
    </div>

    <!-- Mobile overlay -->
    <div
      v-if="mobileOpen"
      class="fixed inset-0 z-30 bg-black/50 md:hidden"
      @click="mobileOpen = false"
    />

    <!-- Sidebar -->
    <aside
      class="fixed inset-y-0 left-0 z-40 flex w-64 flex-shrink-0 -translate-x-full flex-col border-r border-ink-700 bg-ink-900 transition-transform duration-200 md:static md:translate-x-0 md:transition-[width] md:duration-200"
      :class="[mobileOpen ? 'translate-x-0' : '-translate-x-full', collapsed ? 'md:w-16' : 'md:w-64']"
    >
      <!-- Sidebar header -->
      <div class="flex h-16 flex-shrink-0 items-center border-b border-ink-700 px-4">
        <img v-if="!collapsed" src="/logo.png" alt="OV Suspensión" class="h-7 flex-shrink-0" />
        <div v-else class="h-8 w-8 flex-shrink-0 overflow-hidden">
          <img src="/logo.png" alt="OV Suspensión" class="h-8 w-auto max-w-none" />
        </div>
        <span class="sr-only">Panel de administración</span>

        <!-- Desktop collapse toggle -->
        <button
          class="ml-auto hidden h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-ink-300 hover:bg-ink-800 hover:text-ink-100 md:flex"
          :aria-label="collapsed ? 'Expandir menú' : 'Colapsar menú'"
          @click="collapsed = !collapsed"
        >
          <svg
            class="h-4 w-4 transition-transform duration-200"
            :class="{ 'rotate-180': collapsed }"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <!-- Mobile close -->
        <button
          class="ml-auto flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-ink-300 hover:bg-ink-800 hover:text-ink-100 md:hidden"
          aria-label="Cerrar menú"
          @click="mobileOpen = false"
        >
          <svg class="h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Nav -->
      <nav class="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
        <RouterLink
          v-for="item in navItems"
          :key="item.label"
          v-slot="{ isActive, isExactActive, navigate, href }"
          :to="item.to"
          custom
        >
          <a
            :href="href"
            :title="collapsed ? item.label : undefined"
            class="flex h-10 flex-shrink-0 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors"
            :class="[
              (item.exact ? isExactActive : isActive)
                ? 'bg-primary-500/10 text-primary-400'
                : 'text-ink-300 hover:bg-ink-800 hover:text-ink-100',
              collapsed && 'md:justify-center md:px-0',
            ]"
            @click="navigate(), (mobileOpen = false)"
          >
            <svg
              class="h-5 w-5 flex-shrink-0"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.icon" />
            </svg>
            <span class="truncate leading-none" :class="collapsed && 'md:hidden'">{{ item.label }}</span>
          </a>
        </RouterLink>

        <div class="mt-auto flex-shrink-0 border-t border-ink-700 pt-2" />

        <RouterLink v-slot="{ navigate, href }" :to="{ name: 'home' }" custom>
          <a
            :href="href"
            :title="collapsed ? 'Volver a la tienda' : undefined"
            class="flex h-10 flex-shrink-0 items-center gap-3 rounded-lg px-3 text-sm font-medium text-ink-300 transition-colors hover:bg-ink-800 hover:text-ink-100"
            :class="collapsed && 'md:justify-center md:px-0'"
            @click="navigate(), (mobileOpen = false)"
          >
            <svg
              class="h-5 w-5 flex-shrink-0"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            <span class="truncate leading-none" :class="collapsed && 'md:hidden'">Volver a la tienda</span>
          </a>
        </RouterLink>

        <RouterLink
          v-slot="{ navigate, href }"
          to="/admin/product/create"
          custom
        >
          <a
            :href="href"
            :title="collapsed ? 'Nuevo' : undefined"
            class="flex h-10 flex-shrink-0 items-center gap-2 rounded-lg bg-primary-500 px-3 text-sm font-medium text-black transition-colors hover:bg-primary-400"
            :class="collapsed && 'md:justify-center md:px-0'"
            @click="navigate(), (mobileOpen = false)"
          >
            <svg
              class="h-5 w-5 flex-shrink-0"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span class="leading-none" :class="collapsed && 'md:hidden'">Nuevo</span>
          </a>
        </RouterLink>
      </nav>

      <!-- User area -->
      <div class="flex-shrink-0 border-t border-ink-700 p-3">
        <div class="flex items-center gap-3 px-1 py-1" :class="collapsed && 'md:justify-center md:px-0'">
          <div
            class="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-ink-700 text-sm font-semibold text-primary-400"
            :title="collapsed ? username : undefined"
          >
            {{ initials }}
          </div>
          <div class="min-w-0 flex-1" :class="collapsed && 'md:hidden'">
            <p class="truncate text-sm font-medium leading-none text-ink-100">{{ username }}</p>
            <p class="mt-1 truncate text-xs leading-none text-ink-400">{{ user?.email }}</p>
            <p
              v-if="roleLabel"
              class="mt-1.5 inline-block truncate rounded-full bg-ink-800 px-2 py-0.5 text-[11px] font-medium leading-none text-primary-400"
            >
              {{ roleLabel }}
            </p>
          </div>
        </div>
        <button
          class="mt-2 flex h-10 w-full flex-shrink-0 items-center gap-3 rounded-lg px-3 text-sm font-medium text-ink-300 transition-colors hover:bg-ink-800 hover:text-ink-100"
          :class="collapsed && 'md:justify-center md:px-0'"
          :title="collapsed ? 'Cerrar sesión' : undefined"
          @click="onLogout"
        >
          <svg
            class="h-5 w-5 flex-shrink-0"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
          <span class="leading-none" :class="collapsed && 'md:hidden'">Cerrar sesión</span>
        </button>
      </div>
    </aside>

    <!-- Main content -->
    <main class="flex-1 overflow-auto bg-ink-950 p-6 pt-20 md:pt-6">
      <RouterView />
    </main>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useLocalStorage } from '@vueuse/core'
import { useAuthStore } from '@/modules/auth/stores/auth.store'

const router = useRouter()
const authStore = useAuthStore()
const { user, username } = storeToRefs(authStore)

const collapsed = useLocalStorage('admin-sidebar-collapsed', false)
const mobileOpen = ref(false)

const initials = computed(() => {
  const name = username.value?.trim()
  if (!name) return '?'
  const parts = name.split(/\s+/)
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')).toUpperCase() || '?'
})

const roleLabel = computed(() =>
  (user.value?.roles ?? []).map((role) => role.charAt(0).toUpperCase() + role.slice(1)).join(', '),
)

const navItems = [
  {
    label: 'Panel',
    to: { name: 'admin-dashboard' },
    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    exact: true,
  },
  {
    label: 'Productos',
    to: { name: 'admin-products' },
    icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  },
  {
    label: 'Categorías',
    to: { name: 'admin-categories' },
    icon: 'M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4',
  },
  {
    label: 'Marcas',
    to: { name: 'admin-product-brands' },
    icon: 'M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
  },
]

const onLogout = () => {
  authStore.logout()
  mobileOpen.value = false
  router.push({ name: 'home' })
}
</script>
