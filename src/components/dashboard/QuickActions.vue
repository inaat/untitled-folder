<template>
  <BaseCard title="Quick Actions">
    <div class="space-y-3">
      <BaseButton
        v-for="action in actions"
        :key="action.id"
        :variant="action.variant"
        class="w-full justify-start"
        @click="handleAction(action)"
      >
        <component :is="action.icon" :size="16" class="mr-2" />
        <span>{{ action.label }}</span>
      </BaseButton>
    </div>
  </BaseCard>
</template>

<script setup>
import { ref } from 'vue'
import { UserPlus, UserCheck, Calendar, FileText } from 'lucide-vue-next'
import BaseCard from '../ui/BaseCard.vue'
import BaseButton from '../ui/BaseButton.vue'

const emit = defineEmits(['action'])

const actions = ref([
  {
    id: 'add-student',
    label: 'Add Student',
    icon: UserPlus,
    variant: 'primary'
  },
  {
    id: 'add-teacher',
    label: 'Add Teacher',
    icon: UserCheck,
    variant: 'gray'
  },
  {
    id: 'create-class',
    label: 'Create Class',
    icon: Calendar,
    variant: 'gray'
  },
  {
    id: 'generate-report',
    label: 'Generate Report',
    icon: FileText,
    variant: 'gray'
  }
])

const handleAction = (action) => {
  emit('action', action.id)
  console.log('Action triggered:', action.id)
}
</script>