<template>
  <div class="min-vh-100 position-relative overflow-hidden">
    <!-- Navigation Header -->
    <NavigationHeader />

    <!-- Background pattern -->
    <div class="position-absolute top-0 start-0 w-100 h-100 opacity-10">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="dots" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
            <circle cx="25" cy="25" r="2" fill="white"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)"/>
      </svg>
    </div>

    <div class="position-relative" style="z-index: 10; padding-top: 80px;">
      <!-- Header -->
      <header class="text-center text-white mb-4 mb-md-5 px-3">
        <div class="mb-3 mb-md-4">
          <div class="display-1 mb-3">🔬</div>
        </div>
        <h1 class="display-3 display-md-1 fw-bold mb-3 mb-md-4 text-shadow">
          Analizador de Funciones<br class="d-sm-none">
          <span class="text-warning">Matemáticas</span>
        </h1>
        <p class="lead fs-5 fs-md-4 mx-auto mb-4" style="max-width: 600px; opacity: 0.9;">
          Análisis completo y visualización para <span class="fw-bold text-warning">Cálculo Diferencial</span>
        </p>

        <!-- Features badges -->
        <div class="d-flex flex-wrap justify-content-center gap-2 gap-md-3 mb-4">
          <span class="badge bg-light bg-opacity-25 text-white px-3 py-2 rounded-pill border border-light border-opacity-25">
            ✨ Análisis instantáneo
          </span>
          <span class="badge bg-light bg-opacity-25 text-white px-3 py-2 rounded-pill border border-light border-opacity-25">
            📊 Resultados detallados
          </span>
          <span class="badge bg-light bg-opacity-25 text-white px-3 py-2 rounded-pill border border-light border-opacity-25">
            🎯 Ejemplos incluidos
          </span>
        </div>
      </header>

      <!-- Main container -->
      <div class="container-fluid px-3 px-md-4 px-lg-5" style="max-width: 1400px;">
        <div class="card shadow-lg border-0 bg-light bg-opacity-95" style="backdrop-filter: blur(10px);">
          <div class="card-body p-3 p-md-4 p-lg-5">
            <FunctionInput
              ref="functionInputRef"
              @analyze="handleAnalyze"
              @clear="handleClear"
            />

            <QuickExamples
              @select="handleExampleSelect"
            />

            <!-- Loading Skeleton -->
            <AnalysisSkeleton v-if="isAnalyzing" />

            <!-- Analysis Results -->
            <AnalysisResults
              v-if="analysisResult && !isAnalyzing"
              :analysis="analysisResult"
            />

            <!-- Graph placeholder -->
            <div v-if="analysisResult && !isAnalyzing" class="mt-4 mt-md-5">
              <div class="card border-2 border-dashed border-primary bg-light text-center p-4 p-md-5">
                <div class="display-3 mb-3">📈</div>
                <h3 class="h4 h-md-3 fw-bold text-primary mb-2">
                  Visualización Gráfica
                </h3>
                <p class="text-muted mb-3">
                  La representación gráfica de tu función estará disponible próximamente
                </p>
                <span class="badge bg-primary bg-opacity-25 text-primary px-3 py-2 rounded-pill">
                  🚧 En desarrollo
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Floating scroll indicator for mobile -->
    <div v-if="analysisResult && !isAnalyzing" class="position-fixed bottom-0 end-0 p-3 d-sm-none" style="z-index: 1050;">
      <button class="btn btn-primary rounded-circle p-2 shadow animate-bounce" type="button">
        <i class="bi bi-arrow-down"></i>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FunctionAnalysis } from '@/modules/mathematical-analysis';
import { useFunctionAnalyzer } from '@/presentation/composables/useFunctionAnalyzer';
import FunctionInput from '@/components/FunctionInput.vue'
import QuickExamples from '@/components/QuickExamples.vue'
import AnalysisResults from '@/components/AnalysisResults.vue'
import AnalysisSkeleton from '@/components/AnalysisSkeleton.vue'
import NavigationHeader from '@/components/NavigationHeader.vue'
import { ref } from 'vue';

const { analyze } = useFunctionAnalyzer();
const analysisResult = ref<FunctionAnalysis | null>(null);
const isAnalyzing = ref(false);
const functionInputRef = ref();

const handleAnalyze = async (expression: string, domain: string) => {
  isAnalyzing.value = true;
  analysisResult.value = null; // Clear previous results

  try {
    // Add a minimum delay for better UX
    const [result] = await Promise.all([
      analyze(expression, domain),
      new Promise(resolve => setTimeout(resolve, 1200)) // Minimum 1.2s loading
    ]);

    analysisResult.value = result;
  } finally {
    isAnalyzing.value = false;
  }
};

const handleClear = () => {
  analysisResult.value = null;
  isAnalyzing.value = false;
};

const handleExampleSelect = (example: string) => {
  if (functionInputRef.value) {
    functionInputRef.value.setExpression(example);
  }
};
</script>

