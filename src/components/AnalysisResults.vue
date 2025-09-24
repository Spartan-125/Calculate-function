<template>
  <div class="mt-4 mt-md-5">
    <!-- Enhanced section header -->
    <div class="text-center mb-4 mb-md-5">
      <div class="position-relative d-inline-block">
        <div class="d-flex align-items-center bg-success bg-opacity-10 px-4 py-3 rounded-pill border border-success border-opacity-25 shadow-sm">
          <span class="emoji fs-2 me-3">📊</span>
          <h2 class="mb-0 fw-bold text-success">Resultados del Análisis</h2>
        </div>
      </div>
    </div>

    <!-- Cards grid -->
    <div class="row g-4">
      <!-- Function Expression Card -->
      <div class="col-12">
        <div class="card border-0 shadow-lg card-hover" style="background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px);">
          <div class="card-body p-4">
            <div class="d-flex align-items-center mb-3">
              <div class="bg-primary rounded-circle p-3 text-white fs-3 me-3">
                <i class="bi bi-calculator emoji"></i>
              </div>
              <div>
                <h4 class="mb-1 fw-bold text-dark">Función Analizada</h4>
                <small class="text-muted">Expresión matemática ingresada</small>
              </div>
            </div>
            <div class="bg-light p-3 rounded border-start border-5 border-primary">
              <code class="fs-4 text-dark fw-bold">f(x) = {{ analysis.fun.expression }}</code>
            </div>
          </div>
        </div>
      </div>

      <!-- Domain and Codomain -->
      <div class="col-md-6">
        <div class="card border-0 shadow-lg card-hover h-100" style="background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px);">
          <div class="card-body p-4">
            <div class="d-flex align-items-center mb-3">
              <div class="bg-info rounded-circle p-3 text-white fs-3 me-3">
                <i class="bi bi-bullseye emoji"></i>
              </div>
              <div>
                <h4 class="mb-1 fw-bold text-dark">Dominio</h4>
                <small class="text-muted">Valores válidos de x</small>
              </div>
            </div>
            <div class="bg-info bg-opacity-10 p-3 rounded">
              <p class="fs-5 fw-semibold text-dark mb-2">{{ formatInterval(analysis.fun.domain) }}</p>
              <div v-if="analysis.restrictions.length > 0" class="mt-3">
                <div
                  v-for="restriction in analysis.restrictions"
                  :key="restriction"
                  class="badge bg-light text-dark border me-2 mb-2"
                >
                  {{ restriction }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6">
        <div class="card border-0 shadow-lg card-hover h-100" style="background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px);">
          <div class="card-body p-4">
            <div class="d-flex align-items-center mb-3">
              <div class="bg-warning rounded-circle p-3 text-white fs-3 me-3">
                <i class="bi bi-collection emoji"></i>
              </div>
              <div>
                <h4 class="mb-1 fw-bold text-dark">Codominio</h4>
                <small class="text-muted">Conjunto destino</small>
              </div>
            </div>
            <div class="bg-warning bg-opacity-10 p-3 rounded">
              <p class="fs-5 fw-semibold text-dark">{{ formatInterval(analysis.fun.codomain) }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Image/Range Card -->
      <div class="col-12">
        <div class="card border-0 shadow-lg card-hover" style="background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px);">
          <div class="card-body p-4">
            <div class="d-flex align-items-center mb-3">
              <div class="bg-secondary rounded-circle p-3 text-white fs-3 me-3">
                <i class="bi bi-image emoji"></i>
              </div>
              <div>
                <h4 class="mb-1 fw-bold text-dark">Imagen (Rango)</h4>
                <small class="text-muted">Valores reales de f(x)</small>
              </div>
            </div>
            <div class="bg-secondary bg-opacity-10 p-3 rounded">
              <p class="fs-5 fw-semibold text-dark">{{ formatInterval(analysis.image) }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Variables Card -->
      <div class="col-12">
        <div class="card border-0 shadow-lg card-hover" style="background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px);">
          <div class="card-body p-4">
            <div class="d-flex align-items-center mb-3">
              <div class="bg-success rounded-circle p-3 text-white fs-3 me-3">
                <i class="bi bi-graph-up emoji"></i>
              </div>
              <div>
                <h4 class="mb-1 fw-bold text-dark">Variables</h4>
                <small class="text-muted">Dependientes e independientes</small>
              </div>
            </div>
            <div class="row g-3">
              <div
                v-for="variable in analysis.fun.variables"
                :key="variable.name"
                class="col-md-6"
              >
                <div class="bg-success bg-opacity-10 p-3 rounded d-flex align-items-center justify-content-between">
                  <span class="fs-5 fw-semibold text-dark">{{ variable.name }}</span>
                  <span class="badge" :class="variable.type === 'independent' ? 'bg-success' : 'bg-info'">
                    {{ variable.type === 'independent' ? 'Independiente' : 'Dependiente' }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Critical Points Card -->
      <div v-if="analysis.criticalPoints.length > 0" class="col-12">
        <div class="card border-0 shadow-lg card-hover" style="background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px);">
          <div class="card-body p-4">
            <div class="d-flex align-items-center mb-3">
              <div class="bg-danger rounded-circle p-3 text-white fs-3 me-3">
                <i class="bi bi-crosshair emoji"></i>
              </div>
              <div>
                <h4 class="mb-1 fw-bold text-dark">Puntos Críticos (Raíces)</h4>
                <small class="text-muted">Donde f(x) = 0</small>
              </div>
            </div>
            <div class="bg-danger bg-opacity-10 p-3 rounded">
              <div class="d-flex flex-wrap gap-2">
                <span
                  v-for="point in analysis.criticalPoints"
                  :key="point"
                  class="badge bg-danger fs-6 px-3 py-2"
                  style="font-family: 'Courier New', monospace;"
                >
                  x = {{ point.toFixed(2) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Function Classification Card -->
      <div class="col-12">
        <div class="card border-0 shadow-lg card-hover" style="background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px);">
          <div class="card-body p-4">
            <div class="d-flex align-items-center mb-3">
              <div class="bg-dark rounded-circle p-3 text-white fs-3 me-3">
                <i class="bi bi-search emoji"></i>
              </div>
              <div>
                <h4 class="mb-1 fw-bold text-dark">Clasificación de la Función</h4>
                <small class="text-muted">Propiedades matemáticas</small>
              </div>
            </div>
            <div class="mb-3">
              <div class="d-flex flex-wrap gap-2">
                <span
                  v-for="type in analysis.classification.getClassificationTypes()"
                  :key="type"
                  :class="['badge', 'px-3', 'py-2', 'fs-6', getBadgeClass(type)]"
                >
                  {{ type }}
                </span>
              </div>
            </div>
            <div class="bg-light p-3 rounded">
              <div v-if="analysis.classification.injectiveReason" class="mb-2">
                <strong class="text-primary">Inyectividad:</strong> {{ analysis.classification.injectiveReason }}
              </div>
              <div v-if="analysis.classification.surjectiveReason">
                <strong class="text-primary">Sobreyectividad:</strong> {{ analysis.classification.surjectiveReason }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Additional Analysis Card -->
      <div v-if="analysis.additionalInfo.size > 0" class="col-12">
        <div class="card border-0 shadow-lg card-hover" style="background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px);">
          <div class="card-body p-4">
            <div class="d-flex align-items-center mb-4">
              <div class="bg-primary rounded-circle p-3 text-white fs-3 me-3">
                <i class="bi bi-file-text emoji"></i>
              </div>
              <div>
                <h4 class="mb-1 fw-bold text-dark">Análisis Adicional</h4>
                <small class="text-muted">Información detallada</small>
              </div>
            </div>

            <div class="row g-4">
              <div
                v-for="[key, value] in analysis.additionalInfo"
                :key="key"
                class="col-12"
              >
                <div class="card bg-light border-0">
                  <div class="card-body p-3">
                    <h5 class="card-title text-primary fw-bold mb-3">{{ formatKey(key) }}</h5>

                    <!-- Coefficients display -->
                    <div v-if="key === 'coefficients' && typeof value === 'object' && value !== null && 'a' in value && 'b' in value && 'c' in value">
                      <div class="d-flex flex-wrap gap-2 mb-3">
                        <span class="badge bg-primary fs-6 px-3 py-2">a = {{ (value as any).a }}</span>
                        <span class="badge bg-danger fs-6 px-3 py-2">b = {{ (value as any).b }}</span>
                        <span class="badge bg-success fs-6 px-3 py-2">c = {{ (value as any).c }}</span>
                      </div>
                      <div class="bg-white p-3 rounded border border-primary border-2 font-monospace fs-5 text-dark">
                        f(x) = {{ (value as any).a }}x² {{ (value as any).b >= 0 ? '+' : '' }}{{ (value as any).b }}x {{ (value as any).c >= 0 ? '+' : '' }}{{ (value as any).c }}
                      </div>
                    </div>

                    <!-- Intervals display -->
                    <div v-else-if="key === 'intervals' && Array.isArray(value)" class="row g-3">
                      <div
                        v-for="(interval, index) in value"
                        :key="index"
                        class="col-md-6"
                      >
                        <div class="card bg-white border">
                          <div class="card-body p-3 d-flex align-items-center justify-content-between">
                            <code class="fw-bold text-primary bg-primary bg-opacity-10 px-2 py-1 rounded">
                              {{ interval.interval }}
                            </code>
                            <span :class="[
                              'badge',
                              'px-2',
                              'py-1',
                              interval.sign === 'positiva' ? 'bg-success' : 'bg-danger'
                            ]">
                              {{ interval.description }}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- Roots display -->
                    <div v-else-if="key === 'roots' && typeof value === 'string' && value.includes('x =')">
                      <span class="badge bg-primary fs-5 px-4 py-2 font-monospace">{{ value }}</span>
                    </div>

                    <!-- Array values -->
                    <div v-else-if="Array.isArray(value)">
                      <ul class="list-group list-group-flush">
                        <li v-for="item in value" :key="item" class="list-group-item d-flex align-items-center">
                          <i class="bi bi-dot text-primary fs-4 me-2"></i>
                          {{ item }}
                        </li>
                      </ul>
                    </div>

                    <!-- Other values -->
                    <div v-else class="bg-white p-3 rounded border">
                      <span class="fs-5 text-dark">{{ formatValue(value) }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FunctionAnalysis, Interval } from '@/modules/mathematical-analysis';

defineProps<{
  analysis: FunctionAnalysis;
}>();

const formatInterval = (interval: Interval): string => {
  return interval.toString();
};

const getBadgeClass = (type: string): string => {
  switch (type.toLowerCase()) {
    case 'inyectiva':
      return 'bg-success';
    case 'sobreyectiva':
      return 'bg-warning text-dark';
    case 'biyectiva':
      return 'bg-info';
    default:
      return 'bg-secondary';
  }
};

const formatKey = (key: string): string => {
  const keyMap: { [key: string]: string } = {
    'type': 'Tipo',
    'degree': 'Grado',
    'properties': 'Propiedades',
    'roots': 'Raíces',
    'vertex': 'Vértice',
    'coefficients': 'Coeficientes',
    'concavity': 'Concavidad',
    'discriminant': 'Discriminante',
    'intervals': 'Análisis de Intervalos',
    'period': 'Período',
    'verticalAsymptotes': 'Asíntotas verticales',
    'horizontalAsymptote': 'Asíntota horizontal'
  };

  return keyMap[key] || key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1');
};

const formatValue = (value: unknown): string => {
  if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
    if ('x' in value && 'y' in value) {
      return `(${value.x}, ${value.y})`;
    }
    if ('a' in value && 'b' in value && 'c' in value) {
      return `a = ${value.a}, b = ${value.b}, c = ${value.c}`;
    }
  }
  return value as string;
};
</script>

<style scoped>
/* Enhanced card hover effects */
.card-hover {
  transition: all 0.3s ease;
}

.card-hover:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15) !important;
}

/* Icon sizing in circles */
.emoji {
  font-size: 1.2rem;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .fs-2 {
    font-size: 1.5rem !important;
  }

  .fs-3 {
    font-size: 1.2rem !important;
  }

  .fs-4 {
    font-size: 1.1rem !important;
  }

  .fs-5 {
    font-size: 1rem !important;
  }
}
</style>