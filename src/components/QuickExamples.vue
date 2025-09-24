<template>
  <div class="mb-4 mb-md-5">
    <!-- Section header -->
    <div class="text-center mb-4">
      <div class="d-inline-flex align-items-center bg-info bg-opacity-10 px-4 py-2 rounded-pill border border-info border-opacity-25">
        <span class="emoji fs-4 me-2">🎯</span>
        <h4 class="mb-0 fw-bold text-info">Ejemplos Rápidos</h4>
      </div>
    </div>

    <!-- Examples grid -->
    <div class="card border-0 shadow-sm" style="background: rgba(240, 248, 255, 0.8); backdrop-filter: blur(10px);">
      <div class="card-body p-4">
        <!-- Grid responsive: 2 cols on mobile, 3 on tablet, 4 on desktop -->
        <div class="row g-3">
          <div
            v-for="(example, index) in examples"
            :key="example.expression"
            class="col-6 col-md-4 col-lg-3"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <button
              @click="selectExample(example.expression)"
              class="btn btn-outline-primary w-100 h-100 card-hover position-relative overflow-hidden"
              style="min-height: 100px; border-width: 2px;"
            >
              <!-- Content -->
              <div class="d-flex flex-column align-items-center justify-content-center h-100 position-relative" style="z-index: 2;">
                <!-- Mathematical expression -->
                <div class="fw-bold fs-5 mb-2 text-primary">
                  {{ example.display }}
                </div>

                <!-- Description -->
                <small class="text-muted text-center lh-sm">
                  {{ example.description }}
                </small>
              </div>

              <!-- Hover background -->
              <div class="position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-0 transition-opacity"
                   style="transition: opacity 0.3s ease; z-index: 1;"></div>
            </button>
          </div>
        </div>

        <!-- Helper text -->
        <div class="text-center mt-4">
          <small class="badge bg-light text-primary border border-primary border-opacity-25 px-3 py-2">
            <i class="bi bi-hand-index me-1"></i>
            Toca cualquier ejemplo para comenzar el análisis
          </small>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  select: [expression: string];
}>();

const examples = [
  { expression: 'x^2', display: 'x²', description: 'Función cuadrática' },
  { expression: 'x^3 - 3*x', display: 'x³ - 3x', description: 'Función cúbica' },
  { expression: 'sin(x)', display: 'sen(x)', description: 'Función seno' },
  { expression: 'cos(x)', display: 'cos(x)', description: 'Función coseno' },
  { expression: 'exp(x)', display: 'eˣ', description: 'Exponencial' },
  { expression: 'log(x)', display: 'ln(x)', description: 'Logaritmo natural' },
  { expression: '1/x', display: '1/x', description: 'Función racional' },
  { expression: 'sqrt(x)', display: '√x', description: 'Raíz cuadrada' },
];

const selectExample = (expression: string) => {
  emit('select', expression);
};
</script>

<style scoped>
/* Enhanced button hover effects */
.btn:hover {
  transform: translateY(-2px) scale(1.02);
}

.btn:hover .bg-primary {
  opacity: 0.1 !important;
}

.btn:hover .text-primary {
  color: #0d6efd !important;
}

.btn:hover .text-muted {
  color: #495057 !important;
}

.btn:active {
  transform: translateY(0) scale(0.98);
}

/* Smooth transitions */
.btn {
  transition: all 0.3s ease;
  border-radius: 12px !important;
}

/* Animation for entrance */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.col-6, .col-md-4, .col-lg-3 {
  animation: fadeInUp 0.6s ease forwards;
}

/* Responsive font sizes */
@media (max-width: 576px) {
  .fs-5 {
    font-size: 1.1rem !important;
  }
}

@media (max-width: 768px) {
  .btn {
    min-height: 85px !important;
  }
}
</style>