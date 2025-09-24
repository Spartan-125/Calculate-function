<template>
  <div class="card border-0 shadow-sm mb-4" style="background: rgba(248, 249, 250, 0.8); backdrop-filter: blur(10px);">
    <!-- Header -->
    <div class="card-header border-0 bg-transparent text-center py-3">
      <div class="d-inline-flex align-items-center bg-primary bg-opacity-10 px-4 py-2 rounded-pill border border-primary border-opacity-25">
        <span class="emoji fs-4 me-2">📝</span>
        <h4 class="mb-0 fw-bold text-primary">Ingresa tu función</h4>
      </div>
    </div>

    <div class="card-body p-4">
      <!-- Function input -->
      <div class="mb-4">
        <label for="expression" class="form-label d-flex align-items-center fw-bold text-primary mb-3">
          <span class="badge bg-primary me-2">f(x) =</span>
          <span>Función matemática:</span>
        </label>
        <div class="position-relative">
          <input
            id="expression"
            v-model="expression"
            type="text"
            class="form-control form-control-lg shadow-sm border-2"
            :class="{ 'border-danger': error, 'border-primary': !error }"
            placeholder="Ejemplo: x^2 + 2*x + 1"
            style="padding-right: 3rem; font-family: 'Courier New', monospace;"
            @keyup.enter="handleAnalyze"
          />
          <div class="position-absolute end-0 top-50 translate-middle-y pe-3 text-muted">
            <i class="bi bi-calculator fs-5"></i>
          </div>
        </div>
      </div>

      <!-- Domain input -->
      <div class="mb-4">
        <label for="domain" class="form-label d-flex align-items-center fw-bold text-secondary mb-3">
          <span class="emoji fs-5 me-2">🎯</span>
          <span>Dominio (opcional):</span>
          <span class="badge bg-light text-muted ms-2 small">por defecto ℝ</span>
        </label>
        <div class="position-relative">
          <input
            id="domain"
            v-model="domain"
            type="text"
            class="form-control form-control-lg shadow-sm border-2 border-secondary"
            placeholder="Ejemplo: [-5, 5] o R"
            style="padding-right: 3rem; font-family: 'Courier New', monospace;"
            @keyup.enter="handleAnalyze"
          />
          <div class="position-absolute end-0 top-50 translate-middle-y pe-3 text-muted">
            <i class="bi bi-bullseye fs-5"></i>
          </div>
        </div>
      </div>

      <!-- Action buttons -->
      <div class="row g-3">
        <div class="col-md-6">
          <button
            @click="handleAnalyze"
            :disabled="!expression || loading"
            class="btn btn-primary btn-lg w-100 position-relative overflow-hidden"
            style="min-height: 60px;"
          >
            <span v-if="!loading" class="d-flex align-items-center justify-content-center">
              <i class="bi bi-play-circle me-2 fs-5"></i>
              <span class="fw-bold">ANALIZAR FUNCIÓN</span>
            </span>
            <span v-else class="d-flex align-items-center justify-content-center">
              <div class="spinner-border spinner-border-sm me-2" role="status">
                <span class="visually-hidden">Cargando...</span>
              </div>
              <span class="fw-bold">ANALIZANDO...</span>
            </span>
          </button>
        </div>
        <div class="col-md-6">
          <button
            @click="handleClear"
            class="btn btn-outline-danger btn-lg w-100"
            style="min-height: 60px;"
          >
            <div class="d-flex align-items-center justify-content-center">
              <i class="bi bi-trash me-2 fs-5"></i>
              <span class="fw-bold">LIMPIAR TODO</span>
            </div>
          </button>
        </div>
      </div>

      <!-- Error display -->
      <div v-if="error" class="alert alert-danger d-flex align-items-start mt-4" role="alert">
        <i class="bi bi-exclamation-triangle-fill me-3 mt-1 flex-shrink-0"></i>
        <div>
          <div class="fw-bold mb-1">Error de entrada:</div>
          <div>{{ error }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits<{
  analyze: [expression: string, domain: string];
  clear: [];
}>();

const expression = ref('');
const domain = ref('');
const loading = ref(false);
const error = ref('');

const handleAnalyze = async () => {
  if (!expression.value) {
    error.value = 'Por favor ingrese una función';
    return;
  }

  loading.value = true;
  error.value = '';

  try {
    // Add a small delay to show the loading state
    await new Promise(resolve => setTimeout(resolve, 500));
    emit('analyze', expression.value, domain.value);
  } catch {
    error.value = 'Error al procesar la función';
  } finally {
    // Keep loading state for a bit more to show completion
    setTimeout(() => {
      loading.value = false;
    }, 300);
  }
};

const handleClear = () => {
  expression.value = '';
  domain.value = '';
  error.value = '';
  emit('clear');
};

const setExpression = (newExpression: string) => {
  expression.value = newExpression;
  error.value = '';
};

// Expose methods for parent component access
defineExpose({
  setExpression
});
</script>

<style scoped>
/* Button hover effects */
.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(13, 110, 253, 0.3);
}

.btn-outline-danger:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(220, 53, 69, 0.3);
}

/* Input focus effects */
.form-control:focus {
  border-color: #0d6efd;
  box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.15);
}

/* Smooth transitions */
.btn, .form-control {
  transition: all 0.3s ease;
}
</style>