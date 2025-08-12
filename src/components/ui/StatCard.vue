<template>
  <div class="card hover:shadow-lg transition-shadow duration-200">
    <div class="card-body">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-2xl font-semibold text-ink-gray-9">{{ value }}</p>
          <p class="text-sm text-ink-gray-6 mt-1">{{ label }}</p>
        </div>
        <div :class="['p-3 rounded-lg', iconBgClass]">
          <component :is="icon" :size="20" :class="iconClass" />
        </div>
      </div>
      <div v-if="trend" class="mt-4 flex items-center">
        <div v-if="trend.direction" class="flex items-center" :class="trendColorClass">
          <component 
            :is="trendIcon" 
            :size="12" 
            class="mr-1" 
          />
          <span class="text-xs font-medium">{{ trend.value }}</span>
        </div>
        <span v-if="trend.description" class="text-xs text-ink-gray-4 ml-2">
          {{ trend.description }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { TrendingUp, TrendingDown, Minus } from 'lucide-vue-next'

const props = defineProps({
  value: {
    type: [String, Number],
    required: true
  },
  label: {
    type: String,
    required: true
  },
  icon: {
    type: Object,
    required: true
  },
  iconColor: {
    type: String,
    default: 'blue'
  },
  trend: {
    type: Object,
    default: null
    // { direction: 'up'|'down'|'none', value: '+12%', description: 'from last month' }
  }
})

const iconBgClass = computed(() => {
  const colors = {
    blue: 'bg-blue-50',
    green: 'bg-green-50',
    purple: 'bg-purple-50',
    orange: 'bg-orange-50',
    red: 'bg-red-50'
  }
  return colors[props.iconColor] || colors.blue
})

const iconClass = computed(() => {
  const colors = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    purple: 'text-purple-600',
    orange: 'text-orange-600',
    red: 'text-red-600'
  }
  return colors[props.iconColor] || colors.blue
})

const trendColorClass = computed(() => {
  if (!props.trend?.direction) return 'text-ink-gray-4'
  
  return props.trend.direction === 'up' 
    ? 'text-green-600' 
    : props.trend.direction === 'down' 
    ? 'text-red-600' 
    : 'text-ink-gray-4'
})

const trendIcon = computed(() => {
  if (!props.trend?.direction) return Minus
  
  return props.trend.direction === 'up' 
    ? TrendingUp 
    : props.trend.direction === 'down' 
    ? TrendingDown 
    : Minus
})
</script>