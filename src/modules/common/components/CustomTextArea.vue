<template>
  <div>
    <textarea
      :type="type"
      :value="modelValue"
      @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value ?? '')"
      @blur="$emit('blur')"
      :class="['form-control', { 'border-red-500': error }]"
    ></textarea>
    <span class="capitalize text-red-400" v-if="error">{{ error }}</span>
  </div>
</template>

<script setup lang="ts">
interface Props {
  modelValue?: string | number
  error?: string
  type?: 'text' | 'number'
}

withDefaults(defineProps<Props>(), {
  type: 'text',
})
defineEmits(['update:modelValue', 'blur'])
</script>
