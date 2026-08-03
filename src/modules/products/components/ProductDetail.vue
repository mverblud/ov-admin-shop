<template>
  <div class="mx-auto flex max-w-6xl flex-col gap-12 px-6">
    <div class="grid gap-10 lg:grid-cols-2">
      <!-- Gallery -->
      <ProductGallery :images="product.images" :fallback-url="fallbackImage" :alt="product.code" />

      <!-- Info panel -->
      <div class="flex flex-col gap-4">
        <!-- Breadcrumb: brand — category — SKU -->
        <div
          class="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide"
        >
          <span v-if="product.productBrand?.name" class="text-primary-400">{{
            product.productBrand.name
          }}</span>
          <span v-if="product.productBrand?.name" class="text-ink-500">—</span>
          <span class="text-primary-400">{{ product.category.name }}</span>
          <span class="text-ink-500">—</span>
          <span class="text-ink-300">SKU: {{ product.code }}</span>
        </div>

        <!-- Title -->
        <h1 class="text-2xl font-bold leading-snug text-white lg:text-3xl">
          {{ product.application }}
        </h1>

        <hr class="border-ink-700" />

        <!-- Price -->
        <div class="flex flex-col gap-1">
          <span class="text-xs font-semibold uppercase tracking-wide text-ink-300">
            Mejor precio · Transferencia
          </span>

          <div class="flex items-center gap-2">
            <span class="text-sm text-ink-400 line-through">${{ formattedOriginalPrice }}</span>
            <span
              class="rounded-full bg-primary-900 px-2 py-0.5 text-xs font-semibold text-primary-400"
            >
              {{ discountPercent }}% OFF
            </span>
          </div>

          <p class="text-3xl font-bold text-primary-400">${{ formattedDiscountedPrice }}</p>

          <p class="text-sm text-ink-300">
            Ahorrás <span class="font-medium text-primary-400">${{ formattedSavings }}</span> con
            transferencia bancaria
          </p>
        </div>

        <!-- TODO: lógica de medios de pago -->
        <div class="flex flex-col gap-3 border-t border-ink-700 pt-4">
          <div>
            <p class="text-sm font-semibold text-white">¡Pagá con todos los medios!</p>
            <p class="text-sm text-ink-300">
              Aprovechá y pagá en cuotas fijas con Visa, Mastercard y Amex.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <div
              class="flex flex-col items-center justify-center text-center text-[11px] font-semibold leading-tight text-ink-200"
            >
              <span>3, 6, 9 y 12</span>
              <span>cuotas fijas</span>
            </div>
            <span
              class="rounded-md border border-ink-200 bg-white px-2.5 py-1.5 text-xs font-black italic text-blue-800"
              >VISA</span
            >
            <span
              class="flex items-center gap-0.5 rounded-md border border-ink-200 bg-white px-2.5 py-1.5"
            >
              <span class="h-3 w-3 rounded-full bg-red-500"></span>
              <span class="-ml-1.5 h-3 w-3 rounded-full bg-orange-400 opacity-90"></span>
            </span>
            <span
              class="rounded-md border border-ink-200 bg-white px-2.5 py-1.5 text-xs font-bold text-ink-900"
              >CABAL</span
            >
            <span
              class="rounded-md border border-ink-200 bg-blue-700 px-2.5 py-1.5 text-xs font-bold text-white"
              >AMEX</span
            >
          </div>

          <button
            type="button"
            class="flex items-center justify-center gap-2 rounded-lg border border-ink-600 py-2.5 text-sm font-medium text-white duration-100 hover:border-ink-400"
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
                d="M21 7.5V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v1.5m18 0v10.5A2.25 2.25 0 0118.75 20H5.25A2.25 2.25 0 013 18V7.5m18 0h-18M6 15h3"
              />
            </svg>
            Ver cuotas y medios de pago
          </button>
        </div>

        <hr class="border-ink-700" />

        <p class="text-sm font-semibold text-white">Este producto solo se retira en sucursales.</p>

        <div class="flex flex-col gap-2 text-sm">
          <!-- Disponibilidad -->
          <a
            v-if="availability === 'now'"
            :href="storeMapUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex w-fit items-center gap-1.5 rounded-full bg-green-500/15 px-3 py-1 text-sm font-semibold text-green-400 duration-100 hover:bg-green-500/25"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="h-4 w-4 flex-shrink-0"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            ¡Retiralo ya!
          </a>
          <a
            v-else-if="availability === 'tomorrow'"
            :href="storeMapUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary-500/15 px-3 py-1 text-sm font-semibold text-primary-400 duration-100 hover:bg-primary-500/25"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="h-4 w-4 flex-shrink-0"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Retiro Gratis en sucursal: Retiralo Mañana
          </a>
          <p v-else class="flex items-center gap-2 text-red-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="h-4 w-4 flex-shrink-0"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Sin Stock
          </p>
        </div>

        <!-- Quantity selector + Actions -->
        <div class="flex items-center gap-3 pt-2">
          <div class="flex items-center rounded-lg border border-ink-700">
            <button
              type="button"
              class="px-3 py-2 text-ink-200 hover:text-white disabled:opacity-40"
              :disabled="quantity <= 1"
              @click="quantity--"
            >
              −
            </button>
            <span class="w-10 text-center text-sm font-medium text-white">{{ quantity }}</span>
            <button type="button" class="px-3 py-2 text-ink-200 hover:text-white" @click="quantity++">
              +
            </button>
          </div>

          <button
            class="flex-1 rounded-lg bg-primary-500 py-3 text-sm font-semibold text-white duration-100 hover:bg-primary-400"
          >
            Agregar al carrito
          </button>
        </div>
      </div>
    </div>

    <!-- Aplicaciones / Equivalencias -->
    <ProductTabs
      :applications="product.applications"
      :cross-references="product.crossReferences"
      :dimensions="product.dimensions"
    />
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import type { Product } from '../interfaces/product.interface'
import ProductGallery from './ProductGallery.vue'
import ProductTabs from './ProductTabs.vue'

interface Props {
  product: Product
}

const props = defineProps<Props>()

const storeMapUrl =
  'https://www.google.com/maps/place/OV+Suspension/@-31.4042228,-64.1889777,19z/data=!3m1!4b1!4m6!3m5!1s0x9432987b6291086d:0xfdb6a151af00e8dc!8m2!3d-31.4042228!4d-64.1889777!16s%2Fg%2F11bymxpz7f?entry=ttu&g_ep=EgoyMDI2MDcyMi4wIKXMDSoASAFQAw%3D%3D'

const quantity = ref(1)

// El endpoint de detalle (admin) no siempre completa `supplier` (singular),
// a diferencia del listado de la tienda; se usa `suppliers[0]` como respaldo.
const activeSupplier = computed(() => props.product.supplier ?? props.product.suppliers?.[0])

const fallbackImage = computed(() => activeSupplier.value?.imageUrl || '')

type Availability = 'now' | 'tomorrow' | 'none'

const availability = computed<Availability>(() => {
  if (props.product.stock > 0) return 'now'
  if (activeSupplier.value?.stockSupplier) return 'tomorrow'
  return 'none'
})

const formatMoney = (value: number) =>
  new Intl.NumberFormat('es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)

// El backend no expone un precio "de lista": suggestedPrice ya es el precio final
// por transferencia. Se calcula un precio de lista inflado un 10% para mostrarlo
// tachado y que el descuento se vea aplicado sobre ese precio.
const discountPercent = 10

const discountedPrice = computed(() => activeSupplier.value?.suggestedPrice ?? 0)
const originalPrice = computed(() => discountedPrice.value * (1 + discountPercent / 100))
const savings = computed(() => originalPrice.value - discountedPrice.value)

const formattedOriginalPrice = computed(() => formatMoney(originalPrice.value))
const formattedDiscountedPrice = computed(() => formatMoney(discountedPrice.value))
const formattedSavings = computed(() => formatMoney(savings.value))
</script>
