<template>
  <BaseCard title="Upcoming Events">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div 
        v-for="event in events" 
        :key="event.id"
        :class="['border-l-4 pl-4', event.borderColorClass]"
      >
        <h4 class="text-sm font-medium text-ink-gray-9">{{ event.title }}</h4>
        <p class="text-sm text-ink-gray-6 mt-1">{{ event.description }}</p>
        <p :class="['text-sm font-medium mt-2', event.textColorClass]">
          {{ event.date }}
        </p>
      </div>
    </div>
  </BaseCard>
</template>

<script setup>
import { ref } from 'vue'
import BaseCard from '../ui/BaseCard.vue'

const events = ref([
  {
    id: 1,
    title: 'Parent-Teacher Meeting',
    description: 'All grades, Main auditorium',
    date: 'Tomorrow, 2:00 PM',
    borderColorClass: 'border-green-500',
    textColorClass: 'text-green-600'
  },
  {
    id: 2,
    title: 'Science Fair',
    description: 'Grade 6-10, Science lab',
    date: 'Dec 15, 9:00 AM',
    borderColorClass: 'border-blue-500',
    textColorClass: 'text-blue-600'
  },
  {
    id: 3,
    title: 'Annual Sports Day',
    description: 'All grades, Sports ground',
    date: 'Dec 20, 8:00 AM',
    borderColorClass: 'border-purple-500',
    textColorClass: 'text-purple-600'
  }
])
</script>