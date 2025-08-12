<template>
  <button 
    :class="[
      'btn',
      variantClasses,
      sizeClasses,
      { 'opacity-60 cursor-not-allowed': disabled }
    ]"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <component 
      v-if="iconLeft" 
      :is="iconLeft" 
      :size="iconSize" 
      class="mr-2" 
    />
    <slot />
    <component 
      v-if="iconRight" 
      :is="iconRight" 
      :size="iconSize" 
      class="ml-2" 
    />
  </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'gray',
    validator: (value) => ['primary', 'gray', 'ghost'].includes(value)
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value)
  },
  disabled: {
    type: Boolean,
    default: false
  },
  iconLeft: {
    type: [String, Object],
    default: null
  },
  iconRight: {
    type: [String, Object],
    default: null
  }
})

const emit = defineEmits(['click'])

const variantClasses = computed(() => {
  const variants = {
    primary: 'btn-primary',
    gray: 'btn-gray',
    ghost: 'btn-ghost'
  }
  return variants[props.variant]
})

const sizeClasses = computed(() => {
  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base'
  }
  return sizes[props.size]
})

const iconSize = computed(() => {
  const iconSizes = {
    sm: 14,
    md: 16,
    lg: 18
  }
  return iconSizes[props.size]
})
</script>