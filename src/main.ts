// Import Bootstrap CSS and JS
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import * as bootstrap from 'bootstrap'

import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { useThemeStore } from './stores/themeStore'

// Make Bootstrap available globally
declare global {
  interface Window {
    bootstrap: typeof bootstrap;
  }
}
window.bootstrap = bootstrap

const app = createApp(App)

const pinia = createPinia()

pinia.use(piniaPluginPersistedstate)

app.use(pinia)
app.use(router)

// Initialize theme after pinia is ready
app.mount('#app')

// Initialize theme store
const themeStore = useThemeStore()
themeStore.initializeTheme()
