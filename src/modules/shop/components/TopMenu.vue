<template>
  <nav class="fixed top-0 left-0 z-20 w-full border-b border-ink-700 bg-ink-800 py-2.5 px-6 sm:px-4">
    <div class="container mx-auto flex max-w-6xl flex-wrap items-center justify-between">
      <RouterLink :to="{ name: 'home' }" class="flex items-center">
        <img src="/logo.png" alt="OV Suspensión" class="h-9" />
      </RouterLink>
      <div class="mt-2 sm:mt-0 sm:flex md:order-2">
        <!-- Search Box (desktop) -->
        <div class="relative mr-3 hidden w-56 md:block">
          <SearchIcon class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
          <input type="text" class="form-control pl-9" placeholder="Buscar..." aria-label="Buscar" />
        </div>
        <template v-if="!authStore.isAuthenticated">
          <!-- Login Button -->
          <RouterLink
            to="/auth/login"
            type="button"
            class="rounde mr-3 hidden border border-primary-500 py-1.5 px-6 text-center text-sm font-medium text-primary-400 hover:bg-primary-500 hover:text-black focus:outline-none focus:ring-4 focus:ring-primary-500/40 md:inline-block rounded-lg"
          >
            Iniciar sesión
          </RouterLink>
          <RouterLink
            to="/auth/register"
            type="button"
            class="rounde mr-3 hidden bg-primary-500 py-1.5 px-6 text-center text-sm font-medium text-black hover:bg-primary-400 focus:outline-none focus:ring-4 focus:ring-primary-500/40 md:mr-0 md:inline-block rounded-lg"
          >
            Registrarse
          </RouterLink>
          <!-- Register Button -->
        </template>
        <template v-if="authStore.isAuthenticated">
          <!-- Admin Button -->
          <RouterLink
            v-if="authStore.isAdmin"
            to="/admin"
            type="button"
            class="mr-3 hidden border border-primary-500 py-1.5 px-6 text-center text-sm font-medium text-primary-400 hover:bg-primary-500 hover:text-black focus:outline-none focus:ring-4 focus:ring-primary-500/40 md:inline-block rounded-lg"
          >
            Administrador
          </RouterLink>
          <button
            @click="authStore.logout()"
            type="button"
            class="mr-3 hidden bg-primary-500 py-1.5 px-6 text-center text-sm font-medium text-black hover:bg-primary-400 focus:outline-none focus:ring-4 focus:ring-primary-500/40 md:mr-0 md:inline-block rounded-lg"
          >
            Cerrar sesión
          </button>
          <!-- Logout Button -->
        </template>

        <button
          @click="isMenuOpen = !isMenuOpen"
          type="button"
          class="inline-flex items-center rounded-lg p-2 text-sm text-ink-300 hover:bg-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-600 md:hidden"
          aria-controls="navbar-sticky"
          :aria-expanded="isMenuOpen"
        >
          <span class="sr-only">Abrir menú principal</span>
          <svg
            class="h-6 w-6"
            aria-hidden="true"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill-rule="evenodd"
              d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
              clip-rule="evenodd"
            ></path>
          </svg>
        </button>
      </div>
      <div
        class="w-full items-center justify-between md:order-1 md:flex md:w-auto"
        :class="isMenuOpen ? 'flex' : 'hidden'"
        id="navbar-sticky"
      >
        <ul
          class="mt-4 flex flex-col rounded-lg border border-ink-700 bg-ink-800 p-4 md:mt-0 md:flex-row md:space-x-8 md:border-0 md:bg-transparent md:text-sm md:font-medium"
        >
          <li>
            <RouterLink
              :to="{ name: 'home' }"
              class="block rounded bg-primary-500 py-2 pl-3 pr-4 text-black md:bg-transparent md:p-0 md:text-primary-400"
              aria-current="page"
              @click="isMenuOpen = false"
              >Inicio</RouterLink
            >
          </li>
          <li>
            <a
              href="#"
              class="block rounded py-2 pl-3 pr-4 text-ink-200 hover:bg-ink-700 md:p-0 md:hover:bg-transparent md:hover:text-primary-400"
              >Nosotros</a
            >
          </li>
          <li>
            <a
              href="#"
              class="block rounded py-2 pl-3 pr-4 text-ink-200 hover:bg-ink-700 md:p-0 md:hover:bg-transparent md:hover:text-primary-400"
              >Servicios</a
            >
          </li>
          <li>
            <a
              href="#"
              class="block rounded py-2 pl-3 pr-4 text-ink-200 hover:bg-ink-700 md:p-0 md:hover:bg-transparent md:hover:text-primary-400"
              >Contacto</a
            >
          </li>
          <li class="md:hidden">
            <!-- Search Box (mobile) -->
            <div class="relative py-2 pl-3 pr-4">
              <SearchIcon class="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 text-ink-400" />
              <input type="text" class="form-control w-full pl-9" placeholder="Buscar..." aria-label="Buscar" />
            </div>
          </li>
          <template v-if="!authStore.isAuthenticated">
            <li class="md:hidden">
              <RouterLink
                to="/auth/login"
                class="block rounded py-2 pl-3 pr-4 text-ink-200 hover:bg-ink-700"
                @click="isMenuOpen = false"
                >Iniciar sesión</RouterLink
              >
            </li>
            <li class="md:hidden">
              <RouterLink
                to="/auth/register"
                class="block rounded py-2 pl-3 pr-4 text-ink-200 hover:bg-ink-700"
                @click="isMenuOpen = false"
                >Registrarse</RouterLink
              >
            </li>
          </template>
          <template v-else>
            <li v-if="authStore.isAdmin" class="md:hidden">
              <RouterLink
                to="/admin"
                class="block rounded py-2 pl-3 pr-4 text-ink-200 hover:bg-ink-700"
                @click="isMenuOpen = false"
                >Administrador</RouterLink
              >
            </li>
            <li class="md:hidden">
              <button
                type="button"
                class="block w-full rounded py-2 pl-3 pr-4 text-left text-ink-200 hover:bg-ink-700"
                @click="authStore.logout(); isMenuOpen = false"
              >
                Cerrar sesión
              </button>
            </li>
          </template>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useAuthStore } from '@/modules/auth/stores/auth.store'
import SearchIcon from '@/icons/SearchIcon.vue'

const authStore = useAuthStore()
const isMenuOpen = ref(false)
</script>
