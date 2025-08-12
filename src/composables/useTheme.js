import { ref, watch } from 'vue'

// Create a global reactive theme
const theme = ref('light')

export function useTheme() {
  const toggleTheme = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  const setTheme = (newTheme) => {
    theme.value = newTheme
  }

  return {
    theme,
    toggleTheme,
    setTheme
  }
}

// Watch theme changes globally
watch(theme, (newTheme) => {
  
  // Set data-theme attribute
  document.documentElement.setAttribute('data-theme', newTheme)
  
  // Set Tailwind dark class
  if (newTheme === 'dark') {
    document.documentElement.classList.add('dark')
    document.body.style.backgroundColor = '#0f172a' // slate-900
    document.body.style.color = '#f8fafc' // slate-50
    
    // Force update all white backgrounds
    setTimeout(() => {
      const whiteElements = document.querySelectorAll('.bg-white, .card, aside, header')
      whiteElements.forEach(el => {
        el.style.backgroundColor = '#334155' // slate-700
        el.style.borderColor = '#475569' // slate-600
      })
      
      // Force Dashboard main containers
      const mainElements = document.querySelectorAll('main, .bg-surface-gray-1')
      mainElements.forEach(el => {
        el.style.backgroundColor = '#0f172a' // slate-900
      })
      
      // Primary text - pure white
      const primaryTextElements = document.querySelectorAll('.text-gray-900, .text-ink-gray-9')
      primaryTextElements.forEach(el => {
        el.style.color = '#ffffff'
      })
      
      // Secondary text - light gray
      const secondaryTextElements = document.querySelectorAll('.text-gray-700, .text-ink-gray-8')
      secondaryTextElements.forEach(el => {
        el.style.color = '#f1f5f9'
      })
      
      // Muted text - medium gray  
      const mutedTextElements = document.querySelectorAll('.text-gray-600, .text-ink-gray-6')
      mutedTextElements.forEach(el => {
        el.style.color = '#cbd5e1'
      })
      
      // Subtle text - darker gray
      const subtleTextElements = document.querySelectorAll('.text-ink-gray-4')
      subtleTextElements.forEach(el => {
        el.style.color = '#94a3b8'
      })
    }, 100)
    
  } else {
    document.documentElement.classList.remove('dark')
    document.body.style.backgroundColor = '#f9fafb'
    document.body.style.color = '#111827'
    
    // Reset styles for light mode
    setTimeout(() => {
      const allElements = document.querySelectorAll('*')
      allElements.forEach(el => {
        if (el.style.backgroundColor === 'rgb(55, 65, 81)' || el.style.backgroundColor === '#374151') {
          el.style.backgroundColor = ''
        }
        if (el.style.backgroundColor === 'rgb(31, 41, 55)' || el.style.backgroundColor === '#1f2937') {
          el.style.backgroundColor = ''
        }
        if (el.style.color === 'rgb(249, 250, 251)' || el.style.color === '#f9fafb') {
          el.style.color = ''
        }
        if (el.style.borderColor === 'rgb(75, 85, 99)' || el.style.borderColor === '#4b5563') {
          el.style.borderColor = ''
        }
      })
    }, 100)
  }
}, { immediate: true })