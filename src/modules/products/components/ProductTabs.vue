<template>
  <div>
    <!-- Tab headers -->
    <div class="flex gap-8 border-b border-ink-700">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        class="-mb-px border-b-2 pb-3 text-sm font-semibold uppercase tracking-wide duration-100"
        :class="
          activeTab === tab.id
            ? 'border-primary-500 text-primary-400'
            : 'border-transparent text-ink-300 hover:text-white'
        "
        @click="activeTab = tab.id"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Aplicaciones -->
    <div v-if="activeTab === 'aplicaciones'" class="divide-y divide-ink-800">
      <p v-if="!applications.length" class="py-4 text-sm text-ink-400">
        No hay aplicaciones registradas.
      </p>
      <p v-for="app in applications" :key="app.id" class="py-3 text-sm text-ink-100">
        {{ app.manufacturerName }} {{ app.modelName }}
        <template v-if="app.yearOriginal"> ({{ app.yearOriginal }})</template>
      </p>
    </div>

    <!-- Equivalencias -->
    <div v-else-if="activeTab === 'equivalencias'" class="divide-y divide-ink-800">
      <p v-if="!crossReferences.length" class="py-4 text-sm text-ink-400">
        No hay equivalencias registradas.
      </p>
      <div
        v-for="ref in crossReferences"
        :key="ref.id"
        class="flex items-center justify-between py-3 text-sm"
      >
        <span class="font-medium text-white">{{ ref.brandName }}</span>
        <span class="font-mono uppercase tracking-wide text-ink-300">{{ ref.code }}</span>
      </div>
    </div>

    <!-- Dimensiones -->
    <div v-else class="divide-y divide-ink-800">
      <div
        v-for="[key, value] in dimensionEntries"
        :key="key"
        class="flex items-center justify-between py-3 text-sm"
      >
        <span class="text-ink-300">{{ formatDimensionLabel(key) }}</span>
        <span class="font-medium text-white">{{ value }}</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import type { Application, CrossReference } from '../interfaces/product.interface'

interface Props {
  applications: Application[]
  crossReferences: CrossReference[]
  dimensions?: Record<string, string | number> | null
}

const props = defineProps<Props>()

type TabId = 'aplicaciones' | 'equivalencias' | 'dimensiones'

const dimensionEntries = computed(() => Object.entries(props.dimensions ?? {}))

const tabs = computed(() => {
  const list: { id: TabId; label: string }[] = [
    { id: 'aplicaciones', label: 'Aplicaciones' },
    { id: 'equivalencias', label: 'Equivalencias' },
  ]
  if (dimensionEntries.value.length) {
    list.push({ id: 'dimensiones', label: 'Dimensiones' })
  }
  return list
})

const activeTab = ref<TabId>('aplicaciones')

const formatDimensionLabel = (key: string) =>
  key.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (char) => char.toUpperCase())
</script>
