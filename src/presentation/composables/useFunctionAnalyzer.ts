import {
  FunctionAnalysis,
  getFunctionAnalyzer
} from '@/modules/mathematical-analysis';
import { ref } from 'vue';

export function useFunctionAnalyzer() {
  const loading = ref(false);
  const error = ref<string | null>(null);
  const analysis = ref<FunctionAnalysis | null>(null);

  const analyzeUseCase = getFunctionAnalyzer();

  const analyze = async (expression: string, domain?: string): Promise<FunctionAnalysis | null> => {
    loading.value = true;
    error.value = null;

    try {
      const result = await analyzeUseCase.analyze(expression, domain);
      analysis.value = result;
      return result;
    } catch (err) {
      console.error('Error during analysis:', err);
      error.value = err instanceof Error ? err.message : 'Error al analizar la función';
      return null;
    } finally {
      loading.value = false;
    }
  };

  const validateExpression = (expression: string): boolean => {
    return analyzeUseCase.validateExpression(expression);
  };

  const getExamples = (): string[] => {
    return analyzeUseCase.getExampleFunctions();
  };

  return {
    loading,
    error,
    analysis,
    analyze,
    validateExpression,
    getExamples
  };
}
