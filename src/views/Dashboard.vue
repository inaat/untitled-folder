<template>
  <div class="p-8 max-w-full bg-surface-gray-1">
    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <StatCard
        v-for="stat in statistics"
        :key="stat.id"
        :value="stat.value"
        :label="stat.label"
        :icon="stat.icon"
        :icon-color="stat.iconColor"
        :trend="stat.trend"
      />
    </div>

    <!-- Main Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Activities (2/3 width) -->
      <div class="lg:col-span-2">
        <ActivityFeed />
      </div>
      
      <!-- Quick Actions (1/3 width) -->
      <div>
        <QuickActions @action="handleQuickAction" />
      </div>
    </div>

    <!-- Upcoming Events -->
    <div class="mt-8">
      <UpcomingEvents />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Users, UserCheck, BookOpen, Calendar } from 'lucide-vue-next'
import StatCard from '@/components/ui/StatCard.vue'
import ActivityFeed from '@/components/dashboard/ActivityFeed.vue'
import QuickActions from '@/components/dashboard/QuickActions.vue'
import UpcomingEvents from '@/components/dashboard/UpcomingEvents.vue'

const statistics = ref([
  {
    id: 1,
    value: '1,248',
    label: 'Total Students',
    icon: Users,
    iconColor: 'blue',
    trend: {
      direction: 'up',
      value: '+12%',
      description: 'from last month'
    }
  },
  {
    id: 2,
    value: '89',
    label: 'Teachers',
    icon: UserCheck,
    iconColor: 'green',
    trend: {
      direction: 'up',
      value: '+3%',
      description: 'from last month'
    }
  },
  {
    id: 3,
    value: '24',
    label: 'Subjects',
    icon: BookOpen,
    iconColor: 'purple',
    trend: {
      direction: 'none',
      value: 'No change',
      description: ''
    }
  },
  {
    id: 4,
    value: '36',
    label: 'Classes',
    icon: Calendar,
    iconColor: 'orange',
    trend: {
      direction: 'up',
      value: '+8%',
      description: 'from last month'
    }
  }
])

const handleQuickAction = (actionId) => {
  console.log('Quick action triggered:', actionId)
  // Handle the action based on actionId
  switch (actionId) {
    case 'add-student':
      // Navigate to add student form
      break
    case 'add-teacher':
      // Navigate to add teacher form
      break
    case 'create-class':
      // Navigate to create class form
      break
    case 'generate-report':
      // Navigate to report generation
      break
  }
}
</script>