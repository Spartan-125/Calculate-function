import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useThemeStore = defineStore('theme', () => {
  const isDarkMode = ref(false)

  // Initialize from localStorage or system preference
  const initializeTheme = () => {
    const savedTheme = localStorage.getItem('dark-mode')
    if (savedTheme !== null) {
      isDarkMode.value = savedTheme === 'true'
    } else {
      // Check system preference
      isDarkMode.value = window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    applyTheme()
  }

  // Apply theme to document
  const applyTheme = () => {
    const html = document.documentElement
    if (isDarkMode.value) {
      html.setAttribute('data-bs-theme', 'dark')
      html.classList.add('dark-mode')
    } else {
      html.setAttribute('data-bs-theme', 'light')
      html.classList.remove('dark-mode')
    }
  }

  // Toggle theme
  const toggleDarkMode = () => {
    isDarkMode.value = !isDarkMode.value
    localStorage.setItem('dark-mode', isDarkMode.value.toString())
    applyTheme()
  }

  // Watch for changes and apply theme
  watch(isDarkMode, () => {
    applyTheme()
  }, { immediate: false })

  return {
    isDarkMode,
    toggleDarkMode,
    initializeTheme
  }
})