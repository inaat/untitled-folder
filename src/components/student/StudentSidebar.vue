<template>
  <div class="student-sidebar">
    <div class="sidebar-header">
      <h3 class="text-lg font-semibold text-gray-800 dark:text-white">
        Student Management
      </h3>
    </div>
    
    <nav class="mt-6">
      <ul class="space-y-2">
        <li>
          <a href="#" class="nav-item" @click.prevent="toggleMenu('students')">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" size="20" class="lucide lucide-users-icon w-5 h-5 mr-3">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            <span>Students</span>
          </a>
          
          <ul 
            v-show="openMenus.students" 
            class="mt-2 ml-6 space-y-1 border-l-2 border-gray-200 dark:border-gray-600 pl-4"
          >
            <li>
              <a href="#" class="nav-subitem" @click.prevent="$emit('navigate', 'list-students')">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 mr-2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14,2 14,8 20,8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10,9 9,9 8,9"></polyline>
                </svg>
                <span>List Students</span>
              </a>
            </li>
            <li>
              <a href="#" class="nav-subitem" @click.prevent="$emit('navigate', 'add-student')">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 mr-2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="16"></line>
                  <line x1="8" y1="12" x2="16" y2="12"></line>
                </svg>
                <span>Add Student</span>
              </a>
            </li>
            <li>
              <a href="#" class="nav-subitem" @click.prevent="$emit('navigate', 'search-students')">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 mr-2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
                <span>Search Students</span>
              </a>
            </li>
            <li>
              <a href="#" class="nav-subitem" @click.prevent="$emit('navigate', 'student-reports')">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 mr-2">
                  <line x1="18" y1="20" x2="18" y2="10"></line>
                  <line x1="12" y1="20" x2="12" y2="4"></line>
                  <line x1="6" y1="20" x2="6" y2="14"></line>
                </svg>
                <span>Reports</span>
              </a>
            </li>
          </ul>
        </li>
        
        <li>
          <a href="#" class="nav-item" @click.prevent="toggleMenu('enrollment')">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 mr-3">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14,2 14,8 20,8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10,9 9,9 8,9"></polyline>
            </svg>
            <span>Enrollment</span>
          </a>
          
          <ul 
            v-show="openMenus.enrollment" 
            class="mt-2 ml-6 space-y-1 border-l-2 border-gray-200 dark:border-gray-600 pl-4"
          >
            <li>
              <a href="#" class="nav-subitem" @click.prevent="$emit('navigate', 'bulk-enrollment')">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 mr-2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7,10 12,15 17,10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                <span>Bulk Enrollment</span>
              </a>
            </li>
            <li>
              <a href="#" class="nav-subitem" @click.prevent="$emit('navigate', 'enrollment-history')">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 mr-2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12,6 12,12 16,14"></polyline>
                </svg>
                <span>Enrollment History</span>
              </a>
            </li>
          </ul>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script>
import { ref, reactive } from 'vue'

export default {
  name: 'StudentSidebar',
  props: {
    activeView: {
      type: String,
      default: 'list-students'
    }
  },
  emits: ['navigate'],
  setup() {
    const openMenus = reactive({
      students: true,
      enrollment: false
    })
    
    const toggleMenu = (menu) => {
      openMenus[menu] = !openMenus[menu]
    }
    
    return {
      openMenus,
      toggleMenu
    }
  }
}
</script>

<style scoped>
.student-sidebar {
  background-color: white;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  border-radius: 0.5rem;
  padding: 1rem;
  min-width: 250px;
}

.sidebar-header {
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 0.75rem;
}

.nav-item {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 0.5rem 0.75rem;
  text-align: left;
  color: #374151;
  background-color: transparent;
  border: none;
  border-radius: 0.375rem;
  transition: all 0.2s;
  text-decoration: none;
  font-weight: 500;
}

.nav-item:hover {
  background-color: #f3f4f6;
  color: #1f2937;
}

.nav-subitem {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 0.375rem 0.5rem;
  text-align: left;
  color: #6b7280;
  background-color: transparent;
  border: none;
  border-radius: 0.375rem;
  transition: all 0.2s;
  text-decoration: none;
  font-size: 0.875rem;
}

.nav-subitem:hover {
  color: #2563eb;
  background-color: #eff6ff;
}

:deep(.dark) .student-sidebar {
  background-color: #1f2937;
  color: white;
}

:deep(.dark) .sidebar-header {
  border-bottom-color: #374151;
}

:deep(.dark) .nav-item {
  color: #d1d5db;
}

:deep(.dark) .nav-item:hover {
  background-color: #374151;
  color: white;
}

:deep(.dark) .nav-subitem {
  color: #9ca3af;
}

:deep(.dark) .nav-subitem:hover {
  color: #60a5fa;
  background-color: rgba(59, 130, 246, 0.1);
}
</style>