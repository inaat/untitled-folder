<template>
  <div :class="['card', { 'hover:shadow-lg transition-shadow duration-200': hoverable }]">
    <div v-if="$slots.header || title" class="card-header">
      <slot name="header">
        <h3 class="text-base font-semibold text-ink-gray-9">{{ title }}</h3>
      </slot>
    </div>
    <div class="card-body">
      <slot />
    </div>
    <div v-if="$slots.footer" class="px-6 py-4 border-t border-outline-gray-1">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: ''
  },
  hoverable: {
    type: Boolean,
    default: false
  }
})
</script>