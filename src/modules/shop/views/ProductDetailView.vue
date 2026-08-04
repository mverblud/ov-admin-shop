<template>
  <div class="pt-32 pb-16 min-h-screen bg-ink-950">
    <div v-if="!product" class="text-center h-[500px] bg-ink-950 text-ink-200">
      <h1 class="text-xl">Cargando producto</h1>
      <p>Espere por favor</p>
    </div>
    <ProductDetail v-else :product="product" />
  </div>
</template>

<script lang="ts" setup>
import { getStoreProductById } from '@/modules/products/actions'
import ProductDetail from '@/modules/products/components/ProductDetail.vue'
import { useQuery } from '@tanstack/vue-query'

interface Props {
  id: string
}

const props = defineProps<Props>()

const { data: product } = useQuery({
  queryKey: ['product', props.id],
  queryFn: () => getStoreProductById(props.id),
})
</script>
