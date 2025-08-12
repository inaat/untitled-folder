<template>
  <header class="bg-surface-white border-b border-outline-gray-1">
    <div class="px-8 py-4 flex items-center justify-between">
      <div class="flex items-center space-x-4">
        <BaseButton 
          variant="ghost" 
          class="lg:hidden"
          @click="$emit('toggle-sidebar')"
        >
          <Menu :size="16" />
        </BaseButton>
        <div>
          <h1 class="text-xl font-semibold text-ink-gray-9">{{ title }}</h1>
          <p v-if="subtitle" class="text-sm text-ink-gray-6 mt-0.5">{{ subtitle }}</p>
        </div>
      </div>
      
      <div class="flex items-center space-x-3">
        <BaseButton variant="ghost" class="relative">
          <Bell :size="16" />
          <span v-if="notificationCount" class="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </BaseButton>
        
        <button class="theme-toggle-btn" @click="handleThemeToggle">
          <component :is="themeIcon" :size="18" />
        </button>
        
        <div class="flex items-center space-x-2 ml-4 pl-4 border-l border-outline-gray-1">
          <div class="w-7 h-7 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
            <span class="text-white font-medium text-xs">{{ userInitials }}</span>
          </div>
          <span class="text-sm font-medium text-ink-gray-8 hidden sm:block">{{ userName }}</span>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { Menu, Bell, Sun, Moon } from 'lucide-vue-next'
import BaseButton from '../ui/BaseButton.vue'

const props = defineProps({
  title: {
    type: String,
    default: 'Dashboard'
  },
  subtitle: {
    type: String,
    default: 'Welcome back! Here\'s what\'s happening at your school today.'
  },
  notificationCount: {
    type: Number,
    default: 0
  },
  userName: {
    type: String,
    default: 'Admin User'
  },
  theme: {
    type: String,
    default: 'light'
  }
})

const emit = defineEmits(['toggle-sidebar', 'toggle-theme'])

const userInitials = computed(() => {
  return props.userName
    .split(' ')
    .map(name => name[0])
    .join('')
    .toUpperCase()
})

const handleThemeToggle = () => {
  emit('toggle-theme')
}

const themeIcon = computed(() => {
  return props.theme === 'dark' ? Sun : Moon
})
</script>