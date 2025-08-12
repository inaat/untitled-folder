# Jezdan School Management Dashboard

A modern school management dashboard built with Vue 3, using `<script setup>` syntax and inspired by Frappe UI design principles.

## Features

- **Modern Vue 3 Architecture**: Built with Composition API and `<script setup>` syntax
- **Frappe UI Design System**: Semantic colors, consistent spacing, and reusable components
- **Responsive Layout**: Works seamlessly on desktop and mobile devices
- **Dark/Light Theme**: Toggle between themes with persistent state
- **Component-Based**: Modular, reusable components following best practices
- **School Management**: Dashboard for students, teachers, subjects, classes, grades, fees, and transport

## Project Structure

```
src/
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── BaseButton.vue
│   │   ├── BaseCard.vue
│   │   └── StatCard.vue
│   ├── layout/             # Layout components
│   │   ├── AppSidebar.vue
│   │   └── AppHeader.vue
│   └── dashboard/          # Dashboard-specific components
│       ├── ActivityFeed.vue
│       ├── QuickActions.vue
│       └── UpcomingEvents.vue
├── composables/            # Vue composables
│   └── useTheme.js
├── views/                  # Page components
│   └── Dashboard.vue
├── App.vue
├── main.js
└── style.css
```

## Key Vue 3 Features Used

### Script Setup Syntax
All components use the modern `<script setup>` syntax for cleaner, more concise code:

```vue
<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  title: String
})

const emit = defineEmits(['click'])

const count = ref(0)
const doubleCount = computed(() => count.value * 2)
</script>
```

### Composition API
Components leverage the Composition API for better logic reuse and organization:

```javascript
// useTheme.js composable
import { ref, watch } from 'vue'

const theme = ref('light')

export function useTheme() {
  const toggleTheme = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  watch(theme, (newTheme) => {
    document.documentElement.setAttribute('data-theme', newTheme)
  }, { immediate: true })

  return { theme, toggleTheme }
}
```

### Component Communication
Uses modern Vue 3 patterns for component communication:

```vue
<!-- Parent -->
<QuickActions @action="handleQuickAction" />

<!-- Child -->
<script setup>
const emit = defineEmits(['action'])

const handleClick = (actionId) => {
  emit('action', actionId)
}
</script>
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Design System

The project follows Frappe UI design principles:

- **Semantic Colors**: CSS custom properties for consistent theming
- **Component Variants**: Standardized button, card, and form components  
- **Typography Scale**: Consistent font sizes and spacing
- **Theme Support**: Light/dark mode with automatic switching

## Technologies Used

- **Vue 3**: Latest version with Composition API
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide Vue**: Beautiful, customizable icons
- **VueUse**: Collection of Vue composition utilities

## License

MIT License