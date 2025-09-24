import type { FunctionAnalysis } from '@/modules/mathematical-analysis';
import { defineStore } from 'pinia';

interface FunctionStoreState {
  currentExpression: string;
  currentDomain: string;
  analysisHistory: FunctionAnalysis[];
  favorites: string[];
}

export const useFunctionStore = defineStore('function', {
  state: (): FunctionStoreState => ({
    currentExpression: '',
    currentDomain: '',
    analysisHistory: [],
    favorites: []
  }),

  getters: {
    // @ts-expect-error - State typing
    hasHistory: (state) => state.analysisHistory.length > 0,

    // @ts-expect-error - State typing
    lastAnalysis: (state) => {
      return state.analysisHistory[state.analysisHistory.length - 1] || null;
    },

    // @ts-expect-error - State typing
    isFavorite: (state) => (expression: string) => {
      return state.favorites.includes(expression);
    }
  },

  actions: {
    setCurrentExpression(expression: string) {
      // @ts-expect-error - This context typing
      this.currentExpression = expression;
    },

    setCurrentDomain(domain: string) {
      // @ts-expect-error - This context typing
      this.currentDomain = domain;
    },

    addToHistory(analysis: FunctionAnalysis) {
      // @ts-expect-error - This context typing
      this.analysisHistory.push(analysis);
      // Limitar historial a últimos 20
      // @ts-expect-error - This context typing
      if (this.analysisHistory.length > 20) {
        // @ts-expect-error - This context typing
        this.analysisHistory.shift();
      }
    },

    toggleFavorite(expression: string) {
      // @ts-expect-error - This context typing
      const index = this.favorites.indexOf(expression);
      if (index > -1) {
        // @ts-expect-error - This context typing
        this.favorites.splice(index, 1);
      } else {
        // @ts-expect-error - This context typing
        this.favorites.push(expression);
      }
    },

    clearHistory() {
      // @ts-expect-error - This context typing
      this.analysisHistory = [];
    }
  },

  persist: {
    key: 'function-analyzer',
    storage: localStorage,
    pick: ['favorites', 'analysisHistory']
  }
});
