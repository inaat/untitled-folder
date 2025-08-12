<template>
  <BaseCard title="Recent Activities">
    <div class="space-y-4">
      <div 
        v-for="activity in activities" 
        :key="activity.id"
        class="flex items-start space-x-3"
      >
        <div 
          :class="['flex-shrink-0 w-2 h-2 rounded-full mt-2', activity.colorClass]"
        ></div>
        <div class="min-w-0 flex-1">
          <p class="text-sm font-medium text-ink-gray-9">{{ activity.title }}</p>
          <p class="text-sm text-ink-gray-6 mt-1">{{ activity.description }}</p>
          <p class="text-xs text-ink-gray-4 mt-1">{{ activity.time }}</p>
        </div>
      </div>
    </div>
    
    <template #footer>
      <BaseButton variant="gray" class="w-full">
        <span>View all activities</span>
        <ArrowRight :size="16" class="ml-2" />
      </BaseButton>
    </template>
  </BaseCard>
</template>

<script setup>
import { ref } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import BaseCard from '../ui/BaseCard.vue'
import BaseButton from '../ui/BaseButton.vue'

const activities = ref([
  {
    id: 1,
    title: 'New student enrollment',
    description: 'Sarah Johnson enrolled in Grade 10-A',
    time: '2 hours ago',
    colorClass: 'bg-green-500'
  },
  {
    id: 2,
    title: 'Teacher assignment updated',
    description: 'Mr. Smith assigned to Mathematics for Grade 9',
    time: '4 hours ago',
    colorClass: 'bg-blue-500'
  },
  {
    id: 3,
    title: 'Exam results published',
    description: 'Mid-term exam results for Grade 8 are now available',
    time: '1 day ago',
    colorClass: 'bg-purple-500'
  },
  {
    id: 4,
    title: 'Fee payment reminder',
    description: 'Monthly fee reminders sent to 156 parents',
    time: '2 days ago',
    colorClass: 'bg-orange-500'
  }
])
</script>