<template>
  <nav class="navbar navbar-expand-lg fixed-top shadow-lg" style="background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px); z-index: 1040;">
    <div class="container-fluid">
      <!-- Brand -->
      <a class="navbar-brand d-flex align-items-center" href="#">
        <div class="position-relative me-2">
          <div class="bg-gradient-primary rounded-circle p-2 text-white fs-4">
            🔬
          </div>
        </div>
        <div class="d-flex flex-column">
          <span class="fw-bold text-primary fs-5">Analizador</span>
          <small class="text-muted d-none d-sm-block">Funciones Matemáticas</small>
        </div>
      </a>

      <!-- Mobile toggle button -->
      <button class="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Navigation -->
      <div class="collapse navbar-collapse" id="navbarNav">
        <div class="navbar-nav ms-auto d-flex align-items-center gap-2">
          <!-- Dark Mode Toggle -->
          <button
            @click="toggleDarkMode"
            class="btn btn-outline-secondary btn-sm rounded-pill px-3"
            :title="themeStore.isDarkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
          >
            <i :class="themeStore.isDarkMode ? 'bi bi-sun-fill text-warning' : 'bi bi-moon-fill'"></i>
            <span class="d-none d-lg-inline ms-2">{{ themeStore.isDarkMode ? 'Claro' : 'Oscuro' }}</span>
          </button>

          <!-- Info Dropdown -->
          <div class="dropdown">
            <button
              class="btn btn-outline-info btn-sm rounded-pill px-3 dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i class="bi bi-info-circle"></i>
              <span class="d-none d-lg-inline ms-2">Info</span>
            </button>
            <div class="dropdown-menu dropdown-menu-end shadow border-0 rounded-3" style="width: 350px;">
              <div class="bg-gradient-primary text-white p-3 rounded-top">
                <div class="d-flex align-items-center">
                  <div class="fs-3 me-3">🔬</div>
                  <div>
                    <h6 class="mb-1 fw-bold">Analizador de Funciones</h6>
                    <small class="opacity-75">Herramienta para Cálculo Diferencial</small>
                  </div>
                </div>
              </div>
              <div class="p-3">
                <div class="mb-3">
                  <div class="d-flex align-items-start">
                    <div class="fs-5 me-3">✨</div>
                    <div>
                      <h6 class="fw-semibold mb-2">Características</h6>
                      <ul class="list-unstyled small text-muted mb-0">
                        <li>• Análisis matemático completo</li>
                        <li>• Dominio, codominio e imagen</li>
                        <li>• Clasificación de funciones</li>
                        <li>• Puntos críticos y raíces</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div class="d-flex align-items-start">
                  <div class="fs-5 me-3">🎯</div>
                  <div>
                    <h6 class="fw-semibold mb-2">Uso</h6>
                    <p class="small text-muted mb-0">
                      Ingresa cualquier función matemática y obtén un análisis detallado instantáneo.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Settings Dropdown -->
          <div class="dropdown">
            <button
              class="btn btn-outline-secondary btn-sm rounded-pill px-3 dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i class="bi bi-gear"></i>
              <span class="d-none d-lg-inline ms-2">Config</span>
            </button>
            <div class="dropdown-menu dropdown-menu-end shadow border-0 rounded-3" style="width: 320px;">
              <div class="bg-gradient-secondary text-white p-3 rounded-top">
                <div class="d-flex align-items-center">
                  <div class="fs-3 me-3">⚙️</div>
                  <h6 class="mb-0 fw-bold">Configuración</h6>
                </div>
              </div>
              <div class="p-3">
                <!-- Dark Mode Toggle -->
                <div class="d-flex align-items-center justify-content-between mb-3">
                  <div>
                    <h6 class="fw-semibold mb-1">Modo Oscuro</h6>
                    <small class="text-muted">Cambia el tema de la aplicación</small>
                  </div>
                  <div class="form-check form-switch">
                    <input v-model="themeStore.isDarkMode" @change="toggleDarkMode" class="form-check-input" type="checkbox" role="switch">
                  </div>
                </div>

                <hr class="my-3">

                <!-- Decimal Precision -->
                <div class="mb-3">
                  <label class="form-label fw-semibold">Precisión Decimal</label>
                  <select v-model="decimalPrecision" class="form-select form-select-sm">
                    <option value="2">2 decimales</option>
                    <option value="4">4 decimales</option>
                    <option value="6">6 decimales</option>
                    <option value="8">8 decimales</option>
                  </select>
                </div>

                <hr class="my-3">

                <!-- Notation Options -->
                <div>
                  <label class="form-label fw-semibold">Notación</label>
                  <div class="form-check">
                    <input v-model="useLatexNotation" class="form-check-input" type="checkbox">
                    <label class="form-check-label small">
                      Usar notación LaTeX
                    </label>
                  </div>
                  <div class="form-check">
                    <input v-model="showStepByStep" class="form-check-input" type="checkbox">
                    <label class="form-check-label small">
                      Mostrar pasos detallados
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useThemeStore } from '@/stores/themeStore'

// Theme store
const themeStore = useThemeStore()

// Local reactive state for settings
const decimalPrecision = ref('2')
const useLatexNotation = ref(false)
const showStepByStep = ref(false)

// Methods
const toggleDarkMode = () => {
  themeStore.toggleDarkMode()
}
</script>