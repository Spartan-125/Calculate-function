<template>
  <div class="mt-4 mt-md-5">
    <!-- Header Skeleton -->
    <div class="text-center mb-4 mb-md-5">
      <div class="d-inline-flex align-items-center bg-light px-4 py-3 rounded-pill placeholder-glow">
        <div class="placeholder rounded-circle me-3" style="width: 40px; height: 40px;"></div>
        <div class="placeholder rounded" style="width: 250px; height: 30px;"></div>
      </div>
    </div>

    <!-- Cards Skeleton Grid -->
    <div class="row g-4">
      <!-- Function Expression Card Skeleton -->
      <div class="col-12">
        <div class="card border-0 shadow-sm">
          <div class="card-body p-4">
            <div class="d-flex align-items-center mb-3 placeholder-glow">
              <div class="placeholder rounded-circle me-3" style="width: 50px; height: 50px;"></div>
              <div>
                <div class="placeholder rounded mb-2" style="width: 180px; height: 24px;"></div>
                <div class="placeholder rounded" style="width: 140px; height: 16px;"></div>
              </div>
            </div>
            <div class="placeholder-glow">
              <div class="placeholder rounded p-3" style="width: 100%; height: 60px;"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Domain and Codomain Grid Skeleton -->
      <div class="col-md-6">
        <div class="card border-0 shadow-sm h-100">
          <div class="card-body p-4">
            <div class="d-flex align-items-center mb-3 placeholder-glow">
              <div class="placeholder rounded-circle me-3" style="width: 50px; height: 50px;"></div>
              <div>
                <div class="placeholder rounded mb-2" style="width: 120px; height: 24px;"></div>
                <div class="placeholder rounded" style="width: 100px; height: 16px;"></div>
              </div>
            </div>
            <div class="placeholder-glow">
              <div class="placeholder rounded" style="width: 100%; height: 40px;"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6">
        <div class="card border-0 shadow-sm h-100">
          <div class="card-body p-4">
            <div class="d-flex align-items-center mb-3 placeholder-glow">
              <div class="placeholder rounded-circle me-3" style="width: 50px; height: 50px;"></div>
              <div>
                <div class="placeholder rounded mb-2" style="width: 140px; height: 24px;"></div>
                <div class="placeholder rounded" style="width: 110px; height: 16px;"></div>
              </div>
            </div>
            <div class="placeholder-glow">
              <div class="placeholder rounded" style="width: 100%; height: 40px;"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Additional Cards Skeleton -->
      <div v-for="n in 4" :key="`card-${n}`" class="col-12">
        <div class="card border-0 shadow-sm">
          <div class="card-body p-4">
            <div class="d-flex align-items-center mb-3 placeholder-glow">
              <div class="placeholder rounded-circle me-3" style="width: 50px; height: 50px;"></div>
              <div class="flex-grow-1">
                <div class="placeholder rounded mb-2" :style="{
                  width: n === 1 ? '160px' : n === 2 ? '200px' : n === 3 ? '140px' : '180px',
                  height: '24px'
                }"></div>
                <div class="placeholder rounded" :style="{
                  width: n === 1 ? '120px' : n === 2 ? '150px' : n === 3 ? '100px' : '130px',
                  height: '16px'
                }"></div>
              </div>
            </div>

            <div class="placeholder-glow">
              <!-- Different content patterns for variety -->
              <div v-if="n === 1" class="d-flex flex-wrap gap-2">
                <div v-for="i in 3" :key="i" class="placeholder rounded" style="width: 80px; height: 32px;"></div>
              </div>

              <div v-else-if="n === 2" class="row g-3">
                <div class="col-md-6" v-for="i in 2" :key="i">
                  <div class="placeholder rounded" style="width: 100%; height: 50px;"></div>
                </div>
              </div>

              <div v-else class="d-flex flex-column gap-3">
                <div v-for="i in 3" :key="i" class="placeholder rounded" :style="{
                  width: i % 2 === 0 ? '100%' : '75%',
                  height: '35px'
                }"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Pulsing Analysis Indicator -->
    <div class="position-fixed bottom-0 end-0 p-3" style="z-index: 1050;">
      <div class="card border-0 shadow-lg bg-primary text-white">
        <div class="card-body p-3 d-flex align-items-center">
          <div class="spinner-border spinner-border-sm me-3" role="status">
            <span class="visually-hidden">Cargando...</span>
          </div>
          <div class="d-flex align-items-center">
            <div class="spinner-grow spinner-grow-sm me-1" role="status" style="animation-delay: 0s;">
              <span class="visually-hidden">Cargando...</span>
            </div>
            <div class="spinner-grow spinner-grow-sm me-1" role="status" style="animation-delay: 0.2s;">
              <span class="visually-hidden">Cargando...</span>
            </div>
            <div class="spinner-grow spinner-grow-sm me-3" role="status" style="animation-delay: 0.4s;">
              <span class="visually-hidden">Cargando...</span>
            </div>
            <span class="fw-bold">Analizando función...</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// No props or logic needed - this is a pure presentation component
</script>

<style scoped>
/* Custom shimmer animation for placeholders */
@keyframes shimmer {
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
}

.placeholder {
  background: linear-gradient(90deg, #e9ecef 25%, #dee2e6 50%, #e9ecef 75%);
  background-size: 200px 100%;
  animation: shimmer 1.5s infinite;
}

/* Enhanced spinner animations */
.spinner-grow {
  --bs-spinner-animation-speed: 1s;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .position-fixed .card-body {
    padding: 0.5rem !important;
  }

  .position-fixed .fw-bold {
    font-size: 0.85rem;
  }
}
</style>