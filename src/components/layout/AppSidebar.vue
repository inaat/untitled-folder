<template>
  <aside 
    :class="[
      'w-64 bg-surface-white border-r border-outline-gray-1 flex-shrink-0 transition-transform duration-300',
      'lg:translate-x-0',
      isOpen ? 'translate-x-0' : '-translate-x-full',
      'lg:relative absolute lg:z-auto z-50 h-full lg:h-auto'
    ]"
  >
    <!-- Logo Section -->
    <div class="px-6 py-6 border-b border-outline-gray-1">
      <div class="flex items-center space-x-3">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="32" 
          height="8" 
          viewBox="0 0 112.371 26.764" 
          class="flex-shrink-0"
        >
          <defs>
            <linearGradient id="linear-gradient" x1="0.5" x2="0.5" y2="1" gradientUnits="objectBoundingBox">
              <stop offset="0" stop-color="#4fe935"/>
              <stop offset="1" stop-color="#3caefa"/>
            </linearGradient>
          </defs>
          <path d="M10329.2,17.654a9.117,9.117,0,0,1,13.876-7.768V8.828h4.378V26.482h-4.378V25.458a8.878,8.878,0,0,1-4.768,1.306A9.176,9.176,0,0,1,10329.2,17.654Zm4.766,0a4.344,4.344,0,1,0,4.343-4.378A4.3,4.3,0,0,0,10333.97,17.654Zm-61.567-.035a8.894,8.894,0,0,1,8.9-9.039c5.262,0,8.086,3.6,8.086,8.686a19.076,19.076,0,0,1-.1,2.013h-11.548c-.071,0-.106.071-.106.177a4.383,4.383,0,0,0,4.379,2.931a9.8,9.8,0,0,0,4.766-1.413l1.942,3.426a11.028,11.028,0,0,1-7.167,2.365A8.847,8.847,0,0,1,10272.4,17.619Zm6.18-3.742a3.44,3.44,0,0,0-1.025,1.765c0,.07.037.106.141.106h6.674c.106,0,.143-.036.143-.071a3,3,0,0,0-.777-1.942,3.38,3.38,0,0,0-2.615-.953A3.725,3.725,0,0,0,10278.582,13.877ZM10255,23.128l4.414-2.612a1.851,1.851,0,0,0,1.873,1.235,2.252,2.252,0,0,0,2.223-2.3V2.759L10268.557,0V19.456a7.226,7.226,0,0,1-7.271,7.309A7.059,7.059,0,0,1,10255,23.128Zm52.521-5.474a9.106,9.106,0,0,1,9.1-9.1c.21,0,.42.007.621.02a8.807,8.807,0,0,1,3.666,1.1V.11l4.8,2.207V18.206h0a9.1,9.1,0,0,1-4.551,7.344v-.056a9.51,9.51,0,0,1-4.074,1.253c-.156.007-.309.012-.461.012A9.107,9.107,0,0,1,10307.52,17.654Zm4.668,0a4.342,4.342,0,1,0,4.344-4.378A4.3,4.3,0,0,0,10312.188,17.654Zm50.379,8.828V16.419a3.074,3.074,0,0,0-3.07-3.071,3.009,3.009,0,0,0-3.074,2.86V26.482h-4.8V8.828H10356V9.5a6.378,6.378,0,0,1,3.5-.953c4.977,0,7.873,2.824,7.873,7.8V26.482Zm-70.6,0V22.7l3.033-4.272c1.483-2.19,2.967-4.308,2.932-4.308a.426.426,0,0,0,.141-.282c0-.177-.213-.282-.6-.282h-5.5V8.828h12.318v3.6c.072,0-6.178,8.58-6.178,9.039,0,.177.176.248.529.248h5.648v4.766Z" transform="translate(-10254.998)" fill="url(#linear-gradient)"/>
        </svg>
        <div class="min-w-0">
          <h1 class="text-base font-semibold text-ink-gray-9 truncate">Jezdan</h1>
          <p class="text-xs text-ink-gray-6">School Management</p>
        </div>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="mt-8">
      <div class="px-4">
        <template v-for="item in navigationItems" :key="item.name">
          <!-- Menu item with submenu -->
          <div v-if="item.hasSubmenu" class="mb-1">
            <a 
              href="#" 
              :class="[
                'nav-item group',
                { 'active': activeItem === item.name || item.submenu?.some(sub => activeItem === sub.name) }
              ]"
              @click.prevent="toggleMenu(item.name)"
            >
              <component :is="item.icon" :size="20" class="w-5 h-5 mr-3" />
              <span class="flex-1">{{ item.label }}</span>
              <ChevronDown 
                :size="16" 
                :class="[
                  'transition-transform duration-200',
                  { 'rotate-180': isMenuExpanded(item.name) }
                ]"
              />
            </a>
            
            <!-- Submenu -->
            <div 
              v-show="isMenuExpanded(item.name)" 
              class="ml-6 mt-1 space-y-1 border-l-2 border-outline-gray-1 pl-4"
            >
              <a 
                v-for="subItem in item.submenu" 
                :key="subItem.name"
                href="#" 
                :class="[
                  'nav-subitem',
                  { 'active': activeItem === subItem.name }
                ]"
                @click.prevent="handleNavigate(subItem.name)"
              >
                <component :is="subItem.icon" :size="16" class="w-4 h-4 mr-2" />
                <span>{{ subItem.label }}</span>
              </a>
            </div>
          </div>
          
          <!-- Regular menu item -->
          <a 
            v-else
            href="#" 
            :class="[
              'nav-item',
              { 'active': activeItem === item.name }
            ]"
            @click.prevent="handleNavigate(item.name)"
          >
            <component :is="item.icon" :size="20" class="w-5 h-5 mr-3" />
            <span>{{ item.label }}</span>
          </a>
        </template>
        
        <a href="#" class="nav-item" @click.prevent="handleNavigate('settings')">
          <Settings :size="20" class="w-5 h-5 mr-3" />
          <span>Settings</span>
        </a>
      </div>
    </nav>
  </aside>
</template>

<script setup>
import { ref } from 'vue'
import { 
  Home, 
  Users, 
  UserCheck, 
  BookOpen, 
  Calendar, 
  BarChart2, 
  CreditCard, 
  Truck,
  Settings,
  ChevronDown,
  List,
  UserPlus
} from 'lucide-vue-next'

const props = defineProps({
  activeItem: {
    type: String,
    default: 'dashboard'
  },
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['navigate', 'close'])

const expandedMenus = ref(['students'])

const navigationItems = [
  { name: 'dashboard', label: 'Dashboard', icon: Home },
  { 
    name: 'students', 
    label: 'Students', 
    icon: Users,
    hasSubmenu: true,
    submenu: [
      { name: 'student-list', label: 'List Students', icon: List },
      { name: 'add-student', label: 'Add Student', icon: UserPlus }
    ]
  },
  { name: 'teachers', label: 'Teachers', icon: UserCheck },
  { name: 'subjects', label: 'Subjects', icon: BookOpen },
  { name: 'classes', label: 'Classes', icon: Calendar },
  { name: 'grades', label: 'Grades', icon: BarChart2 },
  { name: 'fees', label: 'Fees', icon: CreditCard },
  { name: 'transport', label: 'Transport', icon: Truck },
]

const toggleMenu = (menuName) => {
  const index = expandedMenus.value.indexOf(menuName)
  if (index > -1) {
    expandedMenus.value.splice(index, 1)
  } else {
    expandedMenus.value.push(menuName)
  }
}

const handleNavigate = (navItem) => {
  emit('navigate', navItem)
  // Close sidebar on mobile after navigation
  if (window.innerWidth < 1024) {
    emit('close')
  }
}

const isMenuExpanded = (menuName) => {
  return expandedMenus.value.includes(menuName)
}
</script>

<style scoped>
.nav-item {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 0.75rem 1rem;
  margin-bottom: 0.25rem;
  text-decoration: none;
  color: #6B7280;
  border-radius: 0.5rem;
  transition: all 0.2s ease-in-out;
  font-weight: 500;
}

.nav-item:hover {
  background-color: #F3F4F6;
  color: #374151;
}

.nav-item.active {
  background: linear-gradient(135deg, #4fe935 0%, #3caefa 100%);
  color: white;
  box-shadow: 0 2px 4px rgba(79, 233, 53, 0.2);
}

.nav-subitem {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 0.5rem 0.75rem;
  margin-bottom: 0.125rem;
  text-decoration: none;
  color: #9CA3AF;
  border-radius: 0.375rem;
  transition: all 0.2s ease-in-out;
  font-size: 0.875rem;
  font-weight: 500;
}

.nav-subitem:hover {
  background-color: #EFF6FF;
  color: #3B82F6;
}

.nav-subitem.active {
  background: linear-gradient(135deg, #dcfce7 0%, #dbeafe 100%);
  color: #16a34a;
  border-left: 3px solid #4fe935;
}

.group:hover .nav-item {
  background-color: #F3F4F6;
}

.nav-item.active .nav-item {
  background-color: #3B82F6;
  color: white;
}
</style>