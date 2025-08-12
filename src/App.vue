<template>
  <div class="min-h-screen bg-surface-gray-1">
    <!-- Mobile Sidebar Overlay -->
    <div 
      v-if="sidebarOpen" 
      class="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
      @click="sidebarOpen = false"
    ></div>

    <div class="flex">
      <!-- Sidebar -->
      <AppSidebar 
        :active-item="activeNavItem"
        :is-open="sidebarOpen"
        @navigate="handleNavigation" 
        @close="sidebarOpen = false"
      />

      <!-- Main Content -->
      <div class="flex-1 overflow-hidden lg:ml-0">
        <!-- Header -->
        <AppHeader
          :title="currentPageTitle"
          :subtitle="currentPageSubtitle"
          :theme="theme"
          :notification-count="3"
          @toggle-theme="handleToggleTheme"
          @toggle-sidebar="sidebarOpen = !sidebarOpen"
        />

        <!-- Page Content -->
        <main class="overflow-y-auto">
          <Dashboard v-if="activeNavItem === 'dashboard'" />
          <StudentList 
            v-else-if="activeNavItem === 'student-list'" 
            @navigate="handleNavigation"
          />
          <AddStudent 
            v-else-if="activeNavItem === 'add-student'" 
            @navigate="handleNavigation"
          />
          <div v-else class="p-8">
            <div class="text-center py-12">
              <h2 class="text-xl font-semibold text-ink-gray-9 mb-2">
                {{ currentPageTitle }}
              </h2>
              <p class="text-ink-gray-6">
                This page is under construction
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTheme } from '@/composables/useTheme'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import Dashboard from '@/views/Dashboard.vue'
import StudentList from '@/views/StudentList.vue'
import AddStudent from '@/views/AddStudent.vue'

const { theme, toggleTheme } = useTheme()

const activeNavItem = ref('dashboard')
const sidebarOpen = ref(false)

const pageConfig = {
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Welcome back! Here\'s what\'s happening at your school today.'
  },
  students: {
    title: 'Students',
    subtitle: 'Manage student information and enrollment'
  },
  'student-list': {
    title: 'Student List',
    subtitle: 'View and manage all students'
  },
  'add-student': {
    title: 'Add Student',
    subtitle: 'Add a new student to the system'
  },
  teachers: {
    title: 'Teachers',
    subtitle: 'Manage teaching staff and assignments'
  },
  subjects: {
    title: 'Subjects',
    subtitle: 'Manage curriculum and subject information'
  },
  classes: {
    title: 'Classes',
    subtitle: 'Manage class schedules and assignments'
  },
  grades: {
    title: 'Grades',
    subtitle: 'Track student performance and grades'
  },
  fees: {
    title: 'Fees',
    subtitle: 'Manage fee collection and payments'
  },
  transport: {
    title: 'Transport',
    subtitle: 'Manage school transportation and routes'
  },
  settings: {
    title: 'Settings',
    subtitle: 'Configure system settings and preferences'
  }
}

const currentPageTitle = computed(() => {
  return pageConfig[activeNavItem.value]?.title || 'Page'
})

const currentPageSubtitle = computed(() => {
  return pageConfig[activeNavItem.value]?.subtitle || ''
})

const handleNavigation = (navItem) => {
  activeNavItem.value = navItem
  // Close sidebar on mobile after navigation
  sidebarOpen.value = false
}

const handleToggleTheme = () => {
  toggleTheme()
}
</script>